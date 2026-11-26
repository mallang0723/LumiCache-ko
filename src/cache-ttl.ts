import { t } from "./i18n";
import type { ConnectionProfileDTO } from "lumiverse-spindle-types";
import type { Finding } from "./health/types";
import type { Settings } from "./shared";

export interface Route { provider: string; model: string; endpointOrigin?: string }
/**
 * lumicache: a request parameter LumiCache can add. connection: Lumiverse sets it from the connection.
 * fixed: a known provider with no lifetime setting. unknown: LumiCache can't tell.
 */
export type TtlRoute =
  | { kind: "lumicache"; name: string; parameters: Record<string, unknown> }
  | { kind: "connection"; name: string }
  | { kind: "fixed"; name: string; long?: boolean; lifetime?: string }
  | { kind: "unknown" };

/** Listed in settings, so users know what turning it off affects. */
export const TTL_PROVIDERS = t("cache-ttl.kimiK3AndK31ProOnMoonshot1");

function host(url: string | undefined): string {
  try { return url ? new URL(url).hostname.toLowerCase() : ""; } catch { return ""; }
}
const on = (name: string, domains: string[]) => domains.some(domain => name === domain || name.endsWith(`.${domain}`));
// Moonshot fixes the TTL at the first write and renews it on each hit. It documents cache writes for these two models.
const MOONSHOT_TTL = /^kimi-k3(\.1-pro)?([.-]|$)/i;
// OpenAI lists these for 24h retention. GPT-5.6 and later use prompt_cache_options, whose longer value only works on the Responses API.
const OPENAI_TTL = /^(gpt-5\.5(-pro)?|gpt-5\.4|gpt-5\.2|gpt-5\.1(-codex(-max|-mini)?|-chat-latest)?|gpt-5(-codex)?|gpt-4\.1)(-\d{4}-\d{2}-\d{2})?$/i;
// Known providers whose cache lifetime can't be set per request. long: kept well past 30 minutes, so a pause won't lose it.
const FIXED: Record<string, { name: string; domains: string[]; long?: boolean }> = {
  deepseek: { name: "DeepSeek", domains: ["deepseek.com"], long: true }, google: { name: "Google Gemini", domains: ["generativelanguage.googleapis.com"] },
  xai: { name: "xAI", domains: ["x.ai"] }, zai: { name: "Z.ai", domains: ["z.ai", "bigmodel.cn"] }, mistral: { name: "Mistral", domains: ["mistral.ai"] },
  groq: { name: "Groq", domains: ["groq.com"] }, fireworks: { name: "Fireworks", domains: ["fireworks.ai"] },
};

/** Reported lifetimes, so people can pick a warming interval. Most are not official. */
function lifetime(provider: string, model: string): string | undefined {
  if (provider === "google") return /argon/i.test(model) ? t("cache-ttl.about1520MinutesForGemini4Argon") : t("cache-ttl.about35MinutesOnAverageButItVaries");
  if (provider === "zai") return t("cache-ttl.530MinutesInOneIndependentTest");
  if (provider === "openai") return /^gpt-(5\.([6-9]|\d{2,})|[6-9])/i.test(model) ? t("cache-ttl.30Minutes") : t("cache-ttl.usually510MinutesSometimesUpToAnHour");
  return undefined;
}
export function ttlRoute(route: Route): TtlRoute {
  // Routers and Vertex prefix the model with its publisher.
  const where = host(route.endpointOrigin), model = route.model.split("/").pop() ?? "";
  const is = (provider: string, domains: string[]) => route.provider === provider || (route.provider === "custom" && on(where, domains));
  if (is("moonshot", ["moonshot.ai", "moonshot.cn", "kimi.ai", "kimi.com"]))
    return MOONSHOT_TTL.test(model) ? { kind: "lumicache", name: "Moonshot", parameters: { prompt_cache_options: { mode: "implicit", ttl: "1h" } } } : { kind: "fixed", name: "Moonshot" };
  if (is("openai", ["api.openai.com"]))
    return OPENAI_TTL.test(model) ? { kind: "lumicache", name: "OpenAI", parameters: { prompt_cache_retention: "24h" } } : { kind: "fixed", name: "OpenAI", lifetime: lifetime("openai", model) };
  if (route.provider === "anthropic") return { kind: "connection", name: "Anthropic" };
  // Vertex serves Gemini with the same implicit cache. Lumiverse sets no cache options for its Claude and open models.
  if (route.provider === "google_vertex") return /^gemini/i.test(model) ? { kind: "fixed", name: "Google Vertex", lifetime: lifetime("google", model) } : { kind: "unknown" };
  if (route.provider === "nanogpt") return /claude/i.test(model) ? { kind: "connection", name: "NanoGPT" } : { kind: "fixed", name: "NanoGPT" };
  for (const [provider, known] of Object.entries(FIXED)) if (is(provider, known.domains)) return { kind: "fixed", name: known.name, long: known.long, lifetime: lifetime(provider, model) };
  return { kind: "unknown" };
}

/** What the interceptor adds to a request, if anything. */
export function ttlParameters(route: Route, settings: Pick<Settings, "cacheTtl">): Record<string, unknown> | undefined {
  const ttl = ttlRoute(route);
  return settings.cacheTtl !== false && ttl.kind === "lumicache" ? ttl.parameters : undefined;
}

const record = (value: unknown): Record<string, unknown> | null => value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
const KEEP_WARM = t("cache-ttl.keepCacheWarmInLumiCacheSettings");
/** Five minute connections stay flagged unless Keep Cache Warm runs often enough to cover them. */
export function ttlFinding(connection: Pick<ConnectionProfileDTO, "provider" | "name" | "metadata" | "api_url">, model: string, settings: Required<Settings>): Finding | null {
  const ttl = ttlRoute({ provider: connection.provider, model, endpointOrigin: connection.api_url });
  const finding = (level: "issue" | "risk", title: string, detail: string, suggestion: string): Finding =>
    ({ category: "Connection", id: "cache-ttl", level, pinned: true, title, source: t("cache-ttl.connection"), item: connection.name, detail, suggestion });
  if (ttl.kind === "connection") {
    if (settings.autoRefreshEnabled && settings.autoRefreshMinutes < 5) return null;
    const what = t("cache-ttl.thisConnectionHasOnlyA5MinuteCacheTimeout");
    const warm = t("cache-ttl.orTurnOnWithAnIntervalUnder5Minutes", { p0: KEEP_WARM });
    if (connection.provider === "anthropic") {
      const caching = connection.metadata?.prompt_caching, options = record(caching);
      // Caching off has its own issue.
      if ((caching !== true && !options) || options?.ttl === "1h") return null;
      return finding("issue", t("cache-ttl.cacheLasts5Minutes"), what, t("cache-ttl.openThisConnectionSSettingsAndSetPromptCache", { p0: warm }));
    }
    const options = record(connection.metadata?.nanogpt_caching);
    if (options?.enabled === true && options.ttl === "1h") return null;
    return finding("issue", t("cache-ttl.cacheLasts5Minutes2"), what, t("cache-ttl.openThisConnectionSSettingsAndSetTheCache", { p0: options?.enabled === true ? "" : t("cache-ttl.turnOnCaching"), p1: warm }));
  }
  if (ttl.kind === "fixed" && ttl.long) return null;
  // Warming is only as good as its interval, and only the user can look up their model's lifetime.
  if (ttl.kind === "fixed") {
    const every = settings.autoRefreshMinutes;
    return finding("risk", t("cache-ttl.cacheMayExpireBetweenReplies"), t("cache-ttl.controlsTheHowLongYourCacheIsValidFor", { p0: ttl.name, p1: ttl.lifetime ? t("cache-ttl.reportedLifetime", { p0: ttl.lifetime }) : "" }),
      settings.autoRefreshEnabled ? t("cache-ttl.keepCacheWarmIsOnAndWarmingEveryMinutes", { p0: every, p1: every })
        : t("cache-ttl.ifYouWantToPreventCacheTimeoutsForTurn", { p0: ttl.name, p1: KEEP_WARM }));
  }
  if (settings.autoRefreshEnabled) return null;
  if (ttl.kind === "lumicache") {
    if (settings.cacheTtl) return null;
    return finding("risk", t("cache-ttl.lumiCacheIsnTSettingYourCacheLifetime"), t("cache-ttl.canKeepYourCacheLongerIfLumiCacheAsksBut", { p0: ttl.name }),
      t("cache-ttl.turnThisOnInTheLumiCacheSettings"));
  }
  return finding("risk", t("cache-ttl.checkYourCacheLifetime"), t("cache-ttl.lumiCacheDoesnTKnowHowThisProviderCachesCache"),
    t("cache-ttl.ifNeededSetTheCacheLifetimeHighEnoughIn", { p0: KEEP_WARM }));
}
