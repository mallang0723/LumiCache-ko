import { t } from "../i18n";
import type { SpindleAPI } from "lumiverse-spindle-types";
import { LUMIBOOKS_IDS } from "../shared";
import { isMissingEndpoint, readLumiBooksMode } from "../integrations";
import type { Finding } from "./types";

export const LUMIBOOKS_URL = "https://github.com/AMousePad/LumiBooks";
const OVERFLOW = t("health.memory.yourContextWillEventuallyOverflowWithoutAMethodOf");
const BASE = { level: "risk", category: "Context", source: t("health.memory.context"), item: t("health.memory.historyOverflow") } as const;
const MISSING: Finding = { ...BASE, id: "lumibooks-missing", title: t("health.memory.lumiBooksIsNotRunning"),
  detail: t("health.memory.lumiBooksIsRecommendedToPreventThat", { p0: OVERFLOW }), suggestion: t("health.memory.installAndEnableLumiBooksThenTurnOnItsCache"), link: { label: t("health.memory.findItHere"), url: LUMIBOOKS_URL } };
const OFF: Finding = { ...BASE, id: "lumibooks-cache-friendly-off", title: t("health.memory.lumiBooksCacheFriendlyModeIsOff"),
  detail: t("health.memory.lumiBooksIsRunningButItsCacheFriendlyModeIs", { p0: OVERFLOW }), suggestion: t("health.memory.turnOnCacheFriendlyModeInLumiBooks") };
const UNCONFIRMED: Finding = { ...BASE, id: "lumibooks-mode-unknown", title: t("health.memory.cannotConfirmLumiBooksCacheFriendlyMode"),
  detail: t("health.memory.lumiBooksIsRunningButItDidNotReportWhether", { p0: OVERFLOW }), suggestion: t("health.memory.updateLumiBooksAndOpenItOnceThenMakeSure"), link: { label: t("health.memory.getTheLatestVersion"), url: LUMIBOOKS_URL } };
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Warns only on evidence. A host error says nothing about LumiBooks, so it stays quiet. */
export async function memoryFinding(api: Pick<SpindleAPI, "rpcPool">, user: string, settleMs = 1500): Promise<Finding[]> {
  try {
    let result = await readLumiBooksMode(api, user);
    if (!result) {
      let running = false;
      for (const publisher of LUMIBOOKS_IDS) {
        try { await api.rpcPool.read(`${publisher}.phoneline`); running = true; }
        catch (error) { if (!isMissingEndpoint(error)) running = true; }
      }
      if (!running) return [structuredClone(MISSING)];
      // Either fork can publish its mode after the user's settings finish loading.
      await wait(settleMs); result = await readLumiBooksMode(api, user);
      if (!result) return [structuredClone(UNCONFIRMED)];
    }
    return result.mode?.cacheFriendly === true ? [] : [structuredClone(OFF)];
  } catch { return []; }
}
