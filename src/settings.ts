import { fieldLabel } from "./i18n/labels";
import { t } from "./i18n";
import { DEFAULT_SETTINGS, type Settings } from "./shared";
export interface SettingsStorage {
  getJson<T>(path: string, options: { fallback: T; userId: string }): Promise<T>;
  setJson(path: string, value: unknown, options: { userId: string }): Promise<void>;
}
const FILE = "settings.json";
/** Every write carries this, so a depth of 5 in a marked file is one the user chose. It lives in the same file so that the cleared value and the marker land together. */
const SETTINGS_VERSION = 1;
export function saveSettings(storage: SettingsStorage, user: string, settings: Required<Settings>): Promise<void> {
  return storage.setJson(FILE, { ...settings, settingsVersion: SETTINGS_VERSION }, { userId: user });
}
export async function loadSettings(storage: SettingsStorage, user: string): Promise<Required<Settings>> {
  const saved = await storage.getJson<Record<string, unknown> | null>(FILE, { fallback: null, userId: user });
  if (!saved) return validateSettings(DEFAULT_SETTINGS);
  if (saved.settingsVersion) return validateSettings(saved);
  // Saving used to write the old default of 5 for everyone, so a 5 from before the marker is cleared this one time.
  const migrated = validateSettings(saved.acceptableDepth === 5 ? { ...saved, acceptableDepth: null } : saved);
  // A failed write retries on the next load. The next save marks the file anyway.
  try { await saveSettings(storage, user, migrated); }
  catch (error) { console.warn("[LumiCache] Could not save migrated settings:", error); }
  return migrated;
}
export function validateSettings(value: unknown): Required<Settings> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(t("settings.invalidCacheSettings"));
  const v = value as Record<string, unknown>;
  const result = { ...DEFAULT_SETTINGS, ...v } as Required<Settings>;
  if (!["pause", "warn", "off"].includes(result.mode)) throw new Error(t("settings.choosePauseWarnOrOffForLumiCache"));
  for (const [key, max] of [["acceptableDepth", 100_000], ["acceptableTokens", 2_000_000], ["refreshEvery", 100_000], ["autoRefreshMinutes", 1440], ["autoRefreshLimit", 1000]] as const) {
    const n = result[key];
    const required = key !== "acceptableDepth" && key !== "acceptableTokens";
    if (!required && n === null) continue;
    if (typeof n !== "number" || !Number.isInteger(n) || n < (required ? 1 : 0) || n > max) throw new Error(t("settings.invalidEnterAWholeNumber", { p0: fieldLabel(key), p1: required ? t("settings.greaterThanZero") : t("settings.orLeaveTheLimitBlank") }));
  }
  for (const key of ["forceConsistency", "refreshEnabled", "autoRefreshEnabled", "cacheTtl"] as const) if (typeof result[key] !== "boolean") throw new Error(t("settings.invalid", { p0: fieldLabel(key) }));
  if (!["end", "boundary"].includes(result.overflowPlacement)) throw new Error(t("settings.chooseAValidInjectionDestination"));
  if (!Array.isArray(result.hiddenCategories) || result.hiddenCategories.some(k => !["risk", "issue", "depth", "variabled"].includes(k))) throw new Error(t("settings.invalidCategoryFilters"));
  return { mode: result.mode, acceptableDepth: result.acceptableDepth, acceptableTokens: result.acceptableTokens,
    forceConsistency: result.forceConsistency, overflowPlacement: result.overflowPlacement,
    refreshEnabled: result.refreshEnabled, refreshEvery: result.refreshEvery,
    autoRefreshEnabled: result.autoRefreshEnabled, autoRefreshMinutes: result.autoRefreshMinutes, autoRefreshLimit: result.autoRefreshLimit, cacheTtl: result.cacheTtl, hiddenCategories: [...new Set(result.hiddenCategories)] };
}
