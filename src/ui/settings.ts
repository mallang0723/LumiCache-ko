import { t } from "../i18n";
import { DEFAULT_ACCEPTABLE_DEPTH, type Settings } from "../shared";
import { validateSettings } from "../settings";
import { TTL_PROVIDERS } from "../cache-ttl";
import { button,el } from "./elements";
export function policySettings(value: Settings, busy: boolean, save: (patch: Partial<Settings>) => void): HTMLElement & { setBusy(value: boolean): void } {
  const initial=validateSettings(value), draft={...initial}, root=el("div","lc-policy-settings");
  const fields:HTMLInputElement[]=[], state=el("span","lc-muted");state.setAttribute("role","status");
  const apply=button(t("ui.settings.saveSettings"),()=>{
    if(fields.some(input=>!input.checkValidity())) { fields.find(input=>!input.checkValidity())?.reportValidity();return; }
    const {hiddenCategories:_filters,...patch}=draft;save(patch);
  },"lc-primary");apply.dataset.setting="save";
  const update=()=>{const dirty=JSON.stringify(draft)!==JSON.stringify(initial), valid=fields.every(input=>input.checkValidity());apply.disabled=busy||!dirty||!valid;state.textContent=!valid?t("ui.settings.enterValidWholeNumbers"):dirty?t("ui.settings.unsavedChanges"):"";};
  const section=(title:string)=>{const group=el("fieldset","lc-settings-group");group.append(el("legend","",title));root.append(group);return group;};
  const select=(parent:HTMLElement,key:"mode"|"overflowPlacement",title:string,options:[string,string][])=>{
    const row=el("label","lc-setting-row"), input=el("select","lc-select");input.dataset.setting=key;input.setAttribute("aria-label",title);input.disabled=busy;
    for(const [value,label] of options){const option=el("option","",label);option.value=value;input.append(option);}input.value=draft[key];
    input.addEventListener("change",()=>{Object.assign(draft,{[key]:input.value});update();});row.append(el("span","",title),input);parent.append(row);return row;
  };
  const number=(parent:HTMLElement,key:"acceptableDepth"|"acceptableTokens"|"refreshEvery"|"autoRefreshMinutes"|"autoRefreshLimit",title:string,placeholder:string)=>{const required=key!=="acceptableDepth"&&key!=="acceptableTokens";
    const row=el("label","lc-setting-row"), input=el("input","lc-number");input.type="number";input.min=required?"1":"0";input.max=key==="acceptableTokens"?"2000000":key==="autoRefreshMinutes"?"1440":key==="autoRefreshLimit"?"1000":"100000";input.step="1";input.required=required;
    input.value=draft[key]===null?"":String(draft[key]);input.placeholder=placeholder;input.disabled=busy;input.dataset.setting=key;input.setAttribute("aria-label",title);fields.push(input);
    const changed=()=>{Object.assign(draft,{[key]:input.value===""?null:Number(input.value)});update();};input.addEventListener("input",changed);input.addEventListener("change",changed);
    row.append(el("span","",title),input);parent.append(row);return row;
  };
  const toggle=(parent:HTMLElement,key:"forceConsistency"|"refreshEnabled"|"autoRefreshEnabled"|"cacheTtl",title:string,subtitle:string,changed:()=>void)=>{
    const label=el("label","lc-setting-row lc-switch-row"), copy=el("span","lc-setting-copy"), input=el("input","lc-switch");
    input.type="checkbox";input.checked=draft[key];input.disabled=busy;input.setAttribute("role","switch");input.setAttribute("aria-label",title);input.dataset.setting=key;
    input.addEventListener("change",()=>{draft[key]=input.checked;changed();update();});copy.append(el("strong","",title),el("small","lc-muted",subtitle));label.append(copy,input);parent.append(label);
  };
  select(root,"mode",t("ui.settings.cacheBreakBehavior"),[["pause",t("ui.settings.pauseAndReview")],["warn",t("ui.settings.warnAndSend")],["off",t("ui.settings.off")]]);
  const tail=section(t("ui.settings.mutableTail"));number(tail,"acceptableDepth",t("ui.settings.acceptableDepth"),String(DEFAULT_ACCEPTABLE_DEPTH));number(tail,"acceptableTokens",t("ui.settings.historyTokenLimit"),t("ui.settings.notConsidered"));tail.append(el("p","lc-muted",t("ui.settings.depthCountsHistoryMessagesFromTheMostRecentBlank", { p0: DEFAULT_ACCEPTABLE_DEPTH })));
  const force=section(t("ui.settings.consistency"));let destination:HTMLElement,refresh:HTMLElement;
  toggle(force,"forceConsistency",t("ui.settings.forceCacheConsistency"),t("ui.settings.restorePriorPromptContentBeforeSending"),()=>{destination.hidden=refresh.hidden=!draft.forceConsistency;});
  destination=select(force,"overflowPlacement",t("ui.settings.moveOutOfRangeInjections"),[["end",t("ui.settings.afterTheLastMessage")],["boundary",t("ui.settings.atTheAllowedBoundary")]]);destination.hidden=!draft.forceConsistency;
  refresh=section(t("ui.settings.periodicRefresh"));refresh.hidden=!draft.forceConsistency;let interval:HTMLElement;
  toggle(refresh,"refreshEnabled",t("ui.settings.allowScheduledCacheBreaks"),t("ui.settings.applyCurrentPromptChangesAfterASetNumberOf"),()=>{interval.hidden=!draft.refreshEnabled;});
  interval=number(refresh,"refreshEvery",t("ui.settings.successfulRepliesBetweenRefreshes"),"20");interval.hidden=!draft.refreshEnabled;
  const lifetime=section(t("ui.settings.cacheLifetime"));
  toggle(lifetime,"cacheTtl",t("ui.settings.setLongCacheLifetime"),t("ui.settings.asksSupportedProvidersToKeepYourCacheLongerAfter"),()=>{});
  lifetime.append(el("p","lc-muted",t("ui.settings.supportedAnthropicAndNanoGPTClaudeConnectionsSetThisIn", { p0: TTL_PROVIDERS })));
  const idle=section(t("ui.settings.keepCacheWarm"));let idleFields:HTMLElement[]=[];
  toggle(idle,"autoRefreshEnabled",t("ui.settings.keepCacheWarm"),t("ui.settings.periodicallyResendsTheChatSLastPromptToPrevent"),()=>{idleFields.forEach(field=>{field.hidden=!draft.autoRefreshEnabled;});});
  idleFields=[number(idle,"autoRefreshMinutes",t("ui.settings.minutesBetweenRefreshes"),"10"),number(idle,"autoRefreshLimit",t("ui.settings.maximumRefreshesAfterEachReply"),"3"),el("p","lc-muted",t("ui.settings.startsAfterASuccessfulReplySetTheInterval30s"))];
  idle.append(idleFields[2]!);idleFields.forEach(field=>{field.hidden=!draft.autoRefreshEnabled;});
  const actions=el("div","lc-settings-actions");actions.append(state,apply);root.append(actions);update();
  return Object.assign(root,{setBusy(value:boolean){busy=value;root.querySelectorAll<HTMLInputElement|HTMLSelectElement>("input,select").forEach(input=>{input.disabled=value;});update();}});
}
