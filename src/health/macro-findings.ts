import { t } from "../i18n";
import { scanMacros, type MacroOptions, type VolatileMacro } from "./macros";
import type { Finding } from "./types";
const TITLES = { random: t("health.macro-findings.randomOutput"), clock: t("health.macro-findings.liveDateOrTime"), turn: t("health.macro-findings.changingConversationValue"), state: t("health.macro-findings.variableOperation"), condition: t("health.macro-findings.conditionalOutput"), opaque: t("health.macro-findings.macroNeedsRuntimeInspection"), variable: t("health.macro-findings.variableCheck") };
const DETAILS = { variable: t("health.macro-findings.thisTextDependsOnAVariable"), random: t("health.macro-findings.thisMacroCanProduceDifferentOutputEachTimeThe"), clock: t("health.macro-findings.thisValueChangesWithTheClock"), turn: t("health.macro-findings.thisValueDependsOnTheCurrentConversationSoRebuilding"), state: t("health.macro-findings.thisMacroChangesAVariableAndEmitsTheResult"), condition: t("health.macro-findings.aRuntimeValueControlsWhichContentEntersThePrompt"), opaque: t("health.macro-findings.theOutputCannotBeEstablishedByStaticInspection") };
export function effectFindings(effects: VolatileMacro[], source: string, id: string): Finding[] {
  const groups = new Map<string, VolatileMacro[]>();
  for (const effect of effects) { const key = `${effect.kind}:${effect.level}`; groups.set(key, [...groups.get(key) ?? [], effect]); }
  return [...groups.values()].map(rows => {
    const first = rows[0], suffix = first.kind === "clock" || first.kind === "turn" ? `dynamic-${first.kind}` : first.kind;
    return { id: `${id}-${suffix}${first.level === "risk" ? "-uncertain" : ""}`, level: first.level, source, title: TITLES[first.kind],
      evidence: [...new Set(rows.map(row => row.literal))].slice(0, 6),
      detail: [...new Set(rows.map(row => row.reason).filter((value): value is string => !!value))].slice(0, 2).join(" ") || DETAILS[first.kind],
      suggestion: first.level === "variabled" ? t("health.macro-findings.stableWhileThisVariableKeepsItsValueChangingIt") : first.level === "issue" ? t("health.macro-findings.keepThisValueOutsideTheStablePrefixOrStore") : t("health.macro-findings.useSimulationOrTheCacheDiffToCheckWhether") };
  });
}
export function scanText(content: string, source: string, id: string, options: MacroOptions = {}): Finding[] { return effectFindings(scanMacros(content, options).effects, source, id); }
