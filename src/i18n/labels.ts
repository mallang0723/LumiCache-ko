import { t } from "./index";
import type { FindingCategory } from "../health/types";

// Display names only: category IDs and provider-facing roles stay unchanged.
export function categoryLabel(category: FindingCategory): string {
  return {
    "World info": t("labels.category.Worldinfo"),
    "Preset": t("labels.category.Preset"),
    "Compose": t("labels.category.Compose"),
    "Regex": t("labels.category.Regex"),
    "History": t("labels.category.History"),
    "Character": t("labels.category.Character"),
    "Persona": t("labels.category.Persona"),
    "Context": t("labels.category.Context"),
    "Connection": t("labels.category.Connection"),
    "Simulation": t("labels.category.Simulation"),
    "Depth Mutable": t("labels.category.DepthMutable"),
    "Variabled": t("labels.category.Variabled"),
  }[category];
}

export function roleLabel(role: string, raw = false): string {
  const labels: Record<string, string> = {
    system: raw ? t("labels.rawRole.system") : t("labels.role.system"),
    user: raw ? t("labels.rawRole.user") : t("labels.role.user"),
    assistant: raw ? t("labels.rawRole.assistant") : t("labels.role.assistant"),
    tool: raw ? t("labels.rawRole.tool") : t("labels.role.tool"),
    function: raw ? t("labels.rawRole.function") : t("labels.role.function"),
    developer: raw ? t("labels.rawRole.developer") : t("labels.role.developer"),
  };
  return labels[role] ?? (raw ? role : role[0].toUpperCase() + role.slice(1));
}

export function fieldLabel(key: string, spaced = false): string {
  const labels: Record<string, string> = {
    description: t("labels.field.description"),
    personality: t("labels.field.personality"),
    scenario: t("labels.field.scenario"),
    system_prompt: t("labels.field.system_prompt"),
    post_history_instructions: t("labels.field.post_history_instructions"),
    persona: t("labels.field.persona"),
    acceptableDepth: t("labels.field.acceptableDepth"),
    acceptableTokens: t("labels.field.acceptableTokens"),
    refreshEvery: t("labels.field.refreshEvery"),
    autoRefreshMinutes: t("labels.field.autoRefreshMinutes"),
    autoRefreshLimit: t("labels.field.autoRefreshLimit"),
    forceConsistency: t("labels.field.forceConsistency"),
    refreshEnabled: t("labels.field.refreshEnabled"),
    autoRefreshEnabled: t("labels.field.autoRefreshEnabled"),
    cacheTtl: t("labels.field.cacheTtl"),
  };
  const label = labels[key] ?? key;
  return spaced ? label.replaceAll("_", " ") : label;
}
