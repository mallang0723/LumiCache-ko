// @bun
// src/locales/en.json
var en_default = {
  "agent-bridge.aValidIdentifierIsRequired": "A valid identifier is required.",
  "agent-bridge.invalidPageOrMessageIndex": "Invalid page or message index.",
  "agent-bridge.thisChatIsUnavailableToTheRequestingUser": "This chat is unavailable to the requesting user.",
  "agent-bridge.thisDiagnosticJobExpiredOrBelongsToAnotherUser": "This diagnostic job expired or belongs to another user or browser.",
  "agent-bridge.diagnosticFinished": "Diagnostic finished.",
  "agent-bridge.diagnosticCancelled": "Diagnostic cancelled.",
  "agent-bridge.chooseAuditOrSimulation": "Choose audit or simulation.",
  "agent-bridge.thisDiagnosticCallIDWasAlreadyUsedForA": "This diagnostic call ID was already used for a different request.",
  "agent-bridge.aDiagnosticIsAlreadyActivePollOrCancelThat": "A diagnostic is already active. Poll or cancel that job first.",
  "agent-bridge.tooManyCacheDiagnosticsAreActiveTryAgainLater": "Too many cache diagnostics are active. Try again later.",
  "agent-bridge.openLumiverseWithLumiCacheEnabledAndKeepTheBrowser": "Open Lumiverse with LumiCache enabled and keep the browser connected to run diagnostics.",
  "agent-bridge.waitingForTheConnectedBrowser": "Waiting for the connected browser.",
  "agent-bridge.theBrowserDidNotAcknowledgeTheDiagnosticReconnectLumiverse": "The browser did not acknowledge the diagnostic. Reconnect Lumiverse and retry.",
  "agent-bridge.thisDiagnosticWasAlreadyClaimedOrCancelled": "This diagnostic was already claimed or cancelled.",
  "agent-bridge.preparingTheDiagnostic": "Preparing the diagnostic.",
  "agent-bridge.theDiagnosticTimedOutNativePreviewCleanupMayStill": "The diagnostic timed out. Native preview cleanup may still be finishing.",
  "agent-bridge.checkForARemainingLumiCacheSimulationCopyIfSetup": "{p0} Check for a remaining LumiCache simulation copy if setup was interrupted.",
  "agent-bridge.thisDiagnosticNoLongerMatchesItsApprovedRequest": "This diagnostic no longer matches its approved request.",
  "agent-bridge.diagnosticCancelledBeforeSimulationSetup": "Diagnostic cancelled before simulation setup.",
  "agent-bridge.diagnosticCancelledBeforeSubmission": "Diagnostic cancelled before submission.",
  "agent-bridge.buildingPreview": "Building preview {p0}: {p1}",
  "agent-bridge.cancellingAfterTheCurrentNativePreviewAndCleanup": "Cancelling after the current native preview and cleanup.",
  "agent-bridge.removingTheTemporaryPresetProfile": "Removing the temporary preset profile.",
  "agent-bridge.theBrowserDidNotConfirmProfileCleanupCheckThe": "The browser did not confirm profile cleanup. Check the temporary preset profile and any reported simulation copy.",
  "agent-bridge.simulationIncomplete": "Simulation incomplete.",
  "agent-bridge.theBrowserStoppedBeforeCompletingThisDiagnostic": "The browser stopped before completing this diagnostic.",
  "agent-bridge.onlyLumiAgentMayUseThisBridge": "Only LumiAgent may use this bridge.",
  "agent-bridge.malformedCacheBridgeRequest": "Malformed cache bridge request.",
  "agent-bridge.lumiCache": "LumiCache",
  "agent-bridge.cacheDiagnostics": "Cache diagnostics",
  "agent-bridge.readOnlyCacheReportsAndLivePrefixChecksBy": "Read-only cache reports and live prefix checks by chat ID. Use inspect_cache for paged prompt diffs and run_cache_diagnostic to start or cancel an audit/simulation. Diagnostics do not prove provider cache hits. Sending decisions stay in LumiCache.",
  "agent-bridge.lumiCacheGuide": "LumiCache guide",
  "agent-bridge.readOnlyCompactLLMDocsListExternalForTopics": "Read-only compact LLM docs. list_external for topics; read_external by topic ID. Monitoring, settings, health, simulation, tools and integrations.",
  "agent-bridge.lumiCacheInspectCacheReadsEvidenceRunCacheDiagnosticStarts": 'LumiCache: inspect_cache reads evidence; run_cache_diagnostic starts/cancels diagnostics (connected browser required). Guide: list_external(surface_id="lumicache_docs"), read_external by topic ID. Stable prompts do not prove cache hits; only the user approves paused sends.',
  "agent-bridge.cacheEvidenceIsReadOnlyUseRunCacheDiagnostic": "Cache evidence is read-only. Use run_cache_diagnostic to request a new diagnostic.",
  "agent-bridge.unknownLumiCacheSurface": "Unknown LumiCache surface.",
  "agent-bridge.readALumiCacheGuideTopicWithFieldOmittedOr": "Read a LumiCache guide topic with field omitted or text.",
  "agent-bridge.unknownLumiCacheGuideTopicUseListExternalOnLumicache": "Unknown LumiCache guide topic. Use list_external on lumicache_docs.",
  "agent-bridge.readReportOrLiveUseInspectCacheForPaged": "Read report or live. Use inspect_cache for paged diffs and findings.",
  "agent-bridge.unknownLumiCacheBridgeOperation": "Unknown LumiCache bridge operation.",
  "agent-bridge.thatDiagnosticReportIsNotAvailable": "That diagnostic report is not available.",
  "agent-bridge.unknownCacheActionTheBridgeCannotApproveSendsChange": "Unknown cache action. The bridge cannot approve sends, change monitoring or clear baselines.",
  "agent-docs.monitoringReviewAndCacheDiffs": "Monitoring, review and cache diffs",
  "agent-docs.lumiCacheChecksAssembledOutgoingPromptPrefixesForCacheRisk": `LumiCache checks assembled outgoing prompt prefixes for cache risk. It does not control or observe provider cache state. Later host/provider transformations, tools, expiry and routing can still affect caching.
UI: drawer > LumiCache > Health | Simulation | Cache Diff; gear opens settings. Native sends, continuations, regenerations and swipes are monitored; dry runs are not. The first successful reply establishes a baseline. Only successful generations advance it; stopped/failed/cancelled requests do not. Baselines are per user/chat/sender, held in memory, and reset on extension restart or eviction.
Cache Diff shows first/same/append/break, first changed message, matching prefix, route changes and current status. Expand changed messages for body/metadata diffs; page, jump to next change/row, expand unchanged context, show whitespace, wrap lines or include unchanged messages.
Pause and review blocks an unacceptable break until the sending browser chooses Send anyway or Cancel send before the displayed deadline. Closing the modal is not cancellation. A disconnected review stays blocked; reconnect/open the chat to recover it before expiry. Warn and send shows a toast with the break depth and tokens to recache, without blocking. A planned extension break shows a success toast on the first send that sees it, in Warn and Pause modes. Off skips monitoring and consistency rewriting. When the provider reports cache usage, a Cache miss toast appears after a reply that read noticeably fewer cached tokens than the last reply left, with the likely cause: a break, a model change, or expiry if the prompt didn't change. The first reply after a restart has nothing to compare with, and direct Google needs a Lumiverse build that passes its cached count through.
Reset comparison (gear) clears the chat's native and CAT baselines; the next successful request starts fresh. Finish/stop any generation first. LumiAgent cannot decide a paused send, reset comparisons or change settings.`,
  "agent-docs.settingsMutableTailAndForcedConsistency": "Settings, mutable tail and forced consistency",
  "agent-docs.settingsArePerUserEditTheGearPanelThen": `Settings are per user; edit the gear panel then Save settings. Defaults: mode=warn, acceptableDepth=blank (uses 2), acceptableTokens=null, forceConsistency=false, overflowPlacement=end, refreshEnabled=true, refreshEvery=20, autoRefreshEnabled=false, autoRefreshMinutes=10, autoRefreshLimit=3, cacheTtl=true.
Mutable tail: acceptableDepth counts history messages from the most recent (0 allows none; blank uses the default of 2). History token limit bounds that tail using Lumiverse's possibly approximate tokenizer (blank ignores tokens). Both set limits apply. The tail never includes the leading instruction prefix. Any change starting inside the tail is accepted, including edits, swipes and deletions of tail messages. Connection/model/dispatch changes still count as breaks.
Force cache consistency restores the previous outgoing protected prefix, instructions/lore and prior history content; newly appended history remains. Fresh out-of-range injections move after the last message (end) or to the allowed boundary (boundary). Edits or swipes that change a message's sent text release it and everything newer; only older messages stay frozen. Frozen guidance may remain in old history. Requires preserved history source IDs and indexes; another extension stripping them can make it fail. Context limits still apply.
Allow scheduled cache breaks accepts current content after refreshEvery successful replies, then establishes a new baseline on success. It only runs with forced consistency, since a prompt that is not frozen has nothing to release. Enabled LumiBooks or memory/world epochs replace the timer; route changes still need review. Reset comparison applies current content on the next successful send.
Keep Cache Warm (autoRefreshEnabled) resends the last successful prompt of the chat the user sent in last, with minimal output, every autoRefreshMinutes up to autoRefreshLimit times per reply. Each one is billed. Turn it on or off from the input bar drawer or settings; while it runs, a banner above the input shows a spinner and a Stop button that turns it off. A new reply restarts the count; deleting a message stops the current run, and it stops itself after a cache miss, an error or a model change. It needs monitoring on and cannot repeat native tools.
Health category filters (risk/issue/depth) affect display only. They do not change the send policy.`,
  "agent-docs.healthFindingsAndCacheFriendlyEdits": "Health findings and cache-friendly edits",
  "agent-docs.healthAutomaticallyRechecksTheActiveChatConnectionAfterRelevant": `Health automatically rechecks the active chat/connection after relevant settings/content changes and completed generations; Refresh runs it again. Checks wait while generation, review or simulation is active. It scans effective preset blocks, enabled world info, character/persona text, included history, prompt regex and Compose selections/filters, then uses a native assembly preview for clipping/depth evidence.
Findings identify source/group/item, evidence, explanation and suggestion. Issue=known changing behavior; risk=depends on runtime values; Variabled=a conditional checking a variable or preset setting ({{var::name}}) with no sign that it changes on its own, stable until it is changed, and it never makes dependent text a risk; fixed values such as {{char}}, {{scenario}}, {{description}} and {{groupCardMode}} are not flagged, except that card fields follow the focused character in swap-mode group chats; Depth Mutable=in-history insertion compared with your depth/token limits. Expand groups/items; pill buttons filter categories. Read unknown/incomplete/omitted findings as coverage limits, not a clean bill of health.
Cache lifetime is pinned first: an issue for Anthropic or NanoGPT Claude connections at 5 minutes (fix in connection settings); a risk for other short-lived providers unless cacheTtl sets it; warming needs an interval under the lifetime.
Typical causes: random/time/history-dependent macros or conditions; keyword/vector lore activation; moving depth injections; prompt regex changing earlier text; Compose transformations; history clipping or over-budget fixed content; connection/model changes. Missing cache-friendly memory management produces a LumiBooks recommendation when its absence is established. Cache-read/write usage is reported when saved provider metadata supplies it, separately from predicted risk.
For cache-friendly edits: inspect the named source; keep stable instructions/lore early, move changing guidance into the allowed tail, avoid rewriting old history, and leave room for growth. Constant lore avoids activation churn but consumes context and world-info budgets. Re-audit, simulate, then inspect a real outgoing diff. Neither a clean audit nor a stable preview guarantees future stability or a cache hit. The bridge provides evidence; it does not edit presets, lore, chats or policy.`,
  "agent-docs.futurePastPreviewsCancellationAndCleanup": "Future/past previews, cancellation and cleanup",
  "agent-docs.simulationSimulateCachingRequiresACharacterBackedChatAnd": `Simulation > Simulate caching requires a character-backed chat and creates a disposable chat copy and temporary preset profile. Five native previews: baseline; identical-input rebuild; one new turn; sampled conditional lore; longer history. Up to three earlier completed turns are reconstructed with today's settings. Future/Past selects the lane; choose a step for diffs, changed sources, clipping, test inputs and available saved original prompt/cache usage. Run details lists sampled lore and limitations; Run again refreshes the experiment.
No chat-model generation requests are made; configured retrieval/embedding and prompt extensions may run. Original conversation is preserved. Copies have different IDs, omit owned audio attachments and chat-memory indexes, and do not rewind per-swipe variables. Dry runs do not advance persistent variables or sticky/cooldown state like real turns. Lore sampling is partial; synthetic replies are placeholders. Historical previews do not reproduce historical settings/state.
Keep Lumiverse connected and wait for cleanup. Cancel stops after the current preview and cleanup; it does not cancel a live send. Failed/incomplete reports and cleanupError are not successful runs. If scratchChatId or a temporary preset profile remains, inspect the reported copy and remove that diagnostic artifact through the UI. Do not delete the original chat. Diagnostics are outside LumiAgent Workshop undo; reports/jobs/references can expire or be evicted.`,
  "agent-docs.lumiAgentToolsAndBoundedEvidenceWorkflow": "LumiAgent tools and bounded evidence workflow",
  "agent-docs.readOnlyTheNeededTopicListExternalSurfaceId": `Read only the needed topic: list_external(surface_id="lumicache_docs"), then read_external(surface_id="lumicache_docs",item_id=<id>); field may be omitted or "text". Docs need no focused character/chat.
inspect_cache(action="live"|"report",chat_id): current check/baseline references or latest audit/simulation. chat_id may be omitted only with a pinned chat. run_cache_diagnostic(action="audit"|"simulation",chat_id,connection_id?): starts a background job; connection_id is the chat model to test. Requires LumiCache enabled and a connected Lumiverse browser; only one diagnostic per user at a time. Simulation follows normal change approval.
Poll inspect_cache(action="job",job_id=<returned id>), respecting pollAfterMs. On completed, inspect_cache(action="report",chat_id). Cancellation: run_cache_diagnostic(action="cancel",job_id); poll until terminal (completed/failed/cancelled), including cleanup. Report returns at most 30 findings; page with inspect_cache(action="findings",chat_id,kind="audit"|"simulation",cursor=<returned nextFindingsCursor/nextCursor>).
Diff workflow: inspect_cache(action="diff_list",before?,after,cursor?,include_unchanged?) using returned snapshot references; diff_open(before?,after,old_index?,new_index?,part="body"|"header") using returned zero-based message indexes; diff_page(diff_id=<returned id>,cursor=<page.next>,fold=<returned fold id>?) for up to 20 rows. Omit before to inspect one prompt. Use returned IDs/cursors, fetch only relevant pages; expired references require fresh live/report evidence or a rerun.
Fallback read-only surface lumicache_reports lists retained chats; read_external(item_id=<chat id>,field="report"|"live"). Writes, monitoring changes, baseline resets and send approvals are unavailable via this bridge.`,
  "agent-docs.lumiBooksCATAndTroubleshooting": "LumiBooks, CAT and troubleshooting",
  "agent-docs.lumiBooksCacheFriendlyModeChecksLumicacheStatusAChanged": "LumiCache reads lumi_books_ko.cache_mode.<hexUser> first, then lumi_books.cache_mode.<hexUser>. A mode with cacheFriendly=true wins; Korean wins if both are enabled. Read cache_epoch.<chatId> from that same publisher and include its codexEnabled switch. Also include string epochs from anon_memory_lv.cache_epoch.<chatId> and anon_world_lv.cache_epoch.<chatId>, independently of LumiBooks mode. These optional endpoints may not be registered yet; missing or malformed epoch values add nothing. Other RPC errors propagate rather than silently approving a request. A changed, source-tagged key allows a planned break; only successful replies advance the baseline. Connection/model changes still require normal review. With no enabled LumiBooks mode and no valid memory/world epoch, the key is null and scheduled refresh applies again. LumiCache (Korean) publishes lumicache_ko.status. LumiBooks-ko must check that endpoint as well as lumicache.status to detect this fork. LumiAgent still uses lumiagent; CAT still uses another_one. \nCAT sends raw parallel swipes outside the native interceptor. Its bridge submits each final prompt to LumiCache first. Every CAT profile has its own baseline, separate from native sends; only finished swipes advance it. Reviews run one profile at a time. Cache Diff prioritizes a waiting review, otherwise the latest inspected prompt. Policy/forced consistency apply to CAT too.\nNo comparison: enable monitoring and complete a successful send. No diagnostic browser: open Lumiverse with LumiCache enabled and keep it connected. Bridge unavailable: verify installed/enabled extensions and the permissions reported by the host. Already-active diagnostic: poll/cancel its job before starting another. Expired diff: refresh evidence rather than reuse stale references. Review expiry cancels the request; retry to review again. Missing source IDs/indexes: preserve metadata in the transforming extension or disable Force cache consistency for that prompt. Context clipping: reduce fixed content/history pressure; consistency cannot exceed the model's context limit. Stable prompts are evidence of lower risk, never proof of provider cache hits.",
  "auto-refresh.theChatSModelChangedSoItsCachedPrompt": "The chat's model changed, so its cached prompt no longer applies.",
  "auto-refresh.theLastRefreshMissedTheCacheSoFurtherRefreshes": "The last refresh missed the cache, so further refreshes would not help. Try a shorter interval, or this chat may use tools that a refresh can't repeat.",
  "auto-refresh.readCachedTokens": " Read {p0} cached tokens.",
  "auto-refresh.cacheKeptWarmOf": "Cache kept warm ({p0} of {p1})",
  "auto-refresh.keptThisChatSPromptCached": "Kept this chat's prompt cached.{p0}",
  "auto-refresh.keepCacheWarmStopped": "Keep Cache Warm stopped",
  "backend.invalidLumiCacheRequest": "Invalid LumiCache request.",
  "backend.lumiCacheRequiresALumiverseBuildWithBoundInterceptorContext": "LumiCache requires a Lumiverse build with bound interceptor context.",
  "backend.lumiCacheRequiresALumiverseBuildWithSpindleUUIDSupport": "LumiCache requires a Lumiverse build with Spindle UUID support.",
  "backend.invalidKeepCacheWarmRequest": "Invalid Keep Cache Warm request.",
  "backend.invalidReviewDecision": "Invalid review decision.",
  "backend.unknownLumiCacheOperation": "Unknown LumiCache operation.",
  "cache-ttl.kimiK3AndK31ProOnMoonshot1": "Kimi K3 and K3.1 Pro on Moonshot (1 hour), and OpenAI GPT-4.1, GPT-5, GPT-5.1, GPT-5.2, GPT-5.4 and GPT-5.5 (24 hours)",
  "cache-ttl.about1520MinutesForGemini4Argon": "about 15\u201320 minutes for Gemini 4 Argon",
  "cache-ttl.about35MinutesOnAverageButItVaries": "about 3\u20135 minutes on average, but it varies",
  "cache-ttl.530MinutesInOneIndependentTest": "5\u201330 minutes in one independent test",
  "cache-ttl.30Minutes": "30 minutes",
  "cache-ttl.usually510MinutesSometimesUpToAnHour": "usually 5\u201310 minutes, sometimes up to an hour",
  "cache-ttl.keepCacheWarmInLumiCacheSettings": "Keep Cache Warm in LumiCache settings",
  "cache-ttl.connection": "Connection",
  "cache-ttl.thisConnectionHasOnlyA5MinuteCacheTimeout": "This connection has only a 5 minute cache timeout. LumiCache can't change it because Lumiverse sets it from the connection.",
  "cache-ttl.orTurnOnWithAnIntervalUnder5Minutes": ", or turn on {p0} with an interval under 5 minutes.",
  "cache-ttl.cacheLasts5Minutes": "!!! Cache lasts 5 minutes",
  "cache-ttl.openThisConnectionSSettingsAndSetPromptCache": "Open this connection's settings and set Prompt cache TTL to 1h{p0}",
  "cache-ttl.cacheLasts5Minutes2": "Cache lasts 5 minutes",
  "cache-ttl.openThisConnectionSSettingsAndSetTheCache": "Open this connection's settings{p0} and set the cache TTL to 1h{p1}",
  "cache-ttl.turnOnCaching": ", turn on caching,",
  "cache-ttl.cacheMayExpireBetweenReplies": "Cache may expire between replies",
  "cache-ttl.controlsTheHowLongYourCacheIsValidFor": "{p0} controls the how long your cache is valid for. This provider disallows changes.{p1}.",
  "cache-ttl.reportedLifetime": " Reported lifetime: {p0}.",
  "cache-ttl.keepCacheWarmIsOnAndWarmingEveryMinutes": "Keep Cache Warm is on and warming every {p0} minutes. PS: Ensure your provider and model's cache lifetime is over {p1} minutes to have this work properly. You can usually find this information on Google.",
  "cache-ttl.ifYouWantToPreventCacheTimeoutsForTurn": "If you want to prevent cache timeouts for {p0}, turn on {p1}. Find your provider and model's cache lifetime on Google and set the Keep Cache Warm interval below it.",
  "cache-ttl.lumiCacheIsnTSettingYourCacheLifetime": "LumiCache isn't setting your cache lifetime",
  "cache-ttl.canKeepYourCacheLongerIfLumiCacheAsksBut": "{p0} can keep your cache longer if LumiCache asks, but Set long cache lifetime is off.",
  "cache-ttl.turnThisOnInTheLumiCacheSettings": "Turn this on in the LumiCache settings.",
  "cache-ttl.checkYourCacheLifetime": "Check your cache lifetime",
  "cache-ttl.lumiCacheDoesnTKnowHowThisProviderCachesCache": "LumiCache doesn't know how this provider caches. Cache lifetime is how long a provider keeps the cache after your last request before deleting it. If it's too short, pauses between messages will invalidate your cache.",
  "cache-ttl.ifNeededSetTheCacheLifetimeHighEnoughIn": "If needed, set the cache lifetime high enough in your preset's custom request body, or turn on {p0} if this is unsupported by your provider.",
  "cat-bridge.unauthorizedLumiCacheCaller": "Unauthorized LumiCache caller.",
  "cat-bridge.invalidCATCacheRequest": "Invalid CAT cache request.",
  "compare.lumiCacheCannotInspectPromptsLargerThan32MillionCharacters": "LumiCache cannot inspect prompts larger than 32 million characters. Turn monitoring off in LumiCache to send this request.",
  "compare.unresolvedConnection": "Unresolved connection",
  "compare.firstRequestABaselineWillBeKeptAfterGeneration": "First request. A baseline will be kept after generation completes successfully.",
  "compare.theConnectionModelOrConnectionConfigurationChanged": "The connection, model or connection configuration changed.",
  "compare.thePreviousPromptPrefixChangesAtMessage": "The previous prompt prefix changes at message {p0} ({p1}).",
  "compare.thePreviousPromptPrefixIsUnchangedNewContentFollows": "The previous prompt prefix is unchanged; new content follows it.",
  "compare.theAssembledPromptIsUnchanged": "The assembled prompt is unchanged.",
  "consistency.thePromptExceedsLumiCacheSRetentionLimitResetThe": "The prompt exceeds LumiCache's retention limit. Reset the baseline or turn monitoring off.",
  "consistency.theHostTokenCounterIsUnavailableLeaveTheToken": "The host token counter is unavailable. Leave the token limit blank to use message depth.",
  "consistency.theHostReturnedAnInvalidTokenCount": "The host returned an invalid token count.",
  "consistency.forceCacheConsistencyNeedsSourceMessageIDsDisableIt": "Force cache consistency needs source message IDs. Disable it for a prompt whose history identity was removed by another extension.",
  "consistency.forceCacheConsistencyCannotOrderNewHistoryWithoutSource": "Force cache consistency cannot order new history without source indexes.",
  "diff-engine.thisMessageExceedsTwoMillionDisplayFragmentsSplitIt": "This message exceeds two million display fragments. Split it into smaller prompt messages to inspect its diff.",
  "diff-engine.thisLargeChangedRegionIsShownAsAReplacement": "This large changed region is shown as a replacement because detailed alignment reached its work limit. All text remains available in bounded pages; unchanged text inside this region may appear on both sides.",
  "diff-engine.invalidDiffPageSize": "Invalid diff page size.",
  "diff-engine.invalidDiffPage": "Invalid diff page.",
  "diff-engine.thisContextSectionIsUnavailable": "This context section is unavailable.",
  "diff-engine.thisDiffPageIsOutsideTheAvailableRange": "This diff page is outside the available range.",
  "frontend.lumiCache": "LumiCache",
  "frontend.cache": "Cache",
  "frontend.cacheHealthAndPromptDiffs": "Cache health and prompt diffs",
  "frontend.health": "Health",
  "frontend.simulation": "Simulation",
  "frontend.cacheDiff": "Cache Diff",
  "frontend.cacheSettings": "Cache settings",
  "frontend.resetComparison": "Reset comparison",
  "frontend.useTheNextSuccessfulRequestAsANewBaseline": "Use the next successful request as a new baseline",
  "frontend.withinYourTailTolerance": "Within your tail tolerance",
  "frontend.priorPromptContentRestored": "Prior prompt content restored",
  "frontend.scheduledRefresh": "Scheduled refresh",
  "frontend.startingAFrozenBaseline": "Starting a frozen baseline",
  "frontend.restored": "{p0} restored",
  "frontend.moved": "{p0} moved",
  "frontend.estimatedTokens": "estimated tokens",
  "frontend.sendingIsPaused": "Sending is paused",
  "frontend.awaitingReviewInTheSendingBrowser": "Awaiting review in the sending browser",
  "frontend.connectionOrModelChanged": "Connection or model changed",
  "frontend.ofThePreviousPrefixMatches": "{p0}% of the previous prefix matches",
  "frontend.matchingCharactersUnchangedMessages": "{p0} matching characters \xB7 {p1} unchanged messages",
  "frontend.connectionChangeAndText": "Connection change and text",
  "frontend.allChangesAsText": "All changes as text",
  "frontend.cancelSend": "Cancel send",
  "frontend.sendAnyway": "Send anyway",
  "frontend.reviewBy": "Review by {p0}",
  "frontend.useTheBrowserSessionThatStartedThisRequest": "Use the browser session that started this request.",
  "frontend.loading": "Loading\u2026",
  "frontend.monitoringIsOff": "Monitoring is off",
  "frontend.readyForCacheComparison": "Ready For Cache Comparison",
  "frontend.openAChat": "Open a chat",
  "frontend.sendAReplyToInspectTheCacheDiff": "Send a reply to inspect the cache diff.",
  "frontend.openAChatToInspectItsCacheDiff": "Open a chat to inspect its cache diff.",
  "frontend.cacheKeptPromptUnchanged": "Cache kept: prompt unchanged",
  "frontend.cacheKeptOnlyNewTextAtTheEnd": "Cache kept: only new text at the end",
  "frontend.cacheBreaksConnectionOrModelChanged": "Cache breaks: connection or model changed",
  "frontend.changesInsideYourAllowedTail": "Changes inside your allowed tail",
  "frontend.cacheBreaks": "Cache breaks",
  "frontend.cacheBreaksAtMessage": "Cache breaks at message {p0}",
  "frontend.waitingForYourReview": "Waiting for your review",
  "frontend.generating": "Generating\u2026",
  "frontend.replyFinished": "Reply finished",
  "frontend.sendCancelled": "Send cancelled",
  "frontend.generationStopped": "Generation stopped",
  "frontend.refreshCacheDiff": "Refresh Cache Diff",
  "frontend.reviewPromptChanges": "Review prompt changes",
  "frontend.connectionLostPausedSendsRemainBlocked": "Connection lost. Paused sends remain blocked.",
  "guard.lumiCacheSActivePromptMemoryIsFullFinishOr": "LumiCache's active prompt memory is full. Finish or stop another generation before retrying.",
  "guard.lumiCacheIsInspectingTooManyChatsFinishAPending": "LumiCache is inspecting too many chats. Finish a pending generation first.",
  "guard.finishOrStopThisGenerationBeforeClearingItsBaseline": "Finish or stop this generation before clearing its baseline.",
  "guard.thisReviewExpiredOrBelongsToAnotherBrowserSession": "This review expired or belongs to another browser session.",
  "guard.lumiCacheIsAlreadyInspectingAGenerationInThisChat": "LumiCache is already inspecting a generation in this chat. Wait for it to finish or stop it first.",
  "guard.lumiCacheCancelledThisRequestBeforeSending": "LumiCache cancelled this request before sending.",
  "guard.generationStoppedWhileReviewingThePrompt": "Generation stopped while reviewing the prompt.",
  "guard.lumiCacheReviewExpiredRetrySendingToReviewItAgain": "LumiCache review expired. Retry sending to review it again.",
  "guard.cacheHasBeenBrokenAtDepth": "Cache has been broken at depth {p0}!",
  "guard.tokensWillBeRecached": "{p0} tokens will be recached \uD83D\uDCB8.",
  "guard.gracefullyReCachingTokens": "Gracefully re-caching {p0} tokens \uD83D\uDC96.",
  "guard.theModelOrConnectionChanged": "The model or connection changed.",
  "guard.thePromptChangedAtDepth": "The prompt changed at depth {p0}.",
  "guard.thePromptDidnTChangeSoTheCacheLikely": "The prompt didn't change, so the cache likely expired.",
  "guard.cacheMissTokens": "Cache miss: {p0} tokens",
  "guard.theProviderReadOfCachedTokens": "The provider read {p0} of {p1} cached tokens. {p2}",
  "health.analyze.context": "Context",
  "health.analyze.turnOnCacheFriendlyModeInLumiBooksToKeep": "Turn on Cache Friendly mode in LumiBooks to keep history from overflowing.",
  "health.analyze.promptExceedsTheContextBudget": "Prompt exceeds the context budget",
  "health.analyze.fixedPromptTokensInputBudget": "Fixed prompt: {p0} tokens. Input budget: {p1}.",
  "health.analyze.historyIsBeingClipped": "History is being clipped",
  "health.analyze.earlierMessagesAreExcludedFromThePrompt": "{p0} earlier messages are excluded from the prompt.",
  "health.analyze.contextIsFull": "Context is full",
  "health.analyze.thereIsNoRoomForAnotherTurnWithoutClipping": "There is no room for another turn without clipping history.",
  "health.analyze.presetBlock": 'preset block "{p0}"',
  "health.analyze.forSomeGenerationTypes": "for some generation types",
  "health.analyze.loreEntry": 'lore entry "{p0}"',
  "health.analyze.whenItActivates": "when it activates",
  "health.analyze.regex": 'regex "{p0}"',
  "health.analyze.whenItMatches": "when it matches",
  "health.analyze.character": "character {p0}",
  "health.analyze.message": "message {p0}",
  "health.analyze.writesAChangingValueToSoAnythingCheckingOr": '{p0} writes a changing value to "{p1}", so anything checking or reading it can change.',
  "health.analyze.onlyRunsAndItSetsSoAnythingCheckingOr": '{p0} only runs {p1}, and it sets "{p2}", so anything checking or reading it can change.',
  "health.analyze.to": '{p0} (to "{p1}")',
  "health.analyze.preset": "Preset: {p0} / {p1}",
  "health.analyze.preset2": "Preset \xB7 {p0}",
  "health.analyze.depth": "Depth {p0}",
  "health.analyze.thisInstructionFollowsItsConfiguredPositionInChatHistory": "This instruction follows its configured position in chat history.",
  "health.analyze.comparedWithYourAcceptableDepthAndOptionalHistoryToken": "Compared with your acceptable depth and optional history-token limit.",
  "health.analyze.lore": "{p0} lore: {p1} / {p2}",
  "health.analyze.vectorActivation": "Vector activation",
  "health.analyze.keywordActivation": "Keyword activation",
  "health.analyze.thisEntryEntersOrLeavesThePromptAsVector": "This entry enters or leaves the prompt as vector matches change.",
  "health.analyze.thisEntryEntersOrLeavesThePromptAsKeyword": "This entry enters or leaves the prompt as keyword matches change.",
  "health.analyze.useConstantActivationForLoreThatShouldStayIn": "Use constant activation for lore that should stay in the cached prefix.",
  "health.analyze.activationChance": "Activation chance: {p0}%",
  "health.analyze.worldInfo": "World info \xB7 {p0}",
  "health.analyze.thisLoreEntryFollowsItsConfiguredPositionInChat": "This lore entry follows its configured position in chat history.",
  "health.analyze.postHistoryInstructions": "Post-History Instructions",
  "health.analyze.character2": "Character: {p0} / {p1}",
  "health.analyze.persona": "Persona: {p0}",
  "health.analyze.description": "Description",
  "health.analyze.message2": "Message {p0} \xB7 {p1}",
  "health.analyze.you": "You",
  "health.analyze.assistant": "Assistant",
  "health.analyze.history": "History: {p0}",
  "health.analyze.literalDataNeedsRuntimeInspection": "Literal data needs runtime inspection",
  "health.analyze.thisMessageExceedsTheLiteralDataInspectionBudget": "This message exceeds the literal-data inspection budget.",
  "health.analyze.inspectItsAssembledOutputInSimulationOrTheCache": "Inspect its assembled output in simulation or the Cache Diff.",
  "health.analyze.promptCachingIsOff": "Prompt caching is off",
  "health.analyze.connection": "Connection",
  "health.analyze.cachingIsDisabledForThisAnthropicConnection": "Caching is disabled for this Anthropic connection.",
  "health.analyze.enablePromptCachingInItsConnectionSettings": "Enable prompt caching in its connection settings.",
  "health.analyze.loreBudget": "Lore budget",
  "health.analyze.activatedLoreExceedsItsBudget": "Activated lore exceeds its budget",
  "health.analyze.activatedEntriesWereExcluded": "{p0} activated entries were excluded.",
  "health.analyze.reviewTheWorldInfoTokenBudgetAndCompetingEntries": "Review the world-info token budget and competing entries.",
  "health.analyze.noPreset": "No preset",
  "health.composition.narrativeStyles": "Narrative styles",
  "health.composition.loomUtilities": "Loom utilities",
  "health.composition.retrofits": "Retrofits",
  "health.composition.loomItem": "Loom item",
  "health.composition.compose": "Compose",
  "health.composition.composeSettingsUnavailable": "Compose settings unavailable",
  "health.composition.thisCheckCouldNotReadTheComposeConfiguration": "This check could not read the Compose configuration.",
  "health.composition.refreshHealthInAConnectedLumiverseBrowser": "Refresh health in a connected Lumiverse browser.",
  "health.composition.contextFilters": "Context filters",
  "health.composition.changesOlderMessages": "Changes older messages",
  "health.composition.disableTheMovingDepthFilterToKeepEarlierPrompt": "Disable the moving depth filter to keep earlier prompt text stable.",
  "health.composition.hTMLTags": "HTML tags",
  "health.composition.detailsBlocks": "Details blocks",
  "health.composition.loomTags": "Loom tags",
  "health.composition.messagesAreTreatedDifferentlyAsTheyLeaveTheRecent": "Messages are treated differently as they leave the recent-message window.",
  "health.composition.keepInLastMessages": "Keep in last {p0} messages",
  "health.composition.keepOnlyMatchingContent": "Keep only matching content",
  "health.composition.stripMatchingContent": "Strip matching content",
  "health.composition.fontTags": "Font tags",
  "health.composition.fontTagsAreRemovedWhenAMessageLeavesThe": "Font tags are removed when a message leaves the recent-message window.",
  "health.composition.theContainingLoomSelectionIsConditional": "The containing Loom selection is conditional.",
  "health.composition.compose2": "Compose: {p0} / {p1}",
  "health.composition.sovereignHand": "Sovereign Hand",
  "health.composition.coPilotPrompt": "Co-pilot prompt",
  "health.composition.continuationPrompt": "Continuation prompt",
  "health.composition.changesWithTheCurrentTurn": "Changes with the current turn",
  "health.composition.thisEnabledComposePromptChangesWithTheLatestSpeaker": "This enabled Compose prompt changes with the latest speaker or user directive.",
  "health.composition.keepTheChangingDirectiveAfterTheStablePrefix": "Keep the changing directive after the stable prefix.",
  "health.composition.someLoomContentWasNotInspected": "Some Loom content was not inspected",
  "health.composition.selectedLoomContentExceedsThe200ItemOr2": "Selected Loom content exceeds the 200-item or 2-million-character inspection budget.",
  "health.composition.useSimulationAndTheCacheDiffForTheRemaining": "Use simulation and the Cache Diff for the remaining content.",
  "health.copy.theSourceChatChangedDuringSimulationSetupRetryWith": "The source chat changed during simulation setup. Retry with the latest history.",
  "health.copy.simulationCurrentlyRequiresACharacterChatCacheHealthChecks": "Simulation currently requires a character chat. Cache health checks also work for temporary chats.",
  "health.depth.historyMessagesTokensBehindThisPosition": "{p0} history messages \xB7 {p1}{p2} tokens behind this position.",
  "health.depth.approximately": "approximately ",
  "health.depth.theHostDidNotExposeEnoughHistoryPlacementData": "The host did not expose enough history placement data to verify this token limit.",
  "health.depth.outsideYourAllowedTailForceConsistencyCanMoveIt": "Outside your allowed tail. Force consistency can move it to the end or the allowed boundary.",
  "health.depth.withinYourConfiguredToleranceThisIsNotAGuarantee": "Within your configured tolerance. This is not a guarantee of a provider cache hit.",
  "health.macro-analysis.onlyChangesIfYouChangeThisChatOrYour": "{{{p0}}} only changes if you change this chat or your setup.",
  "health.macro-analysis.isAPresetSettingCurrently": '"{p0}" is a preset setting, currently "{p1}".',
  "health.macro-analysis.isSetBy": '"{p0}" is set by {p1}.',
  "health.macro-analysis.and": " and ",
  "health.macro-analysis.isCurrently": '"{p0}" is currently "{p1}".',
  "health.macro-analysis.nothingLumiCacheCanSeeSetsSoItChangesOnly": 'Nothing LumiCache can see sets "{p0}", so it changes only if you or an extension change it.',
  "health.macro-analysis.recursiveMacroReference": "Recursive macro reference.",
  "health.macro-analysis.executionDependsOn": "Execution depends on {p0}",
  "health.macro-analysis.theSelectedBranchDependsOnARuntimeValue": "The selected branch depends on a runtime value.",
  "health.macro-analysis.thisConditionalChecksAValueThatCanChangeSo": "This conditional checks a value that can change, so the text it picks can change.",
  "health.macro-analysis.aChangingValueControlsThisConditionalItsEffectDepends": "A changing value controls this conditional; its effect depends on the selected branch.",
  "health.macro-analysis.theComputedValueIsStoredInAVariableLater": "The computed value is stored in a variable; later prompt use determines its effect.",
  "health.macro-analysis.thisChangesAVariableEachTimeItRunsAnd": "This changes a variable each time it runs and emits the new value.",
  "health.macro-analysis.thisOperationChangesAVariableAndEmitsItsNew": "This operation changes a variable and emits its new value.",
  "health.macro-analysis.thisOperationChangesAVariableLaterPromptUseDetermines": "This operation changes a variable; later prompt use determines its effect.",
  "health.macro-analysis.thisFollowsWhicheverPlayerIsTakingTheTurn": "This follows whichever player is taking the turn.",
  "health.macro-analysis.thisFollowsWhicheverCharacterIsTakingTheTurn": "This follows whichever character is taking the turn.",
  "health.macro-analysis.thisGroupChatSwapsCharacterCardsSoThisFollows": "This group chat swaps character cards, so this follows whichever character is focused.",
  "health.macro-analysis.thisMacroInvokesContentOrARuleWhoseOutput": "This macro invokes content or a rule whose output is not available in this source. Inspect the assembled diff.",
  "health.macro-analysis.thePossibleResultsDependOnRuntimeArgumentsOrThe": "The possible results depend on runtime arguments or the available selection pool.",
  "health.macro-analysis.theOutputDependsOnRuntimeArgumentsOrAvailableContent": "The output depends on runtime arguments or available content.",
  "health.macro-analysis.nestedInItsFinalOutputDependsOnThisOperation": "Nested in {p0}; its final output depends on this operation.",
  "health.macro-analysis.macroAnalysisLimit": "Macro analysis limit",
  "health.macro-analysis.thisSourceExceedsTheStaticAnalysisBudgetUseSimulation": "This source exceeds the static analysis budget. Use simulation and the Cache Diff to inspect its output.",
  "health.macro-catalog.lumiverseFetchesThisForEachGenerationSoItCan": "Lumiverse fetches this for each generation, so it can differ between sends.",
  "health.macro-catalog.thisIsFilledByWhicheverLoreEntriesActivate": "This is filled by whichever lore entries activate.",
  "health.macro-catalog.thisChangesEachTimeLoomWritesANewSummary": "This changes each time Loom writes a new summary.",
  "health.macro-findings.randomOutput": "Random output",
  "health.macro-findings.liveDateOrTime": "Live date or time",
  "health.macro-findings.changingConversationValue": "Changing conversation value",
  "health.macro-findings.variableOperation": "Variable operation",
  "health.macro-findings.conditionalOutput": "Conditional output",
  "health.macro-findings.macroNeedsRuntimeInspection": "Macro needs runtime inspection",
  "health.macro-findings.variableCheck": "Variable check",
  "health.macro-findings.thisTextDependsOnAVariable": "This text depends on a variable.",
  "health.macro-findings.thisMacroCanProduceDifferentOutputEachTimeThe": "This macro can produce different output each time the prompt is built.",
  "health.macro-findings.thisValueChangesWithTheClock": "This value changes with the clock.",
  "health.macro-findings.thisValueDependsOnTheCurrentConversationSoRebuilding": "This value depends on the current conversation, so rebuilding earlier prompt content can change it.",
  "health.macro-findings.thisMacroChangesAVariableAndEmitsTheResult": "This macro changes a variable and emits the result.",
  "health.macro-findings.aRuntimeValueControlsWhichContentEntersThePrompt": "A runtime value controls which content enters the prompt.",
  "health.macro-findings.theOutputCannotBeEstablishedByStaticInspection": "The output cannot be established by static inspection.",
  "health.macro-findings.stableWhileThisVariableKeepsItsValueChangingIt": "Stable while this variable keeps its value. Changing it mid-chat rewrites everything after this point.",
  "health.macro-findings.keepThisValueOutsideTheStablePrefixOrStore": "Keep this value outside the stable prefix, or store a fixed result.",
  "health.macro-findings.useSimulationOrTheCacheDiffToCheckWhether": "Use simulation or the Cache Diff to check whether this changes the prefix.",
  "health.macro-syntax.macroAnalysisExceededItsWorkOrNestingLimit": "Macro analysis exceeded its work or nesting limit.",
  "health.memory.yourContextWillEventuallyOverflowWithoutAMethodOf": "Your context will eventually overflow without a method of cache friendly memory management, obliterating your cachability.",
  "health.memory.context": "Context",
  "health.memory.historyOverflow": "History overflow",
  "health.memory.lumiBooksIsNotRunning": "LumiBooks is not running",
  "health.memory.lumiBooksIsRecommendedToPreventThat": "{p0} LumiBooks is recommended to prevent that!",
  "health.memory.installAndEnableLumiBooksThenTurnOnItsCache": "Install and enable LumiBooks, then turn on its Cache Friendly mode.",
  "health.memory.findItHere": "Find it here.",
  "health.memory.lumiBooksCacheFriendlyModeIsOff": "LumiBooks Cache Friendly mode is off",
  "health.memory.lumiBooksIsRunningButItsCacheFriendlyModeIs": "{p0} LumiBooks is running, but its Cache Friendly mode is off.",
  "health.memory.turnOnCacheFriendlyModeInLumiBooks": "Turn on Cache Friendly mode in LumiBooks.",
  "health.memory.cannotConfirmLumiBooksCacheFriendlyMode": "Cannot confirm LumiBooks Cache Friendly mode",
  "health.memory.lumiBooksIsRunningButItDidNotReportWhether": "{p0} LumiBooks is running, but it did not report whether Cache Friendly mode is on.",
  "health.memory.updateLumiBooksAndOpenItOnceThenMakeSure": "Update LumiBooks and open it once, then make sure Cache Friendly mode is on.",
  "health.memory.getTheLatestVersion": "Get the latest version.",
  "health.regex.matchPattern": "Match pattern",
  "health.regex.replacement": "Replacement",
  "health.regex.chat": "Chat",
  "health.regex.globalPreset": "Global / preset",
  "health.regex.regex": "Regex: {p0}",
  "health.regex.useStableReplacementsWithoutMovingDepthLimitsInThe": "Use stable replacements without moving depth limits in the cached prefix.",
  "health.regex.compareASimulationOrTheCacheDiffToCheck": "Compare a simulation or the Cache Diff to check this operation's effect.",
  "health.regex.regex2": "Regex \xB7 {p0}",
  "health.regex.depth": "Depth {p0}",
  "health.regex.depth2": "Depth {p0}\u2013{p1}",
  "health.regex.thisRuleStopsApplyingOnceAMessagePassesDepth": "This rule stops applying once a message passes depth {p0}, which rewrites that message. Older messages stay stable.",
  "health.regex.thisRuleStartsApplyingToAMessageAtThis": "This rule starts applying to a message at this depth and keeps applying, so older messages stay stable.",
  "health.regex.comparedWithYourAcceptableDepthAndOptionalHistoryToken": "Compared with your acceptable depth and optional history-token limit.",
  "health.regex.changesPresetBlockActivation": "Changes preset block activation",
  "health.regex.regexMatchesEnableOrDisablePresetBlocksAsConversation": "Regex matches enable or disable preset blocks as conversation input changes.",
  "health.regex.chatWideActivation": "Chat-wide activation",
  "health.regex.latestMessageActivation": "Latest-message activation",
  "health.regex.movesOrRepeatsMatchedText": "Moves or repeats matched text",
  "health.regex.theseOperationsRearrangeTextOrReuseAPriorMessage": "These operations rearrange text or reuse a prior message's match. Their effect on the prefix depends on the matched content and history.",
  "health.scenarios.iFoundANearTheWhatHappensNextCache": "I found a {p0} near the {p1}. What happens next? [Cache simulation]",
  "health.scenarios.theSceneContinuesThisIsASyntheticReplyFor": "The scene continues. This is a synthetic reply for the cache simulation.",
  "health.scenarios.reference": "Reference",
  "health.scenarios.thePromptThatProducedYourLatestReplyFutureTurns": "The prompt that produced your latest reply. Future Turns compare against this.",
  "health.scenarios.regenerate": "Regenerate",
  "health.scenarios.regeneratesYourLatestReplyThePromptShouldMatchExactly": "Regenerates your latest reply. The prompt should match exactly.",
  "health.scenarios.newTurn": "New turn",
  "health.scenarios.sendsANewMessageRightAfterYourLatestReply": "Sends a new message right after your latest reply. Most/all of your prompt should be the same, with only the latest few turns changing.",
  "health.service.finishOrStopTheLiveGenerationBeforeRunningA": "Finish or stop the live generation before running a cache check.",
  "health.service.openLumiCacheInAConnectedBrowserToSimulateCaching": "Open LumiCache in a connected browser to simulate caching.",
  "health.service.aCacheSimulationIsAlreadyBeingPreparedOrRunning": "A cache simulation is already being prepared or running. Cancel it before starting another.",
  "health.service.tooManySimulationsAreActiveTryAgainAfterOne": "Too many simulations are active. Try again after one finishes.",
  "health.service.sendAMessageInThisChatBeforeRunningA": "Send a message in this chat before running a simulation.",
  "health.service.lumiCacheSimulation": "LumiCache simulation {p0}",
  "health.service.theCopySIdentityChangedItWasPreserved": "The copy's identity changed; it was preserved.",
  "health.service.theCopyContainsAudioAttachmentsSoItWasKept": "The copy contains audio attachments, so it was kept to protect the original audio files.",
  "health.service.theTemporaryBranchCouldNotBeDeleted": "The temporary branch could not be deleted.",
  "health.service.thisSimulationIsNoLongerAvailableInThisBrowser": "This simulation is no longer available in this browser.",
  "health.service.thisSimulationTicketExpiredOrBelongsToAnotherBrowser": "This simulation ticket expired or belongs to another browser.",
  "health.service.theSimulationCopyDoesNotMatchThisTicketNo": "The simulation copy does not match this ticket. No messages were changed.",
  "health.service.noPreset": "No preset",
  "health.service.audioAttachmentsWereExcludedFromTheDisposableCopyBecause": "{p0} audio attachments were excluded from the disposable copy because the host treats their files as message-owned. Audio-related cache behavior is not tested; original audio is preserved.",
  "health.service.theChatGainedAudioAttachmentsDuringSetupRunThe": "The chat gained audio attachments during setup. Run the simulation again.",
  "health.service.theSourceConversationChangedBeforeTheSimulationStartedRetry": "The source conversation changed before the simulation started. Retry with the latest history.",
  "health.service.theCurrentContextAnchorIsPreservedForFutureScenarios": "The current context anchor is preserved for future scenarios. Historical samples before that anchor are reconstructed without it.",
  "health.service.theDisposableBranchDoesNotResolveToTheSource": "The disposable branch does not resolve to the source chat's preset and block selections. The simulation was stopped.",
  "health.service.theHostDidNotReturnPreparedRequestMessagesUpdate": "The host did not return prepared request messages. Update Lumiverse to run this simulation.",
  "health.service.theSimulationReportExceedsThe256MillionCharacterLimit": "The simulation report exceeds the 256-million-character limit. Completed previews remain available.",
  "health.service.simulationCancelledCompletedPreviewsAreShownBelow": "Simulation cancelled. Completed previews are shown below.",
  "health.service.referencePromptForTheForwardSimulationNoModelRequest": "Reference prompt for the forward simulation. No model request was sent.",
  "health.service.audioAttachmentCachingWasNotSimulated": "Audio attachment caching was not simulated",
  "health.service.attachments": "Attachments",
  "health.service.audioAttachmentsWereExcludedFromTheDisposableCopyTo": "{p0} audio attachments were excluded from the disposable copy to preserve their original files.",
  "health.service.useTheOriginalRequestSDiffAndSavedProvider": "Use the original request's diff and saved provider usage to inspect audio-related changes.",
  "health.service.theAssembledPrefixChanged": "{p0}: the assembled prefix changed",
  "health.service.assembledPrompt": "Assembled prompt",
  "health.service.openThisStepSDiffToSeeWhatChanged": "Open this step's diff to see what changed. Provider cache loss has not been measured.",
  "health.service.pastTurnThroughMessage": "Past turn through message {p0}",
  "health.service.historyThroughMessage": "History through message {p0}",
  "health.service.whatActuallyHappenedNextInYourChatAddedOn": "What actually happened next in your chat, added on top of the turn before it.",
  "health.service.referencePromptForTheHistoricalReconstructionBuiltUsingToday": "Reference prompt for the historical reconstruction, built using today's settings.",
  "health.service.theOldestOfYourRecentTurnsPastTurnsBuild": "The oldest of your recent turns. Past Turns build forward from here.",
  "health.service.reconstructedPrefixChanged": "{p0}: reconstructed prefix changed",
  "health.service.historicalReconstruction": "Historical reconstruction",
  "health.service.compareTheReconstructedPromptsSavedHistoricalUsageIsShown": "Compare the reconstructed prompts. Saved historical usage is shown separately where available.",
  "health.service.reconstructedPastTurnsWithTodaySConfigurationHistoricalSettings": "Reconstructed {p0} past turns with today's configuration. Historical settings, variable state, lore timing and memory indexes are not restored.",
  "health.service.noEarlierCompletedUserAssistantTurnsWereAvailableFor": "No earlier completed user/assistant turns were available for historical reconstruction.",
  "health.service.theOriginalConversationChangedWhileTheSimulationRanThis": "The original conversation changed while the simulation ran; this report describes the branch created at the start.",
  "health.service.theChatConfigurationChangedDuringSimulationThePreviewsAre": "The chat configuration changed during simulation. The previews are retained, but rerun the check for a consistent result.",
  "health.service.temporaryRegex": "Temporary regex {p0}: {p1}",
  "health.sources.theHostReturnedAnInvalidAuditPage": "The host returned an invalid audit page.",
  "health.sources.theSourceListChangedDuringTheAuditRunThe": "The source list changed during the audit. Run the check again.",
  "health.sources.thisAuditExceeds50000SourceEntriesNarrowThe": "This audit exceeds 50,000 source entries. Narrow the attached lorebooks before retrying.",
  "health.sources.thisChatIsNoLongerAvailable": "This chat is no longer available.",
  "health.sources.selectAConnectionBeforeCheckingCacheHealth": "Select a connection before checking cache health.",
  "health.sources.theActivePresetIsNoLongerAvailable": "The active preset is no longer available.",
  "health.sources.character": "Character",
  "health.sources.groupChatSourcesCanChangeWithTheSpeaker": "Group chat sources can change with the speaker",
  "health.sources.chat": "Chat",
  "health.sources.theAuditIncludesPotentialGroupMemberLorebooksTheNext": "The audit includes potential group-member lorebooks. The next speaker, muted members and card mode can change the actual set.",
  "health.sources.checkTheCacheDiffWhenTheFocusedCharacterChanges": "Check the Cache Diff when the focused character changes.",
  "health.sources.groupMemberPotential": "Group member (potential)",
  "health.sources.persona": "Persona",
  "health.sources.global": "Global",
  "health.sources.theActivePresetAndCharacterSourcesExceedTheAudit": "The active preset and character sources exceed the audit size limit.",
  "health.sources.anAttachedLorebookIsUnavailable": "An attached lorebook is unavailable",
  "health.sources.checkThisChatSLorebookAttachments": "Check this chat's lorebook attachments.",
  "health.sources.embeddedLoreMayNeedRuntimeInspection": "Embedded lore may need runtime inspection",
  "health.sources.thisCharacterBackedBookExposesNoNativeEntriesIts": "This character-backed book exposes no native entries. Its embedded source was not statically audited.",
  "health.sources.inspectTheSimulationAndLivePromptDiffs": "Inspect the simulation and live prompt diffs.",
  "health.sources.theEnabledAuditSourcesExceed32MillionCharactersNarrow": "The enabled audit sources exceed 32 million characters. Narrow the attached lorebooks before running this check.",
  "health.timeline.user": "User",
  "health.timeline.assistant": "Assistant",
  "health.timeline.system": "System",
  "health.timeline.summary": "Summary",
  "health.timeline.worldInfo": "World info",
  "health.timeline.injectedText": "Injected text",
  "health.timeline.promptText": "Prompt text",
  "health.timeline.moreSources": "{p0} more sources",
  "health.timeline.emptyMessage": "Empty message",
  "host-context.lumiCacheCouldNotInspectTheSelectedConnection": "LumiCache could not inspect the selected connection.",
  "host-context.lumiCacheCouldNotReadTheSelectedConnectionEndpoint": "LumiCache could not read the selected connection endpoint.",
  "host-context.lumiCacheCouldNotMatchThisPromptToItsLive": "LumiCache could not match this prompt to its live generation. Stop and retry the request.",
  "host-context.theGenerationEndedWhileLumiCacheWasPreparingItsCheck": "The generation ended while LumiCache was preparing its check.",
  "prompt-store.invalidPromptPage": "Invalid prompt page.",
  "prompt-store.thisPromptViewExpiredOrBelongsToAnotherBrowser": "This prompt view expired or belongs to another browser. Refresh the live check or rerun the simulation.",
  "prompt-store.messageAlignmentReachedItsWorkLimitMessagesAreCompared": "Message alignment reached its work limit; messages are compared by position.",
  "prompt-store.thisMessagePageIsOutsideTheAvailableRange": "This message page is outside the available range.",
  "prompt-store.thisPromptMessageIsUnavailable": "This prompt message is unavailable.",
  "prompt-store.thisDiffViewExpiredCloseAndReopenTheMessage": "This diff view expired. Close and reopen the message to load it again.",
  "settings.invalidCacheSettings": "Invalid cache settings.",
  "settings.choosePauseWarnOrOffForLumiCache": "Choose Pause, Warn or Off for LumiCache.",
  "settings.invalidEnterAWholeNumber": "Invalid {p0}: enter a whole number{p1}.",
  "settings.greaterThanZero": " greater than zero",
  "settings.orLeaveTheLimitBlank": " or leave the limit blank",
  "settings.invalid": "Invalid {p0}.",
  "settings.chooseAValidInjectionDestination": "Choose a valid injection destination.",
  "settings.invalidCategoryFilters": "Invalid category filters.",
  "shared.comparesAssembledPromptsBeforeSendingLaterHostProviderChanges": "Compares assembled prompts before sending. Later host/provider changes, tools, cache expiry and provider cache state are not visible here. This is a cache-risk check, not a confirmed cache hit or miss.",
  "ui.bridge.extensionUnloaded": "Extension unloaded.",
  "ui.bridge.lumiCacheDidNotRespondCheckTheConnectionAndExtension": "LumiCache did not respond. Check the connection and extension permissions.",
  "ui.diff.expandContextUnchangedCharacters": "Expand context \xB7 {p0} unchanged characters",
  "ui.diff.sendAReplyToInspectTheCacheDiff": "Send a reply to inspect the cache diff.",
  "ui.diff.connectionModelChanged": "Connection / model changed",
  "ui.diff.before": "Before",
  "ui.diff.after": "After",
  "ui.diff.showWhitespace": "Show whitespace",
  "ui.diff.includeUnchangedMessages": "Include unchanged messages",
  "ui.diff.displayOptions": "Display options",
  "ui.diff.lineBeforeNow": "Line {p0} before, {p1} now",
  "ui.diff.message": "message {p0}{p1}",
  "ui.diff.depth": " \xB7 depth {p0}",
  "ui.diff.nextDepth": " \xB7 next depth {p0}",
  "ui.diff.added": " \xB7 added",
  "ui.diff.removed": " \xB7 removed",
  "ui.diff.messageMetadataChanged": "Message metadata changed",
  "ui.diff.loadingDiff": "Loading diff\u2026",
  "ui.diff.loadingChangedMessages": "Loading changed messages\u2026",
  "ui.diff.promptReferenceUnavailableRefreshTheCacheCheck": "Prompt reference unavailable. Refresh the cache check.",
  "ui.diff.unchangedMessages": "{p0} unchanged messages{p1}",
  "ui.diff.included": " included",
  "ui.diff.hidden": " hidden",
  "ui.diff.loading": "Loading\u2026",
  "ui.diff.now": "Now",
  "ui.diff.messageText": "Message text",
  "ui.findings.classificationCounts": "{p0} {p1}, {p2} {p3}",
  "ui.findings.filterFindingClassifications": "Filter finding classifications",
  "ui.findings.classifiedCount": "{p0} {p1}",
  "ui.findings.risk": "Risk",
  "ui.findings.risks": "Risks",
  "ui.findings.issue": "Issue",
  "ui.findings.issues": "Issues",
  "ui.findings.depthMutable": "{p0} Depth Mutable",
  "ui.findings.variabled": "{p0} Variabled",
  "ui.findings.displayFilterOnlySendingProtectionStaysActive": "{p0} {p1}. Display filter only; sending protection stays active.",
  "ui.findings.show": "Show",
  "ui.findings.hide": "Hide",
  "ui.findings.depthMutable2": "Depth Mutable",
  "ui.findings.variabled2": "Variabled",
  "ui.findings.depthMutableItemsOutsideTolerance": "{p0} depth mutable items, {p1} outside tolerance",
  "ui.findings.variable": "{p0} variable {p1}",
  "ui.findings.showMore": "Show more",
  "ui.findings.outsideConfiguredTolerance": "Outside configured tolerance",
  "ui.findings.withinConfiguredTolerance": "Within configured tolerance",
  "ui.findings.showMore2": "Show {p0} more",
  "ui.findings.itemCount": "{p0} {p1}",
  "ui.health.reference": "Reference",
  "ui.health.regenerate": "Regenerate",
  "ui.health.newTurn": "New turn",
  "ui.health.ago": "{p0} {p1} ago",
  "ui.health.latestTurn": "Latest turn",
  "ui.health.theConnectionOrModelChangedSoTheWholePrompt": "The connection or model changed, so the whole prompt is recached.",
  "ui.health.message": "message {p0}, {p1}",
  "ui.health.changesStartAtThatIsInsideYourAllowedTail": "Changes start at {p0}. That is inside your allowed tail.",
  "ui.health.cacheBreaksAt": "Cache breaks at {p0}.",
  "ui.health.thisIsTheStartingPromptTheTestsCompareAgainst": "This is the starting prompt the tests compare against.",
  "ui.health.onlyNewTextWasAddedAtTheEndEverything": "Only new text was added at the end. Everything before it stays cached.",
  "ui.health.nothingChangedTheWholePromptStaysCached": "Nothing changed. The whole prompt stays cached.",
  "ui.health.depth": "depth {p0}{p1}",
  "ui.health.andTokens": " and {p0} tokens",
  "ui.health.isConsistentButAtRiskOfInvalidationDueTo": "{p0} is consistent but at risk of invalidation due to the remaining {p1} breaking cache outside of your allowed tail of {p2}",
  "ui.health.cacheConsistent": "{p0} cache consistent",
  "ui.health.recached": "{p0} recached",
  "ui.health.new": "{p0} new",
  "ui.health.message2": "Message {p0} \xB7 {p1}",
  "ui.health.changedPart": "Changed part",
  "ui.health.comesFrom": "Comes from",
  "ui.health.healthFound": "Health found",
  "ui.health.changesStartHereInsideYourAllowedTail": "Changes start here, inside your allowed tail. ",
  "ui.health.cacheBreaksHereBecauseThisIsOutsideYourTail": "Cache breaks here. Because this is outside your tail, your entire context is at risk of cache invalidation. ",
  "ui.health.thisMessageSTextChangedFromThePreviousPrompt": "{p0}This message's text changed from the previous prompt.",
  "ui.health.thisMessageWasNotInThePreviousPromptAnd": "{p0}This message was not in the previous prompt, and it landed before older messages.",
  "ui.health.thisMessageWasInThePreviousPromptAndIs": "{p0}This message was in the previous prompt and is now gone.",
  "ui.health.thisMessageDidNotChangeButItSitsAfter": "This message did not change, but it sits after the break, so it is recached.",
  "ui.health.newTextAtTheEndOfThePromptThis": "New text at the end of the prompt. This is normal growth and does not break the cache.",
  "ui.health.thisMessageDidNotChangeAndSitsBeforeAny": "This message did not change and sits before any break, so it stays cached.",
  "ui.health.partOfTheStartingPromptTheTestsCompareAgainst": "Part of the starting prompt the tests compare against.",
  "ui.health.building": "Building: {p0}",
  "ui.health.checkUnavailable": "Check unavailable",
  "ui.health.openAChat": "Open a chat",
  "ui.health.yourCacheCheckWillAppearHere": "Your cache check will appear here.",
  "ui.health.struggling": "Struggling? ",
  "ui.health.integratesWithThisExtensionToHelpMakeThingsCache": " integrates with this extension to help make things cache consistent :) Get her ",
  "ui.health.here": "Here",
  "ui.health.waitingForGeneration": "Waiting for generation",
  "ui.health.checkingHealth": "Checking health\u2026",
  "ui.health.refresh": "Refresh",
  "ui.health.refreshCacheHealth": "Refresh cache health",
  "ui.health.lastChecked": "Last checked {p0}",
  "ui.health.categoriesHidden": "Categories hidden",
  "ui.health.selectACategoryAboveToShowItsFindings": "Select a category above to show its findings.",
  "ui.health.nothingFlagged": "Nothing flagged",
  "ui.health.noConcreteCacheRisksFoundInThisCheck": "No concrete cache risks found in this check.",
  "ui.health.moreFindingsExceedTheReportLimit": "{p0} more findings exceed the report limit.",
  "ui.health.updatesAfterGenerationFinishes": "Updates after generation finishes.",
  "ui.health.runAgain": "Run again",
  "ui.health.simulateCaching": "Simulate caching",
  "ui.health.testPromptsAndHistoricalCacheBehaviour": "Test Prompts and Historical Cache Behaviour",
  "ui.health.preparingSimulation": "Preparing simulation\u2026",
  "ui.health.cancel": "Cancel",
  "ui.health.seeWhereYourCacheBreaks": "See where your cache breaks",
  "ui.health.buildsYourNextFewPromptsAndShowsEveryMessage": "Builds your next few prompts and shows every message from start to end, with the ones that break cache marked.",
  "ui.health.cleanupNeeded": "Cleanup needed: {p0}{p1}",
  "ui.health.copy": `
Copy: {p0}`,
  "ui.health.noTestFinished": "No test finished",
  "ui.health.cacheBrokeInOfTests": "Cache broke in {p0} of {p1} tests",
  "ui.health.cacheHeldInAllTests": "Cache held in all {p0} tests",
  "ui.health.insideYourAllowedTail": "{p0} inside your allowed tail",
  "ui.health.incompleteRun": "Incomplete run",
  "ui.health.chooseATest": "Choose a test",
  "ui.health.futureTurns": "Future Turns",
  "ui.health.pastTurns": "Past Turns",
  "ui.health.rebuiltWithYourCurrentSettingsSoThisIsNot": "Rebuilt with your current settings, so this is not an exact replay.",
  "ui.health.historyMessagesClipped": "{p0} history messages clipped",
  "ui.health.testDetails": "Test details",
  "ui.health.testInput": "Test input",
  "ui.health.savedOriginalPrompt": "Saved original prompt",
  "ui.health.savedCacheReadTokens": "{p0} saved cache-read tokens",
  "ui.health.lumiCacheIsAlreadyRunningADiagnosticInThisBrowser": "LumiCache is already running a diagnostic in this browser. Retry when it finishes.",
  "ui.health.diagnosticRequestedByLumiAgent": "Diagnostic requested by LumiAgent\u2026",
  "ui.health.finishingCleanup": "Finishing cleanup\u2026",
  "ui.keep-warm.stop": "Stop",
  "ui.keep-warm.keepCacheWarm": "Keep Cache Warm",
  "ui.keep-warm.off": "Off",
  "ui.keep-warm.stopKeepingCacheWarm": "Stop keeping cache warm",
  "ui.keep-warm.onButCacheMonitoringIsOffSoThereIs": "On, but cache monitoring is off, so there is no prompt to resend",
  "ui.keep-warm.onStartsAfterYourNextReply": "On. Starts after your next reply",
  "ui.keep-warm.keepingCacheWarm": "Keeping cache warm",
  "ui.keep-warm.keepingAnotherChatSCacheWarm": "Keeping another chat's cache warm",
  "ui.keep-warm.ofUsed": "{p0} \xB7 {p1} \xB7 {p2} of {p3} used",
  "ui.keep-warm.refreshingNow": "refreshing now",
  "ui.keep-warm.nextIn": "next in {p0}",
  "ui.keep-warm.on": "On",
  "ui.keep-warm.onWaitingForAReply": "On, waiting for a reply",
  "ui.keep-warm.resendsTheChatSLastPromptEveryMinuteUp": "Resends the chat's last prompt every {p0} minute{p1}, up to {p2} time{p3} after each reply to keep cache warm. Changable in the settings.",
  "ui.keep-warm.turnOff": "Turn off",
  "ui.keep-warm.keepCacheWarm2": "Keep cache warm",
  "ui.settings.saveSettings": "Save settings",
  "ui.settings.enterValidWholeNumbers": "Enter valid whole numbers",
  "ui.settings.unsavedChanges": "Unsaved changes",
  "ui.settings.cacheBreakBehavior": "Cache-break behavior",
  "ui.settings.pauseAndReview": "Pause and review",
  "ui.settings.warnAndSend": "Warn and send",
  "ui.settings.off": "Off",
  "ui.settings.mutableTail": "Mutable tail",
  "ui.settings.acceptableDepth": "Acceptable depth",
  "ui.settings.historyTokenLimit": "History token limit",
  "ui.settings.notConsidered": "Not considered",
  "ui.settings.depthCountsHistoryMessagesFromTheMostRecentBlank": "Depth counts history messages from the most recent. Blank depth uses the default of {p0}. A blank token limit is ignored, and a set limit co-applies with depth.",
  "ui.settings.consistency": "Consistency",
  "ui.settings.forceCacheConsistency": "Force cache consistency",
  "ui.settings.restorePriorPromptContentBeforeSending": "Restore prior prompt content before sending.",
  "ui.settings.moveOutOfRangeInjections": "Move out-of-range injections",
  "ui.settings.afterTheLastMessage": "After the last message",
  "ui.settings.atTheAllowedBoundary": "At the allowed boundary",
  "ui.settings.periodicRefresh": "Periodic refresh",
  "ui.settings.allowScheduledCacheBreaks": "Allow scheduled cache breaks",
  "ui.settings.applyCurrentPromptChangesAfterASetNumberOf": "Apply current prompt changes after a set number of replies.",
  "ui.settings.successfulRepliesBetweenRefreshes": "Successful replies between refreshes",
  "ui.settings.cacheLifetime": "Cache lifetime",
  "ui.settings.setLongCacheLifetime": "Set long cache lifetime",
  "ui.settings.asksSupportedProvidersToKeepYourCacheLongerAfter": "Asks supported providers to keep your cache longer after your last request. Cache writes can cost more.",
  "ui.settings.supportedAnthropicAndNanoGPTClaudeConnectionsSetThisIn": "Supported: {p0}. Anthropic and NanoGPT Claude connections set this in their own connection settings. Health warns at the top when your provider's cache lifetime may be too short.",
  "ui.settings.keepCacheWarm": "Keep Cache Warm",
  "ui.settings.periodicallyResendsTheChatSLastPromptToPrevent": "Periodically resends the chat's last prompt to prevent cache expiry.",
  "ui.settings.minutesBetweenRefreshes": "Minutes between refreshes",
  "ui.settings.maximumRefreshesAfterEachReply": "Maximum refreshes after each reply",
  "ui.settings.startsAfterASuccessfulReplySetTheInterval30s": "Starts after a successful reply. Set the interval ~30s shorter than your provider's cache lifetime. You can also turn this on or off from the input bar drawer.",
  "ui.simulation.lumiverseDidNotAnswerWithinSecondsYourChatWas": "Lumiverse did not answer {p0} {p1} within {p2} seconds. Your chat was not changed.",
  "ui.simulation.lumiverseReturned": "Lumiverse returned {p0}.",
  "ui.simulation.lumiverseReturnedAnUnexpectedSimulationCopyTheSourceChat": "Lumiverse returned an unexpected simulation copy. The source chat was not modified.",
  "ui.simulation.theConversationIsTooLargeToCopyForThis": "The conversation is too large to copy for this simulation (64 million characters). Cache health checks are still available.",
  "ui.simulation.theTemporaryBranchCouldNotBeRemoved": "The temporary branch {p0} could not be removed.",
  "ui.simulation.theSimulationSTemporaryPresetProfileCouldNotBe": "The simulation's temporary preset profile {p0} could not be removed.",
  "ui.simulation.theTemporaryBranchCouldNotBeRemoved2": "The temporary branch {p0} could not be removed: {p1}",
  "ui.simulation.simulationFailed": "Simulation failed.",
  "ui.timeline.systemPrompt": "System prompt",
  "ui.timeline.character": "Character",
  "ui.timeline.persona": "Persona",
  "ui.timeline.worldInfo": "World info",
  "ui.timeline.story": "Story",
  "ui.timeline.injection": "Injection",
  "ui.timeline.memory": "Memory",
  "ui.timeline.extension": "Extension",
  "ui.timeline.other": "Other",
  "ui.timeline.new": "New",
  "ui.timeline.recached": "Recached",
  "ui.timeline.changed": "Changed",
  "ui.timeline.added": "Added",
  "ui.timeline.removed": "Removed",
  "ui.timeline.tok": "~{p0} tok",
  "ui.timeline.turn": "Turn {p0} \xB7 {p1}",
  "ui.timeline.changeStartsHereInsideYourAllowedTail": "Change starts here, inside your allowed tail.",
  "ui.timeline.cacheBreaksHereBecauseThisIsOutsideYourTail": "Cache breaks here. Because this is outside your tail, your entire context is at risk of cache invalidation.",
  "ui.timeline.depthInThePreviousPrompt": "Depth {p0} in the previous prompt",
  "ui.timeline.nextD": "next d{p0}",
  "ui.timeline.depthOnceSent": "Depth {p0} once sent",
  "ui.timeline.promptTimelineFirstMessageToLast": "Prompt timeline, first message to last",
  "ui.timeline.message": "Message {p0}",
  "ui.timeline.openDetails": "Open details",
  "ui.timeline.promptOverview": "Prompt overview",
  "ui.timeline.messages": "{p0} \xB7 {p1} messages",
  "ui.timeline.changeCount": "{p0} {p1}",
  "ui.timeline.of": "{p0} of {p1}",
  "ui.timeline.previousChange": "Previous change",
  "ui.timeline.nextChange": "Next change",
  "labels.category.Worldinfo": "World info",
  "labels.category.Preset": "Preset",
  "labels.category.Compose": "Compose",
  "labels.category.Regex": "Regex",
  "labels.category.History": "History",
  "labels.category.Character": "Character",
  "labels.category.Persona": "Persona",
  "labels.category.Context": "Context",
  "labels.category.Connection": "Connection",
  "labels.category.Simulation": "Simulation",
  "labels.category.DepthMutable": "Depth Mutable",
  "labels.category.Variabled": "Variabled",
  "labels.role.system": "System",
  "labels.role.user": "User",
  "labels.role.assistant": "Assistant",
  "labels.role.tool": "Tool",
  "labels.role.function": "Function",
  "labels.role.developer": "Developer",
  "labels.field.description": "description",
  "labels.field.personality": "personality",
  "labels.field.scenario": "scenario",
  "labels.field.system_prompt": "system_prompt",
  "labels.field.post_history_instructions": "post_history_instructions",
  "labels.field.persona": "persona",
  "labels.field.acceptableDepth": "acceptableDepth",
  "labels.field.acceptableTokens": "acceptableTokens",
  "labels.field.refreshEvery": "refreshEvery",
  "labels.field.autoRefreshMinutes": "autoRefreshMinutes",
  "labels.field.autoRefreshLimit": "autoRefreshLimit",
  "labels.field.forceConsistency": "forceConsistency",
  "labels.field.refreshEnabled": "refreshEnabled",
  "labels.field.autoRefreshEnabled": "autoRefreshEnabled",
  "labels.field.cacheTtl": "cacheTtl",
  "ui.timeline.depthShort": "d{p0}",
  "health.regex.anyDepth": "any",
  "health.scenarios.sample.lantern": "lantern",
  "health.scenarios.sample.harbour": "harbour",
  "health.scenarios.sample.garden": "garden",
  "health.scenarios.sample.compass": "compass",
  "health.scenarios.sample.rain": "rain",
  "health.scenarios.sample.window": "window",
  "health.scenarios.sample.bridge": "bridge",
  "health.scenarios.sample.letter": "letter",
  "frontend.monitoringOffBadge": "off",
  "labels.rawRole.system": "system",
  "labels.rawRole.user": "user",
  "labels.rawRole.assistant": "assistant",
  "labels.rawRole.tool": "tool",
  "labels.rawRole.function": "function",
  "labels.rawRole.developer": "developer",
  "guard.plannedCacheRefresh": "Planned cache refresh."
};

// src/locales/ko.json
var ko_default = {
  "agent-bridge.aValidIdentifierIsRequired": "\uC62C\uBC14\uB978 \uC2DD\uBCC4\uC790\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
  "agent-bridge.invalidPageOrMessageIndex": "\uD398\uC774\uC9C0 \uB610\uB294 \uBA54\uC2DC\uC9C0 \uBC88\uD638\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.thisChatIsUnavailableToTheRequestingUser": "\uC694\uCCAD\uD55C \uC0AC\uC6A9\uC790\uAC00 \uC774 \uCC44\uD305\uC5D0 \uC811\uADFC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.thisDiagnosticJobExpiredOrBelongsToAnotherUser": "\uC774 \uC9C4\uB2E8 \uC791\uC5C5\uC774 \uB9CC\uB8CC\uB418\uC5C8\uAC70\uB098 \uB2E4\uB978 \uC0AC\uC6A9\uC790 \uB610\uB294 \uBE0C\uB77C\uC6B0\uC800\uC758 \uC791\uC5C5\uC785\uB2C8\uB2E4.",
  "agent-bridge.diagnosticFinished": "\uC9C4\uB2E8\uC774 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.diagnosticCancelled": "\uC9C4\uB2E8\uC774 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.chooseAuditOrSimulation": "\uC810\uAC80 \uB610\uB294 \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
  "agent-bridge.thisDiagnosticCallIDWasAlreadyUsedForA": "\uC774 \uC9C4\uB2E8 \uD638\uCD9C ID\uB294 \uC774\uBBF8 \uB2E4\uB978 \uC694\uCCAD\uC5D0 \uC0AC\uC6A9\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.aDiagnosticIsAlreadyActivePollOrCancelThat": "\uC9C4\uB2E8\uC774 \uC774\uBBF8 \uC9C4\uD589 \uC911\uC785\uB2C8\uB2E4. \uBA3C\uC800 \uD574\uB2F9 \uC791\uC5C5\uC758 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uAC70\uB098 \uCDE8\uC18C\uD558\uC138\uC694.",
  "agent-bridge.tooManyCacheDiagnosticsAreActiveTryAgainLater": "\uC2E4\uD589 \uC911\uC778 \uCE90\uC2DC \uC9C4\uB2E8\uC774 \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "agent-bridge.openLumiverseWithLumiCacheEnabledAndKeepTheBrowser": "\uC9C4\uB2E8\uD558\uB824\uBA74 Lumiverse\uC5D0\uC11C LumiCache\uB97C \uCF1C\uACE0 \uBE0C\uB77C\uC6B0\uC800 \uC5F0\uACB0\uC744 \uC720\uC9C0\uD558\uC138\uC694.",
  "agent-bridge.waitingForTheConnectedBrowser": "\uC5F0\uACB0\uB41C \uBE0C\uB77C\uC6B0\uC800\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4.",
  "agent-bridge.theBrowserDidNotAcknowledgeTheDiagnosticReconnectLumiverse": "\uBE0C\uB77C\uC6B0\uC800\uAC00 \uC9C4\uB2E8 \uC694\uCCAD\uC5D0 \uC751\uB2F5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. Lumiverse\uC5D0 \uB2E4\uC2DC \uC5F0\uACB0\uD55C \uB4A4 \uC7AC\uC2DC\uB3C4\uD558\uC138\uC694.",
  "agent-bridge.thisDiagnosticWasAlreadyClaimedOrCancelled": "\uC774 \uC9C4\uB2E8\uC740 \uC774\uBBF8 \uB2E4\uB978 \uC138\uC158\uC5D0\uC11C \uC2DC\uC791\uD588\uAC70\uB098 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.preparingTheDiagnostic": "\uC9C4\uB2E8\uC744 \uC900\uBE44\uD558\uB294 \uC911\uC785\uB2C8\uB2E4.",
  "agent-bridge.theDiagnosticTimedOutNativePreviewCleanupMayStill": "\uC9C4\uB2E8 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uAE30\uBCF8 \uBBF8\uB9AC\uBCF4\uAE30\uC758 \uC815\uB9AC\uAC00 \uC544\uC9C1 \uC9C4\uD589 \uC911\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.checkForARemainingLumiCacheSimulationCopyIfSetup": "{p0} \uC900\uBE44 \uC911\uC5D0 \uC911\uB2E8\uB418\uC5C8\uB2E4\uBA74 LumiCache \uC2DC\uBBAC\uB808\uC774\uC158 \uBCF5\uC0AC\uBCF8\uC774 \uB0A8\uC544 \uC788\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694.",
  "agent-bridge.thisDiagnosticNoLongerMatchesItsApprovedRequest": "\uC774 \uC9C4\uB2E8\uC774 \uC2B9\uC778\uB41C \uC694\uCCAD\uACFC \uB354 \uC774\uC0C1 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.diagnosticCancelledBeforeSimulationSetup": "\uC2DC\uBBAC\uB808\uC774\uC158 \uC900\uBE44 \uC804\uC5D0 \uC9C4\uB2E8\uC774 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.diagnosticCancelledBeforeSubmission": "\uC81C\uCD9C \uC804\uC5D0 \uC9C4\uB2E8\uC774 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.buildingPreview": "\uBBF8\uB9AC\uBCF4\uAE30 {p0} \uC0DD\uC131 \uC911: {p1}",
  "agent-bridge.cancellingAfterTheCurrentNativePreviewAndCleanup": "\uD604\uC7AC \uAE30\uBCF8 \uBBF8\uB9AC\uBCF4\uAE30\uC640 \uC815\uB9AC\uAC00 \uB05D\uB098\uBA74 \uCDE8\uC18C\uD569\uB2C8\uB2E4.",
  "agent-bridge.removingTheTemporaryPresetProfile": "\uC784\uC2DC \uD504\uB9AC\uC14B \uD504\uB85C\uD544\uC744 \uC0AD\uC81C\uD558\uB294 \uC911\uC785\uB2C8\uB2E4.",
  "agent-bridge.theBrowserDidNotConfirmProfileCleanupCheckThe": "\uBE0C\uB77C\uC6B0\uC800\uAC00 \uD504\uB85C\uD544 \uC815\uB9AC\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC784\uC2DC \uD504\uB9AC\uC14B \uD504\uB85C\uD544\uACFC \uBCF4\uACE0\uB41C \uC2DC\uBBAC\uB808\uC774\uC158 \uBCF5\uC0AC\uBCF8\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "agent-bridge.simulationIncomplete": "\uC2DC\uBBAC\uB808\uC774\uC158\uC774 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.theBrowserStoppedBeforeCompletingThisDiagnostic": "\uC9C4\uB2E8\uC744 \uB9C8\uCE58\uAE30 \uC804\uC5D0 \uBE0C\uB77C\uC6B0\uC800\uAC00 \uC911\uB2E8\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.onlyLumiAgentMayUseThisBridge": "\uC774 \uC5F0\uACB0\uC740 LumiAgent\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.malformedCacheBridgeRequest": "\uCE90\uC2DC \uC5F0\uB3D9 \uC694\uCCAD\uC758 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.lumiCache": "LumiCache (\uD55C\uAD6D\uC5B4)",
  "agent-bridge.cacheDiagnostics": "\uCE90\uC2DC \uC9C4\uB2E8",
  "agent-bridge.readOnlyCacheReportsAndLivePrefixChecksBy": "\uCC44\uD305 ID\uB85C \uC77D\uAE30 \uC804\uC6A9 \uCE90\uC2DC \uBCF4\uACE0\uC11C\uC640 \uC2E4\uC2DC\uAC04 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4) \uC810\uAC80 \uACB0\uACFC\uB97C \uC870\uD68C\uD569\uB2C8\uB2E4. inspect_cache\uB85C \uD504\uB86C\uD504\uD2B8 \uCC28\uC774\uB97C \uD398\uC774\uC9C0\uBCC4\uB85C \uD655\uC778\uD558\uACE0, run_cache_diagnostic\uC73C\uB85C \uC810\uAC80/\uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC2DC\uC791\uD558\uAC70\uB098 \uCDE8\uC18C\uD558\uC138\uC694. \uC9C4\uB2E8 \uACB0\uACFC\uB294 \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC801\uC911\uC744 \uC785\uC99D\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC804\uC1A1 \uACB0\uC815\uC740 LumiCache\uC5D0\uC11C \uD569\uB2C8\uB2E4.",
  "agent-bridge.lumiCacheGuide": "LumiCache \uC0AC\uC6A9 \uC548\uB0B4",
  "agent-bridge.readOnlyCompactLLMDocsListExternalForTopics": "\uC77D\uAE30 \uC804\uC6A9 LLM\uC6A9 \uAC04\uB2E8 \uC548\uB0B4\uC785\uB2C8\uB2E4. list_external\uB85C \uC8FC\uC81C\uB97C \uB098\uC5F4\uD558\uACE0 read_external\uC5D0 \uC8FC\uC81C ID\uB97C \uC804\uB2EC\uD574 \uC77D\uC73C\uC138\uC694. \uBAA8\uB2C8\uD130\uB9C1, \uC124\uC815, \uC0C1\uD0DC \uC810\uAC80, \uC2DC\uBBAC\uB808\uC774\uC158, \uB3C4\uAD6C\uC640 \uC5F0\uB3D9\uC744 \uB2E4\uB8F9\uB2C8\uB2E4.",
  "agent-bridge.lumiCacheInspectCacheReadsEvidenceRunCacheDiagnosticStarts": 'LumiCache: inspect_cache\uB294 \uADFC\uAC70\uB97C \uC77D\uACE0, run_cache_diagnostic\uC740 \uC9C4\uB2E8\uC744 \uC2DC\uC791/\uCDE8\uC18C\uD569\uB2C8\uB2E4(\uC5F0\uACB0\uB41C \uBE0C\uB77C\uC6B0\uC800 \uD544\uC694). \uC548\uB0B4: list_external(surface_id="lumicache_docs")\uB85C \uBAA9\uB85D\uC744 \uBCF4\uACE0 read_external\uC5D0 \uC8FC\uC81C ID\uB97C \uC804\uB2EC\uD558\uC138\uC694. \uD504\uB86C\uD504\uD2B8\uAC00 \uC548\uC815\uC801\uC774\uC5B4\uB3C4 \uCE90\uC2DC \uC801\uC911\uC744 \uC785\uC99D\uD558\uC9C0\uB294 \uBABB\uD569\uB2C8\uB2E4. \uC77C\uC2DC \uC815\uC9C0\uB41C \uC804\uC1A1\uC740 \uC0AC\uC6A9\uC790\uB9CC \uC2B9\uC778\uD569\uB2C8\uB2E4.',
  "agent-bridge.cacheEvidenceIsReadOnlyUseRunCacheDiagnostic": "\uCE90\uC2DC \uADFC\uAC70\uB294 \uC77D\uAE30 \uC804\uC6A9\uC785\uB2C8\uB2E4. \uC0C8 \uC9C4\uB2E8\uC740 run_cache_diagnostic\uC73C\uB85C \uC694\uCCAD\uD558\uC138\uC694.",
  "agent-bridge.unknownLumiCacheSurface": "\uC54C \uC218 \uC5C6\uB294 LumiCache \uC601\uC5ED\uC785\uB2C8\uB2E4.",
  "agent-bridge.readALumiCacheGuideTopicWithFieldOmittedOr": "LumiCache \uC548\uB0B4\uB97C \uC77D\uC73C\uB824\uBA74 field\uB97C \uC0DD\uB7B5\uD558\uAC70\uB098 text\uB85C \uC9C0\uC815\uD558\uC138\uC694.",
  "agent-bridge.unknownLumiCacheGuideTopicUseListExternalOnLumicache": "\uC54C \uC218 \uC5C6\uB294 LumiCache \uC548\uB0B4 \uC8FC\uC81C\uC785\uB2C8\uB2E4. lumicache_docs\uC5D0\uC11C list_external\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.",
  "agent-bridge.readReportOrLiveUseInspectCacheForPaged": "report \uB610\uB294 live\uB97C \uC77D\uC73C\uC138\uC694. \uD398\uC774\uC9C0\uBCC4 \uCC28\uC774\uC640 \uBC1C\uACAC \uD56D\uBAA9\uC740 inspect_cache\uB85C \uD655\uC778\uD558\uC138\uC694.",
  "agent-bridge.unknownLumiCacheBridgeOperation": "\uC54C \uC218 \uC5C6\uB294 LumiCache \uC5F0\uB3D9 \uC791\uC5C5\uC785\uB2C8\uB2E4.",
  "agent-bridge.thatDiagnosticReportIsNotAvailable": "\uD574\uB2F9 \uC9C4\uB2E8 \uBCF4\uACE0\uC11C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "agent-bridge.unknownCacheActionTheBridgeCannotApproveSendsChange": "\uC54C \uC218 \uC5C6\uB294 \uCE90\uC2DC \uC791\uC5C5\uC785\uB2C8\uB2E4. \uC774 \uC5F0\uACB0\uB85C\uB294 \uC804\uC1A1 \uC2B9\uC778, \uBAA8\uB2C8\uD130\uB9C1 \uBCC0\uACBD, \uBE44\uAD50 \uAE30\uC900 \uCD08\uAE30\uD654\uB97C \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "agent-docs.monitoringReviewAndCacheDiffs": "\uBAA8\uB2C8\uD130\uB9C1, \uAC80\uD1A0\uC640 \uCE90\uC2DC \uCC28\uC774",
  "agent-docs.lumiCacheChecksAssembledOutgoingPromptPrefixesForCacheRisk": `LumiCache\uB294 \uC870\uD569\uB41C \uC804\uC1A1 \uD504\uB86C\uD504\uD2B8\uC758 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC744 \uAC80\uC0AC\uD574 \uCE90\uC2DC \uC704\uD5D8\uC744 \uD655\uC778\uD569\uB2C8\uB2E4. \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC0C1\uD0DC\uB97C \uC81C\uC5B4\uD558\uAC70\uB098 \uAD00\uCC30\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4. \uC774\uD6C4 \uD638\uC2A4\uD2B8/\uC81C\uACF5\uC790\uC758 \uBCC0\uD658, \uB3C4\uAD6C, \uB9CC\uB8CC \uBC0F \uB77C\uC6B0\uD305\uB3C4 \uCE90\uC2DC\uC5D0 \uC601\uD5A5\uC744 \uC904 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
\uD654\uBA74: \uC11C\uB78D > LumiCache (\uD55C\uAD6D\uC5B4) > \uC0C1\uD0DC \uC810\uAC80 | \uC2DC\uBBAC\uB808\uC774\uC158 | \uCE90\uC2DC \uCC28\uC774. \uD1B1\uB2C8\uBC14\uD034\uB85C \uC124\uC815\uC744 \uC5FD\uB2C8\uB2E4. \uAE30\uBCF8 \uC804\uC1A1, \uACC4\uC18D \uC4F0\uAE30, \uC7AC\uC0DD\uC131\uACFC \uC2A4\uC640\uC774\uD504\uB97C \uBAA8\uB2C8\uD130\uB9C1\uD558\uBA70 \uC2DC\uD5D8 \uC2E4\uD589\uC740 \uC81C\uC678\uD569\uB2C8\uB2E4. \uCCAB \uC131\uACF5 \uC751\uB2F5\uC774 \uBE44\uAD50 \uAE30\uC900\uC744 \uB9CC\uB4ED\uB2C8\uB2E4. \uC131\uACF5\uD55C \uC0DD\uC131\uB9CC \uAE30\uC900\uC744 \uAC31\uC2E0\uD558\uBA70 \uC911\uC9C0/\uC2E4\uD328/\uCDE8\uC18C\uB41C \uC694\uCCAD\uC740 \uAC31\uC2E0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uAE30\uC900\uC740 \uC0AC\uC6A9\uC790/\uCC44\uD305/\uC804\uC1A1 \uC8FC\uCCB4\uBCC4\uB85C \uAD00\uB9AC\uB429\uB2C8\uB2E4.
\uCE90\uC2DC \uCC28\uC774\uB294 \uCCAB \uC694\uCCAD/\uB3D9\uC77C/\uB05D\uC5D0 \uCD94\uAC00/\uCE90\uC2DC \uAE68\uC9D0, \uCD5C\uCD08 \uBCC0\uACBD \uBA54\uC2DC\uC9C0, \uC77C\uCE58\uD558\uB294 \uC55E\uBD80\uBD84, \uC5F0\uACB0 \uBCC0\uACBD \uBC0F \uD604\uC7AC \uC0C1\uD0DC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. \uBA54\uC2DC\uC9C0\uB97C \uD3BC\uCCD0 \uBCF8\uBB38/\uBA54\uD0C0\uB370\uC774\uD130 \uCC28\uC774\uB97C \uD655\uC778\uD558\uACE0, \uB2E4\uC74C \uBCC0\uACBD\uC73C\uB85C \uC774\uB3D9\uD558\uAC70\uB098 \uBCC0\uACBD \uC5C6\uB294 \uC8FC\uBCC0 \uB0B4\uC6A9, \uACF5\uBC31 \uBC0F \uBCC0\uACBD \uC5C6\uB294 \uBA54\uC2DC\uC9C0\uB97C \uD45C\uC2DC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
\u2018\uC77C\uC2DC \uC815\uC9C0 \uD6C4 \uAC80\uD1A0\u2019\uB294 \uD5C8\uC6A9 \uBC94\uC704 \uBC16\uC758 \uCE90\uC2DC \uAE68\uC9D0\uC744 \uCC28\uB2E8\uD569\uB2C8\uB2E4. \uC804\uC1A1\uD55C \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uD45C\uC2DC\uB41C \uAE30\uD55C \uC804\uC5D0 \u2018\uADF8\uB798\uB3C4 \uC804\uC1A1\u2019 \uB610\uB294 \u2018\uC804\uC1A1 \uCDE8\uC18C\u2019\uB97C \uC120\uD0DD\uD558\uC138\uC694. \uCC3D\uC744 \uB2EB\uB294 \uAC83\uC740 \uCDE8\uC18C\uAC00 \uC544\uB2D9\uB2C8\uB2E4. \uC5F0\uACB0\uC774 \uB04A\uACA8\uB3C4 \uCC28\uB2E8\uC740 \uC720\uC9C0\uB418\uBA70, \uB9CC\uB8CC \uC804\uC5D0 \uC7AC\uC5F0\uACB0\uD558\uAC70\uB098 \uCC44\uD305\uC744 \uC5F4\uC5B4 \uAC80\uD1A0\uB97C \uBCF5\uAD6C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \u2018\uACBD\uACE0 \uD6C4 \uC804\uC1A1\u2019\uC740 \uCC28\uB2E8\uD558\uC9C0 \uC54A\uACE0 \uAE68\uC9D0 \uAE4A\uC774\uC640 \uB2E4\uC2DC \uCE90\uC2DC\uD560 \uD1A0\uD070 \uC218\uB97C \uC54C\uB9BD\uB2C8\uB2E4. \uC5F0\uB3D9 \uD655\uC7A5\uC758 \uACC4\uD68D\uB41C \uCE90\uC2DC \uAE68\uC9D0\uC740 \uACBD\uACE0/\uC77C\uC2DC \uC815\uC9C0 \uBAA8\uB4DC\uC5D0\uC11C \uC774\uB97C \uCC98\uC74C \uD655\uC778\uD55C \uC804\uC1A1\uC5D0 \uC131\uACF5 \uC54C\uB9BC\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4. \u2018\uB044\uAE30\u2019\uB294 \uBAA8\uB2C8\uD130\uB9C1\uACFC \uC77C\uAD00\uC131 \uC720\uC9C0\uB97C \uC704\uD55C \uC7AC\uC791\uC131\uC744 \uAC74\uB108\uB701\uB2C8\uB2E4. \uC81C\uACF5\uC790\uAC00 \uCE90\uC2DC \uC0AC\uC6A9\uB7C9\uC744 \uBCF4\uACE0\uD560 \uB54C, \uC774\uC804 \uC751\uB2F5\uC5D0\uC11C \uB0A8\uAE34 \uCE90\uC2DC \uD1A0\uD070\uBCF4\uB2E4 \uC77D\uC740 \uC591\uC774 \uB69C\uB837\uD558\uAC8C \uC801\uC73C\uBA74 \uC751\uB2F5 \uD6C4 \uCE90\uC2DC \uBBF8\uC2A4 \uC54C\uB9BC\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uC6D0\uC778 \uD6C4\uBCF4\uB294 \uD504\uB86C\uD504\uD2B8 \uBCC0\uACBD, \uBAA8\uB378 \uBCC0\uACBD \uB610\uB294 \uD504\uB86C\uD504\uD2B8\uAC00 \uADF8\uB300\uB85C\uC77C \uB54C\uC758 \uB9CC\uB8CC\uC785\uB2C8\uB2E4. \uC7AC\uC2DC\uC791 \uD6C4 \uCCAB \uC751\uB2F5\uC740 \uBE44\uAD50\uD560 \uC0AC\uC6A9\uB7C9\uC774 \uC5C6\uC73C\uBA70, Google \uC9C1\uC811 \uC5F0\uACB0\uC740 \uCE90\uC2DC \uC218\uCE58\uB97C \uC804\uB2EC\uD558\uB294 Lumiverse \uBE4C\uB4DC\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.
\uD1B1\uB2C8\uBC14\uD034\uC758 \u2018\uBE44\uAD50 \uAE30\uC900 \uCD08\uAE30\uD654\u2019\uB294 \uCC44\uD305\uC758 \uAE30\uBCF8 \uC804\uC1A1\uACFC CAT \uBE44\uAD50 \uAE30\uC900\uC744 \uC9C0\uC6C1\uB2C8\uB2E4. \uB2E4\uC74C \uC131\uACF5\uD55C \uC694\uCCAD\uBD80\uD130 \uC0C8\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC9C4\uD589 \uC911\uC778 \uC0DD\uC131\uC740 \uBA3C\uC800 \uC644\uB8CC\uD558\uAC70\uB098 \uC911\uC9C0\uD558\uC138\uC694. LumiAgent\uB294 \uC77C\uC2DC \uC815\uC9C0\uB41C \uC804\uC1A1\uC744 \uACB0\uC815\uD558\uAC70\uB098 \uBE44\uAD50 \uAE30\uC900\uC744 \uCD08\uAE30\uD654\uD558\uAC70\uB098 \uC124\uC815\uC744 \uBC14\uAFC0 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.`,
  "agent-docs.settingsMutableTailAndForcedConsistency": "\uC124\uC815, \uBCC0\uACBD \uD5C8\uC6A9 \uB05D\uBD80\uBD84\uACFC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0",
  "agent-docs.settingsArePerUserEditTheGearPanelThen": `\uC124\uC815\uC740 \uC0AC\uC6A9\uC790\uBCC4\uC785\uB2C8\uB2E4. \uD1B1\uB2C8\uBC14\uD034 \uD328\uB110\uC5D0\uC11C \uD3B8\uC9D1\uD55C \uB4A4 \u2018\uC124\uC815 \uC800\uC7A5\u2019\uC744 \uB204\uB974\uC138\uC694. \uAE30\uBCF8\uAC12: mode=warn, acceptableDepth=\uBE48\uCE78(2 \uC0AC\uC6A9), acceptableTokens=null, forceConsistency=false, overflowPlacement=end, refreshEnabled=true, refreshEvery=20, autoRefreshEnabled=false, autoRefreshMinutes=10, autoRefreshLimit=3, cacheTtl=true.
\uBCC0\uACBD \uD5C8\uC6A9 \uB05D\uBD80\uBD84: acceptableDepth\uB294 \uCD5C\uADFC \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB300\uD654 \uAE30\uB85D \uC218\uB97C \uC149\uB2C8\uB2E4. 0\uC740 \uBCC0\uACBD\uC744 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC73C\uBA70 \uBE48\uCE78\uC740 \uAE30\uBCF8\uAC12 2\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uB300\uD654 \uAE30\uB85D \uD1A0\uD070 \uD55C\uB3C4\uB294 Lumiverse \uD1A0\uD06C\uB098\uC774\uC800\uB85C \uB05D\uBD80\uBD84\uC744 \uC81C\uD55C\uD558\uBA70 \uCD94\uC815\uCE58\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE48\uCE78\uC774\uBA74 \uD1A0\uD070\uC740 \uACE0\uB824\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB450 \uC81C\uD55C\uC774 \uC788\uC73C\uBA74 \uD568\uAED8 \uC801\uC6A9\uD569\uB2C8\uB2E4. \uB9E8 \uC55E\uC758 \uC9C0\uC2DC\uBB38\uC740 \uB05D\uBD80\uBD84\uC5D0 \uD3EC\uD568\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB05D\uBD80\uBD84\uC5D0\uC11C \uC2DC\uC791\uB418\uB294 \uC218\uC815, \uC2A4\uC640\uC774\uD504, \uC0AD\uC81C\uB294 \uD5C8\uC6A9\uB429\uB2C8\uB2E4. \uC5F0\uACB0/\uBAA8\uB378/\uC804\uC1A1 \uACBD\uB85C \uBCC0\uACBD\uC740 \uC5EC\uC804\uD788 \uCE90\uC2DC \uAE68\uC9D0\uC785\uB2C8\uB2E4.
\u2018\uCE90\uC2DC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\u2019\uB294 \uC774\uC804\uC5D0 \uC804\uC1A1\uD55C \uBCF4\uD638 \uB300\uC0C1 \uC55E\uBD80\uBD84, \uC9C0\uC2DC\uBB38/\uB85C\uC5B4\uC640 \uAE30\uC874 \uB300\uD654 \uB0B4\uC6A9\uC744 \uBCF5\uC6D0\uD558\uBA70 \uC0C8\uB85C \uCD94\uAC00\uB41C \uAE30\uB85D\uC740 \uC720\uC9C0\uD569\uB2C8\uB2E4. \uBC94\uC704 \uBC16\uC758 \uC0C8 \uC0BD\uC785 \uB0B4\uC6A9\uC740 \uB9C8\uC9C0\uB9C9 \uBA54\uC2DC\uC9C0 \uB4A4(end) \uB610\uB294 \uD5C8\uC6A9 \uACBD\uACC4(boundary)\uB85C \uC62E\uAE41\uB2C8\uB2E4. \uC218\uC815/\uC2A4\uC640\uC774\uD504\uB85C \uC804\uC1A1 \uD14D\uC2A4\uD2B8\uAC00 \uBC14\uB010 \uBA54\uC2DC\uC9C0\uBD80\uD130 \uC774\uD6C4 \uB0B4\uC6A9\uC740 \uACE0\uC815\uC744 \uD574\uC81C\uD558\uACE0 \uADF8\uBCF4\uB2E4 \uC624\uB798\uB41C \uBA54\uC2DC\uC9C0\uB9CC \uACE0\uC815\uD569\uB2C8\uB2E4. \uC624\uB798\uB41C \uAE30\uB85D\uC5D0 \uACE0\uC815 \uC9C0\uC2DC\uBB38\uC774 \uB0A8\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uBA54\uC2DC\uC9C0 ID\uC640 \uC778\uB371\uC2A4\uAC00 \uD544\uC694\uD558\uBA70 \uB2E4\uB978 \uD655\uC7A5\uC774 \uC81C\uAC70\uD558\uBA74 \uC2E4\uD328\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uCEE8\uD14D\uC2A4\uD2B8 \uD55C\uB3C4\uB294 \uACC4\uC18D \uC801\uC6A9\uB429\uB2C8\uB2E4.
\u2018\uC608\uC57D\uB41C \uCE90\uC2DC \uAE68\uC9D0 \uD5C8\uC6A9\u2019\uC740 refreshEvery\uD68C \uC131\uACF5 \uC751\uB2F5 \uD6C4 \uD604\uC7AC \uB0B4\uC6A9\uC744 \uBC1B\uC544\uB4E4\uC774\uACE0 \uB2E4\uC74C \uC131\uACF5 \uC2DC \uC0C8 \uAE30\uC900\uC744 \uB9CC\uB4ED\uB2C8\uB2E4. \uACE0\uC815\uD55C \uB0B4\uC6A9\uC744 \uD574\uC81C\uD558\uB294 \uAE30\uB2A5\uC774\uBBC0\uB85C \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\uC5D0\uC11C\uB9CC \uC791\uB3D9\uD569\uB2C8\uB2E4. \uCF1C\uC9C4 LumiBooks \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uB098 \uBA54\uBAA8\uB9AC \uB77C\uC774\uBE0C\uB7EC\uB9AC\xB7\uC138\uACC4 \uBCF4\uAD00\uC18C\uC758 \uC720\uD6A8\uD55C epoch\uAC00 \uC788\uC73C\uBA74 \uD0C0\uC774\uBA38\uB97C \uB300\uC2E0\uD569\uB2C8\uB2E4. \uC5F0\uACB0 \uBCC0\uACBD\uC740 \uC5EC\uC804\uD788 \uC77C\uBC18 \uAC80\uD1A0\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \u2018\uBE44\uAD50 \uAE30\uC900 \uCD08\uAE30\uD654\u2019\uB294 \uB2E4\uC74C \uC131\uACF5 \uC804\uC1A1\uC5D0 \uD604\uC7AC \uB0B4\uC6A9\uC744 \uC801\uC6A9\uD569\uB2C8\uB2E4.
\u2018\uCE90\uC2DC \uC720\uC9C0\u2019(autoRefreshEnabled)\uB294 \uC0AC\uC6A9\uC790\uAC00 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC804\uC1A1\uD55C \uCC44\uD305\uC758 \uB9C8\uC9C0\uB9C9 \uC131\uACF5 \uD504\uB86C\uD504\uD2B8\uB97C \uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C autoRefreshMinutes\uBD84\uB9C8\uB2E4, \uC751\uB2F5\uB2F9 \uCD5C\uB300 autoRefreshLimit\uD68C \uB2E4\uC2DC \uBCF4\uB0C5\uB2C8\uB2E4. \uB9E4\uBC88 \uC694\uAE08\uC774 \uBC1C\uC0DD\uD569\uB2C8\uB2E4. \uC785\uB825\uCC3D \uC11C\uB78D\uC774\uB098 \uC124\uC815\uC5D0\uC11C \uCF1C\uACE0 \uB04C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC2E4\uD589 \uC911\uC5D0\uB294 \uC785\uB825\uCC3D \uC704\uC5D0 \uD68C\uC804 \uD45C\uC2DC\uC640 \uAE30\uB2A5\uC744 \uB044\uB294 \u2018\uC911\uC9C0\u2019 \uBC84\uD2BC\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4. \uC0C8 \uC751\uB2F5\uC740 \uD69F\uC218\uB97C \uB2E4\uC2DC \uC2DC\uC791\uD558\uACE0 \uBA54\uC2DC\uC9C0 \uC0AD\uC81C\uB294 \uD604\uC7AC \uC2E4\uD589\uC744 \uC911\uC9C0\uD569\uB2C8\uB2E4. \uCE90\uC2DC \uBBF8\uC2A4, \uC624\uB958 \uB610\uB294 \uBAA8\uB378 \uBCC0\uACBD \uC2DC\uC5D0\uB3C4 \uC911\uC9C0\uD569\uB2C8\uB2E4. \uBAA8\uB2C8\uD130\uB9C1\uC774 \uCF1C\uC838 \uC788\uC5B4\uC57C \uD558\uBA70 \uAE30\uBCF8 \uB3C4\uAD6C \uC0AC\uC6A9\uC740 \uC7AC\uD604\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.
\uC0C1\uD0DC \uC810\uAC80 \uBD84\uB958 \uD544\uD130(risk/issue/depth)\uB294 \uD45C\uC2DC\uB9CC \uBC14\uAFB8\uBA70 \uC804\uC1A1 \uC815\uCC45\uC5D0\uB294 \uC601\uD5A5\uC744 \uC8FC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.`,
  "agent-docs.healthFindingsAndCacheFriendlyEdits": "\uC0C1\uD0DC \uC810\uAC80 \uACB0\uACFC\uC640 \uCE90\uC2DC \uCE5C\uD654\uC801 \uC218\uC815",
  "agent-docs.healthAutomaticallyRechecksTheActiveChatConnectionAfterRelevant": `\uC0C1\uD0DC \uC810\uAC80\uC740 \uAD00\uB828 \uC124\uC815/\uB0B4\uC6A9\uC774 \uBC14\uB00C\uAC70\uB098 \uC0DD\uC131\uC774 \uB05D\uB098\uBA74 \uD65C\uC131 \uCC44\uD305/\uC5F0\uACB0\uC744 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uAC80\uC0AC\uD569\uB2C8\uB2E4. \u2018\uC0C8\uB85C\uACE0\uCE68\u2019\uC73C\uB85C \uC7AC\uC2E4\uD589\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC0DD\uC131, \uAC80\uD1A0 \uB610\uB294 \uC2DC\uBBAC\uB808\uC774\uC158 \uC911\uC5D0\uB294 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4. \uC801\uC6A9\uB41C \uD504\uB9AC\uC14B \uBE14\uB85D, \uCF1C\uC9C4 \uC6D4\uB4DC \uC815\uBCF4, \uCE90\uB9AD\uD130/\uD398\uB974\uC18C\uB098 \uD14D\uC2A4\uD2B8, \uD3EC\uD568\uB41C \uB300\uD654 \uAE30\uB85D, \uD504\uB86C\uD504\uD2B8 \uC815\uADDC\uC2DD\uACFC \uAD6C\uC131 \uC120\uD0DD/\uD544\uD130\uB97C \uAC80\uC0AC\uD558\uACE0, \uAE30\uBCF8 \uC870\uD569 \uBBF8\uB9AC\uBCF4\uAE30\uB85C \uC798\uB9BC\uACFC \uAE4A\uC774 \uADFC\uAC70\uB97C \uD655\uC778\uD569\uB2C8\uB2E4.
\uBC1C\uACAC \uD56D\uBAA9\uC5D0\uB294 \uC18C\uC2A4/\uADF8\uB8F9/\uD56D\uBAA9, \uADFC\uAC70, \uC124\uBA85\uACFC \uC81C\uC548\uC774 \uC788\uC2B5\uB2C8\uB2E4. \u2018\uBB38\uC81C\u2019\uB294 \uC54C\uB824\uC9C4 \uBCC0\uACBD \uB3D9\uC791, \u2018\uC704\uD5D8\u2019\uC740 \uC2E4\uD589 \uC2DC\uC810\uC758 \uAC12\uC5D0 \uB530\uB978 \uB3D9\uC791\uC785\uB2C8\uB2E4. \u2018\uBCC0\uC218\uC5D0 \uB530\uB77C \uBCC0\uACBD\u2019\uC740 \uBCC0\uC218\uB098 \uD504\uB9AC\uC14B \uC124\uC815({{var::name}})\uC744 \uD655\uC778\uD558\uC9C0\uB9CC \uC2A4\uC2A4\uB85C \uBC14\uB00C\uB294 \uC9D5\uD6C4\uAC00 \uC5C6\uB294 \uC870\uAC74\uBB38\uC785\uB2C8\uB2E4. \uAC12\uC744 \uBC14\uAFB8\uAE30 \uC804\uAE4C\uC9C0 \uC548\uC815\uC801\uC774\uBA70 \uC885\uC18D \uD14D\uC2A4\uD2B8\uB97C \uC704\uD5D8\uC73C\uB85C \uBD84\uB958\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. {{char}}, {{scenario}}, {{description}}, {{groupCardMode}} \uAC19\uC740 \uACE0\uC815\uAC12\uC740 \uD45C\uC2DC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB2E8, \uCE74\uB4DC \uAD50\uCCB4 \uBAA8\uB4DC\uC758 \uADF8\uB8F9 \uCC44\uD305\uC5D0\uC11C\uB294 \uC120\uD0DD\uB41C \uCE90\uB9AD\uD130\uC5D0 \uB530\uB77C \uCE74\uB4DC \uD544\uB4DC\uAC00 \uBC14\uB01D\uB2C8\uB2E4. \u2018\uAE4A\uC774\uC5D0 \uB530\uB77C \uBCC0\uACBD\u2019\uC740 \uB300\uD654 \uAE30\uB85D \uC548\uC758 \uC0BD\uC785 \uC704\uCE58\uB97C \uAE4A\uC774/\uD1A0\uD070 \uD55C\uB3C4\uC640 \uBE44\uAD50\uD569\uB2C8\uB2E4. \uADF8\uB8F9\uACFC \uD56D\uBAA9\uC744 \uD3BC\uCE58\uACE0 \uBD84\uB958 \uBC84\uD2BC\uC73C\uB85C \uD544\uD130\uB9C1\uD558\uC138\uC694. \uC54C \uC218 \uC5C6\uC74C/\uBD88\uC644\uC804/\uB204\uB77D\uC740 \uAC80\uC0AC \uBC94\uC704\uC758 \uD55C\uACC4\uC774\uBA70 \uBB38\uC81C\uAC00 \uC5C6\uB2E4\uB294 \uB73B\uC774 \uC544\uB2D9\uB2C8\uB2E4.
\uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC740 \uC0C1\uB2E8\uC5D0 \uACE0\uC815\uD569\uB2C8\uB2E4. Anthropic \uB610\uB294 NanoGPT Claude\uC758 5\uBD84 \uC720\uD6A8 \uC2DC\uAC04\uC740 \uBB38\uC81C\uB85C \uD45C\uC2DC\uD558\uBA70 \uC5F0\uACB0 \uC124\uC815\uC5D0\uC11C \uC218\uC815\uD569\uB2C8\uB2E4. \uB2E4\uB978 \uC9E7\uC740 \uC720\uD6A8 \uC2DC\uAC04 \uC81C\uACF5\uC790\uB294 cacheTtl\uB85C \uC124\uC815\uD558\uC9C0 \uC54A\uB294 \uD55C \uC704\uD5D8\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uCE90\uC2DC \uC720\uC9C0 \uAC04\uACA9\uC740 \uC720\uD6A8 \uC2DC\uAC04\uBCF4\uB2E4 \uC9E7\uC544\uC57C \uD569\uB2C8\uB2E4.
\uD754\uD55C \uC6D0\uC778: \uBB34\uC791\uC704/\uC2DC\uAC04/\uB300\uD654 \uC758\uC874 \uB9E4\uD06C\uB85C\uC640 \uC870\uAC74, \uD0A4\uC6CC\uB4DC/\uBCA1\uD130 \uB85C\uC5B4 \uD65C\uC131\uD654, \uC774\uB3D9\uD558\uB294 \uAE4A\uC774 \uC0BD\uC785, \uC774\uC804 \uD14D\uC2A4\uD2B8\uB97C \uBC14\uAFB8\uB294 \uC815\uADDC\uC2DD, \uAD6C\uC131 \uBCC0\uD658, \uAE30\uB85D \uC798\uB9BC\uC774\uB098 \uACE0\uC815 \uB0B4\uC6A9\uC758 \uC608\uC0B0 \uCD08\uACFC, \uC5F0\uACB0/\uBAA8\uB378 \uBCC0\uACBD. \uCE90\uC2DC \uCE5C\uD654\uC801 \uBA54\uBAA8\uB9AC \uAD00\uB9AC\uAC00 \uC5C6\uB294 \uAC83\uC73C\uB85C \uD655\uC778\uB418\uBA74 LumiBooks\uB97C \uAD8C\uC7A5\uD569\uB2C8\uB2E4. \uC800\uC7A5\uB41C \uC81C\uACF5\uC790 \uBA54\uD0C0\uB370\uC774\uD130\uC5D0 \uCE90\uC2DC \uC77D\uAE30/\uC4F0\uAE30 \uC0AC\uC6A9\uB7C9\uC774 \uC788\uC73C\uBA74 \uC608\uCE21 \uC704\uD5D8\uACFC \uBCC4\uB3C4\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.
\uCE90\uC2DC \uCE5C\uD654\uC801\uC73C\uB85C \uC218\uC815\uD558\uB824\uBA74 \uD574\uB2F9 \uC18C\uC2A4\uB97C \uD655\uC778\uD558\uACE0, \uC548\uC815\uC801\uC778 \uC9C0\uC2DC\uBB38/\uB85C\uC5B4\uB294 \uC55E\uC5D0, \uBC14\uB00C\uB294 \uC9C0\uC2DC\uB294 \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84\uC5D0 \uB450\uC138\uC694. \uC774\uC804 \uAE30\uB85D\uC758 \uC7AC\uC791\uC131\uC744 \uD53C\uD558\uACE0 \uB298\uC5B4\uB0A0 \uACF5\uAC04\uC744 \uB0A8\uAE30\uC138\uC694. \uC0C1\uC2DC \uB85C\uC5B4\uB294 \uD65C\uC131\uD654 \uBCC0\uB3D9\uC744 \uB9C9\uC9C0\uB9CC \uCEE8\uD14D\uC2A4\uD2B8\uC640 \uC6D4\uB4DC \uC815\uBCF4 \uC608\uC0B0\uC744 \uC18C\uBE44\uD569\uB2C8\uB2E4. \uB2E4\uC2DC \uC810\uAC80\uD558\uACE0 \uC2DC\uBBAC\uB808\uC774\uC158\uD55C \uB4A4 \uC2E4\uC81C \uC804\uC1A1 \uCC28\uC774\uB97C \uD655\uC778\uD558\uC138\uC694. \uAE68\uB057\uD55C \uC810\uAC80\uC774\uB098 \uC548\uC815\uC801\uC778 \uBBF8\uB9AC\uBCF4\uAE30\uB3C4 \uBBF8\uB798\uC758 \uC548\uC815\uC131\uC774\uB098 \uCE90\uC2DC \uC801\uC911\uC744 \uBCF4\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC774 \uC5F0\uB3D9\uC740 \uADFC\uAC70\uB9CC \uC81C\uACF5\uD558\uBA70 \uD504\uB9AC\uC14B, \uB85C\uC5B4, \uCC44\uD305 \uB610\uB294 \uC815\uCC45\uC744 \uD3B8\uC9D1\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.`,
  "agent-docs.futurePastPreviewsCancellationAndCleanup": "\uBBF8\uB798/\uACFC\uAC70 \uBBF8\uB9AC\uBCF4\uAE30, \uCDE8\uC18C\uC640 \uC815\uB9AC",
  "agent-docs.simulationSimulateCachingRequiresACharacterBackedChatAnd": `\uC2DC\uBBAC\uB808\uC774\uC158 > \u2018\uCE90\uC2DC \uC2DC\uBBAC\uB808\uC774\uC158\u2019\uC740 \uCE90\uB9AD\uD130 \uCC44\uD305\uC774 \uD544\uC694\uD558\uBA70 \uC77C\uD68C\uC6A9 \uCC44\uD305 \uBCF5\uC0AC\uBCF8\uACFC \uC784\uC2DC \uD504\uB9AC\uC14B \uD504\uB85C\uD544\uC744 \uB9CC\uB4ED\uB2C8\uB2E4. \uD604\uC7AC \uAD6C\uD604\uC758 \uC774\uD6C4 \uD134\uC740 \uAE30\uC900, \uAC19\uC740 \uC785\uB825\uC73C\uB85C \uC7AC\uC0DD\uC131, \uC0C8 \uD134\uC744 \uBE44\uAD50\uD569\uB2C8\uB2E4. \uC774\uC804\uC758 \uC644\uB8CC\uB41C \uD134\uB3C4 \uD604\uC7AC \uC124\uC815\uC73C\uB85C \uC7AC\uAD6C\uC131\uD569\uB2C8\uB2E4. \u2018\uC774\uD6C4 \uD134\u2019/\u2018\uC774\uC804 \uD134\u2019\uC5D0\uC11C \uB2E8\uACC4\uB97C \uC120\uD0DD\uD558\uBA74 \uCC28\uC774, \uBCC0\uACBD \uC18C\uC2A4, \uC798\uB9BC, \uD14C\uC2A4\uD2B8 \uC785\uB825\uACFC \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uC800\uC7A5 \uC6D0\uBCF8 \uD504\uB86C\uD504\uD2B8/\uCE90\uC2DC \uC0AC\uC6A9\uB7C9\uC744 \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC2E4\uD589 \uC0C1\uC138\uC5D0\uB294 \uD55C\uACC4\uAC00 \uD45C\uC2DC\uB418\uBA70 \u2018\uB2E4\uC2DC \uC2E4\uD589\u2019\uC73C\uB85C \uC0C8\uB85C \uD14C\uC2A4\uD2B8\uD569\uB2C8\uB2E4.
\uCC44\uD305 \uBAA8\uB378\uC5D0 \uC0DD\uC131 \uC694\uCCAD\uC744 \uBCF4\uB0B4\uC9C0\uB294 \uC54A\uC9C0\uB9CC \uC124\uC815\uB41C \uAC80\uC0C9/\uC784\uBCA0\uB529\uACFC \uD504\uB86C\uD504\uD2B8 \uD655\uC7A5\uC740 \uC2E4\uD589\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uB300\uD654\uB294 \uBCF4\uC874\uD569\uB2C8\uB2E4. \uBCF5\uC0AC\uBCF8\uC740 \uB2E4\uB978 ID\uB97C \uC0AC\uC6A9\uD558\uACE0 \uBA54\uC2DC\uC9C0 \uC18C\uC720 \uC624\uB514\uC624 \uCCA8\uBD80\uC640 \uCC44\uD305 \uBA54\uBAA8\uB9AC \uC778\uB371\uC2A4\uB294 \uC81C\uC678\uD558\uBA70 \uC2A4\uC640\uC774\uD504\uBCC4 \uBCC0\uC218 \uC0C1\uD0DC\uB97C \uB418\uB3CC\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC2DC\uD5D8 \uC2E4\uD589\uC740 \uC2E4\uC81C \uD134\uCC98\uB7FC \uC601\uAD6C \uBCC0\uC218\uB098 \uC720\uC9C0/\uC7AC\uC0AC\uC6A9 \uB300\uAE30 \uC0C1\uD0DC\uB97C \uC9C4\uD589\uC2DC\uD0A4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB85C\uC5B4 \uAC80\uC0AC\uB294 \uBD80\uBD84\uC801\uC774\uBA70 \uAC00\uC0C1 \uC751\uB2F5\uC740 \uC790\uB9AC\uD45C\uC2DC\uC790\uC785\uB2C8\uB2E4. \uACFC\uAC70 \uBBF8\uB9AC\uBCF4\uAE30\uB294 \uB2F9\uC2DC \uC124\uC815/\uC0C1\uD0DC\uB97C \uC7AC\uD604\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.
Lumiverse \uC5F0\uACB0\uC744 \uC720\uC9C0\uD558\uACE0 \uC815\uB9AC\uAC00 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9AC\uC138\uC694. \u2018\uCDE8\uC18C\u2019\uB294 \uD604\uC7AC \uBBF8\uB9AC\uBCF4\uAE30\uC640 \uC815\uB9AC \uD6C4 \uC911\uC9C0\uD558\uBA70 \uC2E4\uC81C \uC804\uC1A1\uC740 \uCDE8\uC18C\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC2E4\uD328/\uBBF8\uC644\uB8CC \uBCF4\uACE0\uC11C\uC640 cleanupError\uB294 \uC131\uACF5\uD55C \uC2E4\uD589\uC774 \uC544\uB2D9\uB2C8\uB2E4. scratchChatId\uB098 \uC784\uC2DC \uD504\uB9AC\uC14B \uD504\uB85C\uD544\uC774 \uB0A8\uC73C\uBA74 \uBCF4\uACE0\uB41C \uBCF5\uC0AC\uBCF8\uC744 \uD655\uC778\uD558\uACE0 \uD654\uBA74\uC5D0\uC11C \uD574\uB2F9 \uC9C4\uB2E8\uC6A9 \uD56D\uBAA9\uC744 \uC0AD\uC81C\uD558\uC138\uC694. \uC6D0\uBCF8 \uCC44\uD305\uC740 \uC0AD\uC81C\uD558\uC9C0 \uB9C8\uC138\uC694. \uC9C4\uB2E8\uC740 LumiAgent \uC791\uC5C5\uC2E4\uC758 \uC2E4\uD589 \uCDE8\uC18C \uB300\uC0C1\uC774 \uC544\uB2C8\uBA70 \uBCF4\uACE0\uC11C/\uC791\uC5C5/\uCC38\uC870\uB294 \uB9CC\uB8CC\uB418\uAC70\uB098 \uC81C\uAC70\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`,
  "agent-docs.lumiAgentToolsAndBoundedEvidenceWorkflow": "LumiAgent \uB3C4\uAD6C\uC640 \uD544\uC694\uD55C \uADFC\uAC70 \uD655\uC778 \uC808\uCC28",
  "agent-docs.readOnlyTheNeededTopicListExternalSurfaceId": `\uD544\uC694\uD55C \uC8FC\uC81C\uB9CC \uC77D\uC73C\uC138\uC694. list_external(surface_id="lumicache_docs") \uD6C4 read_external(surface_id="lumicache_docs",item_id=<id>)\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. field\uB294 \uC0DD\uB7B5\uD558\uAC70\uB098 "text"\uB85C \uC9C0\uC815\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC5D0\uB294 \uC120\uD0DD\uB41C \uCE90\uB9AD\uD130/\uCC44\uD305\uC774 \uD544\uC694\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.
inspect_cache(action="live"|"report",chat_id)\uB294 \uD604\uC7AC \uC810\uAC80/\uBE44\uAD50 \uAE30\uC900 \uCC38\uC870 \uB610\uB294 \uCD5C\uADFC \uC810\uAC80/\uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC77D\uC2B5\uB2C8\uB2E4. \uACE0\uC815\uB41C \uCC44\uD305\uC774 \uC788\uC744 \uB54C\uB9CC chat_id\uB97C \uC0DD\uB7B5\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. run_cache_diagnostic(action="audit"|"simulation",chat_id,connection_id?)\uB294 \uBC31\uADF8\uB77C\uC6B4\uB4DC \uC791\uC5C5\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4. connection_id\uB294 \uAC80\uC0AC\uD560 \uCC44\uD305 \uBAA8\uB378\uC785\uB2C8\uB2E4. LumiCache\uAC00 \uCF1C\uC838 \uC788\uACE0 Lumiverse \uBE0C\uB77C\uC6B0\uC800\uAC00 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4. \uC0AC\uC6A9\uC790\uB2F9 \uD558\uB098\uC758 \uC9C4\uB2E8\uB9CC \uC2E4\uD589\uD569\uB2C8\uB2E4. \uC2DC\uBBAC\uB808\uC774\uC158\uC5D0\uB294 \uC77C\uBC18 \uBCC0\uACBD \uC2B9\uC778\uC774 \uC801\uC6A9\uB429\uB2C8\uB2E4.
\uBC18\uD658\uB41C pollAfterMs \uAC04\uACA9\uC744 \uC9C0\uCF1C inspect_cache(action="job",job_id=<\uBC18\uD658\uB41C ID>)\uB85C \uC0C1\uD0DC\uB97C \uD655\uC778\uD569\uB2C8\uB2E4. completed\uC774\uBA74 inspect_cache(action="report",chat_id)\uB97C \uC77D\uC2B5\uB2C8\uB2E4. \uCDE8\uC18C\uB294 run_cache_diagnostic(action="cancel",job_id)\uB85C \uC694\uCCAD\uD558\uACE0 \uC815\uB9AC\uB97C \uD3EC\uD568\uD574 completed/failed/cancelled\uAC00 \uB420 \uB54C\uAE4C\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4. \uBCF4\uACE0\uC11C\uB294 \uCD5C\uB300 30\uAC1C \uD56D\uBAA9\uC744 \uBC18\uD658\uD569\uB2C8\uB2E4. inspect_cache(action="findings",chat_id,kind="audit"|"simulation",cursor=<\uBC18\uD658\uB41C nextFindingsCursor/nextCursor>)\uB85C \uC774\uC5B4\uC11C \uC77D\uC2B5\uB2C8\uB2E4.
\uCC28\uC774 \uD655\uC778: \uBC18\uD658\uB41C \uC2A4\uB0C5\uC0F7 \uCC38\uC870\uB85C inspect_cache(action="diff_list",before?,after,cursor?,include_unchanged?)\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uBC18\uD658\uB41C 0\uBD80\uD130 \uC2DC\uC791\uD558\uB294 \uBA54\uC2DC\uC9C0 \uC778\uB371\uC2A4\uB85C diff_open(before?,after,old_index?,new_index?,part="body"|"header")\uC744 \uD638\uCD9C\uD569\uB2C8\uB2E4. diff_page(diff_id=<\uBC18\uD658\uB41C ID>,cursor=<page.next>,fold=<\uBC18\uD658\uB41C fold ID>?)\uB294 \uCD5C\uB300 20\uD589\uC744 \uC77D\uC2B5\uB2C8\uB2E4. \uD55C \uD504\uB86C\uD504\uD2B8\uB9CC \uBCF4\uB824\uBA74 before\uB97C \uC0DD\uB7B5\uD558\uC138\uC694. \uBC18\uD658\uB41C ID/\uCEE4\uC11C\uB85C \uD544\uC694\uD55C \uD398\uC774\uC9C0\uB9CC \uC77D\uC73C\uC138\uC694. \uCC38\uC870\uAC00 \uB9CC\uB8CC\uB418\uBA74 \uC0C8\uB85C\uC6B4 live/report \uADFC\uAC70\uB97C \uC5BB\uAC70\uB098 \uC7AC\uC2E4\uD589\uD574\uC57C \uD569\uB2C8\uB2E4.
\uB300\uCCB4 \uC77D\uAE30 \uC804\uC6A9 \uC601\uC5ED lumicache_reports\uB294 \uBCF4\uAD00\uB41C \uCC44\uD305\uC744 \uB098\uC5F4\uD569\uB2C8\uB2E4. read_external(item_id=<\uCC44\uD305 ID>,field="report"|"live")\uB85C \uC77D\uC2B5\uB2C8\uB2E4. \uC774 \uC5F0\uACB0\uC5D0\uC11C\uB294 \uC4F0\uAE30, \uBAA8\uB2C8\uD130\uB9C1 \uBCC0\uACBD, \uAE30\uC900 \uCD08\uAE30\uD654\uC640 \uC804\uC1A1 \uC2B9\uC778\uC744 \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.`,
  "agent-docs.lumiBooksCATAndTroubleshooting": "LumiBooks, CAT \uC5F0\uB3D9\uACFC \uBB38\uC81C \uD574\uACB0",
  "agent-docs.lumiBooksCacheFriendlyModeChecksLumicacheStatusAChanged": "LumiCache\uB294 lumi_books_ko.cache_mode.<hexUser>\uB97C \uBA3C\uC800 \uC77D\uACE0 lumi_books.cache_mode.<hexUser>\uB3C4 \uD655\uC778\uD569\uB2C8\uB2E4. cacheFriendly=true\uC778 \uBAA8\uB4DC\uB97C \uC6B0\uC120\uD558\uBA70 \uB458 \uB2E4 \uCF1C\uC838 \uC788\uC73C\uBA74 \uD55C\uAD6D\uC5B4\uD310\uC744 \uC120\uD0DD\uD569\uB2C8\uB2E4. \uC120\uD0DD\uD55C \uAC8C\uC2DC\uC790\uC758 cache_epoch.<chatId>\uC640 codexEnabled \uC0C1\uD0DC\uB97C \uD568\uAED8 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. LumiBooks \uBAA8\uB4DC\uC640 \uAD00\uACC4\uC5C6\uC774 anon_memory_lv.cache_epoch.<chatId> \uBC0F anon_world_lv.cache_epoch.<chatId>\uC758 \uBB38\uC790\uC5F4 epoch\uB3C4 \uD569\uCE69\uB2C8\uB2E4. \uC544\uC9C1 \uB4F1\uB85D\uB418\uC9C0 \uC54A\uC740 \uC120\uD0DD\uC801 \uC5D4\uB4DC\uD3EC\uC778\uD2B8\uB098 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC740 epoch \uAC12\uC740 \uBB34\uC2DC\uD569\uB2C8\uB2E4. \uADF8 \uBC16\uC758 RPC \uC624\uB958\uB294 \uC804\uC1A1\uC744 \uC784\uC758\uB85C \uC2B9\uC778\uD558\uC9C0 \uC54A\uB3C4\uB85D \uADF8\uB300\uB85C \uC804\uB2EC\uD569\uB2C8\uB2E4. \uAC8C\uC2DC\uC790\uC640 \uAC12\uC744 \uBB36\uC5B4 \uC77C\uC815\uD55C \uC21C\uC11C\uC758 \uACC4\uD68D\uB41C \uCE90\uC2DC \uAE68\uC9D0 \uD0A4\uB97C \uB9CC\uB4ED\uB2C8\uB2E4. \uD0A4\uAC00 \uBC14\uB00C\uBA74 \uAC80\uD1A0\uD558\uAC70\uB098 \uC774\uC804 \uB0B4\uC6A9\uC744 \uBCF5\uC6D0\uD558\uC9C0 \uC54A\uACE0 \uC0C8 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC744 \uBC1B\uC544\uB4E4\uC774\uBA70, \uC751\uB2F5\uC774 \uC131\uACF5\uD55C \uACBD\uC6B0\uC5D0\uB9CC \uBE44\uAD50 \uAE30\uC900\uC744 \uAC31\uC2E0\uD569\uB2C8\uB2E4. \uC5F0\uACB0/\uBAA8\uB378 \uBCC0\uACBD\uC740 \uC5EC\uC804\uD788 \uC77C\uBC18 \uAC80\uD1A0\uB97C \uAC70\uCE69\uB2C8\uB2E4. \uCF1C\uC9C4 LumiBooks \uBAA8\uB4DC\uC640 \uC720\uD6A8\uD55C \uBA54\uBAA8\uB9AC\xB7\uC138\uACC4 \uBCF4\uAD00\uC18C epoch\uAC00 \uBAA8\uB450 \uC5C6\uC73C\uBA74 \uD0A4\uB294 null\uC774\uBA70 \uC8FC\uAE30\uC801 \uAC31\uC2E0\uC774 \uB2E4\uC2DC \uC801\uC6A9\uB429\uB2C8\uB2E4. \uC6D0\uBCF8 LumiBooks\uB9CC \uC0AC\uC6A9\uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uC800\uC7A5\uB41C \uBE44\uAD50 \uAE30\uC900\uACFC \uD638\uD658\uB418\uB3C4\uB85D \uAE30\uC874 \uD0A4 \uD615\uC2DD\uC744 \uC720\uC9C0\uD569\uB2C8\uB2E4. \uD55C\uAD6D\uC5B4\uD310\uC740 lumicache_ko.status\uB97C \uAC8C\uC2DC\uD558\uBBC0\uB85C LumiBooks \uD55C\uAD6D\uC5B4\uD310\uB3C4 lumicache.status\uC640 \uD568\uAED8 \uC774\uB97C \uD655\uC778\uD574\uC57C \uAC10\uC9C0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. LumiAgent \uC2DD\uBCC4\uC790\uB294 lumiagent, CAT\uB294 another_one\uC744 \uC720\uC9C0\uD558\uBA70 \uC874\uC7AC\uD558\uC9C0 \uC54A\uB294 \uD55C\uAD6D\uC5B4\uD310 \uD638\uCD9C\uC790\uB294 \uCD94\uAC00\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.\nCAT\uB294 \uAE30\uBCF8 \uC778\uD130\uC149\uD130 \uBC16\uC5D0\uC11C \uBCD1\uB82C \uC2A4\uC640\uC774\uD504 \uC694\uCCAD\uC744 \uBCF4\uB0C5\uB2C8\uB2E4. \uC5F0\uB3D9 \uC2DC \uAC01 \uCD5C\uC885 \uD504\uB86C\uD504\uD2B8\uB97C \uBA3C\uC800 LumiCache\uC5D0 \uC81C\uCD9C\uD569\uB2C8\uB2E4. CAT \uD504\uB85C\uD544\uB9C8\uB2E4 \uAE30\uBCF8 \uC804\uC1A1\uACFC \uBCC4\uB3C4\uC758 \uAE30\uC900\uC774 \uC788\uC73C\uBA70 \uC644\uB8CC\uB41C \uC2A4\uC640\uC774\uD504\uB9CC \uAC31\uC2E0\uD569\uB2C8\uB2E4. \uAC80\uD1A0\uB294 \uD504\uB85C\uD544 \uD558\uB098\uC529 \uC9C4\uD589\uD569\uB2C8\uB2E4. \uCE90\uC2DC \uCC28\uC774\uB294 \uB300\uAE30 \uC911\uC778 \uAC80\uD1A0\uB97C \uC6B0\uC120 \uD45C\uC2DC\uD558\uBA70, \uC5C6\uC73C\uBA74 \uCD5C\uADFC \uAC80\uC0AC \uD504\uB86C\uD504\uD2B8\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. CAT\uC5D0\uB3C4 \uC815\uCC45\uACFC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\uAC00 \uC801\uC6A9\uB429\uB2C8\uB2E4.\n\uBE44\uAD50 \uC5C6\uC74C: \uBAA8\uB2C8\uD130\uB9C1\uC744 \uCF1C\uACE0 \uC751\uB2F5\uC744 \uC131\uACF5\uC801\uC73C\uB85C \uC644\uB8CC\uD558\uC138\uC694. \uC9C4\uB2E8 \uBE0C\uB77C\uC6B0\uC800 \uC5C6\uC74C: LumiCache\uB97C \uCF20 Lumiverse\uB97C \uC5F4\uACE0 \uC5F0\uACB0\uC744 \uC720\uC9C0\uD558\uC138\uC694. \uC5F0\uB3D9 \uBD88\uAC00: \uC124\uCE58/\uD65C\uC131\uD654\uB41C \uD655\uC7A5\uACFC \uD638\uC2A4\uD2B8\uAC00 \uBCF4\uACE0\uD55C \uAD8C\uD55C\uC744 \uD655\uC778\uD558\uC138\uC694. \uC9C4\uB2E8 \uC2E4\uD589 \uC911: \uD574\uB2F9 \uC791\uC5C5\uC744 \uD655\uC778/\uCDE8\uC18C\uD55C \uB4A4 \uC2DC\uC791\uD558\uC138\uC694. \uCC28\uC774 \uB9CC\uB8CC: \uC624\uB798\uB41C \uCC38\uC870 \uB300\uC2E0 \uADFC\uAC70\uB97C \uC0C8\uB85C\uACE0\uCE68\uD558\uC138\uC694. \uAC80\uD1A0 \uB9CC\uB8CC\uB294 \uC694\uCCAD\uC744 \uCDE8\uC18C\uD558\uBBC0\uB85C \uB2E4\uC2DC \uC804\uC1A1\uD574 \uAC80\uD1A0\uD558\uC138\uC694. \uC6D0\uBCF8 ID/\uC778\uB371\uC2A4 \uC5C6\uC74C: \uBCC0\uD658 \uD655\uC7A5\uC5D0\uC11C \uBA54\uD0C0\uB370\uC774\uD130\uB97C \uBCF4\uC874\uD558\uAC70\uB098 \uD574\uB2F9 \uD504\uB86C\uD504\uD2B8\uC758 \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\uB97C \uB044\uC138\uC694. \uCEE8\uD14D\uC2A4\uD2B8 \uC798\uB9BC: \uACE0\uC815 \uB0B4\uC6A9\uACFC \uAE30\uB85D \uBD80\uB2F4\uC744 \uC904\uC774\uC138\uC694. \uC77C\uAD00\uC131 \uC720\uC9C0\uB294 \uBAA8\uB378\uC758 \uCEE8\uD14D\uC2A4\uD2B8 \uD55C\uB3C4\uB97C \uB118\uAE38 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD504\uB86C\uD504\uD2B8\uAC00 \uC548\uC815\uC801\uC778 \uAC83\uC740 \uC704\uD5D8\uC774 \uB0AE\uB2E4\uB294 \uADFC\uAC70\uC774\uBA70 \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC801\uC911\uC744 \uC785\uC99D\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "auto-refresh.theChatSModelChangedSoItsCachedPrompt": "\uCC44\uD305 \uBAA8\uB378\uC774 \uBCC0\uACBD\uB418\uC5B4 \uAE30\uC874 \uCE90\uC2DC \uD504\uB86C\uD504\uD2B8\uB97C \uB354 \uC774\uC0C1 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "auto-refresh.theLastRefreshMissedTheCacheSoFurtherRefreshes": "\uB9C8\uC9C0\uB9C9 \uAC31\uC2E0\uC5D0\uC11C \uCE90\uC2DC\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uBABB\uD574 \uCD94\uAC00 \uAC31\uC2E0\uC744 \uC911\uB2E8\uD569\uB2C8\uB2E4. \uAC04\uACA9\uC744 \uC904\uC5EC \uBCF4\uC138\uC694. \uC774 \uCC44\uD305\uC5D0 \uAC31\uC2E0\uC73C\uB85C \uC7AC\uD604\uD560 \uC218 \uC5C6\uB294 \uB3C4\uAD6C\uAC00 \uC0AC\uC6A9\uB418\uC5C8\uC744 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.",
  "auto-refresh.readCachedTokens": " \uCE90\uC2DC\uC5D0\uC11C {p0}\uD1A0\uD070\uC744 \uC77D\uC5C8\uC2B5\uB2C8\uB2E4.",
  "auto-refresh.cacheKeptWarmOf": "\uCE90\uC2DC \uC720\uC9C0 \uC644\uB8CC ({p1}\uD68C \uC911 {p0}\uD68C)",
  "auto-refresh.keptThisChatSPromptCached": "\uC774 \uCC44\uD305\uC758 \uD504\uB86C\uD504\uD2B8 \uCE90\uC2DC\uB97C \uC720\uC9C0\uD588\uC2B5\uB2C8\uB2E4.{p0}",
  "auto-refresh.keepCacheWarmStopped": "\uCE90\uC2DC \uC720\uC9C0 \uC911\uC9C0\uB428",
  "backend.invalidLumiCacheRequest": "LumiCache \uC694\uCCAD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "backend.lumiCacheRequiresALumiverseBuildWithBoundInterceptorContext": "LumiCache\uC5D0\uB294 \uC778\uD130\uC149\uD130 \uCEE8\uD14D\uC2A4\uD2B8\uAC00 \uC5F0\uACB0\uB41C Lumiverse \uBE4C\uB4DC\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
  "backend.lumiCacheRequiresALumiverseBuildWithSpindleUUIDSupport": "LumiCache\uC5D0\uB294 Spindle UUID\uB97C \uC9C0\uC6D0\uD558\uB294 Lumiverse \uBE4C\uB4DC\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
  "backend.invalidKeepCacheWarmRequest": "\uCE90\uC2DC \uC720\uC9C0 \uC694\uCCAD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "backend.invalidReviewDecision": "\uAC80\uD1A0 \uACB0\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "backend.unknownLumiCacheOperation": "\uC54C \uC218 \uC5C6\uB294 LumiCache \uC791\uC5C5\uC785\uB2C8\uB2E4.",
  "cache-ttl.kimiK3AndK31ProOnMoonshot1": "Moonshot\uC758 Kimi K3 \uBC0F K3.1 Pro(1\uC2DC\uAC04), OpenAI\uC758 GPT-4.1, GPT-5, GPT-5.1, GPT-5.2, GPT-5.4, GPT-5.5(24\uC2DC\uAC04)",
  "cache-ttl.about1520MinutesForGemini4Argon": "Gemini 4 Argon\uC740 \uC57D 15~20\uBD84",
  "cache-ttl.about35MinutesOnAverageButItVaries": "\uD3C9\uADE0 \uC57D 3~5\uBD84\uC774\uB098 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC74C",
  "cache-ttl.530MinutesInOneIndependentTest": "\uD55C \uB3C5\uB9BD \uD14C\uC2A4\uD2B8\uC5D0\uC11C\uB294 5~30\uBD84",
  "cache-ttl.30Minutes": "30\uBD84",
  "cache-ttl.usually510MinutesSometimesUpToAnHour": "\uBCF4\uD1B5 5~10\uBD84, \uB54C\uB85C\uB294 \uCD5C\uB300 1\uC2DC\uAC04",
  "cache-ttl.keepCacheWarmInLumiCacheSettings": "LumiCache \uC124\uC815\uC758 \u2018\uCE90\uC2DC \uC720\uC9C0\u2019",
  "cache-ttl.connection": "\uC5F0\uACB0",
  "cache-ttl.thisConnectionHasOnlyA5MinuteCacheTimeout": "\uC774 \uC5F0\uACB0\uC758 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC740 5\uBD84\uBFD0\uC785\uB2C8\uB2E4. Lumiverse\uAC00 \uC5F0\uACB0 \uC124\uC815\uC5D0\uC11C \uACB0\uC815\uD558\uBBC0\uB85C LumiCache\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "cache-ttl.orTurnOnWithAnIntervalUnder5Minutes": " \uB610\uB294 {p0}\uB97C \uCF1C\uACE0 \uAC04\uACA9\uC744 5\uBD84 \uBBF8\uB9CC\uC73C\uB85C \uC124\uC815\uD558\uC138\uC694.",
  "cache-ttl.cacheLasts5Minutes": "!!! \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04: 5\uBD84",
  "cache-ttl.openThisConnectionSSettingsAndSetPromptCache": "\uC774 \uC5F0\uACB0\uC758 \uC124\uC815\uC5D0\uC11C \uD504\uB86C\uD504\uD2B8 \uCE90\uC2DC TTL\uC744 1h\uB85C \uC124\uC815\uD558\uC138\uC694.{p0}",
  "cache-ttl.cacheLasts5Minutes2": "\uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04: 5\uBD84",
  "cache-ttl.openThisConnectionSSettingsAndSetTheCache": "\uC774 \uC5F0\uACB0\uC758 \uC124\uC815\uC744 \uC5F4\uACE0{p0} \uCE90\uC2DC TTL\uC744 1h\uB85C \uC124\uC815\uD558\uC138\uC694.{p1}",
  "cache-ttl.turnOnCaching": " \uCE90\uC2DC\uB97C \uCF20 \uB4A4",
  "cache-ttl.cacheMayExpireBetweenReplies": "\uC751\uB2F5 \uC0AC\uC774\uC5D0 \uCE90\uC2DC\uAC00 \uB9CC\uB8CC\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
  "cache-ttl.controlsTheHowLongYourCacheIsValidFor": "{p0}\uC5D0\uC11C \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC744 \uC815\uD558\uBA70, \uBCC0\uACBD\uC744 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.{p1}",
  "cache-ttl.reportedLifetime": " \uC54C\uB824\uC9C4 \uC720\uD6A8 \uC2DC\uAC04: {p0}.",
  "cache-ttl.keepCacheWarmIsOnAndWarmingEveryMinutes": "\uCE90\uC2DC \uC720\uC9C0\uAC00 \uCF1C\uC838 \uC788\uC73C\uBA70 {p0}\uBD84\uB9C8\uB2E4 \uAC31\uC2E0\uD569\uB2C8\uB2E4. \uC815\uC0C1 \uC791\uB3D9\uD558\uB824\uBA74 \uC81C\uACF5\uC790\uC640 \uBAA8\uB378\uC758 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC774 {p1}\uBD84\uBCF4\uB2E4 \uAE38\uC5B4\uC57C \uD569\uB2C8\uB2E4. \uBCF4\uD1B5 Google \uAC80\uC0C9\uC73C\uB85C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "cache-ttl.ifYouWantToPreventCacheTimeoutsForTurn": "{p0}\uC758 \uCE90\uC2DC \uB9CC\uB8CC\uB97C \uBC29\uC9C0\uD558\uB824\uBA74 {p1}\uB97C \uCF1C\uC138\uC694. Google\uC5D0\uC11C \uC81C\uACF5\uC790\uC640 \uBAA8\uB378\uC758 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC744 \uD655\uC778\uD558\uACE0 \uADF8\uBCF4\uB2E4 \uC9E7\uAC8C \uC720\uC9C0 \uAC04\uACA9\uC744 \uC124\uC815\uD558\uC138\uC694.",
  "cache-ttl.lumiCacheIsnTSettingYourCacheLifetime": "LumiCache\uAC00 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC744 \uC124\uC815\uD558\uC9C0 \uC54A\uACE0 \uC788\uC2B5\uB2C8\uB2E4",
  "cache-ttl.canKeepYourCacheLongerIfLumiCacheAsksBut": "{p0}\uC5D0\uC11C\uB294 LumiCache\uC758 \uC694\uCCAD\uC73C\uB85C \uCE90\uC2DC\uB97C \uB354 \uC624\uB798 \uBCF4\uAD00\uD560 \uC218 \uC788\uC9C0\uB9CC, \u2018\uAE34 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04 \uC124\uC815\u2019\uC774 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4.",
  "cache-ttl.turnThisOnInTheLumiCacheSettings": "LumiCache \uC124\uC815\uC5D0\uC11C \uC774 \uAE30\uB2A5\uC744 \uCF1C\uC138\uC694.",
  "cache-ttl.checkYourCacheLifetime": "\uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC744 \uD655\uC778\uD558\uC138\uC694",
  "cache-ttl.lumiCacheDoesnTKnowHowThisProviderCachesCache": "\uC774 \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uBC29\uC2DD\uC744 LumiCache\uAC00 \uC54C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC740 \uB9C8\uC9C0\uB9C9 \uC694\uCCAD \uC774\uD6C4 \uC81C\uACF5\uC790\uAC00 \uCE90\uC2DC\uB97C \uC0AD\uC81C\uD558\uAE30 \uC804\uAE4C\uC9C0 \uBCF4\uAD00\uD558\uB294 \uC2DC\uAC04\uC785\uB2C8\uB2E4. \uB108\uBB34 \uC9E7\uC73C\uBA74 \uBA54\uC2DC\uC9C0 \uC0AC\uC774\uC5D0 \uC7A0\uC2DC \uC26C\uB294 \uB3D9\uC548 \uCE90\uC2DC\uAC00 \uB9CC\uB8CC\uB429\uB2C8\uB2E4.",
  "cache-ttl.ifNeededSetTheCacheLifetimeHighEnoughIn": "\uD544\uC694\uD558\uB2E4\uBA74 \uD504\uB9AC\uC14B\uC758 \uC0AC\uC6A9\uC790 \uC9C0\uC815 \uC694\uCCAD \uBCF8\uBB38\uC5D0\uC11C \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC744 \uCDA9\uBD84\uD788 \uAE38\uAC8C \uC124\uC815\uD558\uC138\uC694. \uC81C\uACF5\uC790\uAC00 \uC774\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC73C\uBA74 {p0}\uB97C \uCF1C\uC138\uC694.",
  "cat-bridge.unauthorizedLumiCacheCaller": "\uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC740 LumiCache \uD638\uCD9C\uC790\uC785\uB2C8\uB2E4.",
  "cat-bridge.invalidCATCacheRequest": "CAT \uCE90\uC2DC \uC694\uCCAD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "compare.lumiCacheCannotInspectPromptsLargerThan32MillionCharacters": "LumiCache\uB294 3,200\uB9CC \uC790\uB97C \uB118\uB294 \uD504\uB86C\uD504\uD2B8\uB97C \uAC80\uC0AC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC774 \uC694\uCCAD\uC744 \uC804\uC1A1\uD558\uB824\uBA74 LumiCache \uBAA8\uB2C8\uD130\uB9C1\uC744 \uB044\uC138\uC694.",
  "compare.unresolvedConnection": "\uD655\uC778\uB418\uC9C0 \uC54A\uC740 \uC5F0\uACB0",
  "compare.firstRequestABaselineWillBeKeptAfterGeneration": "\uCCAB \uC694\uCCAD\uC785\uB2C8\uB2E4. \uC0DD\uC131\uC774 \uC131\uACF5\uC801\uC73C\uB85C \uB05D\uB098\uBA74 \uBE44\uAD50 \uAE30\uC900\uC744 \uC800\uC7A5\uD569\uB2C8\uB2E4.",
  "compare.theConnectionModelOrConnectionConfigurationChanged": "\uC5F0\uACB0, \uBAA8\uB378 \uB610\uB294 \uC5F0\uACB0 \uC124\uC815\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "compare.thePreviousPromptPrefixChangesAtMessage": "\uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC774 {p0}\uBC88\uC9F8 \uBA54\uC2DC\uC9C0({p1})\uC5D0\uC11C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "compare.thePreviousPromptPrefixIsUnchangedNewContentFollows": "\uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC740 \uADF8\uB300\uB85C\uC774\uBA70 \uB4A4\uC5D0 \uC0C8 \uB0B4\uC6A9\uC774 \uCD94\uAC00\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "compare.theAssembledPromptIsUnchanged": "\uC870\uD569\uB41C \uD504\uB86C\uD504\uD2B8\uAC00 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4.",
  "consistency.thePromptExceedsLumiCacheSRetentionLimitResetThe": "\uD504\uB86C\uD504\uD2B8\uAC00 LumiCache\uC758 \uBCF4\uAD00 \uD55C\uB3C4\uB97C \uCD08\uACFC\uD588\uC2B5\uB2C8\uB2E4. \uBE44\uAD50 \uAE30\uC900\uC744 \uCD08\uAE30\uD654\uD558\uAC70\uB098 \uBAA8\uB2C8\uD130\uB9C1\uC744 \uB044\uC138\uC694.",
  "consistency.theHostTokenCounterIsUnavailableLeaveTheToken": "\uD638\uC2A4\uD2B8\uC758 \uD1A0\uD070 \uACC4\uC0B0\uAE30\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBA54\uC2DC\uC9C0 \uAE4A\uC774\uB97C \uC0AC\uC6A9\uD558\uB824\uBA74 \uD1A0\uD070 \uD55C\uB3C4\uB97C \uBE44\uC6CC \uB450\uC138\uC694.",
  "consistency.theHostReturnedAnInvalidTokenCount": "\uD638\uC2A4\uD2B8\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC740 \uD1A0\uD070 \uC218\uB97C \uBC18\uD658\uD588\uC2B5\uB2C8\uB2E4.",
  "consistency.forceCacheConsistencyNeedsSourceMessageIDsDisableIt": "\uCE90\uC2DC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\uC5D0\uB294 \uC6D0\uBCF8 \uBA54\uC2DC\uC9C0 ID\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uB2E4\uB978 \uD655\uC7A5\uC774 \uB300\uD654 \uAE30\uB85D\uC758 \uC2DD\uBCC4 \uC815\uBCF4\uB97C \uC81C\uAC70\uD55C \uD504\uB86C\uD504\uD2B8\uC5D0\uC11C\uB294 \uC774 \uAE30\uB2A5\uC744 \uB044\uC138\uC694.",
  "consistency.forceCacheConsistencyCannotOrderNewHistoryWithoutSource": "\uC6D0\uBCF8 \uC778\uB371\uC2A4\uAC00 \uC5C6\uC5B4 \uCE90\uC2DC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\uAC00 \uC0C8 \uB300\uD654 \uAE30\uB85D\uC758 \uC21C\uC11C\uB97C \uC815\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diff-engine.thisMessageExceedsTwoMillionDisplayFragmentsSplitIt": "\uC774 \uBA54\uC2DC\uC9C0\uB294 \uD45C\uC2DC \uC870\uAC01 200\uB9CC \uAC1C\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uCC28\uC774\uB97C \uD655\uC778\uD558\uB824\uBA74 \uD504\uB86C\uD504\uD2B8 \uBA54\uC2DC\uC9C0\uB97C \uB354 \uC791\uAC8C \uB098\uB204\uC138\uC694.",
  "diff-engine.thisLargeChangedRegionIsShownAsAReplacement": "\uC0C1\uC138 \uBE44\uAD50\uC758 \uC791\uC5C5 \uD55C\uB3C4\uC5D0 \uB3C4\uB2EC\uD574 \uC774 \uD070 \uBCC0\uACBD \uC601\uC5ED\uC744 \uD1B5\uC9F8\uB85C \uAD50\uCCB4\uB41C \uAC83\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uBAA8\uB4E0 \uD14D\uC2A4\uD2B8\uB294 \uD398\uC774\uC9C0\uBCC4\uB85C \uD655\uC778\uD560 \uC218 \uC788\uC73C\uBA70, \uC774 \uC601\uC5ED\uC5D0\uC11C \uBC14\uB00C\uC9C0 \uC54A\uC740 \uD14D\uC2A4\uD2B8\uAC00 \uC591\uCABD\uC5D0 \uB098\uD0C0\uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "diff-engine.invalidDiffPageSize": "\uCC28\uC774 \uD398\uC774\uC9C0 \uD06C\uAE30\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diff-engine.invalidDiffPage": "\uCC28\uC774 \uD398\uC774\uC9C0\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diff-engine.thisContextSectionIsUnavailable": "\uC774 \uC8FC\uBCC0 \uB0B4\uC6A9 \uAD6C\uAC04\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diff-engine.thisDiffPageIsOutsideTheAvailableRange": "\uCC28\uC774 \uD398\uC774\uC9C0\uAC00 \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uBC94\uC704\uB97C \uBC97\uC5B4\uB0AC\uC2B5\uB2C8\uB2E4.",
  "frontend.lumiCache": "LumiCache (\uD55C\uAD6D\uC5B4)",
  "frontend.cache": "\uCE90\uC2DC",
  "frontend.cacheHealthAndPromptDiffs": "\uCE90\uC2DC \uC0C1\uD0DC \uC810\uAC80\uACFC \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4) \uBCC0\uACBD \uBE44\uAD50",
  "frontend.health": "\uC0C1\uD0DC \uC810\uAC80",
  "frontend.simulation": "\uC2DC\uBBAC\uB808\uC774\uC158",
  "frontend.cacheDiff": "\uCE90\uC2DC \uCC28\uC774",
  "frontend.cacheSettings": "\uCE90\uC2DC \uC124\uC815",
  "frontend.resetComparison": "\uBE44\uAD50 \uAE30\uC900 \uCD08\uAE30\uD654",
  "frontend.useTheNextSuccessfulRequestAsANewBaseline": "\uB2E4\uC74C \uC131\uACF5\uD55C \uC694\uCCAD\uC744 \uC0C8 \uBE44\uAD50 \uAE30\uC900\uC73C\uB85C \uC0AC\uC6A9\uD569\uB2C8\uB2E4",
  "frontend.withinYourTailTolerance": "\uB05D\uBD80\uBD84\uC758 \uBCC0\uACBD \uD5C8\uC6A9 \uBC94\uC704 \uB0B4",
  "frontend.priorPromptContentRestored": "\uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uB0B4\uC6A9 \uBCF5\uC6D0\uB428",
  "frontend.scheduledRefresh": "\uC608\uC57D \uAC31\uC2E0",
  "frontend.startingAFrozenBaseline": "\uACE0\uC815\uD560 \uBE44\uAD50 \uAE30\uC900 \uC124\uC815 \uC911",
  "frontend.restored": "{p0}\uAC1C \uBCF5\uC6D0",
  "frontend.moved": "{p0}\uAC1C \uC774\uB3D9",
  "frontend.estimatedTokens": "\uCD94\uC815 \uD1A0\uD070 \uC218",
  "frontend.sendingIsPaused": "\uC804\uC1A1\uC774 \uC77C\uC2DC \uC815\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
  "frontend.awaitingReviewInTheSendingBrowser": "\uC804\uC1A1\uC744 \uC2DC\uC791\uD55C \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uAC80\uD1A0 \uB300\uAE30 \uC911",
  "frontend.connectionOrModelChanged": "\uC5F0\uACB0 \uB610\uB294 \uBAA8\uB378 \uBCC0\uACBD\uB428",
  "frontend.ofThePreviousPrefixMatches": "\uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC758 {p0}% \uC77C\uCE58",
  "frontend.matchingCharactersUnchangedMessages": "\uC77C\uCE58\uD558\uB294 \uBB38\uC790 {p0}\uC790 \xB7 \uBCC0\uACBD \uC5C6\uB294 \uBA54\uC2DC\uC9C0 {p1}\uAC1C",
  "frontend.connectionChangeAndText": "\uC5F0\uACB0 \uBCC0\uACBD \uBC0F \uD14D\uC2A4\uD2B8",
  "frontend.allChangesAsText": "\uBAA8\uB4E0 \uBCC0\uACBD\uC744 \uD14D\uC2A4\uD2B8\uB85C \uBCF4\uAE30",
  "frontend.cancelSend": "\uC804\uC1A1 \uCDE8\uC18C",
  "frontend.sendAnyway": "\uADF8\uB798\uB3C4 \uC804\uC1A1",
  "frontend.reviewBy": "\uAC80\uD1A0 \uAE30\uD55C: {p0}",
  "frontend.useTheBrowserSessionThatStartedThisRequest": "\uC774 \uC694\uCCAD\uC744 \uC2DC\uC791\uD55C \uBE0C\uB77C\uC6B0\uC800 \uC138\uC158\uC5D0\uC11C \uAC80\uD1A0\uD558\uC138\uC694.",
  "frontend.loading": "\uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "frontend.monitoringIsOff": "\uBAA8\uB2C8\uD130\uB9C1 \uAEBC\uC9D0",
  "frontend.readyForCacheComparison": "\uCE90\uC2DC \uBE44\uAD50 \uC900\uBE44 \uC644\uB8CC",
  "frontend.openAChat": "\uCC44\uD305\uC744 \uC5EC\uC138\uC694",
  "frontend.sendAReplyToInspectTheCacheDiff": "\uC751\uB2F5\uC744 \uC0DD\uC131\uD558\uBA74 \uCE90\uC2DC \uCC28\uC774\uB97C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "frontend.openAChatToInspectItsCacheDiff": "\uCE90\uC2DC \uCC28\uC774\uB97C \uD655\uC778\uD558\uB824\uBA74 \uCC44\uD305\uC744 \uC5EC\uC138\uC694.",
  "frontend.cacheKeptPromptUnchanged": "\uCE90\uC2DC \uC720\uC9C0: \uD504\uB86C\uD504\uD2B8 \uBCC0\uACBD \uC5C6\uC74C",
  "frontend.cacheKeptOnlyNewTextAtTheEnd": "\uCE90\uC2DC \uC720\uC9C0: \uB05D\uC5D0 \uC0C8 \uD14D\uC2A4\uD2B8\uB9CC \uCD94\uAC00\uB428",
  "frontend.cacheBreaksConnectionOrModelChanged": "\uCE90\uC2DC \uAE68\uC9D0: \uC5F0\uACB0 \uB610\uB294 \uBAA8\uB378 \uBCC0\uACBD",
  "frontend.changesInsideYourAllowedTail": "\uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uB0B4 \uBCC0\uACBD",
  "frontend.cacheBreaks": "\uCE90\uC2DC \uAE68\uC9D0",
  "frontend.cacheBreaksAtMessage": "{p0}\uBC88\uC9F8 \uBA54\uC2DC\uC9C0\uC5D0\uC11C \uCE90\uC2DC \uAE68\uC9D0",
  "frontend.waitingForYourReview": "\uAC80\uD1A0 \uB300\uAE30 \uC911",
  "frontend.generating": "\uC0DD\uC131 \uC911\u2026",
  "frontend.replyFinished": "\uC751\uB2F5 \uC644\uB8CC",
  "frontend.sendCancelled": "\uC804\uC1A1 \uCDE8\uC18C\uB428",
  "frontend.generationStopped": "\uC0DD\uC131 \uC911\uC9C0\uB428",
  "frontend.refreshCacheDiff": "\uCE90\uC2DC \uCC28\uC774 \uC0C8\uB85C\uACE0\uCE68",
  "frontend.reviewPromptChanges": "\uD504\uB86C\uD504\uD2B8 \uBCC0\uACBD \uAC80\uD1A0",
  "frontend.connectionLostPausedSendsRemainBlocked": "\uC5F0\uACB0\uC774 \uB04A\uACBC\uC2B5\uB2C8\uB2E4. \uC77C\uC2DC \uC815\uC9C0\uB41C \uC804\uC1A1\uC740 \uACC4\uC18D \uCC28\uB2E8\uB429\uB2C8\uB2E4.",
  "guard.lumiCacheSActivePromptMemoryIsFullFinishOr": "LumiCache\uC758 \uD65C\uC131 \uD504\uB86C\uD504\uD2B8 \uBA54\uBAA8\uB9AC\uAC00 \uAC00\uB4DD \uCC3C\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uC0DD\uC131\uC744 \uC644\uB8CC\uD558\uAC70\uB098 \uC911\uC9C0\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "guard.lumiCacheIsInspectingTooManyChatsFinishAPending": "LumiCache\uAC00 \uAC80\uC0AC \uC911\uC778 \uCC44\uD305\uC774 \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 \uB300\uAE30 \uC911\uC778 \uC0DD\uC131\uC744 \uB9C8\uCE58\uC138\uC694.",
  "guard.finishOrStopThisGenerationBeforeClearingItsBaseline": "\uC774 \uC0DD\uC131\uC744 \uC644\uB8CC\uD558\uAC70\uB098 \uC911\uC9C0\uD55C \uB4A4 \uBE44\uAD50 \uAE30\uC900\uC744 \uCD08\uAE30\uD654\uD558\uC138\uC694.",
  "guard.thisReviewExpiredOrBelongsToAnotherBrowserSession": "\uC774 \uAC80\uD1A0\uAC00 \uB9CC\uB8CC\uB418\uC5C8\uAC70\uB098 \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800 \uC138\uC158\uC758 \uAC80\uD1A0\uC785\uB2C8\uB2E4.",
  "guard.lumiCacheIsAlreadyInspectingAGenerationInThisChat": "LumiCache\uAC00 \uC774 \uCC44\uD305\uC758 \uC0DD\uC131\uC744 \uC774\uBBF8 \uAC80\uC0AC \uC911\uC785\uB2C8\uB2E4. \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9AC\uAC70\uB098 \uBA3C\uC800 \uC911\uC9C0\uD558\uC138\uC694.",
  "guard.lumiCacheCancelledThisRequestBeforeSending": "LumiCache\uAC00 \uC804\uC1A1 \uC804\uC5D0 \uC774 \uC694\uCCAD\uC744 \uCDE8\uC18C\uD588\uC2B5\uB2C8\uB2E4.",
  "guard.generationStoppedWhileReviewingThePrompt": "\uD504\uB86C\uD504\uD2B8 \uAC80\uD1A0 \uC911\uC5D0 \uC0DD\uC131\uC774 \uC911\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "guard.lumiCacheReviewExpiredRetrySendingToReviewItAgain": "LumiCache \uAC80\uD1A0 \uC2DC\uAC04\uC774 \uB9CC\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC804\uC1A1\uD574 \uAC80\uD1A0\uD558\uC138\uC694.",
  "guard.cacheHasBeenBrokenAtDepth": "\uAE4A\uC774 {p0}\uC5D0\uC11C \uCE90\uC2DC \uAE68\uC9D0!",
  "guard.tokensWillBeRecached": "{p0}\uD1A0\uD070\uC744 \uB2E4\uC2DC \uCE90\uC2DC\uD569\uB2C8\uB2E4 \uD83D\uDCB8.",
  "guard.gracefullyReCachingTokens": "{p0}\uD1A0\uD070\uC744 \uC0C8\uB85C \uCE90\uC2DC\uD569\uB2C8\uB2E4 \uD83D\uDC96.",
  "guard.theModelOrConnectionChanged": "\uBAA8\uB378 \uB610\uB294 \uC5F0\uACB0\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "guard.thePromptChangedAtDepth": "\uAE4A\uC774 {p0}\uC5D0\uC11C \uD504\uB86C\uD504\uD2B8\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "guard.thePromptDidnTChangeSoTheCacheLikely": "\uD504\uB86C\uD504\uD2B8\uAC00 \uBC14\uB00C\uC9C0 \uC54A\uC558\uC73C\uBBC0\uB85C \uCE90\uC2DC\uAC00 \uB9CC\uB8CC\uB41C \uAC83\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4.",
  "guard.cacheMissTokens": "\uCE90\uC2DC \uBBF8\uC2A4: {p0}\uD1A0\uD070",
  "guard.theProviderReadOfCachedTokens": "\uC81C\uACF5\uC790\uAC00 \uCE90\uC2DC\uB41C {p1}\uD1A0\uD070 \uC911 {p0}\uD1A0\uD070\uC744 \uC77D\uC5C8\uC2B5\uB2C8\uB2E4. {p2}",
  "health.analyze.context": "\uCEE8\uD14D\uC2A4\uD2B8",
  "health.analyze.turnOnCacheFriendlyModeInLumiBooksToKeep": "\uB300\uD654 \uAE30\uB85D\uC774 \uB118\uCE58\uC9C0 \uC54A\uB3C4\uB85D LumiBooks\uC5D0\uC11C \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uB97C \uCF1C\uC138\uC694.",
  "health.analyze.promptExceedsTheContextBudget": "\uD504\uB86C\uD504\uD2B8\uAC00 \uCEE8\uD14D\uC2A4\uD2B8 \uC608\uC0B0\uC744 \uCD08\uACFC\uD588\uC2B5\uB2C8\uB2E4",
  "health.analyze.fixedPromptTokensInputBudget": "\uACE0\uC815 \uD504\uB86C\uD504\uD2B8: {p0}\uD1A0\uD070. \uC785\uB825 \uC608\uC0B0: {p1}\uD1A0\uD070.",
  "health.analyze.historyIsBeingClipped": "\uB300\uD654 \uAE30\uB85D\uC774 \uC798\uB9AC\uACE0 \uC788\uC2B5\uB2C8\uB2E4",
  "health.analyze.earlierMessagesAreExcludedFromThePrompt": "\uC774\uC804 \uBA54\uC2DC\uC9C0 {p0}\uAC1C\uAC00 \uD504\uB86C\uD504\uD2B8\uC5D0\uC11C \uC81C\uC678\uB429\uB2C8\uB2E4.",
  "health.analyze.contextIsFull": "\uCEE8\uD14D\uC2A4\uD2B8\uAC00 \uAC00\uB4DD \uCC3C\uC2B5\uB2C8\uB2E4",
  "health.analyze.thereIsNoRoomForAnotherTurnWithoutClipping": "\uB300\uD654 \uAE30\uB85D\uC744 \uC790\uB974\uC9C0 \uC54A\uACE0\uB294 \uB2E4\uC74C \uD134\uC744 \uCD94\uAC00\uD560 \uACF5\uAC04\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "health.analyze.presetBlock": "\uD504\uB9AC\uC14B \uBE14\uB85D \u201C{p0}\u201D",
  "health.analyze.forSomeGenerationTypes": "\uC77C\uBD80 \uC0DD\uC131 \uC720\uD615\uC5D0\uC11C",
  "health.analyze.loreEntry": "\uB85C\uC5B4 \uD56D\uBAA9 \u201C{p0}\u201D",
  "health.analyze.whenItActivates": "\uD65C\uC131\uD654\uB420 \uB54C",
  "health.analyze.regex": "\uC815\uADDC\uC2DD \u201C{p0}\u201D",
  "health.analyze.whenItMatches": "\uC77C\uCE58\uD560 \uB54C",
  "health.analyze.character": "\uCE90\uB9AD\uD130 {p0}",
  "health.analyze.message": "\uBA54\uC2DC\uC9C0 {p0}",
  "health.analyze.writesAChangingValueToSoAnythingCheckingOr": "{p0}\uC5D0\uC11C \u201C{p1}\u201D\uC5D0 \uBCC0\uD558\uB294 \uAC12\uC744 \uAE30\uB85D\uD558\uBBC0\uB85C, \uC774 \uAC12\uC744 \uD655\uC778\uD558\uAC70\uB098 \uC77D\uB294 \uB0B4\uC6A9\uB3C4 \uBC14\uB014 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.analyze.onlyRunsAndItSetsSoAnythingCheckingOr": "{p0}\uC740(\uB294) {p1}\uC5D0\uB9CC \uC2E4\uD589\uB418\uC5B4 \u201C{p2}\u201D\uC744(\uB97C) \uC124\uC815\uD558\uBBC0\uB85C, \uC774 \uAC12\uC744 \uD655\uC778\uD558\uAC70\uB098 \uC77D\uB294 \uB0B4\uC6A9\uB3C4 \uBC14\uB014 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.analyze.to": "{p0}(\u201C{p1}\u201D\uB85C \uC124\uC815)",
  "health.analyze.preset": "\uD504\uB9AC\uC14B: {p0} / {p1}",
  "health.analyze.preset2": "\uD504\uB9AC\uC14B \xB7 {p0}",
  "health.analyze.depth": "\uAE4A\uC774 {p0}",
  "health.analyze.thisInstructionFollowsItsConfiguredPositionInChatHistory": "\uC774 \uC9C0\uC2DC\uBB38\uC740 \uB300\uD654 \uAE30\uB85D\uC5D0\uC11C \uC124\uC815\uB41C \uC704\uCE58\uB97C \uB530\uB77C \uC774\uB3D9\uD569\uB2C8\uB2E4.",
  "health.analyze.comparedWithYourAcceptableDepthAndOptionalHistoryToken": "\uD5C8\uC6A9 \uAE4A\uC774 \uBC0F \uC120\uD0DD\uC801\uC73C\uB85C \uC124\uC815\uD55C \uB300\uD654 \uAE30\uB85D \uD1A0\uD070 \uD55C\uB3C4\uC640 \uBE44\uAD50\uD569\uB2C8\uB2E4.",
  "health.analyze.lore": "{p0} \uB85C\uC5B4: {p1} / {p2}",
  "health.analyze.vectorActivation": "\uBCA1\uD130 \uAE30\uBC18 \uD65C\uC131\uD654",
  "health.analyze.keywordActivation": "\uD0A4\uC6CC\uB4DC \uAE30\uBC18 \uD65C\uC131\uD654",
  "health.analyze.thisEntryEntersOrLeavesThePromptAsVector": "\uBCA1\uD130 \uAC80\uC0C9 \uACB0\uACFC\uAC00 \uB2EC\uB77C\uC9C0\uBA74 \uC774 \uD56D\uBAA9\uC774 \uD504\uB86C\uD504\uD2B8\uC5D0 \uB4E4\uC5B4\uC624\uAC70\uB098 \uBE60\uC9D1\uB2C8\uB2E4.",
  "health.analyze.thisEntryEntersOrLeavesThePromptAsKeyword": "\uD0A4\uC6CC\uB4DC \uC77C\uCE58 \uACB0\uACFC\uAC00 \uB2EC\uB77C\uC9C0\uBA74 \uC774 \uD56D\uBAA9\uC774 \uD504\uB86C\uD504\uD2B8\uC5D0 \uB4E4\uC5B4\uC624\uAC70\uB098 \uBE60\uC9D1\uB2C8\uB2E4.",
  "health.analyze.useConstantActivationForLoreThatShouldStayIn": "\uCE90\uC2DC\uD560 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC5D0 \uC720\uC9C0\uD560 \uB85C\uC5B4\uB294 \uC0C1\uC2DC \uD65C\uC131\uD654\uB85C \uC124\uC815\uD558\uC138\uC694.",
  "health.analyze.activationChance": "\uD65C\uC131\uD654 \uD655\uB960: {p0}%",
  "health.analyze.worldInfo": "\uC6D4\uB4DC \uC815\uBCF4 \xB7 {p0}",
  "health.analyze.thisLoreEntryFollowsItsConfiguredPositionInChat": "\uC774 \uB85C\uC5B4 \uD56D\uBAA9\uC740 \uB300\uD654 \uAE30\uB85D\uC5D0\uC11C \uC124\uC815\uB41C \uC704\uCE58\uB97C \uB530\uB77C \uC774\uB3D9\uD569\uB2C8\uB2E4.",
  "health.analyze.postHistoryInstructions": "\uB300\uD654 \uAE30\uB85D \uB4A4 \uC9C0\uC2DC\uBB38",
  "health.analyze.character2": "\uCE90\uB9AD\uD130: {p0} / {p1}",
  "health.analyze.persona": "\uD398\uB974\uC18C\uB098: {p0}",
  "health.analyze.description": "\uC124\uBA85",
  "health.analyze.message2": "\uBA54\uC2DC\uC9C0 {p0} \xB7 {p1}",
  "health.analyze.you": "\uC0AC\uC6A9\uC790",
  "health.analyze.assistant": "\uC5B4\uC2DC\uC2A4\uD134\uD2B8",
  "health.analyze.history": "\uB300\uD654 \uAE30\uB85D: {p0}",
  "health.analyze.literalDataNeedsRuntimeInspection": "\uB9AC\uD130\uB7F4 \uB370\uC774\uD130\uB294 \uC2E4\uD589 \uC2DC \uD655\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4",
  "health.analyze.thisMessageExceedsTheLiteralDataInspectionBudget": "\uC774 \uBA54\uC2DC\uC9C0\uB294 \uB9AC\uD130\uB7F4 \uB370\uC774\uD130 \uAC80\uC0AC \uD55C\uB3C4\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4.",
  "health.analyze.inspectItsAssembledOutputInSimulationOrTheCache": "\uC2DC\uBBAC\uB808\uC774\uC158 \uB610\uB294 \uCE90\uC2DC \uCC28\uC774\uC5D0\uC11C \uC870\uD569\uB41C \uCD9C\uB825\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "health.analyze.promptCachingIsOff": "\uD504\uB86C\uD504\uD2B8 \uCE90\uC2DC\uAC00 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4",
  "health.analyze.connection": "\uC5F0\uACB0",
  "health.analyze.cachingIsDisabledForThisAnthropicConnection": "\uC774 Anthropic \uC5F0\uACB0\uC5D0\uC11C \uCE90\uC2DC\uAC00 \uBE44\uD65C\uC131\uD654\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.analyze.enablePromptCachingInItsConnectionSettings": "\uC5F0\uACB0 \uC124\uC815\uC5D0\uC11C \uD504\uB86C\uD504\uD2B8 \uCE90\uC2DC\uB97C \uCF1C\uC138\uC694.",
  "health.analyze.loreBudget": "\uB85C\uC5B4 \uC608\uC0B0",
  "health.analyze.activatedLoreExceedsItsBudget": "\uD65C\uC131\uD654\uB41C \uB85C\uC5B4\uAC00 \uC608\uC0B0\uC744 \uCD08\uACFC\uD569\uB2C8\uB2E4",
  "health.analyze.activatedEntriesWereExcluded": "\uD65C\uC131\uD654\uB41C \uD56D\uBAA9 {p0}\uAC1C\uAC00 \uC81C\uC678\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "health.analyze.reviewTheWorldInfoTokenBudgetAndCompetingEntries": "\uC6D4\uB4DC \uC815\uBCF4 \uD1A0\uD070 \uC608\uC0B0\uACFC \uACBD\uC7C1\uD558\uB294 \uD56D\uBAA9\uB4E4\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "health.analyze.noPreset": "\uD504\uB9AC\uC14B \uC5C6\uC74C",
  "health.composition.narrativeStyles": "\uC11C\uC0AC \uC2A4\uD0C0\uC77C",
  "health.composition.loomUtilities": "Loom \uC720\uD2F8\uB9AC\uD2F0",
  "health.composition.retrofits": "\uAC1C\uC870",
  "health.composition.loomItem": "Loom \uD56D\uBAA9",
  "health.composition.compose": "\uAD6C\uC131",
  "health.composition.composeSettingsUnavailable": "\uAD6C\uC131 \uC124\uC815\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
  "health.composition.thisCheckCouldNotReadTheComposeConfiguration": "\uC774 \uC810\uAC80\uC5D0\uC11C \uAD6C\uC131 \uC124\uC815\uC744 \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "health.composition.refreshHealthInAConnectedLumiverseBrowser": "\uC5F0\uACB0\uB41C Lumiverse \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC0C1\uD0DC \uC810\uAC80\uC744 \uC0C8\uB85C\uACE0\uCE68\uD558\uC138\uC694.",
  "health.composition.contextFilters": "\uCEE8\uD14D\uC2A4\uD2B8 \uD544\uD130",
  "health.composition.changesOlderMessages": "\uC774\uC804 \uBA54\uC2DC\uC9C0\uB97C \uBCC0\uACBD\uD569\uB2C8\uB2E4",
  "health.composition.disableTheMovingDepthFilterToKeepEarlierPrompt": "\uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uD14D\uC2A4\uD2B8\uB97C \uC77C\uC815\uD558\uAC8C \uC720\uC9C0\uD558\uB824\uBA74 \uAE4A\uC774\uC5D0 \uB530\uB77C \uC774\uB3D9\uD558\uB294 \uD544\uD130\uB97C \uB044\uC138\uC694.",
  "health.composition.hTMLTags": "HTML \uD0DC\uADF8",
  "health.composition.detailsBlocks": "\uC811\uAE30 \uBE14\uB85D",
  "health.composition.loomTags": "Loom \uD0DC\uADF8",
  "health.composition.messagesAreTreatedDifferentlyAsTheyLeaveTheRecent": "\uBA54\uC2DC\uC9C0\uAC00 \uCD5C\uADFC \uBA54\uC2DC\uC9C0 \uBC94\uC704\uB97C \uBC97\uC5B4\uB098\uBA74 \uCC98\uB9AC \uBC29\uC2DD\uC774 \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.composition.keepInLastMessages": "\uCD5C\uADFC \uBA54\uC2DC\uC9C0 {p0}\uAC1C\uC5D0 \uC720\uC9C0",
  "health.composition.keepOnlyMatchingContent": "\uC77C\uCE58\uD558\uB294 \uB0B4\uC6A9\uB9CC \uC720\uC9C0",
  "health.composition.stripMatchingContent": "\uC77C\uCE58\uD558\uB294 \uB0B4\uC6A9 \uC81C\uAC70",
  "health.composition.fontTags": "\uAE00\uAF34 \uD0DC\uADF8",
  "health.composition.fontTagsAreRemovedWhenAMessageLeavesThe": "\uBA54\uC2DC\uC9C0\uAC00 \uCD5C\uADFC \uBA54\uC2DC\uC9C0 \uBC94\uC704\uB97C \uBC97\uC5B4\uB098\uBA74 \uAE00\uAF34 \uD0DC\uADF8\uAC00 \uC81C\uAC70\uB429\uB2C8\uB2E4.",
  "health.composition.theContainingLoomSelectionIsConditional": "\uD574\uB2F9 Loom \uC120\uD0DD \uD56D\uBAA9\uC740 \uC870\uAC74\uC5D0 \uB530\uB77C \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "health.composition.compose2": "\uAD6C\uC131: {p0} / {p1}",
  "health.composition.sovereignHand": "Sovereign Hand",
  "health.composition.coPilotPrompt": "\uCF54\uD30C\uC77C\uB7FF \uD504\uB86C\uD504\uD2B8",
  "health.composition.continuationPrompt": "\uACC4\uC18D \uC4F0\uAE30 \uD504\uB86C\uD504\uD2B8",
  "health.composition.changesWithTheCurrentTurn": "\uD604\uC7AC \uD134\uC5D0 \uB530\uB77C \uBCC0\uACBD\uB429\uB2C8\uB2E4",
  "health.composition.thisEnabledComposePromptChangesWithTheLatestSpeaker": "\uCF1C\uC838 \uC788\uB294 \uC774 \uAD6C\uC131 \uD504\uB86C\uD504\uD2B8\uB294 \uCD5C\uADFC \uBC1C\uD654\uC790 \uB610\uB294 \uC0AC\uC6A9\uC790 \uC9C0\uC2DC\uC5D0 \uB530\uB77C \uBC14\uB01D\uB2C8\uB2E4.",
  "health.composition.keepTheChangingDirectiveAfterTheStablePrefix": "\uBC14\uB00C\uB294 \uC9C0\uC2DC\uB294 \uC548\uC815\uC801\uC778 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4) \uB4A4\uC5D0 \uB450\uC138\uC694.",
  "health.composition.someLoomContentWasNotInspected": "\uC77C\uBD80 Loom \uB0B4\uC6A9\uC744 \uAC80\uC0AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
  "health.composition.selectedLoomContentExceedsThe200ItemOr2": "\uC120\uD0DD\uD55C Loom \uB0B4\uC6A9\uC774 \uD56D\uBAA9 200\uAC1C \uB610\uB294 200\uB9CC \uC790\uC758 \uAC80\uC0AC \uD55C\uB3C4\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4.",
  "health.composition.useSimulationAndTheCacheDiffForTheRemaining": "\uB098\uBA38\uC9C0 \uB0B4\uC6A9\uC740 \uC2DC\uBBAC\uB808\uC774\uC158\uACFC \uCE90\uC2DC \uCC28\uC774\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.",
  "health.copy.theSourceChatChangedDuringSimulationSetupRetryWith": "\uC2DC\uBBAC\uB808\uC774\uC158 \uC900\uBE44 \uC911\uC5D0 \uC6D0\uBCF8 \uCC44\uD305\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 \uB300\uD654 \uAE30\uB85D\uC73C\uB85C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "health.copy.simulationCurrentlyRequiresACharacterChatCacheHealthChecks": "\uD604\uC7AC \uC2DC\uBBAC\uB808\uC774\uC158\uC740 \uCE90\uB9AD\uD130 \uCC44\uD305\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uCE90\uC2DC \uC0C1\uD0DC \uC810\uAC80\uC740 \uC784\uC2DC \uCC44\uD305\uC5D0\uC11C\uB3C4 \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.depth.historyMessagesTokensBehindThisPosition": "\uC774 \uC704\uCE58 \uB4A4\uC5D0 \uB300\uD654 \uAE30\uB85D {p0}\uAC1C \xB7 {p1}{p2}\uD1A0\uD070\uC774 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.depth.approximately": "\uC57D ",
  "health.depth.theHostDidNotExposeEnoughHistoryPlacementData": "\uD638\uC2A4\uD2B8\uAC00 \uC774 \uD1A0\uD070 \uD55C\uB3C4\uB97C \uD655\uC778\uD558\uB294 \uB370 \uD544\uC694\uD55C \uB300\uD654 \uAE30\uB85D \uC704\uCE58 \uC815\uBCF4\uB97C \uCDA9\uBD84\uD788 \uC81C\uACF5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.depth.outsideYourAllowedTailForceConsistencyCanMoveIt": "\uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84\uC744 \uBC97\uC5B4\uB0A9\uB2C8\uB2E4. \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0\uB85C \uB9E8 \uB05D\uC774\uB098 \uD5C8\uC6A9 \uACBD\uACC4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.depth.withinYourConfiguredToleranceThisIsNotAGuarantee": "\uC124\uC815\uD55C \uD5C8\uC6A9 \uBC94\uC704 \uB0B4\uC785\uB2C8\uB2E4. \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC801\uC911\uC744 \uBCF4\uC7A5\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "health.macro-analysis.onlyChangesIfYouChangeThisChatOrYour": "{{{p0}}}\uC740(\uB294) \uC774 \uCC44\uD305\uC774\uB098 \uC124\uC815\uC744 \uC9C1\uC811 \uBC14\uAFC0 \uB54C\uB9CC \uBCC0\uACBD\uB429\uB2C8\uB2E4.",
  "health.macro-analysis.isAPresetSettingCurrently": "\u201C{p0}\u201D\uC740(\uB294) \uD504\uB9AC\uC14B \uC124\uC815\uC774\uBA70, \uD604\uC7AC \uAC12\uC740 \u201C{p1}\u201D\uC785\uB2C8\uB2E4.",
  "health.macro-analysis.isSetBy": "\u201C{p0}\u201D\uC740(\uB294) {p1}\uC5D0\uC11C \uC124\uC815\uD569\uB2C8\uB2E4.",
  "health.macro-analysis.and": " \uBC0F ",
  "health.macro-analysis.isCurrently": "\u201C{p0}\u201D\uC758 \uD604\uC7AC \uAC12\uC740 \u201C{p1}\u201D\uC785\uB2C8\uB2E4.",
  "health.macro-analysis.nothingLumiCacheCanSeeSetsSoItChangesOnly": "LumiCache\uAC00 \uD655\uC778\uD560 \uC218 \uC788\uB294 \uBC94\uC704\uC5D0\uC11C\uB294 \u201C{p0}\u201D\uC744(\uB97C) \uC124\uC815\uD558\uB294 \uACF3\uC774 \uC5C6\uC73C\uBBC0\uB85C, \uC0AC\uC6A9\uC790\uB098 \uD655\uC7A5\uC774 \uBC14\uAFC0 \uB54C\uB9CC \uBCC0\uACBD\uB429\uB2C8\uB2E4.",
  "health.macro-analysis.recursiveMacroReference": "\uC7AC\uADC0\uC801\uC778 \uB9E4\uD06C\uB85C \uCC38\uC870\uC785\uB2C8\uB2E4.",
  "health.macro-analysis.executionDependsOn": "\uC2E4\uD589 \uC5EC\uBD80\uAC00 {p0}\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4",
  "health.macro-analysis.theSelectedBranchDependsOnARuntimeValue": "\uC120\uD0DD\uB418\uB294 \uBD84\uAE30\uAC00 \uC2E4\uD589 \uC2DC\uC810\uC758 \uAC12\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.thisConditionalChecksAValueThatCanChangeSo": "\uC774 \uC870\uAC74\uBB38\uC740 \uBC14\uB014 \uC218 \uC788\uB294 \uAC12\uC744 \uD655\uC778\uD558\uBBC0\uB85C \uC120\uD0DD\uD558\uB294 \uD14D\uC2A4\uD2B8\uB3C4 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.macro-analysis.aChangingValueControlsThisConditionalItsEffectDepends": "\uBCC0\uD558\uB294 \uAC12\uC774 \uC774 \uC870\uAC74\uBB38\uC744 \uC81C\uC5B4\uD569\uB2C8\uB2E4. \uC601\uD5A5\uC740 \uC120\uD0DD\uB41C \uBD84\uAE30\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.theComputedValueIsStoredInAVariableLater": "\uACC4\uC0B0\uB41C \uAC12\uC774 \uBCC0\uC218\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4. \uC774\uD6C4 \uD504\uB86C\uD504\uD2B8\uC5D0\uC11C \uC5B4\uB5BB\uAC8C \uC4F0\uC774\uB294\uC9C0\uC5D0 \uB530\uB77C \uC601\uD5A5\uC774 \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.thisChangesAVariableEachTimeItRunsAnd": "\uC2E4\uD589\uD560 \uB54C\uB9C8\uB2E4 \uBCC0\uC218\uB97C \uBC14\uAFB8\uACE0 \uC0C8 \uAC12\uC744 \uCD9C\uB825\uD569\uB2C8\uB2E4.",
  "health.macro-analysis.thisOperationChangesAVariableAndEmitsItsNew": "\uC774 \uC5F0\uC0B0\uC740 \uBCC0\uC218\uB97C \uBC14\uAFB8\uACE0 \uC0C8 \uAC12\uC744 \uCD9C\uB825\uD569\uB2C8\uB2E4.",
  "health.macro-analysis.thisOperationChangesAVariableLaterPromptUseDetermines": "\uC774 \uC5F0\uC0B0\uC740 \uBCC0\uC218\uB97C \uBC14\uAFC9\uB2C8\uB2E4. \uC774\uD6C4 \uD504\uB86C\uD504\uD2B8\uC5D0\uC11C \uC5B4\uB5BB\uAC8C \uC4F0\uC774\uB294\uC9C0\uC5D0 \uB530\uB77C \uC601\uD5A5\uC774 \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.thisFollowsWhicheverPlayerIsTakingTheTurn": "\uD604\uC7AC \uD134\uC744 \uC9C4\uD589\uD558\uB294 \uD50C\uB808\uC774\uC5B4\uC5D0 \uB530\uB77C \uBC14\uB01D\uB2C8\uB2E4.",
  "health.macro-analysis.thisFollowsWhicheverCharacterIsTakingTheTurn": "\uD604\uC7AC \uD134\uC744 \uC9C4\uD589\uD558\uB294 \uCE90\uB9AD\uD130\uC5D0 \uB530\uB77C \uBC14\uB01D\uB2C8\uB2E4.",
  "health.macro-analysis.thisGroupChatSwapsCharacterCardsSoThisFollows": "\uC774 \uADF8\uB8F9 \uCC44\uD305\uC740 \uCE90\uB9AD\uD130 \uCE74\uB4DC\uB97C \uAD50\uCCB4\uD558\uBBC0\uB85C \uD604\uC7AC \uC120\uD0DD\uB41C \uCE90\uB9AD\uD130\uC5D0 \uB530\uB77C \uBC14\uB01D\uB2C8\uB2E4.",
  "health.macro-analysis.thisMacroInvokesContentOrARuleWhoseOutput": "\uC774 \uB9E4\uD06C\uB85C\uB294 \uC774 \uC18C\uC2A4\uC5D0\uC11C \uCD9C\uB825\uC744 \uC54C \uC218 \uC5C6\uB294 \uB0B4\uC6A9\uC774\uB098 \uADDC\uCE59\uC744 \uD638\uCD9C\uD569\uB2C8\uB2E4. \uC870\uD569\uB41C \uD504\uB86C\uD504\uD2B8 \uCC28\uC774\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "health.macro-analysis.thePossibleResultsDependOnRuntimeArgumentsOrThe": "\uAC00\uB2A5\uD55C \uACB0\uACFC\uAC00 \uC2E4\uD589 \uC2DC\uC810\uC758 \uC778\uC218\uB098 \uC120\uD0DD \uAC00\uB2A5\uD55C \uD56D\uBAA9\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.theOutputDependsOnRuntimeArgumentsOrAvailableContent": "\uCD9C\uB825\uC774 \uC2E4\uD589 \uC2DC\uC810\uC758 \uC778\uC218\uB098 \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uB0B4\uC6A9\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.nestedInItsFinalOutputDependsOnThisOperation": "{p0} \uC548\uC5D0 \uC911\uCCA9\uB418\uC5B4 \uC788\uC5B4 \uCD5C\uC885 \uCD9C\uB825\uC774 \uC774 \uC5F0\uC0B0\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-analysis.macroAnalysisLimit": "\uB9E4\uD06C\uB85C \uBD84\uC11D \uD55C\uB3C4",
  "health.macro-analysis.thisSourceExceedsTheStaticAnalysisBudgetUseSimulation": "\uC774 \uC18C\uC2A4\uAC00 \uC815\uC801 \uBD84\uC11D \uD55C\uB3C4\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uC2DC\uBBAC\uB808\uC774\uC158\uACFC \uCE90\uC2DC \uCC28\uC774\uC5D0\uC11C \uCD9C\uB825\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "health.macro-catalog.lumiverseFetchesThisForEachGenerationSoItCan": "Lumiverse\uAC00 \uC0DD\uC131\uD560 \uB54C\uB9C8\uB2E4 \uAC00\uC838\uC624\uB294 \uAC12\uC774\uBBC0\uB85C \uC804\uC1A1\uB9C8\uB2E4 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.macro-catalog.thisIsFilledByWhicheverLoreEntriesActivate": "\uD65C\uC131\uD654\uB418\uB294 \uB85C\uC5B4 \uD56D\uBAA9\uC5D0 \uB530\uB77C \uCC44\uC6CC\uC9D1\uB2C8\uB2E4.",
  "health.macro-catalog.thisChangesEachTimeLoomWritesANewSummary": "Loom\uC774 \uC0C8 \uC694\uC57D\uC744 \uC791\uC131\uD560 \uB54C\uB9C8\uB2E4 \uBC14\uB01D\uB2C8\uB2E4.",
  "health.macro-findings.randomOutput": "\uBB34\uC791\uC704 \uCD9C\uB825",
  "health.macro-findings.liveDateOrTime": "\uC2E4\uC2DC\uAC04 \uB0A0\uC9DC \uB610\uB294 \uC2DC\uAC04",
  "health.macro-findings.changingConversationValue": "\uBCC0\uD558\uB294 \uB300\uD654 \uAC12",
  "health.macro-findings.variableOperation": "\uBCC0\uC218 \uC5F0\uC0B0",
  "health.macro-findings.conditionalOutput": "\uC870\uAC74\uBD80 \uCD9C\uB825",
  "health.macro-findings.macroNeedsRuntimeInspection": "\uB9E4\uD06C\uB85C\uB294 \uC2E4\uD589 \uC2DC \uD655\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4",
  "health.macro-findings.variableCheck": "\uBCC0\uC218 \uC870\uAC74 \uD655\uC778",
  "health.macro-findings.thisTextDependsOnAVariable": "\uC774 \uD14D\uC2A4\uD2B8\uB294 \uBCC0\uC218\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.macro-findings.thisMacroCanProduceDifferentOutputEachTimeThe": "\uC774 \uB9E4\uD06C\uB85C\uB294 \uD504\uB86C\uD504\uD2B8\uB97C \uAD6C\uC131\uD560 \uB54C\uB9C8\uB2E4 \uB2E4\uB978 \uACB0\uACFC\uB97C \uB0BC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.macro-findings.thisValueChangesWithTheClock": "\uC2DC\uAC04\uC5D0 \uB530\uB77C \uBC14\uB00C\uB294 \uAC12\uC785\uB2C8\uB2E4.",
  "health.macro-findings.thisValueDependsOnTheCurrentConversationSoRebuilding": "\uD604\uC7AC \uB300\uD654\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9C0\uB294 \uAC12\uC774\uBBC0\uB85C \uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uB0B4\uC6A9\uC744 \uB2E4\uC2DC \uAD6C\uC131\uD558\uBA74 \uBC14\uB014 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.macro-findings.thisMacroChangesAVariableAndEmitsTheResult": "\uC774 \uB9E4\uD06C\uB85C\uB294 \uBCC0\uC218\uB97C \uBCC0\uACBD\uD558\uACE0 \uACB0\uACFC\uB97C \uCD9C\uB825\uD569\uB2C8\uB2E4.",
  "health.macro-findings.aRuntimeValueControlsWhichContentEntersThePrompt": "\uC2E4\uD589 \uC2DC\uC810\uC758 \uAC12\uC774 \uD504\uB86C\uD504\uD2B8\uC5D0 \uB4E4\uC5B4\uAC08 \uB0B4\uC6A9\uC744 \uACB0\uC815\uD569\uB2C8\uB2E4.",
  "health.macro-findings.theOutputCannotBeEstablishedByStaticInspection": "\uC815\uC801 \uAC80\uC0AC\uB9CC\uC73C\uB85C\uB294 \uCD9C\uB825\uC744 \uD655\uC815\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "health.macro-findings.stableWhileThisVariableKeepsItsValueChangingIt": "\uBCC0\uC218 \uAC12\uC774 \uC720\uC9C0\uB418\uB294 \uB3D9\uC548\uC740 \uC548\uC815\uC801\uC785\uB2C8\uB2E4. \uB300\uD654 \uB3C4\uC911 \uAC12\uC744 \uBC14\uAFB8\uBA74 \uC774 \uC9C0\uC810 \uB4A4\uC758 \uBAA8\uB4E0 \uB0B4\uC6A9\uC774 \uB2E4\uC2DC \uC791\uC131\uB429\uB2C8\uB2E4.",
  "health.macro-findings.keepThisValueOutsideTheStablePrefixOrStore": "\uC774 \uAC12\uC740 \uC548\uC815\uC801\uC778 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4) \uBC16\uC5D0 \uB450\uAC70\uB098 \uACE0\uC815\uB41C \uACB0\uACFC\uB97C \uC800\uC7A5\uD558\uC138\uC694.",
  "health.macro-findings.useSimulationOrTheCacheDiffToCheckWhether": "\uC2DC\uBBAC\uB808\uC774\uC158 \uB610\uB294 \uCE90\uC2DC \uCC28\uC774\uC5D0\uC11C \uC774 \uD56D\uBAA9\uC774 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC744 \uBC14\uAFB8\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694.",
  "health.macro-syntax.macroAnalysisExceededItsWorkOrNestingLimit": "\uB9E4\uD06C\uB85C \uBD84\uC11D\uC758 \uC791\uC5C5\uB7C9 \uB610\uB294 \uC911\uCCA9 \uD55C\uB3C4\uB97C \uCD08\uACFC\uD588\uC2B5\uB2C8\uB2E4.",
  "health.memory.yourContextWillEventuallyOverflowWithoutAMethodOf": "\uCE90\uC2DC \uCE5C\uD654\uC801\uC778 \uBA54\uBAA8\uB9AC \uAD00\uB9AC\uAC00 \uC5C6\uC73C\uBA74 \uACB0\uAD6D \uCEE8\uD14D\uC2A4\uD2B8\uAC00 \uB118\uCCD0 \uCE90\uC2DC\uB97C \uC720\uC9C0\uD558\uAE30 \uC5B4\uB824\uC6CC\uC9D1\uB2C8\uB2E4.",
  "health.memory.context": "\uCEE8\uD14D\uC2A4\uD2B8",
  "health.memory.historyOverflow": "\uB300\uD654 \uAE30\uB85D \uCD08\uACFC",
  "health.memory.lumiBooksIsNotRunning": "LumiBooks\uAC00 \uC2E4\uD589 \uC911\uC774 \uC544\uB2D9\uB2C8\uB2E4",
  "health.memory.lumiBooksIsRecommendedToPreventThat": "{p0} \uC774\uB97C \uBC29\uC9C0\uD558\uB824\uBA74 LumiBooks \uC0AC\uC6A9\uC744 \uAD8C\uC7A5\uD569\uB2C8\uB2E4!",
  "health.memory.installAndEnableLumiBooksThenTurnOnItsCache": "LumiBooks\uB97C \uC124\uCE58\uD558\uACE0 \uD65C\uC131\uD654\uD55C \uB4A4 \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uB97C \uCF1C\uC138\uC694.",
  "health.memory.findItHere": "\uC5EC\uAE30\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.",
  "health.memory.lumiBooksCacheFriendlyModeIsOff": "LumiBooks \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uAC00 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4",
  "health.memory.lumiBooksIsRunningButItsCacheFriendlyModeIs": "{p0} LumiBooks\uB294 \uC2E4\uD589 \uC911\uC774\uC9C0\uB9CC \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uB294 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.memory.turnOnCacheFriendlyModeInLumiBooks": "LumiBooks\uC5D0\uC11C \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uB97C \uCF1C\uC138\uC694.",
  "health.memory.cannotConfirmLumiBooksCacheFriendlyMode": "LumiBooks \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
  "health.memory.lumiBooksIsRunningButItDidNotReportWhether": "{p0} LumiBooks\uAC00 \uC2E4\uD589 \uC911\uC774\uC9C0\uB9CC \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uC758 \uC0AC\uC6A9 \uC5EC\uBD80\uB97C \uC54C\uB824\uC8FC\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.memory.updateLumiBooksAndOpenItOnceThenMakeSure": "LumiBooks\uB97C \uC5C5\uB370\uC774\uD2B8\uD558\uACE0 \uD55C \uBC88 \uC5F0 \uB4A4 \uCE90\uC2DC \uCE5C\uD654 \uBAA8\uB4DC\uAC00 \uCF1C\uC838 \uC788\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694.",
  "health.memory.getTheLatestVersion": "\uCD5C\uC2E0 \uBC84\uC804\uC744 \uBC1B\uC73C\uC138\uC694.",
  "health.regex.matchPattern": "\uC77C\uCE58 \uD328\uD134",
  "health.regex.replacement": "\uCE58\uD658\uBB38",
  "health.regex.chat": "\uCC44\uD305",
  "health.regex.globalPreset": "\uC804\uC5ED / \uD504\uB9AC\uC14B",
  "health.regex.regex": "\uC815\uADDC\uC2DD: {p0}",
  "health.regex.useStableReplacementsWithoutMovingDepthLimitsInThe": "\uCE90\uC2DC\uD560 \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC5D0\uC11C\uB294 \uAE4A\uC774 \uC81C\uD55C\uC774 \uC774\uB3D9\uD558\uC9C0 \uC54A\uB294 \uACE0\uC815 \uCE58\uD658\uBB38\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.",
  "health.regex.compareASimulationOrTheCacheDiffToCheck": "\uC2DC\uBBAC\uB808\uC774\uC158 \uB610\uB294 \uCE90\uC2DC \uCC28\uC774\uB85C \uC774 \uC5F0\uC0B0\uC758 \uC601\uD5A5\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "health.regex.regex2": "\uC815\uADDC\uC2DD \xB7 {p0}",
  "health.regex.depth": "\uAE4A\uC774 {p0}",
  "health.regex.depth2": "\uAE4A\uC774 {p0}~{p1}",
  "health.regex.thisRuleStopsApplyingOnceAMessagePassesDepth": "\uBA54\uC2DC\uC9C0\uAC00 \uAE4A\uC774 {p0}\uC744(\uB97C) \uC9C0\uB098\uBA74 \uC774 \uADDC\uCE59\uC758 \uC801\uC6A9\uC774 \uC911\uB2E8\uB418\uC5B4 \uD574\uB2F9 \uBA54\uC2DC\uC9C0\uAC00 \uB2E4\uC2DC \uC791\uC131\uB429\uB2C8\uB2E4. \uB354 \uC624\uB798\uB41C \uBA54\uC2DC\uC9C0\uB294 \uADF8\uB300\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "health.regex.thisRuleStartsApplyingToAMessageAtThis": "\uC774 \uAE4A\uC774\uC5D0 \uB3C4\uB2EC\uD55C \uBA54\uC2DC\uC9C0\uBD80\uD130 \uADDC\uCE59\uC774 \uACC4\uC18D \uC801\uC6A9\uB418\uBBC0\uB85C \uB354 \uC624\uB798\uB41C \uBA54\uC2DC\uC9C0\uB294 \uADF8\uB300\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "health.regex.comparedWithYourAcceptableDepthAndOptionalHistoryToken": "\uD5C8\uC6A9 \uAE4A\uC774 \uBC0F \uC120\uD0DD\uC801\uC73C\uB85C \uC124\uC815\uD55C \uB300\uD654 \uAE30\uB85D \uD1A0\uD070 \uD55C\uB3C4\uC640 \uBE44\uAD50\uD569\uB2C8\uB2E4.",
  "health.regex.changesPresetBlockActivation": "\uD504\uB9AC\uC14B \uBE14\uB85D\uC758 \uD65C\uC131\uD654 \uC0C1\uD0DC\uB97C \uBCC0\uACBD\uD569\uB2C8\uB2E4",
  "health.regex.regexMatchesEnableOrDisablePresetBlocksAsConversation": "\uB300\uD654 \uC785\uB825\uC774 \uB2EC\uB77C\uC9C0\uBA74 \uC815\uADDC\uC2DD \uC77C\uCE58 \uACB0\uACFC\uC5D0 \uB530\uB77C \uD504\uB9AC\uC14B \uBE14\uB85D\uC774 \uCF1C\uC9C0\uAC70\uB098 \uAEBC\uC9D1\uB2C8\uB2E4.",
  "health.regex.chatWideActivation": "\uCC44\uD305 \uC804\uCCB4 \uAE30\uC900 \uD65C\uC131\uD654",
  "health.regex.latestMessageActivation": "\uCD5C\uADFC \uBA54\uC2DC\uC9C0 \uAE30\uC900 \uD65C\uC131\uD654",
  "health.regex.movesOrRepeatsMatchedText": "\uC77C\uCE58\uD558\uB294 \uD14D\uC2A4\uD2B8\uB97C \uC774\uB3D9\uD558\uAC70\uB098 \uBC18\uBCF5\uD569\uB2C8\uB2E4",
  "health.regex.theseOperationsRearrangeTextOrReuseAPriorMessage": "\uC774 \uC5F0\uC0B0\uC740 \uD14D\uC2A4\uD2B8\uB97C \uC7AC\uBC30\uC5F4\uD558\uAC70\uB098 \uC774\uC804 \uBA54\uC2DC\uC9C0\uC758 \uC77C\uCE58 \uACB0\uACFC\uB97C \uC7AC\uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4)\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5\uC740 \uC77C\uCE58\uD55C \uB0B4\uC6A9\uACFC \uB300\uD654 \uAE30\uB85D\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9D1\uB2C8\uB2E4.",
  "health.scenarios.iFoundANearTheWhatHappensNextCache": "{p1} \uADFC\uCC98\uC5D0\uC11C {p0}\uC744(\uB97C) \uBC1C\uACAC\uD588\uC5B4\uC694. \uB2E4\uC74C\uC5D0\uB294 \uBB34\uC2A8 \uC77C\uC774 \uC77C\uC5B4\uB098\uB098\uC694? [\uCE90\uC2DC \uC2DC\uBBAC\uB808\uC774\uC158]",
  "health.scenarios.theSceneContinuesThisIsASyntheticReplyFor": "\uC7A5\uBA74\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uCE90\uC2DC \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC704\uD55C \uAC00\uC0C1 \uC751\uB2F5\uC785\uB2C8\uB2E4.",
  "health.scenarios.reference": "\uAE30\uC900",
  "health.scenarios.thePromptThatProducedYourLatestReplyFutureTurns": "\uCD5C\uADFC \uC751\uB2F5\uC744 \uC0DD\uC131\uD55C \uD504\uB86C\uD504\uD2B8\uC785\uB2C8\uB2E4. \uC774\uD6C4 \uD134\uC740 \uC774\uB97C \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",
  "health.scenarios.regenerate": "\uC7AC\uC0DD\uC131",
  "health.scenarios.regeneratesYourLatestReplyThePromptShouldMatchExactly": "\uCD5C\uADFC \uC751\uB2F5\uC744 \uB2E4\uC2DC \uC0DD\uC131\uD569\uB2C8\uB2E4. \uD504\uB86C\uD504\uD2B8\uAC00 \uC815\uD655\uD788 \uC77C\uCE58\uD574\uC57C \uD569\uB2C8\uB2E4.",
  "health.scenarios.newTurn": "\uC0C8 \uD134",
  "health.scenarios.sendsANewMessageRightAfterYourLatestReply": "\uCD5C\uADFC \uC751\uB2F5 \uBC14\uB85C \uB4A4\uC5D0 \uC0C8 \uBA54\uC2DC\uC9C0\uB97C \uBCF4\uB0C5\uB2C8\uB2E4. \uCD5C\uADFC \uBA87 \uD134\uB9CC \uBC14\uB00C\uACE0 \uD504\uB86C\uD504\uD2B8 \uB300\uBD80\uBD84 \uB610\uB294 \uC804\uCCB4\uB294 \uAC19\uC544\uC57C \uD569\uB2C8\uB2E4.",
  "health.service.finishOrStopTheLiveGenerationBeforeRunningA": "\uCE90\uC2DC \uC810\uAC80\uC744 \uC2E4\uD589\uD558\uAE30 \uC804\uC5D0 \uC9C4\uD589 \uC911\uC778 \uC0DD\uC131\uC744 \uC644\uB8CC\uD558\uAC70\uB098 \uC911\uC9C0\uD558\uC138\uC694.",
  "health.service.openLumiCacheInAConnectedBrowserToSimulateCaching": "\uCE90\uC2DC\uB97C \uC2DC\uBBAC\uB808\uC774\uC158\uD558\uB824\uBA74 \uC5F0\uACB0\uB41C \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C LumiCache\uB97C \uC5EC\uC138\uC694.",
  "health.service.aCacheSimulationIsAlreadyBeingPreparedOrRunning": "\uCE90\uC2DC \uC2DC\uBBAC\uB808\uC774\uC158\uC774 \uC774\uBBF8 \uC900\uBE44 \uC911\uC774\uAC70\uB098 \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC0C8\uB85C \uC2DC\uC791\uD558\uAE30 \uC804\uC5D0 \uCDE8\uC18C\uD558\uC138\uC694.",
  "health.service.tooManySimulationsAreActiveTryAgainAfterOne": "\uC2E4\uD589 \uC911\uC778 \uC2DC\uBBAC\uB808\uC774\uC158\uC774 \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD558\uB098\uAC00 \uB05D\uB09C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "health.service.sendAMessageInThisChatBeforeRunningA": "\uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC2E4\uD589\uD558\uAE30 \uC804\uC5D0 \uC774 \uCC44\uD305\uC5D0\uC11C \uBA54\uC2DC\uC9C0\uB97C \uBCF4\uB0B4\uC138\uC694.",
  "health.service.lumiCacheSimulation": "LumiCache \uC2DC\uBBAC\uB808\uC774\uC158 {p0}",
  "health.service.theCopySIdentityChangedItWasPreserved": "\uBCF5\uC0AC\uBCF8\uC758 \uC2DD\uBCC4 \uC815\uBCF4\uAC00 \uBCC0\uACBD\uB418\uC5B4 \uC0AD\uC81C\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.service.theCopyContainsAudioAttachmentsSoItWasKept": "\uBCF5\uC0AC\uBCF8\uC5D0 \uC624\uB514\uC624 \uCCA8\uBD80 \uD30C\uC77C\uC774 \uC788\uC5B4 \uC6D0\uBCF8 \uC624\uB514\uC624 \uD30C\uC77C\uC744 \uBCF4\uD638\uD558\uAE30 \uC704\uD574 \uB0A8\uACA8 \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",
  "health.service.theTemporaryBranchCouldNotBeDeleted": "\uC784\uC2DC \uBD84\uAE30\uB97C \uC0AD\uC81C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "health.service.thisSimulationIsNoLongerAvailableInThisBrowser": "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB354 \uC774\uC0C1 \uC774 \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "health.service.thisSimulationTicketExpiredOrBelongsToAnotherBrowser": "\uC2DC\uBBAC\uB808\uC774\uC158 \uD2F0\uCF13\uC774 \uB9CC\uB8CC\uB418\uC5C8\uAC70\uB098 \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uC758 \uD2F0\uCF13\uC785\uB2C8\uB2E4.",
  "health.service.theSimulationCopyDoesNotMatchThisTicketNo": "\uC2DC\uBBAC\uB808\uC774\uC158 \uBCF5\uC0AC\uBCF8\uC774 \uC774 \uD2F0\uCF13\uACFC \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBA54\uC2DC\uC9C0\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.service.noPreset": "\uD504\uB9AC\uC14B \uC5C6\uC74C",
  "health.service.audioAttachmentsWereExcludedFromTheDisposableCopyBecause": "\uD638\uC2A4\uD2B8\uAC00 \uC624\uB514\uC624 \uD30C\uC77C\uC744 \uBA54\uC2DC\uC9C0 \uC18C\uC720\uB85C \uCC98\uB9AC\uD558\uBBC0\uB85C \uC77C\uD68C\uC6A9 \uBCF5\uC0AC\uBCF8\uC5D0\uC11C \uC624\uB514\uC624 \uCCA8\uBD80 {p0}\uAC1C\uB97C \uC81C\uC678\uD588\uC2B5\uB2C8\uB2E4. \uC624\uB514\uC624 \uAD00\uB828 \uCE90\uC2DC \uB3D9\uC791\uC740 \uD14C\uC2A4\uD2B8\uD558\uC9C0 \uC54A\uC73C\uBA70 \uC6D0\uBCF8 \uC624\uB514\uC624\uB294 \uBCF4\uC874\uB429\uB2C8\uB2E4.",
  "health.service.theChatGainedAudioAttachmentsDuringSetupRunThe": "\uC900\uBE44 \uC911\uC5D0 \uCC44\uD305\uC5D0 \uC624\uB514\uC624 \uCCA8\uBD80\uAC00 \uCD94\uAC00\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uB2E4\uC2DC \uC2E4\uD589\uD558\uC138\uC694.",
  "health.service.theSourceConversationChangedBeforeTheSimulationStartedRetry": "\uC2DC\uBBAC\uB808\uC774\uC158 \uC2DC\uC791 \uC804\uC5D0 \uC6D0\uBCF8 \uB300\uD654\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 \uB300\uD654 \uAE30\uB85D\uC73C\uB85C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "health.service.theCurrentContextAnchorIsPreservedForFutureScenarios": "\uC774\uD6C4 \uC2DC\uB098\uB9AC\uC624\uC5D0\uC11C\uB294 \uD604\uC7AC \uCEE8\uD14D\uC2A4\uD2B8 \uAE30\uC900\uC810\uC744 \uC720\uC9C0\uD569\uB2C8\uB2E4. \uAE30\uC900\uC810 \uC774\uC804\uC758 \uACFC\uAC70 \uD45C\uBCF8\uC740 \uAE30\uC900\uC810 \uC5C6\uC774 \uC7AC\uAD6C\uC131\uD569\uB2C8\uB2E4.",
  "health.service.theDisposableBranchDoesNotResolveToTheSource": "\uC77C\uD68C\uC6A9 \uBD84\uAE30\uC758 \uD504\uB9AC\uC14B\uACFC \uBE14\uB85D \uC120\uD0DD\uC774 \uC6D0\uBCF8 \uCC44\uD305\uACFC \uC77C\uCE58\uD558\uC9C0 \uC54A\uC544 \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC911\uC9C0\uD588\uC2B5\uB2C8\uB2E4.",
  "health.service.theHostDidNotReturnPreparedRequestMessagesUpdate": "\uD638\uC2A4\uD2B8\uAC00 \uC900\uBE44\uB41C \uC694\uCCAD \uBA54\uC2DC\uC9C0\uB97C \uBC18\uD658\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uC2E4\uD589\uD558\uB824\uBA74 Lumiverse\uB97C \uC5C5\uB370\uC774\uD2B8\uD558\uC138\uC694.",
  "health.service.theSimulationReportExceedsThe256MillionCharacterLimit": "\uC2DC\uBBAC\uB808\uC774\uC158 \uBCF4\uACE0\uC11C\uAC00 2\uC5B5 5,600\uB9CC \uC790 \uD55C\uB3C4\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uC644\uB8CC\uB41C \uBBF8\uB9AC\uBCF4\uAE30\uB294 \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.service.simulationCancelledCompletedPreviewsAreShownBelow": "\uC2DC\uBBAC\uB808\uC774\uC158\uC774 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC644\uB8CC\uB41C \uBBF8\uB9AC\uBCF4\uAE30\uB97C \uC544\uB798\uC5D0 \uD45C\uC2DC\uD569\uB2C8\uB2E4.",
  "health.service.referencePromptForTheForwardSimulationNoModelRequest": "\uC774\uD6C4 \uD134 \uC2DC\uBBAC\uB808\uC774\uC158\uC758 \uAE30\uC900 \uD504\uB86C\uD504\uD2B8\uC785\uB2C8\uB2E4. \uBAA8\uB378 \uC694\uCCAD\uC740 \uBCF4\uB0B4\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.service.audioAttachmentCachingWasNotSimulated": "\uC624\uB514\uC624 \uCCA8\uBD80\uC758 \uCE90\uC2DC \uB3D9\uC791\uC740 \uC2DC\uBBAC\uB808\uC774\uC158\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
  "health.service.attachments": "\uCCA8\uBD80 \uD30C\uC77C",
  "health.service.audioAttachmentsWereExcludedFromTheDisposableCopyTo": "\uC6D0\uBCF8 \uD30C\uC77C\uC744 \uBCF4\uC874\uD558\uAE30 \uC704\uD574 \uC77C\uD68C\uC6A9 \uBCF5\uC0AC\uBCF8\uC5D0\uC11C \uC624\uB514\uC624 \uCCA8\uBD80 {p0}\uAC1C\uB97C \uC81C\uC678\uD588\uC2B5\uB2C8\uB2E4.",
  "health.service.useTheOriginalRequestSDiffAndSavedProvider": "\uC624\uB514\uC624 \uAD00\uB828 \uBCC0\uACBD\uC740 \uC6D0\uBCF8 \uC694\uCCAD\uC758 \uCC28\uC774\uC640 \uC800\uC7A5\uB41C \uC81C\uACF5\uC790 \uC0AC\uC6A9\uB7C9\uC73C\uB85C \uD655\uC778\uD558\uC138\uC694.",
  "health.service.theAssembledPrefixChanged": "{p0}: \uC870\uD569\uB41C \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4) \uBCC0\uACBD",
  "health.service.assembledPrompt": "\uC870\uD569\uB41C \uD504\uB86C\uD504\uD2B8",
  "health.service.openThisStepSDiffToSeeWhatChanged": "\uC774 \uB2E8\uACC4\uC758 \uCC28\uC774\uB97C \uC5F4\uC5B4 \uBCC0\uACBD\uB41C \uB0B4\uC6A9\uC744 \uD655\uC778\uD558\uC138\uC694. \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC190\uC2E4\uC740 \uCE21\uC815\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.service.pastTurnThroughMessage": "{p0}\uBC88\uC9F8 \uBA54\uC2DC\uC9C0\uAE4C\uC9C0\uC758 \uACFC\uAC70 \uD134",
  "health.service.historyThroughMessage": "{p0}\uBC88\uC9F8 \uBA54\uC2DC\uC9C0\uAE4C\uC9C0\uC758 \uB300\uD654 \uAE30\uB85D",
  "health.service.whatActuallyHappenedNextInYourChatAddedOn": "\uC9C1\uC804 \uD134 \uC704\uC5D0 \uC2E4\uC81C \uCC44\uD305\uC5D0\uC11C \uC774\uC5B4\uC9C4 \uB0B4\uC6A9\uC744 \uCD94\uAC00\uD569\uB2C8\uB2E4.",
  "health.service.referencePromptForTheHistoricalReconstructionBuiltUsingToday": "\uD604\uC7AC \uC124\uC815\uC73C\uB85C \uC7AC\uAD6C\uC131\uD55C \uACFC\uAC70 \uB300\uD654\uC758 \uAE30\uC900 \uD504\uB86C\uD504\uD2B8\uC785\uB2C8\uB2E4.",
  "health.service.theOldestOfYourRecentTurnsPastTurnsBuild": "\uCD5C\uADFC \uD134 \uC911 \uAC00\uC7A5 \uC624\uB798\uB41C \uD134\uC785\uB2C8\uB2E4. \uC774\uC804 \uD134\uC740 \uC5EC\uAE30\uC11C\uBD80\uD130 \uC21C\uC11C\uB300\uB85C \uAD6C\uC131\uD569\uB2C8\uB2E4.",
  "health.service.reconstructedPrefixChanged": "{p0}: \uC7AC\uAD6C\uC131\uB41C \uD504\uB86C\uD504\uD2B8 \uC55E\uBD80\uBD84(\uD504\uB9AC\uD53D\uC2A4) \uBCC0\uACBD",
  "health.service.historicalReconstruction": "\uACFC\uAC70 \uB300\uD654 \uC7AC\uAD6C\uC131",
  "health.service.compareTheReconstructedPromptsSavedHistoricalUsageIsShown": "\uC7AC\uAD6C\uC131\uD55C \uD504\uB86C\uD504\uD2B8\uB97C \uBE44\uAD50\uD558\uC138\uC694. \uC800\uC7A5\uB41C \uACFC\uAC70 \uC0AC\uC6A9\uB7C9\uC774 \uC788\uC73C\uBA74 \uBCC4\uB3C4\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",
  "health.service.reconstructedPastTurnsWithTodaySConfigurationHistoricalSettings": "\uD604\uC7AC \uC124\uC815\uC73C\uB85C \uACFC\uAC70 {p0}\uAC1C \uD134\uC744 \uC7AC\uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4. \uACFC\uAC70 \uC124\uC815, \uBCC0\uC218 \uC0C1\uD0DC, \uB85C\uC5B4 \uD65C\uC131 \uC2DC\uC810 \uBC0F \uBA54\uBAA8\uB9AC \uC778\uB371\uC2A4\uB294 \uBCF5\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "health.service.noEarlierCompletedUserAssistantTurnsWereAvailableFor": "\uACFC\uAC70 \uB300\uD654\uB97C \uC7AC\uAD6C\uC131\uD560 \uC218 \uC788\uB294 \uC644\uB8CC\uB41C \uC0AC\uC6A9\uC790/\uC5B4\uC2DC\uC2A4\uD134\uD2B8 \uD134\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "health.service.theOriginalConversationChangedWhileTheSimulationRanThis": "\uC2DC\uBBAC\uB808\uC774\uC158 \uC911\uC5D0 \uC6D0\uBCF8 \uB300\uD654\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC774 \uBCF4\uACE0\uC11C\uB294 \uC2DC\uC791 \uC2DC\uC810\uC5D0 \uB9CC\uB4E0 \uBD84\uAE30\uB97C \uAE30\uC900\uC73C\uB85C \uD569\uB2C8\uB2E4.",
  "health.service.theChatConfigurationChangedDuringSimulationThePreviewsAre": "\uC2DC\uBBAC\uB808\uC774\uC158 \uC911\uC5D0 \uCC44\uD305 \uC124\uC815\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uBBF8\uB9AC\uBCF4\uAE30\uB294 \uC720\uC9C0\uB418\uC9C0\uB9CC \uC77C\uAD00\uB41C \uACB0\uACFC\uB97C \uC5BB\uC73C\uB824\uBA74 \uC810\uAC80\uC744 \uB2E4\uC2DC \uC2E4\uD589\uD558\uC138\uC694.",
  "health.service.temporaryRegex": "\uC784\uC2DC \uC815\uADDC\uC2DD {p0}: {p1}",
  "health.sources.theHostReturnedAnInvalidAuditPage": "\uD638\uC2A4\uD2B8\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC740 \uC810\uAC80 \uD398\uC774\uC9C0\uB97C \uBC18\uD658\uD588\uC2B5\uB2C8\uB2E4.",
  "health.sources.theSourceListChangedDuringTheAuditRunThe": "\uC810\uAC80 \uC911\uC5D0 \uC18C\uC2A4 \uBAA9\uB85D\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC810\uAC80\uC744 \uB2E4\uC2DC \uC2E4\uD589\uD558\uC138\uC694.",
  "health.sources.thisAuditExceeds50000SourceEntriesNarrowThe": "\uC774 \uC810\uAC80\uC740 \uC18C\uC2A4 \uD56D\uBAA9 50,000\uAC1C\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uC5F0\uACB0\uB41C \uB85C\uC5B4\uBD81\uC744 \uC904\uC778 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "health.sources.thisChatIsNoLongerAvailable": "\uC774 \uCC44\uD305\uC744 \uB354 \uC774\uC0C1 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "health.sources.selectAConnectionBeforeCheckingCacheHealth": "\uCE90\uC2DC \uC0C1\uD0DC\uB97C \uC810\uAC80\uD558\uAE30 \uC804\uC5D0 \uC5F0\uACB0\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
  "health.sources.theActivePresetIsNoLongerAvailable": "\uD65C\uC131 \uD504\uB9AC\uC14B\uC744 \uB354 \uC774\uC0C1 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "health.sources.character": "\uCE90\uB9AD\uD130",
  "health.sources.groupChatSourcesCanChangeWithTheSpeaker": "\uADF8\uB8F9 \uCC44\uD305 \uC18C\uC2A4\uB294 \uBC1C\uD654\uC790\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
  "health.sources.chat": "\uCC44\uD305",
  "health.sources.theAuditIncludesPotentialGroupMemberLorebooksTheNext": "\uC810\uAC80\uC5D0\uB294 \uADF8\uB8F9 \uAD6C\uC131\uC6D0\uC758 \uB85C\uC5B4\uBD81 \uD6C4\uBCF4\uAC00 \uD3EC\uD568\uB429\uB2C8\uB2E4. \uB2E4\uC74C \uBC1C\uD654\uC790, \uC74C\uC18C\uAC70\uB41C \uAD6C\uC131\uC6D0, \uCE74\uB4DC \uBAA8\uB4DC\uC5D0 \uB530\uB77C \uC2E4\uC81C \uC0AC\uC6A9\uB418\uB294 \uD56D\uBAA9\uC774 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "health.sources.checkTheCacheDiffWhenTheFocusedCharacterChanges": "\uC120\uD0DD\uB41C \uCE90\uB9AD\uD130\uAC00 \uBC14\uB00C\uBA74 \uCE90\uC2DC \uCC28\uC774\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "health.sources.groupMemberPotential": "\uADF8\uB8F9 \uAD6C\uC131\uC6D0(\uD6C4\uBCF4)",
  "health.sources.persona": "\uD398\uB974\uC18C\uB098",
  "health.sources.global": "\uC804\uC5ED",
  "health.sources.theActivePresetAndCharacterSourcesExceedTheAudit": "\uD65C\uC131 \uD504\uB9AC\uC14B\uACFC \uCE90\uB9AD\uD130 \uC18C\uC2A4\uAC00 \uC810\uAC80 \uD06C\uAE30 \uD55C\uB3C4\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4.",
  "health.sources.anAttachedLorebookIsUnavailable": "\uC5F0\uACB0\uB41C \uB85C\uC5B4\uBD81\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
  "health.sources.checkThisChatSLorebookAttachments": "\uC774 \uCC44\uD305\uC5D0 \uC5F0\uACB0\uB41C \uB85C\uC5B4\uBD81\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "health.sources.embeddedLoreMayNeedRuntimeInspection": "\uB0B4\uC7A5 \uB85C\uC5B4\uB294 \uC2E4\uD589 \uC2DC \uD655\uC778\uC774 \uD544\uC694\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
  "health.sources.thisCharacterBackedBookExposesNoNativeEntriesIts": "\uC774 \uCE90\uB9AD\uD130 \uAE30\uBC18 \uB85C\uC5B4\uBD81\uC5D0\uB294 \uAE30\uBCF8 \uD56D\uBAA9\uC774 \uB178\uCD9C\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB0B4\uC7A5 \uC18C\uC2A4\uB294 \uC815\uC801\uC73C\uB85C \uC810\uAC80\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.sources.inspectTheSimulationAndLivePromptDiffs": "\uC2DC\uBBAC\uB808\uC774\uC158\uACFC \uC2E4\uC2DC\uAC04 \uD504\uB86C\uD504\uD2B8 \uCC28\uC774\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "health.sources.theEnabledAuditSourcesExceed32MillionCharactersNarrow": "\uD65C\uC131 \uC810\uAC80 \uC18C\uC2A4\uAC00 3,200\uB9CC \uC790\uB97C \uCD08\uACFC\uD569\uB2C8\uB2E4. \uC5F0\uACB0\uB41C \uB85C\uC5B4\uBD81\uC744 \uC904\uC778 \uB4A4 \uC810\uAC80\uC744 \uC2E4\uD589\uD558\uC138\uC694.",
  "health.timeline.user": "\uC0AC\uC6A9\uC790",
  "health.timeline.assistant": "\uC5B4\uC2DC\uC2A4\uD134\uD2B8",
  "health.timeline.system": "\uC2DC\uC2A4\uD15C",
  "health.timeline.summary": "\uC694\uC57D",
  "health.timeline.worldInfo": "\uC6D4\uB4DC \uC815\uBCF4",
  "health.timeline.injectedText": "\uC0BD\uC785 \uD14D\uC2A4\uD2B8",
  "health.timeline.promptText": "\uD504\uB86C\uD504\uD2B8 \uD14D\uC2A4\uD2B8",
  "health.timeline.moreSources": "\uC18C\uC2A4 {p0}\uAC1C \uB354 \uC788\uC74C",
  "health.timeline.emptyMessage": "\uBE48 \uBA54\uC2DC\uC9C0",
  "host-context.lumiCacheCouldNotInspectTheSelectedConnection": "LumiCache\uAC00 \uC120\uD0DD\uD55C \uC5F0\uACB0\uC744 \uAC80\uC0AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "host-context.lumiCacheCouldNotReadTheSelectedConnectionEndpoint": "LumiCache\uAC00 \uC120\uD0DD\uD55C \uC5F0\uACB0\uC758 \uC5D4\uB4DC\uD3EC\uC778\uD2B8\uB97C \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "host-context.lumiCacheCouldNotMatchThisPromptToItsLive": "LumiCache\uAC00 \uC774 \uD504\uB86C\uD504\uD2B8\uB97C \uC9C4\uD589 \uC911\uC778 \uC0DD\uC131\uACFC \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC694\uCCAD\uC744 \uC911\uC9C0\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "host-context.theGenerationEndedWhileLumiCacheWasPreparingItsCheck": "LumiCache\uAC00 \uC810\uAC80\uC744 \uC900\uBE44\uD558\uB294 \uB3D9\uC548 \uC0DD\uC131\uC774 \uC885\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "prompt-store.invalidPromptPage": "\uD504\uB86C\uD504\uD2B8 \uD398\uC774\uC9C0\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "prompt-store.thisPromptViewExpiredOrBelongsToAnotherBrowser": "\uD504\uB86C\uD504\uD2B8 \uBCF4\uAE30\uAC00 \uB9CC\uB8CC\uB418\uC5C8\uAC70\uB098 \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uC758 \uBCF4\uAE30\uC785\uB2C8\uB2E4. \uC2E4\uC2DC\uAC04 \uC810\uAC80\uC744 \uC0C8\uB85C\uACE0\uCE68\uD558\uAC70\uB098 \uC2DC\uBBAC\uB808\uC774\uC158\uC744 \uB2E4\uC2DC \uC2E4\uD589\uD558\uC138\uC694.",
  "prompt-store.messageAlignmentReachedItsWorkLimitMessagesAreCompared": "\uBA54\uC2DC\uC9C0 \uC815\uB82C\uC758 \uC791\uC5C5 \uD55C\uB3C4\uC5D0 \uB3C4\uB2EC\uD574 \uC704\uCE58\uB97C \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",
  "prompt-store.thisMessagePageIsOutsideTheAvailableRange": "\uBA54\uC2DC\uC9C0 \uD398\uC774\uC9C0\uAC00 \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uBC94\uC704\uB97C \uBC97\uC5B4\uB0AC\uC2B5\uB2C8\uB2E4.",
  "prompt-store.thisPromptMessageIsUnavailable": "\uC774 \uD504\uB86C\uD504\uD2B8 \uBA54\uC2DC\uC9C0\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "prompt-store.thisDiffViewExpiredCloseAndReopenTheMessage": "\uCC28\uC774 \uBCF4\uAE30\uAC00 \uB9CC\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uBA54\uC2DC\uC9C0\uB97C \uB2EB\uC558\uB2E4 \uB2E4\uC2DC \uC5F4\uC5B4 \uBD88\uB7EC\uC624\uC138\uC694.",
  "settings.invalidCacheSettings": "\uCE90\uC2DC \uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "settings.choosePauseWarnOrOffForLumiCache": "LumiCache\uC5D0\uC11C \u2018\uC77C\uC2DC \uC815\uC9C0 \uD6C4 \uAC80\uD1A0\u2019, \u2018\uACBD\uACE0 \uD6C4 \uC804\uC1A1\u2019, \u2018\uB044\uAE30\u2019 \uC911 \uD558\uB098\uB97C \uC120\uD0DD\uD558\uC138\uC694.",
  "settings.invalidEnterAWholeNumber": "{p0} \uAC12\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. {p1}.",
  "settings.greaterThanZero": "0\uBCF4\uB2E4 \uD070 \uC815\uC218\uB97C \uC785\uB825\uD558\uC138\uC694",
  "settings.orLeaveTheLimitBlank": "\uC815\uC218\uB97C \uC785\uB825\uD558\uAC70\uB098 \uD55C\uB3C4\uB97C \uBE44\uC6CC \uB450\uC138\uC694",
  "settings.invalid": "{p0} \uAC12\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "settings.chooseAValidInjectionDestination": "\uC62C\uBC14\uB978 \uC0BD\uC785 \uC704\uCE58\uB97C \uC120\uD0DD\uD558\uC138\uC694.",
  "settings.invalidCategoryFilters": "\uBD84\uB958 \uD544\uD130\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "shared.comparesAssembledPromptsBeforeSendingLaterHostProviderChanges": "\uC804\uC1A1 \uC804\uC5D0 \uC870\uD569\uB41C \uD504\uB86C\uD504\uD2B8\uB97C \uBE44\uAD50\uD569\uB2C8\uB2E4. \uC774\uD6C4 \uD638\uC2A4\uD2B8/\uC81C\uACF5\uC790\uC758 \uBCC0\uACBD, \uB3C4\uAD6C, \uCE90\uC2DC \uB9CC\uB8CC, \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC0C1\uD0DC\uB294 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uCE90\uC2DC \uC704\uD5D8\uC744 \uC810\uAC80\uD558\uB294 \uAE30\uB2A5\uC774\uBA70 \uC2E4\uC81C \uCE90\uC2DC \uC801\uC911\uC774\uB098 \uBBF8\uC2A4\uB97C \uD655\uC815\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "ui.bridge.extensionUnloaded": "\uD655\uC7A5\uC774 \uD574\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "ui.bridge.lumiCacheDidNotRespondCheckTheConnectionAndExtension": "LumiCache\uAC00 \uC751\uB2F5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC5F0\uACB0\uACFC \uD655\uC7A5 \uAD8C\uD55C\uC744 \uD655\uC778\uD558\uC138\uC694.",
  "ui.diff.expandContextUnchangedCharacters": "\uC8FC\uBCC0 \uB0B4\uC6A9 \uD3BC\uCE58\uAE30 \xB7 \uBCC0\uACBD \uC5C6\uB294 \uBB38\uC790 {p0}\uC790",
  "ui.diff.sendAReplyToInspectTheCacheDiff": "\uC751\uB2F5\uC744 \uC0DD\uC131\uD558\uBA74 \uCE90\uC2DC \uCC28\uC774\uB97C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.diff.connectionModelChanged": "\uC5F0\uACB0 / \uBAA8\uB378 \uBCC0\uACBD\uB428",
  "ui.diff.before": "\uC774\uC804",
  "ui.diff.after": "\uC774\uD6C4",
  "ui.diff.showWhitespace": "\uACF5\uBC31 \uD45C\uC2DC",
  "ui.diff.includeUnchangedMessages": "\uBCC0\uACBD \uC5C6\uB294 \uBA54\uC2DC\uC9C0 \uD3EC\uD568",
  "ui.diff.displayOptions": "\uD45C\uC2DC \uC635\uC158",
  "ui.diff.lineBeforeNow": "\uC774\uC804 {p0}\uD589, \uD604\uC7AC {p1}\uD589",
  "ui.diff.message": "\uBA54\uC2DC\uC9C0 {p0}{p1}",
  "ui.diff.depth": " \xB7 \uAE4A\uC774 {p0}",
  "ui.diff.nextDepth": " \xB7 \uB2E4\uC74C \uAE4A\uC774 {p0}",
  "ui.diff.added": " \xB7 \uCD94\uAC00\uB428",
  "ui.diff.removed": " \xB7 \uC0AD\uC81C\uB428",
  "ui.diff.messageMetadataChanged": "\uBA54\uC2DC\uC9C0 \uBA54\uD0C0\uB370\uC774\uD130 \uBCC0\uACBD\uB428",
  "ui.diff.loadingDiff": "\uCC28\uC774 \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "ui.diff.loadingChangedMessages": "\uBCC0\uACBD\uB41C \uBA54\uC2DC\uC9C0 \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "ui.diff.promptReferenceUnavailableRefreshTheCacheCheck": "\uD504\uB86C\uD504\uD2B8 \uCC38\uC870\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uCE90\uC2DC \uC810\uAC80\uC744 \uC0C8\uB85C\uACE0\uCE68\uD558\uC138\uC694.",
  "ui.diff.unchangedMessages": "\uBCC0\uACBD \uC5C6\uB294 \uBA54\uC2DC\uC9C0 {p0}\uAC1C{p1}",
  "ui.diff.included": " \uD3EC\uD568\uB428",
  "ui.diff.hidden": " \uC228\uAE40",
  "ui.diff.loading": "\uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "ui.diff.now": "\uD604\uC7AC",
  "ui.diff.messageText": "\uBA54\uC2DC\uC9C0 \uD14D\uC2A4\uD2B8",
  "ui.findings.classificationCounts": "\uC704\uD5D8 {p0}\uAC1C, \uBB38\uC81C {p2}\uAC1C",
  "ui.findings.filterFindingClassifications": "\uBC1C\uACAC \uD56D\uBAA9 \uBD84\uB958 \uD544\uD130",
  "ui.findings.classifiedCount": "{p1} {p0}\uAC1C",
  "ui.findings.risk": "\uC704\uD5D8",
  "ui.findings.risks": "\uC704\uD5D8",
  "ui.findings.issue": "\uBB38\uC81C",
  "ui.findings.issues": "\uBB38\uC81C",
  "ui.findings.depthMutable": "\uAE4A\uC774\uC5D0 \uB530\uB77C \uBCC0\uACBD {p0}\uAC1C",
  "ui.findings.variabled": "\uBCC0\uC218\uC5D0 \uB530\uB77C \uBCC0\uACBD {p0}\uAC1C",
  "ui.findings.displayFilterOnlySendingProtectionStaysActive": "{p1} {p0}. \uD45C\uC2DC\uB9CC \uBCC0\uACBD\uD558\uB294 \uD544\uD130\uC774\uBA70 \uC804\uC1A1 \uBCF4\uD638\uB294 \uACC4\uC18D \uC791\uB3D9\uD569\uB2C8\uB2E4.",
  "ui.findings.show": "\uD45C\uC2DC",
  "ui.findings.hide": "\uC228\uAE30\uAE30",
  "ui.findings.depthMutable2": "\uAE4A\uC774\uC5D0 \uB530\uB77C \uBCC0\uACBD",
  "ui.findings.variabled2": "\uBCC0\uC218\uC5D0 \uB530\uB77C \uBCC0\uACBD",
  "ui.findings.depthMutableItemsOutsideTolerance": "\uAE4A\uC774\uC5D0 \uB530\uB77C \uBCC0\uACBD\uB418\uB294 \uD56D\uBAA9 {p0}\uAC1C, \uD5C8\uC6A9 \uBC94\uC704 \uBC16 {p1}\uAC1C",
  "ui.findings.variable": "\uBCC0\uC218 \uC870\uAC74 \uD655\uC778 {p0}\uAC1C",
  "ui.findings.showMore": "\uB354 \uBCF4\uAE30",
  "ui.findings.outsideConfiguredTolerance": "\uC124\uC815\uD55C \uD5C8\uC6A9 \uBC94\uC704 \uBC16",
  "ui.findings.withinConfiguredTolerance": "\uC124\uC815\uD55C \uD5C8\uC6A9 \uBC94\uC704 \uB0B4",
  "ui.findings.showMore2": "{p0}\uAC1C \uB354 \uBCF4\uAE30",
  "ui.findings.itemCount": "\uD56D\uBAA9 {p0}\uAC1C",
  "ui.health.reference": "\uAE30\uC900",
  "ui.health.regenerate": "\uC7AC\uC0DD\uC131",
  "ui.health.newTurn": "\uC0C8 \uD134",
  "ui.health.ago": "{p0}\uD134 \uC804",
  "ui.health.latestTurn": "\uCD5C\uADFC \uD134",
  "ui.health.theConnectionOrModelChangedSoTheWholePrompt": "\uC5F0\uACB0 \uB610\uB294 \uBAA8\uB378\uC774 \uBCC0\uACBD\uB418\uC5B4 \uC804\uCCB4 \uD504\uB86C\uD504\uD2B8\uB97C \uB2E4\uC2DC \uCE90\uC2DC\uD569\uB2C8\uB2E4.",
  "ui.health.message": "\uBA54\uC2DC\uC9C0 {p0}, {p1}",
  "ui.health.changesStartAtThatIsInsideYourAllowedTail": "{p0}\uBD80\uD130 \uBCC0\uACBD\uB429\uB2C8\uB2E4. \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uB0B4\uC785\uB2C8\uB2E4.",
  "ui.health.cacheBreaksAt": "{p0}\uC5D0\uC11C \uCE90\uC2DC \uAE68\uC9D0.",
  "ui.health.thisIsTheStartingPromptTheTestsCompareAgainst": "\uD14C\uC2A4\uD2B8\uC5D0\uC11C \uBE44\uAD50 \uAE30\uC900\uC73C\uB85C \uC0AC\uC6A9\uD558\uB294 \uC2DC\uC791 \uD504\uB86C\uD504\uD2B8\uC785\uB2C8\uB2E4.",
  "ui.health.onlyNewTextWasAddedAtTheEndEverything": "\uB9E8 \uB05D\uC5D0 \uC0C8 \uD14D\uC2A4\uD2B8\uB9CC \uCD94\uAC00\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8 \uC55E\uC758 \uB0B4\uC6A9\uC740 \uBAA8\uB450 \uCE90\uC2DC\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4.",
  "ui.health.nothingChangedTheWholePromptStaysCached": "\uBCC0\uACBD\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC804\uCCB4 \uD504\uB86C\uD504\uD2B8\uC758 \uCE90\uC2DC\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4.",
  "ui.health.depth": "\uAE4A\uC774 {p0}{p1}",
  "ui.health.andTokens": " \uBC0F {p0}\uD1A0\uD070",
  "ui.health.isConsistentButAtRiskOfInvalidationDueTo": "{p0}\uB294 \uB3D9\uC77C\uD558\uC9C0\uB9CC, \uB098\uBA38\uC9C0 {p1}\uAC00 \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84({p2}) \uBC16\uC5D0\uC11C \uCE90\uC2DC \uAE68\uC9D0\uC744 \uC77C\uC73C\uCF1C \uCE90\uC2DC\uAC00 \uBB34\uD6A8\uD654\uB420 \uC704\uD5D8\uC774 \uC788\uC2B5\uB2C8\uB2E4",
  "ui.health.cacheConsistent": "\uCE90\uC2DC \uC77C\uAD00\uC131 \uC720\uC9C0 {p0}",
  "ui.health.recached": "\uB2E4\uC2DC \uCE90\uC2DC {p0}",
  "ui.health.new": "\uC0C8 \uB0B4\uC6A9 {p0}",
  "ui.health.message2": "\uBA54\uC2DC\uC9C0 {p0} \xB7 {p1}",
  "ui.health.changedPart": "\uBCC0\uACBD\uB41C \uBD80\uBD84",
  "ui.health.comesFrom": "\uCD9C\uCC98",
  "ui.health.healthFound": "\uC0C1\uD0DC \uC810\uAC80 \uACB0\uACFC",
  "ui.health.changesStartHereInsideYourAllowedTail": "\uC5EC\uAE30\uC11C\uBD80\uD130 \uBCC0\uACBD\uB418\uBA70 \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uB0B4\uC785\uB2C8\uB2E4. ",
  "ui.health.cacheBreaksHereBecauseThisIsOutsideYourTail": "\uC5EC\uAE30\uC11C \uCE90\uC2DC \uAE68\uC9D0\uC774 \uBC1C\uC0DD\uD569\uB2C8\uB2E4. \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uBC16\uC774\uBBC0\uB85C \uC804\uCCB4 \uCEE8\uD14D\uC2A4\uD2B8\uC758 \uCE90\uC2DC\uAC00 \uBB34\uD6A8\uD654\uB420 \uC704\uD5D8\uC774 \uC788\uC2B5\uB2C8\uB2E4. ",
  "ui.health.thisMessageSTextChangedFromThePreviousPrompt": "{p0}\uC774 \uBA54\uC2DC\uC9C0\uC758 \uD14D\uC2A4\uD2B8\uAC00 \uC774\uC804 \uD504\uB86C\uD504\uD2B8\uC640 \uB2EC\uB77C\uC84C\uC2B5\uB2C8\uB2E4.",
  "ui.health.thisMessageWasNotInThePreviousPromptAnd": "{p0}\uC774\uC804 \uD504\uB86C\uD504\uD2B8\uC5D0 \uC5C6\uB358 \uBA54\uC2DC\uC9C0\uAC00 \uAE30\uC874 \uBA54\uC2DC\uC9C0\uBCF4\uB2E4 \uC55E\uC5D0 \uC0BD\uC785\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "ui.health.thisMessageWasInThePreviousPromptAndIs": "{p0}\uC774\uC804 \uD504\uB86C\uD504\uD2B8\uC5D0 \uC788\uB358 \uBA54\uC2DC\uC9C0\uAC00 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4.",
  "ui.health.thisMessageDidNotChangeButItSitsAfter": "\uC774 \uBA54\uC2DC\uC9C0\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC558\uC9C0\uB9CC \uCE90\uC2DC \uAE68\uC9D0 \uC9C0\uC810 \uB4A4\uC5D0 \uC788\uC5B4 \uB2E4\uC2DC \uCE90\uC2DC\uD569\uB2C8\uB2E4.",
  "ui.health.newTextAtTheEndOfThePromptThis": "\uD504\uB86C\uD504\uD2B8 \uB05D\uC5D0 \uCD94\uAC00\uB41C \uC0C8 \uD14D\uC2A4\uD2B8\uC785\uB2C8\uB2E4. \uC815\uC0C1\uC801\uC778 \uC99D\uAC00\uC774\uBA70 \uCE90\uC2DC \uAE68\uC9D0\uC744 \uC77C\uC73C\uD0A4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "ui.health.thisMessageDidNotChangeAndSitsBeforeAny": "\uC774 \uBA54\uC2DC\uC9C0\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC558\uACE0 \uCE90\uC2DC \uAE68\uC9D0 \uC9C0\uC810\uBCF4\uB2E4 \uC55E\uC5D0 \uC788\uC5B4 \uCE90\uC2DC\uAC00 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "ui.health.partOfTheStartingPromptTheTestsCompareAgainst": "\uD14C\uC2A4\uD2B8\uC758 \uBE44\uAD50 \uAE30\uC900\uC778 \uC2DC\uC791 \uD504\uB86C\uD504\uD2B8\uC758 \uC77C\uBD80\uC785\uB2C8\uB2E4.",
  "ui.health.building": "\uC0DD\uC131 \uC911: {p0}",
  "ui.health.checkUnavailable": "\uC810\uAC80 \uBD88\uAC00",
  "ui.health.openAChat": "\uCC44\uD305\uC744 \uC5EC\uC138\uC694",
  "ui.health.yourCacheCheckWillAppearHere": "\uCE90\uC2DC \uC810\uAC80 \uACB0\uACFC\uAC00 \uC5EC\uAE30\uC5D0 \uD45C\uC2DC\uB429\uB2C8\uB2E4.",
  "ui.health.struggling": "\uB3C4\uC6C0\uC774 \uD544\uC694\uD558\uC2E0\uAC00\uC694? ",
  "ui.health.integratesWithThisExtensionToHelpMakeThingsCache": "\uAC00 \uC774 \uD655\uC7A5\uACFC \uC5F0\uB3D9\uB418\uC5B4 \uCE90\uC2DC \uC77C\uAD00\uC131\uC744 \uC720\uC9C0\uD558\uB3C4\uB85D \uB3C4\uC640\uC90D\uB2C8\uB2E4 :) \uC124\uCE58: ",
  "ui.health.here": "\uC5EC\uAE30",
  "ui.health.waitingForGeneration": "\uC0DD\uC131 \uC644\uB8CC \uB300\uAE30 \uC911",
  "ui.health.checkingHealth": "\uC0C1\uD0DC \uC810\uAC80 \uC911\u2026",
  "ui.health.refresh": "\uC0C8\uB85C\uACE0\uCE68",
  "ui.health.refreshCacheHealth": "\uCE90\uC2DC \uC0C1\uD0DC \uC0C8\uB85C\uACE0\uCE68",
  "ui.health.lastChecked": "\uB9C8\uC9C0\uB9C9 \uC810\uAC80: {p0}",
  "ui.health.categoriesHidden": "\uBD84\uB958\uAC00 \uC228\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4",
  "ui.health.selectACategoryAboveToShowItsFindings": "\uC704\uC5D0\uC11C \uBD84\uB958\uB97C \uC120\uD0DD\uD558\uBA74 \uD574\uB2F9 \uD56D\uBAA9\uC774 \uD45C\uC2DC\uB429\uB2C8\uB2E4.",
  "ui.health.nothingFlagged": "\uBC1C\uACAC\uB41C \uD56D\uBAA9 \uC5C6\uC74C",
  "ui.health.noConcreteCacheRisksFoundInThisCheck": "\uC774\uBC88 \uC810\uAC80\uC5D0\uC11C \uAD6C\uCCB4\uC801\uC778 \uCE90\uC2DC \uC704\uD5D8\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "ui.health.moreFindingsExceedTheReportLimit": "\uBCF4\uACE0\uC11C \uD55C\uB3C4\uB97C \uCD08\uACFC\uD55C \uBC1C\uACAC \uD56D\uBAA9\uC774 {p0}\uAC1C \uB354 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.health.updatesAfterGenerationFinishes": "\uC0DD\uC131\uC774 \uB05D\uB098\uBA74 \uAC31\uC2E0\uB429\uB2C8\uB2E4.",
  "ui.health.runAgain": "\uB2E4\uC2DC \uC2E4\uD589",
  "ui.health.simulateCaching": "\uCE90\uC2DC \uC2DC\uBBAC\uB808\uC774\uC158",
  "ui.health.testPromptsAndHistoricalCacheBehaviour": "\uD504\uB86C\uD504\uD2B8 \uD14C\uC2A4\uD2B8\uC640 \uACFC\uAC70 \uCE90\uC2DC \uB3D9\uC791",
  "ui.health.preparingSimulation": "\uC2DC\uBBAC\uB808\uC774\uC158 \uC900\uBE44 \uC911\u2026",
  "ui.health.cancel": "\uCDE8\uC18C",
  "ui.health.seeWhereYourCacheBreaks": "\uCE90\uC2DC \uAE68\uC9D0\uC774 \uBC1C\uC0DD\uD558\uB294 \uC9C0\uC810 \uD655\uC778",
  "ui.health.buildsYourNextFewPromptsAndShowsEveryMessage": "\uC774\uD6C4 \uBA87 \uCC28\uB840\uC758 \uD504\uB86C\uD504\uD2B8\uB97C \uAD6C\uC131\uD558\uC5EC \uBAA8\uB4E0 \uBA54\uC2DC\uC9C0\uB97C \uCC98\uC74C\uBD80\uD130 \uB05D\uAE4C\uC9C0 \uBCF4\uC5EC \uC8FC\uACE0, \uCE90\uC2DC \uAE68\uC9D0\uC744 \uC77C\uC73C\uD0A4\uB294 \uBA54\uC2DC\uC9C0\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",
  "ui.health.cleanupNeeded": "\uC815\uB9AC \uD544\uC694: {p0}{p1}",
  "ui.health.copy": `
\uBCF5\uC0AC\uBCF8: {p0}`,
  "ui.health.noTestFinished": "\uC644\uB8CC\uB41C \uD14C\uC2A4\uD2B8 \uC5C6\uC74C",
  "ui.health.cacheBrokeInOfTests": "\uD14C\uC2A4\uD2B8 {p1}\uAC1C \uC911 {p0}\uAC1C\uC5D0\uC11C \uCE90\uC2DC \uAE68\uC9D0",
  "ui.health.cacheHeldInAllTests": "\uD14C\uC2A4\uD2B8 {p0}\uAC1C \uBAA8\uB450 \uCE90\uC2DC \uC720\uC9C0",
  "ui.health.insideYourAllowedTail": "\uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uB0B4 {p0}\uAC1C",
  "ui.health.incompleteRun": "\uC644\uB8CC\uB418\uC9C0 \uC54A\uC740 \uC2E4\uD589",
  "ui.health.chooseATest": "\uD14C\uC2A4\uD2B8 \uC120\uD0DD",
  "ui.health.futureTurns": "\uC774\uD6C4 \uD134",
  "ui.health.pastTurns": "\uC774\uC804 \uD134",
  "ui.health.rebuiltWithYourCurrentSettingsSoThisIsNot": "\uD604\uC7AC \uC124\uC815\uC73C\uB85C \uC7AC\uAD6C\uC131\uD588\uC73C\uBBC0\uB85C \uB2F9\uC2DC \uC0C1\uD669\uC744 \uC815\uD655\uD788 \uC7AC\uD604\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "ui.health.historyMessagesClipped": "\uB300\uD654 \uAE30\uB85D \uBA54\uC2DC\uC9C0 {p0}\uAC1C \uC798\uB9BC",
  "ui.health.testDetails": "\uD14C\uC2A4\uD2B8 \uC0C1\uC138",
  "ui.health.testInput": "\uD14C\uC2A4\uD2B8 \uC785\uB825",
  "ui.health.savedOriginalPrompt": "\uC800\uC7A5\uB41C \uC6D0\uBCF8 \uD504\uB86C\uD504\uD2B8",
  "ui.health.savedCacheReadTokens": "\uC800\uC7A5\uB41C \uCE90\uC2DC \uC77D\uAE30 \uD1A0\uD070 {p0}\uAC1C",
  "ui.health.lumiCacheIsAlreadyRunningADiagnosticInThisBrowser": "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C LumiCache \uC9C4\uB2E8\uC774 \uC774\uBBF8 \uC9C4\uD589 \uC911\uC785\uB2C8\uB2E4. \uB05D\uB09C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  "ui.health.diagnosticRequestedByLumiAgent": "LumiAgent\uAC00 \uC694\uCCAD\uD55C \uC9C4\uB2E8\u2026",
  "ui.health.finishingCleanup": "\uC815\uB9AC \uB9C8\uBB34\uB9AC \uC911\u2026",
  "ui.keep-warm.stop": "\uC911\uC9C0",
  "ui.keep-warm.keepCacheWarm": "\uCE90\uC2DC \uC720\uC9C0",
  "ui.keep-warm.off": "\uAEBC\uC9D0",
  "ui.keep-warm.stopKeepingCacheWarm": "\uCE90\uC2DC \uC720\uC9C0 \uC911\uC9C0",
  "ui.keep-warm.onButCacheMonitoringIsOffSoThereIs": "\uCF1C\uC9D0: \uCE90\uC2DC \uBAA8\uB2C8\uD130\uB9C1\uC774 \uAEBC\uC838 \uC788\uC5B4 \uB2E4\uC2DC \uBCF4\uB0BC \uD504\uB86C\uD504\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4",
  "ui.keep-warm.onStartsAfterYourNextReply": "\uCF1C\uC9D0: \uB2E4\uC74C \uC751\uB2F5 \uD6C4 \uC2DC\uC791\uD569\uB2C8\uB2E4",
  "ui.keep-warm.keepingCacheWarm": "\uCE90\uC2DC \uC720\uC9C0 \uC911",
  "ui.keep-warm.keepingAnotherChatSCacheWarm": "\uB2E4\uB978 \uCC44\uD305\uC758 \uCE90\uC2DC \uC720\uC9C0 \uC911",
  "ui.keep-warm.ofUsed": "{p0} \xB7 {p1} \xB7 {p3}\uD68C \uC911 {p2}\uD68C \uC0AC\uC6A9",
  "ui.keep-warm.refreshingNow": "\uC9C0\uAE08 \uAC31\uC2E0 \uC911",
  "ui.keep-warm.nextIn": "\uB2E4\uC74C \uAC31\uC2E0\uAE4C\uC9C0 {p0}",
  "ui.keep-warm.on": "\uCF1C\uC9D0",
  "ui.keep-warm.onWaitingForAReply": "\uCF1C\uC9D0: \uC751\uB2F5 \uB300\uAE30 \uC911",
  "ui.keep-warm.resendsTheChatSLastPromptEveryMinuteUp": "\uC751\uB2F5 \uD6C4 \uCC44\uD305\uC758 \uB9C8\uC9C0\uB9C9 \uD504\uB86C\uD504\uD2B8\uB97C {p0}\uBD84\uB9C8\uB2E4 \uCD5C\uB300 {p2}\uD68C \uB2E4\uC2DC \uBCF4\uB0B4 \uCE90\uC2DC\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4. \uC124\uC815\uC5D0\uC11C \uBCC0\uACBD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.keep-warm.turnOff": "\uB044\uAE30",
  "ui.keep-warm.keepCacheWarm2": "\uCE90\uC2DC \uC720\uC9C0",
  "ui.settings.saveSettings": "\uC124\uC815 \uC800\uC7A5",
  "ui.settings.enterValidWholeNumbers": "\uC62C\uBC14\uB978 \uC815\uC218\uB97C \uC785\uB825\uD558\uC138\uC694",
  "ui.settings.unsavedChanges": "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uBCC0\uACBD \uC0AC\uD56D",
  "ui.settings.cacheBreakBehavior": "\uCE90\uC2DC \uAE68\uC9D0 \uC2DC \uB3D9\uC791",
  "ui.settings.pauseAndReview": "\uC77C\uC2DC \uC815\uC9C0 \uD6C4 \uAC80\uD1A0",
  "ui.settings.warnAndSend": "\uACBD\uACE0 \uD6C4 \uC804\uC1A1",
  "ui.settings.off": "\uAEBC\uC9D0",
  "ui.settings.mutableTail": "\uBCC0\uACBD \uD5C8\uC6A9 \uB05D\uBD80\uBD84",
  "ui.settings.acceptableDepth": "\uD5C8\uC6A9 \uAE4A\uC774",
  "ui.settings.historyTokenLimit": "\uB300\uD654 \uAE30\uB85D \uD1A0\uD070 \uD55C\uB3C4",
  "ui.settings.notConsidered": "\uACE0\uB824\uD558\uC9C0 \uC54A\uC74C",
  "ui.settings.depthCountsHistoryMessagesFromTheMostRecentBlank": "\uAE4A\uC774\uB294 \uAC00\uC7A5 \uCD5C\uADFC \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB300\uD654 \uAE30\uB85D\uC758 \uBA54\uC2DC\uC9C0 \uC218\uB97C \uC149\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uBCF8\uAC12({p0})\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uD1A0\uD070 \uD55C\uB3C4\uB97C \uBE44\uC6B0\uBA74 \uBB34\uC2DC\uD558\uBA70, \uC124\uC815\uD558\uBA74 \uAE4A\uC774 \uC81C\uD55C\uACFC \uD568\uAED8 \uC801\uC6A9\uD569\uB2C8\uB2E4.",
  "ui.settings.consistency": "\uC77C\uAD00\uC131",
  "ui.settings.forceCacheConsistency": "\uCE90\uC2DC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0",
  "ui.settings.restorePriorPromptContentBeforeSending": "\uC804\uC1A1 \uC804\uC5D0 \uC774\uC804 \uD504\uB86C\uD504\uD2B8 \uB0B4\uC6A9\uC744 \uBCF5\uC6D0\uD569\uB2C8\uB2E4.",
  "ui.settings.moveOutOfRangeInjections": "\uBC94\uC704 \uBC16 \uC0BD\uC785 \uB0B4\uC6A9\uC758 \uC774\uB3D9 \uC704\uCE58",
  "ui.settings.afterTheLastMessage": "\uB9C8\uC9C0\uB9C9 \uBA54\uC2DC\uC9C0 \uB4A4",
  "ui.settings.atTheAllowedBoundary": "\uD5C8\uC6A9 \uACBD\uACC4",
  "ui.settings.periodicRefresh": "\uC8FC\uAE30\uC801 \uAC31\uC2E0",
  "ui.settings.allowScheduledCacheBreaks": "\uC608\uC57D\uB41C \uCE90\uC2DC \uAE68\uC9D0 \uD5C8\uC6A9",
  "ui.settings.applyCurrentPromptChangesAfterASetNumberOf": "\uC815\uD574\uC9C4 \uC751\uB2F5 \uD69F\uC218 \uD6C4 \uD604\uC7AC \uD504\uB86C\uD504\uD2B8 \uBCC0\uACBD \uC0AC\uD56D\uC744 \uBC18\uC601\uD569\uB2C8\uB2E4.",
  "ui.settings.successfulRepliesBetweenRefreshes": "\uAC31\uC2E0 \uC0AC\uC774\uC758 \uC131\uACF5\uD55C \uC751\uB2F5 \uC218",
  "ui.settings.cacheLifetime": "\uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04",
  "ui.settings.setLongCacheLifetime": "\uAE34 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04 \uC124\uC815",
  "ui.settings.asksSupportedProvidersToKeepYourCacheLongerAfter": "\uC9C0\uC6D0\uD558\uB294 \uC81C\uACF5\uC790\uC5D0\uAC8C \uB9C8\uC9C0\uB9C9 \uC694\uCCAD \uC774\uD6C4 \uCE90\uC2DC\uB97C \uB354 \uC624\uB798 \uC720\uC9C0\uD558\uB3C4\uB85D \uC694\uCCAD\uD569\uB2C8\uB2E4. \uCE90\uC2DC \uC4F0\uAE30 \uBE44\uC6A9\uC774 \uB298\uC5B4\uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.settings.supportedAnthropicAndNanoGPTClaudeConnectionsSetThisIn": "\uC9C0\uC6D0: {p0}. Anthropic \uBC0F NanoGPT Claude \uC5F0\uACB0\uC740 \uAC01 \uC5F0\uACB0 \uC124\uC815\uC5D0\uC11C \uC9C0\uC815\uD569\uB2C8\uB2E4. \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uC774 \uB108\uBB34 \uC9E7\uC744 \uC218 \uC788\uC73C\uBA74 \uC0C1\uD0DC \uC810\uAC80 \uC0C1\uB2E8\uC5D0 \uACBD\uACE0\uD569\uB2C8\uB2E4.",
  "ui.settings.keepCacheWarm": "\uCE90\uC2DC \uC720\uC9C0",
  "ui.settings.periodicallyResendsTheChatSLastPromptToPrevent": "\uCE90\uC2DC \uB9CC\uB8CC\uB97C \uB9C9\uAE30 \uC704\uD574 \uCC44\uD305\uC758 \uB9C8\uC9C0\uB9C9 \uD504\uB86C\uD504\uD2B8\uB97C \uC8FC\uAE30\uC801\uC73C\uB85C \uB2E4\uC2DC \uBCF4\uB0C5\uB2C8\uB2E4.",
  "ui.settings.minutesBetweenRefreshes": "\uAC31\uC2E0 \uAC04\uACA9(\uBD84)",
  "ui.settings.maximumRefreshesAfterEachReply": "\uC751\uB2F5\uB2F9 \uCD5C\uB300 \uAC31\uC2E0 \uD69F\uC218",
  "ui.settings.startsAfterASuccessfulReplySetTheInterval30s": "\uC751\uB2F5\uC774 \uC131\uACF5\uD55C \uB4A4 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC81C\uACF5\uC790\uC758 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04\uBCF4\uB2E4 \uC57D 30\uCD08 \uC9E7\uAC8C \uAC04\uACA9\uC744 \uC124\uC815\uD558\uC138\uC694. \uC785\uB825\uCC3D \uC11C\uB78D\uC5D0\uC11C\uB3C4 \uCF1C\uAC70\uB098 \uB04C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.simulation.lumiverseDidNotAnswerWithinSecondsYourChatWas": "Lumiverse\uAC00 {p2}\uCD08 \uC548\uC5D0 {p0} {p1} \uC694\uCCAD\uC5D0 \uC751\uB2F5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uCC44\uD305\uC740 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "ui.simulation.lumiverseReturned": "Lumiverse \uC751\uB2F5 \uCF54\uB4DC: {p0}.",
  "ui.simulation.lumiverseReturnedAnUnexpectedSimulationCopyTheSourceChat": "Lumiverse\uAC00 \uC608\uC0C1\uACFC \uB2E4\uB978 \uC2DC\uBBAC\uB808\uC774\uC158 \uBCF5\uC0AC\uBCF8\uC744 \uBC18\uD658\uD588\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uCC44\uD305\uC740 \uC218\uC815\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "ui.simulation.theConversationIsTooLargeToCopyForThis": "\uC774 \uB300\uD654\uB294 \uC2DC\uBBAC\uB808\uC774\uC158\uC6A9\uC73C\uB85C \uBCF5\uC0AC\uD558\uAE30\uC5D0 \uB108\uBB34 \uD07D\uB2C8\uB2E4(6,400\uB9CC \uC790). \uCE90\uC2DC \uC0C1\uD0DC \uC810\uAC80\uC740 \uACC4\uC18D \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.simulation.theTemporaryBranchCouldNotBeRemoved": "\uC784\uC2DC \uBD84\uAE30 {p0}\uC744(\uB97C) \uC0AD\uC81C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "ui.simulation.theSimulationSTemporaryPresetProfileCouldNotBe": "\uC2DC\uBBAC\uB808\uC774\uC158\uC758 \uC784\uC2DC \uD504\uB9AC\uC14B \uD504\uB85C\uD544 {p0}\uC744(\uB97C) \uC0AD\uC81C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
  "ui.simulation.theTemporaryBranchCouldNotBeRemoved2": "\uC784\uC2DC \uBD84\uAE30 {p0}\uC744(\uB97C) \uC0AD\uC81C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {p1}",
  "ui.simulation.simulationFailed": "\uC2DC\uBBAC\uB808\uC774\uC158\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.",
  "ui.timeline.systemPrompt": "\uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8",
  "ui.timeline.character": "\uCE90\uB9AD\uD130",
  "ui.timeline.persona": "\uD398\uB974\uC18C\uB098",
  "ui.timeline.worldInfo": "\uC6D4\uB4DC \uC815\uBCF4",
  "ui.timeline.story": "\uC774\uC57C\uAE30",
  "ui.timeline.injection": "\uC0BD\uC785",
  "ui.timeline.memory": "\uBA54\uBAA8\uB9AC",
  "ui.timeline.extension": "\uD655\uC7A5",
  "ui.timeline.other": "\uAE30\uD0C0",
  "ui.timeline.new": "\uC0C8 \uB0B4\uC6A9",
  "ui.timeline.recached": "\uB2E4\uC2DC \uCE90\uC2DC\uB428",
  "ui.timeline.changed": "\uBCC0\uACBD\uB428",
  "ui.timeline.added": "\uCD94\uAC00\uB428",
  "ui.timeline.removed": "\uC0AD\uC81C\uB428",
  "ui.timeline.tok": "\uC57D {p0}\uD1A0\uD070",
  "ui.timeline.turn": "\uD134 {p0} \xB7 {p1}",
  "ui.timeline.changeStartsHereInsideYourAllowedTail": "\uC5EC\uAE30\uC11C\uBD80\uD130 \uBCC0\uACBD\uB418\uBA70 \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uB0B4\uC785\uB2C8\uB2E4.",
  "ui.timeline.cacheBreaksHereBecauseThisIsOutsideYourTail": "\uC5EC\uAE30\uC11C \uCE90\uC2DC \uAE68\uC9D0\uC774 \uBC1C\uC0DD\uD569\uB2C8\uB2E4. \uD5C8\uC6A9\uB41C \uB05D\uBD80\uBD84 \uBC16\uC774\uBBC0\uB85C \uC804\uCCB4 \uCEE8\uD14D\uC2A4\uD2B8\uC758 \uCE90\uC2DC\uAC00 \uBB34\uD6A8\uD654\uB420 \uC704\uD5D8\uC774 \uC788\uC2B5\uB2C8\uB2E4.",
  "ui.timeline.depthInThePreviousPrompt": "\uC774\uC804 \uD504\uB86C\uD504\uD2B8\uC758 \uAE4A\uC774 {p0}",
  "ui.timeline.nextD": "\uB2E4\uC74C \uAE4A\uC774 {p0}",
  "ui.timeline.depthOnceSent": "\uC804\uC1A1 \uD6C4 \uAE4A\uC774 {p0}",
  "ui.timeline.promptTimelineFirstMessageToLast": "\uD504\uB86C\uD504\uD2B8 \uD0C0\uC784\uB77C\uC778: \uCCAB \uBA54\uC2DC\uC9C0\uBD80\uD130 \uB9C8\uC9C0\uB9C9\uAE4C\uC9C0",
  "ui.timeline.message": "\uBA54\uC2DC\uC9C0 {p0}",
  "ui.timeline.openDetails": "\uC0C1\uC138 \uBCF4\uAE30",
  "ui.timeline.promptOverview": "\uD504\uB86C\uD504\uD2B8 \uAC1C\uC694",
  "ui.timeline.messages": "{p0} \xB7 \uBA54\uC2DC\uC9C0 {p1}\uAC1C",
  "ui.timeline.changeCount": "\uBCC0\uACBD {p0}\uAC1C",
  "ui.timeline.of": "{p1}\uAC1C \uC911 {p0}\uAC1C",
  "ui.timeline.previousChange": "\uC774\uC804 \uBCC0\uACBD",
  "ui.timeline.nextChange": "\uB2E4\uC74C \uBCC0\uACBD",
  "labels.category.Worldinfo": "\uC6D4\uB4DC \uC815\uBCF4",
  "labels.category.Preset": "\uD504\uB9AC\uC14B",
  "labels.category.Compose": "\uAD6C\uC131",
  "labels.category.Regex": "\uC815\uADDC\uC2DD",
  "labels.category.History": "\uB300\uD654 \uAE30\uB85D",
  "labels.category.Character": "\uCE90\uB9AD\uD130",
  "labels.category.Persona": "\uD398\uB974\uC18C\uB098",
  "labels.category.Context": "\uCEE8\uD14D\uC2A4\uD2B8",
  "labels.category.Connection": "\uC5F0\uACB0",
  "labels.category.Simulation": "\uC2DC\uBBAC\uB808\uC774\uC158",
  "labels.category.DepthMutable": "\uAE4A\uC774\uC5D0 \uB530\uB77C \uBCC0\uACBD",
  "labels.category.Variabled": "\uBCC0\uC218\uC5D0 \uB530\uB77C \uBCC0\uACBD",
  "labels.role.system": "\uC2DC\uC2A4\uD15C",
  "labels.role.user": "\uC0AC\uC6A9\uC790",
  "labels.role.assistant": "\uC5B4\uC2DC\uC2A4\uD134\uD2B8",
  "labels.role.tool": "\uB3C4\uAD6C",
  "labels.role.function": "\uD568\uC218",
  "labels.role.developer": "\uAC1C\uBC1C\uC790",
  "labels.field.description": "\uC124\uBA85",
  "labels.field.personality": "\uC131\uACA9",
  "labels.field.scenario": "\uC2DC\uB098\uB9AC\uC624",
  "labels.field.system_prompt": "\uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8",
  "labels.field.post_history_instructions": "\uB300\uD654 \uAE30\uB85D \uB4A4 \uC9C0\uC2DC\uBB38",
  "labels.field.persona": "\uD398\uB974\uC18C\uB098",
  "labels.field.acceptableDepth": "\uD5C8\uC6A9 \uAE4A\uC774",
  "labels.field.acceptableTokens": "\uB300\uD654 \uAE30\uB85D \uD1A0\uD070 \uD55C\uB3C4",
  "labels.field.refreshEvery": "\uAC31\uC2E0 \uC0AC\uC774\uC758 \uC131\uACF5\uD55C \uC751\uB2F5 \uC218",
  "labels.field.autoRefreshMinutes": "\uAC31\uC2E0 \uAC04\uACA9(\uBD84)",
  "labels.field.autoRefreshLimit": "\uC751\uB2F5\uB2F9 \uCD5C\uB300 \uAC31\uC2E0 \uD69F\uC218",
  "labels.field.forceConsistency": "\uCE90\uC2DC \uC77C\uAD00\uC131 \uAC15\uC81C \uC720\uC9C0",
  "labels.field.refreshEnabled": "\uC608\uC57D\uB41C \uCE90\uC2DC \uAE68\uC9D0 \uD5C8\uC6A9",
  "labels.field.autoRefreshEnabled": "\uCE90\uC2DC \uC720\uC9C0",
  "labels.field.cacheTtl": "\uAE34 \uCE90\uC2DC \uC720\uD6A8 \uC2DC\uAC04 \uC124\uC815",
  "ui.timeline.depthShort": "\uAE4A\uC774 {p0}",
  "health.regex.anyDepth": "\uC81C\uD55C \uC5C6\uC74C",
  "health.scenarios.sample.lantern": "\uB4F1\uBD88",
  "health.scenarios.sample.harbour": "\uD56D\uAD6C",
  "health.scenarios.sample.garden": "\uC815\uC6D0",
  "health.scenarios.sample.compass": "\uB098\uCE68\uBC18",
  "health.scenarios.sample.rain": "\uBE44",
  "health.scenarios.sample.window": "\uCC3D\uBB38",
  "health.scenarios.sample.bridge": "\uB2E4\uB9AC",
  "health.scenarios.sample.letter": "\uD3B8\uC9C0",
  "frontend.monitoringOffBadge": "\uAEBC\uC9D0",
  "labels.rawRole.system": "\uC2DC\uC2A4\uD15C",
  "labels.rawRole.user": "\uC0AC\uC6A9\uC790",
  "labels.rawRole.assistant": "\uC5B4\uC2DC\uC2A4\uD134\uD2B8",
  "labels.rawRole.tool": "\uB3C4\uAD6C",
  "labels.rawRole.function": "\uD568\uC218",
  "labels.rawRole.developer": "\uAC1C\uBC1C\uC790",
  "guard.plannedCacheRefresh": "\uACC4\uD68D\uB41C \uCE90\uC2DC \uAC31\uC2E0."
};

// src/i18n/index.ts
var DEFAULT_LOCALE = "en";
var BUNDLED_CATALOGS = { ko: ko_default };
function createTranslator(locale = DEFAULT_LOCALE, catalogs = BUNDLED_CATALOGS) {
  const language = locale.toLowerCase().split("-")[0];
  return (key, values = {}) => {
    const message = catalogs[language]?.[key] || en_default[key];
    if (!message)
      throw new Error(`Missing message: ${key}`);
    return message.replace(/\{p\d+\}/g, (parameter) => {
      const name = parameter.slice(1, -1);
      if (!Object.hasOwn(values, name))
        throw new Error(`Missing parameter ${name}: ${key}`);
      return String(values[name]);
    });
  };
}
var APP_LOCALE = "ko";
var t = createTranslator(APP_LOCALE);

// src/shared.ts
var DEFAULT_ACCEPTABLE_DEPTH = 2;
var DEFAULT_SETTINGS = {
  mode: "warn",
  acceptableDepth: null,
  acceptableTokens: null,
  forceConsistency: false,
  overflowPlacement: "end",
  refreshEnabled: true,
  refreshEvery: 20,
  autoRefreshEnabled: false,
  autoRefreshMinutes: 10,
  autoRefreshLimit: 3,
  cacheTtl: true,
  hiddenCategories: []
};
var COVERAGE = t("shared.comparesAssembledPromptsBeforeSendingLaterHostProviderChanges");
function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}
var LUMIBOOKS_IDS = ["lumi_books_ko", "lumi_books"];
var cacheModeEndpoint = (user, publisher = LUMIBOOKS_IDS[0]) => `${publisher}.cache_mode.${Array.from(new TextEncoder().encode(user), (byte) => byte.toString(16).padStart(2, "0")).join("")}`;

// src/integrations.ts
var PLANNED_BREAK_IDS = ["anon_memory_lv", "anon_world_lv"];
var isMissingEndpoint = (error) => /not registered/i.test(errorText(error));
async function readOptionalEndpoint(api, endpoint) {
  try {
    return { value: await api.rpcPool.read(endpoint) };
  } catch (error) {
    if (isMissingEndpoint(error))
      return null;
    throw error;
  }
}
function record(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : null;
}
async function readLumiBooksMode(api, user) {
  let first = null;
  for (const publisher of LUMIBOOKS_IDS) {
    const result = await readOptionalEndpoint(api, cacheModeEndpoint(user, publisher));
    if (!result)
      continue;
    const candidate = { publisher, mode: record(result.value) };
    if (candidate.mode?.cacheFriendly === true)
      return candidate;
    first ??= candidate;
  }
  return first;
}
async function plannedBreakEpoch(api, user, chatId) {
  const parts = [];
  const books = await readLumiBooksMode(api, user);
  if (books?.mode?.cacheFriendly === true) {
    const epoch = record((await readOptionalEndpoint(api, `${books.publisher}.cache_epoch.${chatId}`))?.value)?.epoch;
    parts.push([books.publisher, books.mode.codexEnabled === false ? "no-codex" : "codex", typeof epoch === "string" ? epoch : ""]);
  }
  for (const publisher of PLANNED_BREAK_IDS) {
    const epoch = record((await readOptionalEndpoint(api, `${publisher}.cache_epoch.${chatId}`))?.value)?.epoch;
    if (typeof epoch === "string")
      parts.push([publisher, epoch]);
  }
  if (parts.length === 1 && parts[0][0] === "lumi_books")
    return `${parts[0][1]}:${parts[0][2]}`;
  return parts.length ? JSON.stringify(parts) : null;
}

// src/baseline.ts
import { createHash } from "crypto";
import { promisify } from "util";
import { gunzip, gzip } from "zlib";
var responses = (message) => Math.max(message.swipes.filter((swipe) => swipe.trim()).length, message.content.trim() ? 1 : 0);
function supersededBy(messages, mark) {
  return messages.some((message) => !message.is_user && (message.index_in_chat > mark.index ? responses(message) > 0 : message.index_in_chat === mark.index && responses(message) > mark.swipes));
}
var DIRECTORY = "baselines";
var MAX_FILES = 128;
var pack = promisify(gzip);
var unpack = promisify(gunzip);
var hash = (value) => createHash("sha256").update(value).digest("hex").slice(0, 32);

class BaselineStore {
  api;
  queue = Promise.resolve();
  constructor(api) {
    this.api = api;
  }
  prefix(chat) {
    return `${DIRECTORY}/${hash(chat)}.`;
  }
  path(chat, scope) {
    return `${this.prefix(chat)}${scope ? hash(scope) : "main"}.json.gz`;
  }
  enqueue(task) {
    const result = this.queue.then(task, task);
    this.queue = result.catch(() => {});
    return result;
  }
  load(user, chat, scope) {
    return this.enqueue(async () => {
      const path = this.path(chat, scope);
      if (!await this.api.userStorage.exists(path, user))
        return null;
      const saved = JSON.parse(new TextDecoder().decode(await unpack(await this.api.userStorage.readBinary(path, user))));
      return saved.reply && supersededBy(await this.api.chat.getMessages(chat), saved.reply) ? null : saved;
    });
  }
  save(user, chat, scope, saved, replyId) {
    this.enqueue(async () => {
      const reply = replyId ? (await this.api.chat.getMessages(chat)).find((message) => message.id === replyId) : undefined;
      const stored = reply ? { ...saved, reply: { index: reply.index_in_chat, swipes: responses(reply) } } : saved;
      await this.api.userStorage.writeBinary(this.path(chat, scope), new Uint8Array(await pack(JSON.stringify(stored))), user);
      await this.prune(user);
    }).catch((error) => console.warn("[LumiCache] Could not save the baseline:", error));
  }
  clear(user, chat) {
    this.enqueue(async () => {
      const files = await this.files(user);
      for (const file of files)
        if (file.startsWith(this.prefix(chat)))
          await this.api.userStorage.delete(file, user);
    }).catch((error) => console.warn("[LumiCache] Could not remove the baseline:", error));
  }
  async files(user) {
    return (await this.api.userStorage.list(DIRECTORY, user)).map((file) => file.startsWith(`${DIRECTORY}/`) ? file : `${DIRECTORY}/${file}`);
  }
  async prune(user) {
    const files = await this.files(user);
    if (files.length <= MAX_FILES)
      return;
    const dated = await Promise.all(files.map(async (file) => ({ file, at: Date.parse((await this.api.userStorage.stat(file, user)).modifiedAt) })));
    dated.sort((a, b) => a.at - b.at);
    for (const { file } of dated.slice(0, files.length - MAX_FILES))
      await this.api.userStorage.delete(file, user);
  }
}

// src/i18n/labels.ts
function categoryLabel(category) {
  return {
    "World info": t("labels.category.Worldinfo"),
    Preset: t("labels.category.Preset"),
    Compose: t("labels.category.Compose"),
    Regex: t("labels.category.Regex"),
    History: t("labels.category.History"),
    Character: t("labels.category.Character"),
    Persona: t("labels.category.Persona"),
    Context: t("labels.category.Context"),
    Connection: t("labels.category.Connection"),
    Simulation: t("labels.category.Simulation"),
    "Depth Mutable": t("labels.category.DepthMutable"),
    Variabled: t("labels.category.Variabled")
  }[category];
}
function roleLabel(role, raw = false) {
  const labels = {
    system: raw ? t("labels.rawRole.system") : t("labels.role.system"),
    user: raw ? t("labels.rawRole.user") : t("labels.role.user"),
    assistant: raw ? t("labels.rawRole.assistant") : t("labels.role.assistant"),
    tool: raw ? t("labels.rawRole.tool") : t("labels.role.tool"),
    function: raw ? t("labels.rawRole.function") : t("labels.role.function"),
    developer: raw ? t("labels.rawRole.developer") : t("labels.role.developer")
  };
  return labels[role] ?? (raw ? role : role[0].toUpperCase() + role.slice(1));
}
function fieldLabel(key, spaced = false) {
  const labels = {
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
    cacheTtl: t("labels.field.cacheTtl")
  };
  const label = labels[key] ?? key;
  return spaced ? label.replaceAll("_", " ") : label;
}

// src/health/macro-syntax.ts
class ScanLimit extends Error {
  constructor() {
    super(t("health.macro-syntax.macroAnalysisExceededItsWorkOrNestingLimit"));
  }
}
var MAX_NODES = 1e5;
var MAX_DEPTH = 512;
function parseMacros(source) {
  let at = 0, count = 0;
  const push = (list, text) => {
    if (text)
      list.push({ type: "text", value: text });
  };
  const sequence = (depth, mode) => {
    if (depth > MAX_DEPTH)
      throw new ScanLimit;
    const nodes = [];
    let start = at;
    while (at < source.length) {
      if (mode !== "document" && (source.startsWith("}}", at) || source.startsWith("::", at) || mode === "word" && /[ \t]/.test(source[at])))
        break;
      if (source[at] === "\\" && /[{}]/.test(source[at + 1] ?? "")) {
        push(nodes, source.slice(start, at));
        push(nodes, source[at + 1] === "{" ? "\x01" : "\x02");
        at += 2;
        start = at;
        continue;
      }
      if (source.startsWith("{{", at)) {
        push(nodes, source.slice(start, at));
        nodes.push(call(depth + 1));
        start = at;
      } else
        at++;
    }
    push(nodes, source.slice(start, at));
    return pair(nodes, depth);
  };
  const call = (depth) => {
    if (++count > MAX_NODES || depth > MAX_DEPTH)
      throw new ScanLimit;
    const start = at;
    at += 2;
    const skip = () => {
      while (/[ \t]/.test(source[at] ?? ""))
        at++;
    };
    skip();
    let flags = "", name = "";
    const args = [];
    if (source.startsWith("//", at)) {
      const end = source.indexOf("}}", at + 2);
      at = end < 0 ? source.length : end + 2;
      return { type: "call", name: "comment", flags: "", args: [], start, end: at, literal: source.slice(start, Math.min(at, start + 180)) };
    }
    while (/[!?~>#/]/.test(source[at] ?? ""))
      flags += source[at++];
    skip();
    const shorthand = /[.$@]/.test(source[at] ?? "") ? source[at++] : "";
    const idStart = at;
    while (/[\w-]/.test(source[at] ?? "") && !(shorthand && (source.startsWith("--", at) || source.startsWith("-=", at))))
      at++;
    name = source.slice(idStart, at).toLowerCase();
    skip();
    if (shorthand) {
      const key = name, scope = shorthand === "$" ? "gvar" : shorthand === "@" ? "chatvar" : "var";
      const op = ["++", "--", "+=", "-=", "||", "??", "==", "!=", ">=", "<=", "=", ">", "<"].find((op) => source.startsWith(op, at)) ?? "";
      at += op.length;
      skip();
      name = (op === "=" ? "set" : op === "++" ? "inc" : op === "--" ? "dec" : op === "+=" || op === "-=" ? "add" : "get") + scope;
      args.push([{ type: "text", value: key }]);
      if (op && op !== "++" && op !== "--") {
        const value = sequence(depth, "argument");
        if (op === "-=")
          value.unshift({ type: "text", value: "-" });
        args.push(value);
      }
    } else {
      while (at < source.length && !source.startsWith("}}", at)) {
        if (source[at] === ":") {
          at += source.startsWith("::", at) ? 2 : 1;
          args.push(sequence(depth, "argument"));
        } else {
          skip();
          if (source.startsWith("}}", at) || at >= source.length)
            break;
          const word = sequence(depth, "word");
          if (word.length === 1 && word[0].type === "text" && /^[.$@][a-z][\w-]*$/i.test(word[0].value)) {
            const text = word[0].value;
            word[0] = { type: "call", name: text[0] === "$" ? "getgvar" : text[0] === "@" ? "getchatvar" : "getvar", flags: "", args: [[{ type: "text", value: text.slice(1) }]], start, end: at, literal: text };
          }
          args.push(word);
        }
      }
    }
    if (source.startsWith("}}", at))
      at += 2;
    return { type: "call", name, flags, args, start, end: at, literal: source.slice(start, Math.min(at, start + 180)) + (at - start > 180 ? "\u2026" : "") };
  };
  const pair = (nodes, depth) => {
    const stacks = new Map, ends = new Map;
    for (let i = 0;i < nodes.length; i++) {
      const node = nodes[i];
      if (node.type !== "call")
        continue;
      let stack = stacks.get(node.name);
      if (!stack)
        stacks.set(node.name, stack = []);
      if (node.flags.includes("/")) {
        const open = stack.pop();
        if (open !== undefined)
          ends.set(open, i);
      } else
        stack.push(i);
    }
    const range = (from, to, nesting) => {
      if (nesting > MAX_DEPTH)
        throw new ScanLimit;
      const result = [];
      for (let i = from;i < to; i++) {
        const node = nodes[i];
        if (node.type === "call" && node.flags.includes("/"))
          continue;
        const end = ends.get(i);
        if (node.type === "call" && end !== undefined && end < to) {
          result.push({ ...node, body: range(i + 1, end, nesting + 1), bodyLiteral: source.slice(node.end, nodes[end].start) });
          i = end;
        } else
          result.push(node);
      }
      return result;
    };
    return range(0, nodes.length, depth);
  };
  return sequence(0, "document");
}

// src/health/macro-catalog.ts
var names = (text) => new Set(text.trim().split(/\s+/));
var CLOCK = names("time date weekday isotime isodate datetimeformat chatage chat_age");
var TURN = names(`
  messagecount message_count lastmessageid last_message_id lastmessage last_message lastusermessage last_user_message
  lastcharmessage last_char_message lastbotmessage lastmessagename last_message_name input userinput user_input
  loomlastusermessage loomlastcharmessage loomlastmessagename lumiamessagecount lumiaooctrigger
  firstincludedmessageid first_included_message_id firstdisplayedmessageid first_displayed_message_id
  lastswipeid last_swipe_id currentswipeid current_swipe_id rejectedswipe rejected_swipe rejectedgeneration regeneratedmessage
  lastgenerationtype last_generation_type messagesby messages_by msgby
`);
var FOCUS = names(`
  chargroupfocused charfocused char_group_focused chargroupfocuseddescription charfocuseddescription char_group_focused_description
  chargroupfocusedpersonality charfocusedpersonality char_group_focused_personality groupothers group_others
  grouplastspeaker group_last_speaker
`);
var ROOM_TURN = names("currentplayer current_player currentturn current_turn");
var FETCHED = t("health.macro-catalog.lumiverseFetchesThisForEachGenerationSoItCan");
var LORE = t("health.macro-catalog.thisIsFilledByWhicheverLoreEntriesActivate");
var RETRIEVED = new Map([
  ...[...names(`
    memories memoriesraw memoriesactive memoriescount longtermmemory chatmemory ltm
    databank databankraw databankactive databankcount databankmemory documents knowledgebank
    entities entityfacts relationships arc memorysalience cortexactive entitycount charactercolors
    websearchcontext web_search_context lumiacouncildeliberation loomcouncilresult
  `)].map((name) => [name, FETCHED]),
  ["loomsummary", t("health.macro-catalog.thisChangesEachTimeLoomWritesANewSummary")],
  ["outlet", LORE],
  ["wi_marker", LORE],
  ["wimarker", LORE]
]);
var SETTINGS = names("ismobile is_mobile usercolormode user_color_mode colormode color_mode hasextension has_extension");
var CARD = names(`
  char charname description chardescription personality charpersonality scenario charscenario original
  mesexamples mes_examples examplemessages mesexamplesraw mes_examples_raw system charprompt charsystem charsystemprompt
  charposthistoryinstructions char_post_history_instructions charinstruction jailbreak charjailbreak
  chardepthprompt char_depth_prompt depth_prompt charcreatornotes char_creator_notes creatornotes
  charversion char_version charcreator char_creator firstmessage firstmes first_message
  chartags char_tags charactertags tags tag tagat tag_at chartagat nthtag tagcount tag_count tags_count numtags chartagcount hastag has_tag chartag char_tag tagged
`);
var FIXED = new Set([...CARD, ...names(`
  user notchar not_char group groupnotmuted group_not_muted groupmembercount group_member_count
  isgroupchat is_group_chat groupcardmode group_card_mode isnarrator is_narrator
  ismultiplayer is_multiplayer ismultiplayerroom is_multiplayer_room playercount player_count playerscount players_count
  players player_names playernames hostname host_name chatid chat_id
  persona userpersona persona_outlet personaoutlet
  sub subjectivepronoun personasubjectivepronoun obj objectivepronoun personaobjectivepronoun
  poss possessivepronoun personapossessivepronoun ref reflexivepronoun personareflexivepronoun
  poss_p possessivepronounstandalone personapossessivepronounstandalone
  model maxprompt maxprompttokens max_prompt maxcontext maxcontexttokens max_context maxresponse maxresponsetokens max_response
  reasoningprefix reasoning_prefix reasoningsuffix reasoning_suffix mcptools mcp_tools mcptoolsactive mcp_tools_active
  promptblockrole prompt_block_role blockrole promptblockposition prompt_block_position blockposition promptblockdepth prompt_block_depth blockdepth
  regexinstalled regex_installed hasregex has_regex banned space newline nl n
  lumiadef lumiabehavior lumiapersonality loomstyle loomutils loomretrofits lumiaooc lumiaoocerotic lumiaooceroticbleed
  lumiacouncilinst lumiaself lumiacouncilmodeactive lumiaquirks lumiacouncilquirks lumiastatesynthesis
  lumiacounciltoolsactive lumiacounciltoolslist loomsummaryprompt loomsovhandactive
`)]);
var PURE = names(`
  eq ne not gt lt gte lte empty isempty blank isblank number isnumber numeric integer isinteger int
  matches startswith starts_with endswith ends_with
  len length replace substr substring split join repeat wrap regex tokencount token_count tokens truncate
  calc math evaluate min max clamp abs floor ceil mod round rcounter
  range count listlength list_count includes contains inlist nth at first last slice take sort unique dedupe distinct
  reverselist reverse_list sum avg mean average listmax list_max listmin list_min bullets numbered ol enumerate
  path jsonget json_get jsonset json_set jsondelete json_delete jsonhas json_has jsonkeys json_keys
  jsonlength json_length jsonescape json_escape jsonpretty json_pretty jsonblock json_block
`);
var ABSORBING = names(`
  len length count listlength list_count sum avg mean average min max listmax list_max listmin list_min sort
  tokencount token_count tokens includes contains inlist empty isempty blank isblank number isnumber numeric integer isinteger int
`);
var PEEKS = {
  hasvar: "var",
  varexists: "var",
  haspromptvar: "var",
  haspresetvar: "var",
  vardefault: "var",
  promptvardefault: "var",
  presetvardefault: "var",
  getvarkey: "var",
  getvarindex: "var",
  hasvarkey: "var",
  hasgvar: "gvar",
  hasglobalvar: "gvar",
  gvarexists: "gvar",
  getgvarkey: "gvar",
  getglobalvarkey: "gvar",
  getglobalvarindex: "gvar",
  hasgvarkey: "gvar",
  hasglobalvarkey: "gvar",
  haschatvar: "chatvar",
  getchatvarkey: "chatvar",
  haschatvarkey: "chatvar"
};
var KEY_WRITES = {
  setvarkey: "var",
  setvarindex: "var",
  addvarkey: "var",
  deletevarkey: "var",
  setgvarkey: "gvar",
  setglobalvarkey: "gvar",
  setglobalvarindex: "gvar",
  addgvarkey: "gvar",
  addglobalvarkey: "gvar",
  deletegvarkey: "gvar",
  deleteglobalvarkey: "gvar",
  setchatvarkey: "chatvar",
  addchatvarkey: "chatvar",
  deletechatvarkey: "chatvar"
};
var DELETES = { deletevar: "var", flushvar: "var", deletegvar: "gvar", flushgvar: "gvar", flushglobalvar: "gvar", deleteglobalvar: "gvar", deletechatvar: "chatvar", flushchatvar: "chatvar" };

// src/health/macro-analysis.ts
var TRANSPARENT = new Set(["upper", "lower", "capitalize", "trim", "reverse"]);
var ALIASES = { where: "filter", any: "some", all: "every", for_each_message: "foreachmessage", for_each_var: "foreachvar", for_each_chat_var: "foreachchatvar", foreachgvar: "foreachglobalvar", for_each_global_var: "foreachglobalvar", var: "getvar", promptvar: "getvar", presetvar: "getvar", uppercase: "upper", toupper: "upper", lowercase: "lower", tolower: "lower", titlecase: "capitalize", getglobalvar: "getgvar", setglobalvar: "setgvar", incglobalvar: "incgvar", decglobalvar: "decgvar", addglobalvar: "addgvar", withvar: "let", scope: "let", elif: "elseif", fallback: "default", coalesce: "default", each: "foreach", for_each: "foreach", collect: "map", random_tag: "randomtag", randomchartag: "randomtag" };
var empty = () => ({ text: "", effects: [] });
var unique = (effects) => {
  const values = new Map;
  for (const effect of effects) {
    const key = `${effect.kind}:${effect.literal}`;
    if (values.get(key)?.level !== "issue")
      values.set(key, effect);
  }
  const retained = new Map;
  return [...values.values()].filter((value) => {
    const key = `${value.kind}:${value.level}`, count = retained.get(key) ?? 0;
    retained.set(key, count + 1);
    return count < 6;
  });
};
var uncertain = (effects, reason) => effects.map((effect) => effect.kind === "variable" ? effect : { ...effect, level: "risk", reason });
var combine = (values, separator = "") => {
  const length = values.reduce((sum, value) => sum + (value.text?.length ?? 0) + separator.length, 0);
  if (length > 32000000)
    throw new ScanLimit;
  return { text: values.every((value) => value.text !== undefined) ? values.map((value) => value.text).join(separator) : undefined, effects: unique(values.flatMap((value) => value.effects)), possible: values.length === 1 ? values[0].possible : undefined };
};
var list = (text, delimiter = ",") => (delimiter ? text.split(delimiter) : [text]).map((value) => value.trim()).filter(Boolean);
function truth(text) {
  if (text === undefined || /(^|\s)[.$@][a-z]/i.test(text))
    return;
  let value = text.trim(), negate = false;
  if (value.startsWith("!")) {
    negate = true;
    value = value.slice(1).trim();
  }
  const comparison = /^(.*?)(==|!=|>=|<=|>|<)(.*)$/s.exec(value);
  let result;
  if (comparison) {
    const left = comparison[1].trim(), right = comparison[3].trim(), a = parseFloat(left), b = parseFloat(right), numeric = !Number.isNaN(a) && !Number.isNaN(b);
    const x = numeric ? a : left, y = numeric ? b : right;
    result = comparison[2] === "==" ? x === y : comparison[2] === "!=" ? x !== y : comparison[2] === ">" ? x > y : comparison[2] === "<" ? x < y : comparison[2] === ">=" ? x >= y : x <= y;
  } else
    result = !["", "0", "false", "null", "undefined", "no", "off"].includes(value.toLowerCase());
  return negate ? !result : result;
}
function scanMacros(text, options = {}) {
  if (!text.includes("{{"))
    return { effects: [], calls: [], writes: [], sets: [] };
  const variables = new Map(Object.entries(options.variables ?? {}).map(([key, value]) => [key, { text: value, effects: [] }]));
  const calls = [], writes = [], sets = [], reads = [], controls = [], sideEffects = [], expanding = new Set;
  let work = 0, unresolved = 0, fixed = 0;
  const stored = new Map;
  const mark = (node, kind, level, reason) => ({ name: node.name, literal: node.literal, kind, level, reason });
  const settled = (id) => {
    const value = variables.get(id);
    return !!value && (!!value.assigned || !Object.hasOwn(options.variables ?? {}, id));
  };
  const read = (id) => {
    if (settled(id))
      reads.push(...variables.get(id)?.reads ?? []);
    else
      reads.push(id);
  };
  const explain = (ids) => ids.slice(0, 2).map((id) => {
    const key = id.slice(id.indexOf(":") + 1), writer = options.writers?.[id], stored = options.variables?.[id], setting = id.startsWith("var:") ? options.settings?.[key] : undefined;
    if (id.startsWith("flag:"))
      return t("health.macro-analysis.onlyChangesIfYouChangeThisChatOrYour", { p0: key });
    if (setting !== undefined && !writer?.length)
      return t("health.macro-analysis.isAPresetSettingCurrently", { p0: key, p1: setting.length > 40 ? `${setting.slice(0, 40)}\u2026` : setting });
    if (writer?.length)
      return t("health.macro-analysis.isSetBy", { p0: key, p1: writer.slice(0, 2).join(t("health.macro-analysis.and")) });
    if (stored !== undefined)
      return t("health.macro-analysis.isCurrently", { p0: key, p1: stored.length > 40 ? `${stored.slice(0, 40)}\u2026` : stored });
    return t("health.macro-analysis.nothingLumiCacheCanSeeSetsSoItChangesOnly", { p0: key });
  }).join(" ");
  const restore = (saved) => {
    variables.clear();
    for (const [key, entry] of saved)
      variables.set(key, entry);
  };
  const walk = (nodes, depth = 0, potential = false) => {
    if (depth > 512 || (work += nodes.length) > 1e5)
      throw new ScanLimit;
    return combine(nodes.map((node) => node.type === "text" ? { text: options.unknownCaptures && /\$(?:\d|&|<|`|')/.test(node.value) ? undefined : node.value, effects: [] } : evaluate(node, depth + 1, potential)));
  };
  const expand = (key, value, depth, potential) => {
    if (!value.text?.includes("{{"))
      return value;
    if (expanding.has(key))
      return { effects: [...value.effects, { name: key, literal: `{{${key}}}`, kind: "opaque", level: "risk", reason: t("health.macro-analysis.recursiveMacroReference") }] };
    expanding.add(key);
    try {
      const result = walk(parseMacros(value.text), depth + 1, potential);
      return { ...result, effects: unique([...value.effects, ...result.effects]) };
    } finally {
      expanding.delete(key);
    }
  };
  const branch = (nodes, depth, potential) => {
    const saved = new Map(variables), value = walk(nodes, depth, potential);
    if (potential)
      restore(saved);
    return value;
  };
  const evaluate = (node, depth, potential) => {
    const name = Object.hasOwn(ALIASES, node.name) ? ALIASES[node.name] : node.name, level = potential ? "risk" : "issue";
    const countOnly = ["loomstyle", "loomutils", "loomretrofits"].includes(name) && node.args[0]?.length === 1 && node.args[0][0].type === "text" && node.args[0][0].value === "len";
    if (!countOnly && !calls.some((call) => call.name === name && call.level === level)) {
      if (calls.length >= 5000)
        throw new ScanLimit;
      calls.push({ name, literal: node.literal, level });
    }
    if (name === "escape")
      return { text: (node.bodyLiteral ?? "").replaceAll("{", "\x01").replaceAll("}", "\x02"), effects: [] };
    const arg = (index, maybe = potential) => walk(node.args[index] ?? [], depth, maybe);
    const unknownBranch = (value) => ({ ...value, effects: uncertain(value.effects, t("health.macro-analysis.executionDependsOn", { p0: node.literal })) });
    if (name === "if" || name === "unless") {
      const readsBefore = reads.length, unresolvedBefore = unresolved, fixedBefore = fixed, condition = combine(node.args.map((_, i) => arg(i)), " ");
      for (const [, scope, key] of (condition.text ?? "").matchAll(/(?:^|[\s!])([.$@])([a-zA-Z][\w-]*)/g)) {
        const taint = options.changing?.[`${scope === "$" ? "gvar" : scope === "@" ? "chatvar" : "var"}:${key}`];
        if (taint)
          condition.effects = unique([...condition.effects, mark(node, taint.kind, potential ? "risk" : taint.level, taint.reason)]);
        else
          read(`${scope === "$" ? "gvar" : scope === "@" ? "chatvar" : "var"}:${key}`);
      }
      const choice = truth(condition.text), gate = reads.slice(readsBefore), moving = condition.effects.filter((effect) => effect.kind !== "variable"), later = [];
      let unknownGate = unresolved > unresolvedBefore, stableGate = fixed > fixedBefore;
      if (!node.body)
        return { text: choice === undefined ? undefined : (name === "unless" ? !choice : choice) ? "true" : "", effects: condition.effects };
      const branches = [{ condition: node.args, nodes: [] }];
      for (const child of node.body) {
        if (child.type === "call" && !child.body && ["else", "elseif", "elif"].includes(child.name))
          branches.push({ condition: child.name === "else" ? undefined : child.args, nodes: [] });
        else
          branches.at(-1).nodes.push(child);
      }
      let possible = false;
      const values = [];
      controls.push(moving);
      for (let i = 0;i < branches.length; i++) {
        const testReads = reads.length, testUnresolved = unresolved, testFixed = fixed;
        const part = branches[i], test = i === 0 ? condition : part.condition ? combine(part.condition.map((nodes) => walk(nodes, depth, potential || possible)), " ") : { text: "true", effects: [] };
        if (i > 0) {
          gate.push(...reads.slice(testReads));
          unknownGate ||= unresolved > testUnresolved;
          stableGate ||= fixed > testFixed;
          later.push(...test.effects);
          moving.push(...test.effects.filter((effect) => effect.kind !== "variable"));
        }
        let yes = truth(test.text);
        if (i === 0 && name === "unless" && yes !== undefined)
          yes = !yes;
        if (yes === false)
          continue;
        const value = branch(part.nodes, depth, potential || possible || yes === undefined);
        values.push(possible || yes === undefined ? unknownBranch(value) : value);
        if (yes === true)
          break;
        possible = true;
      }
      controls.pop();
      const result = combine(values);
      if (choice === undefined && branches.some((part) => !part.condition) && values.length && values.every((value) => value.text !== undefined && value.text === values[0].text))
        return { text: values[0].text, effects: result.effects };
      const checked = [...new Set(gate)], settledBranches = !result.effects.some((effect) => effect.kind !== "variable");
      const differs = choice === undefined ? values.some((value) => value.text === undefined) || values.length === 1 && values[0].text !== "" || new Set(values.map((value) => value.text)).size > 1 : branches.length > 1 || branches[0].nodes.length > 0;
      if (!moving.length && checked.length && !unknownGate && differs && settledBranches)
        result.effects.push(mark(node, "variable", "variabled", explain(checked)));
      else if ((unknownGate || !checked.length && !stableGate) && choice === undefined && !moving.length && settledBranches && differs)
        result.effects.push(mark(node, "condition", "risk", t("health.macro-analysis.theSelectedBranchDependsOnARuntimeValue")));
      const texts = values.map((value) => value.text), picks = texts.every((value) => value !== undefined) && (branches.some((part) => !part.condition) ? new Set(texts).size > 1 : texts.some((value) => value !== ""));
      const control = [...condition.effects, ...later].map((effect) => picks && effect.level === "issue" ? { ...effect, reason: effect.reason ?? t("health.macro-analysis.thisConditionalChecksAValueThatCanChangeSo") } : uncertain([effect], t("health.macro-analysis.aChangingValueControlsThisConditionalItsEffectDepends"))[0]);
      return { text: possible ? undefined : result.text, effects: unique([...control, ...result.effects]) };
    }
    if (name === "switch") {
      const readsBefore = reads.length, unresolvedBefore = unresolved, fixedBefore = fixed, selected = arg(0), candidates = [], checked = [...new Set(reads.slice(readsBefore))], unknownGate = unresolved > unresolvedBefore, stableGate = fixed > fixedBefore;
      if (node.body) {
        for (const child of node.body)
          if (child.type === "call" && child.body && (child.name === "case" || child.name === "default"))
            candidates.push({ match: child.name === "case" ? child.args[0] ?? [] : undefined, output: child.body });
      } else
        for (let i = 1;i < node.args.length; i += 2)
          candidates.push(i + 1 < node.args.length ? { match: node.args[i], output: node.args[i + 1] } : { output: node.args[i] });
      let maybe = false;
      const outcomes = [];
      for (const candidate of candidates) {
        const match = candidate.match ? walk(candidate.match, depth, potential || maybe) : undefined, known = !match || selected.text !== undefined && match.text !== undefined;
        if (known && match && match.text.trim() !== selected.text.trim())
          continue;
        outcomes.push(branch(candidate.output, depth, potential || maybe || !known));
        if (known)
          break;
        maybe = true;
      }
      const value = combine(outcomes), calm = candidates.length > 1 && ![...selected.effects, ...value.effects].some((effect) => effect.kind !== "variable");
      const own = !calm ? [] : checked.length && !unknownGate ? [mark(node, "variable", "variabled", explain(checked))] : selected.text === undefined && (unknownGate || !stableGate) ? [mark(node, "condition", "risk", t("health.macro-analysis.theSelectedBranchDependsOnARuntimeValue"))] : [];
      return { text: maybe ? undefined : value.text, effects: unique([...selected.effects, ...value.effects, ...own]) };
    }
    if (["and", "or", "default"].includes(name)) {
      if (name === "default" && node.body && !node.args.length)
        return walk(node.body, depth, potential);
      const values = [];
      let maybe = potential;
      for (let i = 0;i < node.args.length; i++) {
        const value = arg(i, maybe);
        values.push(value);
        const yes = truth(value.text);
        if (name === "default" && yes === true && !maybe)
          return value;
        if (name === "and" && yes === false)
          return empty();
        if (name === "or" && yes === true)
          return { text: "true", effects: [] };
        if (yes === undefined)
          maybe = true;
      }
      return { text: maybe ? undefined : name === "and" && values.length ? "true" : name === "default" ? values.at(-1)?.text ?? "" : "", effects: combine(values).effects };
    }
    if (name === "let") {
      const saved = new Map(variables);
      for (let i = 0;i + 1 < node.args.length; i += 2) {
        const key = arg(i).text, before = reads.length, value = arg(i + 1);
        if (key !== undefined)
          variables.set(`var:${key.trim()}`, { ...value, reads: reads.slice(before) });
      }
      const value = walk(node.body ?? [], depth, potential);
      restore(saved);
      return value;
    }
    if (["foreach", "map", "filter", "some", "every", "find", "foreachmessage", "foreachvar", "foreachchatvar", "foreachglobalvar"].includes(name)) {
      const itemsBefore = reads.length, items = arg(0), origins = reads.slice(itemsBefore), delimiter = node.args[2] ? arg(2).text : ",";
      if (items.text !== undefined && delimiter !== undefined && ["foreach", "map", "filter", "some", "every", "find"].includes(name)) {
        const values = list(items.text, delimiter);
        if (!values.length)
          return empty();
        const saved = new Map(variables), key = arg(1).text || "item", results = [];
        for (const [index, value] of values.slice(0, 1000).entries()) {
          variables.set(`var:${key}`, { text: value, effects: [], reads: origins });
          variables.set(`var:${key}_index`, { text: String(index), effects: [], reads: origins });
          results.push(walk(node.body ?? [], depth, potential || !["foreach", "map"].includes(name)));
        }
        restore(saved);
        const result = combine(results);
        return { ...result, effects: unique([...items.effects, ...result.effects]) };
      }
      const saved = new Map(variables), key = arg(1).text || "item";
      for (const bound of [key, `${key}_index`])
        variables.set(`var:${bound}`, { effects: [], reads: origins });
      const body = walk(node.body ?? [], depth, true);
      restore(saved);
      return { effects: unique([...items.effects, ...body.effects, ...name === "foreachmessage" ? [mark(node, "turn", level)] : []]) };
    }
    if (Object.hasOwn(PEEKS, name)) {
      const key = arg(0).text?.trim(), id = `${PEEKS[name]}:${key}`, taint = options.changing?.[id];
      if (taint && !variables.get(id)?.assigned)
        return { effects: [mark(node, taint.kind, potential ? "risk" : taint.level, taint.reason)] };
      if (key !== undefined)
        read(id);
      return { effects: [] };
    }
    if (Object.hasOwn(DELETES, name) || Object.hasOwn(KEY_WRITES, name) || name === "counter" || name === "toggle") {
      const scope = name === "counter" || name === "toggle" ? "var" : DELETES[name] ?? KEY_WRITES[name], clear = Object.hasOwn(DELETES, name);
      const key = arg(0).text?.trim(), id = `${scope}:${key}`, value = combine(node.args.slice(1).map((_, i) => arg(i + 1)));
      sideEffects.push(...uncertain(value.effects, t("health.macro-analysis.theComputedValueIsStoredInAVariableLater")));
      if (key === undefined)
        return empty();
      variables.set(id, clear ? { text: "", effects: [], assigned: !potential } : { effects: [] });
      if (name === "counter" || name === "toggle") {
        writes.push({ id, kind: "state", level: "risk" });
        return { effects: [mark(node, "state", "risk", t("health.macro-analysis.thisChangesAVariableEachTimeItRunsAnd"))] };
      }
      const changing = [...value.effects, ...controls.flat()].find((effect) => !["opaque", "condition", "variable"].includes(effect.kind));
      if (changing)
        writes.push({ id, kind: changing.kind, level: changing.level === "issue" ? "issue" : "risk" });
      else
        sets.push({ id, value: clear ? "" : undefined });
      return empty();
    }
    const getter = /^(get|set|add|inc|dec)(var|gvar|chatvar)$/.exec(name);
    if (getter) {
      const key = arg(0).text?.trim(), id = `${getter[2]}:${key}`, previous = variables.get(id);
      const taint = getter[1] === "get" && !previous?.assigned ? options.changing?.[id] : undefined;
      if (taint)
        return { effects: [mark(node, taint.kind, potential ? "risk" : taint.level, taint.reason)] };
      if (getter[1] === "get" && key !== undefined)
        read(id);
      if (getter[1] === "get" && node.args.length > 1)
        return { effects: [] };
      if (getter[1] === "get") {
        if (key === undefined)
          return { effects: [] };
        const output = expand(id, previous ?? { effects: [] }, depth, potential), possible = [...stored.get(id) ?? [], ...options.written?.[id] ?? []];
        return output.text === undefined && possible.length ? { ...output, possible } : output;
      }
      const setReads = reads.length, value = node.body ? walk(node.body, depth, potential) : arg(1);
      if (getter[1] === "set") {
        if (key !== undefined)
          variables.set(id, { ...value, assigned: !potential, reads: reads.slice(setReads) });
        if (key !== undefined && value.text !== undefined)
          stored.set(id, [...stored.get(id) ?? [], value.text]);
        const changing = [...value.effects, ...controls.flat()].sort((a, b) => Number(b.level === "issue") - Number(a.level === "issue")).find((effect) => !["opaque", "condition", "variable"].includes(effect.kind));
        if (key !== undefined && changing)
          writes.push({ id, kind: changing.kind, level: changing.level === "issue" ? "issue" : "risk" });
        else if (key !== undefined)
          sets.push({ id, value: value.text });
        sideEffects.push(...uncertain(value.effects, t("health.macro-analysis.theComputedValueIsStoredInAVariableLater")));
        return empty();
      }
      const amount = getter[1] === "inc" ? 1 : getter[1] === "dec" ? -1 : value.text !== undefined ? parseFloat(value.text) || 0 : undefined;
      const fixed = previous?.assigned === true && previous.text !== undefined && amount !== undefined;
      const result = { assigned: fixed, text: fixed ? String((parseFloat(previous.text) || 0) + amount) : undefined, effects: unique([...previous?.effects ?? [], ...value.effects]) };
      if (!fixed && amount !== 0) {
        result.effects.push(mark(node, "state", getter[2] === "var" ? "risk" : level, t("health.macro-analysis.thisOperationChangesAVariableAndEmitsItsNew")));
        if (key !== undefined)
          writes.push({ id, kind: "state", level: getter[2] === "var" ? "risk" : level });
      }
      sideEffects.push(...uncertain(result.effects, t("health.macro-analysis.thisOperationChangesAVariableLaterPromptUseDetermines")));
      if (key !== undefined)
        variables.set(id, result);
      return result;
    }
    if (ROOM_TURN.has(name))
      return options.room === false ? { text: "", effects: [] } : { effects: [mark(node, "turn", "risk", t("health.macro-analysis.thisFollowsWhicheverPlayerIsTakingTheTurn"))] };
    if (FOCUS.has(name))
      return options.cardMode === "solo" ? { text: "", effects: [] } : { effects: [mark(node, "turn", "risk", t("health.macro-analysis.thisFollowsWhicheverCharacterIsTakingTheTurn"))] };
    if (options.cardMode === "swap" && CARD.has(name))
      return { effects: [mark(node, "turn", "risk", t("health.macro-analysis.thisGroupChatSwapsCharacterCardsSoThisFollows"))] };
    if (options.references && Object.hasOwn(options.references, name))
      return expand(`reference:${name}`, { text: options.references[name], effects: [] }, depth, potential);
    if (options.constants && Object.hasOwn(options.constants, name))
      return { text: options.constants[name], effects: [] };
    if (SETTINGS.has(name)) {
      reads.push(`flag:${node.literal.replace(/^\{\{\W*|\W*\}\}$/g, "").split("::")[0]}`);
      return { effects: [] };
    }
    const hidden = ["comment", "note", "noop", "case", "elseif", "else"].includes(name), callsBefore = calls.length, argReads = reads.length;
    const known = PURE.has(name) || TRANSPARENT.has(name) || CLOCK.has(name) || TURN.has(name) || ["random", "pick", "roll", "shuffle", "randomtag", "randomlumia", "datetimeformat", "timediff", "time_diff", "eq", "ne", "not"].includes(name);
    const args = node.args.map((_, i) => arg(i, potential || !known)), body = node.body ? walk(node.body, depth, potential || !known) : undefined;
    const input = combine([...args, ...body ? [body] : []]);
    if (hidden) {
      calls.splice(callsBefore);
      return empty();
    }
    if (["presetblock", "pblock"].includes(name) || ["regexinstalled", "regex_installed", "hasregex", "has_regex"].includes(name) && (node.body || node.args.length > 1))
      return { effects: [...input.effects, mark(node, "opaque", "risk", t("health.macro-analysis.thisMacroInvokesContentOrARuleWhoseOutput"))] };
    if (FIXED.has(name)) {
      fixed++;
      return { effects: input.effects };
    }
    const fetched = RETRIEVED.get(name);
    if (fetched)
      return { effects: [...input.effects, mark(node, "turn", "risk", fetched)] };
    if (name === "messageat" || name === "message_at" || name === "msgat") {
      const index = args[0]?.text?.trim();
      if (index !== undefined && /^\d+$/.test(index)) {
        fixed++;
        return { effects: input.effects };
      }
      if (index === undefined)
        return { effects: [...input.effects, mark(node, "turn", "risk")] };
      return { effects: [...input.effects, mark(node, "turn", level)] };
    }
    if (CLOCK.has(name) || name.startsWith("time_utc"))
      return { effects: [...input.effects, mark(node, "clock", level)] };
    if (TURN.has(name))
      return { effects: [...input.effects, mark(node, "turn", level)] };
    if (["random", "pick", "roll", "shuffle", "randomtag"].includes(name)) {
      const texts = args.map((value) => value.text);
      let variable, fixed;
      if (name === "roll") {
        if (!args.length || texts[0] === "")
          variable = true;
        else if (texts[0] !== undefined) {
          const dice = /^(\d+)d(\d+)$/i.exec(texts[0]);
          variable = !!dice && Number(dice[1]) > 0 && Number(dice[2]) > 1 && Number.isFinite(Number(dice[2]));
          if (!variable)
            fixed = dice && Number(dice[2]) === 1 ? String(Math.min(100, Number(dice[1]))) : "0";
        }
      } else if (name === "randomtag") {
        variable = options.characterTags ? new Set(options.characterTags.map((value) => value.trim()).filter(Boolean)).size > 1 : undefined;
        if (variable === false)
          fixed = options.characterTags?.[0] ?? "";
      } else if (name === "shuffle" && texts[0] === undefined && args[0]?.possible?.length) {
        if (args[0].possible.every((value) => new Set(list(value)).size > 1))
          variable = true;
      } else if (texts.every((value) => value !== undefined)) {
        if (name === "random" && !texts.length)
          variable = true;
        else if (name === "random" && texts.length <= 2 && texts.every((value) => value.trim() !== "" && !Number.isNaN(Number(value)))) {
          const low = parseInt(texts[0], 10) || 0, high = parseInt(texts[1], 10) || 1;
          variable = high > low;
          if (!variable)
            fixed = String(low);
        } else {
          const choices = name === "shuffle" ? list(texts[0] ?? "") : texts;
          variable = new Set(choices).size > 1;
          if (!variable)
            fixed = choices[0] ?? "";
        }
      }
      const effects = [...input.effects];
      if (variable !== false)
        effects.push(mark(node, "random", variable === undefined ? "risk" : level, variable === undefined ? t("health.macro-analysis.thePossibleResultsDependOnRuntimeArgumentsOrThe") : undefined));
      return { text: fixed, effects };
    }
    if (name === "timediff" || name === "time_diff") {
      const from = args[0]?.text, to = args[1]?.text;
      if (!args.length)
        return { text: "invalid date", effects: [] };
      if (from !== undefined && !Number.isFinite(Date.parse(from)))
        return { text: "invalid date", effects: input.effects };
      if (from !== undefined && to)
        return { effects: input.effects };
      if (args[1] && to !== "" && reads.length > argReads)
        return { effects: input.effects };
      return { effects: [...input.effects, mark(node, "clock", from !== undefined && (!args[1] || to === "") ? level : "risk")] };
    }
    if (name === "randomlumia" || name === "idleduration" || name === "idle_duration")
      return { effects: [...input.effects, mark(node, name === "randomlumia" ? "random" : "clock", "risk", t("health.macro-analysis.theOutputDependsOnRuntimeArgumentsOrAvailableContent"))] };
    if (TRANSPARENT.has(name)) {
      if (name === "trim" && !node.body) {
        calls.splice(callsBefore);
        return empty();
      }
      const value = body ?? args[args[0]?.text === "@data" ? 1 : 0] ?? empty(), constant = value.text;
      return { text: constant === undefined ? undefined : name === "upper" ? constant.toUpperCase() : name === "lower" ? constant.toLowerCase() : name === "trim" ? constant.trim() : name === "reverse" ? [...constant].reverse().join("") : name === "capitalize" ? constant.charAt(0).toUpperCase() + constant.slice(1) : constant, effects: value.effects };
    }
    if (["eq", "ne", "not"].includes(name) && args.every((value) => value.text !== undefined)) {
      const a = (args[0]?.text ?? "").trim(), b = (args[1]?.text ?? "").trim(), x = parseFloat(a), y = parseFloat(b);
      const same = !Number.isNaN(x) && !Number.isNaN(y) ? x === y : a === b;
      const result = (name === "not" ? !truth(a) : name === "ne" ? !same : same) ? "true" : "";
      return { text: result, effects: input.effects };
    }
    if (PURE.has(name)) {
      fixed++;
      if (!ABSORBING.has(name))
        return { effects: input.effects };
    } else if (reads.length === argReads)
      unresolved++;
    return { effects: uncertain(input.effects, t("health.macro-analysis.nestedInItsFinalOutputDependsOnThisOperation", { p0: node.literal })) };
  };
  try {
    const value = walk(parseMacros(text));
    for (const call of calls)
      options.onCall?.(call);
    return { effects: unique([...value.effects, ...sideEffects]), calls, writes, sets };
  } catch (error) {
    if (!(error instanceof ScanLimit || error instanceof RangeError))
      throw error;
    return { effects: [{ kind: "opaque", level: "risk", name: "analysis-limit", literal: t("health.macro-analysis.macroAnalysisLimit"), reason: t("health.macro-analysis.thisSourceExceedsTheStaticAnalysisBudgetUseSimulation") }], calls, writes: [], sets: [] };
  }
}
// src/health/macro-findings.ts
var TITLES = { random: t("health.macro-findings.randomOutput"), clock: t("health.macro-findings.liveDateOrTime"), turn: t("health.macro-findings.changingConversationValue"), state: t("health.macro-findings.variableOperation"), condition: t("health.macro-findings.conditionalOutput"), opaque: t("health.macro-findings.macroNeedsRuntimeInspection"), variable: t("health.macro-findings.variableCheck") };
var DETAILS = { variable: t("health.macro-findings.thisTextDependsOnAVariable"), random: t("health.macro-findings.thisMacroCanProduceDifferentOutputEachTimeThe"), clock: t("health.macro-findings.thisValueChangesWithTheClock"), turn: t("health.macro-findings.thisValueDependsOnTheCurrentConversationSoRebuilding"), state: t("health.macro-findings.thisMacroChangesAVariableAndEmitsTheResult"), condition: t("health.macro-findings.aRuntimeValueControlsWhichContentEntersThePrompt"), opaque: t("health.macro-findings.theOutputCannotBeEstablishedByStaticInspection") };
function effectFindings(effects, source, id) {
  const groups = new Map;
  for (const effect of effects) {
    const key = `${effect.kind}:${effect.level}`;
    groups.set(key, [...groups.get(key) ?? [], effect]);
  }
  return [...groups.values()].map((rows) => {
    const first = rows[0], suffix = first.kind === "clock" || first.kind === "turn" ? `dynamic-${first.kind}` : first.kind;
    return {
      id: `${id}-${suffix}${first.level === "risk" ? "-uncertain" : ""}`,
      level: first.level,
      source,
      title: TITLES[first.kind],
      evidence: [...new Set(rows.map((row) => row.literal))].slice(0, 6),
      detail: [...new Set(rows.map((row) => row.reason).filter((value) => !!value))].slice(0, 2).join(" ") || DETAILS[first.kind],
      suggestion: first.level === "variabled" ? t("health.macro-findings.stableWhileThisVariableKeepsItsValueChangingIt") : first.level === "issue" ? t("health.macro-findings.keepThisValueOutsideTheStablePrefixOrStore") : t("health.macro-findings.useSimulationOrTheCacheDiffToCheckWhether")
    };
  });
}
function scanText(content, source, id, options = {}) {
  return effectFindings(scanMacros(content, options).effects, source, id);
}
// src/health/composition.ts
var KINDS = ["style", "utility", "retrofit"];
var LABELS = { style: t("health.composition.narrativeStyles"), utility: t("health.composition.loomUtilities"), retrofit: t("health.composition.retrofits") };
var MACROS = { style: "loomstyle", utility: "loomutils", retrofit: "loomretrofits" };
function compositionSnapshot(raw) {
  const input = raw;
  if (!input || input.available !== true)
    return { available: false };
  const out = { available: true, incomplete: input.incomplete === true, filters: {}, selections: [] };
  const depth = (value, fallback) => typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.min(1e6, Math.floor(value))) : fallback;
  if (input.sovereign)
    out.sovereign = { enabled: input.sovereign.enabled === true, excludeLastMessage: input.sovereign.excludeLastMessage !== false, includeMessageInPrompt: input.sovereign.includeMessageInPrompt !== false };
  for (const key of ["htmlTags", "detailsBlocks", "loomItems"]) {
    const value = input.filters?.[key];
    if (!value)
      continue;
    out.filters[key] = {
      enabled: value.enabled === true,
      keepDepth: depth(value.keepDepth, key === "loomItems" ? 5 : 3),
      keepOnly: value.keepOnly === true,
      stripFonts: value.stripFonts === true,
      fontKeepDepth: depth(value.fontKeepDepth, 3)
    };
  }
  let chars = 0;
  for (const item of Array.isArray(input.selections) ? input.selections : []) {
    if (!item || !KINDS.includes(item.kind) || typeof item.content !== "string")
      continue;
    if ((chars += item.content.length) > 2000000 || out.selections.length >= 200) {
      out.incomplete = true;
      continue;
    }
    out.selections.push({ id: String(item.id ?? "").slice(0, 200), name: String(item.name ?? t("health.composition.loomItem")).slice(0, 300), kind: item.kind, content: item.content });
  }
  return out;
}
function compositionFindings(snapshot, calls, options, historyActive = true) {
  const result = [], base = { category: "Compose", source: t("health.composition.compose") };
  if (!snapshot?.available)
    return [{ ...base, id: "compose-unavailable", level: "risk", title: t("health.composition.composeSettingsUnavailable"), detail: t("health.composition.thisCheckCouldNotReadTheComposeConfiguration"), suggestion: t("health.composition.refreshHealthInAConnectedLumiverseBrowser") }];
  const add = (id, item, detail, evidence) => result.push({ ...base, group: t("health.composition.contextFilters"), item, id, level: "issue", title: t("health.composition.changesOlderMessages"), detail, evidence, suggestion: t("health.composition.disableTheMovingDepthFilterToKeepEarlierPrompt") });
  for (const key of ["htmlTags", "detailsBlocks", "loomItems"]) {
    const filter = snapshot.filters?.[key];
    if (!historyActive || !filter?.enabled)
      continue;
    const name = key === "htmlTags" ? t("health.composition.hTMLTags") : key === "detailsBlocks" ? t("health.composition.detailsBlocks") : t("health.composition.loomTags");
    if (filter.keepDepth > 0)
      add(`compose-${key}`, name, t("health.composition.messagesAreTreatedDifferentlyAsTheyLeaveTheRecent"), [t("health.composition.keepInLastMessages", { p0: filter.keepDepth }), filter.keepOnly ? t("health.composition.keepOnlyMatchingContent") : t("health.composition.stripMatchingContent")]);
    if (key === "htmlTags" && filter.stripFonts && (filter.fontKeepDepth ?? 3) > 0)
      add("compose-fonts", t("health.composition.fontTags"), t("health.composition.fontTagsAreRemovedWhenAMessageLeavesThe"), [t("health.composition.keepInLastMessages", { p0: filter.fontKeepDepth ?? 3 })]);
  }
  const active = new Map;
  for (const call of calls)
    if (active.get(call.name) !== "issue")
      active.set(call.name, call.level);
  const visited = new Set;
  for (let pass = 0;pass < 3; pass++)
    for (const item of snapshot.selections ?? []) {
      const level = active.get(MACROS[item.kind]), id = `${item.kind}:${item.id}`;
      if (!level || visited.has(id))
        continue;
      visited.add(id);
      const scan = scanMacros(item.content, options);
      const effects = level === "risk" ? scan.effects.map((effect) => effect.kind === "variable" ? effect : { ...effect, level: "risk", reason: t("health.composition.theContainingLoomSelectionIsConditional") }) : scan.effects;
      result.push(...effectFindings(effects, t("health.composition.compose2", { p0: LABELS[item.kind], p1: item.name }), `compose-${id}`).map((finding) => ({ ...finding, category: "Compose", group: LABELS[item.kind], item: item.name, itemId: item.id })));
      for (const call of scan.calls)
        if (active.get(call.name) !== "issue")
          active.set(call.name, level === "risk" ? "risk" : call.level);
    }
  if (snapshot.sovereign?.enabled)
    for (const name of ["loomsovhand", "loomcontinueprompt"]) {
      const level = active.get(name);
      if (!level)
        continue;
      result.push({
        ...base,
        group: t("health.composition.sovereignHand"),
        item: name === "loomsovhand" ? t("health.composition.coPilotPrompt") : t("health.composition.continuationPrompt"),
        id: `compose-${name}`,
        level,
        title: t("health.composition.changesWithTheCurrentTurn"),
        evidence: [`{{${name}}}`],
        detail: t("health.composition.thisEnabledComposePromptChangesWithTheLatestSpeaker"),
        suggestion: t("health.composition.keepTheChangingDirectiveAfterTheStablePrefix")
      });
    }
  if (snapshot.incomplete)
    result.push({ ...base, id: "compose-limit", level: "risk", title: t("health.composition.someLoomContentWasNotInspected"), detail: t("health.composition.selectedLoomContentExceedsThe200ItemOr2"), suggestion: t("health.composition.useSimulationAndTheCacheDiffForTheRemaining") });
  return result;
}

// src/health/regex.ts
function regexMacroFields(script, preset) {
  if (script.disabled || !script.target?.includes("prompt") || !script.placement?.length)
    return [];
  const fields = [];
  if (script.substitute_macros && script.substitute_macros !== "none")
    fields.push([t("health.regex.matchPattern"), script.find_regex]);
  if (preset || ["raw", "escaped", "after"].includes(script.substitute_macros))
    fields.push([t("health.regex.replacement"), script.replace_string]);
  return fields;
}
function regexFindings(scripts, preset, options) {
  const result = [];
  for (const script of scripts) {
    if (script.disabled || !script.target?.includes("prompt") || !script.placement?.length)
      continue;
    const location = { category: "Regex", group: script.scope === "chat" ? t("health.regex.chat") : script.scope === "character" ? t("labels.category.Character") : t("health.regex.globalPreset"), item: script.name, itemId: script.id };
    const source = t("health.regex.regex", { p0: script.name }), add = (id, level, title, detail, evidence) => result.push({
      ...location,
      source,
      id: `regex-${script.id}-${id}`,
      level,
      title,
      detail,
      evidence,
      suggestion: level === "issue" ? t("health.regex.useStableReplacementsWithoutMovingDepthLimitsInThe") : t("health.regex.compareASimulationOrTheCacheDiffToCheck")
    });
    const history = script.placement.some((value) => value === "user_input" || value === "ai_output");
    const min = script.min_depth ?? 0, max = script.max_depth ?? null, ended = max !== null && max >= 0, depth = ended ? max + 1 : min;
    if (history && depth > 0 && (!ended || max >= min))
      result.push({
        ...location,
        source,
        category: "Depth Mutable",
        group: t("health.regex.regex2", { p0: location.group }),
        groupId: `regex:${script.scope}`,
        id: `regex-${script.id}-depth`,
        level: "depth",
        depth,
        problematic: depth > 5,
        title: t("health.regex.depth", { p0: depth }),
        evidence: [t("health.regex.depth2", { p0: min, p1: ended ? max : t("health.regex.anyDepth") })],
        detail: ended ? t("health.regex.thisRuleStopsApplyingOnceAMessagePassesDepth", { p0: max }) : t("health.regex.thisRuleStartsApplyingToAMessageAtThis"),
        suggestion: t("health.regex.comparedWithYourAcceptableDepthAndOptionalHistoryToken")
      });
    const activation = script.metadata?.prompt_activation;
    if (script.preset_id && activation?.mappings?.length)
      add("activation", "issue", t("health.regex.changesPresetBlockActivation"), t("health.regex.regexMatchesEnableOrDisablePresetBlocksAsConversation"), [activation.lifetime === "chat" ? t("health.regex.chatWideActivation") : t("health.regex.latestMessageActivation")]);
    const actions = Array.isArray(script.metadata?.match_actions) ? script.metadata.match_actions.filter((value) => ["move_top", "move_bottom", "repeat_back"].includes(String(value))) : [];
    if (actions.length)
      add("operations", "risk", t("health.regex.movesOrRepeatsMatchedText"), t("health.regex.theseOperationsRearrangeTextOrReuseAPriorMessage"), actions.map((value) => String(value)));
    for (const [field, text] of regexMacroFields(script, preset))
      result.push(...scanText(text, `${source} / ${field}`, `regex-${script.id}-${field}`, { ...options, unknownCaptures: field === t("health.regex.replacement") }).map((finding) => ({ ...finding, ...location, title: `${field}: ${finding.title.toLowerCase()}` })));
  }
  return result;
}

// src/health/history.ts
import { createHash as createHash2 } from "crypto";
function historyTemplate(message) {
  let text = message.content;
  const provenance = message.extra?.macro_literal_braces;
  const positions = provenance?.[createHash2("sha256").update(text).digest("hex")];
  if (Array.isArray(positions)) {
    const chunks = [];
    let start = 0, valid = true;
    for (const position of positions) {
      if (!Number.isSafeInteger(position) || position < start || position >= text.length || !"{}".includes(text[position])) {
        valid = false;
        break;
      }
      chunks.push(text.slice(start, position), text[position] === "{" ? "\x01" : "\x02");
      start = position + 1;
    }
    if (valid)
      text = chunks.join("") + text.slice(start);
  }
  if (!/<json>/i.test(text))
    return text;
  const chunks = [];
  let start = 0, depth = 0, work = 0;
  for (let i = 0;i < text.length; i++) {
    if (text[i] === "\\" && /[{}]/.test(text[i + 1] ?? "")) {
      i++;
      continue;
    }
    if (text.startsWith("{{", i)) {
      depth++;
      i++;
      continue;
    }
    if (depth && text.startsWith("}}", i)) {
      depth--;
      i++;
      continue;
    }
    if (depth || text.slice(i, i + 6).toLowerCase() !== "<json>")
      continue;
    let quoted = false, close = -1;
    for (let j = i + 6;j < text.length; j++) {
      if (++work > Math.min(text.length * 4, 64000000))
        throw new ScanLimit;
      if (quoted && text[j] === "\\") {
        j++;
        continue;
      }
      if (text[j] === '"') {
        quoted = !quoted;
        continue;
      }
      if (!quoted && text.slice(j, j + 7).toLowerCase() === "</json>") {
        close = j;
        break;
      }
      if (!quoted && text.slice(j, j + 6).toLowerCase() === "<json>")
        break;
    }
    if (close < 0)
      continue;
    try {
      JSON.parse(text.slice(i + 6, close));
    } catch {
      continue;
    }
    chunks.push(text.slice(start, i), "[literal JSON data]");
    start = close + 7;
    i = start - 1;
  }
  return chunks.join("") + text.slice(start);
}
function includedHistory(messages, metadata, clipping) {
  let visible = messages.filter((message) => message.extra?.hidden !== true);
  if (clipping?.anchorActive) {
    const index = visible.findIndex((message) => message.id === metadata.context_history_anchor_message_id);
    if (index >= 0)
      visible = visible.slice(index);
  } else if (clipping?.enabled && !clipping.budgetInvalid && clipping.messagesDropped)
    visible = visible.slice(clipping.messagesDropped);
  return visible;
}

// src/health/analyze.ts
var STRUCTURAL = new Set(["chat_history", "world_info_before", "world_info_after", "char_description", "char_personality", "persona_description", "scenario", "dialogue_examples"]);
var normalizeTag = (tag) => tag.normalize("NFKC").trim().toLowerCase().replace(/[\s._\-:/\\|()[\]{}+,;'"`~!?@#$%^&*=<>]+/g, "");
function effectiveBlocks(sources) {
  let radio = false, selected = false;
  return (sources.preset?.prompt_order ?? []).filter((block) => {
    const enabled = sources.active.block_states[block.id] ?? block.enabled;
    if (block.marker === "category") {
      radio = block.categoryMode === "radio";
      selected = false;
    } else if (enabled && radio) {
      if (selected)
        return false;
      selected = true;
    }
    if (!enabled || block.marker === "category" && !block.content.trim() || block.injectionTrigger?.length && !block.injectionTrigger.includes("normal"))
      return false;
    const tags = block.characterTagTrigger?.map(normalizeTag).filter(Boolean) ?? [];
    return !tags.length || (sources.character?.tags ?? []).map(normalizeTag).some((tag) => tags.some((need) => tag.includes(need)));
  });
}
function clippingFindings(stats) {
  if (!stats)
    return [];
  const base = { category: "Context", source: t("health.analyze.context"), suggestion: t("health.analyze.turnOnCacheFriendlyModeInLumiBooksToKeep") };
  if (stats.budgetInvalid || stats.fixedOverBudget || stats.anchorOverflow)
    return [{
      ...base,
      id: "context-overflow",
      level: "issue",
      title: t("health.analyze.promptExceedsTheContextBudget"),
      detail: t("health.analyze.fixedPromptTokensInputBudget", { p0: stats.fixedTokens.toLocaleString(), p1: stats.inputBudget.toLocaleString() })
    }];
  if (stats.messagesDropped > 0)
    return [{
      ...base,
      id: "context-clipping",
      level: "issue",
      title: t("health.analyze.historyIsBeingClipped"),
      detail: t("health.analyze.earlierMessagesAreExcludedFromThePrompt", { p0: stats.messagesDropped.toLocaleString() })
    }];
  if (stats.enabled && stats.remainingHistoryBudget <= stats.chatHistoryTokensAfter)
    return [{
      ...base,
      id: "context-full",
      level: "issue",
      title: t("health.analyze.contextIsFull"),
      detail: t("health.analyze.thereIsNoRoomForAnotherTurnWithoutClipping")
    }];
  return [];
}
function reportedUsage(saved, messageId) {
  const raw = saved?.usage?.provider_raw;
  if (!raw)
    return;
  const largest = (...values) => {
    const found = values.filter((value) => typeof value === "number" && Number.isFinite(value) && value >= 0);
    return found.length ? Math.max(...found) : undefined;
  };
  const read = largest(raw.cache_read_input_tokens, raw.prompt_tokens_details?.cached_tokens, raw.input_tokens_details?.cached_tokens, raw.cachedContentTokenCount, raw.prompt_cache_hit_tokens, raw.cached_tokens);
  const write = largest(raw.cache_creation_input_tokens, raw.prompt_tokens_details?.cache_write_tokens, raw.input_tokens_details?.cache_write_tokens);
  return read === undefined && write === undefined ? undefined : { read, write, model: saved.model, messageId };
}
function sentUsage(usage) {
  const found = reportedUsage({ usage }, "");
  if (found)
    return found;
  const raw = usage?.provider_raw;
  return raw && [raw.prompt_tokens, raw.input_tokens, raw.promptTokenCount].some((value) => typeof value === "number") ? { read: 0 } : undefined;
}
var WRITES = /counter|toggle|(?:set|inc|dec|add|delete|flush)(?:global|chat|g)?var|[.$@][\w-]+\s*(?:=|\+\+|--|\+=|-=)/i;
function presetSettings(sources) {
  const saved = sources.preset?.metadata?.promptVariables, settings = {};
  for (const block of sources.preset?.prompt_order ?? [])
    for (const variable of block.variables ?? []) {
      const value = saved?.[block.id]?.[variable.name] ?? variable.defaultValue;
      settings[variable.name] = typeof value === "string" || typeof value === "number" ? String(value) : "";
    }
  return settings;
}
function variableWrites(sources, blocks, options, history) {
  const texts = [];
  for (const block of blocks)
    if (!STRUCTURAL.has(block.marker ?? ""))
      texts.push({ text: block.content, source: t("health.analyze.presetBlock", { p0: block.name }), firm: true, gated: block.injectionTrigger?.length ? t("health.analyze.forSomeGenerationTypes") : undefined });
  for (const block of sources.preset?.prompt_order ?? [])
    if ((sources.active.block_states[block.id] ?? block.enabled) && block.injectionTrigger?.length && !blocks.includes(block) && !STRUCTURAL.has(block.marker ?? ""))
      texts.push({ text: block.content, source: t("health.analyze.presetBlock", { p0: block.name }), firm: false, gated: t("health.analyze.forSomeGenerationTypes") });
  for (const { entry } of sources.lore)
    texts.push({ text: entry.content, source: t("health.analyze.loreEntry", { p0: entry.comment || entry.uid }), firm: entry.constant, gated: entry.constant ? undefined : t("health.analyze.whenItActivates") });
  for (const script of sources.regex)
    for (const [, text] of regexMacroFields(script, !!sources.preset))
      texts.push({ text, source: t("health.analyze.regex", { p0: script.name }), firm: false, gated: t("health.analyze.whenItMatches") });
  if (sources.character)
    for (const key of ["description", "personality", "scenario", "system_prompt", "post_history_instructions"])
      texts.push({ text: String(sources.character[key] ?? ""), source: t("health.analyze.character", { p0: fieldLabel(key) }), firm: false });
  if (sources.persona)
    texts.push({ text: sources.persona.description, source: fieldLabel("persona"), firm: false });
  for (const message of history)
    texts.push({ text: historyTemplate(message), source: t("health.analyze.message", { p0: (message.index_in_chat ?? 0) + 1 }), firm: false });
  const writing = texts.filter((item) => item.text?.includes("{{") && WRITES.test(item.text));
  const changing = {}, writers = {}, written = {};
  const name = (id) => id.slice(id.indexOf(":") + 1);
  const taint = (id, kind, level, reason) => {
    if (changing[id]?.level === "issue" || changing[id]?.level === level)
      return;
    changing[id] = { kind, level, reason };
  };
  for (let pass = 0;pass < 2; pass++)
    for (const { text, source, firm, gated } of writing) {
      const scan = scanMacros(text, { ...options, changing });
      for (const write of scan.writes)
        taint(write.id, write.kind, firm ? write.level : "risk", t("health.analyze.writesAChangingValueToSoAnythingCheckingOr", { p0: source, p1: name(write.id) }));
      for (const set of scan.sets) {
        if (set.value !== undefined && !written[set.id]?.includes(set.value))
          (written[set.id] ??= []).push(set.value);
        if (gated) {
          taint(set.id, "state", "risk", t("health.analyze.onlyRunsAndItSetsSoAnythingCheckingOr", { p0: source, p1: gated, p2: name(set.id) }));
          continue;
        }
        const label = set.value === undefined ? source : t("health.analyze.to", { p0: source, p1: set.value.length > 30 ? `${set.value.slice(0, 30)}\u2026` : set.value });
        if (!writers[set.id]?.includes(label))
          (writers[set.id] ??= []).push(label);
      }
    }
  return { changing, writers, written };
}
function analyze(sources, preview, usage) {
  const findings = [], blocks = effectiveBlocks(sources);
  const calls = [];
  const variables = {};
  const stored = sources.chat.metadata.macro_variables;
  for (const [scope, prefix] of [["global", "gvar"], ["chat", "chatvar"]]) {
    const values = scope === "chat" ? sources.chat.metadata.chat_variables : stored?.[scope];
    if (!values || typeof values !== "object")
      continue;
    for (const [key, value] of Object.entries(values))
      if (typeof value === "string")
        variables[`${prefix}:${key}`] = value;
  }
  const chatData = sources.chat.metadata, group = !!chatData.group && Array.isArray(chatData.character_ids);
  const cardMode = !group ? "solo" : chatData.group_card_mode === "merge" || chatData.group_card_mode === "merge_ignore_muted" ? chatData.group_card_mode : "swap";
  const room = !!chatData.multiplayer_room_id, inRoom = room ? "yes" : "no";
  const options = {
    variables,
    cardMode,
    room,
    characterTags: sources.character?.tags ?? [],
    constants: { ismultiplayer: inRoom, is_multiplayer: inRoom, ismultiplayerroom: inRoom, is_multiplayer_room: inRoom, isgroupchat: group ? "yes" : "no", is_group_chat: group ? "yes" : "no", groupcardmode: cardMode, group_card_mode: cardMode, ...sources.input.composition?.available ? { loomsovhandactive: sources.input.composition.sovereign?.enabled ? "yes" : "no" } : {} },
    onCall: (call) => {
      if (calls.length < 20000)
        calls.push(call);
    }
  };
  const aliases = { description: ["description", "chardescription"], personality: ["personality", "charpersonality"], scenario: ["scenario", "charscenario"], system_prompt: ["charsystemprompt"], post_history_instructions: ["charposthistoryinstructions", "charinstruction", "charjailbreak", "jailbreak"] };
  const references = {};
  if (sources.character)
    for (const [field, names] of Object.entries(aliases))
      for (const name of names)
        references[name] = String(sources.character[field] ?? "");
  if (sources.persona)
    references.persona = references.userpersona = sources.persona.description;
  const expanded = { ...options, references };
  options.settings = expanded.settings = presetSettings(sources);
  const historyActive = !sources.preset || blocks.some((block) => block.marker === "chat_history");
  const history = includedHistory(historyActive ? sources.messages ?? [] : [], sources.chat.metadata, preview.contextClipStats);
  Object.assign(options, variableWrites(sources, blocks, { ...expanded, onCall: undefined }, history));
  expanded.changing = options.changing;
  expanded.writers = options.writers;
  expanded.written = options.written;
  for (const block of blocks) {
    const source = t("health.analyze.preset", { p0: sources.preset.name, p1: block.name });
    const location = { category: "Preset", group: sources.preset.name, groupId: sources.preset.id, item: block.name, itemId: block.id };
    if (!STRUCTURAL.has(block.marker ?? ""))
      findings.push(...scanText(block.content, source, `block-${block.id}`, options).map((finding) => ({ ...finding, ...location })));
    if (block.position === "in_history")
      findings.push({
        ...location,
        category: "Depth Mutable",
        group: t("health.analyze.preset2", { p0: sources.preset.name }),
        groupId: `preset:${sources.preset.id}`,
        id: `depth-${block.id}`,
        level: "depth",
        depth: block.depth,
        problematic: block.depth > 5,
        title: t("health.analyze.depth", { p0: block.depth }),
        source,
        detail: t("health.analyze.thisInstructionFollowsItsConfiguredPositionInChatHistory"),
        suggestion: t("health.analyze.comparedWithYourAcceptableDepthAndOptionalHistoryToken")
      });
  }
  for (const { bookId, bookName, scope, entry } of sources.lore) {
    const source = t("health.analyze.lore", { p0: scope, p1: bookName, p2: entry.comment || entry.uid });
    const location = { category: "World info", group: bookName, groupId: bookId, item: entry.comment || String(entry.uid), itemId: entry.id };
    if (!entry.constant)
      findings.push({
        ...location,
        id: `activation-${entry.id}`,
        level: "issue",
        title: entry.vectorized ? t("health.analyze.vectorActivation") : t("health.analyze.keywordActivation"),
        source,
        detail: entry.vectorized ? t("health.analyze.thisEntryEntersOrLeavesThePromptAsVector") : t("health.analyze.thisEntryEntersOrLeavesThePromptAsKeyword"),
        suggestion: t("health.analyze.useConstantActivationForLoreThatShouldStayIn"),
        evidence: entry.use_probability && entry.probability < 100 ? [t("health.analyze.activationChance", { p0: entry.probability })] : undefined
      });
    if (entry.position === 4)
      findings.push({
        ...location,
        category: "Depth Mutable",
        group: t("health.analyze.worldInfo", { p0: bookName }),
        groupId: `world:${bookId}`,
        id: `lore-depth-${entry.id}`,
        level: "depth",
        depth: entry.depth,
        problematic: entry.depth > 5,
        title: t("health.analyze.depth", { p0: entry.depth }),
        source,
        detail: t("health.analyze.thisLoreEntryFollowsItsConfiguredPositionInChat"),
        suggestion: t("health.analyze.comparedWithYourAcceptableDepthAndOptionalHistoryToken")
      });
    findings.push(...scanText(entry.content, source, `lore-${entry.id}`, expanded).map((finding) => ({ ...finding, ...location })));
  }
  if (sources.character)
    for (const key of ["description", "personality", "scenario", "system_prompt", "post_history_instructions"]) {
      const markers = { description: "char_description", personality: "char_personality", scenario: "scenario" };
      const automatic = key === "post_history_instructions" && preview.breakdown.some((row) => row.name === t("health.analyze.postHistoryInstructions") && row.marker === "jailbreak" && !row.blockId);
      const direct = automatic || blocks.some((block) => !!markers[key] && block.marker === markers[key]);
      const reached = calls.filter((call) => aliases[key].includes(call.name));
      if (!direct && !reached.length)
        continue;
      const conditional = !direct && reached.every((call) => call.level === "risk");
      findings.push(...scanText(sources.character[key], t("health.analyze.character2", { p0: sources.character.name, p1: fieldLabel(key) }), `character-${key}`, expanded).map((finding) => ({ ...finding, level: conditional && finding.level !== "variabled" ? "risk" : finding.level, category: "Character", group: sources.character.name, item: fieldLabel(key, true) })));
    }
  if (sources.persona) {
    const reached = calls.filter((call) => ["persona", "userpersona"].includes(call.name)), direct = blocks.some((block) => block.marker === "persona_description");
    if (direct || reached.length)
      findings.push(...scanText(sources.persona.description, t("health.analyze.persona", { p0: sources.persona.name }), "persona", expanded).map((finding) => ({
        ...finding,
        level: !direct && finding.level !== "variabled" && reached.every((call) => call.level === "risk") ? "risk" : finding.level,
        category: "Persona",
        group: sources.persona.name,
        item: t("health.analyze.description")
      })));
  }
  for (const [index, message] of history.entries()) {
    if (!message.content.includes("{{"))
      continue;
    const item = t("health.analyze.message2", { p0: (message.index_in_chat ?? index) + 1, p1: message.name || (message.is_user ? t("health.analyze.you") : t("health.analyze.assistant")) });
    try {
      findings.push(...scanText(historyTemplate(message), t("health.analyze.history", { p0: item }), `message-${message.id}`, expanded).map((finding) => ({ ...finding, category: "History", item, itemId: message.id })));
    } catch (error) {
      if (!(error instanceof ScanLimit))
        throw error;
      findings.push({
        category: "History",
        item,
        itemId: message.id,
        id: `message-${message.id}-limit`,
        level: "risk",
        source: t("health.analyze.history", { p0: item }),
        title: t("health.analyze.literalDataNeedsRuntimeInspection"),
        detail: t("health.analyze.thisMessageExceedsTheLiteralDataInspectionBudget"),
        suggestion: t("health.analyze.inspectItsAssembledOutputInSimulationOrTheCache")
      });
    }
  }
  findings.push(...regexFindings(sources.regex, !!sources.preset, expanded));
  findings.push(...compositionFindings(sources.input.composition, calls, expanded, historyActive));
  const caching = sources.connection.metadata?.prompt_caching;
  if ((preview.provider === "anthropic" || sources.connection.provider === "anthropic") && caching !== true && (!caching || typeof caching !== "object" || Array.isArray(caching)))
    findings.push({
      category: "Connection",
      id: "caching-disabled",
      level: "issue",
      title: t("health.analyze.promptCachingIsOff"),
      source: t("health.analyze.connection"),
      item: sources.connection.name,
      detail: t("health.analyze.cachingIsDisabledForThisAnthropicConnection"),
      suggestion: t("health.analyze.enablePromptCachingInItsConnectionSettings")
    });
  if (preview.worldInfoStats?.evictedByBudget)
    findings.push({
      category: "World info",
      group: t("health.analyze.loreBudget"),
      id: "lore-budget",
      level: "issue",
      title: t("health.analyze.activatedLoreExceedsItsBudget"),
      source: t("health.analyze.loreBudget"),
      detail: t("health.analyze.activatedEntriesWereExcluded", { p0: preview.worldInfoStats.evictedByBudget }),
      suggestion: t("health.analyze.reviewTheWorldInfoTokenBudgetAndCompetingEntries")
    });
  findings.push(...clippingFindings(preview.contextClipStats));
  for (const finding of findings)
    if (finding.level === "variabled") {
      const origin = finding.category ?? "Context";
      finding.groupId = `${origin}:${finding.groupId ?? finding.group ?? ""}`;
      finding.group = finding.group ? `${categoryLabel(origin)} \xB7 ${finding.group}` : categoryLabel(origin);
      finding.category = "Variabled";
    }
  findings.sort((a, b) => Number(b.level === "issue") - Number(a.level === "issue"));
  return {
    chatId: sources.chat.id,
    at: Date.now(),
    preset: sources.preset?.name ?? t("health.analyze.noPreset"),
    model: preview.model,
    provider: preview.provider,
    findings: findings.slice(0, 500),
    findingsOmitted: Math.max(0, findings.length - 500),
    blocksScanned: blocks.length,
    entriesScanned: sources.lore.length,
    clipping: preview.contextClipStats,
    usage
  };
}

// src/compare.ts
import { createHash as createHash3 } from "crypto";
var MAX_PROMPT_CHARACTERS = 32000000;
function lumibooksSummary(message) {
  const tag = message.__lumibooksSummary;
  return typeof tag === "string" ? tag : undefined;
}
function stableJson(value) {
  return JSON.stringify(value, (_key, part) => {
    if (!part || typeof part !== "object" || Array.isArray(part))
      return part;
    return Object.fromEntries(Object.keys(part).sort().map((key) => [key, part[key]]));
  });
}
function fingerprint(value) {
  return value === undefined ? undefined : `[sha256:${createHash3("sha256").update(value).digest("hex")} \xB7 ${value.length} characters]`;
}
function inspectPart(value) {
  const part = { ...value };
  delete part.cache_control;
  if (["image", "audio", "video"].includes(String(part.type)) && typeof part.data === "string")
    part.data = fingerprint(part.data);
  if (typeof part.thought_signature === "string")
    part.thought_signature = fingerprint(part.thought_signature);
  return part;
}
function commonPrefix(a, b) {
  const end = Math.min(a.length, b.length);
  let i = 0;
  while (i < end && a.charCodeAt(i) === b.charCodeAt(i))
    i++;
  return i;
}
function snapshot(messages, context) {
  const route = context.mainDispatch.descriptor;
  const normalized = [];
  let size = 0;
  for (const message of messages) {
    const wire = message;
    const header = stableJson({
      role: message.role,
      name: message.name,
      contentKind: typeof message.content === "string" ? "text" : "parts",
      thought_signature: fingerprint(wire.thought_signature),
      reasoning_content: message.reasoning_content,
      thinking_blocks: message.thinking_blocks?.map((block) => ({ ...block, data: fingerprint(block.data), signature: fingerprint(block.signature) })),
      reasoning_details: message.reasoning_details
    });
    const body = typeof message.content === "string" ? message.content : stableJson(message.content.map(inspectPart));
    size += header.length + body.length;
    if (size > MAX_PROMPT_CHARACTERS)
      throw new Error(t("compare.lumiCacheCannotInspectPromptsLargerThan32MillionCharacters"));
    normalized.push({ role: message.role, header, body });
  }
  const history = (m) => m.__isChatHistory === true || m.__chatHistorySource === true;
  const first = messages.findIndex((m) => history(m) || lumibooksSummary(m) !== undefined);
  for (let index = messages.length - 1, depth = 0;first >= 0 && index >= first; index--) {
    normalized[index].depth = depth;
    if (history(messages[index]))
      depth++;
  }
  return { at: Date.now(), model: route?.model ?? t("compare.unresolvedConnection"), route: stableJson(route ? {
    connectionId: route.connectionId,
    provider: route.provider,
    model: route.model,
    endpointOrigin: route.endpointOrigin,
    revision: route.connectionDispatchRevision
  } : { dispatchKind: context.mainDispatch.dispatchKind, revision: context.mainDispatch.connectionDispatchRevision }), messages: normalized };
}
function compare(before, after) {
  const result = {
    kind: "first",
    routeChanged: false,
    firstMessage: null,
    commonMessages: 0,
    commonCharacters: 0,
    previousCharacters: before?.messages.reduce((n, m) => n + m.body.length, 0) ?? 0,
    summary: t("compare.firstRequestABaselineWillBeKeptAfterGeneration")
  };
  if (!before)
    return result;
  result.routeChanged = before.route !== after.route;
  let extended = false;
  for (let index = 0;index < before.messages.length; index++) {
    const old = before.messages[index], next = after.messages[index];
    if (!next || old.header !== next.header) {
      result.firstMessage = index;
      break;
    }
    const prefix = commonPrefix(old.body, next.body);
    result.commonCharacters += prefix;
    if (old.body === next.body) {
      result.commonMessages++;
      continue;
    }
    if (index === before.messages.length - 1 && prefix === old.body.length) {
      extended = true;
      break;
    }
    result.firstMessage = index;
    break;
  }
  if (result.routeChanged || result.firstMessage !== null) {
    result.kind = "break";
    result.summary = result.routeChanged ? t("compare.theConnectionModelOrConnectionConfigurationChanged") : t("compare.thePreviousPromptPrefixChangesAtMessage", { p0: result.firstMessage + 1, p1: roleLabel(before.messages[result.firstMessage].role, true) });
  } else {
    result.kind = extended || after.messages.length > before.messages.length ? "append" : "same";
    result.summary = result.kind === "append" ? t("compare.thePreviousPromptPrefixIsUnchangedNewContentFollows") : t("compare.theAssembledPromptIsUnchanged");
  }
  return result;
}

// src/prompt-store.ts
import { createHash as createHash4 } from "crypto";
// node_modules/diff/libesm/diff/base.js
class Diff {
  diff(oldStr, newStr, options = {}) {
    let callback;
    if (typeof options === "function") {
      callback = options;
      options = {};
    } else if ("callback" in options) {
      callback = options.callback;
    }
    const oldString = this.castInput(oldStr, options);
    const newString = this.castInput(newStr, options);
    const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
    const newTokens = this.removeEmpty(this.tokenize(newString, options));
    return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
  }
  diffWithOptionsObj(oldTokens, newTokens, options, callback) {
    var _a;
    const done = (value) => {
      value = this.postProcess(value, options);
      if (callback) {
        setTimeout(function() {
          callback(value);
        }, 0);
        return;
      } else {
        return value;
      }
    };
    const newLen = newTokens.length, oldLen = oldTokens.length;
    let editLength = 1;
    let maxEditLength = newLen + oldLen;
    if (options.maxEditLength != null) {
      maxEditLength = Math.min(maxEditLength, options.maxEditLength);
    }
    const maxExecutionTime = (_a = options.timeout) !== null && _a !== undefined ? _a : Infinity;
    const abortAfterTimestamp = Date.now() + maxExecutionTime;
    const bestPath = [{ oldPos: -1, lastComponent: undefined }];
    let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
    if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
      return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
    }
    let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
    const execEditLength = () => {
      for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength);diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
        let basePath;
        const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
        if (removePath) {
          bestPath[diagonalPath - 1] = undefined;
        }
        let canAdd = false;
        if (addPath) {
          const addPathNewPos = addPath.oldPos - diagonalPath;
          canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
        }
        const canRemove = removePath && removePath.oldPos + 1 < oldLen;
        if (!canAdd && !canRemove) {
          bestPath[diagonalPath] = undefined;
          continue;
        }
        if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
          basePath = this.addToPath(addPath, true, false, 0, options);
        } else {
          basePath = this.addToPath(removePath, false, true, 1, options);
        }
        newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
        if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
          return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
        } else {
          bestPath[diagonalPath] = basePath;
          if (basePath.oldPos + 1 >= oldLen) {
            maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
          }
          if (newPos + 1 >= newLen) {
            minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
          }
        }
      }
      editLength++;
    };
    if (callback) {
      (function exec() {
        setTimeout(function() {
          if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
            return callback(undefined);
          }
          if (!execEditLength()) {
            exec();
          }
        }, 0);
      })();
    } else {
      while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
        const ret = execEditLength();
        if (ret) {
          return ret;
        }
      }
    }
  }
  addToPath(path, added, removed, oldPosInc, options) {
    const last = path.lastComponent;
    if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) {
      return {
        oldPos: path.oldPos + oldPosInc,
        lastComponent: { count: last.count + 1, added, removed, previousComponent: last.previousComponent }
      };
    } else {
      return {
        oldPos: path.oldPos + oldPosInc,
        lastComponent: { count: 1, added, removed, previousComponent: last }
      };
    }
  }
  extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
    const newLen = newTokens.length, oldLen = oldTokens.length;
    let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
    while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
      newPos++;
      oldPos++;
      commonCount++;
      if (options.oneChangePerToken) {
        basePath.lastComponent = { count: 1, previousComponent: basePath.lastComponent, added: false, removed: false };
      }
    }
    if (commonCount && !options.oneChangePerToken) {
      basePath.lastComponent = { count: commonCount, previousComponent: basePath.lastComponent, added: false, removed: false };
    }
    basePath.oldPos = oldPos;
    return newPos;
  }
  equals(left, right, options) {
    if (options.comparator) {
      return options.comparator(left, right);
    } else {
      return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
    }
  }
  removeEmpty(array) {
    const ret = [];
    for (let i = 0;i < array.length; i++) {
      if (array[i]) {
        ret.push(array[i]);
      }
    }
    return ret;
  }
  castInput(value, options) {
    return value;
  }
  tokenize(value, options) {
    return Array.from(value);
  }
  join(chars) {
    return chars.join("");
  }
  postProcess(changeObjects, options) {
    return changeObjects;
  }
  get useLongestToken() {
    return false;
  }
  buildValues(lastComponent, newTokens, oldTokens) {
    const components = [];
    let nextComponent;
    while (lastComponent) {
      components.push(lastComponent);
      nextComponent = lastComponent.previousComponent;
      delete lastComponent.previousComponent;
      lastComponent = nextComponent;
    }
    components.reverse();
    const componentLen = components.length;
    let componentPos = 0, newPos = 0, oldPos = 0;
    for (;componentPos < componentLen; componentPos++) {
      const component = components[componentPos];
      if (!component.removed) {
        if (!component.added && this.useLongestToken) {
          let value = newTokens.slice(newPos, newPos + component.count);
          value = value.map(function(value, i) {
            const oldValue = oldTokens[oldPos + i];
            return oldValue.length > value.length ? oldValue : value;
          });
          component.value = this.join(value);
        } else {
          component.value = this.join(newTokens.slice(newPos, newPos + component.count));
        }
        newPos += component.count;
        if (!component.added) {
          oldPos += component.count;
        }
      } else {
        component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
        oldPos += component.count;
      }
    }
    return components;
  }
}

// node_modules/diff/libesm/util/string.js
function longestCommonPrefix(str1, str2) {
  let i;
  for (i = 0;i < str1.length && i < str2.length; i++) {
    if (str1[i] != str2[i]) {
      return str1.slice(0, i);
    }
  }
  return str1.slice(0, i);
}
function longestCommonSuffix(str1, str2) {
  let i;
  if (!str1 || !str2 || str1[str1.length - 1] != str2[str2.length - 1]) {
    return "";
  }
  for (i = 0;i < str1.length && i < str2.length; i++) {
    if (str1[str1.length - (i + 1)] != str2[str2.length - (i + 1)]) {
      return str1.slice(-i);
    }
  }
  return str1.slice(-i);
}
function replacePrefix(string, oldPrefix, newPrefix) {
  if (string.slice(0, oldPrefix.length) != oldPrefix) {
    throw Error(`string ${JSON.stringify(string)} doesn't start with prefix ${JSON.stringify(oldPrefix)}; this is a bug`);
  }
  return newPrefix + string.slice(oldPrefix.length);
}
function replaceSuffix(string, oldSuffix, newSuffix) {
  if (!oldSuffix) {
    return string + newSuffix;
  }
  if (string.slice(-oldSuffix.length) != oldSuffix) {
    throw Error(`string ${JSON.stringify(string)} doesn't end with suffix ${JSON.stringify(oldSuffix)}; this is a bug`);
  }
  return string.slice(0, -oldSuffix.length) + newSuffix;
}
function removePrefix(string, oldPrefix) {
  return replacePrefix(string, oldPrefix, "");
}
function removeSuffix(string, oldSuffix) {
  return replaceSuffix(string, oldSuffix, "");
}
function maximumOverlap(string1, string2) {
  return string2.slice(0, overlapCount(string1, string2));
}
function overlapCount(a, b) {
  let startA = 0;
  if (a.length > b.length) {
    startA = a.length - b.length;
  }
  let endB = b.length;
  if (a.length < b.length) {
    endB = a.length;
  }
  const map = Array(endB);
  let k = 0;
  map[0] = 0;
  for (let j = 1;j < endB; j++) {
    if (b[j] == b[k]) {
      map[j] = map[k];
    } else {
      map[j] = k;
    }
    while (k > 0 && b[j] != b[k]) {
      k = map[k];
    }
    if (b[j] == b[k]) {
      k++;
    }
  }
  k = 0;
  for (let i = startA;i < a.length; i++) {
    while (k > 0 && a[i] != b[k]) {
      k = map[k];
    }
    if (a[i] == b[k]) {
      k++;
    }
  }
  return k;
}
function segment(string, segmenter) {
  const parts = [];
  for (const segmentObj of Array.from(segmenter.segment(string))) {
    const segment = segmentObj.segment;
    if (parts.length && /\s/.test(parts[parts.length - 1]) && /\s/.test(segment)) {
      parts[parts.length - 1] += segment;
    } else {
      parts.push(segment);
    }
  }
  return parts;
}
function trailingWs(string, segmenter) {
  if (segmenter) {
    return leadingAndTrailingWs(string, segmenter)[1];
  }
  let i;
  for (i = string.length - 1;i >= 0; i--) {
    if (!string[i].match(/\s/)) {
      break;
    }
  }
  return string.substring(i + 1);
}
function leadingWs(string, segmenter) {
  if (segmenter) {
    return leadingAndTrailingWs(string, segmenter)[0];
  }
  const match = string.match(/^\s*/);
  return match ? match[0] : "";
}
function leadingAndTrailingWs(string, segmenter) {
  if (!segmenter) {
    return [leadingWs(string), trailingWs(string)];
  }
  if (segmenter.resolvedOptions().granularity != "word") {
    throw new Error('The segmenter passed must have a granularity of "word"');
  }
  const segments = segment(string, segmenter);
  const firstSeg = segments[0];
  const lastSeg = segments[segments.length - 1];
  const head = /\s/.test(firstSeg) ? firstSeg : "";
  const tail = /\s/.test(lastSeg) ? lastSeg : "";
  return [head, tail];
}

// node_modules/diff/libesm/diff/word.js
var extendedWordChars = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
var tokenizeIncludingWhitespace = new RegExp(`[${extendedWordChars}]+|\\s+|[^${extendedWordChars}]`, "ug");

class WordDiff extends Diff {
  equals(left, right, options) {
    if (options.ignoreCase) {
      left = left.toLowerCase();
      right = right.toLowerCase();
    }
    return left.trim() === right.trim();
  }
  tokenize(value, options = {}) {
    let parts;
    if (options.intlSegmenter) {
      const segmenter = options.intlSegmenter;
      if (segmenter.resolvedOptions().granularity != "word") {
        throw new Error('The segmenter passed must have a granularity of "word"');
      }
      parts = segment(value, segmenter);
    } else {
      parts = value.match(tokenizeIncludingWhitespace) || [];
    }
    const tokens = [];
    let prevPart = null;
    parts.forEach((part) => {
      if (/\s/.test(part)) {
        if (prevPart == null) {
          tokens.push(part);
        } else {
          tokens.push(tokens.pop() + part);
        }
      } else if (prevPart != null && /\s/.test(prevPart)) {
        if (tokens[tokens.length - 1] == prevPart) {
          tokens.push(tokens.pop() + part);
        } else {
          tokens.push(prevPart + part);
        }
      } else {
        tokens.push(part);
      }
      prevPart = part;
    });
    return tokens;
  }
  join(tokens) {
    return tokens.map((token, i) => {
      if (i == 0) {
        return token;
      } else {
        return token.replace(/^\s+/, "");
      }
    }).join("");
  }
  postProcess(changes, options) {
    if (!changes || options.oneChangePerToken) {
      return changes;
    }
    let lastKeep = null;
    let insertion = null;
    let deletion = null;
    changes.forEach((change) => {
      if (change.added) {
        insertion = change;
      } else if (change.removed) {
        deletion = change;
      } else {
        if (insertion || deletion) {
          dedupeWhitespaceInChangeObjects(lastKeep, deletion, insertion, change, options.intlSegmenter);
        }
        lastKeep = change;
        insertion = null;
        deletion = null;
      }
    });
    if (insertion || deletion) {
      dedupeWhitespaceInChangeObjects(lastKeep, deletion, insertion, null, options.intlSegmenter);
    }
    return changes;
  }
}
var wordDiff = new WordDiff;
function dedupeWhitespaceInChangeObjects(startKeep, deletion, insertion, endKeep, segmenter) {
  if (deletion && insertion) {
    const [oldWsPrefix, oldWsSuffix] = leadingAndTrailingWs(deletion.value, segmenter);
    const [newWsPrefix, newWsSuffix] = leadingAndTrailingWs(insertion.value, segmenter);
    if (startKeep) {
      const commonWsPrefix = longestCommonPrefix(oldWsPrefix, newWsPrefix);
      startKeep.value = replaceSuffix(startKeep.value, newWsPrefix, commonWsPrefix);
      deletion.value = removePrefix(deletion.value, commonWsPrefix);
      insertion.value = removePrefix(insertion.value, commonWsPrefix);
    }
    if (endKeep) {
      const commonWsSuffix = longestCommonSuffix(oldWsSuffix, newWsSuffix);
      endKeep.value = replacePrefix(endKeep.value, newWsSuffix, commonWsSuffix);
      deletion.value = removeSuffix(deletion.value, commonWsSuffix);
      insertion.value = removeSuffix(insertion.value, commonWsSuffix);
    }
  } else if (insertion) {
    if (startKeep) {
      const ws = leadingWs(insertion.value, segmenter);
      insertion.value = insertion.value.substring(ws.length);
    }
    if (endKeep) {
      const ws = leadingWs(endKeep.value, segmenter);
      endKeep.value = endKeep.value.substring(ws.length);
    }
  } else if (startKeep && endKeep) {
    const newWsFull = leadingWs(endKeep.value, segmenter), [delWsStart, delWsEnd] = leadingAndTrailingWs(deletion.value, segmenter);
    const newWsStart = longestCommonPrefix(newWsFull, delWsStart);
    deletion.value = removePrefix(deletion.value, newWsStart);
    const newWsEnd = longestCommonSuffix(removePrefix(newWsFull, newWsStart), delWsEnd);
    deletion.value = removeSuffix(deletion.value, newWsEnd);
    endKeep.value = replacePrefix(endKeep.value, newWsFull, newWsEnd);
    startKeep.value = replaceSuffix(startKeep.value, newWsFull, newWsFull.slice(0, newWsFull.length - newWsEnd.length));
  } else if (endKeep) {
    const endKeepWsPrefix = leadingWs(endKeep.value, segmenter);
    const deletionWsSuffix = trailingWs(deletion.value, segmenter);
    const overlap = maximumOverlap(deletionWsSuffix, endKeepWsPrefix);
    deletion.value = removeSuffix(deletion.value, overlap);
  } else if (startKeep) {
    const startKeepWsSuffix = trailingWs(startKeep.value, segmenter);
    const deletionWsPrefix = leadingWs(deletion.value, segmenter);
    const overlap = maximumOverlap(startKeepWsSuffix, deletionWsPrefix);
    deletion.value = removePrefix(deletion.value, overlap);
  }
}

class WordsWithSpaceDiff extends Diff {
  tokenize(value) {
    const regex = new RegExp(`(\\r?\\n)|[${extendedWordChars}]+|[^\\S\\n\\r]+|[^${extendedWordChars}]`, "ug");
    return value.match(regex) || [];
  }
}
var wordsWithSpaceDiff = new WordsWithSpaceDiff;
function diffWordsWithSpace(oldStr, newStr, options) {
  return wordsWithSpaceDiff.diff(oldStr, newStr, options);
}
// node_modules/diff/libesm/diff/array.js
class ArrayDiff extends Diff {
  tokenize(value) {
    return value.slice();
  }
  join(value) {
    return value;
  }
  removeEmpty(value) {
    return value;
  }
}
var arrayDiff = new ArrayDiff;
function diffArrays(oldArr, newArr, options) {
  return arrayDiff.diff(oldArr, newArr, options);
}
// src/diff-engine.ts
var PAGE_ROWS = 100;
var ROW_CHARACTERS = 1024;
var WORD_DIFF_CHARACTERS = 256000;
var WORD_DIFF_MS = 80;
var WORD_DIFF_MIN_COMMON = 0.2;

class TextIndex {
  text;
  starts;
  lines;
  columns;
  constructor(text) {
    this.text = text;
    const scan = (visit) => {
      let row = 0, position = 0, line = 1, lineStart = 0, newline = text.indexOf(`
`);
      visit?.(0, 0, 1, 1);
      while (position < text.length) {
        let end = Math.min(text.length, position + ROW_CHARACTERS, newline < 0 ? Infinity : newline + 1);
        if (end < text.length && (text.charCodeAt(end - 1) === 13 && text.charCodeAt(end) === 10 || text.charCodeAt(end - 1) >= 55296 && text.charCodeAt(end - 1) <= 56319 && text.charCodeAt(end) >= 56320 && text.charCodeAt(end) <= 57343))
          end--;
        if (end === newline + 1) {
          line++;
          lineStart = end;
          newline = text.indexOf(`
`, end);
        }
        position = end;
        if (++row > 2000000)
          throw new Error(t("diff-engine.thisMessageExceedsTwoMillionDisplayFragmentsSplitIt"));
        visit?.(row, position, line, position - lineStart + 1);
      }
      return row + 1;
    };
    const count = scan();
    this.starts = new Uint32Array(count);
    this.lines = new Uint32Array(count);
    this.columns = new Uint32Array(count);
    scan((row, offset, line, column) => {
      this.starts[row] = offset;
      this.lines[row] = line;
      this.columns[row] = column;
    });
  }
  at(offset) {
    let low = 0, high = this.starts.length - 1;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (this.starts[mid] <= offset)
        low = mid;
      else
        high = mid - 1;
    }
    return low;
  }
  location(offset) {
    const index = this.at(offset), line = this.lines[index];
    return { line, column: this.columns[index] + offset - this.starts[index] };
  }
  count(start, end) {
    return end <= start ? 0 : this.at(end - 1) - this.at(start) + 1;
  }
  range(start, end, row) {
    const index = this.at(start) + row;
    return [Math.max(start, this.starts[index]), Math.min(end, this.starts[index + 1])];
  }
}
function tokens(text) {
  const result = [];
  let start = 0, newline = text.indexOf(`
`);
  while (start < text.length) {
    if (result.length >= 200000)
      return;
    let end = Math.min(text.length, start + ROW_CHARACTERS, newline < 0 ? Infinity : newline + 1);
    if (end < text.length && (text.charCodeAt(end - 1) === 13 && text.charCodeAt(end) === 10 || text.charCodeAt(end - 1) >= 55296 && text.charCodeAt(end - 1) <= 56319 && text.charCodeAt(end) >= 56320 && text.charCodeAt(end) <= 57343))
      end--;
    if (end === newline + 1)
      newline = text.indexOf(`
`, end);
    result.push(text.slice(start, end));
    start = end;
  }
  return result;
}

class DiffPlan {
  before;
  after;
  sections = [];
  total;
  note;
  constructor(oldText, newText) {
    this.before = new TextIndex(oldText);
    this.after = new TextIndex(newText);
    let prefix = 0, suffix = 0;
    const min = Math.min(oldText.length, newText.length);
    while (prefix < min && oldText.charCodeAt(prefix) === newText.charCodeAt(prefix))
      prefix++;
    while (suffix < min - prefix && oldText.charCodeAt(oldText.length - suffix - 1) === newText.charCodeAt(newText.length - suffix - 1))
      suffix++;
    if (oldText !== newText) {
      const lineStart = prefix ? oldText.lastIndexOf(`
`, prefix - 1) + 1 : 0;
      if (prefix - lineStart <= ROW_CHARACTERS)
        prefix = lineStart;
      const end = oldText.length - suffix, newline = oldText.indexOf(`
`, end);
      if (newline >= 0 && newline + 1 - end <= ROW_CHARACTERS)
        suffix = oldText.length - newline - 1;
      else if (suffix <= ROW_CHARACTERS)
        suffix = 0;
    }
    const split = (s, n) => n > 0 && n < s.length && (s.charCodeAt(n - 1) === 13 && s.charCodeAt(n) === 10 || s.charCodeAt(n - 1) >= 55296 && s.charCodeAt(n - 1) <= 56319 && s.charCodeAt(n) >= 56320 && s.charCodeAt(n) <= 57343);
    if (split(oldText, prefix) || split(newText, prefix))
      prefix--;
    if (split(oldText, oldText.length - suffix) || split(newText, newText.length - suffix))
      suffix--;
    const runs = [];
    if (prefix)
      runs.push({ kind: "equal", start: 0, end: prefix, other: 0 });
    const oldMiddle = oldText.slice(prefix, oldText.length - suffix), newMiddle = newText.slice(prefix, newText.length - suffix);
    const oldTokens = tokens(oldMiddle), newTokens = tokens(newMiddle);
    const parts = oldTokens && newTokens && oldTokens.length + newTokens.length <= 200000 ? diffArrays(oldTokens, newTokens, { timeout: 80, maxEditLength: 1000 }) : undefined;
    let a = prefix, b = prefix;
    if (parts)
      for (const part of parts) {
        const length = part.value.reduce((n, token) => n + token.length, 0);
        if (!length)
          continue;
        if (part.added) {
          runs.push({ kind: "add", start: b, end: b + length, other: a });
          b += length;
        } else if (part.removed) {
          runs.push({ kind: "remove", start: a, end: a + length, other: b });
          a += length;
        } else {
          runs.push({ kind: "equal", start: a, end: a + length, other: b });
          a += length;
          b += length;
        }
      }
    else {
      if (oldMiddle.length)
        runs.push({ kind: "remove", start: prefix, end: oldText.length - suffix, other: prefix });
      if (newMiddle.length)
        runs.push({ kind: "add", start: prefix, end: newText.length - suffix, other: prefix });
      this.note = t("diff-engine.thisLargeChangedRegionIsShownAsAReplacement");
    }
    if (suffix)
      runs.push({ kind: "equal", start: oldText.length - suffix, end: oldText.length, other: newText.length - suffix });
    for (let i = 0;i + 1 < runs.length; i++)
      if (runs[i].kind === "remove" && runs[i + 1].kind === "add") {
        runs[i].partner = runs[i + 1];
        runs[i + 1].partner = runs[i];
      }
    let cursor = 0;
    const add = (run, first, count, fold) => {
      if (!count)
        return;
      this.sections.push({ run, first, count, fold, cursor });
      cursor += fold ? 1 : count;
    };
    for (const [i, run] of runs.entries()) {
      const count = this.index(run).count(run.start, run.end);
      if (run.kind !== "equal") {
        add(run, 0, count, false);
        continue;
      }
      const head = i ? Math.min(3, count) : 0;
      const tail = i < runs.length - 1 ? Math.min(3, count - head) : 0;
      add(run, 0, head, false);
      add(run, head, count - head - tail, true);
      add(run, count - tail, tail, false);
    }
    this.total = cursor;
  }
  index(run) {
    return run.kind === "add" ? this.after : this.before;
  }
  wordChanges(run) {
    if (run.changed !== undefined)
      return run.changed;
    const partner = run.partner;
    if (!partner)
      return run.changed = null;
    const removed = run.kind === "remove" ? run : partner, added = run.kind === "remove" ? partner : run;
    removed.changed = added.changed = null;
    const oldText = this.before.text.slice(removed.start, removed.end), newText = this.after.text.slice(added.start, added.end);
    if (oldText.length > WORD_DIFF_CHARACTERS || newText.length > WORD_DIFF_CHARACTERS)
      return null;
    const parts = diffWordsWithSpace(oldText, newText, { timeout: WORD_DIFF_MS });
    if (!parts)
      return null;
    const oldRanges = [], newRanges = [];
    let a = removed.start, b = added.start, common = 0;
    const push = (ranges, text, start, end) => {
      const last = ranges.at(-1);
      if (last && /^[ \t]{0,2}$/.test(text.slice(last[1], start)))
        last[1] = end;
      else
        ranges.push([start, end]);
    };
    for (const part of parts) {
      const size = part.value.length;
      if (part.removed) {
        push(oldRanges, this.before.text, a, a + size);
        a += size;
      } else if (part.added) {
        push(newRanges, this.after.text, b, b + size);
        b += size;
      } else {
        common += size;
        a += size;
        b += size;
      }
    }
    if (common / Math.max(oldText.length, newText.length, 1) < WORD_DIFF_MIN_COMMON)
      return null;
    removed.changed = oldRanges;
    added.changed = newRanges;
    return run.changed;
  }
  spans(run, text, start, end) {
    const ranges = this.wordChanges(run);
    if (!ranges?.length)
      return;
    let low = 0, high = ranges.length;
    while (low < high) {
      const mid = low + high >> 1;
      if (ranges[mid][1] <= start)
        low = mid + 1;
      else
        high = mid;
    }
    const result = [];
    for (let i = low;i < ranges.length && ranges[i][0] < end; i++)
      result.push([Math.max(ranges[i][0], start) - start, Math.min(ranges[i][1], end) - start]);
    const visible = text.replace(/\r?\n$/, "").length;
    if (!result.length || result.length === 1 && result[0][0] === 0 && result[0][1] >= visible)
      return;
    return result;
  }
  row(section, row) {
    const { run } = section, index = this.index(run);
    const [start, end] = index.range(run.start, run.end, section.first + row), location = index.location(start);
    const next = run.kind === "equal" ? this.after.location(run.other + start - run.start) : location;
    const text = index.text.slice(start, end), spans = run.kind === "equal" ? undefined : this.spans(run, text, start, end);
    return {
      kind: run.kind,
      text,
      ...spans ? { spans } : {},
      ...run.kind !== "add" ? { oldLine: location.line, oldColumn: location.column } : {},
      ...run.kind !== "remove" ? { newLine: next.line, newColumn: next.column } : {}
    };
  }
  page(cursor = 0, fold, limit = PAGE_ROWS) {
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > PAGE_ROWS)
      throw new Error(t("diff-engine.invalidDiffPageSize"));
    if (!Number.isSafeInteger(cursor) || cursor < 0)
      throw new Error(t("diff-engine.invalidDiffPage"));
    const selected = fold === undefined ? undefined : this.sections[fold];
    if (fold !== undefined && (!selected || !selected.fold))
      throw new Error(t("diff-engine.thisContextSectionIsUnavailable"));
    const total = selected ? selected.count : this.total;
    if (cursor > Math.max(0, total - 1))
      throw new Error(t("diff-engine.thisDiffPageIsOutsideTheAvailableRange"));
    const items = [];
    const end = Math.min(total, cursor + limit);
    if (selected)
      for (let i = cursor;i < end; i++)
        items.push(this.row(selected, i));
    else
      for (const [id, section] of this.sections.entries()) {
        if (section.cursor >= end)
          break;
        const size = section.fold ? 1 : section.count;
        if (section.cursor + size <= cursor)
          continue;
        if (section.fold) {
          const index = this.index(section.run), [start] = index.range(section.run.start, section.run.end, section.first);
          const [, finish] = index.range(section.run.start, section.run.end, section.first + section.count - 1);
          items.push({ kind: "fold", id, rows: section.count, characters: finish - start });
        } else
          for (let i = Math.max(0, cursor - section.cursor);i < Math.min(section.count, end - section.cursor); i++)
            items.push(this.row(section, i));
      }
    return {
      items,
      cursor,
      total,
      ...end < total ? { next: end } : {},
      ...cursor ? { previous: Math.max(0, cursor - limit) } : {},
      ...!selected ? { note: this.note, nextChange: this.sections.find((s) => !s.fold && s.run.kind !== "equal" && s.cursor >= end)?.cursor } : {}
    };
  }
}

// src/uuid.ts
var uuid = () => spindle.uuid.v4();

// src/prompt-store.ts
var LIMIT = 256000000;
var TTL = 30 * 60000;
var integer = (value, fallback = 0) => {
  if (value === undefined)
    return fallback;
  if (!Number.isSafeInteger(value) || value < 0)
    throw new Error(t("prompt-store.invalidPromptPage"));
  return value;
};
function alignMessages(a, b) {
  const hash = (m) => createHash4("sha256").update(m.header).update("\x00").update(m.body).digest("hex");
  const parts = diffArrays(a.map(hash), b.map(hash), { timeout: 60, maxEditLength: 1000 });
  const pairs = [];
  if (!parts) {
    for (let i = 0;i < Math.max(a.length, b.length); i++)
      pairs.push([i < a.length ? i : undefined, i < b.length ? i : undefined]);
    return { pairs, aligned: false };
  }
  let ai = 0, bi = 0, removed = [], added = [];
  const flush = () => {
    for (let i = 0;i < Math.max(removed.length, added.length); i++)
      pairs.push([removed[i], added[i]]);
    removed = [];
    added = [];
  };
  for (const part of parts) {
    if (part.removed) {
      for (let i = 0;i < part.value.length; i++)
        removed.push(ai++);
    } else if (part.added) {
      for (let i = 0;i < part.value.length; i++)
        added.push(bi++);
    } else {
      flush();
      for (let i = 0;i < part.value.length; i++)
        pairs.push([ai++, bi++]);
    }
  }
  flush();
  return { pairs, aligned: true };
}

class PromptStore {
  snapshots = new Map;
  plans = new Map;
  references = new WeakMap;
  lists = new Map;
  prune() {
    for (const [key, value] of this.snapshots)
      if (value.touched < Date.now() - TTL)
        this.snapshots.delete(key);
    for (const [key, value] of this.plans)
      if (value.touched < Date.now() - TTL)
        this.plans.delete(key);
    let size = [...this.snapshots.values()].reduce((n, value) => n + value.size, 0);
    while (size > LIMIT || this.snapshots.size > 128) {
      const [key, value] = this.snapshots.entries().next().value;
      this.snapshots.delete(key);
      size -= value.size;
    }
    let planSize = [...this.plans.values()].reduce((n, value) => n + value.size, 0);
    while (this.plans.size > 12 || planSize > 192000000) {
      const [key, value] = this.plans.entries().next().value;
      this.plans.delete(key);
      planSize -= value.size;
    }
    if (this.lists.size > 64)
      this.lists.delete(this.lists.keys().next().value);
  }
  reference(snapshot, user, session) {
    const reference = this.references.get(snapshot), stored = reference ? this.snapshots.get(reference) : undefined;
    return stored && stored.user === user && stored.session === session ? { reference, stored } : undefined;
  }
  async expose(snapshot, user, session) {
    const minted = this.reference(snapshot, user, session) ? undefined : await uuid();
    const existing = this.reference(snapshot, user, session);
    let reference = existing?.reference, stored = existing?.stored;
    if (!stored) {
      reference = minted;
      stored = { user, session, snapshot, size: snapshot.messages.reduce((n, m) => n + m.body.length + m.header.length, 0), touched: Date.now() };
      this.references.set(snapshot, reference);
      this.snapshots.set(reference, stored);
    } else {
      stored.touched = Date.now();
      this.snapshots.delete(reference);
      this.snapshots.set(reference, stored);
    }
    this.prune();
    return { at: snapshot.at, route: snapshot.route, model: snapshot.model, messages: [], reference, messageCount: snapshot.messages.length };
  }
  swap(value, replace) {
    if (!value || typeof value !== "object")
      return value;
    if (Array.isArray(value))
      return value.map((item) => this.swap(item, replace));
    const object = value;
    if (Array.isArray(object.messages) && typeof object.route === "string" && typeof object.at === "number")
      return replace(value);
    return Object.fromEntries(Object.entries(object).map(([key, item]) => [key, this.swap(item, replace)]));
  }
  async pack(value, user, session) {
    const found = new Set;
    const copy = this.swap(value, (snapshot) => {
      found.add(snapshot);
      return snapshot;
    });
    const exposed = new Map(await Promise.all([...found].map(async (snapshot) => [snapshot, await this.expose(snapshot, user, session)])));
    return this.swap(copy, (snapshot) => exposed.get(snapshot));
  }
  get(id, user, session) {
    this.prune();
    const value = this.snapshots.get(id);
    if (!value || value.user !== user || value.session !== session)
      throw new Error(t("prompt-store.thisPromptViewExpiredOrBelongsToAnotherBrowser"));
    value.touched = Date.now();
    this.snapshots.delete(id);
    this.snapshots.set(id, value);
    return value.snapshot;
  }
  list(user, session, input) {
    const before = input.before ? this.get(input.before, user, session) : undefined, after = this.get(input.after, user, session);
    const key = JSON.stringify([input.before, input.after, !!input.includeUnchanged]);
    let list = this.lists.get(key);
    if (!list) {
      const a = before?.messages ?? [], b = after.messages, alignment = alignMessages(a, b);
      const items = [];
      let unchanged = 0;
      const add = (oldIndex, newIndex) => {
        const old = oldIndex === undefined ? undefined : a[oldIndex], next = newIndex === undefined ? undefined : b[newIndex];
        const same = !!old && !!next && old.header === next.header && old.body === next.body;
        if (same)
          unchanged++;
        const depth = before ? old?.depth : next?.depth, nextDepth = before && !old ? next?.depth : undefined;
        if (!same || input.includeUnchanged)
          items.push({
            oldIndex,
            newIndex,
            role: next?.role ?? old.role,
            kind: same ? "unchanged" : !old ? "added" : !next ? "removed" : "changed",
            headerChanged: !!old && !!next && old.header !== next.header,
            ...depth !== undefined ? { depth } : {},
            ...nextDepth !== undefined ? { nextDepth } : {}
          });
      };
      for (const [oldIndex, newIndex] of alignment.pairs)
        add(oldIndex, newIndex);
      list = { items, unchanged, ...!alignment.aligned ? { note: t("prompt-store.messageAlignmentReachedItsWorkLimitMessagesAreCompared") } : {} };
      this.lists.set(key, list);
    }
    const cursor = integer(input.cursor), total = list.items.length;
    if (cursor > Math.max(total - 1, 0))
      throw new Error(t("prompt-store.thisMessagePageIsOutsideTheAvailableRange"));
    return {
      items: list.items.slice(cursor, cursor + 20),
      total,
      unchanged: list.unchanged,
      cursor,
      note: list.note,
      ...cursor + 20 < total ? { next: cursor + 20 } : {},
      ...cursor ? { previous: Math.max(0, cursor - 20) } : {}
    };
  }
  async open(user, session, input, pageRows = 100) {
    const before = input.before ? this.get(input.before, user, session) : undefined, after = this.get(input.after, user, session);
    const read = (snapshot, index) => {
      if (index === undefined)
        return "";
      const message = snapshot?.messages[integer(index)];
      if (!message)
        throw new Error(t("prompt-store.thisPromptMessageIsUnavailable"));
      return input.part === "header" ? message.header : message.body;
    };
    const oldText = read(before, input.oldIndex), newText = read(after, input.newIndex);
    const plan = new DiffPlan(oldText, newText), id = await uuid();
    this.plans.set(id, { user, session, plan, touched: Date.now(), size: (oldText.length + newText.length) * 2 + plan.before.starts.byteLength * 3 + plan.after.starts.byteLength * 3 });
    this.prune();
    return { id, page: plan.page(0, undefined, pageRows) };
  }
  page(user, session, input) {
    this.prune();
    const stored = this.plans.get(input.id);
    if (!stored || stored.user !== user || stored.session !== session)
      throw new Error(t("prompt-store.thisDiffViewExpiredCloseAndReopenTheMessage"));
    stored.touched = Date.now();
    this.plans.delete(input.id);
    this.plans.set(input.id, stored);
    return stored.plan.page(integer(input.cursor), input.fold === undefined ? undefined : integer(input.fold), input.limit);
  }
}

// src/health/timeline.ts
var MAX_PARTS = 16;
var MIN_SEARCH = 8;
function normalizedHistory(message) {
  const flags = message;
  const history = flags.__isChatHistory === true || flags.__chatHistorySource === true;
  return {
    role: message.role,
    content: message.content,
    name: message.name,
    ...history ? { __isChatHistory: true } : {},
    ...flags.sourceMessageId ?? flags.__sourceMessageId ? { sourceMessageId: flags.sourceMessageId ?? flags.__sourceMessageId } : {},
    ...(flags.sourceIndexInChat ?? flags.__sourceIndexInChat) !== undefined ? { sourceIndexInChat: flags.sourceIndexInChat ?? flags.__sourceIndexInChat } : {}
  };
}
function entryKind(entry, injected) {
  if (entry.type === "world_info")
    return "world";
  if (["long_term_memory", "databank", "databank_mention"].includes(entry.type))
    return "memory";
  if (entry.type === "extension" || entry.extensionId)
    return "extension";
  if (entry.marker === "persona_description")
    return "persona";
  if (["char_description", "char_personality", "scenario", "dialogue_examples", "jailbreak"].includes(entry.marker ?? ""))
    return "character";
  return injected || ["authors_note", "utility"].includes(entry.type) ? "injection" : "system";
}
var RANK = { world: 0, memory: 0, extension: 0, persona: 1, character: 1, injection: 2, system: 2, story: 3, other: 3 };
function free(start, end, covered) {
  const result = [];
  let cursor = start;
  for (const [from, to] of covered) {
    if (to <= cursor || from >= end)
      continue;
    if (from > cursor)
      result.push([cursor, from]);
    cursor = Math.max(cursor, to);
  }
  if (cursor < end)
    result.push([cursor, end]);
  return result;
}
function clean(text, size) {
  const value = text.replace(/\s+/g, " ").trim();
  return value.length > size ? `${value.slice(0, size - 1)}\u2026` : value;
}
function promptOutline(snapshot, messages, breakdown) {
  const flags = messages, history = (m) => m?.__isChatHistory === true || m?.__chatHistorySource === true;
  const firstHistory = flags.findIndex((m) => history(m) || lumibooksSummary(m) !== undefined);
  const entries = breakdown.filter((entry) => entry.type !== "chat_history" && entry.content?.trim()).map((entry) => ({ entry, text: entry.content.trim() }));
  return snapshot.messages.map((message, index) => {
    const source = flags[index], { body: text, role } = message;
    const base = { role, preview: clean(text, 110), characters: text.length };
    if (history(source)) {
      const label = clean(source.name || (role === "user" ? t("health.timeline.user") : role === "assistant" ? t("health.timeline.assistant") : t("health.timeline.system")), 60);
      const chatIndex = source.sourceIndexInChat ?? source.__sourceIndexInChat;
      return { ...base, kind: "story", label, injected: false, ...chatIndex !== undefined ? { chatIndex } : {}, parts: [{ kind: "story", label, start: 0, end: text.length }] };
    }
    const summary = source && lumibooksSummary(source);
    if (summary !== undefined) {
      const label = clean(`LumiBooks \xB7 ${summary || t("health.timeline.summary")}`, 120);
      return { ...base, kind: "memory", label, injected: true, parts: [{ kind: "memory", label, start: 0, end: text.length }] };
    }
    const injected = firstHistory >= 0 && index > firstHistory;
    const fallback = source?.__worldInfoSource ? "world" : injected ? "injection" : "system";
    const parts = [], covered = [];
    const ranked = entries.map((item) => ({ ...item, kind: entryKind(item.entry, injected) })).sort((a, b) => RANK[a.kind] - RANK[b.kind] || b.text.length - a.text.length);
    for (const { entry, text: content, kind } of ranked) {
      if (content.length < MIN_SEARCH && content !== text.trim())
        continue;
      const start = text.indexOf(content);
      if (start < 0)
        continue;
      const label = clean(entry.extensionName && kind === "extension" ? `${entry.extensionName}: ${entry.name}` : entry.name, 120);
      for (const [from, to] of free(start, start + content.length, covered)) {
        parts.push({ kind, label, start: from, end: to });
        covered.push([from, to]);
      }
      covered.sort((a, b) => a[0] - b[0]);
    }
    for (const [from, to] of free(0, text.length, covered))
      if (text.slice(from, to).trim())
        parts.push({ kind: fallback, label: fallback === "world" ? t("health.timeline.worldInfo") : injected ? t("health.timeline.injectedText") : t("health.timeline.promptText"), start: from, end: to });
    parts.sort((a, b) => a.start - b.start);
    const merged = [];
    for (const part of parts) {
      const last = merged.at(-1);
      if (last?.label === part.label && last.kind === part.kind)
        last.end = part.end;
      else
        merged.push({ ...part });
    }
    const bounded = merged.length > MAX_PARTS ? [...merged.slice(0, MAX_PARTS - 1), { ...merged[MAX_PARTS - 1], end: merged.at(-1).end, label: t("health.timeline.moreSources", { p0: merged.length - MAX_PARTS + 1 }) }] : merged;
    const largest = [...bounded].sort((a, b) => b.end - b.start - (a.end - a.start))[0];
    const names = new Set(bounded.map((part) => part.label));
    return {
      ...base,
      kind: largest?.kind ?? fallback,
      injected,
      parts: bounded,
      label: largest ? `${largest.label}${names.size > 1 ? ` +${names.size - 1}` : ""}` : t("health.timeline.emptyMessage")
    };
  });
}
function changedRange(before, after) {
  const end = Math.min(before.length, after.length);
  let prefix = 0, suffix = 0;
  while (prefix < end && before.charCodeAt(prefix) === after.charCodeAt(prefix))
    prefix++;
  while (suffix < end - prefix && before.charCodeAt(before.length - suffix - 1) === after.charCodeAt(after.length - suffix - 1))
    suffix++;
  return { before: [prefix, Math.max(prefix + 1, before.length - suffix)], after: [prefix, Math.max(prefix + 1, after.length - suffix)] };
}
var touched = (turn, [from, to]) => (turn?.parts ?? []).filter((part) => part.start < to && part.end > from).map((part) => part.label);
function buildTimeline(before, beforeOutline, after, afterOutline, comparison, tolerated = false) {
  const rows = [];
  const row = (status, oldIndex, newIndex, root, sources, headerChanged = false) => {
    const turn = newIndex !== undefined ? afterOutline[newIndex] : beforeOutline?.[oldIndex], total = Math.max(1, turn.characters);
    const depth = before ? oldIndex !== undefined ? before.messages[oldIndex]?.depth : undefined : after.messages[newIndex]?.depth;
    const nextDepth = before && oldIndex === undefined ? after.messages[newIndex]?.depth : undefined;
    const names = [...new Set(sources)], culprit = status === "changed" ? turn.parts.find((part) => part.label === names[0]) : undefined;
    const kind = culprit?.kind ?? turn.kind, label = culprit ? `${culprit.label}${names.length > 1 ? ` +${names.length - 1}` : ""}` : turn.label;
    rows.push({
      ...oldIndex !== undefined ? { oldIndex } : {},
      ...newIndex !== undefined ? { newIndex } : {},
      status,
      ...root ? { root } : {},
      role: turn.role,
      kind,
      label,
      preview: turn.preview,
      characters: turn.characters,
      injected: turn.injected,
      ...turn.chatIndex !== undefined ? { chatIndex: turn.chatIndex } : {},
      ...depth !== undefined ? { depth } : {},
      ...nextDepth !== undefined ? { nextDepth } : {},
      headerChanged,
      parts: turn.parts.map((part) => ({ kind: part.kind, label: part.label, share: (part.end - part.start) / total })),
      sources: [...new Set(sources)]
    });
  };
  if (!before)
    afterOutline.forEach((turn, index) => row("base", undefined, index, false, turn.parts.map((part) => part.label)));
  else {
    const { pairs } = alignMessages(before.messages, after.messages);
    let broken = comparison.routeChanged, consumed = 0;
    for (const [oldIndex, newIndex] of pairs) {
      if (oldIndex !== undefined)
        consumed++;
      const old = oldIndex === undefined ? undefined : before.messages[oldIndex], next = newIndex === undefined ? undefined : after.messages[newIndex];
      if (old && next && old.header === next.header && old.body === next.body) {
        row(broken ? "rewritten" : "kept", oldIndex, newIndex, false, []);
        continue;
      }
      if (old && next) {
        const range = changedRange(old.body, next.body), sources = [...touched(beforeOutline?.[oldIndex], range.before), ...touched(afterOutline[newIndex], range.after)];
        if (!broken && consumed === before.messages.length && old.header === next.header && next.body.startsWith(old.body)) {
          row("new", oldIndex, newIndex, false, sources);
          continue;
        }
        row("changed", oldIndex, newIndex, !broken, sources, old.header !== next.header);
        broken = true;
        continue;
      }
      if (next) {
        const sources = afterOutline[newIndex].parts.map((part) => part.label);
        if (consumed === before.messages.length) {
          row("new", undefined, newIndex, false, sources);
          continue;
        }
        row("added", undefined, newIndex, !broken, sources);
        broken = true;
        continue;
      }
      row("removed", oldIndex, undefined, !broken, (beforeOutline?.[oldIndex].parts ?? []).map((part) => part.label));
      broken = true;
    }
  }
  const sum = (...statuses) => rows.filter((item) => statuses.includes(item.status) && item.newIndex !== undefined).reduce((n, item) => n + item.characters, 0);
  return { rows, kept: sum("kept", "base"), rewritten: sum("rewritten", "changed", "added"), added: sum("new"), problems: rows.filter((item) => ["changed", "added", "removed"].includes(item.status)).length, tolerated, routeChanged: comparison.routeChanged };
}

// src/settings.ts
var FILE = "settings.json";
var SETTINGS_VERSION = 1;
function saveSettings(storage, user, settings) {
  return storage.setJson(FILE, { ...settings, settingsVersion: SETTINGS_VERSION }, { userId: user });
}
async function loadSettings(storage, user) {
  const saved = await storage.getJson(FILE, { fallback: null, userId: user });
  if (!saved)
    return validateSettings(DEFAULT_SETTINGS);
  if (saved.settingsVersion)
    return validateSettings(saved);
  const migrated = validateSettings(saved.acceptableDepth === 5 ? { ...saved, acceptableDepth: null } : saved);
  try {
    await saveSettings(storage, user, migrated);
  } catch (error) {
    console.warn("[LumiCache] Could not save migrated settings:", error);
  }
  return migrated;
}
function validateSettings(value) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error(t("settings.invalidCacheSettings"));
  const v = value;
  const result = { ...DEFAULT_SETTINGS, ...v };
  if (!["pause", "warn", "off"].includes(result.mode))
    throw new Error(t("settings.choosePauseWarnOrOffForLumiCache"));
  for (const [key, max] of [["acceptableDepth", 1e5], ["acceptableTokens", 2000000], ["refreshEvery", 1e5], ["autoRefreshMinutes", 1440], ["autoRefreshLimit", 1000]]) {
    const n = result[key];
    const required = key !== "acceptableDepth" && key !== "acceptableTokens";
    if (!required && n === null)
      continue;
    if (typeof n !== "number" || !Number.isInteger(n) || n < (required ? 1 : 0) || n > max)
      throw new Error(t("settings.invalidEnterAWholeNumber", { p0: fieldLabel(key), p1: required ? t("settings.greaterThanZero") : t("settings.orLeaveTheLimitBlank") }));
  }
  for (const key of ["forceConsistency", "refreshEnabled", "autoRefreshEnabled", "cacheTtl"])
    if (typeof result[key] !== "boolean")
      throw new Error(t("settings.invalid", { p0: fieldLabel(key) }));
  if (!["end", "boundary"].includes(result.overflowPlacement))
    throw new Error(t("settings.chooseAValidInjectionDestination"));
  if (!Array.isArray(result.hiddenCategories) || result.hiddenCategories.some((k) => !["risk", "issue", "depth", "variabled"].includes(k)))
    throw new Error(t("settings.invalidCategoryFilters"));
  return {
    mode: result.mode,
    acceptableDepth: result.acceptableDepth,
    acceptableTokens: result.acceptableTokens,
    forceConsistency: result.forceConsistency,
    overflowPlacement: result.overflowPlacement,
    refreshEnabled: result.refreshEnabled,
    refreshEvery: result.refreshEvery,
    autoRefreshEnabled: result.autoRefreshEnabled,
    autoRefreshMinutes: result.autoRefreshMinutes,
    autoRefreshLimit: result.autoRefreshLimit,
    cacheTtl: result.cacheTtl,
    hiddenCategories: [...new Set(result.hiddenCategories)]
  };
}

// src/consistency.ts
var historyMessage = (m) => m.__isChatHistory === true;
var identity = (m) => m.sourceMessageId;
var wire = (m) => stableJson({ ...m, sourceMessageMetadata: undefined, sourceMessageId: undefined, sourceIndexInChat: undefined, __isChatHistory: undefined });
function retain(messages) {
  let size = 0;
  const result = messages.map((m) => {
    const copy = { ...m };
    delete copy.sourceMessageMetadata;
    size += stableJson(copy).length;
    if (size > MAX_PROMPT_CHARACTERS)
      throw new Error(t("consistency.thePromptExceedsLumiCacheSRetentionLimitResetThe"));
    return structuredClone(copy);
  });
  return { messages: result, size };
}
async function tailStart(messages, policy, context, count) {
  const indices = messages.flatMap((m, i) => historyMessage(m) ? [i] : []);
  if (!indices.length)
    return { index: messages.length, approximate: false };
  const depth = policy.acceptableDepth ?? DEFAULT_ACCEPTABLE_DEPTH;
  let index = depth === 0 ? messages.length : indices[Math.max(0, indices.length - depth)];
  let approximate = false;
  if (policy.acceptableTokens !== null) {
    if (!count)
      throw new Error(t("consistency.theHostTokenCounterIsUnavailableLeaveTheToken"));
    const candidates = [...indices.filter((i) => i >= index), messages.length];
    let lo = 0, hi = candidates.length - 1;
    while (lo < hi) {
      context.signal.throwIfAborted();
      const mid = Math.floor((lo + hi) / 2);
      const result = await count(messages.slice(candidates[mid]).filter(historyMessage), context);
      approximate ||= result.approximate;
      if (!Number.isFinite(result.total_tokens) || result.total_tokens < 0)
        throw new Error(t("consistency.theHostReturnedAnInvalidTokenCount"));
      if (result.total_tokens <= policy.acceptableTokens)
        hi = mid;
      else
        lo = mid + 1;
    }
    index = candidates[lo];
  }
  if (index < messages.length)
    while (index > indices[0] && !historyMessage(messages[index - 1]))
      index--;
  return { index, approximate };
}
function keyed(messages) {
  const occurrences = new Map;
  return messages.filter(historyMessage).map((message) => {
    const id = identity(message);
    if (!id)
      throw new Error(t("consistency.forceCacheConsistencyNeedsSourceMessageIDsDisableIt"));
    const n = occurrences.get(id) ?? 0;
    occurrences.set(id, n + 1);
    return { key: `${id}:${n}`, message };
  });
}
function followChat(before, now, released) {
  const newest = now.at(-1);
  if (!newest)
    return before;
  const index = newest.message.sourceIndexInChat, live = new Map(now.map((x) => [x.key, x.message]));
  const history = keyed(before);
  const broken = history.find((x) => {
    const message = live.get(x.key);
    if (!message)
      return index !== undefined && x.message.sourceIndexInChat !== undefined && x.message.sourceIndexInChat >= index;
    return (x.key === newest.key || released.has(identity(x.message))) && wire(message) !== wire(x.message);
  });
  if (!broken)
    return before;
  const first = before.indexOf(history[0].message);
  let cut = before.indexOf(broken.message);
  while (cut > first && !historyMessage(before[cut - 1]))
    cut--;
  return before.slice(0, cut);
}
async function preserve(saved, current, policy, context, count, released = new Set) {
  const now = keyed(current), before = saved && followChat(saved, now, released), old = before ? keyed(before) : [];
  const oldKeys = new Set(old.map((x) => x.key));
  const maxOldIndex = old.reduce((max, x) => Math.max(max, x.message.sourceIndexInChat ?? -1), -1);
  const added = now.filter((x) => !oldKeys.has(x.key) && (!old.length || x.message.sourceIndexInChat !== undefined && x.message.sourceIndexInChat > maxOldIndex));
  if (old.length && now.some((x) => !oldKeys.has(x.key) && x.message.sourceIndexInChat === undefined))
    throw new Error(t("consistency.forceCacheConsistencyCannotOrderNewHistoryWithoutSource"));
  const ledger = before ? [...old, ...added] : now;
  const first = current.findIndex(historyMessage);
  const oldBoundary = before ? await tailStart(before, policy, context, count) : { index: 0, approximate: false };
  const prefix = before ? before.slice(0, oldBoundary.index) : first < 0 ? [...current] : current.slice(0, first);
  const frozen = new Set(keyed(prefix).map((x) => x.key));
  const tail = ledger.filter((x) => !frozen.has(x.key));
  const base = [...prefix, ...tail.map((x) => x.message)];
  const boundary = await tailStart(base, policy, context, count);
  const minimum = Math.max(prefix.length, boundary.index);
  const baseIndices = new Map(base.map((m, i) => [m, i]));
  const positions = new Map(ledger.map((x) => [x.key, baseIndices.get(x.message) ?? -1]));
  const nowKeys = new Map(now.map((x) => [x.message, x.key]));
  const injections = [];
  let relocated = 0;
  if (!(before && !added.length && oldBoundary.index === before.length)) {
    let nextKey;
    for (let i = current.length - 1;i > first && first >= 0; i--) {
      const m = current[i];
      if (historyMessage(m)) {
        nextKey = nowKeys.get(m);
        continue;
      }
      let index = nextKey ? positions.get(nextKey) ?? base.length : base.length;
      if (index < minimum) {
        index = policy.overflowPlacement === "end" ? base.length : minimum;
        relocated++;
      }
      injections.push({ message: m, index, order: i });
    }
  }
  injections.sort((a, b) => b.index - a.index || b.order - a.order);
  for (const injection of injections)
    base.splice(injection.index, 0, injection.message);
  const currentByKey = new Map(now.map((x) => [x.key, x.message]));
  const restored = before ? old.filter((x) => {
    const m = currentByKey.get(x.key);
    return !m || wire(m) !== wire(x.message);
  }).length + Number(wireList(before.slice(0, before.findIndex(historyMessage) < 0 ? before.length : before.findIndex(historyMessage))) !== wireList(current.slice(0, first < 0 ? current.length : first))) : 0;
  return { messages: base, restored, relocated, approximate: oldBoundary.approximate || boundary.approximate };
}
var wireList = (messages) => messages.map(wire).join(`
`);

// src/guard.ts
var MISS_TOKENS = 1024;
var MISS_SHARE = 0.05;
var MAX_RELEASED_CHATS = 256;
var MAX_RELEASED_MESSAGES = 256;

class Guard {
  onChange;
  countTokens;
  store;
  toast;
  chats = new Map;
  pending = new Map;
  candidates = new Map;
  released = new Map;
  releaseCount = 0;
  constructor(onChange, countTokens, store, toast) {
    this.onChange = onChange;
    this.countTokens = countTokens;
    this.store = store;
    this.toast = toast;
  }
  async toastBreak(messages, check, context, tone, title, message) {
    if (!this.toast)
      return;
    const first = Math.max(0, Math.min(check.comparison.firstMessage ?? 0, messages.length - 1));
    let tokens = Math.ceil(check.after.messages.slice(first).reduce((total, message) => total + message.body.length, 0) / 4), approximate = true;
    if (this.countTokens) {
      try {
        const counted = await this.countTokens(messages.slice(first), context);
        if (Number.isFinite(counted.total_tokens)) {
          tokens = counted.total_tokens;
          approximate = counted.approximate;
        }
      } catch {}
    }
    const who = context.label ? `${context.label}: ` : "";
    try {
      this.toast(context.userId, tone, `${who}${title(messages.length - first)}`, message(`${approximate ? "~" : ""}${tokens.toLocaleString("en-US")}`));
    } catch (error) {
      console.warn("[LumiCache] Could not show the cache toast:", error);
    }
  }
  notify(user, chatId, session) {
    try {
      this.onChange(user, chatId, session);
    } catch {}
  }
  disconnect(user, session) {
    for (const pending of this.pending.values()) {
      if (pending.userId !== user || pending.session !== session)
        continue;
      pending.session = undefined;
      this.notify(user, pending.check.chatId);
    }
  }
  chatStates(user, chat) {
    return [...this.chats].filter(([key]) => {
      const [owner, id] = JSON.parse(key);
      return owner === user && id === chat;
    });
  }
  shown(user, chat) {
    const states = this.chatStates(user, chat).map(([, state]) => state);
    return states.find((state) => state.check && this.pending.has(state.check.id)) ?? states.at(-1);
  }
  resume(user, chat, session) {
    const check = this.shown(user, chat)?.check;
    const pending = check && this.pending.get(check.id);
    if (pending && pending.userId === user && !pending.session && Date.now() < pending.check.deadline)
      pending.session = session;
  }
  reserve(current, next) {
    const retained = () => {
      const snapshots = new Set;
      for (const state of this.chats.values()) {
        const check = state === current ? next : state.check;
        for (const value of [state.baseline, check?.before, check?.after])
          if (value)
            snapshots.add(value);
      }
      let size = 0;
      for (const value of snapshots)
        for (const message of value.messages)
          size += message.header.length + message.body.length;
      for (const state of this.chats.values())
        size += (state.retained?.size ?? 0) + (state.candidate?.size ?? 0);
      return size;
    };
    while (retained() > 256000000) {
      const oldest = [...this.chats].find(([, state]) => state !== current && !state.busy);
      if (!oldest)
        throw new Error(t("guard.lumiCacheSActivePromptMemoryIsFullFinishOr"));
      this.chats.delete(oldest[0]);
    }
  }
  key(user, chat, scope) {
    return JSON.stringify(scope ? [user, chat, scope] : [user, chat]);
  }
  state(user, chat, scope) {
    const key = this.key(user, chat, scope);
    let state = this.chats.get(key);
    if (!state) {
      if (this.chats.size >= 48) {
        const oldest = [...this.chats].find(([, value]) => !value.busy);
        if (!oldest)
          throw new Error(t("guard.lumiCacheIsInspectingTooManyChatsFinishAPending"));
        this.chats.delete(oldest[0]);
      }
      state = { baseline: null, check: null, busy: false, replies: 0 };
    }
    this.chats.delete(key);
    this.chats.set(key, state);
    return state;
  }
  chatIds(user) {
    return [...this.chats.keys()].map((key) => JSON.parse(key)).filter(([owner]) => owner === user).map(([, chat]) => chat).filter((chat, index, all) => all.indexOf(chat) === index);
  }
  view(user, chat, session) {
    const state = chat ? this.shown(user, chat) : undefined;
    const pending = state?.check ? this.pending.get(state.check.id) : undefined;
    return { check: state?.check ?? null, hasBaseline: !!state?.baseline, canDecide: !!pending && !!session && pending.session === session };
  }
  unwatched(user, chat) {
    const state = this.chats.get(this.key(user, chat));
    if (state && !state.busy) {
      state.baseline = null;
      state.retained = undefined;
      state.restored = false;
      state.replies = 0;
    }
  }
  release(user, chat, messageId) {
    const key = this.key(user, chat), ids = this.released.get(key) ?? new Map;
    ids.delete(messageId);
    ids.set(messageId, ++this.releaseCount);
    if (ids.size > MAX_RELEASED_MESSAGES)
      ids.delete(ids.keys().next().value);
    this.released.delete(key);
    this.released.set(key, ids);
    if (this.released.size > MAX_RELEASED_CHATS)
      this.released.delete(this.released.keys().next().value);
  }
  releasedFor(user, chat, state) {
    const through = state.releasedThrough ?? 0;
    return new Set([...this.released.get(this.key(user, chat)) ?? []].filter(([, count]) => count > through).map(([id]) => id));
  }
  forget(user, chat) {
    this.released.delete(this.key(user, chat));
    this.store?.clear(user, chat);
  }
  clear(user, chat) {
    const states = this.chatStates(user, chat);
    if (states.some(([, state]) => state.busy))
      throw new Error(t("guard.finishOrStopThisGenerationBeforeClearingItsBaseline"));
    for (const [key] of states)
      this.chats.delete(key);
    this.store?.clear(user, chat);
    this.notify(user, chat);
  }
  decide(user, session, id, allow) {
    const pending = this.pending.get(id);
    if (!pending || !session || pending.userId !== user || pending.session !== session)
      throw new Error(t("guard.thisReviewExpiredOrBelongsToAnotherBrowserSession"));
    pending.settle(allow);
  }
  async inspect(messages, context, settings, epoch = null) {
    if (context.isDryRun || settings.mode === "off")
      return messages;
    context.signal.throwIfAborted();
    const state = this.state(context.userId, context.chatId, context.scope);
    if (state.busy)
      throw new Error(t("guard.lumiCacheIsAlreadyInspectingAGenerationInThisChat"));
    state.busy = true;
    let check;
    try {
      const config = validateSettings(settings);
      if (this.store && !state.restored) {
        state.restored = true;
        try {
          const saved = await this.store.load(context.userId, context.chatId, context.scope);
          if (saved && !state.baseline) {
            state.baseline = { ...snapshot(saved.messages, context), at: saved.at, route: saved.route, model: saved.model };
            state.retained = retain(saved.messages);
            state.replies = saved.replies;
            state.epoch = saved.epoch;
          }
        } catch (error) {
          console.warn("[LumiCache] Could not read the saved baseline:", error);
        }
        context.signal.throwIfAborted();
      }
      const releasedThrough = this.releaseCount;
      const incoming = snapshot(messages, context);
      const epochChanged = epoch !== (state.epoch ?? null);
      const planned = !!state.baseline && epoch !== null && epochChanged;
      const refresh = !!state.baseline && (epochChanged || epoch === null && config.forceConsistency && config.refreshEnabled && state.replies >= config.refreshEvery);
      const routeChanged = !!state.baseline && state.baseline.route !== incoming.route;
      let policy;
      if (refresh && !routeChanged)
        policy = { action: "refresh", restored: 0, relocated: 0, replies: state.replies, approximate: false };
      else if (config.forceConsistency && !routeChanged) {
        const result = await preserve(state.retained?.messages ?? null, messages, config, context, this.countTokens, this.releasedFor(context.userId, context.chatId, state));
        messages = result.messages;
        policy = { action: state.retained ? "preserved" : "seed", restored: result.restored, relocated: result.relocated, replies: state.replies, approximate: result.approximate };
      }
      const checkId = await uuid();
      context.signal.throwIfAborted();
      const after = snapshot(messages, context);
      check = {
        id: checkId,
        chatId: context.chatId,
        generationId: context.generationId,
        deadline: Math.min(Date.now() + 290000, context.interceptorDeadlineAt - 1000),
        status: "allowed",
        comparison: compare(state.baseline, after),
        before: state.baseline,
        after,
        policy
      };
      if (context.label)
        check.comparison.summary = `${context.label}: ${check.comparison.summary}`;
      let tolerated = false;
      if (check.comparison.kind === "break" && !routeChanged && state.retained?.messages.some(historyMessage)) {
        const boundary = await tailStart(state.retained.messages, config, context, this.countTokens);
        tolerated = check.comparison.firstMessage !== null && check.comparison.firstMessage >= boundary.index;
        if (tolerated && !policy)
          check.policy = { action: "tolerated", restored: 0, relocated: 0, replies: state.replies, approximate: boundary.approximate };
      }
      if (state.baseline) {
        try {
          check.timeline = buildTimeline(state.baseline, promptOutline(state.baseline, state.retained?.messages ?? [], []), after, promptOutline(after, messages, []), check.comparison, tolerated);
        } catch (error) {
          console.warn("[LumiCache] Could not build the live timeline:", error);
        }
      }
      const retained = retain(messages);
      state.candidate = retained;
      if (check.policy)
        check.policy.accepted = tolerated || refresh && !routeChanged || check.comparison.kind !== "break";
      this.reserve(state, check);
      state.check = check;
      const alarming = check.comparison.kind === "break" && !tolerated && !(refresh && !routeChanged);
      if (alarming && settings.mode === "pause") {
        check.status = "waiting";
        const review = check;
        await new Promise((resolve, reject) => {
          const settle = (allow, reason) => {
            clearTimeout(timer);
            context.signal.removeEventListener("abort", abort);
            this.pending.delete(review.id);
            if (allow && !context.signal.aborted && Date.now() < review.deadline)
              resolve();
            else
              reject(new Error(reason ?? t("guard.lumiCacheCancelledThisRequestBeforeSending")));
          };
          const abort = () => settle(false, t("guard.generationStoppedWhileReviewingThePrompt"));
          const timer = setTimeout(() => settle(false, t("guard.lumiCacheReviewExpiredRetrySendingToReviewItAgain")), Math.max(0, review.deadline - Date.now()));
          this.pending.set(review.id, { userId: context.userId, session: context.frontendSessionId, check: review, settle });
          context.signal.addEventListener("abort", abort, { once: true });
          if (context.signal.aborted)
            abort();
          else
            this.notify(context.userId, context.chatId, context.frontendSessionId);
        });
      }
      context.signal.throwIfAborted();
      check.status = "allowed";
      if (alarming && settings.mode === "warn")
        this.toastBreak(messages, check, context, "warning", (depth) => t("guard.cacheHasBeenBrokenAtDepth", { p0: depth }), (tokens) => t("guard.tokensWillBeRecached", { p0: tokens }));
      else if (planned && check.comparison.kind === "break" && !routeChanged)
        this.toastBreak(messages, check, context, "success", () => t("guard.plannedCacheRefresh"), (tokens) => t("guard.gracefullyReCachingTokens", { p0: tokens }));
      this.candidates.set(this.key(context.userId, context.generationId), { key: this.key(context.userId, context.chatId, context.scope), userId: context.userId, check, retained, refresh, epoch, connection: context.mainDispatch.descriptor?.connectionId, alarming, releasedThrough });
      this.notify(context.userId, context.chatId, context.frontendSessionId);
      return messages;
    } catch (error) {
      if (check) {
        this.pending.get(check.id)?.settle(false);
        check.status = "cancelled";
      }
      state.busy = false;
      state.candidate = undefined;
      this.notify(context.userId, context.chatId, context.frontendSessionId);
      throw error;
    }
  }
  prompt(user, chat) {
    const state = this.chats.get(this.key(user, chat));
    return state?.baseline && state.retained && state.connection ? { messages: state.retained.messages, connectionId: state.connection, model: state.baseline.model } : null;
  }
  reportCache(user, state, check, alarming, usage) {
    const expected = state.cached, read = usage?.read;
    state.cached = read === undefined ? undefined : read + (usage?.write ?? 0);
    if (!this.toast || !expected || read === undefined)
      return;
    const lost = expected - read, { kind, routeChanged, firstMessage } = check.comparison;
    if (lost < MISS_TOKENS || lost < expected * MISS_SHARE || kind === "break" && !alarming)
      return;
    const format = (tokens) => tokens.toLocaleString("en-US");
    const cause = routeChanged ? t("guard.theModelOrConnectionChanged") : kind === "break" ? t("guard.thePromptChangedAtDepth", { p0: check.after.messages.length - Math.min(firstMessage ?? 0, check.after.messages.length - 1) }) : t("guard.thePromptDidnTChangeSoTheCacheLikely");
    try {
      this.toast(user, "warning", t("guard.cacheMissTokens", { p0: format(lost) }), t("guard.theProviderReadOfCachedTokens", { p0: format(read), p1: format(expected), p2: cause }));
    } catch (error) {
      console.warn("[LumiCache] Could not show the cache toast:", error);
    }
  }
  finish(user, generation, success, replyId, usage) {
    const key = this.key(user, generation), candidate = this.candidates.get(key);
    if (!candidate)
      return false;
    this.candidates.delete(key);
    const state = this.chats.get(candidate.key);
    if (!state || state.check !== candidate.check)
      return false;
    state.busy = false;
    candidate.check.status = success ? "completed" : "failed";
    state.candidate = undefined;
    if (success) {
      this.reportCache(user, state, candidate.check, candidate.alarming, usage);
      state.baseline = candidate.check.after;
      state.retained = candidate.retained;
      state.replies = candidate.refresh ? 1 : state.replies + 1;
      state.epoch = candidate.epoch;
      state.connection = candidate.connection;
      state.releasedThrough = candidate.releasedThrough;
      const [, chat, scope] = JSON.parse(candidate.key), after = candidate.check.after;
      this.store?.save(user, chat, scope, { at: after.at, route: after.route, model: after.model, messages: candidate.retained.messages, replies: state.replies, epoch: state.epoch }, replyId);
    }
    this.notify(user, candidate.check.chatId);
    return success;
  }
}

// src/host-context.ts
async function connectionDispatch(api, connectionId, userId, model) {
  const connection = connectionId ? await api.connections.get(connectionId, userId) : (await api.connections.list(userId)).find((connection) => connection.is_default);
  if (!connection)
    throw new Error(t("host-context.lumiCacheCouldNotInspectTheSelectedConnection"));
  let origin = "Provider default endpoint";
  if (connection.api_url) {
    try {
      origin = new URL(connection.api_url).origin;
    } catch {
      throw new Error(t("host-context.lumiCacheCouldNotReadTheSelectedConnectionEndpoint"));
    }
  }
  const revision = `${connection.id}:${connection.updated_at}`;
  return { descriptor: { connectionId: connection.id, provider: connection.provider, model, endpointOrigin: origin, connectionDispatchRevision: revision }, connectionDispatchRevision: revision, dispatchKind: "concrete" };
}

class HostContexts {
  active = new Map;
  key(user, chat) {
    return JSON.stringify([user, chat]);
  }
  start(user, event) {
    this.active.set(this.key(user, event.chatId), event);
  }
  isActive(user, chat) {
    return this.active.has(this.key(user, chat));
  }
  finish(user, event) {
    const key = this.key(user, event.chatId);
    if (this.active.get(key)?.generationId === event.generationId)
      this.active.delete(key);
  }
  async resolve(raw, api) {
    const started = this.active.get(this.key(raw.userId, raw.chatId));
    if (!started || raw.generationId && raw.generationId !== started.generationId)
      throw new Error(t("host-context.lumiCacheCouldNotMatchThisPromptToItsLive"));
    const dispatch = raw.mainDispatch ?? await connectionDispatch(api, raw.connectionId, raw.userId, started.model);
    raw.signal.throwIfAborted();
    if (this.active.get(this.key(raw.userId, raw.chatId)) !== started)
      throw new Error(t("host-context.theGenerationEndedWhileLumiCacheWasPreparingItsCheck"));
    return {
      userId: raw.userId,
      chatId: raw.chatId,
      generationId: started.generationId,
      frontendSessionId: raw.frontendSessionId ?? started.frontendSessionId,
      isDryRun: raw.isDryRun === true || raw.dryRun === true,
      signal: raw.signal,
      interceptorDeadlineAt: raw.interceptorDeadlineAt ?? Date.now() + 295000,
      mainDispatch: dispatch
    };
  }
}

// src/health/service.ts
import { createHash as createHash5 } from "crypto";

// src/cache-ttl.ts
var TTL_PROVIDERS = t("cache-ttl.kimiK3AndK31ProOnMoonshot1");
function host(url) {
  try {
    return url ? new URL(url).hostname.toLowerCase() : "";
  } catch {
    return "";
  }
}
var on = (name, domains) => domains.some((domain) => name === domain || name.endsWith(`.${domain}`));
var MOONSHOT_TTL = /^kimi-k3(\.1-pro)?([.-]|$)/i;
var OPENAI_TTL = /^(gpt-5\.5(-pro)?|gpt-5\.4|gpt-5\.2|gpt-5\.1(-codex(-max|-mini)?|-chat-latest)?|gpt-5(-codex)?|gpt-4\.1)(-\d{4}-\d{2}-\d{2})?$/i;
var FIXED2 = {
  deepseek: { name: "DeepSeek", domains: ["deepseek.com"], long: true },
  google: { name: "Google Gemini", domains: ["generativelanguage.googleapis.com"] },
  xai: { name: "xAI", domains: ["x.ai"] },
  zai: { name: "Z.ai", domains: ["z.ai", "bigmodel.cn"] },
  mistral: { name: "Mistral", domains: ["mistral.ai"] },
  groq: { name: "Groq", domains: ["groq.com"] },
  fireworks: { name: "Fireworks", domains: ["fireworks.ai"] }
};
function lifetime(provider, model) {
  if (provider === "google")
    return /argon/i.test(model) ? t("cache-ttl.about1520MinutesForGemini4Argon") : t("cache-ttl.about35MinutesOnAverageButItVaries");
  if (provider === "zai")
    return t("cache-ttl.530MinutesInOneIndependentTest");
  if (provider === "openai")
    return /^gpt-(5\.([6-9]|\d{2,})|[6-9])/i.test(model) ? t("cache-ttl.30Minutes") : t("cache-ttl.usually510MinutesSometimesUpToAnHour");
  return;
}
function ttlRoute(route) {
  const where = host(route.endpointOrigin), model = route.model.split("/").pop() ?? "";
  const is = (provider, domains) => route.provider === provider || route.provider === "custom" && on(where, domains);
  if (is("moonshot", ["moonshot.ai", "moonshot.cn", "kimi.ai", "kimi.com"]))
    return MOONSHOT_TTL.test(model) ? { kind: "lumicache", name: "Moonshot", parameters: { prompt_cache_options: { mode: "implicit", ttl: "1h" } } } : { kind: "fixed", name: "Moonshot" };
  if (is("openai", ["api.openai.com"]))
    return OPENAI_TTL.test(model) ? { kind: "lumicache", name: "OpenAI", parameters: { prompt_cache_retention: "24h" } } : { kind: "fixed", name: "OpenAI", lifetime: lifetime("openai", model) };
  if (route.provider === "anthropic")
    return { kind: "connection", name: "Anthropic" };
  if (route.provider === "google_vertex")
    return /^gemini/i.test(model) ? { kind: "fixed", name: "Google Vertex", lifetime: lifetime("google", model) } : { kind: "unknown" };
  if (route.provider === "nanogpt")
    return /claude/i.test(model) ? { kind: "connection", name: "NanoGPT" } : { kind: "fixed", name: "NanoGPT" };
  for (const [provider, known] of Object.entries(FIXED2))
    if (is(provider, known.domains))
      return { kind: "fixed", name: known.name, long: known.long, lifetime: lifetime(provider, model) };
  return { kind: "unknown" };
}
function ttlParameters(route, settings) {
  const ttl = ttlRoute(route);
  return settings.cacheTtl !== false && ttl.kind === "lumicache" ? ttl.parameters : undefined;
}
var record2 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var KEEP_WARM = t("cache-ttl.keepCacheWarmInLumiCacheSettings");
function ttlFinding(connection, model, settings) {
  const ttl = ttlRoute({ provider: connection.provider, model, endpointOrigin: connection.api_url });
  const finding = (level, title, detail, suggestion) => ({ category: "Connection", id: "cache-ttl", level, pinned: true, title, source: t("cache-ttl.connection"), item: connection.name, detail, suggestion });
  if (ttl.kind === "connection") {
    if (settings.autoRefreshEnabled && settings.autoRefreshMinutes < 5)
      return null;
    const what = t("cache-ttl.thisConnectionHasOnlyA5MinuteCacheTimeout");
    const warm = t("cache-ttl.orTurnOnWithAnIntervalUnder5Minutes", { p0: KEEP_WARM });
    if (connection.provider === "anthropic") {
      const caching = connection.metadata?.prompt_caching, options = record2(caching);
      if (caching !== true && !options || options?.ttl === "1h")
        return null;
      return finding("issue", t("cache-ttl.cacheLasts5Minutes"), what, t("cache-ttl.openThisConnectionSSettingsAndSetPromptCache", { p0: warm }));
    }
    const options = record2(connection.metadata?.nanogpt_caching);
    if (options?.enabled === true && options.ttl === "1h")
      return null;
    return finding("issue", t("cache-ttl.cacheLasts5Minutes2"), what, t("cache-ttl.openThisConnectionSSettingsAndSetTheCache", { p0: options?.enabled === true ? "" : t("cache-ttl.turnOnCaching"), p1: warm }));
  }
  if (ttl.kind === "fixed" && ttl.long)
    return null;
  if (ttl.kind === "fixed") {
    const every = settings.autoRefreshMinutes;
    return finding("risk", t("cache-ttl.cacheMayExpireBetweenReplies"), t("cache-ttl.controlsTheHowLongYourCacheIsValidFor", { p0: ttl.name, p1: ttl.lifetime ? t("cache-ttl.reportedLifetime", { p0: ttl.lifetime }) : "" }), settings.autoRefreshEnabled ? t("cache-ttl.keepCacheWarmIsOnAndWarmingEveryMinutes", { p0: every, p1: every }) : t("cache-ttl.ifYouWantToPreventCacheTimeoutsForTurn", { p0: ttl.name, p1: KEEP_WARM }));
  }
  if (settings.autoRefreshEnabled)
    return null;
  if (ttl.kind === "lumicache") {
    if (settings.cacheTtl)
      return null;
    return finding("risk", t("cache-ttl.lumiCacheIsnTSettingYourCacheLifetime"), t("cache-ttl.canKeepYourCacheLongerIfLumiCacheAsksBut", { p0: ttl.name }), t("cache-ttl.turnThisOnInTheLumiCacheSettings"));
  }
  return finding("risk", t("cache-ttl.checkYourCacheLifetime"), t("cache-ttl.lumiCacheDoesnTKnowHowThisProviderCachesCache"), t("cache-ttl.ifNeededSetTheCacheLifetimeHighEnoughIn", { p0: KEEP_WARM }));
}

// src/health/depth.ts
async function classifyDepth(report, settings, messages, api, userId) {
  const policy = validateSettings(settings);
  const history = messages.filter((m) => m.__isChatHistory || m.__chatHistorySource === true);
  const counts = new Map;
  for (const finding of report.findings) {
    if (finding.level !== "depth")
      continue;
    const depth = finding.depth ?? 0;
    finding.problematic = depth > (policy.acceptableDepth ?? DEFAULT_ACCEPTABLE_DEPTH);
    if (policy.acceptableTokens !== null) {
      if (!counts.has(depth) && (history.length || depth === 0) && api) {
        const value = depth === 0 ? { total_tokens: 0, approximate: false } : await api.tokens.countMessages(history.slice(-depth), { model: report.model, userId });
        counts.set(depth, value);
      }
      const result = counts.get(depth);
      if (result) {
        finding.depthTokens = result.total_tokens;
        finding.tokenEstimate = result.approximate;
      }
      finding.problematic ||= !result || result.total_tokens > policy.acceptableTokens;
      finding.detail = result ? t("health.depth.historyMessagesTokensBehindThisPosition", { p0: depth, p1: result.approximate ? t("health.depth.approximately") : "", p2: result.total_tokens.toLocaleString() }) : t("health.depth.theHostDidNotExposeEnoughHistoryPlacementData");
    }
    finding.suggestion = finding.problematic ? t("health.depth.outsideYourAllowedTailForceConsistencyCanMoveIt") : t("health.depth.withinYourConfiguredToleranceThisIsNotAGuarantee");
  }
  return report;
}

// src/health/sources.ts
async function allPages(read) {
  const rows = [];
  for (;; ) {
    const page = await read(rows.length);
    if (!page || !Array.isArray(page.data) || !Number.isFinite(page.total))
      throw new Error(t("health.sources.theHostReturnedAnInvalidAuditPage"));
    rows.push(...page.data);
    if (rows.length >= page.total)
      return rows;
    if (!page.data.length)
      throw new Error(t("health.sources.theSourceListChangedDuringTheAuditRunThe"));
    if (rows.length > 50000)
      throw new Error(t("health.sources.thisAuditExceeds50000SourceEntriesNarrowThe"));
  }
}
async function collectSources(api, user, input) {
  const chat = await api.chats.get(input.chatId, user);
  if (!chat)
    throw new Error(t("health.sources.thisChatIsNoLongerAvailable"));
  const [active, persona, globalBooks, connection] = await Promise.all([
    api.presets.getActive(chat.id, user),
    api.personas.getActive(user),
    api.world_books.getGlobal(user),
    input.connectionId ? api.connections.get(input.connectionId, user) : api.connections.list(user).then((rows) => rows.find((c) => c.is_default) ?? null)
  ]);
  if (!connection)
    throw new Error(t("health.sources.selectAConnectionBeforeCheckingCacheHealth"));
  const [character, preset] = await Promise.all([
    chat.character_id ? api.characters.get(chat.character_id, user) : null,
    active.preset_id ? api.presets.get(active.preset_id, user) : null
  ]);
  if (active.preset_id && !preset)
    throw new Error(t("health.sources.theActivePresetIsNoLongerAvailable"));
  const notes = [];
  const books = new Map;
  const add = (ids, scope) => {
    if (Array.isArray(ids)) {
      for (const id of ids)
        if (typeof id === "string" && id && !books.has(id))
          books.set(id, scope);
    }
  };
  add(character?.world_book_ids, t("health.sources.character"));
  if (chat.metadata.group) {
    notes.push({
      id: "group-scope",
      level: "unknown",
      title: t("health.sources.groupChatSourcesCanChangeWithTheSpeaker"),
      source: t("health.sources.chat"),
      detail: t("health.sources.theAuditIncludesPotentialGroupMemberLorebooksTheNext"),
      suggestion: t("health.sources.checkTheCacheDiffWhenTheFocusedCharacterChanges")
    });
    const ids = Array.isArray(chat.metadata.character_ids) ? chat.metadata.character_ids.filter((id) => typeof id === "string") : [];
    for (const id of ids)
      if (id !== character?.id)
        add((await api.characters.get(id, user))?.world_book_ids, t("health.sources.groupMemberPotential"));
  }
  const effectivePersona = chat.metadata.temporary === true ? null : persona ?? await api.personas.getDefault(user);
  if (effectivePersona?.attached_world_book_id)
    add([effectivePersona.attached_world_book_id], t("health.sources.persona"));
  add(chat.metadata.chat_world_book_ids, t("health.sources.chat"));
  add(globalBooks, t("health.sources.global"));
  const lore = [];
  let sourceCharacters = JSON.stringify({ character, preset, persona: effectivePersona }).length;
  if (sourceCharacters > 32000000)
    throw new Error(t("health.sources.theActivePresetAndCharacterSourcesExceedTheAudit"));
  for (const [id, scope] of books) {
    const book = await api.world_books.get(id, user);
    if (!book) {
      notes.push({ id: `missing-book-${id}`, level: "unknown", title: t("health.sources.anAttachedLorebookIsUnavailable"), source: scope, detail: id, suggestion: t("health.sources.checkThisChatSLorebookAttachments") });
      continue;
    }
    const entries = await allPages((offset) => api.world_books.entries.list(id, { limit: 200, offset, userId: user }));
    if (!entries.length && book.metadata.source === "character")
      notes.push({
        id: `embedded-book-${id}`,
        level: "unknown",
        title: t("health.sources.embeddedLoreMayNeedRuntimeInspection"),
        source: book.name,
        detail: t("health.sources.thisCharacterBackedBookExposesNoNativeEntriesIts"),
        suggestion: t("health.sources.inspectTheSimulationAndLivePromptDiffs")
      });
    for (const entry of entries)
      if (!entry.disabled) {
        sourceCharacters += JSON.stringify(entry).length;
        if (sourceCharacters > 32000000)
          throw new Error(t("health.sources.theEnabledAuditSourcesExceed32MillionCharactersNarrow"));
        lore.push({ bookId: id, bookName: book.name, scope, entry });
      }
  }
  const [regex, messages] = await Promise.all([api.regex_scripts.getActive({ target: "prompt", characterId: character?.id, chatId: chat.id, userId: user }), api.chat.getMessages(chat.id)]);
  return { input: { ...input, connectionId: connection.id }, chat, character, persona: effectivePersona, preset, active, connection, lore, regex, notes, messages };
}

// src/health/scenarios.ts
function seededRandom(seed) {
  let value = 2166136261;
  for (const ch of seed)
    value = Math.imul(value ^ ch.charCodeAt(0), 16777619);
  return () => {
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    return (value >>> 0) / 4294967296;
  };
}
var PAST_TURNS = 5;
function scenarios(seed, endsWithUser) {
  const random = seededRandom(seed);
  const words = [t("health.scenarios.sample.lantern"), t("health.scenarios.sample.harbour"), t("health.scenarios.sample.garden"), t("health.scenarios.sample.compass"), t("health.scenarios.sample.rain"), t("health.scenarios.sample.window"), t("health.scenarios.sample.bridge"), t("health.scenarios.sample.letter")];
  const word = () => words[Math.floor(random() * words.length)];
  const user = { role: "user", content: t("health.scenarios.iFoundANearTheWhatHappensNextCache", { p0: word(), p1: word() }) };
  const newTurn = endsWithUser ? [{ role: "assistant", content: t("health.scenarios.theSceneContinuesThisIsASyntheticReplyFor") }, user] : [user];
  return {
    scenarios: [
      { name: t("health.scenarios.reference"), purpose: t("health.scenarios.thePromptThatProducedYourLatestReplyFutureTurns"), messages: [] },
      { name: t("health.scenarios.regenerate"), purpose: t("health.scenarios.regeneratesYourLatestReplyThePromptShouldMatchExactly"), messages: [] },
      { name: t("health.scenarios.newTurn"), purpose: t("health.scenarios.sendsANewMessageRightAfterYourLatestReply"), messages: newTurn }
    ]
  };
}

// src/health/copy.ts
function historicalCutoffs(messages) {
  const candidates = messages.flatMap((message, index) => index > 0 && !message.is_user && message.content && messages[index - 1].is_user ? [index] : []);
  return candidates.slice(-(PAST_TURNS + 1));
}

// src/health/memory.ts
var LUMIBOOKS_URL = "https://github.com/AMousePad/LumiBooks";
var OVERFLOW = t("health.memory.yourContextWillEventuallyOverflowWithoutAMethodOf");
var BASE = { level: "risk", category: "Context", source: t("health.memory.context"), item: t("health.memory.historyOverflow") };
var MISSING = {
  ...BASE,
  id: "lumibooks-missing",
  title: t("health.memory.lumiBooksIsNotRunning"),
  detail: t("health.memory.lumiBooksIsRecommendedToPreventThat", { p0: OVERFLOW }),
  suggestion: t("health.memory.installAndEnableLumiBooksThenTurnOnItsCache"),
  link: { label: t("health.memory.findItHere"), url: LUMIBOOKS_URL }
};
var OFF = {
  ...BASE,
  id: "lumibooks-cache-friendly-off",
  title: t("health.memory.lumiBooksCacheFriendlyModeIsOff"),
  detail: t("health.memory.lumiBooksIsRunningButItsCacheFriendlyModeIs", { p0: OVERFLOW }),
  suggestion: t("health.memory.turnOnCacheFriendlyModeInLumiBooks")
};
var UNCONFIRMED = {
  ...BASE,
  id: "lumibooks-mode-unknown",
  title: t("health.memory.cannotConfirmLumiBooksCacheFriendlyMode"),
  detail: t("health.memory.lumiBooksIsRunningButItDidNotReportWhether", { p0: OVERFLOW }),
  suggestion: t("health.memory.updateLumiBooksAndOpenItOnceThenMakeSure"),
  link: { label: t("health.memory.getTheLatestVersion"), url: LUMIBOOKS_URL }
};
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function memoryFinding(api, user, settleMs = 1500) {
  try {
    let result = await readLumiBooksMode(api, user);
    if (!result) {
      let running = false;
      for (const publisher of LUMIBOOKS_IDS) {
        try {
          await api.rpcPool.read(`${publisher}.phoneline`);
          running = true;
        } catch (error) {
          if (!isMissingEndpoint(error))
            running = true;
        }
      }
      if (!running)
        return [structuredClone(MISSING)];
      await wait(settleMs);
      result = await readLumiBooksMode(api, user);
      if (!result)
        return [structuredClone(UNCONFIRMED)];
    }
    return result.mode?.cacheFriendly === true ? [] : [structuredClone(OFF)];
  } catch {
    return [];
  }
}

// src/health/service.ts
function signature(value) {
  return createHash5("sha256").update(stableJson(value)).digest("hex");
}
var TICKET_MS = 900000;
var hasAudio = (messages) => messages.some((message) => Array.isArray(message.extra?.attachments) && message.extra.attachments.some((item) => item?.type === "audio"));
var BRANCH_METADATA = ["_swipe_variable_state", "branched_from", "branch_at_message", "another_one_applied_variables", "another_one_fork"];
function withCacheTtl(report, sources, settings) {
  const finding = ttlFinding(sources.connection, report.model, validateSettings(settings));
  if (finding)
    report.findings.unshift(finding);
  return report;
}

class HealthService {
  api;
  busy;
  progress;
  settings;
  jobs = new Map;
  preparing = new Set;
  constructor(api, busy, progress, settings = async () => DEFAULT_SETTINGS) {
    this.api = api;
    this.busy = busy;
    this.progress = progress;
    this.settings = settings;
  }
  assertIdle(user, chat) {
    if (this.busy(user, chat))
      throw new Error(t("health.service.finishOrStopTheLiveGenerationBeforeRunningA"));
  }
  preview(user, sources, chatId = sources.chat.id, generationType = "normal") {
    const input = {
      chatId,
      connectionId: sources.connection.id,
      personaId: sources.persona?.id,
      presetId: sources.preset?.id,
      generationType,
      includeRequestMessages: true
    };
    return this.api.generate.dryRun(input, user);
  }
  async audit(user, input) {
    this.assertIdle(user, input.chatId);
    const sources = await collectSources(this.api, user, input);
    const preview = await this.preview(user, sources);
    const messages = sources.messages ?? [];
    const latest = [...messages].reverse().find((message) => !message.is_user && message.content);
    const usage = latest ? reportedUsage(await this.api.generate.getBreakdown(latest.id, user), latest.id) : undefined;
    const settings = await this.settings(user);
    const report = withCacheTtl(await classifyDepth(analyze(sources, preview, usage), settings, preview.messages, this.api, user), sources, settings);
    report.findings.push(...await memoryFinding(this.api, user));
    return report;
  }
  async tolerated(user, before, after, comparison, context) {
    if (comparison.kind !== "break" || comparison.routeChanged || comparison.firstMessage === null)
      return false;
    try {
      const old = before.map(normalizedHistory);
      const boundary = await tailStart(old, validateSettings(await this.settings(user)), context, (messages) => this.api.tokens.countMessages(messages, { model: context.mainDispatch.descriptor?.model, userId: user }));
      return comparison.firstMessage >= boundary.index;
    } catch {
      return false;
    }
  }
  async prepare(user, session, input) {
    if (!session)
      throw new Error(t("health.service.openLumiCacheInAConnectedBrowserToSimulateCaching"));
    this.assertIdle(user, input.chatId);
    for (const [id, job] of this.jobs)
      if (!job.running && job.expires < Date.now())
        this.jobs.delete(id);
    if (this.preparing.has(user) || [...this.jobs.values()].some((job) => job.user === user))
      throw new Error(t("health.service.aCacheSimulationIsAlreadyBeingPreparedOrRunning"));
    if (this.preparing.size + this.jobs.size >= 8)
      throw new Error(t("health.service.tooManySimulationsAreActiveTryAgainAfterOne"));
    this.preparing.add(user);
    try {
      const sources = await collectSources(this.api, user, input), messages = await this.api.chat.getMessages(input.chatId);
      const last = messages.at(-1);
      if (!last)
        throw new Error(t("health.service.sendAMessageInThisChatBeforeRunningA"));
      const id = await uuid(), ticket = {
        id,
        sourceChatId: input.chatId,
        lastMessageId: last.id,
        branchName: t("health.service.lumiCacheSimulation", { p0: id }),
        copy: hasAudio(messages) ? "import" : "branch"
      };
      const timer = setTimeout(() => {
        if (!this.jobs.get(id)?.running)
          this.jobs.delete(id);
      }, TICKET_MS);
      timer.unref?.();
      this.jobs.set(id, { user, session, sources, ticket, expires: Date.now() + TICKET_MS, running: false, cancelled: false, timer });
      return ticket;
    } finally {
      this.preparing.delete(user);
    }
  }
  ours(chat, job) {
    if (!chat || chat.id === job.sources.chat.id || chat.name !== job.ticket.branchName)
      return false;
    const metadata = chat.metadata ?? {};
    return metadata.lumicache_simulation === job.ticket.id ? metadata.lumicache_simulation_source === job.sources.chat.id : job.ticket.copy === "branch" && metadata.branched_from === job.sources.chat.id;
  }
  async discard(user, job, chatId) {
    const chat = await this.api.chats.get(chatId, user);
    if (!chat)
      return;
    if (!this.ours(chat, job))
      throw new Error(t("health.service.theCopySIdentityChangedItWasPreserved"));
    if (hasAudio(await this.api.chat.getMessages(chatId)))
      throw new Error(t("health.service.theCopyContainsAudioAttachmentsSoItWasKept"));
    if (!await this.api.chats.delete(chatId, user))
      throw new Error(t("health.service.theTemporaryBranchCouldNotBeDeleted"));
  }
  cancel(user, session, id) {
    const job = this.jobs.get(id);
    if (!job || job.user !== user || job.session !== session)
      throw new Error(t("health.service.thisSimulationIsNoLongerAvailableInThisBrowser"));
    if (job.running)
      job.cancelled = true;
    else {
      clearTimeout(job.timer);
      this.jobs.delete(id);
    }
    return job;
  }
  async abandon(user, session, id, scratchChatId) {
    const job = this.cancel(user, session, id);
    if (!job.running)
      await this.discard(user, job, scratchChatId);
  }
  async run(user, session, id, scratchChatId) {
    const job = this.jobs.get(id);
    if (!job || job.user !== user || job.session !== session || job.running || job.expires < Date.now())
      throw new Error(t("health.service.thisSimulationTicketExpiredOrBelongsToAnotherBrowser"));
    job.running = true;
    let scratch;
    try {
      const candidate = await this.api.chats.get(scratchChatId, user);
      if (!this.ours(candidate, job))
        throw new Error(t("health.service.theSimulationCopyDoesNotMatchThisTicketNo"));
      scratch = candidate;
    } catch (error) {
      job.running = false;
      throw error;
    }
    clearTimeout(job.timer);
    const plan = scenarios(id, job.sources.messages?.at(-1)?.is_user === true);
    const report = {
      sourceChatId: job.sources.chat.id,
      at: Date.now(),
      complete: false,
      steps: [],
      history: [],
      seed: id,
      limitations: [],
      health: {
        chatId: job.sources.chat.id,
        at: Date.now(),
        preset: job.sources.preset?.name ?? t("health.service.noPreset"),
        model: job.sources.connection.model,
        provider: job.sources.connection.provider,
        findings: [],
        entriesScanned: job.sources.lore.length,
        blocksScanned: 0
      }
    };
    const clonedRules = [];
    if (scratch.metadata.lumicache_omitted_audio)
      report.limitations.push(t("health.service.audioAttachmentsWereExcludedFromTheDisposableCopyBecause", { p0: scratch.metadata.lumicache_omitted_audio }));
    try {
      const sourceMessages = await this.api.chat.getMessages(job.sources.chat.id), initialCopy = await this.api.chat.getMessages(scratch.id);
      if (hasAudio(initialCopy))
        throw new Error(t("health.service.theChatGainedAudioAttachmentsDuringSetupRunThe"));
      if (sourceMessages.at(-1)?.id !== job.ticket.lastMessageId || sourceMessages.length !== initialCopy.length || sourceMessages.some((message, index) => message.content !== initialCopy[index].content || message.is_user !== initialCopy[index].is_user))
        throw new Error(t("health.service.theSourceConversationChangedBeforeTheSimulationStartedRetry"));
      if (scratch.metadata.lumicache_simulation !== id) {
        const metadata = { ...scratch.metadata };
        for (const key of BRANCH_METADATA)
          delete metadata[key];
        scratch = await this.api.chats.update(scratch.id, { metadata: { ...metadata, lumicache_simulation: id, lumicache_simulation_source: job.sources.chat.id, lumicache_omitted_audio: 0 } }, user);
      }
      const anchorIndex = job.ticket.copy === "branch" ? initialCopy.findIndex((message) => message.id === scratch.metadata.context_history_anchor_message_id) : Number(scratch.metadata.lumicache_simulation_anchor);
      if (Number.isInteger(anchorIndex) && anchorIndex >= 0 && initialCopy[anchorIndex]) {
        if (scratch.metadata.context_history_anchor_message_id !== initialCopy[anchorIndex].id)
          scratch = await this.api.chats.update(scratch.id, { metadata: { ...scratch.metadata, context_history_anchor_message_id: initialCopy[anchorIndex].id } }, user);
        report.limitations.push(t("health.service.theCurrentContextAnchorIsPreservedForFutureScenarios"));
      }
      const branchPreset = await this.api.presets.getActive(scratch.id, user);
      if (branchPreset.preset_id !== job.sources.active.preset_id || stableJson(branchPreset.block_states) !== stableJson(job.sources.active.block_states))
        throw new Error(t("health.service.theDisposableBranchDoesNotResolveToTheSource"));
      for (const rule of job.sources.regex)
        if (rule.scope === "chat" && rule.scope_id === job.sources.chat.id) {
          const { id: _id, created_at: _created, updated_at: _updated, ...fields } = rule;
          const clone = await this.api.regex_scripts.create({ ...fields, script_id: await uuid(), folder: "", scope_id: scratch.id, preset_id: null }, user);
          clonedRules.push(clone.id);
        }
      const sourceBefore = signature(await this.api.chat.getMessages(job.sources.chat.id));
      let totalCharacters = 0, completed = 0;
      const reportedContext = new Set;
      const contextFor = (result) => ({
        userId: user,
        chatId: scratch.id,
        generationId: id,
        isDryRun: true,
        signal: new AbortController().signal,
        interceptorDeadlineAt: Date.now(),
        mainDispatch: {
          dispatchKind: "concrete",
          connectionDispatchRevision: null,
          descriptor: { connectionId: job.sources.connection.id, provider: result.provider, model: result.model, endpointOrigin: "Simulation", connectionDispatchRevision: null }
        }
      });
      const readSnapshot = (result) => {
        if (!result.request_messages)
          throw new Error(t("health.service.theHostDidNotReturnPreparedRequestMessagesUpdate"));
        const after = snapshot(result.request_messages, contextFor(result));
        totalCharacters += after.messages.reduce((n, message) => n + message.header.length + message.body.length, 0);
        if (totalCharacters > 256000000)
          throw new Error(t("health.service.theSimulationReportExceedsThe256MillionCharacterLimit"));
        return after;
      };
      const [referenceScenario, regenerateScenario, newTurnScenario] = plan.scenarios;
      const cutoffs = historicalCutoffs(sourceMessages), replied = cutoffs.at(-1) === sourceMessages.length - 1;
      const checkpoint = (name) => {
        this.assertIdle(user, job.sources.chat.id);
        if (job.cancelled)
          throw new Error(t("health.service.simulationCancelledCompletedPreviewsAreShownBelow"));
        this.progress(user, job.session, completed++, name);
      };
      const rewind = async (cutoff) => {
        const current = await this.api.chat.getMessages(scratch.id);
        if (anchorIndex >= cutoff) {
          const metadata = { ...(await this.api.chats.get(scratch.id, user)).metadata };
          delete metadata.context_history_anchor_message_id;
          await this.api.chats.update(scratch.id, { metadata }, user);
        }
        for (const message of current.slice(cutoff).reverse())
          await this.api.chat.deleteMessage(scratch.id, message.id);
      };
      let base;
      const record = async (scenario, result) => {
        const after = readSnapshot(result), outline = promptOutline(after, result.request_messages, result.breakdown);
        const changedSources = base ? changedBreakdown(base.result, result) : [];
        const comparison = compare(base?.snapshot ?? null, after);
        if (comparison.kind === "first")
          comparison.summary = t("health.service.referencePromptForTheForwardSimulationNoModelRequest");
        const tolerated = base ? await this.tolerated(user, base.result.request_messages, result.request_messages, comparison, contextFor(result)) : false;
        const timeline = buildTimeline(base?.snapshot ?? null, base?.outline ?? null, after, outline, comparison, tolerated);
        if (!base) {
          const settings = await this.settings(user);
          report.health = withCacheTtl(await classifyDepth(analyze(job.sources, result), settings, result.messages, this.api, user), job.sources, settings);
          for (const finding of report.health.findings)
            if (finding.id.startsWith("context-"))
              reportedContext.add(finding.id);
          if (scratch.metadata.lumicache_omitted_audio)
            report.health.findings.push({
              id: "audio-not-simulated",
              level: "unknown",
              title: t("health.service.audioAttachmentCachingWasNotSimulated"),
              source: t("health.service.attachments"),
              detail: t("health.service.audioAttachmentsWereExcludedFromTheDisposableCopyTo", { p0: scratch.metadata.lumicache_omitted_audio }),
              suggestion: t("health.service.useTheOriginalRequestSDiffAndSavedProvider")
            });
          base = { result, snapshot: after, outline };
        } else
          for (const finding of clippingFindings(result.contextClipStats).filter((f) => f.level !== "info")) {
            if (reportedContext.has(finding.id))
              continue;
            reportedContext.add(finding.id);
            report.health.findings.push({ ...finding, id: `step-${report.steps.length}-${finding.id}`, source: scenario.name });
          }
        report.steps.push({ name: scenario.name, purpose: scenario.purpose, inputs: scenario.messages, snapshot: after, comparison, clipping: result.contextClipStats, changedSources, timeline });
        if (comparison.kind === "break")
          report.health.findings.push({
            id: `simulation-${report.steps.length}`,
            level: tolerated ? "info" : "issue",
            category: "Simulation",
            title: t("health.service.theAssembledPrefixChanged", { p0: scenario.name }),
            source: changedSources.join(", ") || t("health.service.assembledPrompt"),
            detail: comparison.summary,
            suggestion: t("health.service.openThisStepSDiffToSeeWhatChanged")
          });
      };
      checkpoint(newTurnScenario.name);
      for (const message of newTurnScenario.messages)
        await this.api.chat.appendMessage(scratch.id, { role: message.role, content: String(message.content) }, { triggerGeneration: false });
      const nextTurn = await this.preview(user, job.sources, scratch.id);
      await rewind(replied ? sourceMessages.length - 1 : sourceMessages.length);
      checkpoint(referenceScenario.name);
      await record(referenceScenario, await this.preview(user, job.sources, scratch.id));
      checkpoint(regenerateScenario.name);
      await record(regenerateScenario, await this.preview(user, job.sources, scratch.id, "regenerate"));
      await record(newTurnScenario, nextTurn);
      const historical = [];
      for (const cutoff of [...cutoffs].reverse()) {
        checkpoint(t("health.service.pastTurnThroughMessage", { p0: cutoff }));
        await rewind(cutoff);
        const result = await this.preview(user, job.sources, scratch.id), after = readSnapshot(result);
        const saved = await this.api.generate.getBreakdown(sourceMessages[cutoff].id, user);
        const recorded = saved?.messages?.map((message) => ({ ...message, role: message.role }));
        const step = {
          name: t("health.service.historyThroughMessage", { p0: cutoff }),
          purpose: t("health.service.whatActuallyHappenedNextInYourChatAddedOn"),
          inputs: [],
          snapshot: after,
          comparison: compare(null, after),
          clipping: result.contextClipStats,
          changedSources: [],
          historyThrough: cutoff,
          recordedUsage: reportedUsage(saved, sourceMessages[cutoff].id),
          ...recorded ? { recordedPrompt: readSnapshot({ ...result, model: saved.model, provider: saved.provider, request_messages: recorded }) } : {}
        };
        historical.unshift({ cutoff, preview: result, step });
        report.history = historical.map((item) => item.step);
      }
      let earlierOutline = null;
      for (const [index, item] of historical.entries()) {
        item.step.comparison = compare(historical[index - 1]?.step.snapshot ?? null, item.step.snapshot);
        if (!index) {
          item.step.comparison.summary = t("health.service.referencePromptForTheHistoricalReconstructionBuiltUsingToday");
          item.step.purpose = t("health.service.theOldestOfYourRecentTurnsPastTurnsBuild");
        }
        item.step.changedSources = index ? changedBreakdown(historical[index - 1].preview, item.preview) : [];
        const earlier = historical[index - 1], outline = promptOutline(item.step.snapshot, item.preview.request_messages, item.preview.breakdown);
        const tolerated = earlier ? await this.tolerated(user, earlier.preview.request_messages, item.preview.request_messages, item.step.comparison, contextFor(item.preview)) : false;
        item.step.timeline = buildTimeline(earlier?.step.snapshot ?? null, earlierOutline, item.step.snapshot, outline, item.step.comparison, tolerated);
        earlierOutline = outline;
        if (item.step.comparison.kind === "break")
          report.health.findings.push({
            id: `historical-${item.cutoff}`,
            level: tolerated ? "info" : "issue",
            category: "Simulation",
            title: t("health.service.reconstructedPrefixChanged", { p0: item.step.name }),
            source: item.step.changedSources.join(", ") || t("health.service.historicalReconstruction"),
            detail: item.step.comparison.summary,
            suggestion: t("health.service.compareTheReconstructedPromptsSavedHistoricalUsageIsShown")
          });
      }
      report.limitations.push(cutoffs.length ? t("health.service.reconstructedPastTurnsWithTodaySConfigurationHistoricalSettings", { p0: cutoffs.length }) : t("health.service.noEarlierCompletedUserAssistantTurnsWereAvailableFor"));
      if (signature(await this.api.chat.getMessages(job.sources.chat.id)) !== sourceBefore)
        report.limitations.push(t("health.service.theOriginalConversationChangedWhileTheSimulationRanThis"));
      if (signature(await collectSources(this.api, user, job.sources.input)) !== signature(job.sources))
        throw new Error(t("health.service.theChatConfigurationChangedDuringSimulationThePreviewsAre"));
      report.complete = true;
    } catch (error) {
      report.error = errorText(error);
    } finally {
      const errors = [];
      for (const ruleId of clonedRules)
        try {
          await this.api.regex_scripts.delete(ruleId, user);
        } catch (error) {
          errors.push(t("health.service.temporaryRegex", { p0: ruleId, p1: errorText(error) }));
        }
      try {
        await this.discard(user, job, scratch.id);
      } catch (error) {
        errors.push(errorText(error));
      }
      if (errors.length) {
        report.cleanupError = errors.join(`
`);
        report.scratchChatId = scratch.id;
      }
      this.jobs.delete(id);
    }
    return report;
  }
}
function changedBreakdown(before, after) {
  const group = (preview) => {
    const map = new Map;
    for (const entry of preview.breakdown) {
      if (entry.type === "chat_history")
        continue;
      const key = entry.blockId || `${entry.type}:${entry.name}`;
      map.set(key, [...map.get(key) ?? [], `${entry.role ?? ""}
${entry.content ?? ""}`]);
    }
    return map;
  };
  const old = group(before), next = group(after), names = new Map([...before.breakdown, ...after.breakdown].map((entry) => [entry.blockId || `${entry.type}:${entry.name}`, entry.name]));
  return [...new Set([...old.keys(), ...next.keys()])].filter((key) => stableJson(old.get(key)) !== stableJson(next.get(key))).map((key) => names.get(key) || key);
}

// src/agent-docs.ts
var DOCS_SURFACE = "lumicache_docs";
var AGENT_DOCS = [
  {
    id: "overview",
    label: t("agent-docs.monitoringReviewAndCacheDiffs"),
    text: t("agent-docs.lumiCacheChecksAssembledOutgoingPromptPrefixesForCacheRisk")
  },
  {
    id: "policy",
    label: t("agent-docs.settingsMutableTailAndForcedConsistency"),
    text: t("agent-docs.settingsArePerUserEditTheGearPanelThen")
  },
  {
    id: "health",
    label: t("agent-docs.healthFindingsAndCacheFriendlyEdits"),
    text: t("agent-docs.healthAutomaticallyRechecksTheActiveChatConnectionAfterRelevant")
  },
  {
    id: "simulation",
    label: t("agent-docs.futurePastPreviewsCancellationAndCleanup"),
    text: t("agent-docs.simulationSimulateCachingRequiresACharacterBackedChatAnd")
  },
  {
    id: "agent",
    label: t("agent-docs.lumiAgentToolsAndBoundedEvidenceWorkflow"),
    text: t("agent-docs.readOnlyTheNeededTopicListExternalSurfaceId")
  },
  {
    id: "integrations",
    label: t("agent-docs.lumiBooksCATAndTroubleshooting"),
    text: t("agent-docs.lumiBooksCacheFriendlyModeChecksLumicacheStatusAChanged")
  }
];

// src/agent-bridge.ts
var BRIDGE_PERMISSIONS = ["characters", "chats", "generation", "presets", "personas", "world_books", "regex_scripts", "chat_mutation"];
var CACHE_SURFACE = "lumicache_reports";
var bridgeSession = (user) => `lumicache-agent:${user}`;
function id(value) {
  if (typeof value !== "string" || !value || value.length > 200)
    throw new Error(t("agent-bridge.aValidIdentifierIsRequired"));
  return value;
}
function index(value) {
  if (value === undefined)
    return;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)
    throw new Error(t("agent-bridge.invalidPageOrMessageIndex"));
  return value;
}
var terminal = (job) => ["completed", "failed", "cancelled"].includes(job.phase);

class AgentBridge {
  api;
  guard;
  health;
  prompts;
  jobs = new Map;
  browsers = new Map;
  reports = new Map;
  constructor(api, guard, health, prompts) {
    this.api = api;
    this.guard = guard;
    this.health = health;
    this.prompts = prompts;
  }
  key(user, chat) {
    return JSON.stringify([user, chat]);
  }
  prune() {
    for (const [key, value] of this.browsers)
      if (value.at < Date.now() - 65000)
        this.browsers.delete(key);
    for (const [key, value] of this.jobs)
      if (terminal(value) && value.updated < Date.now() - 1800000)
        this.jobs.delete(key);
    for (const [key, value] of this.reports)
      if (value.at < Date.now() - 1800000)
        this.reports.delete(key);
    while (this.reports.size > 12)
      this.reports.delete(this.reports.keys().next().value);
    while (this.jobs.size > 32) {
      const old = [...this.jobs].find(([, job]) => terminal(job));
      if (!old)
        break;
      this.jobs.delete(old[0]);
    }
  }
  presence(user, session, input) {
    this.prune();
    const key = this.key(user, session);
    if (input.offline) {
      this.browsers.delete(key);
      return;
    }
    if (input.chatId !== undefined)
      id(input.chatId);
    if (input.connectionId !== undefined)
      id(input.connectionId);
    this.browsers.delete(key);
    this.browsers.set(key, { user, session, chatId: input.chatId, connectionId: input.connectionId, at: Date.now() });
    while (this.browsers.size > 64)
      this.browsers.delete(this.browsers.keys().next().value);
  }
  async owned(user, chatId) {
    if (!await this.api.chats.get(chatId, user))
      throw new Error(t("agent-bridge.thisChatIsUnavailableToTheRequestingUser"));
  }
  job(user, jobId, session) {
    this.prune();
    const job = this.jobs.get(jobId);
    if (!job || job.user !== user || session !== undefined && job.session !== session)
      throw new Error(t("agent-bridge.thisDiagnosticJobExpiredOrBelongsToAnotherUser"));
    return job;
  }
  timer(job, ms, callback) {
    clearTimeout(job.timer);
    job.timer = setTimeout(callback, ms);
    job.timer.unref?.();
  }
  end(job, error) {
    clearTimeout(job.timer);
    job.updated = Date.now();
    job.error = error || job.error;
    job.phase = job.cancelled ? "cancelled" : job.error ? "failed" : "completed";
    job.progress = job.phase === "completed" ? t("agent-bridge.diagnosticFinished") : job.error ?? t("agent-bridge.diagnosticCancelled");
  }
  view(job) {
    return {
      id: job.id,
      kind: job.kind,
      chatId: job.input.chatId,
      connectionId: job.input.connectionId,
      phase: job.phase,
      at: job.at,
      updated: job.updated,
      progress: job.progress,
      error: job.error,
      pollAfterMs: terminal(job) ? undefined : 1500,
      ...job.scratchId && job.error ? { scratchChatId: job.scratchId } : {}
    };
  }
  async start(user, request) {
    const chatId = id(request.chatId), kind = request.kind;
    if (kind !== "audit" && kind !== "simulation")
      throw new Error(t("agent-bridge.chooseAuditOrSimulation"));
    const callId = id(request.callId);
    await this.owned(user, chatId);
    const jobId = await uuid();
    this.prune();
    const duplicate = [...this.jobs.values()].find((job) => job.user === user && job.callId === callId);
    if (duplicate) {
      if (duplicate.kind !== kind || duplicate.input.chatId !== chatId || request.connectionId !== undefined && request.connectionId !== duplicate.input.connectionId)
        throw new Error(t("agent-bridge.thisDiagnosticCallIDWasAlreadyUsedForA"));
      return this.view(duplicate);
    }
    if ([...this.jobs.values()].some((job) => job.user === user && !terminal(job)))
      throw new Error(t("agent-bridge.aDiagnosticIsAlreadyActivePollOrCancelThat"));
    if ([...this.jobs.values()].filter((job) => !terminal(job)).length >= 8)
      throw new Error(t("agent-bridge.tooManyCacheDiagnosticsAreActiveTryAgainLater"));
    const candidates = [...this.browsers.values()].filter((browser) => browser.user === user).reverse();
    const browser = candidates.find((browser) => browser.chatId === chatId) ?? candidates[0];
    if (!browser)
      throw new Error(t("agent-bridge.openLumiverseWithLumiCacheEnabledAndKeepTheBrowser"));
    const connectionId = request.connectionId === undefined ? browser.chatId === chatId ? browser.connectionId : undefined : id(request.connectionId);
    const job = {
      id: jobId,
      user,
      session: browser.session,
      callId,
      kind,
      input: { chatId, ...connectionId ? { connectionId } : {} },
      phase: "queued",
      at: Date.now(),
      updated: Date.now(),
      progress: t("agent-bridge.waitingForTheConnectedBrowser"),
      cancelled: false
    };
    this.jobs.set(job.id, job);
    this.prune();
    this.timer(job, 15000, () => this.end(job, t("agent-bridge.theBrowserDidNotAcknowledgeTheDiagnosticReconnectLumiverse")));
    try {
      this.api.sendToFrontend({ type: "agentDiagnostic", id: job.id }, user, { frontendSessionId: job.session });
    } catch (error) {
      this.end(job, errorText(error));
    }
    return this.view(job);
  }
  claim(user, session, jobId) {
    const job = this.job(user, jobId, session);
    if (job.phase !== "queued")
      throw new Error(t("agent-bridge.thisDiagnosticWasAlreadyClaimedOrCancelled"));
    job.phase = "running";
    job.updated = Date.now();
    job.progress = t("agent-bridge.preparingTheDiagnostic");
    this.timer(job, 360000, () => {
      job.error = t("agent-bridge.theDiagnosticTimedOutNativePreviewCleanupMayStill");
      this.cancelJob(job);
      if (!job.submitted)
        this.end(job, t("agent-bridge.checkForARemainingLumiCacheSimulationCopyIfSetup", { p0: job.error }));
    });
    return { kind: job.kind, input: job.input };
  }
  authorize(user, session, jobId, kind, input) {
    const job = this.job(user, jobId, session);
    if (job.kind !== kind || job.phase !== "running" || job.cancelled || job.input.chatId !== input.chatId || job.input.connectionId !== input.connectionId)
      throw new Error(t("agent-bridge.thisDiagnosticNoLongerMatchesItsApprovedRequest"));
    return job;
  }
  attach(user, session, jobId, ticket) {
    const job = this.job(user, jobId, session);
    job.ticket = ticket.id;
    if (job.cancelled || terminal(job)) {
      this.health.cancel(user, session, ticket.id);
      throw new Error(t("agent-bridge.diagnosticCancelledBeforeSimulationSetup"));
    }
  }
  submitted(user, session, ticketId, scratchId) {
    const job = [...this.jobs.values()].find((job) => job.user === user && job.session === session && job.ticket === ticketId);
    if (job) {
      if (job.cancelled || terminal(job))
        throw new Error(t("agent-bridge.diagnosticCancelledBeforeSubmission"));
      job.submitted = true;
      job.scratchId = scratchId;
    }
  }
  progress(user, session, completed, name) {
    const job = [...this.jobs.values()].find((job) => job.user === user && job.session === session && !terminal(job));
    if (job) {
      job.progress = t("agent-bridge.buildingPreview", { p0: completed + 1, p1: name });
      job.updated = Date.now();
    }
  }
  cancelledTicket(user, session, ticketId) {
    const job = [...this.jobs.values()].find((job) => job.user === user && job.session === session && job.ticket === ticketId && !terminal(job));
    if (job) {
      job.cancelled = true;
      job.phase = "cancelling";
      job.updated = Date.now();
      job.progress = t("agent-bridge.cancellingAfterTheCurrentNativePreviewAndCleanup");
    }
  }
  remember(user, chatId, patch) {
    const key = this.key(user, chatId), old = this.reports.get(key);
    this.reports.delete(key);
    this.reports.set(key, { ...old, ...patch, user, chatId, at: Date.now() });
    this.prune();
  }
  auditResult(user, report, jobId) {
    this.remember(user, report.chatId, { audit: report });
    if (jobId) {
      const job = this.job(user, jobId);
      job.result = report;
      this.end(job);
    }
  }
  async simulationResult(user, session, ticketId, report) {
    const packed = await this.prompts.pack(report, user, bridgeSession(user));
    this.remember(user, report.sourceChatId, { simulation: packed });
    const job = [...this.jobs.values()].find((job) => job.user === user && job.session === session && job.ticket === ticketId);
    if (job) {
      job.result = packed;
      job.phase = "cleaning";
      job.updated = Date.now();
      job.progress = t("agent-bridge.removingTheTemporaryPresetProfile");
      this.timer(job, 65000, () => this.end(job, t("agent-bridge.theBrowserDidNotConfirmProfileCleanupCheckThe")));
    }
  }
  finish(user, session, jobId, input) {
    const job = this.job(user, jobId, session);
    if (terminal(job))
      return;
    const error = input.error?.slice(0, 2000), cleanupError = input.cleanupError?.slice(0, 2000);
    if (job.kind === "simulation" && job.result) {
      const result = job.result;
      if (cleanupError) {
        result.cleanupError = cleanupError;
        result.scratchChatId = input.scratchChatId;
      }
      this.end(job, error || result.error || result.cleanupError || (!result.complete ? t("agent-bridge.simulationIncomplete") : undefined));
    } else
      this.end(job, error || t("agent-bridge.theBrowserStoppedBeforeCompletingThisDiagnostic"));
  }
  cancelJob(job) {
    if (terminal(job))
      return;
    const queued = job.phase === "queued";
    job.cancelled = true;
    job.phase = "cancelling";
    job.updated = Date.now();
    job.progress = t("agent-bridge.cancellingAfterTheCurrentNativePreviewAndCleanup");
    if (job.ticket) {
      try {
        this.health.cancel(job.user, job.session, job.ticket);
      } catch {}
    }
    if (queued || job.kind === "simulation" && !job.submitted && !job.ticket)
      this.end(job);
  }
  report(user, chatId) {
    this.prune();
    const cached = this.reports.get(this.key(user, chatId));
    const health = (report) => report ? {
      ...report,
      findings: report.findings.slice(0, 30),
      findingsTotal: report.findings.length,
      nextFindingsCursor: report.findings.length > 30 ? 30 : undefined
    } : undefined;
    const simulation = cached?.simulation;
    return { chatId, coverage: COVERAGE, audit: health(cached?.audit), simulation: simulation ? {
      ...simulation,
      health: health(simulation.health),
      steps: simulation.steps.map(({ inputs: _inputs, timeline: _timeline, ...step }) => step),
      history: simulation.history.map(({ inputs: _inputs, timeline: _timeline, ...step }) => step)
    } : undefined };
  }
  async request(requester, raw) {
    if (requester !== "lumiagent")
      throw new Error(t("agent-bridge.onlyLumiAgentMayUseThisBridge"));
    if (!raw || typeof raw !== "object")
      throw new Error(t("agent-bridge.malformedCacheBridgeRequest"));
    const request = raw;
    if (request.op === "describe")
      return { extension: { id: "lumicache_ko", name: t("agent-bridge.lumiCache"), version: "0.1.7+ko.3-v1" }, surfaces: [
        {
          id: CACHE_SURFACE,
          label: t("agent-bridge.cacheDiagnostics"),
          scope: "global",
          description: t("agent-bridge.readOnlyCacheReportsAndLivePrefixChecksBy")
        },
        { id: DOCS_SURFACE, label: t("agent-bridge.lumiCacheGuide"), scope: "global", description: t("agent-bridge.readOnlyCompactLLMDocsListExternalForTopics") }
      ] };
    const user = id(request.userId);
    if (request.op === "system_prompt")
      return { text: t("agent-bridge.lumiCacheInspectCacheReadsEvidenceRunCacheDiagnosticStarts") };
    if (request.op === "check_write")
      return { ok: false, message: t("agent-bridge.cacheEvidenceIsReadOnlyUseRunCacheDiagnostic") };
    if (request.op === "write_field")
      return { ok: false, error: t("agent-bridge.cacheEvidenceIsReadOnlyUseRunCacheDiagnostic") };
    if (request.op === "check_read")
      return { ok: true };
    if (request.op === "list_items") {
      if (request.surfaceId === DOCS_SURFACE)
        return { items: AGENT_DOCS.map(({ id, label }) => ({ id, label })), total: AGENT_DOCS.length };
      if (request.surfaceId !== CACHE_SURFACE)
        throw new Error(t("agent-bridge.unknownLumiCacheSurface"));
      this.prune();
      const ids = new Set([...this.guard.chatIds(user), ...[...this.reports.values()].filter((r) => r.user === user).map((r) => r.chatId)]);
      const items = [];
      for (const chatId of ids) {
        const chat = await this.api.chats.get(chatId, user);
        if (chat)
          items.push({ id: chatId, label: chat.name || chatId });
      }
      return { items, total: items.length };
    }
    if (request.op === "read_item") {
      if (request.surfaceId === DOCS_SURFACE) {
        if (request.field !== undefined && request.field !== "text")
          throw new Error(t("agent-bridge.readALumiCacheGuideTopicWithFieldOmittedOr"));
        const topic = AGENT_DOCS.find((topic) => topic.id === request.itemId);
        if (!topic)
          throw new Error(t("agent-bridge.unknownLumiCacheGuideTopicUseListExternalOnLumicache"));
        return { value: topic.text };
      }
      if (request.surfaceId !== CACHE_SURFACE)
        throw new Error(t("agent-bridge.unknownLumiCacheSurface"));
      const chatId = id(request.itemId);
      await this.owned(user, chatId);
      if (request.field === "live")
        return { value: await this.prompts.pack(this.guard.view(user, chatId), user, bridgeSession(user)) };
      if (request.field !== undefined && request.field !== "report")
        throw new Error(t("agent-bridge.readReportOrLiveUseInspectCacheForPaged"));
      return { value: this.report(user, chatId) };
    }
    if (request.op !== "cache")
      throw new Error(t("agent-bridge.unknownLumiCacheBridgeOperation"));
    const session = bridgeSession(user);
    switch (request.action) {
      case "start":
        return this.start(user, request);
      case "job": {
        const job = this.job(user, id(request.jobId));
        await this.owned(user, job.input.chatId);
        return this.view(job);
      }
      case "cancel": {
        const job = this.job(user, id(request.jobId));
        await this.owned(user, job.input.chatId);
        this.cancelJob(job);
        return this.view(job);
      }
      case "live": {
        const chat = id(request.chatId);
        await this.owned(user, chat);
        return this.prompts.pack(this.guard.view(user, chat), user, session);
      }
      case "report": {
        const chat = id(request.chatId);
        await this.owned(user, chat);
        return this.report(user, chat);
      }
      case "findings": {
        const chat = id(request.chatId);
        await this.owned(user, chat);
        this.prune();
        const cached = this.reports.get(this.key(user, chat));
        const report = request.kind === "audit" ? cached?.audit : request.kind === "simulation" ? cached?.simulation?.health : undefined;
        if (!report)
          throw new Error(t("agent-bridge.thatDiagnosticReportIsNotAvailable"));
        const cursor = index(request.cursor) ?? 0;
        return { findings: report.findings.slice(cursor, cursor + 30), total: report.findings.length, nextCursor: cursor + 30 < report.findings.length ? cursor + 30 : undefined };
      }
      case "diff_list":
        return this.prompts.list(user, session, { before: request.before === undefined ? undefined : id(request.before), after: id(request.after), cursor: index(request.cursor), includeUnchanged: request.includeUnchanged === true });
      case "diff_open": {
        const input = { before: request.before === undefined ? undefined : id(request.before), after: id(request.after), oldIndex: index(request.oldIndex), newIndex: index(request.newIndex), part: request.part === "header" ? "header" : "body" };
        return this.prompts.open(user, session, input, 20);
      }
      case "diff_page":
        return this.prompts.page(user, session, { id: id(request.diffId), cursor: index(request.cursor), fold: index(request.fold), limit: 20 });
      default:
        throw new Error(t("agent-bridge.unknownCacheActionTheBridgeCannotApproveSendsChange"));
    }
  }
  register() {
    this.api.rpcPool.handle("phoneline", async (context) => {
      if (context.requesterExtensionId !== "lumiagent")
        throw new Error(t("agent-bridge.onlyLumiAgentMayUseThisBridge"));
      const request = await this.api.rpcPool.read("lumiagent.phoneline_request");
      return this.request(context.requesterExtensionId, request);
    }, { requires: BRIDGE_PERMISSIONS });
  }
}

// src/auto-refresh.ts
class AutoRefresh {
  host;
  minute;
  jobs = new Map;
  constructor(host, minute = 60000) {
    this.host = host;
    this.minute = minute;
  }
  start(user, chat, settings) {
    const replaced = this.drop(user);
    if (!settings.autoRefreshEnabled) {
      if (replaced)
        this.host.changed(user, null);
      return;
    }
    const job = { chat, every: settings.autoRefreshMinutes * this.minute, limit: settings.autoRefreshLimit, done: 0 };
    this.jobs.set(user, job);
    this.wait(user, job);
  }
  cancel(user, chat) {
    const job = this.jobs.get(user);
    if (!job || chat !== undefined && job.chat !== chat)
      return;
    this.drop(user);
    this.host.changed(user, null);
  }
  restart(user, settings) {
    const job = this.jobs.get(user);
    if (job)
      this.start(user, job.chat, settings);
  }
  state(user) {
    const job = this.jobs.get(user);
    return job ? { chatId: job.chat, done: job.done, limit: job.limit, nextIn: job.next === undefined ? null : Math.max(0, job.next - Date.now()) } : null;
  }
  drop(user) {
    const job = this.jobs.get(user);
    if (!job)
      return false;
    this.jobs.delete(user);
    clearTimeout(job.timer);
    job.request?.abort();
    return true;
  }
  interrupt(user, chat) {
    const job = this.jobs.get(user);
    if (job?.chat === chat)
      job.request?.abort();
  }
  wait(user, job) {
    job.next = Date.now() + job.every;
    job.timer = setTimeout(() => {
      this.run(user, job);
    }, job.every);
    job.timer.unref?.();
    this.host.changed(user, this.state(user));
  }
  async run(user, job) {
    const live = () => this.jobs.get(user) === job;
    if (!live())
      return;
    if (this.host.busy(user, job.chat))
      return this.wait(user, job);
    const prompt = this.host.prompt(user, job.chat);
    if (!prompt) {
      this.jobs.delete(user);
      this.host.changed(user, null);
      return;
    }
    const request = job.request = new AbortController;
    job.next = undefined;
    this.host.changed(user, this.state(user));
    try {
      const preview = await this.host.generate.dryRun({ chatId: job.chat, connectionId: prompt.connectionId }, user);
      if (request.signal.aborted) {
        if (live())
          this.wait(user, job);
        return;
      }
      if (preview.model !== prompt.model)
        return this.stop(user, job, t("auto-refresh.theChatSModelChangedSoItsCachedPrompt"));
      const { max_context_length: _context, model: _model, ...parameters } = preview.parameters;
      const budget = parameters.thinking?.budget_tokens;
      const max_tokens = typeof budget === "number" ? budget + 1 : 1;
      const result = await this.host.generate.quiet({
        type: "quiet",
        messages: prompt.messages,
        connection_id: prompt.connectionId,
        parameters: { ...parameters, model: prompt.model, max_tokens },
        userId: user,
        signal: request.signal
      });
      if (!live())
        return;
      job.done++;
      const usage = reportedUsage({ usage: result?.usage, model: prompt.model }, "");
      if (usage?.read === 0)
        return this.stop(user, job, t("auto-refresh.theLastRefreshMissedTheCacheSoFurtherRefreshes"));
      const read = usage?.read === undefined ? "" : t("auto-refresh.readCachedTokens", { p0: usage.read.toLocaleString("en-US") });
      this.host.toast(user, "success", t("auto-refresh.cacheKeptWarmOf", { p0: job.done, p1: job.limit }), t("auto-refresh.keptThisChatSPromptCached", { p0: read }));
      if (job.done < job.limit)
        this.wait(user, job);
      else {
        this.jobs.delete(user);
        this.host.changed(user, null);
      }
    } catch (error) {
      if (request.signal.aborted) {
        if (live())
          this.wait(user, job);
        return;
      }
      if (live())
        this.stop(user, job, errorText(error));
    } finally {
      if (job.request === request)
        job.request = undefined;
    }
  }
  stop(user, job, reason) {
    if (this.jobs.get(user) === job) {
      this.jobs.delete(user);
      this.host.changed(user, null);
    }
    this.host.toast(user, "warning", t("auto-refresh.keepCacheWarmStopped"), reason);
  }
}

// src/cat-bridge.ts
var CAT_EXTENSION = "another_one";
var REQUEST = `${CAT_EXTENSION}.cache_request`;
var POLICY = { requires: ["generation"] };
var REVIEW_LIMIT_MS = 295000;

class CatBridge {
  api;
  guard;
  settings;
  epoch;
  queue = [];
  controllers = new Map;
  lastBySlot = new Map;
  constructor(api, guard, settings, epoch) {
    this.api = api;
    this.guard = guard;
    this.settings = settings;
    this.epoch = epoch;
  }
  register(drainMs = 50) {
    this.api.rpcPool.handle("cat", async (ctx) => {
      if (ctx.requesterExtensionId !== CAT_EXTENSION)
        throw new Error(t("cat-bridge.unauthorizedLumiCacheCaller"));
      const request = await this.api.rpcPool.read(REQUEST);
      if (!request || typeof request !== "object")
        throw new Error(t("cat-bridge.invalidCATCacheRequest"));
      this.queue.push(request);
      return { accepted: true };
    }, POLICY);
    const timer = setInterval(() => this.drain(), drainMs);
    timer.unref?.();
    return this;
  }
  drain() {
    for (const request of this.queue.splice(0)) {
      if (request.op === "check")
        this.check(request);
      else if (request.op === "cancel")
        this.controllers.get(request.id)?.abort();
      else
        this.finish(request);
    }
  }
  generation(id) {
    return `cat:${id}`;
  }
  publish(id, value) {
    this.api.rpcPool.sync(`cat_result.${id}`, value, POLICY);
  }
  async check(request) {
    const controller = new AbortController;
    this.controllers.set(request.id, controller);
    try {
      const settings = await this.settings(request.userId);
      const slot = JSON.stringify([request.userId, request.chatId, request.slotId]);
      const previous = this.lastBySlot.get(slot);
      if (previous)
        this.guard.finish(request.userId, this.generation(previous), false);
      this.lastBySlot.set(slot, request.id);
      const messages = await this.guard.inspect(request.messages, {
        userId: request.userId,
        chatId: request.chatId,
        generationId: this.generation(request.id),
        frontendSessionId: request.session,
        isDryRun: false,
        signal: controller.signal,
        interceptorDeadlineAt: Date.now() + REVIEW_LIMIT_MS,
        mainDispatch: await connectionDispatch(this.api, request.connectionId, request.userId, request.model),
        scope: request.slotId,
        label: request.label
      }, settings, await this.epoch(request.userId, request.chatId));
      this.publish(request.id, { status: "done", messages });
    } catch (error) {
      this.publish(request.id, { status: "error", error: errorText(error) });
    } finally {
      this.controllers.delete(request.id);
    }
  }
  finish(request) {
    this.guard.finish(request.userId, this.generation(request.id), request.success);
    this.api.rpcPool.unregister(`cat_result.${request.id}`);
  }
}

// src/backend.ts
var prompts = new PromptStore;
var guard = new Guard((user, chatId, session) => spindle.sendToFrontend({ type: "changed", chatId }, user, session ? { frontendSessionId: session } : undefined), (messages, context) => spindle.tokens.countMessages(messages, { userId: context.userId, model: context.mainDispatch.descriptor?.model }), new BaselineStore(spindle), (user, tone, title, message) => spindle.toast[tone](message, { title, userId: user }));
var settingsCache = new Map;
var contexts = new HostContexts;
var agent;
var health = new HealthService(spindle, (user, chat) => contexts.isActive(user, chat), (user, session, completed, name) => {
  agent?.progress(user, session, completed, name);
  spindle.sendToFrontend({ type: "simulationProgress", completed, name }, user, { frontendSessionId: session });
}, settings);
var autoRefresh = new AutoRefresh({
  generate: spindle.generate,
  prompt: (user, chat) => guard.prompt(user, chat),
  busy: (user, chat) => contexts.isActive(user, chat),
  toast: (user, tone, title, message) => {
    spindle.toast[tone](message, { title, userId: user });
  },
  changed: (user, state) => {
    spindle.sendToFrontend({ type: "keepWarm", state }, user);
  }
});
agent = new AgentBridge(spindle, guard, health, prompts);
agent.register();
function settings(user) {
  let current = settingsCache.get(user);
  if (!current) {
    current = loadSettings(spindle.userStorage, user);
    settingsCache.set(user, current);
    current.catch(() => {
      if (settingsCache.get(user) === current)
        settingsCache.delete(user);
    });
  }
  return current;
}
spindle.rpcPool.sync("status", { version: 1 }, { requires: [] });
var plannedBreakEpoch2 = (user, chatId) => plannedBreakEpoch(spindle, user, chatId);
async function cacheTtlParameters(raw, config) {
  let route = raw.mainDispatch?.descriptor ?? undefined;
  if (!route) {
    const connection = raw.connectionId ? await spindle.connections.get(raw.connectionId, raw.userId) : (await spindle.connections.list(raw.userId)).find((c) => c.is_default);
    if (connection)
      route = { provider: connection.provider, model: connection.model, endpointOrigin: connection.api_url };
  }
  return route ? ttlParameters(route, config) : undefined;
}
function text(value) {
  if (typeof value !== "string" || !value || value.length > 200)
    throw new Error(t("backend.invalidLumiCacheRequest"));
  return value;
}
new CatBridge(spindle, guard, settings, plannedBreakEpoch2).register();
if (!spindle.host.capabilities["interceptor-context-v1"])
  throw new Error(t("backend.lumiCacheRequiresALumiverseBuildWithBoundInterceptorContext"));
if (!spindle.host.capabilities["uuid-v1"])
  throw new Error(t("backend.lumiCacheRequiresALumiverseBuildWithSpindleUUIDSupport"));
spindle.on("CHAT_DELETED", (event, user) => {
  const id = event?.id;
  if (user && typeof id === "string") {
    guard.forget(user, id);
    autoRefresh.cancel(user, id);
  }
});
spindle.on("MESSAGE_DELETED", (event, user) => {
  const chat = event?.chatId;
  if (user && typeof chat === "string")
    autoRefresh.cancel(user, chat);
});
for (const name of ["MESSAGE_EDITED", "MESSAGE_SWIPED", "SWIPE_EDITED"])
  spindle.on(name, (event, user) => {
    const { chatId, message } = event;
    if (user && typeof chatId === "string" && typeof message?.id === "string")
      guard.release(user, chatId, message.id);
  });
spindle.on("GENERATION_STARTED", (event, user) => {
  if (user) {
    contexts.start(user, event);
    autoRefresh.interrupt(user, event.chatId);
  }
});
spindle.registerInterceptor(async (messages, context) => {
  const raw = context;
  if (raw.isDryRun || raw.dryRun)
    return messages;
  const config = await settings(raw.userId);
  const parameters = config.cacheTtl ? await cacheTtlParameters(raw, config) : undefined;
  let result = messages;
  if (config.mode === "off")
    guard.unwatched(raw.userId, raw.chatId);
  else
    result = await guard.inspect(messages, await contexts.resolve(raw, spindle), config, await plannedBreakEpoch2(raw.userId, raw.chatId));
  return parameters ? { messages: result, parameters } : result;
}, {
  priority: 2000000000,
  required: true,
  match: { generationTypes: ["normal", "continue", "regenerate", "swipe"] }
});
spindle.on("GENERATION_ENDED", (event, user) => {
  if (!user)
    return;
  contexts.finish(user, event);
  const usage = sentUsage(event.usage);
  if (guard.finish(user, event.generationId, !event.error, event.messageId, usage))
    settings(user).then((config) => autoRefresh.start(user, event.chatId, validateSettings(config)), (error) => console.warn("[LumiCache] Could not start auto-refresh:", error));
});
spindle.on("GENERATION_STOPPED", (event, user) => {
  if (user) {
    contexts.finish(user, event);
    guard.finish(user, event.generationId, false);
  }
});
spindle.on("FRONTEND_SESSION_CLOSED", (event, user) => {
  const session = event?.frontendSessionId;
  if (user && typeof session === "string")
    guard.disconnect(user, session);
});
spindle.onFrontendMessage((raw, user, session) => {
  if (!raw || typeof raw !== "object")
    return;
  const request = raw;
  if (!session)
    return;
  if (request.type !== "request" || typeof request.id !== "string" || request.id.length > 200)
    return;
  (async () => {
    let value;
    try {
      const input = request.input ?? {};
      switch (request.operation) {
        case "agentPresence":
          agent.presence(user, session, input);
          break;
        case "agentClaim":
          value = agent.claim(user, session, text(input.id));
          break;
        case "agentFinish":
          agent.finish(user, session, text(input.id), input);
          break;
        case "diffList":
          value = prompts.list(user, session, input);
          break;
        case "diffOpen":
          value = await prompts.open(user, session, input);
          break;
        case "diffPage":
          value = prompts.page(user, session, input);
          break;
        case "load": {
          const chatId = input.chatId === undefined ? undefined : text(input.chatId);
          if (chatId)
            guard.resume(user, chatId, session);
          value = { settings: await settings(user), keepWarm: autoRefresh.state(user), ...guard.view(user, chatId, session) };
          break;
        }
        case "settings": {
          const before = validateSettings(await settings(user)), next = validateSettings(input);
          await saveSettings(spindle.userStorage, user, next);
          settingsCache.set(user, Promise.resolve(next));
          value = next;
          if (before.autoRefreshEnabled !== next.autoRefreshEnabled || before.autoRefreshMinutes !== next.autoRefreshMinutes || before.autoRefreshLimit !== next.autoRefreshLimit)
            autoRefresh.restart(user, next);
          spindle.sendToFrontend({ type: "changed" }, user);
          break;
        }
        case "keepWarm": {
          if (typeof input.enabled !== "boolean")
            throw new Error(t("backend.invalidKeepCacheWarmRequest"));
          const chatId = input.chatId === undefined ? undefined : text(input.chatId);
          const next = { ...validateSettings(await settings(user)), autoRefreshEnabled: input.enabled };
          await saveSettings(spindle.userStorage, user, next);
          settingsCache.set(user, Promise.resolve(next));
          if (!next.autoRefreshEnabled)
            autoRefresh.cancel(user);
          else if (chatId && guard.prompt(user, chatId))
            autoRefresh.start(user, chatId, next);
          value = { settings: next, state: autoRefresh.state(user) };
          spindle.sendToFrontend({ type: "changed" }, user);
          break;
        }
        case "decide":
          if (typeof input.allow !== "boolean")
            throw new Error(t("backend.invalidReviewDecision"));
          guard.decide(user, session, text(input.id), input.allow);
          break;
        case "clear":
          guard.clear(user, text(input.chatId));
          break;
        case "audit": {
          const auditInput = { chatId: text(input.chatId), ...input.connectionId ? { connectionId: text(input.connectionId) } : {} };
          const jobId = input.agentJobId === undefined ? undefined : text(input.agentJobId);
          if (jobId)
            agent.authorize(user, session, jobId, "audit", auditInput);
          const report = await health.audit(user, { ...auditInput, composition: compositionSnapshot(input.composition) });
          agent.auditResult(user, report, jobId);
          value = report;
          break;
        }
        case "prepareSimulation": {
          const auditInput = { chatId: text(input.chatId), ...input.connectionId ? { connectionId: text(input.connectionId) } : {} };
          const jobId = input.agentJobId === undefined ? undefined : text(input.agentJobId);
          if (jobId)
            agent.authorize(user, session, jobId, "simulation", auditInput);
          const ticket = await health.prepare(user, session, { ...auditInput, composition: compositionSnapshot(input.composition) });
          if (jobId)
            agent.attach(user, session, jobId, ticket);
          value = ticket;
          break;
        }
        case "simulate": {
          const ticket = text(input.id), scratch = text(input.scratchChatId);
          agent.submitted(user, session, ticket, scratch);
          const report = await health.run(user, session, ticket, scratch);
          await agent.simulationResult(user, session, ticket, report);
          value = report;
          break;
        }
        case "cancelSimulation": {
          const ticket = text(input.id);
          try {
            if (input.scratchChatId === undefined)
              health.cancel(user, session, ticket);
            else
              await health.abandon(user, session, ticket, text(input.scratchChatId));
          } finally {
            agent.cancelledTicket(user, session, ticket);
          }
          break;
        }
        default:
          throw new Error(t("backend.unknownLumiCacheOperation"));
      }
      spindle.sendToFrontend({ type: "reply", id: request.id, value: await prompts.pack(value, user, session) }, user, { frontendSessionId: session });
    } catch (error) {
      spindle.sendToFrontend({ type: "reply", id: request.id, error: errorText(error) }, user, { frontendSessionId: session });
    }
  })();
});
