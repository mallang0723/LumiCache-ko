import { expect, test } from "bun:test";
import type { SpindleAPI } from "lumiverse-spindle-types";
import { plannedBreakEpoch, readLumiBooksMode, PLANNED_BREAK_IDS } from "../src/integrations";
import { cacheModeEndpoint, LUMIBOOKS_IDS } from "../src/shared";
import { memoryFinding } from "../src/health/memory";
import { Guard } from "../src/guard";
import { context, messages } from "./fixtures";

function pool(values: Record<string, unknown> = {}) {
  const reads: string[] = [];
  const api = { rpcPool: { read: async (endpoint: string) => {
    reads.push(endpoint);
    if (!(endpoint in values)) throw new Error(`Shared RPC endpoint "${endpoint}" is not registered`);
    if (values[endpoint] instanceof Error) throw values[endpoint];
    return values[endpoint];
  } } } as unknown as Pick<SpindleAPI, "rpcPool">;
  return { api, values, reads, epoch: (user = "user", chat = "chat") => plannedBreakEpoch(api, user, chat) };
}
const ko = cacheModeEndpoint("user", "lumi_books_ko"), en = cacheModeEndpoint("user", "lumi_books");

test("mode lookup uses publisher namespaces and unchanged UTF-8 user encoding", async () => {
  expect(cacheModeEndpoint("A한")).toBe("lumi_books_ko.cache_mode.41ed959c");
  expect(cacheModeEndpoint("A한", "lumi_books")).toBe("lumi_books.cache_mode.41ed959c");
  const f = pool({ [en]: { cacheFriendly: true } });
  expect(await readLumiBooksMode(f.api, "user")).toMatchObject({ publisher: "lumi_books" });
  expect(f.reads).toEqual([ko, en]);
});

test("registered modes prefer enabled, with Korean winning ties", async () => {
  for (const korean of [undefined, null, {}, { cacheFriendly: false }, { cacheFriendly: true }]) {
    for (const original of [undefined, null, {}, { cacheFriendly: false }, { cacheFriendly: true }]) {
      const f = pool({ ...(korean === undefined ? {} : { [ko]: korean }), ...(original === undefined ? {} : { [en]: original }) });
      const result = await readLumiBooksMode(f.api, "user");
      const expected = korean?.cacheFriendly === true ? "lumi_books_ko" : original?.cacheFriendly === true ? "lumi_books"
        : korean !== undefined ? "lumi_books_ko" : original !== undefined ? "lumi_books" : undefined;
      expect(result?.publisher).toBe(expected);
      const findings = await memoryFinding(f.api, "user", 0);
      expect(findings.at(0)?.id ?? null).toBe(korean?.cacheFriendly === true || original?.cacheFriendly === true ? null
        : expected ? "lumibooks-cache-friendly-off" : "lumibooks-missing");
    }
  }
});

test("health recognizes either legacy phoneline and waits for its mode", async () => {
  for (const publisher of LUMIBOOKS_IDS) {
    const f = pool({ [`${publisher}.phoneline`]: new Error("Unauthorized caller") });
    expect((await memoryFinding(f.api, "user", 0))[0].id).toBe("lumibooks-mode-unknown");
    let calls = 0;
    const api = { rpcPool: { read: async (endpoint: string) => {
      if (endpoint === `${publisher}.phoneline`) return {};
      if (endpoint === cacheModeEndpoint("user", publisher) && calls++ > 0) return { cacheFriendly: true };
      throw new Error("not registered");
    } } } as unknown as Pick<SpindleAPI, "rpcPool">;
    expect(await memoryFinding(api, "user", 0)).toEqual([]);
  }
});

test("selected LumiBooks supplies its own epoch and codex switch", async () => {
  const f = pool({ [ko]: { cacheFriendly: false }, [en]: { cacheFriendly: true, codexEnabled: false },
    "lumi_books_ko.cache_epoch.chat": { epoch: "wrong" }, "lumi_books.cache_epoch.chat": { epoch: "original" } });
  expect(await f.epoch()).toBe("no-codex:original");
  expect(f.reads).not.toContain("lumi_books_ko.cache_epoch.chat");
  f.values[ko] = { cacheFriendly: true };
  expect(JSON.parse((await f.epoch())!)).toEqual([["lumi_books_ko", "codex", "wrong"]]);
  const before = await f.epoch();
  f.values[ko] = { cacheFriendly: true, codexEnabled: false };
  expect(await f.epoch()).not.toBe(before);
});

test("missing epoch still tracks the enabled mode; disabled modes contribute nothing", async () => {
  const f = pool({ [ko]: { cacheFriendly: true } });
  expect(JSON.parse((await f.epoch())!)).toEqual([["lumi_books_ko", "codex", ""]]);
  f.values[ko] = { cacheFriendly: false };
  expect(await f.epoch()).toBeNull();
  f.values["lumi_books_ko.cache_epoch.chat"] = { epoch: "ignored while off" };
  expect(await f.epoch()).toBeNull();
});

test("independent memory and world epochs work without LumiBooks and compose deterministically", async () => {
  const f = pool();
  expect(await f.epoch()).toBeNull();
  for (const publisher of PLANNED_BREAK_IDS) {
    const before = await f.epoch();
    f.values[`${publisher}.cache_epoch.chat`] = { epoch: "same" };
    expect(await f.epoch()).not.toBe(before);
    expect(await f.epoch()).toBe(await f.epoch());
  }
  const both = await f.epoch();
  f.values[ko] = { cacheFriendly: true };
  expect(await f.epoch()).not.toBe(both);
  for (const publisher of ["lumi_books_ko", ...PLANNED_BREAK_IDS]) {
    const before = await f.epoch();
    f.values[`${publisher}.cache_epoch.chat`] = { epoch: "changed" };
    expect(await f.epoch()).not.toBe(before);
  }
  expect(await f.epoch("user", "other-chat")).not.toBe(await f.epoch());
  expect(await f.epoch("other-user")).not.toBe(await f.epoch());
});

test("source-tagged epochs cannot collide through separators or moving a value to another publisher", async () => {
  const f = pool({ "anon_memory_lv.cache_epoch.chat": { epoch: 'a:b,["x"]' } });
  const memory = await f.epoch();
  delete f.values["anon_memory_lv.cache_epoch.chat"];
  f.values["anon_world_lv.cache_epoch.chat"] = { epoch: 'a:b,["x"]' };
  expect(await f.epoch()).not.toBe(memory);
});

test("future endpoints ignore missing/malformed epochs, including with LumiBooks disabled", async () => {
  for (const value of [null, undefined, {}, { epoch: 123 }, { epoch: null }, "epoch", []]) {
    const f = pool({ [ko]: { cacheFriendly: false }, "anon_memory_lv.cache_epoch.chat": value });
    expect(await f.epoch()).toBeNull();
  }
  const f = pool({ "anon_world_lv.cache_epoch.chat": { epoch: "" } });
  expect(await f.epoch()).not.toBeNull(); // Empty strings are valid epoch strings.
});

test("real RPC failures propagate for protection, while health avoids a false missing/off warning", async () => {
  for (const endpoint of [ko, en, "lumi_books_ko.cache_epoch.chat", ...PLANNED_BREAK_IDS.map(id => `${id}.cache_epoch.chat`)]) {
    const f = pool({ ...(endpoint === "lumi_books_ko.cache_epoch.chat" ? { [ko]: { cacheFriendly: true } } : {}),
      [endpoint]: new Error("permission denied") });
    await expect(f.epoch()).rejects.toThrow("permission denied");
    if (endpoint === ko || endpoint === en) expect(await memoryFinding(f.api, "user", 0)).toEqual([]);
  }
});

for (const publisher of ["lumi_books_ko", "lumi_books", ...PLANNED_BREAK_IDS] as const) {
  test(`${publisher} releases a frozen prefix only once per successful epoch`, async () => {
    const f = pool({ ...(publisher.startsWith("lumi_books") ? { [cacheModeEndpoint("user", publisher as typeof LUMIBOOKS_IDS[number])]: { cacheFriendly: true } } : {}),
      [`${publisher}.cache_epoch.chat`]: { epoch: "1" } });
    const guard = new Guard(() => {}), settings = { mode: "pause" as const, forceConsistency: true };
    const first = context(); await guard.inspect(messages(), first, settings, await f.epoch()); guard.finish("user", first.generationId, true);
    f.values[`${publisher}.cache_epoch.chat`] = { epoch: "2" };
    const changed = messages("Planned replacement");
    // Failure must leave the announcement pending for retry.
    for (const success of [false, true]) {
      const ctx = context();
      expect(await guard.inspect(changed, ctx, settings, await f.epoch())).toBe(changed);
      expect(guard.view("user", "chat").check?.policy?.action).toBe("refresh");
      guard.finish("user", ctx.generationId, success);
    }
    const ctx = context();
    await guard.inspect(messages("Unplanned replacement"), ctx, settings, await f.epoch());
    expect(guard.view("user", "chat").check?.policy?.action).toBe("preserved");
    guard.finish("user", ctx.generationId, true);
  });
}

test("a combined planned epoch cannot bypass connection/model review", async () => {
  const f = pool({ "anon_memory_lv.cache_epoch.chat": { epoch: "before" } });
  const guard = new Guard(() => {}), settings = { mode: "pause" as const };
  const first = context(); await guard.inspect(messages(), first, settings, await f.epoch()); guard.finish("user", first.generationId, true);
  f.values["anon_world_lv.cache_epoch.chat"] = { epoch: "added" };
  const next = context({ mainDispatch: { ...first.mainDispatch, descriptor: { ...first.mainDispatch.descriptor!, model: "other-model" } } });
  const pending = guard.inspect(messages("Changed"), next, settings, await f.epoch());
  const rejection = pending.catch(error => error as Error);
  for (let i = 0; i < 24; i++) await Promise.resolve();
  const check = guard.view("user", "chat").check!;
  expect(check.status).toBe("waiting");
  expect(check.comparison.routeChanged).toBe(true);
  guard.decide("user", "browser", check.id, false);
  expect(await rejection).toBeInstanceOf(Error);
  expect((await rejection as Error).message).toContain("cancelled");
});
