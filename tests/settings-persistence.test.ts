import { expect, test } from "bun:test";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { Window } from "happy-dom";
import type { SpindleFrontendContext } from "lumiverse-spindle-types";
import manifest from "../spindle.json";

const flush = async () => { for (let i = 0; i < 24; i++) await new Promise(resolve => setTimeout(resolve, 1)); };

test("Korean settings save through the frontend bridge and backend to disk and survive restart", async () => {
  const directory = await mkdtemp(join(tmpdir(), "lumicache-settings-"));
  const window = new Window(), previousDocument = globalThis.document;
  const globals = globalThis as unknown as { spindle: unknown }, previousSpindle = globals.spindle;
  globalThis.document = window.document as unknown as Document;
  let receive: (raw: unknown, user: string, session: string) => void = () => {};
  const receivers = new Set<(raw: unknown) => void>();
  const requests: { type: string; id: string; operation: string; input?: unknown }[] = [];
  let failWrite = false;
  let reads = 0;
  const file = (path: string, user: string) => join(directory, "users", user, "extensions", manifest.identifier, path);
  const storage = {
    async getJson<T>(path: string, options: { fallback: T; userId: string }): Promise<T> {
      reads++;
      try { return JSON.parse(await readFile(file(path, options.userId), "utf8")); } catch { return options.fallback; }
    },
    async setJson(path: string, value: unknown, options: { userId: string }) {
      if (failWrite) throw new Error("설정 파일을 저장할 수 없습니다.");
      const target = file(path, options.userId);
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, JSON.stringify(value));
    },
  };
  const startBackend = async (run: number) => {
    globals.spindle = {
      host: { capabilities: { "interceptor-context-v1": true, "uuid-v1": true } },
      uuid: { v4: async () => crypto.randomUUID() },
      rpcPool: { sync: () => {}, handle: () => {} },
      generate: {}, tokens: {}, userStorage: storage, on: () => {}, registerInterceptor: () => {},
      onFrontendMessage: (fn: typeof receive) => { receive = fn; },
      sendToFrontend: (reply: unknown) => { for (const receiver of receivers) receiver(JSON.parse(JSON.stringify(reply))); },
    };
    // Bun can reuse a module despite a query suffix. Distinct files reset all backend caches.
    const entry = join(directory, `backend-${run}.mjs`);
    await writeFile(entry, await readFile(new URL("../dist/backend.js", import.meta.url)));
    await import(pathToFileURL(entry).href);
  };
  let dispose: (() => void) | undefined;
  const mount = async () => {
    const root = document.createElement("div"), composer = document.createElement("div");
    document.body.replaceChildren(root);
    const ctx = {
      uuid: { v4: () => crypto.randomUUID() },
      dom: { addStyle: () => () => {} },
      state: { get: () => ({ chatId: "chat" }), subscribe: () => () => {} },
      events: { on: () => () => {} }, connections: { getActive: () => ({}) },
      onBackendMessage: (fn: (raw: unknown) => void) => { receivers.add(fn); return () => { receivers.delete(fn); }; },
      sendToBackend: (request: typeof requests[number]) => {
        requests.push(request);
        queueMicrotask(() => receive(JSON.parse(JSON.stringify(request)), "user", "browser"));
      },
      ui: {
        registerDrawerTab: () => ({ root, onActivate: () => () => {}, setBadge: () => {}, destroy: () => root.remove() }),
        registerInputBarAction: () => ({ onClick: () => () => {}, setSubtitle: () => {}, destroy: () => {} }),
        mount: () => composer,
      },
    } as unknown as SpindleFrontendContext;
    const entry = new URL("../dist/frontend.js", import.meta.url).href;
    const { setup } = await import(entry) as typeof import("../src/frontend");
    dispose = setup(ctx); await flush();
    root.querySelector<HTMLButtonElement>('[aria-label="캐시 설정"]')!.click();
    return root;
  };
  try {
    await startBackend(1);
    let root = await mount();
    const mode = root.querySelector<HTMLSelectElement>('[data-setting="mode"]')!;
    expect(mode.value).toBe("warn");
    mode.value = "pause"; mode.dispatchEvent(new window.Event("change") as unknown as Event);
    root.querySelector<HTMLButtonElement>('[data-setting="save"]')!.click(); await flush();
    expect(JSON.parse(await readFile(file("settings.json", "user"), "utf8"))).toMatchObject({ mode: "pause", settingsVersion: 1 });
    const expected = {
      mode: "pause", acceptableDepth: 5, acceptableTokens: 0, forceConsistency: true,
      overflowPlacement: "boundary", refreshEnabled: false, refreshEvery: 12,
      autoRefreshEnabled: true, autoRefreshMinutes: 7, autoRefreshLimit: 2, cacheTtl: false,
      hiddenCategories: [],
    };
    for (const [key, value] of Object.entries(expected)) {
      if (key === "hiddenCategories") continue;
      const input = root.querySelector<HTMLInputElement | HTMLSelectElement>(`[data-setting="${key}"]`)!;
      if (typeof value === "boolean") (input as HTMLInputElement).checked = value;
      else input.value = String(value);
      input.dispatchEvent(new window.Event("change") as unknown as Event);
    }
    const save = root.querySelector<HTMLButtonElement>('[data-setting="save"]')!;
    expect(save.disabled).toBe(false); save.focus(); save.click(); await flush();
    expect(requests.some(request => request.operation === "settings")).toBe(true);
    expect(requests.filter(request => request.operation === "settings").at(-1)).toMatchObject({ type: "request", input: expected });
    expect(JSON.parse(await readFile(file("settings.json", "user"), "utf8"))).toEqual({ ...expected, settingsVersion: 1 });
    dispose!(); await startBackend(2); root = await mount();
    expect(reads).toBe(2); // A fresh backend must read disk instead of its previous settings cache.
    for (const [key, value] of Object.entries(expected)) {
      if (key === "hiddenCategories") continue;
      const input = root.querySelector<HTMLInputElement | HTMLSelectElement>(`[data-setting="${key}"]`)!;
      expect(typeof value === "boolean" ? (input as HTMLInputElement).checked : input.value).toBe(typeof value === "boolean" ? value : String(value));
    }
    // A failed write must be visible after the automatic reload and allow retry.
    failWrite = true;
    const nextMode = root.querySelector<HTMLSelectElement>('[data-setting="mode"]')!;
    nextMode.value = "off"; nextMode.dispatchEvent(new window.Event("change") as unknown as Event);
    root.querySelector<HTMLButtonElement>('[data-setting="save"]')!.click(); await flush();
    expect(root.querySelector('.lc-app-error')!.textContent).toBe("설정 파일을 저장할 수 없습니다.");
    expect(JSON.parse(await readFile(file("settings.json", "user"), "utf8"))).toEqual({ ...expected, settingsVersion: 1 });
    failWrite = false;
    root.querySelector<HTMLButtonElement>('[data-setting="save"]')!.click(); await flush();
    expect(root.querySelector('.lc-app-error')!.textContent).toBe("");
    expect(JSON.parse(await readFile(file("settings.json", "user"), "utf8"))).toMatchObject({ mode: "off" });
  } finally {
    dispose?.(); await flush(); globals.spindle = previousSpindle; globalThis.document = previousDocument;
    await window.happyDOM.abort(); await rm(directory, { recursive: true, force: true });
  }
});
