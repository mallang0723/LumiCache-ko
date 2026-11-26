import { t } from "../i18n";
import { createHash } from "node:crypto";
import type { ChatDTO, DryRunResultDTO, LlmMessageDTO, SpindleAPI } from "lumiverse-spindle-types";
import { compare, snapshot, stableJson } from "../compare";
import { DEFAULT_SETTINGS, errorText, type Comparison, type InspectionContext, type Settings, type Snapshot } from "../shared";
import { validateSettings } from "../settings";
import { ttlFinding } from "../cache-ttl";
import { classifyDepth } from "./depth";
import { analyze, clippingFindings, reportedUsage } from "./analyze";
import { collectSources, type Sources } from "./sources";
import { scenarios } from "./scenarios";
import { historicalCutoffs } from "./copy";
import { memoryFinding } from "./memory";
import { buildTimeline, normalizedHistory, promptOutline } from "./timeline";
import { tailStart } from "../consistency";
import { uuid } from "../uuid";
import type { AuditInput, HealthReport, OutlineTurn, SimulationReport, SimulationScenario, SimulationTicket } from "./types";

interface Job { user: string; session: string; sources: Sources; ticket: SimulationTicket; expires: number; running: boolean; cancelled: boolean; timer: ReturnType<typeof setTimeout> }
interface PreparedPreview extends DryRunResultDTO { request_messages?: LlmMessageDTO[] }
function signature(value: unknown) { return createHash("sha256").update(stableJson(value)).digest("hex"); }
// Long enough for the import fallback to move a large chat through a slow connection.
const TICKET_MS = 900_000;
// Lumiverse deletes a message's audio files whenever the message, its attachment or its chat is removed, even in a branch that shares them.
const hasAudio = (messages: Array<{ extra?: Record<string, unknown> }>) => messages.some(message =>
  Array.isArray(message.extra?.attachments) && (message.extra.attachments as unknown[]).some(item => (item as { type?: unknown } | null)?.type === "audio"));
// A server branch carries these; the import copy strips them before upload.
const BRANCH_METADATA = ["_swipe_variable_state", "branched_from", "branch_at_message", "another_one_applied_variables", "another_one_fork"];
/** Settings-dependent, so it is added after analysis. */
function withCacheTtl(report: HealthReport, sources: Sources, settings: Settings): HealthReport {
  const finding = ttlFinding(sources.connection, report.model, validateSettings(settings));
  if (finding) report.findings.unshift(finding);
  return report;
}
export class HealthService {
  private jobs = new Map<string, Job>();
  private preparing = new Set<string>();
  constructor(private api: SpindleAPI, private busy: (user: string, chat: string) => boolean,
    private progress: (user: string, session: string, completed: number, name: string) => void,
    private settings: (user: string) => Promise<Settings> = async () => DEFAULT_SETTINGS) {}
  private assertIdle(user: string, chat: string) { if (this.busy(user, chat)) throw new Error(t("health.service.finishOrStopTheLiveGenerationBeforeRunningA")); }
  private preview(user: string, sources: Sources, chatId = sources.chat.id, generationType = "normal"): Promise<PreparedPreview> {
    const input = { chatId, connectionId: sources.connection.id, personaId: sources.persona?.id,
      presetId: sources.preset?.id, generationType, includeRequestMessages: true };
    return this.api.generate.dryRun(input, user);
  }
  async audit(user: string, input: AuditInput): Promise<HealthReport> {
    this.assertIdle(user, input.chatId);
    const sources = await collectSources(this.api, user, input);
    const preview = await this.preview(user, sources);
    const messages = sources.messages ?? [];
    const latest = [...messages].reverse().find(message => !message.is_user && message.content);
    const usage = latest ? reportedUsage(await this.api.generate.getBreakdown(latest.id, user), latest.id) : undefined;
    const settings = await this.settings(user);
    const report = withCacheTtl(await classifyDepth(analyze(sources, preview, usage), settings, preview.messages, this.api, user), sources, settings);
    report.findings.push(...await memoryFinding(this.api, user));
    return report;
  }
  /** Mirrors the live guard: any break that starts inside the mutable tail is accepted. */
  private async tolerated(user: string, before: LlmMessageDTO[], after: LlmMessageDTO[], comparison: Comparison, context: InspectionContext): Promise<boolean> {
    if (comparison.kind !== "break" || comparison.routeChanged || comparison.firstMessage === null) return false;
    try {
      const old = before.map(normalizedHistory);
      const boundary = await tailStart(old, validateSettings(await this.settings(user)), context, messages => this.api.tokens.countMessages(messages, { model: context.mainDispatch.descriptor?.model, userId: user }));
      return comparison.firstMessage >= boundary.index;
    } catch { return false; }
  }
  async prepare(user: string, session: string | undefined, input: AuditInput): Promise<SimulationTicket> {
    if (!session) throw new Error(t("health.service.openLumiCacheInAConnectedBrowserToSimulateCaching"));
    this.assertIdle(user, input.chatId);
    for (const [id, job] of this.jobs) if (!job.running && job.expires < Date.now()) this.jobs.delete(id);
    if (this.preparing.has(user) || [...this.jobs.values()].some(job => job.user === user)) throw new Error(t("health.service.aCacheSimulationIsAlreadyBeingPreparedOrRunning"));
    if (this.preparing.size + this.jobs.size >= 8) throw new Error(t("health.service.tooManySimulationsAreActiveTryAgainAfterOne"));
    this.preparing.add(user);
    try {
      const sources = await collectSources(this.api, user, input), messages = await this.api.chat.getMessages(input.chatId);
      const last = messages.at(-1); if (!last) throw new Error(t("health.service.sendAMessageInThisChatBeforeRunningA"));
      const id = await uuid(), ticket: SimulationTicket = { id, sourceChatId: input.chatId, lastMessageId: last.id, branchName: t("health.service.lumiCacheSimulation", { p0: id }),
        copy: hasAudio(messages) ? "import" : "branch" };
      const timer = setTimeout(() => { if (!this.jobs.get(id)?.running) this.jobs.delete(id); }, TICKET_MS); timer.unref?.();
      this.jobs.set(id, { user, session, sources, ticket, expires: Date.now() + TICKET_MS, running: false, cancelled: false, timer });
      return ticket;
    } finally { this.preparing.delete(user); }
  }
  /** The simulation's own copy: its unique name, marked by LumiCache or, before adoption, branched from the source. */
  private ours(chat: ChatDTO | null, job: Job): chat is ChatDTO {
    if (!chat || chat.id === job.sources.chat.id || chat.name !== job.ticket.branchName) return false;
    const metadata = chat.metadata ?? {};
    return metadata.lumicache_simulation === job.ticket.id ? metadata.lumicache_simulation_source === job.sources.chat.id
      : job.ticket.copy === "branch" && metadata.branched_from === job.sources.chat.id;
  }
  private async discard(user: string, job: Job, chatId: string) {
    const chat = await this.api.chats.get(chatId, user);
    if (!chat) return;
    if (!this.ours(chat, job)) throw new Error(t("health.service.theCopySIdentityChangedItWasPreserved"));
    if (hasAudio(await this.api.chat.getMessages(chatId))) throw new Error(t("health.service.theCopyContainsAudioAttachmentsSoItWasKept"));
    if (!await this.api.chats.delete(chatId, user)) throw new Error(t("health.service.theTemporaryBranchCouldNotBeDeleted"));
  }
  cancel(user: string, session: string | undefined, id: string) {
    const job = this.jobs.get(id);
    if (!job || job.user !== user || job.session !== session) throw new Error(t("health.service.thisSimulationIsNoLongerAvailableInThisBrowser"));
    if (job.running) job.cancelled = true; else { clearTimeout(job.timer); this.jobs.delete(id); }
    return job;
  }
  /** A branch the browser made but never handed over is removed here, where its contents can be checked first. */
  async abandon(user: string, session: string | undefined, id: string, scratchChatId: string) {
    const job = this.cancel(user, session, id);
    if (!job.running) await this.discard(user, job, scratchChatId);
  }
  async run(user: string, session: string | undefined, id: string, scratchChatId: string): Promise<SimulationReport> {
    const job = this.jobs.get(id);
    if (!job || job.user !== user || job.session !== session || job.running || job.expires < Date.now()) throw new Error(t("health.service.thisSimulationTicketExpiredOrBelongsToAnotherBrowser"));
    job.running = true;
    let scratch: ChatDTO;
    try {
      const candidate = await this.api.chats.get(scratchChatId, user);
      if (!this.ours(candidate, job)) throw new Error(t("health.service.theSimulationCopyDoesNotMatchThisTicketNo"));
      scratch = candidate;
    } catch (error) { job.running = false; throw error; }
    clearTimeout(job.timer);
    const plan = scenarios(id, job.sources.messages?.at(-1)?.is_user === true);
    const report: SimulationReport = { sourceChatId: job.sources.chat.id, at: Date.now(), complete: false, steps: [], history: [], seed: id,
      limitations: [],
      health: { chatId: job.sources.chat.id, at: Date.now(), preset: job.sources.preset?.name ?? t("health.service.noPreset"), model: job.sources.connection.model,
        provider: job.sources.connection.provider, findings: [], entriesScanned: job.sources.lore.length, blocksScanned: 0 } };
    const clonedRules: string[] = [];
    if (scratch.metadata.lumicache_omitted_audio) report.limitations.push(t("health.service.audioAttachmentsWereExcludedFromTheDisposableCopyBecause", { p0: scratch.metadata.lumicache_omitted_audio }));
    try {
      const sourceMessages = await this.api.chat.getMessages(job.sources.chat.id), initialCopy = await this.api.chat.getMessages(scratch.id);
      // Audio added after preparation reached the branch. Stop before anything removes a message; cleanup keeps such a copy.
      if (hasAudio(initialCopy)) throw new Error(t("health.service.theChatGainedAudioAttachmentsDuringSetupRunThe"));
      if (sourceMessages.at(-1)?.id !== job.ticket.lastMessageId || sourceMessages.length !== initialCopy.length || sourceMessages.some((message, index) => message.content !== initialCopy[index].content || message.is_user !== initialCopy[index].is_user))
        throw new Error(t("health.service.theSourceConversationChangedBeforeTheSimulationStartedRetry"));
      // A branch keeps the source's variable tracking and fork markers. Without them the copy's deletions cannot replay variable state.
      if (scratch.metadata.lumicache_simulation !== id) {
        const metadata = { ...scratch.metadata };
        for (const key of BRANCH_METADATA) delete metadata[key];
        scratch = await this.api.chats.update(scratch.id, { metadata: { ...metadata, lumicache_simulation: id, lumicache_simulation_source: job.sources.chat.id, lumicache_omitted_audio: 0 } }, user);
      }
      // The branch already points its anchor at the copied message. The import records the anchor's position instead.
      const anchorIndex = job.ticket.copy === "branch" ? initialCopy.findIndex(message => message.id === scratch.metadata.context_history_anchor_message_id) : Number(scratch.metadata.lumicache_simulation_anchor);
      if (Number.isInteger(anchorIndex) && anchorIndex >= 0 && initialCopy[anchorIndex]) {
        if (scratch.metadata.context_history_anchor_message_id !== initialCopy[anchorIndex].id)
          scratch = await this.api.chats.update(scratch.id, { metadata: { ...scratch.metadata, context_history_anchor_message_id: initialCopy[anchorIndex].id } }, user);
        report.limitations.push(t("health.service.theCurrentContextAnchorIsPreservedForFutureScenarios"));
      }
      const branchPreset = await this.api.presets.getActive(scratch.id, user);
      if (branchPreset.preset_id !== job.sources.active.preset_id || stableJson(branchPreset.block_states) !== stableJson(job.sources.active.block_states))
        throw new Error(t("health.service.theDisposableBranchDoesNotResolveToTheSource"));
      for (const rule of job.sources.regex) if (rule.scope === "chat" && rule.scope_id === job.sources.chat.id) {
        const { id: _id, created_at: _created, updated_at: _updated, ...fields } = rule;
        const clone = await this.api.regex_scripts.create({ ...fields, script_id: await uuid(), folder: "", scope_id: scratch.id, preset_id: null }, user);
        clonedRules.push(clone.id);
      }
      const sourceBefore = signature(await this.api.chat.getMessages(job.sources.chat.id));
      let totalCharacters = 0, completed = 0;
      const reportedContext = new Set<string>();
      const contextFor = (result: DryRunResultDTO): InspectionContext => ({ userId: user, chatId: scratch.id, generationId: id, isDryRun: true, signal: new AbortController().signal,
        interceptorDeadlineAt: Date.now(), mainDispatch: { dispatchKind: "concrete", connectionDispatchRevision: null,
          descriptor: { connectionId: job.sources.connection.id, provider: result.provider, model: result.model, endpointOrigin: "Simulation", connectionDispatchRevision: null } } });
      const readSnapshot = (result: PreparedPreview) => {
        if (!result.request_messages) throw new Error(t("health.service.theHostDidNotReturnPreparedRequestMessagesUpdate"));
        const after = snapshot(result.request_messages, contextFor(result));
        totalCharacters += after.messages.reduce((n, message) => n + message.header.length + message.body.length, 0);
        if (totalCharacters > 256_000_000) throw new Error(t("health.service.theSimulationReportExceedsThe256MillionCharacterLimit"));
        return after;
      };
      const [referenceScenario, regenerateScenario, newTurnScenario] = plan.scenarios;
      const cutoffs = historicalCutoffs(sourceMessages), replied = cutoffs.at(-1) === sourceMessages.length - 1;
      const checkpoint = (name: string) => {
        this.assertIdle(user, job.sources.chat.id);
        if (job.cancelled) throw new Error(t("health.service.simulationCancelledCompletedPreviewsAreShownBelow"));
        this.progress(user, job.session, completed++, name);
      };
      const rewind = async (cutoff: number) => {
        const current = await this.api.chat.getMessages(scratch.id);
        if (anchorIndex >= cutoff) {
          const metadata = { ...(await this.api.chats.get(scratch.id, user))!.metadata }; delete metadata.context_history_anchor_message_id;
          await this.api.chats.update(scratch.id, { metadata }, user);
        }
        for (const message of current.slice(cutoff).reverse()) await this.api.chat.deleteMessage(scratch.id, message.id);
      };
      let base: { result: PreparedPreview; snapshot: Snapshot; outline: OutlineTurn[] } | undefined;
      const record = async (scenario: SimulationScenario, result: PreparedPreview) => {
        const after = readSnapshot(result), outline = promptOutline(after, result.request_messages!, result.breakdown);
        const changedSources = base ? changedBreakdown(base.result, result) : [];
        const comparison = compare(base?.snapshot ?? null, after);
        if (comparison.kind === "first") comparison.summary = t("health.service.referencePromptForTheForwardSimulationNoModelRequest");
        const tolerated = base ? await this.tolerated(user, base.result.request_messages!, result.request_messages!, comparison, contextFor(result)) : false;
        const timeline = buildTimeline(base?.snapshot ?? null, base?.outline ?? null, after, outline, comparison, tolerated);
        if (!base) {
          const settings = await this.settings(user);
          report.health = withCacheTtl(await classifyDepth(analyze(job.sources, result), settings, result.messages, this.api, user), job.sources, settings);
          for (const finding of report.health.findings) if (finding.id.startsWith("context-")) reportedContext.add(finding.id);
          if (scratch.metadata.lumicache_omitted_audio) report.health.findings.push({ id: "audio-not-simulated", level: "unknown", title: t("health.service.audioAttachmentCachingWasNotSimulated"), source: t("health.service.attachments"),
            detail: t("health.service.audioAttachmentsWereExcludedFromTheDisposableCopyTo", { p0: scratch.metadata.lumicache_omitted_audio }), suggestion: t("health.service.useTheOriginalRequestSDiffAndSavedProvider") });
          base = { result, snapshot: after, outline };
        }
        else for (const finding of clippingFindings(result.contextClipStats).filter(f => f.level !== "info")) {
          if (reportedContext.has(finding.id)) continue;
          reportedContext.add(finding.id);
          report.health.findings.push({ ...finding, id: `step-${report.steps.length}-${finding.id}`, source: scenario.name });
        }
        report.steps.push({ name: scenario.name, purpose: scenario.purpose, inputs: scenario.messages, snapshot: after, comparison, clipping: result.contextClipStats, changedSources, timeline });
        if (comparison.kind === "break") report.health.findings.push({ id: `simulation-${report.steps.length}`, level: tolerated ? "info" : "issue", category: "Simulation", title: t("health.service.theAssembledPrefixChanged", { p0: scenario.name }), source: changedSources.join(", ") || t("health.service.assembledPrompt"),
          detail: comparison.summary, suggestion: t("health.service.openThisStepSDiffToSeeWhatChanged") });
      };
      // New turn needs the latest reply in history and the reference needs it gone, so it builds first.
      checkpoint(newTurnScenario.name);
      for (const message of newTurnScenario.messages) await this.api.chat.appendMessage(scratch.id, { role: message.role, content: String(message.content) }, { triggerGeneration: false });
      const nextTurn = await this.preview(user, job.sources, scratch.id);
      await rewind(replied ? sourceMessages.length - 1 : sourceMessages.length);
      checkpoint(referenceScenario.name);
      await record(referenceScenario, await this.preview(user, job.sources, scratch.id));
      checkpoint(regenerateScenario.name);
      await record(regenerateScenario, await this.preview(user, job.sources, scratch.id, "regenerate"));
      await record(newTurnScenario, nextTurn);
      const historical: Array<{ cutoff: number; preview: PreparedPreview; step: SimulationReport["steps"][number] }> = [];
      for (const cutoff of [...cutoffs].reverse()) {
        checkpoint(t("health.service.pastTurnThroughMessage", { p0: cutoff }));
        await rewind(cutoff);
        const result = await this.preview(user, job.sources, scratch.id), after = readSnapshot(result);
        const saved = await this.api.generate.getBreakdown(sourceMessages[cutoff].id, user);
        const recorded = saved?.messages?.map(message => ({ ...message, role: message.role as "user" | "assistant" | "system" }));
        const step = { name: t("health.service.historyThroughMessage", { p0: cutoff }), purpose: t("health.service.whatActuallyHappenedNextInYourChatAddedOn"), inputs: [],
          snapshot: after, comparison: compare(null, after), clipping: result.contextClipStats, changedSources: [], historyThrough: cutoff,
          recordedUsage: reportedUsage(saved, sourceMessages[cutoff].id),
          ...(recorded ? { recordedPrompt: readSnapshot({ ...result, model: saved!.model, provider: saved!.provider, request_messages: recorded }) } : {}) };
        historical.unshift({ cutoff, preview: result, step }); report.history = historical.map(item => item.step);
      }
      let earlierOutline: OutlineTurn[] | null = null;
      for (const [index, item] of historical.entries()) {
        item.step.comparison = compare(historical[index - 1]?.step.snapshot ?? null, item.step.snapshot);
        if (!index) { item.step.comparison.summary = t("health.service.referencePromptForTheHistoricalReconstructionBuiltUsingToday"); item.step.purpose = t("health.service.theOldestOfYourRecentTurnsPastTurnsBuild"); }
        item.step.changedSources = index ? changedBreakdown(historical[index - 1].preview, item.preview) : [];
        const earlier = historical[index - 1], outline = promptOutline(item.step.snapshot, item.preview.request_messages!, item.preview.breakdown);
        const tolerated = earlier ? await this.tolerated(user, earlier.preview.request_messages!, item.preview.request_messages!, item.step.comparison, contextFor(item.preview)) : false;
        item.step.timeline = buildTimeline(earlier?.step.snapshot ?? null, earlierOutline, item.step.snapshot, outline, item.step.comparison, tolerated);
        earlierOutline = outline;
        if (item.step.comparison.kind === "break") report.health.findings.push({ id: `historical-${item.cutoff}`, level: tolerated ? "info" : "issue", category: "Simulation", title: t("health.service.reconstructedPrefixChanged", { p0: item.step.name }), source: item.step.changedSources.join(", ") || t("health.service.historicalReconstruction"),
          detail: item.step.comparison.summary, suggestion: t("health.service.compareTheReconstructedPromptsSavedHistoricalUsageIsShown") });
      }
      report.limitations.push(cutoffs.length ? t("health.service.reconstructedPastTurnsWithTodaySConfigurationHistoricalSettings", { p0: cutoffs.length }) : t("health.service.noEarlierCompletedUserAssistantTurnsWereAvailableFor"));
      if (signature(await this.api.chat.getMessages(job.sources.chat.id)) !== sourceBefore) report.limitations.push(t("health.service.theOriginalConversationChangedWhileTheSimulationRanThis"));
      if (signature(await collectSources(this.api, user, job.sources.input)) !== signature(job.sources)) throw new Error(t("health.service.theChatConfigurationChangedDuringSimulationThePreviewsAre"));
      report.complete = true;
    } catch (error) { report.error = errorText(error); }
    finally {
      const errors: string[] = [];
      for (const ruleId of clonedRules) try { await this.api.regex_scripts.delete(ruleId, user); } catch (error) { errors.push(t("health.service.temporaryRegex", { p0: ruleId, p1: errorText(error) })); }
      try { await this.discard(user, job, scratch.id); } catch (error) { errors.push(errorText(error)); }
      if (errors.length) { report.cleanupError = errors.join("\n"); report.scratchChatId = scratch.id; }
      this.jobs.delete(id);
    }
    return report;
  }
}
function changedBreakdown(before: DryRunResultDTO, after: DryRunResultDTO): string[] {
  const group = (preview: DryRunResultDTO) => {
    const map = new Map<string, string[]>();
    for (const entry of preview.breakdown) {
      if (entry.type === "chat_history") continue;
      const key = entry.blockId || `${entry.type}:${entry.name}`;
      map.set(key, [...map.get(key) ?? [], `${entry.role ?? ""}\n${entry.content ?? ""}`]);
    }
    return map;
  };
  const old = group(before), next = group(after), names = new Map([...before.breakdown, ...after.breakdown].map(entry => [entry.blockId || `${entry.type}:${entry.name}`, entry.name]));
  return [...new Set([...old.keys(), ...next.keys()])].filter(key => stableJson(old.get(key)) !== stableJson(next.get(key))).map(key => names.get(key) || key);
}
