import { t } from "../i18n";
import type { LlmMessageDTO, SpindleAPI } from "lumiverse-spindle-types";
import { validateSettings } from "../settings";
import { DEFAULT_ACCEPTABLE_DEPTH, type Settings } from "../shared";
import type { HealthReport } from "./types";
export async function classifyDepth(report: HealthReport, settings: Settings, messages: LlmMessageDTO[], api?: Pick<SpindleAPI,"tokens">, userId?: string) {
  const policy = validateSettings(settings);
  const history = messages.filter(m => m.__isChatHistory || (m as unknown as Record<string,unknown>).__chatHistorySource === true);
  const counts = new Map<number, { total_tokens: number; approximate: boolean }>();
  for (const finding of report.findings) {
    if (finding.level !== "depth") continue;
    const depth = finding.depth ?? 0;
    finding.problematic = depth > (policy.acceptableDepth ?? DEFAULT_ACCEPTABLE_DEPTH);
    if (policy.acceptableTokens !== null) {
      if (!counts.has(depth) && (history.length || depth === 0) && api) {
        const value = depth === 0 ? { total_tokens: 0, approximate: false } : await api.tokens.countMessages(history.slice(-depth), { model: report.model, userId });
        counts.set(depth,value);
      }
      const result = counts.get(depth);
      if (result) { finding.depthTokens = result.total_tokens; finding.tokenEstimate = result.approximate; }
      finding.problematic ||= !result || result.total_tokens > policy.acceptableTokens;
      finding.detail = result ? t("health.depth.historyMessagesTokensBehindThisPosition", { p0: depth, p1: result.approximate ? t("health.depth.approximately") : "", p2: result.total_tokens.toLocaleString() }) : t("health.depth.theHostDidNotExposeEnoughHistoryPlacementData");
    }
    finding.suggestion = finding.problematic ? t("health.depth.outsideYourAllowedTailForceConsistencyCanMoveIt")
      : t("health.depth.withinYourConfiguredToleranceThisIsNotAGuarantee");
  }
  return report;
}
