import type { SpindleAPI } from "lumiverse-spindle-types";
import { cacheModeEndpoint, errorText, LUMIBOOKS_IDS } from "./shared";

type Api = Pick<SpindleAPI, "rpcPool">;
export const PLANNED_BREAK_IDS = ["anon_memory_lv", "anon_world_lv"] as const;
export const isMissingEndpoint = (error: unknown): boolean => /not registered/i.test(errorText(error));

/** Only an unregistered endpoint is absent; permission/worker errors must not
 * silently turn an unknown cache policy into an approved planned break. */
export async function readOptionalEndpoint(api: Api, endpoint: string): Promise<{ value: unknown } | null> {
  try { return { value: await api.rpcPool.read(endpoint) }; }
  catch (error) { if (isMissingEndpoint(error)) return null; throw error; }
}
function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

/** Korean first, but an enabled original wins over a registered, disabled fork.
 * Keep the publisher with its mode so its epoch cannot come from the other fork. */
export async function readLumiBooksMode(api: Api, user: string) {
  let first: { publisher: typeof LUMIBOOKS_IDS[number]; mode: Record<string, unknown> | null } | null = null;
  for (const publisher of LUMIBOOKS_IDS) {
    const result = await readOptionalEndpoint(api, cacheModeEndpoint(user, publisher));
    if (!result) continue;
    const candidate = { publisher, mode: record(result.value) };
    if (candidate.mode?.cacheFriendly === true) return candidate;
    first ??= candidate;
  }
  return first;
}

/** Stable, source-tagged tuples prevent collisions between publishers and epoch
 * strings. No publishers means null, preserving the existing timed refresh. */
export async function plannedBreakEpoch(api: Api, user: string, chatId: string): Promise<string | null> {
  const parts: string[][] = [];
  const books = await readLumiBooksMode(api, user);
  if (books?.mode?.cacheFriendly === true) {
    const epoch = record((await readOptionalEndpoint(api, `${books.publisher}.cache_epoch.${chatId}`))?.value)?.epoch;
    parts.push([books.publisher, books.mode.codexEnabled === false ? "no-codex" : "codex", typeof epoch === "string" ? epoch : ""]);
  }
  for (const publisher of PLANNED_BREAK_IDS) {
    const epoch = record((await readOptionalEndpoint(api, `${publisher}.cache_epoch.${chatId}`))?.value)?.epoch;
    if (typeof epoch === "string") parts.push([publisher, epoch]);
  }
  // Preserve existing original-only baselines across this fork upgrade.
  if (parts.length === 1 && parts[0][0] === "lumi_books") return `${parts[0][1]}:${parts[0][2]}`;
  return parts.length ? JSON.stringify(parts) : null;
}
