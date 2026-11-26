import { roleLabel } from "../i18n/labels";
import { t } from "../i18n";
import type { SpindleFrontendContext, SpindleModalHandle } from "lumiverse-spindle-types";
import type { AuditInput, Finding, HealthReport, SimulationReport, SimulationStep, SimulationTicket, TimelineRow } from "../health/types";
import { DEFAULT_ACCEPTABLE_DEPTH, DEFAULT_SETTINGS, errorText, type Classification, type Settings, type Snapshot } from "../shared";
import { validateSettings } from "../settings";
import type { Bridge } from "./bridge";
import { button, el, externalLink } from "./elements";
import { renderPrompt, renderTurnDiff } from "./diff";
import { isProblem, KIND_LABELS, renderTimeline, turnName, type TimelineView } from "./timeline";
import { simulate } from "./simulation";
import { AutoHealth, healthKey } from "./auto-health";
import { actionable, filtered, healthPill, renderFindings } from "./findings";
import { icon } from "./icons";
import { readComposition } from "./composition";

const SOURCE_EVENTS = ["SETTINGS_UPDATED", "PRESET_CHANGED", "PRESET_DELETED", "PRESET_PROFILE_CHANGED", "CONNECTION_PROFILE_LOADED", "MAIN_API_CHANGED",
  "WORLD_BOOK_CHANGED", "WORLD_BOOK_LIBRARY_CHANGED", "WORLD_BOOK_DELETED", "WORLD_BOOK_ENTRY_CHANGED", "WORLD_BOOK_ENTRY_DELETED", "SPINDLE_BATCH_CHANGED", "CHARACTER_EDITED", "CHARACTER_LIBRARY_CHANGED", "PERSONA_CHANGED",
  "REGEX_SCRIPT_CHANGED", "REGEX_SCRIPT_DELETED", "MESSAGE_SENT", "MESSAGE_EDITED", "MESSAGE_DELETED", "MESSAGE_SWIPED", "SWIPE_EDITED", "CHAT_CHANGED", "GENERATION_BREAKDOWN_READY"];
type Page = "health" | "simulation";
const LUMIAGENT_URL = "https://github.com/AMousePad/LumiAgent";
const TEST_LABELS = [t("ui.health.reference"), t("ui.health.regenerate"), t("ui.health.newTurn")];
type TestState = "held" | "allowed" | "broken";
const testState = (step: SimulationStep): TestState => step.comparison.kind !== "break" ? "held" : step.timeline?.tolerated ? "allowed" : "broken";
/** A lane's first prompt is what the rest compare against, so it is not a test. */
function simulationTests(result: SimulationReport) {
  return [...result.steps.flatMap((step, index) => index ? [{ lane: "steps" as const, index, step, label: TEST_LABELS[index] ?? step.name }] : []),
    ...result.history.flatMap((step, index) => {
      const ago = result.history.length - 1 - index;
      return index ? [{ lane: "history" as const, index, step, label: ago ? t("ui.health.ago", { p0: ago, p1: ago === 1 ? "turn" : "turns" }) : t("ui.health.latestTurn") }] : [];
    })];
}
function testSentence(step: SimulationStep) {
  const data = step.timeline!, first = data.rows.find(row => row.root);
  if (data.routeChanged) return t("ui.health.theConnectionOrModelChangedSoTheWholePrompt");
  if (first) {
    const place = t("ui.health.message", { p0: (first.newIndex ?? first.oldIndex ?? 0) + 1, p1: turnName(first) });
    return data.tolerated ? t("ui.health.changesStartAtThatIsInsideYourAllowedTail", { p0: place }) : t("ui.health.cacheBreaksAt", { p0: place });
  }
  if (step.comparison.kind === "first") return t("ui.health.thisIsTheStartingPromptTheTestsCompareAgainst");
  return step.comparison.kind === "append" ? t("ui.health.onlyNewTextWasAddedAtTheEndEverything") : t("ui.health.nothingChangedTheWholePromptStaysCached");
}
/** A break before the allowed tail can leave no checkpoint that far back, so the unchanged prefix may not be read either. */
export function cacheMeter(step: SimulationStep, settings: Settings): HTMLElement[] {
  const data = step.timeline!, atRisk = testState(step) === "broken" && !data.routeChanged && data.kept > 0 && data.rewritten > 0;
  const total = Math.max(1, data.kept + data.rewritten + data.added), meter = el("div", `lc-meter${atRisk ? " lc-meter-risk" : ""}`); meter.setAttribute("aria-hidden", "true");
  for (const [name, value] of [["kept", data.kept], ["lost", data.rewritten], ["new", data.added]] as const) { const part = el("i", `lc-meter-${name}`); part.style.flexGrow = String(value); meter.append(part); }
  const share = (value: number) => `${Math.round(value / total * 100)}%`;
  const tail = t("ui.health.depth", { p0: settings.acceptableDepth ?? DEFAULT_ACCEPTABLE_DEPTH, p1: settings.acceptableTokens != null ? t("ui.health.andTokens", { p0: settings.acceptableTokens.toLocaleString() }) : "" });
  const parts = atRisk
    ? [t("ui.health.isConsistentButAtRiskOfInvalidationDueTo", { p0: share(data.kept), p1: share(data.rewritten), p2: tail })]
    : [t("ui.health.cacheConsistent", { p0: share(data.kept) }), data.rewritten ? t("ui.health.recached", { p0: share(data.rewritten) }) : ""];
  return [meter, el("p", `lc-muted lc-meter-copy${atRisk ? " lc-meter-copy-risk" : ""}`, [...parts, data.added ? t("ui.health.new", { p0: share(data.added) }) : ""].filter(Boolean).join(" · "))];
}
// The host allows two modals per extension, and the review modal may hold one.
let turnModal: SpindleModalHandle | undefined;
export function closeTurnModal() { turnModal?.dismiss(); }
export interface TurnDetail { row: TimelineRow; before?: Snapshot | null; after: Snapshot; tolerated: boolean; notes?: Finding[] }
/** One message of a timeline: why it matters, where it came from, and its side by side diff. */
export function openTurnModal(ctx: SpindleFrontendContext, client: Bridge, { row, before, after, tolerated, notes = [] }: TurnDetail) {
  closeTurnModal();
  const position = (row.newIndex ?? row.oldIndex ?? 0) + 1;
  const modal = ctx.ui.showModal({ title: t("ui.health.message2", { p0: position, p1: KIND_LABELS[row.kind] }), width: 1100, maxHeight: 820 }); turnModal = modal;
  modal.onDismiss(() => { if (turnModal === modal) turnModal = undefined; });
  const body = el("div", "lc-root lc-modal lc-turn-modal");
  body.append(el("h3", "", turnName(row)), el("p", `lc-turn-why${isProblem(row) ? " lc-turn-why-bad" : ""}`, turnSentence(row, tolerated)));
  const sources = row.sources.length ? row.sources : row.parts.map(part => part.label);
  if (sources.length) {
    const from = el("div", "lc-turn-sources"); from.append(el("strong", "", isProblem(row) ? t("ui.health.changedPart") : t("ui.health.comesFrom")));
    for (const label of sources.slice(0, 12)) { const kind = row.parts.find(part => part.label === label)?.kind ?? row.kind, chip = el("span", "lc-tl-key", label); chip.dataset.kind = kind; chip.prepend(el("i")); from.append(chip); }
    body.append(from);
  }
  if (notes.length) { const list = el("div", "lc-turn-notes"); list.append(el("strong", "", t("ui.health.healthFound"))); for (const note of notes) list.append(el("p", "lc-muted", `${note.title}. ${note.suggestion}`)); body.append(list); }
  const same = !isProblem(row) && row.status !== "new";
  body.append(renderTurnDiff(before ?? undefined, after, { oldIndex: row.oldIndex, newIndex: row.newIndex, headerChanged: row.headerChanged, same }, client));
  modal.root.replaceChildren(body);
}
function turnSentence(row: TimelineRow, tolerated: boolean) {
  const place = row.root ? tolerated ? t("ui.health.changesStartHereInsideYourAllowedTail") : t("ui.health.cacheBreaksHereBecauseThisIsOutsideYourTail") : "";
  switch (row.status) {
    case "changed": return t("ui.health.thisMessageSTextChangedFromThePreviousPrompt", { p0: place });
    case "added": return t("ui.health.thisMessageWasNotInThePreviousPromptAnd", { p0: place });
    case "removed": return t("ui.health.thisMessageWasInThePreviousPromptAndIs", { p0: place });
    case "rewritten": return t("ui.health.thisMessageDidNotChangeButItSitsAfter");
    case "new": return t("ui.health.newTextAtTheEndOfThePromptThis");
    case "kept": return t("ui.health.thisMessageDidNotChangeAndSitsBeforeAny");
    default: return t("ui.health.partOfTheStartingPromptTheTestsCompareAgainst");
  }
}
export class HealthPanel {
  readonly root = el("div", "lc-health");
  private report?: HealthReport;
  private reportKey = "";
  private simulation?: SimulationReport;
  private simulationKey = "";
  private ticket?: SimulationTicket;
  private runningChat?: string;
  private status = "";
  private error = "";
  private auditError = "";
  private disposed = false;
  private started = false;
  private liveBusy = false;
  private reviewBusy = false;
  private lastKey = "";
  private page: Page = "health";
  private lane: "steps" | "history" = "steps";
  private timeline?: { key: string; view: TimelineView };
  private step = 0;
  private open = new Set<string>();
  private unsubscribe: (() => void)[] = [];
  private settings = DEFAULT_SETTINGS;
  private toggleCategory?: (category: Classification) => void;
  private savingSettings = false;
  readonly auto: AutoHealth;
  constructor(private ctx: SpindleFrontendContext, private bridge: Bridge, private input: () => AuditInput | null, private composition = readComposition) {
    this.auto = new AutoHealth({ input, check: async value => bridge.call("audit", { ...value, composition: await this.composition() }),
      result: (report, value) => { this.report = report; this.reportKey = healthKey(value); this.auditError = ""; },
      error: error => { this.auditError = errorText(error); },
      changed: () => { if (this.page === "health") this.render(); } });
    this.unsubscribe.push(ctx.onBackendMessage(raw => {
      const event = raw as { type: string; completed: number; name: string; id?: string };
      if (event?.type === "agentDiagnostic" && typeof event.id === "string") void this.runFromAgent(event.id);
      if (event?.type === "simulationProgress" && this.ticket && this.runningChat) { this.status = t("ui.health.building", { p0: event.name }); this.render(); }
    }));
    this.render();
  }
  start() {
    if (this.started) return; this.started = true;
    this.unsubscribe.push(this.ctx.state!.subscribe("chat.active", () => { this.liveBusy = false; this.reviewBusy = false; this.sync(); }));
    for (const name of SOURCE_EVENTS) this.unsubscribe.push(this.ctx.events.on(name, payload => {
      const chat = (payload as { chatId?: string; chat_id?: string } | null)?.chatId ?? (payload as { chat_id?: string } | null)?.chat_id;
      if (chat && chat !== this.input()?.chatId) return;
      this.auto.sync(); this.auto.invalidate();
    }));
    this.unsubscribe.push(this.ctx.events.on("GENERATION_STARTED", payload => { if (this.currentEvent(payload)) this.setLive(true); }));
    for (const name of ["GENERATION_ENDED", "GENERATION_STOPPED"]) this.unsubscribe.push(this.ctx.events.on(name, payload => {
      if (this.currentEvent(payload)) { this.setLive(false); this.auto.invalidate(); }
    }));
    this.unsubscribe.push(this.ctx.events.on("CONNECTED", () => this.auto.invalidate()));
    this.sync();
  }
  configure(settings: Settings, toggle: (category: Classification) => void) {
    const next = validateSettings(settings), changed = JSON.stringify(next) !== JSON.stringify(this.settings);
    const policyChanged = next.acceptableDepth !== this.settings.acceptableDepth || next.acceptableTokens !== this.settings.acceptableTokens || next.cacheTtl !== this.settings.cacheTtl || next.autoRefreshEnabled !== this.settings.autoRefreshEnabled || next.autoRefreshMinutes !== this.settings.autoRefreshMinutes;
    this.settings = next; this.toggleCategory = toggle;
    if (policyChanged) this.auto.invalidate();
    if (changed) this.render();
  }
  setSaving(value: boolean) { this.savingSettings=value; this.render(); }
  private currentEvent(payload: unknown) { const id = (payload as { chatId?: string } | null)?.chatId; return !id || id === this.input()?.chatId; }
  sync() { this.auto.suspend(this.liveBusy || this.reviewBusy || !!this.runningChat); this.auto.sync(); this.render(); }
  setLive(value: boolean) { if (value === this.liveBusy) return; this.liveBusy = value; this.auto.suspend(value || this.reviewBusy || !!this.runningChat); this.render(); }
  setReview(value: boolean) { if (value === this.reviewBusy) return; this.reviewBusy = value; this.auto.suspend(value || this.liveBusy || !!this.runningChat); this.render(); }
  show(page: Page) { if (this.page !== page) { this.page = page; this.render(); } }
  private empty(title: string, text?: string, type: "shield" | "play" = "shield") {
    const box = el("div", "lc-empty"); box.append(icon(type, "lc-empty-icon"), el("h3", "", title)); if (text) box.append(el("p", "lc-muted", text)); return box;
  }
  private failure(message: string) {
    const detail = el("details", "lc-error-detail"); detail.append(el("summary", "", t("ui.health.checkUnavailable")), el("p", "lc-error", message)); return detail;
  }
  render() {
    if (this.disposed) return;
    const key = healthKey(this.input()); if (key !== this.lastKey) { this.lastKey = key; this.auditError = ""; this.error = ""; }
    const parent = this.root.closest<HTMLElement>(".lc-content"), scroll = parent?.scrollTop;
    const focused = this.root.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.focus : undefined;
    this.root.replaceChildren();
    if (!this.input()) this.root.append(this.empty(t("ui.health.openAChat"), t("ui.health.yourCacheCheckWillAppearHere")));
    else {
      if (this.page === "health") this.renderHealth(); else this.renderSimulation();
      const promo = el("p", "lc-promo"); promo.append(t("ui.health.struggling"), el("strong", "", "LumiAgent"), t("ui.health.integratesWithThisExtensionToHelpMakeThingsCache"), externalLink(t("ui.health.here"), LUMIAGENT_URL), ".");
      this.root.append(promo);
    }
    if (parent && scroll !== undefined) parent.scrollTop = scroll;
    if (this.page === "simulation") this.timeline?.view.attached();
    if (focused) this.root.querySelector<HTMLElement>(`[data-focus="${focused}"]`)?.focus({ preventScroll: true });
  }
  private renderHealth() {
    const report = this.reportKey === healthKey(this.input()) ? this.report : undefined;
    const toolbar = el("div", "lc-section-toolbar");
    if (report) toolbar.append(healthPill(actionable(report.findings), this.auto.stale, this.settings.hiddenCategories, category => {
      if (this.toggleCategory) this.toggleCategory(category);
      else { this.settings = { ...this.settings, hiddenCategories: this.settings.hiddenCategories.includes(category) ? this.settings.hiddenCategories.filter(c=>c!==category) : [...this.settings.hiddenCategories,category] }; this.render(); }
    }));
    else toolbar.append(el("span", "lc-health-pending", this.auditError ? t("ui.health.checkUnavailable") : this.liveBusy || this.reviewBusy ? t("ui.health.waitingForGeneration") : t("ui.health.checkingHealth")));
    const refresh = button(t("ui.health.refresh"), () => { this.auditError = ""; this.auto.refresh(); }, "lc-quiet-button"); refresh.prepend(icon("refresh", this.auto.running ? "lc-spin" : ""));
    refresh.dataset.focus = "refresh-health"; refresh.setAttribute("aria-label", t("ui.health.refreshCacheHealth"));
    refresh.title = report ? t("ui.health.lastChecked", { p0: new Date(report.at).toLocaleTimeString() }) : t("ui.health.refreshCacheHealth");
    refresh.disabled = this.auto.running || !!this.runningChat || this.liveBusy || this.reviewBusy; toolbar.append(refresh); this.root.append(toolbar);
    for(const control of toolbar.querySelectorAll<HTMLButtonElement>(".lc-pill-toggle")) control.disabled=this.savingSettings;
    if (this.auditError) this.root.append(this.failure(this.auditError));
    if (report) {
      const rows = filtered(report.findings, this.settings.hiddenCategories);
      if (rows.length) this.root.append(renderFindings(rows, this.open));
      else this.root.append(actionable(report.findings).length ? this.empty(t("ui.health.categoriesHidden"), t("ui.health.selectACategoryAboveToShowItsFindings")) : this.empty(t("ui.health.nothingFlagged"), t("ui.health.noConcreteCacheRisksFoundInThisCheck")));
      if (report.findingsOmitted) this.root.append(el("p", "lc-muted", t("ui.health.moreFindingsExceedTheReportLimit", { p0: report.findingsOmitted })));
    } else if (!this.auditError && !this.liveBusy && !this.reviewBusy) {
      const skeleton = el("div", "lc-skeleton"); skeleton.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 3; i++) skeleton.append(el("div")); this.root.append(skeleton);
    }
    if ((this.liveBusy || this.reviewBusy) && report) this.root.append(el("p", "lc-inline-status", t("ui.health.updatesAfterGenerationFinishes")));
  }
  private renderSimulation() {
    const input = this.input(), result = this.simulationKey === healthKey(input) ? this.simulation : undefined;
    const view = el("div", "lc-sim"); this.root.append(view);
    const toolbar = el("div", "lc-section-toolbar"), run = button(result ? t("ui.health.runAgain") : t("ui.health.simulateCaching"), () => { void this.run(); }, "lc-primary"); run.prepend(icon("play"));
    run.dataset.focus = "simulate"; run.disabled = !!this.runningChat || this.liveBusy || this.reviewBusy;
    toolbar.append(run, el("span", "lc-muted", t("ui.health.testPromptsAndHistoricalCacheBehaviour"))); view.append(toolbar);
    if (this.runningChat) {
      const state = el("div", "lc-progress-card"), spinner = icon("refresh", "lc-spin"); state.setAttribute("role", "status");
      state.append(spinner, el("span", "", this.status || t("ui.health.preparingSimulation")));
      if (this.ticket) state.append(button(t("ui.health.cancel"), () => { void this.cancel(); }, "lc-text-button")); view.append(state); return;
    }
    if (this.error) view.append(this.failure(this.error));
    if (!result) { view.append(this.empty(t("ui.health.seeWhereYourCacheBreaks"), t("ui.health.buildsYourNextFewPromptsAndShowsEveryMessage"), "play")); return; }
    if (result.error) view.append(el("p", "lc-error", result.error));
    if (result.cleanupError) view.append(el("p", "lc-error", t("ui.health.cleanupNeeded", { p0: result.cleanupError, p1: result.scratchChatId ? t("ui.health.copy", { p0: result.scratchChatId }) : "" })));
    const tests = simulationTests(result), broken = tests.filter(test => testState(test.step) === "broken").length, allowed = tests.filter(test => testState(test.step) === "allowed").length;
    const verdict = el("div", `lc-verdict ${broken ? "lc-verdict-bad" : "lc-verdict-good"}`);
    verdict.append(icon(broken ? "x" : "check"), el("strong", "", !tests.length ? t("ui.health.noTestFinished") : broken ? t("ui.health.cacheBrokeInOfTests", { p0: broken, p1: tests.length }) : t("ui.health.cacheHeldInAllTests", { p0: tests.length })));
    if (allowed || !result.complete) verdict.append(el("span", "lc-muted", [allowed ? t("ui.health.insideYourAllowedTail", { p0: allowed }) : "", result.complete ? "" : t("ui.health.incompleteRun")].filter(Boolean).join(" \u00B7 ")));
    view.append(verdict);
    const picker = el("div", "lc-tests"); picker.setAttribute("role", "group"); picker.setAttribute("aria-label", t("ui.health.chooseATest"));
    const addGroup = (title: string, group: typeof tests) => {
      if (!group.length) return;
      const row = el("div", "lc-test-group"); row.append(el("span", "lc-test-group-name", title));
      for (const test of group) {
        const pick = button(test.label, () => { this.lane = test.lane; this.step = test.index; this.render(); }, `lc-test lc-test-${testState(test.step)}`);
        pick.prepend(el("i")); pick.dataset.focus = `test-${test.lane}-${test.index}`; pick.title = test.step.purpose;
        pick.setAttribute("aria-pressed", String(this.lane === test.lane && this.step === test.index)); row.append(pick);
      }
      picker.append(row);
    };
    addGroup(t("ui.health.futureTurns"), tests.filter(test => test.lane === "steps")); addGroup(t("ui.health.pastTurns"), tests.filter(test => test.lane === "history")); view.append(picker);
    const steps = result[this.lane]; this.step = Math.max(0, Math.min(this.step, steps.length - 1));
    const step = steps[this.step];
    if (step) {
      const card = el("section", "lc-test-card"), data = step.timeline;
      card.append(el("p", "lc-test-purpose", step.purpose));
      if (data) {
        card.append(el("p", "lc-test-result", testSentence(step)));
        card.append(...cacheMeter(step, this.settings));
      }
      if (this.lane === "history") card.append(el("p", "lc-muted", t("ui.health.rebuiltWithYourCurrentSettingsSoThisIsNot")));
      if (step.clipping?.messagesDropped) card.append(el("p", "lc-issue-ink", t("ui.health.historyMessagesClipped", { p0: step.clipping.messagesDropped })));
      view.append(card);
      if (data) {
        const key = `${result.seed}:${this.lane}:${this.step}`;
        if (this.timeline?.key !== key) { this.timeline?.view.dispose(); this.timeline = { key, view: renderTimeline(data, row => this.openTurn(result, steps, this.step, row)) }; }
        view.append(this.timeline.view.root);
      }
    }
    const details = el("details", "lc-run-details"); details.append(el("summary", "", t("ui.health.testDetails")));
    const body = el("div", "lc-details-body");
    if (step?.inputs.length) body.append(el("strong", "", t("ui.health.testInput")), el("pre", "lc-raw", step.inputs.map(message => `${roleLabel(message.role, true)}:\n${String(message.content)}`).join("\n\n")));
    if (step?.recordedPrompt) { const recorded = el("details"); recorded.append(el("summary", "", t("ui.health.savedOriginalPrompt"))); let opened = false; const saved = step.recordedPrompt;
      recorded.addEventListener("toggle", () => { if (recorded.open && !opened) { opened = true; recorded.append(renderPrompt(saved, this.bridge)); } }); body.append(recorded); }
    if (step?.recordedUsage?.read !== undefined) body.append(el("p", "lc-muted", t("ui.health.savedCacheReadTokens", { p0: step.recordedUsage.read.toLocaleString() })));
    for (const note of result.limitations) body.append(el("p", "lc-muted", note));
    details.append(body); view.append(details);
  }
  private openTurn(result: SimulationReport, steps: SimulationStep[], index: number, row: TimelineRow) {
    const sources = row.sources.length ? row.sources : row.parts.map(part => part.label);
    const notes = actionable(result.health.findings).filter(finding => finding.item && sources.some(source => source.includes(finding.item!))).slice(0, 4);
    // Future Turns all compare against the reference. Past Turns each build on the turn before.
    const before = this.lane === "steps" ? (index ? steps[0] : undefined) : steps[index - 1];
    openTurnModal(this.ctx, this.bridge, { row, before: before?.snapshot, after: steps[index].snapshot, tolerated: !!steps[index].timeline?.tolerated, notes });
  }
  private async begin(input: AuditInput) {
    this.runningChat = input.chatId; this.auto.suspend(true); this.error = ""; this.status = t("ui.health.preparingSimulation"); this.render(); await this.auto.idle();
  }
  private end() { this.runningChat = undefined; this.ticket = undefined; this.auto.suspend(this.liveBusy || this.reviewBusy); this.render(); }
  private setSimulation(result: SimulationReport, input: AuditInput) { this.simulation = result; this.simulationKey = healthKey(input); const tests = simulationTests(result), first = tests.find(test => testState(test.step) === "broken") ?? tests.find(test => testState(test.step) === "allowed") ?? tests[0]; this.lane = first?.lane ?? "steps"; this.step = first?.index ?? 0; }
  private async runFromAgent(id: string) {
    let claimed = false, ownsRun = false, kind: "audit" | "simulation" | undefined;
    try {
      const job = await this.bridge.call("agentClaim", { id }); claimed = true;
      kind = job.kind;
      if (this.runningChat) throw new Error(t("ui.health.lumiCacheIsAlreadyRunningADiagnosticInThisBrowser"));
      ownsRun = true; await this.begin(job.input); this.status = t("ui.health.diagnosticRequestedByLumiAgent"); this.render();
      const input = { ...job.input, agentJobId: id };
      if (job.kind === "audit") this.auto.accept(await this.bridge.call("audit", { ...input, composition: await this.composition() }), job.input);
      else { const result = await simulate(this.bridge, input, ticket => { this.ticket = ticket; this.render(); }); this.setSimulation(result, job.input);
        await this.bridge.call("agentFinish", { id, cleanupError: result.cleanupError, scratchChatId: result.scratchChatId }); }
    } catch (error) { this.error = errorText(error); if (kind === "audit") this.auditError = this.error;
      if (claimed) try { await this.bridge.call("agentFinish", { id, error: this.error }); } catch { /* Reconnection is needed to acknowledge cleanup. */ } }
    finally { if (ownsRun) this.end(); }
  }
  private async run() {
    const input = this.input(); if (!input || this.runningChat || this.liveBusy || this.reviewBusy) return;
    await this.begin(input);
    try { this.setSimulation(await simulate(this.bridge, input, ticket => { this.ticket = ticket; this.render(); }), input); }
    catch (error) { this.error = errorText(error); } finally { this.end(); }
  }
  private async cancel() {
    if (!this.ticket) return;
    try { await this.bridge.call("cancelSimulation", { id: this.ticket.id }); this.status = t("ui.health.finishingCleanup"); }
    catch (error) { this.error = errorText(error); } this.render();
  }
  dispose() { this.disposed = true; closeTurnModal(); this.timeline?.view.dispose(); this.auto.dispose(); for (const off of this.unsubscribe) off(); }
}
