import { t } from "../i18n";
import type { SpindleFrontendContext, SpindleModalHandle } from "lumiverse-spindle-types";
import { errorText, type KeepWarmState, type Settings } from "../shared";
import { validateSettings } from "../settings";
import type { Bridge } from "./bridge";
import { button, el } from "./elements";
import { icon } from "./icons";

function clock(ms: number): string {
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
/** The on/off switch in the input bar drawer, and the banner above the input while a job runs. */
export class KeepWarm {
  private state: KeepWarmState | null = null;
  private settings?: Required<Settings>;
  private received = 0;
  private busy = false;
  private error = "";
  private ticker?: ReturnType<typeof setInterval>;
  private removeSpin?: () => void;
  private modal?: SpindleModalHandle;
  private modalStatus?: HTMLElement;
  private action;
  private offClick;
  private banner = el("div", "lc-root lc-warm-banner");
  private bannerText = el("span", "lc-warm-text");
  private bannerStop = button(t("ui.keep-warm.stop"), () => { void this.toggle(false); });
  constructor(private ctx: SpindleFrontendContext, private bridge: Bridge, private chat: () => string | null) {
    // The host has no way to swap this icon later, so a stylesheet starts and stops its spin.
    this.action = ctx.ui.registerInputBarAction({ id: "lumicache_keep_warm", label: t("ui.keep-warm.keepCacheWarm"), subtitle: t("ui.keep-warm.off"), iconSvg: icon("refresh", "lc-warm-icon").outerHTML });
    this.offClick = this.action.onClick(() => this.open());
    this.bannerStop.setAttribute("aria-label", t("ui.keep-warm.stopKeepingCacheWarm"));
    this.banner.hidden = true;
    this.banner.append(icon("refresh", "lc-spin"), this.bannerText, this.bannerStop);
    ctx.ui.mount("chat_composer_above").append(this.banner);
  }
  update(settings: Settings, state: KeepWarmState | null) { this.settings = validateSettings(settings); this.setState(state); }
  setState(state: KeepWarmState | null) { this.state = state; this.received = Date.now(); this.render(); }
  dispose() {
    clearInterval(this.ticker); this.removeSpin?.(); this.modal?.dismiss(); this.offClick(); this.action.destroy(); this.banner.remove();
  }
  private blocked() { return this.settings?.mode === "off"; }
  private status(): string {
    if (this.error) return this.error;
    const job = this.state;
    if (!job) {
      if (!this.settings?.autoRefreshEnabled) return t("ui.keep-warm.off");
      return this.blocked() ? t("ui.keep-warm.onButCacheMonitoringIsOffSoThereIs") : t("ui.keep-warm.onStartsAfterYourNextReply");
    }
    const where = job.chatId === this.chat() ? t("ui.keep-warm.keepingCacheWarm") : t("ui.keep-warm.keepingAnotherChatSCacheWarm");
    const left = job.nextIn === null ? null : Math.max(0, job.nextIn - (Date.now() - this.received));
    return t("ui.keep-warm.ofUsed", { p0: where, p1: left === null ? t("ui.keep-warm.refreshingNow") : t("ui.keep-warm.nextIn", { p0: clock(left) }), p2: job.done, p3: job.limit });
  }
  private tick() {
    const text = this.status();
    this.bannerText.textContent = text;
    if (this.modalStatus) this.modalStatus.textContent = text;
  }
  private render() {
    const running = !!this.state, enabled = !!this.settings?.autoRefreshEnabled;
    this.action.setSubtitle(running ? t("ui.keep-warm.on") : enabled ? t("ui.keep-warm.onWaitingForAReply") : t("ui.keep-warm.off"));
    if (running && !this.removeSpin) this.removeSpin = this.ctx.dom.addStyle("@media(prefers-reduced-motion:no-preference) { .lc-warm-icon { animation:lc-spin 1.5s linear infinite; } }");
    if (!running) { this.removeSpin?.(); this.removeSpin = undefined; }
    this.banner.hidden = !running;
    this.bannerStop.disabled = this.busy;
    clearInterval(this.ticker); this.ticker = undefined;
    if (this.state?.nextIn !== null && this.state) this.ticker = setInterval(() => this.tick(), 1000);
    this.tick();
    this.renderModal();
  }
  private open() {
    if (this.modal) return;
    const modal = this.modal = this.ctx.ui.showModal({ title: t("ui.keep-warm.keepCacheWarm"), width: 400 });
    modal.onDismiss(() => { if (this.modal === modal) { this.modal = undefined; this.modalStatus = undefined; } });
    this.renderModal();
  }
  private renderModal() {
    if (!this.modal) return;
    const settings = this.settings, on = !!settings?.autoRefreshEnabled, body = el("div", "lc-root lc-warm-modal");
    const status = el("div", "lc-warm-status"), text = el("span");
    if (this.state) status.append(icon("refresh", "lc-spin"));
    status.append(text); this.modalStatus = text; body.append(status);
    const every = settings?.autoRefreshMinutes ?? 10, limit = settings?.autoRefreshLimit ?? 3;
    body.append(el("p", "lc-muted", t("ui.keep-warm.resendsTheChatSLastPromptEveryMinuteUp", { p0: every, p1: every === 1 ? "" : "s", p2: limit, p3: limit === 1 ? "" : "s" })));
    const control = on ? button(t("ui.keep-warm.turnOff"), () => { void this.toggle(false); }) : button(t("ui.keep-warm.keepCacheWarm2"), () => { void this.toggle(true); }, "lc-primary");
    control.disabled = this.busy || !settings || !on && this.blocked();
    body.append(control);
    this.modal.root.replaceChildren(body);
    this.tick();
  }
  private async toggle(enabled: boolean) {
    if (this.busy) return;
    this.busy = true; this.error = ""; this.render();
    try {
      const chatId = this.chat(), result = await this.bridge.call("keepWarm", { enabled, ...(chatId ? { chatId } : {}) });
      this.settings = validateSettings(result.settings); this.state = result.state; this.received = Date.now();
    } catch (cause) { this.error = errorText(cause); }
    finally { this.busy = false; this.render(); }
  }
}
