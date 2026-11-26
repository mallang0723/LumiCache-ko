import { t } from "./i18n";
export const DOCS_SURFACE = "lumicache_docs";

export const AGENT_DOCS = [
  {
    id: "overview", label: t("agent-docs.monitoringReviewAndCacheDiffs"),
    text: t("agent-docs.lumiCacheChecksAssembledOutgoingPromptPrefixesForCacheRisk"),
  },
  {
    id: "policy", label: t("agent-docs.settingsMutableTailAndForcedConsistency"),
    text: t("agent-docs.settingsArePerUserEditTheGearPanelThen"),
  },
  {
    id: "health", label: t("agent-docs.healthFindingsAndCacheFriendlyEdits"),
    text: t("agent-docs.healthAutomaticallyRechecksTheActiveChatConnectionAfterRelevant"),
  },
  {
    id: "simulation", label: t("agent-docs.futurePastPreviewsCancellationAndCleanup"),
    text: t("agent-docs.simulationSimulateCachingRequiresACharacterBackedChatAnd"),
  },
  {
    id: "agent", label: t("agent-docs.lumiAgentToolsAndBoundedEvidenceWorkflow"),
    text: t("agent-docs.readOnlyTheNeededTopicListExternalSurfaceId"),
  },
  {
    id: "integrations", label: t("agent-docs.lumiBooksCATAndTroubleshooting"),
    text: t("agent-docs.lumiBooksCacheFriendlyModeChecksLumicacheStatusAChanged"),
  },
] as const;
