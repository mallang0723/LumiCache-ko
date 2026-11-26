import { t } from "../i18n";
import type { RegexScriptDTO } from "lumiverse-spindle-types";
import { scanText } from "./macro-findings";
import type { MacroOptions } from "./macros";
import type { Finding } from "./types";
/** The text of a prompt rule whose macros the host will run. */
export function regexMacroFields(script: RegexScriptDTO, preset: boolean): [string, string][] {
  if (script.disabled || !script.target?.includes("prompt") || !script.placement?.length) return [];
  const fields: [string, string][] = [];
  if (script.substitute_macros && script.substitute_macros !== "none") fields.push([t("health.regex.matchPattern"), script.find_regex]);
  // The native preset pipeline resolves macros again after prompt regexes, even in 'none'/'find' mode.
  if (preset || ["raw", "escaped", "after"].includes(script.substitute_macros)) fields.push([t("health.regex.replacement"), script.replace_string]);
  return fields;
}
export function regexFindings(scripts: RegexScriptDTO[], preset: boolean, options: MacroOptions): Finding[] {
  const result: Finding[] = [];
  for (const script of scripts) {
    if (script.disabled || !script.target?.includes("prompt") || !script.placement?.length) continue;
    const location = { category: "Regex" as const, group: script.scope === "chat" ? t("health.regex.chat") : script.scope === "character" ? t("labels.category.Character") : t("health.regex.globalPreset"), item: script.name, itemId: script.id };
    const source = t("health.regex.regex", { p0: script.name }), add = (id: string, level: "issue" | "risk", title: string, detail: string, evidence?: string[]) => result.push({ ...location, source, id: `regex-${script.id}-${id}`, level, title, detail, evidence,
      suggestion: level === "issue" ? t("health.regex.useStableReplacementsWithoutMovingDepthLimitsInThe") : t("health.regex.compareASimulationOrTheCacheDiffToCheck") });
    const history = script.placement.some(value => value === "user_input" || value === "ai_output");
    // Older messages never change again, so the deepest edge of the window is how much of the tail moves.
    const min = script.min_depth ?? 0, max = script.max_depth ?? null, ended = max !== null && max >= 0, depth = ended ? max + 1 : min;
    if (history && depth > 0 && (!ended || max >= min)) result.push({ ...location, source, category: "Depth Mutable", group: t("health.regex.regex2", { p0: location.group }), groupId: `regex:${script.scope}`, id: `regex-${script.id}-depth`, level: "depth", depth, problematic: depth > 5, title: t("health.regex.depth", { p0: depth }), evidence: [t("health.regex.depth2", { p0: min, p1: ended ? max : t("health.regex.anyDepth") })],
      detail: ended ? t("health.regex.thisRuleStopsApplyingOnceAMessagePassesDepth", { p0: max }) : t("health.regex.thisRuleStartsApplyingToAMessageAtThis"), suggestion: t("health.regex.comparedWithYourAcceptableDepthAndOptionalHistoryToken") });
    const activation = script.metadata?.prompt_activation as { mappings?: unknown[]; lifetime?: string } | undefined;
    if (script.preset_id && activation?.mappings?.length) add("activation", "issue", t("health.regex.changesPresetBlockActivation"), t("health.regex.regexMatchesEnableOrDisablePresetBlocksAsConversation"), [activation.lifetime === "chat" ? t("health.regex.chatWideActivation") : t("health.regex.latestMessageActivation")]);
    const actions = Array.isArray(script.metadata?.match_actions) ? script.metadata.match_actions.filter((value: unknown) => ["move_top", "move_bottom", "repeat_back"].includes(String(value))) : [];
    if (actions.length) add("operations", "risk", t("health.regex.movesOrRepeatsMatchedText"), t("health.regex.theseOperationsRearrangeTextOrReuseAPriorMessage"), actions.map((value: unknown) => String(value)));
    for (const [field, text] of regexMacroFields(script, preset)) result.push(...scanText(text, `${source} / ${field}`, `regex-${script.id}-${field}`, { ...options, unknownCaptures: field === t("health.regex.replacement") }).map(finding => ({ ...finding, ...location, title: `${field}: ${finding.title.toLowerCase()}` })));
  }
  return result;
}
