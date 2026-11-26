import { t } from "../i18n";
import type { SpindleAPI } from "lumiverse-spindle-types";
import { cacheModeEndpoint } from "../shared";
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
type Read = { state: "value"; value: { cacheFriendly?: unknown } | null } | { state: "missing" | "unknown" };
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Warns only on evidence. A host error says nothing about LumiBooks, so it stays quiet. */
export async function memoryFinding(api: Pick<SpindleAPI, "rpcPool">, user: string, settleMs = 1500): Promise<Finding[]> {
  const read = async (endpoint: string): Promise<Read> => {
    try { return { state: "value", value: await api.rpcPool.read(endpoint) }; }
    catch (error) { return { state: /not registered/i.test(String((error as Error)?.message ?? error)) ? "missing" : "unknown" }; }
  };
  const mode = cacheModeEndpoint(user);
  let result = await read(mode);
  if (result.state === "missing") {
    // A disabled or absent extension has no endpoints. LumiCache cannot tell those two apart.
    if ((await read("lumi_books.phoneline")).state === "missing") return [structuredClone(MISSING)];
    // LumiBooks publishes its mode once this user's settings load, which can trail a restart.
    await wait(settleMs); result = await read(mode);
    if (result.state === "missing") return [structuredClone(UNCONFIRMED)];
  }
  if (result.state !== "value") return [];
  return result.value?.cacheFriendly === true ? [] : [structuredClone(OFF)];
}
