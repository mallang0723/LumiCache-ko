import { expect, test } from "bun:test";
import { Window } from "happy-dom";
import type { SpindleFrontendContext } from "lumiverse-spindle-types";

const flush = async () => { for (let i = 0; i < 24; i++) await Promise.resolve(); };

test("shipped frontend renders Korean drawer, tabs, settings, warm-cache dialog and simulation", async () => {
  const window = new Window(), previous = globalThis.document;
  globalThis.document = window.document as unknown as Document;
  const root = document.createElement("div"), composer = document.createElement("div");
  const receivers = new Set<(value: unknown) => void>();
  let modal: HTMLElement | undefined, openWarm = () => {}, title = "", drawer: any, action: any;
  const ctx = {
    dom: { addStyle: () => () => {} },
    state: { get: () => ({ chatId: null }), subscribe: () => () => {} },
    events: { on: () => () => {} },
    connections: { getActive: () => ({}) },
    onBackendMessage: (fn: (value: unknown) => void) => { receivers.add(fn); return () => { receivers.delete(fn); }; },
    sendToBackend: (request: { id: string; operation: string }) => {
      queueMicrotask(() => { for (const receive of receivers) receive({ type: "reply", id: request.id,
        value: request.operation === "load" ? { settings: { mode: "warn" }, check: null, hasBaseline: false, canDecide: false } : undefined }); });
    },
    ui: {
      registerDrawerTab: (options: unknown) => { drawer = options; return { root, onActivate: () => () => {}, setBadge: () => {}, destroy: () => {} }; },
      registerInputBarAction: (options: unknown) => { action = options; return { onClick: (fn: () => void) => { openWarm = fn; return () => {}; }, setSubtitle: () => {}, destroy: () => {} }; },
      mount: () => composer,
      showModal: (options: { title: string }) => { title = options.title; modal = document.createElement("div"); return { root: modal, onDismiss: () => {}, dismiss: () => {} }; },
    },
  } as unknown as SpindleFrontendContext;
  let dispose: (() => void) | undefined;
  try {
    const entry = new URL("../dist/frontend.js", import.meta.url).href;
    const { setup } = await import(entry) as typeof import("../src/frontend");
    dispose = setup(ctx); await flush();
    expect(drawer.title).toBe("LumiCache (한국어)");
    expect(drawer.description).toContain("프롬프트 앞부분(프리픽스)");
    expect([...root.querySelectorAll('[role="tab"]')].map(tab => tab.textContent)).toEqual(["상태 점검", "시뮬레이션", "캐시 차이"]);
    root.querySelector<HTMLButtonElement>('[aria-label="캐시 설정"]')!.click();
    expect(root.textContent).toContain("캐시 깨짐 시 동작");
    expect(root.textContent).toContain("허용 깊이");
    expect(root.textContent).toContain("설정 저장");
    expect([...root.querySelectorAll<HTMLOptionElement>('[data-setting="mode"] option')].map(option => option.value)).toEqual(["pause", "warn", "off"]);
    expect(action.label).toBe("캐시 유지");
    openWarm(); expect(title).toBe("캐시 유지"); expect(modal!.textContent).toContain("10분마다 최대 3회");
    root.querySelectorAll<HTMLButtonElement>('[role="tab"]')[1].click();
    expect(root.querySelectorAll('[role="tab"]')[1].getAttribute("aria-selected")).toBe("true");
    expect(root.textContent).toContain("채팅을 여세요");
    root.querySelectorAll<HTMLButtonElement>('[role="tab"]')[2].click();
    expect(root.textContent).toContain("채팅을 여세요");
  } finally { dispose?.(); globalThis.document = previous; await window.happyDOM.abort(); }
});

test("shipped backend returns Korean errors without changing bridge operations", async () => {
  const globals = globalThis as unknown as { spindle: unknown }, previous = globals.spindle;
  let receive: (raw: unknown, user: string, session: string) => void = () => {};
  const replies: { type: string; id: string; error?: string }[] = [];
  globals.spindle = {
    host: { capabilities: { "interceptor-context-v1": true, "uuid-v1": true } },
    uuid: { v4: async () => crypto.randomUUID() },
    rpcPool: { sync: () => {}, handle: () => {} },
    generate: {}, tokens: {}, userStorage: {}, on: () => {}, registerInterceptor: () => {},
    onFrontendMessage: (fn: typeof receive) => { receive = fn; },
    sendToFrontend: (reply: typeof replies[number]) => { replies.push(reply); },
  };
  try {
    const entry = new URL("../dist/backend.js", import.meta.url).href;
    await import(entry);
    receive({ type: "request", id: "unknown-request", operation: "unknown" }, "user", "browser");
    receive({ type: "request", id: "warm-request", operation: "keepWarm", input: { enabled: "invalid" } }, "user", "browser");
    await flush();
    expect(replies).toContainEqual({ type: "reply", id: "unknown-request", error: "알 수 없는 LumiCache 작업입니다." });
    expect(replies).toContainEqual({ type: "reply", id: "warm-request", error: "캐시 유지 요청이 올바르지 않습니다." });
  } finally { globals.spindle = previous; }
});
