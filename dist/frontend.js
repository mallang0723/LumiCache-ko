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
  "cache-ttl.about1520MinutesForGemini4Argon": "about 15–20 minutes for Gemini 4 Argon",
  "cache-ttl.about35MinutesOnAverageButItVaries": "about 3–5 minutes on average, but it varies",
  "cache-ttl.530MinutesInOneIndependentTest": "5–30 minutes in one independent test",
  "cache-ttl.30Minutes": "30 minutes",
  "cache-ttl.usually510MinutesSometimesUpToAnHour": "usually 5–10 minutes, sometimes up to an hour",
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
  "frontend.matchingCharactersUnchangedMessages": "{p0} matching characters · {p1} unchanged messages",
  "frontend.connectionChangeAndText": "Connection change and text",
  "frontend.allChangesAsText": "All changes as text",
  "frontend.cancelSend": "Cancel send",
  "frontend.sendAnyway": "Send anyway",
  "frontend.reviewBy": "Review by {p0}",
  "frontend.useTheBrowserSessionThatStartedThisRequest": "Use the browser session that started this request.",
  "frontend.loading": "Loading…",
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
  "frontend.generating": "Generating…",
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
  "guard.tokensWillBeRecached": "{p0} tokens will be recached 💸.",
  "guard.gracefullyReCachingTokens": "Gracefully re-caching {p0} tokens 💖.",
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
  "health.analyze.preset2": "Preset · {p0}",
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
  "health.analyze.worldInfo": "World info · {p0}",
  "health.analyze.thisLoreEntryFollowsItsConfiguredPositionInChat": "This lore entry follows its configured position in chat history.",
  "health.analyze.postHistoryInstructions": "Post-History Instructions",
  "health.analyze.character2": "Character: {p0} / {p1}",
  "health.analyze.persona": "Persona: {p0}",
  "health.analyze.description": "Description",
  "health.analyze.message2": "Message {p0} · {p1}",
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
  "health.depth.historyMessagesTokensBehindThisPosition": "{p0} history messages · {p1}{p2} tokens behind this position.",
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
  "health.regex.regex2": "Regex · {p0}",
  "health.regex.depth": "Depth {p0}",
  "health.regex.depth2": "Depth {p0}–{p1}",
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
  "ui.diff.expandContextUnchangedCharacters": "Expand context · {p0} unchanged characters",
  "ui.diff.sendAReplyToInspectTheCacheDiff": "Send a reply to inspect the cache diff.",
  "ui.diff.connectionModelChanged": "Connection / model changed",
  "ui.diff.before": "Before",
  "ui.diff.after": "After",
  "ui.diff.showWhitespace": "Show whitespace",
  "ui.diff.includeUnchangedMessages": "Include unchanged messages",
  "ui.diff.displayOptions": "Display options",
  "ui.diff.lineBeforeNow": "Line {p0} before, {p1} now",
  "ui.diff.message": "message {p0}{p1}",
  "ui.diff.depth": " · depth {p0}",
  "ui.diff.nextDepth": " · next depth {p0}",
  "ui.diff.added": " · added",
  "ui.diff.removed": " · removed",
  "ui.diff.messageMetadataChanged": "Message metadata changed",
  "ui.diff.loadingDiff": "Loading diff…",
  "ui.diff.loadingChangedMessages": "Loading changed messages…",
  "ui.diff.promptReferenceUnavailableRefreshTheCacheCheck": "Prompt reference unavailable. Refresh the cache check.",
  "ui.diff.unchangedMessages": "{p0} unchanged messages{p1}",
  "ui.diff.included": " included",
  "ui.diff.hidden": " hidden",
  "ui.diff.loading": "Loading…",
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
  "ui.health.message2": "Message {p0} · {p1}",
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
  "ui.health.checkingHealth": "Checking health…",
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
  "ui.health.preparingSimulation": "Preparing simulation…",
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
  "ui.health.diagnosticRequestedByLumiAgent": "Diagnostic requested by LumiAgent…",
  "ui.health.finishingCleanup": "Finishing cleanup…",
  "ui.keep-warm.stop": "Stop",
  "ui.keep-warm.keepCacheWarm": "Keep Cache Warm",
  "ui.keep-warm.off": "Off",
  "ui.keep-warm.stopKeepingCacheWarm": "Stop keeping cache warm",
  "ui.keep-warm.onButCacheMonitoringIsOffSoThereIs": "On, but cache monitoring is off, so there is no prompt to resend",
  "ui.keep-warm.onStartsAfterYourNextReply": "On. Starts after your next reply",
  "ui.keep-warm.keepingCacheWarm": "Keeping cache warm",
  "ui.keep-warm.keepingAnotherChatSCacheWarm": "Keeping another chat's cache warm",
  "ui.keep-warm.ofUsed": "{p0} · {p1} · {p2} of {p3} used",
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
  "ui.timeline.turn": "Turn {p0} · {p1}",
  "ui.timeline.changeStartsHereInsideYourAllowedTail": "Change starts here, inside your allowed tail.",
  "ui.timeline.cacheBreaksHereBecauseThisIsOutsideYourTail": "Cache breaks here. Because this is outside your tail, your entire context is at risk of cache invalidation.",
  "ui.timeline.depthInThePreviousPrompt": "Depth {p0} in the previous prompt",
  "ui.timeline.nextD": "next d{p0}",
  "ui.timeline.depthOnceSent": "Depth {p0} once sent",
  "ui.timeline.promptTimelineFirstMessageToLast": "Prompt timeline, first message to last",
  "ui.timeline.message": "Message {p0}",
  "ui.timeline.openDetails": "Open details",
  "ui.timeline.promptOverview": "Prompt overview",
  "ui.timeline.messages": "{p0} · {p1} messages",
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
  "agent-bridge.aValidIdentifierIsRequired": "올바른 식별자가 필요합니다.",
  "agent-bridge.invalidPageOrMessageIndex": "페이지 또는 메시지 번호가 올바르지 않습니다.",
  "agent-bridge.thisChatIsUnavailableToTheRequestingUser": "요청한 사용자가 이 채팅에 접근할 수 없습니다.",
  "agent-bridge.thisDiagnosticJobExpiredOrBelongsToAnotherUser": "이 진단 작업이 만료되었거나 다른 사용자 또는 브라우저의 작업입니다.",
  "agent-bridge.diagnosticFinished": "진단이 완료되었습니다.",
  "agent-bridge.diagnosticCancelled": "진단이 취소되었습니다.",
  "agent-bridge.chooseAuditOrSimulation": "점검 또는 시뮬레이션을 선택하세요.",
  "agent-bridge.thisDiagnosticCallIDWasAlreadyUsedForA": "이 진단 호출 ID는 이미 다른 요청에 사용되었습니다.",
  "agent-bridge.aDiagnosticIsAlreadyActivePollOrCancelThat": "진단이 이미 진행 중입니다. 먼저 해당 작업의 상태를 확인하거나 취소하세요.",
  "agent-bridge.tooManyCacheDiagnosticsAreActiveTryAgainLater": "실행 중인 캐시 진단이 너무 많습니다. 나중에 다시 시도하세요.",
  "agent-bridge.openLumiverseWithLumiCacheEnabledAndKeepTheBrowser": "진단하려면 Lumiverse에서 LumiCache를 켜고 브라우저 연결을 유지하세요.",
  "agent-bridge.waitingForTheConnectedBrowser": "연결된 브라우저를 기다리는 중입니다.",
  "agent-bridge.theBrowserDidNotAcknowledgeTheDiagnosticReconnectLumiverse": "브라우저가 진단 요청에 응답하지 않았습니다. Lumiverse에 다시 연결한 뒤 재시도하세요.",
  "agent-bridge.thisDiagnosticWasAlreadyClaimedOrCancelled": "이 진단은 이미 다른 세션에서 시작했거나 취소되었습니다.",
  "agent-bridge.preparingTheDiagnostic": "진단을 준비하는 중입니다.",
  "agent-bridge.theDiagnosticTimedOutNativePreviewCleanupMayStill": "진단 시간이 초과되었습니다. 기본 미리보기의 정리가 아직 진행 중일 수 있습니다.",
  "agent-bridge.checkForARemainingLumiCacheSimulationCopyIfSetup": "{p0} 준비 중에 중단되었다면 LumiCache 시뮬레이션 복사본이 남아 있는지 확인하세요.",
  "agent-bridge.thisDiagnosticNoLongerMatchesItsApprovedRequest": "이 진단이 승인된 요청과 더 이상 일치하지 않습니다.",
  "agent-bridge.diagnosticCancelledBeforeSimulationSetup": "시뮬레이션 준비 전에 진단이 취소되었습니다.",
  "agent-bridge.diagnosticCancelledBeforeSubmission": "제출 전에 진단이 취소되었습니다.",
  "agent-bridge.buildingPreview": "미리보기 {p0} 생성 중: {p1}",
  "agent-bridge.cancellingAfterTheCurrentNativePreviewAndCleanup": "현재 기본 미리보기와 정리가 끝나면 취소합니다.",
  "agent-bridge.removingTheTemporaryPresetProfile": "임시 프리셋 프로필을 삭제하는 중입니다.",
  "agent-bridge.theBrowserDidNotConfirmProfileCleanupCheckThe": "브라우저가 프로필 정리를 확인하지 못했습니다. 임시 프리셋 프로필과 보고된 시뮬레이션 복사본을 확인하세요.",
  "agent-bridge.simulationIncomplete": "시뮬레이션이 완료되지 않았습니다.",
  "agent-bridge.theBrowserStoppedBeforeCompletingThisDiagnostic": "진단을 마치기 전에 브라우저가 중단되었습니다.",
  "agent-bridge.onlyLumiAgentMayUseThisBridge": "이 연결은 LumiAgent만 사용할 수 있습니다.",
  "agent-bridge.malformedCacheBridgeRequest": "캐시 연동 요청의 형식이 올바르지 않습니다.",
  "agent-bridge.lumiCache": "LumiCache (한국어)",
  "agent-bridge.cacheDiagnostics": "캐시 진단",
  "agent-bridge.readOnlyCacheReportsAndLivePrefixChecksBy": "채팅 ID로 읽기 전용 캐시 보고서와 실시간 프롬프트 앞부분(프리픽스) 점검 결과를 조회합니다. inspect_cache로 프롬프트 차이를 페이지별로 확인하고, run_cache_diagnostic으로 점검/시뮬레이션을 시작하거나 취소하세요. 진단 결과는 제공자의 캐시 적중을 입증하지 않습니다. 전송 결정은 LumiCache에서 합니다.",
  "agent-bridge.lumiCacheGuide": "LumiCache 사용 안내",
  "agent-bridge.readOnlyCompactLLMDocsListExternalForTopics": "읽기 전용 LLM용 간단 안내입니다. list_external로 주제를 나열하고 read_external에 주제 ID를 전달해 읽으세요. 모니터링, 설정, 상태 점검, 시뮬레이션, 도구와 연동을 다룹니다.",
  "agent-bridge.lumiCacheInspectCacheReadsEvidenceRunCacheDiagnosticStarts": 'LumiCache: inspect_cache는 근거를 읽고, run_cache_diagnostic은 진단을 시작/취소합니다(연결된 브라우저 필요). 안내: list_external(surface_id="lumicache_docs")로 목록을 보고 read_external에 주제 ID를 전달하세요. 프롬프트가 안정적이어도 캐시 적중을 입증하지는 못합니다. 일시 정지된 전송은 사용자만 승인합니다.',
  "agent-bridge.cacheEvidenceIsReadOnlyUseRunCacheDiagnostic": "캐시 근거는 읽기 전용입니다. 새 진단은 run_cache_diagnostic으로 요청하세요.",
  "agent-bridge.unknownLumiCacheSurface": "알 수 없는 LumiCache 영역입니다.",
  "agent-bridge.readALumiCacheGuideTopicWithFieldOmittedOr": "LumiCache 안내를 읽으려면 field를 생략하거나 text로 지정하세요.",
  "agent-bridge.unknownLumiCacheGuideTopicUseListExternalOnLumicache": "알 수 없는 LumiCache 안내 주제입니다. lumicache_docs에서 list_external을 사용하세요.",
  "agent-bridge.readReportOrLiveUseInspectCacheForPaged": "report 또는 live를 읽으세요. 페이지별 차이와 발견 항목은 inspect_cache로 확인하세요.",
  "agent-bridge.unknownLumiCacheBridgeOperation": "알 수 없는 LumiCache 연동 작업입니다.",
  "agent-bridge.thatDiagnosticReportIsNotAvailable": "해당 진단 보고서를 사용할 수 없습니다.",
  "agent-bridge.unknownCacheActionTheBridgeCannotApproveSendsChange": "알 수 없는 캐시 작업입니다. 이 연결로는 전송 승인, 모니터링 변경, 비교 기준 초기화를 할 수 없습니다.",
  "agent-docs.monitoringReviewAndCacheDiffs": "모니터링, 검토와 캐시 차이",
  "agent-docs.lumiCacheChecksAssembledOutgoingPromptPrefixesForCacheRisk": `LumiCache는 조합된 전송 프롬프트의 앞부분(프리픽스)을 검사해 캐시 위험을 확인합니다. 제공자의 캐시 상태를 제어하거나 관찰하지는 않습니다. 이후 호스트/제공자의 변환, 도구, 만료 및 라우팅도 캐시에 영향을 줄 수 있습니다.
화면: 서랍 > LumiCache (한국어) > 상태 점검 | 시뮬레이션 | 캐시 차이. 톱니바퀴로 설정을 엽니다. 기본 전송, 계속 쓰기, 재생성과 스와이프를 모니터링하며 시험 실행은 제외합니다. 첫 성공 응답이 비교 기준을 만듭니다. 성공한 생성만 기준을 갱신하며 중지/실패/취소된 요청은 갱신하지 않습니다. 기준은 사용자/채팅/전송 주체별로 관리됩니다.
캐시 차이는 첫 요청/동일/끝에 추가/캐시 깨짐, 최초 변경 메시지, 일치하는 앞부분, 연결 변경 및 현재 상태를 보여 줍니다. 메시지를 펼쳐 본문/메타데이터 차이를 확인하고, 다음 변경으로 이동하거나 변경 없는 주변 내용, 공백 및 변경 없는 메시지를 표시할 수 있습니다.
‘일시 정지 후 검토’는 허용 범위 밖의 캐시 깨짐을 차단합니다. 전송한 브라우저에서 표시된 기한 전에 ‘그래도 전송’ 또는 ‘전송 취소’를 선택하세요. 창을 닫는 것은 취소가 아닙니다. 연결이 끊겨도 차단은 유지되며, 만료 전에 재연결하거나 채팅을 열어 검토를 복구할 수 있습니다. ‘경고 후 전송’은 차단하지 않고 깨짐 깊이와 다시 캐시할 토큰 수를 알립니다. 연동 확장의 계획된 캐시 깨짐은 경고/일시 정지 모드에서 이를 처음 확인한 전송에 성공 알림을 표시합니다. ‘끄기’는 모니터링과 일관성 유지를 위한 재작성을 건너뜁니다. 제공자가 캐시 사용량을 보고할 때, 이전 응답에서 남긴 캐시 토큰보다 읽은 양이 뚜렷하게 적으면 응답 후 캐시 미스 알림을 표시합니다. 원인 후보는 프롬프트 변경, 모델 변경 또는 프롬프트가 그대로일 때의 만료입니다. 재시작 후 첫 응답은 비교할 사용량이 없으며, Google 직접 연결은 캐시 수치를 전달하는 Lumiverse 빌드가 필요합니다.
톱니바퀴의 ‘비교 기준 초기화’는 채팅의 기본 전송과 CAT 비교 기준을 지웁니다. 다음 성공한 요청부터 새로 시작합니다. 진행 중인 생성은 먼저 완료하거나 중지하세요. LumiAgent는 일시 정지된 전송을 결정하거나 비교 기준을 초기화하거나 설정을 바꿀 수 없습니다.`,
  "agent-docs.settingsMutableTailAndForcedConsistency": "설정, 변경 허용 끝부분과 일관성 강제 유지",
  "agent-docs.settingsArePerUserEditTheGearPanelThen": `설정은 사용자별입니다. 톱니바퀴 패널에서 편집한 뒤 ‘설정 저장’을 누르세요. 기본값: mode=warn, acceptableDepth=빈칸(2 사용), acceptableTokens=null, forceConsistency=false, overflowPlacement=end, refreshEnabled=true, refreshEvery=20, autoRefreshEnabled=false, autoRefreshMinutes=10, autoRefreshLimit=3, cacheTtl=true.
변경 허용 끝부분: acceptableDepth는 최근 메시지부터 대화 기록 수를 셉니다. 0은 변경을 허용하지 않으며 빈칸은 기본값 2를 사용합니다. 대화 기록 토큰 한도는 Lumiverse 토크나이저로 끝부분을 제한하며 추정치일 수 있습니다. 빈칸이면 토큰은 고려하지 않습니다. 두 제한이 있으면 함께 적용합니다. 맨 앞의 지시문은 끝부분에 포함되지 않습니다. 끝부분에서 시작되는 수정, 스와이프, 삭제는 허용됩니다. 연결/모델/전송 경로 변경은 여전히 캐시 깨짐입니다.
‘캐시 일관성 강제 유지’는 이전에 전송한 보호 대상 앞부분, 지시문/로어와 기존 대화 내용을 복원하며 새로 추가된 기록은 유지합니다. 범위 밖의 새 삽입 내용은 마지막 메시지 뒤(end) 또는 허용 경계(boundary)로 옮깁니다. 수정/스와이프로 전송 텍스트가 바뀐 메시지부터 이후 내용은 고정을 해제하고 그보다 오래된 메시지만 고정합니다. 오래된 기록에 고정 지시문이 남을 수 있습니다. 원본 메시지 ID와 인덱스가 필요하며 다른 확장이 제거하면 실패할 수 있습니다. 컨텍스트 한도는 계속 적용됩니다.
‘예약된 캐시 깨짐 허용’은 refreshEvery회 성공 응답 후 현재 내용을 받아들이고 다음 성공 시 새 기준을 만듭니다. 고정한 내용을 해제하는 기능이므로 일관성 강제 유지에서만 작동합니다. 켜진 LumiBooks 캐시 친화 모드나 메모리 라이브러리·세계 보관소의 유효한 epoch가 있으면 타이머를 대신합니다. 연결 변경은 여전히 일반 검토가 필요합니다. ‘비교 기준 초기화’는 다음 성공 전송에 현재 내용을 적용합니다.
‘캐시 유지’(autoRefreshEnabled)는 사용자가 마지막으로 전송한 채팅의 마지막 성공 프롬프트를 최소 출력으로 autoRefreshMinutes분마다, 응답당 최대 autoRefreshLimit회 다시 보냅니다. 매번 요금이 발생합니다. 입력창 서랍이나 설정에서 켜고 끌 수 있습니다. 실행 중에는 입력창 위에 회전 표시와 기능을 끄는 ‘중지’ 버튼이 나타납니다. 새 응답은 횟수를 다시 시작하고 메시지 삭제는 현재 실행을 중지합니다. 캐시 미스, 오류 또는 모델 변경 시에도 중지합니다. 모니터링이 켜져 있어야 하며 기본 도구 사용은 재현할 수 없습니다.
상태 점검 분류 필터(risk/issue/depth)는 표시만 바꾸며 전송 정책에는 영향을 주지 않습니다.`,
  "agent-docs.healthFindingsAndCacheFriendlyEdits": "상태 점검 결과와 캐시 친화적 수정",
  "agent-docs.healthAutomaticallyRechecksTheActiveChatConnectionAfterRelevant": `상태 점검은 관련 설정/내용이 바뀌거나 생성이 끝나면 활성 채팅/연결을 자동으로 다시 검사합니다. ‘새로고침’으로 재실행할 수 있습니다. 생성, 검토 또는 시뮬레이션 중에는 기다립니다. 적용된 프리셋 블록, 켜진 월드 정보, 캐릭터/페르소나 텍스트, 포함된 대화 기록, 프롬프트 정규식과 구성 선택/필터를 검사하고, 기본 조합 미리보기로 잘림과 깊이 근거를 확인합니다.
발견 항목에는 소스/그룹/항목, 근거, 설명과 제안이 있습니다. ‘문제’는 알려진 변경 동작, ‘위험’은 실행 시점의 값에 따른 동작입니다. ‘변수에 따라 변경’은 변수나 프리셋 설정({{var::name}})을 확인하지만 스스로 바뀌는 징후가 없는 조건문입니다. 값을 바꾸기 전까지 안정적이며 종속 텍스트를 위험으로 분류하지 않습니다. {{char}}, {{scenario}}, {{description}}, {{groupCardMode}} 같은 고정값은 표시하지 않습니다. 단, 카드 교체 모드의 그룹 채팅에서는 선택된 캐릭터에 따라 카드 필드가 바뀝니다. ‘깊이에 따라 변경’은 대화 기록 안의 삽입 위치를 깊이/토큰 한도와 비교합니다. 그룹과 항목을 펼치고 분류 버튼으로 필터링하세요. 알 수 없음/불완전/누락은 검사 범위의 한계이며 문제가 없다는 뜻이 아닙니다.
캐시 유효 시간은 상단에 고정합니다. Anthropic 또는 NanoGPT Claude의 5분 유효 시간은 문제로 표시하며 연결 설정에서 수정합니다. 다른 짧은 유효 시간 제공자는 cacheTtl로 설정하지 않는 한 위험으로 표시합니다. 캐시 유지 간격은 유효 시간보다 짧아야 합니다.
흔한 원인: 무작위/시간/대화 의존 매크로와 조건, 키워드/벡터 로어 활성화, 이동하는 깊이 삽입, 이전 텍스트를 바꾸는 정규식, 구성 변환, 기록 잘림이나 고정 내용의 예산 초과, 연결/모델 변경. 캐시 친화적 메모리 관리가 없는 것으로 확인되면 LumiBooks를 권장합니다. 저장된 제공자 메타데이터에 캐시 읽기/쓰기 사용량이 있으면 예측 위험과 별도로 표시합니다.
캐시 친화적으로 수정하려면 해당 소스를 확인하고, 안정적인 지시문/로어는 앞에, 바뀌는 지시는 허용된 끝부분에 두세요. 이전 기록의 재작성을 피하고 늘어날 공간을 남기세요. 상시 로어는 활성화 변동을 막지만 컨텍스트와 월드 정보 예산을 소비합니다. 다시 점검하고 시뮬레이션한 뒤 실제 전송 차이를 확인하세요. 깨끗한 점검이나 안정적인 미리보기도 미래의 안정성이나 캐시 적중을 보장하지 않습니다. 이 연동은 근거만 제공하며 프리셋, 로어, 채팅 또는 정책을 편집하지 않습니다.`,
  "agent-docs.futurePastPreviewsCancellationAndCleanup": "미래/과거 미리보기, 취소와 정리",
  "agent-docs.simulationSimulateCachingRequiresACharacterBackedChatAnd": `시뮬레이션 > ‘캐시 시뮬레이션’은 캐릭터 채팅이 필요하며 일회용 채팅 복사본과 임시 프리셋 프로필을 만듭니다. 현재 구현의 이후 턴은 기준, 같은 입력으로 재생성, 새 턴을 비교합니다. 이전의 완료된 턴도 현재 설정으로 재구성합니다. ‘이후 턴’/‘이전 턴’에서 단계를 선택하면 차이, 변경 소스, 잘림, 테스트 입력과 사용 가능한 저장 원본 프롬프트/캐시 사용량을 확인할 수 있습니다. 실행 상세에는 한계가 표시되며 ‘다시 실행’으로 새로 테스트합니다.
채팅 모델에 생성 요청을 보내지는 않지만 설정된 검색/임베딩과 프롬프트 확장은 실행될 수 있습니다. 원본 대화는 보존합니다. 복사본은 다른 ID를 사용하고 메시지 소유 오디오 첨부와 채팅 메모리 인덱스는 제외하며 스와이프별 변수 상태를 되돌리지 않습니다. 시험 실행은 실제 턴처럼 영구 변수나 유지/재사용 대기 상태를 진행시키지 않습니다. 로어 검사는 부분적이며 가상 응답은 자리표시자입니다. 과거 미리보기는 당시 설정/상태를 재현하지 않습니다.
Lumiverse 연결을 유지하고 정리가 끝날 때까지 기다리세요. ‘취소’는 현재 미리보기와 정리 후 중지하며 실제 전송은 취소하지 않습니다. 실패/미완료 보고서와 cleanupError는 성공한 실행이 아닙니다. scratchChatId나 임시 프리셋 프로필이 남으면 보고된 복사본을 확인하고 화면에서 해당 진단용 항목을 삭제하세요. 원본 채팅은 삭제하지 마세요. 진단은 LumiAgent 작업실의 실행 취소 대상이 아니며 보고서/작업/참조는 만료되거나 제거될 수 있습니다.`,
  "agent-docs.lumiAgentToolsAndBoundedEvidenceWorkflow": "LumiAgent 도구와 필요한 근거 확인 절차",
  "agent-docs.readOnlyTheNeededTopicListExternalSurfaceId": `필요한 주제만 읽으세요. list_external(surface_id="lumicache_docs") 후 read_external(surface_id="lumicache_docs",item_id=<id>)를 사용합니다. field는 생략하거나 "text"로 지정합니다. 안내에는 선택된 캐릭터/채팅이 필요하지 않습니다.
inspect_cache(action="live"|"report",chat_id)는 현재 점검/비교 기준 참조 또는 최근 점검/시뮬레이션을 읽습니다. 고정된 채팅이 있을 때만 chat_id를 생략할 수 있습니다. run_cache_diagnostic(action="audit"|"simulation",chat_id,connection_id?)는 백그라운드 작업을 시작합니다. connection_id는 검사할 채팅 모델입니다. LumiCache가 켜져 있고 Lumiverse 브라우저가 연결되어 있어야 합니다. 사용자당 하나의 진단만 실행합니다. 시뮬레이션에는 일반 변경 승인이 적용됩니다.
반환된 pollAfterMs 간격을 지켜 inspect_cache(action="job",job_id=<반환된 ID>)로 상태를 확인합니다. completed이면 inspect_cache(action="report",chat_id)를 읽습니다. 취소는 run_cache_diagnostic(action="cancel",job_id)로 요청하고 정리를 포함해 completed/failed/cancelled가 될 때까지 확인합니다. 보고서는 최대 30개 항목을 반환합니다. inspect_cache(action="findings",chat_id,kind="audit"|"simulation",cursor=<반환된 nextFindingsCursor/nextCursor>)로 이어서 읽습니다.
차이 확인: 반환된 스냅샷 참조로 inspect_cache(action="diff_list",before?,after,cursor?,include_unchanged?)를 사용합니다. 반환된 0부터 시작하는 메시지 인덱스로 diff_open(before?,after,old_index?,new_index?,part="body"|"header")을 호출합니다. diff_page(diff_id=<반환된 ID>,cursor=<page.next>,fold=<반환된 fold ID>?)는 최대 20행을 읽습니다. 한 프롬프트만 보려면 before를 생략하세요. 반환된 ID/커서로 필요한 페이지만 읽으세요. 참조가 만료되면 새로운 live/report 근거를 얻거나 재실행해야 합니다.
대체 읽기 전용 영역 lumicache_reports는 보관된 채팅을 나열합니다. read_external(item_id=<채팅 ID>,field="report"|"live")로 읽습니다. 이 연결에서는 쓰기, 모니터링 변경, 기준 초기화와 전송 승인을 할 수 없습니다.`,
  "agent-docs.lumiBooksCATAndTroubleshooting": "LumiBooks, CAT 연동과 문제 해결",
  "agent-docs.lumiBooksCacheFriendlyModeChecksLumicacheStatusAChanged": "LumiCache는 lumi_books_ko.cache_mode.<hexUser>를 먼저 읽고 lumi_books.cache_mode.<hexUser>도 확인합니다. cacheFriendly=true인 모드를 우선하며 둘 다 켜져 있으면 한국어판을 선택합니다. 선택한 게시자의 cache_epoch.<chatId>와 codexEnabled 상태를 함께 사용합니다. LumiBooks 모드와 관계없이 anon_memory_lv.cache_epoch.<chatId> 및 anon_world_lv.cache_epoch.<chatId>의 문자열 epoch도 합칩니다. 아직 등록되지 않은 선택적 엔드포인트나 올바르지 않은 epoch 값은 무시합니다. 그 밖의 RPC 오류는 전송을 임의로 승인하지 않도록 그대로 전달합니다. 게시자와 값을 묶어 일정한 순서의 계획된 캐시 깨짐 키를 만듭니다. 키가 바뀌면 검토하거나 이전 내용을 복원하지 않고 새 프롬프트 앞부분(프리픽스)을 받아들이며, 응답이 성공한 경우에만 비교 기준을 갱신합니다. 연결/모델 변경은 여전히 일반 검토를 거칩니다. 켜진 LumiBooks 모드와 유효한 메모리·세계 보관소 epoch가 모두 없으면 키는 null이며 주기적 갱신이 다시 적용됩니다. 원본 LumiBooks만 사용하는 경우에는 저장된 비교 기준과 호환되도록 기존 키 형식을 유지합니다. 한국어판은 lumicache_ko.status를 게시하므로 LumiBooks 한국어판도 lumicache.status와 함께 이를 확인해야 감지할 수 있습니다. LumiAgent 식별자는 lumiagent, CAT는 another_one을 유지하며 존재하지 않는 한국어판 호출자는 추가하지 않습니다.\nCAT는 기본 인터셉터 밖에서 병렬 스와이프 요청을 보냅니다. 연동 시 각 최종 프롬프트를 먼저 LumiCache에 제출합니다. CAT 프로필마다 기본 전송과 별도의 기준이 있으며 완료된 스와이프만 갱신합니다. 검토는 프로필 하나씩 진행합니다. 캐시 차이는 대기 중인 검토를 우선 표시하며, 없으면 최근 검사 프롬프트를 보여 줍니다. CAT에도 정책과 일관성 강제 유지가 적용됩니다.\n비교 없음: 모니터링을 켜고 응답을 성공적으로 완료하세요. 진단 브라우저 없음: LumiCache를 켠 Lumiverse를 열고 연결을 유지하세요. 연동 불가: 설치/활성화된 확장과 호스트가 보고한 권한을 확인하세요. 진단 실행 중: 해당 작업을 확인/취소한 뒤 시작하세요. 차이 만료: 오래된 참조 대신 근거를 새로고침하세요. 검토 만료는 요청을 취소하므로 다시 전송해 검토하세요. 원본 ID/인덱스 없음: 변환 확장에서 메타데이터를 보존하거나 해당 프롬프트의 일관성 강제 유지를 끄세요. 컨텍스트 잘림: 고정 내용과 기록 부담을 줄이세요. 일관성 유지는 모델의 컨텍스트 한도를 넘길 수 없습니다. 프롬프트가 안정적인 것은 위험이 낮다는 근거이며 제공자의 캐시 적중을 입증하지는 않습니다.",
  "auto-refresh.theChatSModelChangedSoItsCachedPrompt": "채팅 모델이 변경되어 기존 캐시 프롬프트를 더 이상 사용할 수 없습니다.",
  "auto-refresh.theLastRefreshMissedTheCacheSoFurtherRefreshes": "마지막 갱신에서 캐시를 사용하지 못해 추가 갱신을 중단합니다. 간격을 줄여 보세요. 이 채팅에 갱신으로 재현할 수 없는 도구가 사용되었을 수도 있습니다.",
  "auto-refresh.readCachedTokens": " 캐시에서 {p0}토큰을 읽었습니다.",
  "auto-refresh.cacheKeptWarmOf": "캐시 유지 완료 ({p1}회 중 {p0}회)",
  "auto-refresh.keptThisChatSPromptCached": "이 채팅의 프롬프트 캐시를 유지했습니다.{p0}",
  "auto-refresh.keepCacheWarmStopped": "캐시 유지 중지됨",
  "backend.invalidLumiCacheRequest": "LumiCache 요청이 올바르지 않습니다.",
  "backend.lumiCacheRequiresALumiverseBuildWithBoundInterceptorContext": "LumiCache에는 인터셉터 컨텍스트가 연결된 Lumiverse 빌드가 필요합니다.",
  "backend.lumiCacheRequiresALumiverseBuildWithSpindleUUIDSupport": "LumiCache에는 Spindle UUID를 지원하는 Lumiverse 빌드가 필요합니다.",
  "backend.invalidKeepCacheWarmRequest": "캐시 유지 요청이 올바르지 않습니다.",
  "backend.invalidReviewDecision": "검토 결정이 올바르지 않습니다.",
  "backend.unknownLumiCacheOperation": "알 수 없는 LumiCache 작업입니다.",
  "cache-ttl.kimiK3AndK31ProOnMoonshot1": "Moonshot의 Kimi K3 및 K3.1 Pro(1시간), OpenAI의 GPT-4.1, GPT-5, GPT-5.1, GPT-5.2, GPT-5.4, GPT-5.5(24시간)",
  "cache-ttl.about1520MinutesForGemini4Argon": "Gemini 4 Argon은 약 15~20분",
  "cache-ttl.about35MinutesOnAverageButItVaries": "평균 약 3~5분이나 달라질 수 있음",
  "cache-ttl.530MinutesInOneIndependentTest": "한 독립 테스트에서는 5~30분",
  "cache-ttl.30Minutes": "30분",
  "cache-ttl.usually510MinutesSometimesUpToAnHour": "보통 5~10분, 때로는 최대 1시간",
  "cache-ttl.keepCacheWarmInLumiCacheSettings": "LumiCache 설정의 ‘캐시 유지’",
  "cache-ttl.connection": "연결",
  "cache-ttl.thisConnectionHasOnlyA5MinuteCacheTimeout": "이 연결의 캐시 유효 시간은 5분뿐입니다. Lumiverse가 연결 설정에서 결정하므로 LumiCache에서 바꿀 수 없습니다.",
  "cache-ttl.orTurnOnWithAnIntervalUnder5Minutes": " 또는 {p0}를 켜고 간격을 5분 미만으로 설정하세요.",
  "cache-ttl.cacheLasts5Minutes": "!!! 캐시 유효 시간: 5분",
  "cache-ttl.openThisConnectionSSettingsAndSetPromptCache": "이 연결의 설정에서 프롬프트 캐시 TTL을 1h로 설정하세요.{p0}",
  "cache-ttl.cacheLasts5Minutes2": "캐시 유효 시간: 5분",
  "cache-ttl.openThisConnectionSSettingsAndSetTheCache": "이 연결의 설정을 열고{p0} 캐시 TTL을 1h로 설정하세요.{p1}",
  "cache-ttl.turnOnCaching": " 캐시를 켠 뒤",
  "cache-ttl.cacheMayExpireBetweenReplies": "응답 사이에 캐시가 만료될 수 있습니다",
  "cache-ttl.controlsTheHowLongYourCacheIsValidFor": "{p0}에서 캐시 유효 시간을 정하며, 변경을 허용하지 않습니다.{p1}",
  "cache-ttl.reportedLifetime": " 알려진 유효 시간: {p0}.",
  "cache-ttl.keepCacheWarmIsOnAndWarmingEveryMinutes": "캐시 유지가 켜져 있으며 {p0}분마다 갱신합니다. 정상 작동하려면 제공자와 모델의 캐시 유효 시간이 {p1}분보다 길어야 합니다. 보통 Google 검색으로 확인할 수 있습니다.",
  "cache-ttl.ifYouWantToPreventCacheTimeoutsForTurn": "{p0}의 캐시 만료를 방지하려면 {p1}를 켜세요. Google에서 제공자와 모델의 캐시 유효 시간을 확인하고 그보다 짧게 유지 간격을 설정하세요.",
  "cache-ttl.lumiCacheIsnTSettingYourCacheLifetime": "LumiCache가 캐시 유효 시간을 설정하지 않고 있습니다",
  "cache-ttl.canKeepYourCacheLongerIfLumiCacheAsksBut": "{p0}에서는 LumiCache의 요청으로 캐시를 더 오래 보관할 수 있지만, ‘긴 캐시 유효 시간 설정’이 꺼져 있습니다.",
  "cache-ttl.turnThisOnInTheLumiCacheSettings": "LumiCache 설정에서 이 기능을 켜세요.",
  "cache-ttl.checkYourCacheLifetime": "캐시 유효 시간을 확인하세요",
  "cache-ttl.lumiCacheDoesnTKnowHowThisProviderCachesCache": "이 제공자의 캐시 방식을 LumiCache가 알 수 없습니다. 캐시 유효 시간은 마지막 요청 이후 제공자가 캐시를 삭제하기 전까지 보관하는 시간입니다. 너무 짧으면 메시지 사이에 잠시 쉬는 동안 캐시가 만료됩니다.",
  "cache-ttl.ifNeededSetTheCacheLifetimeHighEnoughIn": "필요하다면 프리셋의 사용자 지정 요청 본문에서 캐시 유효 시간을 충분히 길게 설정하세요. 제공자가 이를 지원하지 않으면 {p0}를 켜세요.",
  "cat-bridge.unauthorizedLumiCacheCaller": "허용되지 않은 LumiCache 호출자입니다.",
  "cat-bridge.invalidCATCacheRequest": "CAT 캐시 요청이 올바르지 않습니다.",
  "compare.lumiCacheCannotInspectPromptsLargerThan32MillionCharacters": "LumiCache는 3,200만 자를 넘는 프롬프트를 검사할 수 없습니다. 이 요청을 전송하려면 LumiCache 모니터링을 끄세요.",
  "compare.unresolvedConnection": "확인되지 않은 연결",
  "compare.firstRequestABaselineWillBeKeptAfterGeneration": "첫 요청입니다. 생성이 성공적으로 끝나면 비교 기준을 저장합니다.",
  "compare.theConnectionModelOrConnectionConfigurationChanged": "연결, 모델 또는 연결 설정이 변경되었습니다.",
  "compare.thePreviousPromptPrefixChangesAtMessage": "이전 프롬프트 앞부분(프리픽스)이 {p0}번째 메시지({p1})에서 달라집니다.",
  "compare.thePreviousPromptPrefixIsUnchangedNewContentFollows": "이전 프롬프트 앞부분(프리픽스)은 그대로이며 뒤에 새 내용이 추가되었습니다.",
  "compare.theAssembledPromptIsUnchanged": "조합된 프롬프트가 그대로입니다.",
  "consistency.thePromptExceedsLumiCacheSRetentionLimitResetThe": "프롬프트가 LumiCache의 보관 한도를 초과했습니다. 비교 기준을 초기화하거나 모니터링을 끄세요.",
  "consistency.theHostTokenCounterIsUnavailableLeaveTheToken": "호스트의 토큰 계산기를 사용할 수 없습니다. 메시지 깊이를 사용하려면 토큰 한도를 비워 두세요.",
  "consistency.theHostReturnedAnInvalidTokenCount": "호스트가 올바르지 않은 토큰 수를 반환했습니다.",
  "consistency.forceCacheConsistencyNeedsSourceMessageIDsDisableIt": "캐시 일관성 강제 유지에는 원본 메시지 ID가 필요합니다. 다른 확장이 대화 기록의 식별 정보를 제거한 프롬프트에서는 이 기능을 끄세요.",
  "consistency.forceCacheConsistencyCannotOrderNewHistoryWithoutSource": "원본 인덱스가 없어 캐시 일관성 강제 유지가 새 대화 기록의 순서를 정할 수 없습니다.",
  "diff-engine.thisMessageExceedsTwoMillionDisplayFragmentsSplitIt": "이 메시지는 표시 조각 200만 개를 초과합니다. 차이를 확인하려면 프롬프트 메시지를 더 작게 나누세요.",
  "diff-engine.thisLargeChangedRegionIsShownAsAReplacement": "상세 비교의 작업 한도에 도달해 이 큰 변경 영역을 통째로 교체된 것으로 표시합니다. 모든 텍스트는 페이지별로 확인할 수 있으며, 이 영역에서 바뀌지 않은 텍스트가 양쪽에 나타날 수 있습니다.",
  "diff-engine.invalidDiffPageSize": "차이 페이지 크기가 올바르지 않습니다.",
  "diff-engine.invalidDiffPage": "차이 페이지가 올바르지 않습니다.",
  "diff-engine.thisContextSectionIsUnavailable": "이 주변 내용 구간을 사용할 수 없습니다.",
  "diff-engine.thisDiffPageIsOutsideTheAvailableRange": "차이 페이지가 사용 가능한 범위를 벗어났습니다.",
  "frontend.lumiCache": "LumiCache (한국어)",
  "frontend.cache": "캐시",
  "frontend.cacheHealthAndPromptDiffs": "캐시 상태 점검과 프롬프트 앞부분(프리픽스) 변경 비교",
  "frontend.health": "상태 점검",
  "frontend.simulation": "시뮬레이션",
  "frontend.cacheDiff": "캐시 차이",
  "frontend.cacheSettings": "캐시 설정",
  "frontend.resetComparison": "비교 기준 초기화",
  "frontend.useTheNextSuccessfulRequestAsANewBaseline": "다음 성공한 요청을 새 비교 기준으로 사용합니다",
  "frontend.withinYourTailTolerance": "끝부분의 변경 허용 범위 내",
  "frontend.priorPromptContentRestored": "이전 프롬프트 내용 복원됨",
  "frontend.scheduledRefresh": "예약 갱신",
  "frontend.startingAFrozenBaseline": "고정할 비교 기준 설정 중",
  "frontend.restored": "{p0}개 복원",
  "frontend.moved": "{p0}개 이동",
  "frontend.estimatedTokens": "추정 토큰 수",
  "frontend.sendingIsPaused": "전송이 일시 정지되었습니다",
  "frontend.awaitingReviewInTheSendingBrowser": "전송을 시작한 브라우저에서 검토 대기 중",
  "frontend.connectionOrModelChanged": "연결 또는 모델 변경됨",
  "frontend.ofThePreviousPrefixMatches": "이전 프롬프트 앞부분(프리픽스)의 {p0}% 일치",
  "frontend.matchingCharactersUnchangedMessages": "일치하는 문자 {p0}자 · 변경 없는 메시지 {p1}개",
  "frontend.connectionChangeAndText": "연결 변경 및 텍스트",
  "frontend.allChangesAsText": "모든 변경을 텍스트로 보기",
  "frontend.cancelSend": "전송 취소",
  "frontend.sendAnyway": "그래도 전송",
  "frontend.reviewBy": "검토 기한: {p0}",
  "frontend.useTheBrowserSessionThatStartedThisRequest": "이 요청을 시작한 브라우저 세션에서 검토하세요.",
  "frontend.loading": "불러오는 중…",
  "frontend.monitoringIsOff": "모니터링 꺼짐",
  "frontend.readyForCacheComparison": "캐시 비교 준비 완료",
  "frontend.openAChat": "채팅을 여세요",
  "frontend.sendAReplyToInspectTheCacheDiff": "응답을 생성하면 캐시 차이를 확인할 수 있습니다.",
  "frontend.openAChatToInspectItsCacheDiff": "캐시 차이를 확인하려면 채팅을 여세요.",
  "frontend.cacheKeptPromptUnchanged": "캐시 유지: 프롬프트 변경 없음",
  "frontend.cacheKeptOnlyNewTextAtTheEnd": "캐시 유지: 끝에 새 텍스트만 추가됨",
  "frontend.cacheBreaksConnectionOrModelChanged": "캐시 깨짐: 연결 또는 모델 변경",
  "frontend.changesInsideYourAllowedTail": "허용된 끝부분 내 변경",
  "frontend.cacheBreaks": "캐시 깨짐",
  "frontend.cacheBreaksAtMessage": "{p0}번째 메시지에서 캐시 깨짐",
  "frontend.waitingForYourReview": "검토 대기 중",
  "frontend.generating": "생성 중…",
  "frontend.replyFinished": "응답 완료",
  "frontend.sendCancelled": "전송 취소됨",
  "frontend.generationStopped": "생성 중지됨",
  "frontend.refreshCacheDiff": "캐시 차이 새로고침",
  "frontend.reviewPromptChanges": "프롬프트 변경 검토",
  "frontend.connectionLostPausedSendsRemainBlocked": "연결이 끊겼습니다. 일시 정지된 전송은 계속 차단됩니다.",
  "guard.lumiCacheSActivePromptMemoryIsFullFinishOr": "LumiCache의 활성 프롬프트 메모리가 가득 찼습니다. 다른 생성을 완료하거나 중지한 뒤 다시 시도하세요.",
  "guard.lumiCacheIsInspectingTooManyChatsFinishAPending": "LumiCache가 검사 중인 채팅이 너무 많습니다. 먼저 대기 중인 생성을 마치세요.",
  "guard.finishOrStopThisGenerationBeforeClearingItsBaseline": "이 생성을 완료하거나 중지한 뒤 비교 기준을 초기화하세요.",
  "guard.thisReviewExpiredOrBelongsToAnotherBrowserSession": "이 검토가 만료되었거나 다른 브라우저 세션의 검토입니다.",
  "guard.lumiCacheIsAlreadyInspectingAGenerationInThisChat": "LumiCache가 이 채팅의 생성을 이미 검사 중입니다. 끝날 때까지 기다리거나 먼저 중지하세요.",
  "guard.lumiCacheCancelledThisRequestBeforeSending": "LumiCache가 전송 전에 이 요청을 취소했습니다.",
  "guard.generationStoppedWhileReviewingThePrompt": "프롬프트 검토 중에 생성이 중지되었습니다.",
  "guard.lumiCacheReviewExpiredRetrySendingToReviewItAgain": "LumiCache 검토 시간이 만료되었습니다. 다시 전송해 검토하세요.",
  "guard.cacheHasBeenBrokenAtDepth": "깊이 {p0}에서 캐시 깨짐!",
  "guard.tokensWillBeRecached": "{p0}토큰을 다시 캐시합니다 💸.",
  "guard.gracefullyReCachingTokens": "{p0}토큰을 새로 캐시합니다 💖.",
  "guard.theModelOrConnectionChanged": "모델 또는 연결이 변경되었습니다.",
  "guard.thePromptChangedAtDepth": "깊이 {p0}에서 프롬프트가 변경되었습니다.",
  "guard.thePromptDidnTChangeSoTheCacheLikely": "프롬프트가 바뀌지 않았으므로 캐시가 만료된 것으로 보입니다.",
  "guard.cacheMissTokens": "캐시 미스: {p0}토큰",
  "guard.theProviderReadOfCachedTokens": "제공자가 캐시된 {p1}토큰 중 {p0}토큰을 읽었습니다. {p2}",
  "health.analyze.context": "컨텍스트",
  "health.analyze.turnOnCacheFriendlyModeInLumiBooksToKeep": "대화 기록이 넘치지 않도록 LumiBooks에서 캐시 친화 모드를 켜세요.",
  "health.analyze.promptExceedsTheContextBudget": "프롬프트가 컨텍스트 예산을 초과했습니다",
  "health.analyze.fixedPromptTokensInputBudget": "고정 프롬프트: {p0}토큰. 입력 예산: {p1}토큰.",
  "health.analyze.historyIsBeingClipped": "대화 기록이 잘리고 있습니다",
  "health.analyze.earlierMessagesAreExcludedFromThePrompt": "이전 메시지 {p0}개가 프롬프트에서 제외됩니다.",
  "health.analyze.contextIsFull": "컨텍스트가 가득 찼습니다",
  "health.analyze.thereIsNoRoomForAnotherTurnWithoutClipping": "대화 기록을 자르지 않고는 다음 턴을 추가할 공간이 없습니다.",
  "health.analyze.presetBlock": "프리셋 블록 “{p0}”",
  "health.analyze.forSomeGenerationTypes": "일부 생성 유형에서",
  "health.analyze.loreEntry": "로어 항목 “{p0}”",
  "health.analyze.whenItActivates": "활성화될 때",
  "health.analyze.regex": "정규식 “{p0}”",
  "health.analyze.whenItMatches": "일치할 때",
  "health.analyze.character": "캐릭터 {p0}",
  "health.analyze.message": "메시지 {p0}",
  "health.analyze.writesAChangingValueToSoAnythingCheckingOr": "{p0}에서 “{p1}”에 변하는 값을 기록하므로, 이 값을 확인하거나 읽는 내용도 바뀔 수 있습니다.",
  "health.analyze.onlyRunsAndItSetsSoAnythingCheckingOr": "{p0}은(는) {p1}에만 실행되어 “{p2}”을(를) 설정하므로, 이 값을 확인하거나 읽는 내용도 바뀔 수 있습니다.",
  "health.analyze.to": "{p0}(“{p1}”로 설정)",
  "health.analyze.preset": "프리셋: {p0} / {p1}",
  "health.analyze.preset2": "프리셋 · {p0}",
  "health.analyze.depth": "깊이 {p0}",
  "health.analyze.thisInstructionFollowsItsConfiguredPositionInChatHistory": "이 지시문은 대화 기록에서 설정된 위치를 따라 이동합니다.",
  "health.analyze.comparedWithYourAcceptableDepthAndOptionalHistoryToken": "허용 깊이 및 선택적으로 설정한 대화 기록 토큰 한도와 비교합니다.",
  "health.analyze.lore": "{p0} 로어: {p1} / {p2}",
  "health.analyze.vectorActivation": "벡터 기반 활성화",
  "health.analyze.keywordActivation": "키워드 기반 활성화",
  "health.analyze.thisEntryEntersOrLeavesThePromptAsVector": "벡터 검색 결과가 달라지면 이 항목이 프롬프트에 들어오거나 빠집니다.",
  "health.analyze.thisEntryEntersOrLeavesThePromptAsKeyword": "키워드 일치 결과가 달라지면 이 항목이 프롬프트에 들어오거나 빠집니다.",
  "health.analyze.useConstantActivationForLoreThatShouldStayIn": "캐시할 프롬프트 앞부분(프리픽스)에 유지할 로어는 상시 활성화로 설정하세요.",
  "health.analyze.activationChance": "활성화 확률: {p0}%",
  "health.analyze.worldInfo": "월드 정보 · {p0}",
  "health.analyze.thisLoreEntryFollowsItsConfiguredPositionInChat": "이 로어 항목은 대화 기록에서 설정된 위치를 따라 이동합니다.",
  "health.analyze.postHistoryInstructions": "대화 기록 뒤 지시문",
  "health.analyze.character2": "캐릭터: {p0} / {p1}",
  "health.analyze.persona": "페르소나: {p0}",
  "health.analyze.description": "설명",
  "health.analyze.message2": "메시지 {p0} · {p1}",
  "health.analyze.you": "사용자",
  "health.analyze.assistant": "어시스턴트",
  "health.analyze.history": "대화 기록: {p0}",
  "health.analyze.literalDataNeedsRuntimeInspection": "리터럴 데이터는 실행 시 확인이 필요합니다",
  "health.analyze.thisMessageExceedsTheLiteralDataInspectionBudget": "이 메시지는 리터럴 데이터 검사 한도를 초과합니다.",
  "health.analyze.inspectItsAssembledOutputInSimulationOrTheCache": "시뮬레이션 또는 캐시 차이에서 조합된 출력을 확인하세요.",
  "health.analyze.promptCachingIsOff": "프롬프트 캐시가 꺼져 있습니다",
  "health.analyze.connection": "연결",
  "health.analyze.cachingIsDisabledForThisAnthropicConnection": "이 Anthropic 연결에서 캐시가 비활성화되어 있습니다.",
  "health.analyze.enablePromptCachingInItsConnectionSettings": "연결 설정에서 프롬프트 캐시를 켜세요.",
  "health.analyze.loreBudget": "로어 예산",
  "health.analyze.activatedLoreExceedsItsBudget": "활성화된 로어가 예산을 초과합니다",
  "health.analyze.activatedEntriesWereExcluded": "활성화된 항목 {p0}개가 제외되었습니다.",
  "health.analyze.reviewTheWorldInfoTokenBudgetAndCompetingEntries": "월드 정보 토큰 예산과 경쟁하는 항목들을 확인하세요.",
  "health.analyze.noPreset": "프리셋 없음",
  "health.composition.narrativeStyles": "서사 스타일",
  "health.composition.loomUtilities": "Loom 유틸리티",
  "health.composition.retrofits": "개조",
  "health.composition.loomItem": "Loom 항목",
  "health.composition.compose": "구성",
  "health.composition.composeSettingsUnavailable": "구성 설정을 사용할 수 없습니다",
  "health.composition.thisCheckCouldNotReadTheComposeConfiguration": "이 점검에서 구성 설정을 읽지 못했습니다.",
  "health.composition.refreshHealthInAConnectedLumiverseBrowser": "연결된 Lumiverse 브라우저에서 상태 점검을 새로고침하세요.",
  "health.composition.contextFilters": "컨텍스트 필터",
  "health.composition.changesOlderMessages": "이전 메시지를 변경합니다",
  "health.composition.disableTheMovingDepthFilterToKeepEarlierPrompt": "이전 프롬프트 텍스트를 일정하게 유지하려면 깊이에 따라 이동하는 필터를 끄세요.",
  "health.composition.hTMLTags": "HTML 태그",
  "health.composition.detailsBlocks": "접기 블록",
  "health.composition.loomTags": "Loom 태그",
  "health.composition.messagesAreTreatedDifferentlyAsTheyLeaveTheRecent": "메시지가 최근 메시지 범위를 벗어나면 처리 방식이 달라집니다.",
  "health.composition.keepInLastMessages": "최근 메시지 {p0}개에 유지",
  "health.composition.keepOnlyMatchingContent": "일치하는 내용만 유지",
  "health.composition.stripMatchingContent": "일치하는 내용 제거",
  "health.composition.fontTags": "글꼴 태그",
  "health.composition.fontTagsAreRemovedWhenAMessageLeavesThe": "메시지가 최근 메시지 범위를 벗어나면 글꼴 태그가 제거됩니다.",
  "health.composition.theContainingLoomSelectionIsConditional": "해당 Loom 선택 항목은 조건에 따라 적용됩니다.",
  "health.composition.compose2": "구성: {p0} / {p1}",
  "health.composition.sovereignHand": "Sovereign Hand",
  "health.composition.coPilotPrompt": "코파일럿 프롬프트",
  "health.composition.continuationPrompt": "계속 쓰기 프롬프트",
  "health.composition.changesWithTheCurrentTurn": "현재 턴에 따라 변경됩니다",
  "health.composition.thisEnabledComposePromptChangesWithTheLatestSpeaker": "켜져 있는 이 구성 프롬프트는 최근 발화자 또는 사용자 지시에 따라 바뀝니다.",
  "health.composition.keepTheChangingDirectiveAfterTheStablePrefix": "바뀌는 지시는 안정적인 프롬프트 앞부분(프리픽스) 뒤에 두세요.",
  "health.composition.someLoomContentWasNotInspected": "일부 Loom 내용을 검사하지 못했습니다",
  "health.composition.selectedLoomContentExceedsThe200ItemOr2": "선택한 Loom 내용이 항목 200개 또는 200만 자의 검사 한도를 초과합니다.",
  "health.composition.useSimulationAndTheCacheDiffForTheRemaining": "나머지 내용은 시뮬레이션과 캐시 차이에서 확인하세요.",
  "health.copy.theSourceChatChangedDuringSimulationSetupRetryWith": "시뮬레이션 준비 중에 원본 채팅이 변경되었습니다. 최신 대화 기록으로 다시 시도하세요.",
  "health.copy.simulationCurrentlyRequiresACharacterChatCacheHealthChecks": "현재 시뮬레이션은 캐릭터 채팅에서만 사용할 수 있습니다. 캐시 상태 점검은 임시 채팅에서도 사용할 수 있습니다.",
  "health.depth.historyMessagesTokensBehindThisPosition": "이 위치 뒤에 대화 기록 {p0}개 · {p1}{p2}토큰이 있습니다.",
  "health.depth.approximately": "약 ",
  "health.depth.theHostDidNotExposeEnoughHistoryPlacementData": "호스트가 이 토큰 한도를 확인하는 데 필요한 대화 기록 위치 정보를 충분히 제공하지 않았습니다.",
  "health.depth.outsideYourAllowedTailForceConsistencyCanMoveIt": "허용된 끝부분을 벗어납니다. 일관성 강제 유지로 맨 끝이나 허용 경계로 옮길 수 있습니다.",
  "health.depth.withinYourConfiguredToleranceThisIsNotAGuarantee": "설정한 허용 범위 내입니다. 제공자의 캐시 적중을 보장하지는 않습니다.",
  "health.macro-analysis.onlyChangesIfYouChangeThisChatOrYour": "{{{p0}}}은(는) 이 채팅이나 설정을 직접 바꿀 때만 변경됩니다.",
  "health.macro-analysis.isAPresetSettingCurrently": "“{p0}”은(는) 프리셋 설정이며, 현재 값은 “{p1}”입니다.",
  "health.macro-analysis.isSetBy": "“{p0}”은(는) {p1}에서 설정합니다.",
  "health.macro-analysis.and": " 및 ",
  "health.macro-analysis.isCurrently": "“{p0}”의 현재 값은 “{p1}”입니다.",
  "health.macro-analysis.nothingLumiCacheCanSeeSetsSoItChangesOnly": "LumiCache가 확인할 수 있는 범위에서는 “{p0}”을(를) 설정하는 곳이 없으므로, 사용자나 확장이 바꿀 때만 변경됩니다.",
  "health.macro-analysis.recursiveMacroReference": "재귀적인 매크로 참조입니다.",
  "health.macro-analysis.executionDependsOn": "실행 여부가 {p0}에 따라 달라집니다",
  "health.macro-analysis.theSelectedBranchDependsOnARuntimeValue": "선택되는 분기가 실행 시점의 값에 따라 달라집니다.",
  "health.macro-analysis.thisConditionalChecksAValueThatCanChangeSo": "이 조건문은 바뀔 수 있는 값을 확인하므로 선택하는 텍스트도 달라질 수 있습니다.",
  "health.macro-analysis.aChangingValueControlsThisConditionalItsEffectDepends": "변하는 값이 이 조건문을 제어합니다. 영향은 선택된 분기에 따라 달라집니다.",
  "health.macro-analysis.theComputedValueIsStoredInAVariableLater": "계산된 값이 변수에 저장됩니다. 이후 프롬프트에서 어떻게 쓰이는지에 따라 영향이 달라집니다.",
  "health.macro-analysis.thisChangesAVariableEachTimeItRunsAnd": "실행할 때마다 변수를 바꾸고 새 값을 출력합니다.",
  "health.macro-analysis.thisOperationChangesAVariableAndEmitsItsNew": "이 연산은 변수를 바꾸고 새 값을 출력합니다.",
  "health.macro-analysis.thisOperationChangesAVariableLaterPromptUseDetermines": "이 연산은 변수를 바꿉니다. 이후 프롬프트에서 어떻게 쓰이는지에 따라 영향이 달라집니다.",
  "health.macro-analysis.thisFollowsWhicheverPlayerIsTakingTheTurn": "현재 턴을 진행하는 플레이어에 따라 바뀝니다.",
  "health.macro-analysis.thisFollowsWhicheverCharacterIsTakingTheTurn": "현재 턴을 진행하는 캐릭터에 따라 바뀝니다.",
  "health.macro-analysis.thisGroupChatSwapsCharacterCardsSoThisFollows": "이 그룹 채팅은 캐릭터 카드를 교체하므로 현재 선택된 캐릭터에 따라 바뀝니다.",
  "health.macro-analysis.thisMacroInvokesContentOrARuleWhoseOutput": "이 매크로는 이 소스에서 출력을 알 수 없는 내용이나 규칙을 호출합니다. 조합된 프롬프트 차이를 확인하세요.",
  "health.macro-analysis.thePossibleResultsDependOnRuntimeArgumentsOrThe": "가능한 결과가 실행 시점의 인수나 선택 가능한 항목에 따라 달라집니다.",
  "health.macro-analysis.theOutputDependsOnRuntimeArgumentsOrAvailableContent": "출력이 실행 시점의 인수나 사용 가능한 내용에 따라 달라집니다.",
  "health.macro-analysis.nestedInItsFinalOutputDependsOnThisOperation": "{p0} 안에 중첩되어 있어 최종 출력이 이 연산에 따라 달라집니다.",
  "health.macro-analysis.macroAnalysisLimit": "매크로 분석 한도",
  "health.macro-analysis.thisSourceExceedsTheStaticAnalysisBudgetUseSimulation": "이 소스가 정적 분석 한도를 초과합니다. 시뮬레이션과 캐시 차이에서 출력을 확인하세요.",
  "health.macro-catalog.lumiverseFetchesThisForEachGenerationSoItCan": "Lumiverse가 생성할 때마다 가져오는 값이므로 전송마다 달라질 수 있습니다.",
  "health.macro-catalog.thisIsFilledByWhicheverLoreEntriesActivate": "활성화되는 로어 항목에 따라 채워집니다.",
  "health.macro-catalog.thisChangesEachTimeLoomWritesANewSummary": "Loom이 새 요약을 작성할 때마다 바뀝니다.",
  "health.macro-findings.randomOutput": "무작위 출력",
  "health.macro-findings.liveDateOrTime": "실시간 날짜 또는 시간",
  "health.macro-findings.changingConversationValue": "변하는 대화 값",
  "health.macro-findings.variableOperation": "변수 연산",
  "health.macro-findings.conditionalOutput": "조건부 출력",
  "health.macro-findings.macroNeedsRuntimeInspection": "매크로는 실행 시 확인이 필요합니다",
  "health.macro-findings.variableCheck": "변수 조건 확인",
  "health.macro-findings.thisTextDependsOnAVariable": "이 텍스트는 변수에 따라 달라집니다.",
  "health.macro-findings.thisMacroCanProduceDifferentOutputEachTimeThe": "이 매크로는 프롬프트를 구성할 때마다 다른 결과를 낼 수 있습니다.",
  "health.macro-findings.thisValueChangesWithTheClock": "시간에 따라 바뀌는 값입니다.",
  "health.macro-findings.thisValueDependsOnTheCurrentConversationSoRebuilding": "현재 대화에 따라 달라지는 값이므로 이전 프롬프트 내용을 다시 구성하면 바뀔 수 있습니다.",
  "health.macro-findings.thisMacroChangesAVariableAndEmitsTheResult": "이 매크로는 변수를 변경하고 결과를 출력합니다.",
  "health.macro-findings.aRuntimeValueControlsWhichContentEntersThePrompt": "실행 시점의 값이 프롬프트에 들어갈 내용을 결정합니다.",
  "health.macro-findings.theOutputCannotBeEstablishedByStaticInspection": "정적 검사만으로는 출력을 확정할 수 없습니다.",
  "health.macro-findings.stableWhileThisVariableKeepsItsValueChangingIt": "변수 값이 유지되는 동안은 안정적입니다. 대화 도중 값을 바꾸면 이 지점 뒤의 모든 내용이 다시 작성됩니다.",
  "health.macro-findings.keepThisValueOutsideTheStablePrefixOrStore": "이 값은 안정적인 프롬프트 앞부분(프리픽스) 밖에 두거나 고정된 결과를 저장하세요.",
  "health.macro-findings.useSimulationOrTheCacheDiffToCheckWhether": "시뮬레이션 또는 캐시 차이에서 이 항목이 프롬프트 앞부분(프리픽스)을 바꾸는지 확인하세요.",
  "health.macro-syntax.macroAnalysisExceededItsWorkOrNestingLimit": "매크로 분석의 작업량 또는 중첩 한도를 초과했습니다.",
  "health.memory.yourContextWillEventuallyOverflowWithoutAMethodOf": "캐시 친화적인 메모리 관리가 없으면 결국 컨텍스트가 넘쳐 캐시를 유지하기 어려워집니다.",
  "health.memory.context": "컨텍스트",
  "health.memory.historyOverflow": "대화 기록 초과",
  "health.memory.lumiBooksIsNotRunning": "LumiBooks가 실행 중이 아닙니다",
  "health.memory.lumiBooksIsRecommendedToPreventThat": "{p0} 이를 방지하려면 LumiBooks 사용을 권장합니다!",
  "health.memory.installAndEnableLumiBooksThenTurnOnItsCache": "LumiBooks를 설치하고 활성화한 뒤 캐시 친화 모드를 켜세요.",
  "health.memory.findItHere": "여기에서 확인하세요.",
  "health.memory.lumiBooksCacheFriendlyModeIsOff": "LumiBooks 캐시 친화 모드가 꺼져 있습니다",
  "health.memory.lumiBooksIsRunningButItsCacheFriendlyModeIs": "{p0} LumiBooks는 실행 중이지만 캐시 친화 모드는 꺼져 있습니다.",
  "health.memory.turnOnCacheFriendlyModeInLumiBooks": "LumiBooks에서 캐시 친화 모드를 켜세요.",
  "health.memory.cannotConfirmLumiBooksCacheFriendlyMode": "LumiBooks 캐시 친화 모드를 확인할 수 없습니다",
  "health.memory.lumiBooksIsRunningButItDidNotReportWhether": "{p0} LumiBooks가 실행 중이지만 캐시 친화 모드의 사용 여부를 알려주지 않았습니다.",
  "health.memory.updateLumiBooksAndOpenItOnceThenMakeSure": "LumiBooks를 업데이트하고 한 번 연 뒤 캐시 친화 모드가 켜져 있는지 확인하세요.",
  "health.memory.getTheLatestVersion": "최신 버전을 받으세요.",
  "health.regex.matchPattern": "일치 패턴",
  "health.regex.replacement": "치환문",
  "health.regex.chat": "채팅",
  "health.regex.globalPreset": "전역 / 프리셋",
  "health.regex.regex": "정규식: {p0}",
  "health.regex.useStableReplacementsWithoutMovingDepthLimitsInThe": "캐시할 프롬프트 앞부분(프리픽스)에서는 깊이 제한이 이동하지 않는 고정 치환문을 사용하세요.",
  "health.regex.compareASimulationOrTheCacheDiffToCheck": "시뮬레이션 또는 캐시 차이로 이 연산의 영향을 확인하세요.",
  "health.regex.regex2": "정규식 · {p0}",
  "health.regex.depth": "깊이 {p0}",
  "health.regex.depth2": "깊이 {p0}~{p1}",
  "health.regex.thisRuleStopsApplyingOnceAMessagePassesDepth": "메시지가 깊이 {p0}을(를) 지나면 이 규칙의 적용이 중단되어 해당 메시지가 다시 작성됩니다. 더 오래된 메시지는 그대로 유지됩니다.",
  "health.regex.thisRuleStartsApplyingToAMessageAtThis": "이 깊이에 도달한 메시지부터 규칙이 계속 적용되므로 더 오래된 메시지는 그대로 유지됩니다.",
  "health.regex.comparedWithYourAcceptableDepthAndOptionalHistoryToken": "허용 깊이 및 선택적으로 설정한 대화 기록 토큰 한도와 비교합니다.",
  "health.regex.changesPresetBlockActivation": "프리셋 블록의 활성화 상태를 변경합니다",
  "health.regex.regexMatchesEnableOrDisablePresetBlocksAsConversation": "대화 입력이 달라지면 정규식 일치 결과에 따라 프리셋 블록이 켜지거나 꺼집니다.",
  "health.regex.chatWideActivation": "채팅 전체 기준 활성화",
  "health.regex.latestMessageActivation": "최근 메시지 기준 활성화",
  "health.regex.movesOrRepeatsMatchedText": "일치하는 텍스트를 이동하거나 반복합니다",
  "health.regex.theseOperationsRearrangeTextOrReuseAPriorMessage": "이 연산은 텍스트를 재배열하거나 이전 메시지의 일치 결과를 재사용합니다. 프롬프트 앞부분(프리픽스)에 미치는 영향은 일치한 내용과 대화 기록에 따라 달라집니다.",
  "health.scenarios.iFoundANearTheWhatHappensNextCache": "{p1} 근처에서 {p0}을(를) 발견했어요. 다음에는 무슨 일이 일어나나요? [캐시 시뮬레이션]",
  "health.scenarios.theSceneContinuesThisIsASyntheticReplyFor": "장면이 이어집니다. 캐시 시뮬레이션을 위한 가상 응답입니다.",
  "health.scenarios.reference": "기준",
  "health.scenarios.thePromptThatProducedYourLatestReplyFutureTurns": "최근 응답을 생성한 프롬프트입니다. 이후 턴은 이를 기준으로 비교합니다.",
  "health.scenarios.regenerate": "재생성",
  "health.scenarios.regeneratesYourLatestReplyThePromptShouldMatchExactly": "최근 응답을 다시 생성합니다. 프롬프트가 정확히 일치해야 합니다.",
  "health.scenarios.newTurn": "새 턴",
  "health.scenarios.sendsANewMessageRightAfterYourLatestReply": "최근 응답 바로 뒤에 새 메시지를 보냅니다. 최근 몇 턴만 바뀌고 프롬프트 대부분 또는 전체는 같아야 합니다.",
  "health.service.finishOrStopTheLiveGenerationBeforeRunningA": "캐시 점검을 실행하기 전에 진행 중인 생성을 완료하거나 중지하세요.",
  "health.service.openLumiCacheInAConnectedBrowserToSimulateCaching": "캐시를 시뮬레이션하려면 연결된 브라우저에서 LumiCache를 여세요.",
  "health.service.aCacheSimulationIsAlreadyBeingPreparedOrRunning": "캐시 시뮬레이션이 이미 준비 중이거나 실행 중입니다. 새로 시작하기 전에 취소하세요.",
  "health.service.tooManySimulationsAreActiveTryAgainAfterOne": "실행 중인 시뮬레이션이 너무 많습니다. 하나가 끝난 뒤 다시 시도하세요.",
  "health.service.sendAMessageInThisChatBeforeRunningA": "시뮬레이션을 실행하기 전에 이 채팅에서 메시지를 보내세요.",
  "health.service.lumiCacheSimulation": "LumiCache 시뮬레이션 {p0}",
  "health.service.theCopySIdentityChangedItWasPreserved": "복사본의 식별 정보가 변경되어 삭제하지 않았습니다.",
  "health.service.theCopyContainsAudioAttachmentsSoItWasKept": "복사본에 오디오 첨부 파일이 있어 원본 오디오 파일을 보호하기 위해 남겨 두었습니다.",
  "health.service.theTemporaryBranchCouldNotBeDeleted": "임시 분기를 삭제하지 못했습니다.",
  "health.service.thisSimulationIsNoLongerAvailableInThisBrowser": "이 브라우저에서 더 이상 이 시뮬레이션을 사용할 수 없습니다.",
  "health.service.thisSimulationTicketExpiredOrBelongsToAnotherBrowser": "시뮬레이션 티켓이 만료되었거나 다른 브라우저의 티켓입니다.",
  "health.service.theSimulationCopyDoesNotMatchThisTicketNo": "시뮬레이션 복사본이 이 티켓과 일치하지 않습니다. 메시지는 변경되지 않았습니다.",
  "health.service.noPreset": "프리셋 없음",
  "health.service.audioAttachmentsWereExcludedFromTheDisposableCopyBecause": "호스트가 오디오 파일을 메시지 소유로 처리하므로 일회용 복사본에서 오디오 첨부 {p0}개를 제외했습니다. 오디오 관련 캐시 동작은 테스트하지 않으며 원본 오디오는 보존됩니다.",
  "health.service.theChatGainedAudioAttachmentsDuringSetupRunThe": "준비 중에 채팅에 오디오 첨부가 추가되었습니다. 시뮬레이션을 다시 실행하세요.",
  "health.service.theSourceConversationChangedBeforeTheSimulationStartedRetry": "시뮬레이션 시작 전에 원본 대화가 변경되었습니다. 최신 대화 기록으로 다시 시도하세요.",
  "health.service.theCurrentContextAnchorIsPreservedForFutureScenarios": "이후 시나리오에서는 현재 컨텍스트 기준점을 유지합니다. 기준점 이전의 과거 표본은 기준점 없이 재구성합니다.",
  "health.service.theDisposableBranchDoesNotResolveToTheSource": "일회용 분기의 프리셋과 블록 선택이 원본 채팅과 일치하지 않아 시뮬레이션을 중지했습니다.",
  "health.service.theHostDidNotReturnPreparedRequestMessagesUpdate": "호스트가 준비된 요청 메시지를 반환하지 않았습니다. 시뮬레이션을 실행하려면 Lumiverse를 업데이트하세요.",
  "health.service.theSimulationReportExceedsThe256MillionCharacterLimit": "시뮬레이션 보고서가 2억 5,600만 자 한도를 초과합니다. 완료된 미리보기는 확인할 수 있습니다.",
  "health.service.simulationCancelledCompletedPreviewsAreShownBelow": "시뮬레이션이 취소되었습니다. 완료된 미리보기를 아래에 표시합니다.",
  "health.service.referencePromptForTheForwardSimulationNoModelRequest": "이후 턴 시뮬레이션의 기준 프롬프트입니다. 모델 요청은 보내지 않았습니다.",
  "health.service.audioAttachmentCachingWasNotSimulated": "오디오 첨부의 캐시 동작은 시뮬레이션하지 않았습니다",
  "health.service.attachments": "첨부 파일",
  "health.service.audioAttachmentsWereExcludedFromTheDisposableCopyTo": "원본 파일을 보존하기 위해 일회용 복사본에서 오디오 첨부 {p0}개를 제외했습니다.",
  "health.service.useTheOriginalRequestSDiffAndSavedProvider": "오디오 관련 변경은 원본 요청의 차이와 저장된 제공자 사용량으로 확인하세요.",
  "health.service.theAssembledPrefixChanged": "{p0}: 조합된 프롬프트 앞부분(프리픽스) 변경",
  "health.service.assembledPrompt": "조합된 프롬프트",
  "health.service.openThisStepSDiffToSeeWhatChanged": "이 단계의 차이를 열어 변경된 내용을 확인하세요. 제공자의 캐시 손실은 측정하지 않았습니다.",
  "health.service.pastTurnThroughMessage": "{p0}번째 메시지까지의 과거 턴",
  "health.service.historyThroughMessage": "{p0}번째 메시지까지의 대화 기록",
  "health.service.whatActuallyHappenedNextInYourChatAddedOn": "직전 턴 위에 실제 채팅에서 이어진 내용을 추가합니다.",
  "health.service.referencePromptForTheHistoricalReconstructionBuiltUsingToday": "현재 설정으로 재구성한 과거 대화의 기준 프롬프트입니다.",
  "health.service.theOldestOfYourRecentTurnsPastTurnsBuild": "최근 턴 중 가장 오래된 턴입니다. 이전 턴은 여기서부터 순서대로 구성합니다.",
  "health.service.reconstructedPrefixChanged": "{p0}: 재구성된 프롬프트 앞부분(프리픽스) 변경",
  "health.service.historicalReconstruction": "과거 대화 재구성",
  "health.service.compareTheReconstructedPromptsSavedHistoricalUsageIsShown": "재구성한 프롬프트를 비교하세요. 저장된 과거 사용량이 있으면 별도로 표시합니다.",
  "health.service.reconstructedPastTurnsWithTodaySConfigurationHistoricalSettings": "현재 설정으로 과거 {p0}개 턴을 재구성했습니다. 과거 설정, 변수 상태, 로어 활성 시점 및 메모리 인덱스는 복원하지 않습니다.",
  "health.service.noEarlierCompletedUserAssistantTurnsWereAvailableFor": "과거 대화를 재구성할 수 있는 완료된 사용자/어시스턴트 턴이 없습니다.",
  "health.service.theOriginalConversationChangedWhileTheSimulationRanThis": "시뮬레이션 중에 원본 대화가 변경되었습니다. 이 보고서는 시작 시점에 만든 분기를 기준으로 합니다.",
  "health.service.theChatConfigurationChangedDuringSimulationThePreviewsAre": "시뮬레이션 중에 채팅 설정이 변경되었습니다. 미리보기는 유지되지만 일관된 결과를 얻으려면 점검을 다시 실행하세요.",
  "health.service.temporaryRegex": "임시 정규식 {p0}: {p1}",
  "health.sources.theHostReturnedAnInvalidAuditPage": "호스트가 올바르지 않은 점검 페이지를 반환했습니다.",
  "health.sources.theSourceListChangedDuringTheAuditRunThe": "점검 중에 소스 목록이 변경되었습니다. 점검을 다시 실행하세요.",
  "health.sources.thisAuditExceeds50000SourceEntriesNarrowThe": "이 점검은 소스 항목 50,000개를 초과합니다. 연결된 로어북을 줄인 뒤 다시 시도하세요.",
  "health.sources.thisChatIsNoLongerAvailable": "이 채팅을 더 이상 사용할 수 없습니다.",
  "health.sources.selectAConnectionBeforeCheckingCacheHealth": "캐시 상태를 점검하기 전에 연결을 선택하세요.",
  "health.sources.theActivePresetIsNoLongerAvailable": "활성 프리셋을 더 이상 사용할 수 없습니다.",
  "health.sources.character": "캐릭터",
  "health.sources.groupChatSourcesCanChangeWithTheSpeaker": "그룹 채팅 소스는 발화자에 따라 달라질 수 있습니다",
  "health.sources.chat": "채팅",
  "health.sources.theAuditIncludesPotentialGroupMemberLorebooksTheNext": "점검에는 그룹 구성원의 로어북 후보가 포함됩니다. 다음 발화자, 음소거된 구성원, 카드 모드에 따라 실제 사용되는 항목이 달라질 수 있습니다.",
  "health.sources.checkTheCacheDiffWhenTheFocusedCharacterChanges": "선택된 캐릭터가 바뀌면 캐시 차이를 확인하세요.",
  "health.sources.groupMemberPotential": "그룹 구성원(후보)",
  "health.sources.persona": "페르소나",
  "health.sources.global": "전역",
  "health.sources.theActivePresetAndCharacterSourcesExceedTheAudit": "활성 프리셋과 캐릭터 소스가 점검 크기 한도를 초과합니다.",
  "health.sources.anAttachedLorebookIsUnavailable": "연결된 로어북을 사용할 수 없습니다",
  "health.sources.checkThisChatSLorebookAttachments": "이 채팅에 연결된 로어북을 확인하세요.",
  "health.sources.embeddedLoreMayNeedRuntimeInspection": "내장 로어는 실행 시 확인이 필요할 수 있습니다",
  "health.sources.thisCharacterBackedBookExposesNoNativeEntriesIts": "이 캐릭터 기반 로어북에는 기본 항목이 노출되지 않습니다. 내장 소스는 정적으로 점검하지 않았습니다.",
  "health.sources.inspectTheSimulationAndLivePromptDiffs": "시뮬레이션과 실시간 프롬프트 차이를 확인하세요.",
  "health.sources.theEnabledAuditSourcesExceed32MillionCharactersNarrow": "활성 점검 소스가 3,200만 자를 초과합니다. 연결된 로어북을 줄인 뒤 점검을 실행하세요.",
  "health.timeline.user": "사용자",
  "health.timeline.assistant": "어시스턴트",
  "health.timeline.system": "시스템",
  "health.timeline.summary": "요약",
  "health.timeline.worldInfo": "월드 정보",
  "health.timeline.injectedText": "삽입 텍스트",
  "health.timeline.promptText": "프롬프트 텍스트",
  "health.timeline.moreSources": "소스 {p0}개 더 있음",
  "health.timeline.emptyMessage": "빈 메시지",
  "host-context.lumiCacheCouldNotInspectTheSelectedConnection": "LumiCache가 선택한 연결을 검사하지 못했습니다.",
  "host-context.lumiCacheCouldNotReadTheSelectedConnectionEndpoint": "LumiCache가 선택한 연결의 엔드포인트를 읽지 못했습니다.",
  "host-context.lumiCacheCouldNotMatchThisPromptToItsLive": "LumiCache가 이 프롬프트를 진행 중인 생성과 연결하지 못했습니다. 요청을 중지하고 다시 시도하세요.",
  "host-context.theGenerationEndedWhileLumiCacheWasPreparingItsCheck": "LumiCache가 점검을 준비하는 동안 생성이 종료되었습니다.",
  "prompt-store.invalidPromptPage": "프롬프트 페이지가 올바르지 않습니다.",
  "prompt-store.thisPromptViewExpiredOrBelongsToAnotherBrowser": "프롬프트 보기가 만료되었거나 다른 브라우저의 보기입니다. 실시간 점검을 새로고침하거나 시뮬레이션을 다시 실행하세요.",
  "prompt-store.messageAlignmentReachedItsWorkLimitMessagesAreCompared": "메시지 정렬의 작업 한도에 도달해 위치를 기준으로 비교합니다.",
  "prompt-store.thisMessagePageIsOutsideTheAvailableRange": "메시지 페이지가 사용 가능한 범위를 벗어났습니다.",
  "prompt-store.thisPromptMessageIsUnavailable": "이 프롬프트 메시지를 사용할 수 없습니다.",
  "prompt-store.thisDiffViewExpiredCloseAndReopenTheMessage": "차이 보기가 만료되었습니다. 메시지를 닫았다 다시 열어 불러오세요.",
  "settings.invalidCacheSettings": "캐시 설정이 올바르지 않습니다.",
  "settings.choosePauseWarnOrOffForLumiCache": "LumiCache에서 ‘일시 정지 후 검토’, ‘경고 후 전송’, ‘끄기’ 중 하나를 선택하세요.",
  "settings.invalidEnterAWholeNumber": "{p0} 값이 올바르지 않습니다. {p1}.",
  "settings.greaterThanZero": "0보다 큰 정수를 입력하세요",
  "settings.orLeaveTheLimitBlank": "정수를 입력하거나 한도를 비워 두세요",
  "settings.invalid": "{p0} 값이 올바르지 않습니다.",
  "settings.chooseAValidInjectionDestination": "올바른 삽입 위치를 선택하세요.",
  "settings.invalidCategoryFilters": "분류 필터가 올바르지 않습니다.",
  "shared.comparesAssembledPromptsBeforeSendingLaterHostProviderChanges": "전송 전에 조합된 프롬프트를 비교합니다. 이후 호스트/제공자의 변경, 도구, 캐시 만료, 제공자의 캐시 상태는 확인할 수 없습니다. 캐시 위험을 점검하는 기능이며 실제 캐시 적중이나 미스를 확정하지 않습니다.",
  "ui.bridge.extensionUnloaded": "확장이 해제되었습니다.",
  "ui.bridge.lumiCacheDidNotRespondCheckTheConnectionAndExtension": "LumiCache가 응답하지 않았습니다. 연결과 확장 권한을 확인하세요.",
  "ui.diff.expandContextUnchangedCharacters": "주변 내용 펼치기 · 변경 없는 문자 {p0}자",
  "ui.diff.sendAReplyToInspectTheCacheDiff": "응답을 생성하면 캐시 차이를 확인할 수 있습니다.",
  "ui.diff.connectionModelChanged": "연결 / 모델 변경됨",
  "ui.diff.before": "이전",
  "ui.diff.after": "이후",
  "ui.diff.showWhitespace": "공백 표시",
  "ui.diff.includeUnchangedMessages": "변경 없는 메시지 포함",
  "ui.diff.displayOptions": "표시 옵션",
  "ui.diff.lineBeforeNow": "이전 {p0}행, 현재 {p1}행",
  "ui.diff.message": "메시지 {p0}{p1}",
  "ui.diff.depth": " · 깊이 {p0}",
  "ui.diff.nextDepth": " · 다음 깊이 {p0}",
  "ui.diff.added": " · 추가됨",
  "ui.diff.removed": " · 삭제됨",
  "ui.diff.messageMetadataChanged": "메시지 메타데이터 변경됨",
  "ui.diff.loadingDiff": "차이 불러오는 중…",
  "ui.diff.loadingChangedMessages": "변경된 메시지 불러오는 중…",
  "ui.diff.promptReferenceUnavailableRefreshTheCacheCheck": "프롬프트 참조를 사용할 수 없습니다. 캐시 점검을 새로고침하세요.",
  "ui.diff.unchangedMessages": "변경 없는 메시지 {p0}개{p1}",
  "ui.diff.included": " 포함됨",
  "ui.diff.hidden": " 숨김",
  "ui.diff.loading": "불러오는 중…",
  "ui.diff.now": "현재",
  "ui.diff.messageText": "메시지 텍스트",
  "ui.findings.classificationCounts": "위험 {p0}개, 문제 {p2}개",
  "ui.findings.filterFindingClassifications": "발견 항목 분류 필터",
  "ui.findings.classifiedCount": "{p1} {p0}개",
  "ui.findings.risk": "위험",
  "ui.findings.risks": "위험",
  "ui.findings.issue": "문제",
  "ui.findings.issues": "문제",
  "ui.findings.depthMutable": "깊이에 따라 변경 {p0}개",
  "ui.findings.variabled": "변수에 따라 변경 {p0}개",
  "ui.findings.displayFilterOnlySendingProtectionStaysActive": "{p1} {p0}. 표시만 변경하는 필터이며 전송 보호는 계속 작동합니다.",
  "ui.findings.show": "표시",
  "ui.findings.hide": "숨기기",
  "ui.findings.depthMutable2": "깊이에 따라 변경",
  "ui.findings.variabled2": "변수에 따라 변경",
  "ui.findings.depthMutableItemsOutsideTolerance": "깊이에 따라 변경되는 항목 {p0}개, 허용 범위 밖 {p1}개",
  "ui.findings.variable": "변수 조건 확인 {p0}개",
  "ui.findings.showMore": "더 보기",
  "ui.findings.outsideConfiguredTolerance": "설정한 허용 범위 밖",
  "ui.findings.withinConfiguredTolerance": "설정한 허용 범위 내",
  "ui.findings.showMore2": "{p0}개 더 보기",
  "ui.findings.itemCount": "항목 {p0}개",
  "ui.health.reference": "기준",
  "ui.health.regenerate": "재생성",
  "ui.health.newTurn": "새 턴",
  "ui.health.ago": "{p0}턴 전",
  "ui.health.latestTurn": "최근 턴",
  "ui.health.theConnectionOrModelChangedSoTheWholePrompt": "연결 또는 모델이 변경되어 전체 프롬프트를 다시 캐시합니다.",
  "ui.health.message": "메시지 {p0}, {p1}",
  "ui.health.changesStartAtThatIsInsideYourAllowedTail": "{p0}부터 변경됩니다. 허용된 끝부분 내입니다.",
  "ui.health.cacheBreaksAt": "{p0}에서 캐시 깨짐.",
  "ui.health.thisIsTheStartingPromptTheTestsCompareAgainst": "테스트에서 비교 기준으로 사용하는 시작 프롬프트입니다.",
  "ui.health.onlyNewTextWasAddedAtTheEndEverything": "맨 끝에 새 텍스트만 추가되었습니다. 그 앞의 내용은 모두 캐시를 유지합니다.",
  "ui.health.nothingChangedTheWholePromptStaysCached": "변경이 없습니다. 전체 프롬프트의 캐시를 유지합니다.",
  "ui.health.depth": "깊이 {p0}{p1}",
  "ui.health.andTokens": " 및 {p0}토큰",
  "ui.health.isConsistentButAtRiskOfInvalidationDueTo": "{p0}는 동일하지만, 나머지 {p1}가 허용된 끝부분({p2}) 밖에서 캐시 깨짐을 일으켜 캐시가 무효화될 위험이 있습니다",
  "ui.health.cacheConsistent": "캐시 일관성 유지 {p0}",
  "ui.health.recached": "다시 캐시 {p0}",
  "ui.health.new": "새 내용 {p0}",
  "ui.health.message2": "메시지 {p0} · {p1}",
  "ui.health.changedPart": "변경된 부분",
  "ui.health.comesFrom": "출처",
  "ui.health.healthFound": "상태 점검 결과",
  "ui.health.changesStartHereInsideYourAllowedTail": "여기서부터 변경되며 허용된 끝부분 내입니다. ",
  "ui.health.cacheBreaksHereBecauseThisIsOutsideYourTail": "여기서 캐시 깨짐이 발생합니다. 허용된 끝부분 밖이므로 전체 컨텍스트의 캐시가 무효화될 위험이 있습니다. ",
  "ui.health.thisMessageSTextChangedFromThePreviousPrompt": "{p0}이 메시지의 텍스트가 이전 프롬프트와 달라졌습니다.",
  "ui.health.thisMessageWasNotInThePreviousPromptAnd": "{p0}이전 프롬프트에 없던 메시지가 기존 메시지보다 앞에 삽입되었습니다.",
  "ui.health.thisMessageWasInThePreviousPromptAndIs": "{p0}이전 프롬프트에 있던 메시지가 사라졌습니다.",
  "ui.health.thisMessageDidNotChangeButItSitsAfter": "이 메시지는 바뀌지 않았지만 캐시 깨짐 지점 뒤에 있어 다시 캐시합니다.",
  "ui.health.newTextAtTheEndOfThePromptThis": "프롬프트 끝에 추가된 새 텍스트입니다. 정상적인 증가이며 캐시 깨짐을 일으키지 않습니다.",
  "ui.health.thisMessageDidNotChangeAndSitsBeforeAny": "이 메시지는 바뀌지 않았고 캐시 깨짐 지점보다 앞에 있어 캐시가 유지됩니다.",
  "ui.health.partOfTheStartingPromptTheTestsCompareAgainst": "테스트의 비교 기준인 시작 프롬프트의 일부입니다.",
  "ui.health.building": "생성 중: {p0}",
  "ui.health.checkUnavailable": "점검 불가",
  "ui.health.openAChat": "채팅을 여세요",
  "ui.health.yourCacheCheckWillAppearHere": "캐시 점검 결과가 여기에 표시됩니다.",
  "ui.health.struggling": "도움이 필요하신가요? ",
  "ui.health.integratesWithThisExtensionToHelpMakeThingsCache": "가 이 확장과 연동되어 캐시 일관성을 유지하도록 도와줍니다 :) 설치: ",
  "ui.health.here": "여기",
  "ui.health.waitingForGeneration": "생성 완료 대기 중",
  "ui.health.checkingHealth": "상태 점검 중…",
  "ui.health.refresh": "새로고침",
  "ui.health.refreshCacheHealth": "캐시 상태 새로고침",
  "ui.health.lastChecked": "마지막 점검: {p0}",
  "ui.health.categoriesHidden": "분류가 숨겨져 있습니다",
  "ui.health.selectACategoryAboveToShowItsFindings": "위에서 분류를 선택하면 해당 항목이 표시됩니다.",
  "ui.health.nothingFlagged": "발견된 항목 없음",
  "ui.health.noConcreteCacheRisksFoundInThisCheck": "이번 점검에서 구체적인 캐시 위험을 찾지 못했습니다.",
  "ui.health.moreFindingsExceedTheReportLimit": "보고서 한도를 초과한 발견 항목이 {p0}개 더 있습니다.",
  "ui.health.updatesAfterGenerationFinishes": "생성이 끝나면 갱신됩니다.",
  "ui.health.runAgain": "다시 실행",
  "ui.health.simulateCaching": "캐시 시뮬레이션",
  "ui.health.testPromptsAndHistoricalCacheBehaviour": "프롬프트 테스트와 과거 캐시 동작",
  "ui.health.preparingSimulation": "시뮬레이션 준비 중…",
  "ui.health.cancel": "취소",
  "ui.health.seeWhereYourCacheBreaks": "캐시 깨짐이 발생하는 지점 확인",
  "ui.health.buildsYourNextFewPromptsAndShowsEveryMessage": "이후 몇 차례의 프롬프트를 구성하여 모든 메시지를 처음부터 끝까지 보여 주고, 캐시 깨짐을 일으키는 메시지를 표시합니다.",
  "ui.health.cleanupNeeded": "정리 필요: {p0}{p1}",
  "ui.health.copy": `
복사본: {p0}`,
  "ui.health.noTestFinished": "완료된 테스트 없음",
  "ui.health.cacheBrokeInOfTests": "테스트 {p1}개 중 {p0}개에서 캐시 깨짐",
  "ui.health.cacheHeldInAllTests": "테스트 {p0}개 모두 캐시 유지",
  "ui.health.insideYourAllowedTail": "허용된 끝부분 내 {p0}개",
  "ui.health.incompleteRun": "완료되지 않은 실행",
  "ui.health.chooseATest": "테스트 선택",
  "ui.health.futureTurns": "이후 턴",
  "ui.health.pastTurns": "이전 턴",
  "ui.health.rebuiltWithYourCurrentSettingsSoThisIsNot": "현재 설정으로 재구성했으므로 당시 상황을 정확히 재현하지는 않습니다.",
  "ui.health.historyMessagesClipped": "대화 기록 메시지 {p0}개 잘림",
  "ui.health.testDetails": "테스트 상세",
  "ui.health.testInput": "테스트 입력",
  "ui.health.savedOriginalPrompt": "저장된 원본 프롬프트",
  "ui.health.savedCacheReadTokens": "저장된 캐시 읽기 토큰 {p0}개",
  "ui.health.lumiCacheIsAlreadyRunningADiagnosticInThisBrowser": "이 브라우저에서 LumiCache 진단이 이미 진행 중입니다. 끝난 뒤 다시 시도하세요.",
  "ui.health.diagnosticRequestedByLumiAgent": "LumiAgent가 요청한 진단…",
  "ui.health.finishingCleanup": "정리 마무리 중…",
  "ui.keep-warm.stop": "중지",
  "ui.keep-warm.keepCacheWarm": "캐시 유지",
  "ui.keep-warm.off": "꺼짐",
  "ui.keep-warm.stopKeepingCacheWarm": "캐시 유지 중지",
  "ui.keep-warm.onButCacheMonitoringIsOffSoThereIs": "켜짐: 캐시 모니터링이 꺼져 있어 다시 보낼 프롬프트가 없습니다",
  "ui.keep-warm.onStartsAfterYourNextReply": "켜짐: 다음 응답 후 시작합니다",
  "ui.keep-warm.keepingCacheWarm": "캐시 유지 중",
  "ui.keep-warm.keepingAnotherChatSCacheWarm": "다른 채팅의 캐시 유지 중",
  "ui.keep-warm.ofUsed": "{p0} · {p1} · {p3}회 중 {p2}회 사용",
  "ui.keep-warm.refreshingNow": "지금 갱신 중",
  "ui.keep-warm.nextIn": "다음 갱신까지 {p0}",
  "ui.keep-warm.on": "켜짐",
  "ui.keep-warm.onWaitingForAReply": "켜짐: 응답 대기 중",
  "ui.keep-warm.resendsTheChatSLastPromptEveryMinuteUp": "응답 후 채팅의 마지막 프롬프트를 {p0}분마다 최대 {p2}회 다시 보내 캐시를 유지합니다. 설정에서 변경할 수 있습니다.",
  "ui.keep-warm.turnOff": "끄기",
  "ui.keep-warm.keepCacheWarm2": "캐시 유지",
  "ui.settings.saveSettings": "설정 저장",
  "ui.settings.enterValidWholeNumbers": "올바른 정수를 입력하세요",
  "ui.settings.unsavedChanges": "저장하지 않은 변경 사항",
  "ui.settings.cacheBreakBehavior": "캐시 깨짐 시 동작",
  "ui.settings.pauseAndReview": "일시 정지 후 검토",
  "ui.settings.warnAndSend": "경고 후 전송",
  "ui.settings.off": "꺼짐",
  "ui.settings.mutableTail": "변경 허용 끝부분",
  "ui.settings.acceptableDepth": "허용 깊이",
  "ui.settings.historyTokenLimit": "대화 기록 토큰 한도",
  "ui.settings.notConsidered": "고려하지 않음",
  "ui.settings.depthCountsHistoryMessagesFromTheMostRecentBlank": "깊이는 가장 최근 메시지부터 대화 기록의 메시지 수를 셉니다. 비워 두면 기본값({p0})을 사용합니다. 토큰 한도를 비우면 무시하며, 설정하면 깊이 제한과 함께 적용합니다.",
  "ui.settings.consistency": "일관성",
  "ui.settings.forceCacheConsistency": "캐시 일관성 강제 유지",
  "ui.settings.restorePriorPromptContentBeforeSending": "전송 전에 이전 프롬프트 내용을 복원합니다.",
  "ui.settings.moveOutOfRangeInjections": "범위 밖 삽입 내용의 이동 위치",
  "ui.settings.afterTheLastMessage": "마지막 메시지 뒤",
  "ui.settings.atTheAllowedBoundary": "허용 경계",
  "ui.settings.periodicRefresh": "주기적 갱신",
  "ui.settings.allowScheduledCacheBreaks": "예약된 캐시 깨짐 허용",
  "ui.settings.applyCurrentPromptChangesAfterASetNumberOf": "정해진 응답 횟수 후 현재 프롬프트 변경 사항을 반영합니다.",
  "ui.settings.successfulRepliesBetweenRefreshes": "갱신 사이의 성공한 응답 수",
  "ui.settings.cacheLifetime": "캐시 유효 시간",
  "ui.settings.setLongCacheLifetime": "긴 캐시 유효 시간 설정",
  "ui.settings.asksSupportedProvidersToKeepYourCacheLongerAfter": "지원하는 제공자에게 마지막 요청 이후 캐시를 더 오래 유지하도록 요청합니다. 캐시 쓰기 비용이 늘어날 수 있습니다.",
  "ui.settings.supportedAnthropicAndNanoGPTClaudeConnectionsSetThisIn": "지원: {p0}. Anthropic 및 NanoGPT Claude 연결은 각 연결 설정에서 지정합니다. 제공자의 캐시 유효 시간이 너무 짧을 수 있으면 상태 점검 상단에 경고합니다.",
  "ui.settings.keepCacheWarm": "캐시 유지",
  "ui.settings.periodicallyResendsTheChatSLastPromptToPrevent": "캐시 만료를 막기 위해 채팅의 마지막 프롬프트를 주기적으로 다시 보냅니다.",
  "ui.settings.minutesBetweenRefreshes": "갱신 간격(분)",
  "ui.settings.maximumRefreshesAfterEachReply": "응답당 최대 갱신 횟수",
  "ui.settings.startsAfterASuccessfulReplySetTheInterval30s": "응답이 성공한 뒤 시작합니다. 제공자의 캐시 유효 시간보다 약 30초 짧게 간격을 설정하세요. 입력창 서랍에서도 켜거나 끌 수 있습니다.",
  "ui.simulation.lumiverseDidNotAnswerWithinSecondsYourChatWas": "Lumiverse가 {p2}초 안에 {p0} {p1} 요청에 응답하지 않았습니다. 채팅은 변경되지 않았습니다.",
  "ui.simulation.lumiverseReturned": "Lumiverse 응답 코드: {p0}.",
  "ui.simulation.lumiverseReturnedAnUnexpectedSimulationCopyTheSourceChat": "Lumiverse가 예상과 다른 시뮬레이션 복사본을 반환했습니다. 원본 채팅은 수정되지 않았습니다.",
  "ui.simulation.theConversationIsTooLargeToCopyForThis": "이 대화는 시뮬레이션용으로 복사하기에 너무 큽니다(6,400만 자). 캐시 상태 점검은 계속 사용할 수 있습니다.",
  "ui.simulation.theTemporaryBranchCouldNotBeRemoved": "임시 분기 {p0}을(를) 삭제하지 못했습니다.",
  "ui.simulation.theSimulationSTemporaryPresetProfileCouldNotBe": "시뮬레이션의 임시 프리셋 프로필 {p0}을(를) 삭제하지 못했습니다.",
  "ui.simulation.theTemporaryBranchCouldNotBeRemoved2": "임시 분기 {p0}을(를) 삭제하지 못했습니다: {p1}",
  "ui.simulation.simulationFailed": "시뮬레이션에 실패했습니다.",
  "ui.timeline.systemPrompt": "시스템 프롬프트",
  "ui.timeline.character": "캐릭터",
  "ui.timeline.persona": "페르소나",
  "ui.timeline.worldInfo": "월드 정보",
  "ui.timeline.story": "이야기",
  "ui.timeline.injection": "삽입",
  "ui.timeline.memory": "메모리",
  "ui.timeline.extension": "확장",
  "ui.timeline.other": "기타",
  "ui.timeline.new": "새 내용",
  "ui.timeline.recached": "다시 캐시됨",
  "ui.timeline.changed": "변경됨",
  "ui.timeline.added": "추가됨",
  "ui.timeline.removed": "삭제됨",
  "ui.timeline.tok": "약 {p0}토큰",
  "ui.timeline.turn": "턴 {p0} · {p1}",
  "ui.timeline.changeStartsHereInsideYourAllowedTail": "여기서부터 변경되며 허용된 끝부분 내입니다.",
  "ui.timeline.cacheBreaksHereBecauseThisIsOutsideYourTail": "여기서 캐시 깨짐이 발생합니다. 허용된 끝부분 밖이므로 전체 컨텍스트의 캐시가 무효화될 위험이 있습니다.",
  "ui.timeline.depthInThePreviousPrompt": "이전 프롬프트의 깊이 {p0}",
  "ui.timeline.nextD": "다음 깊이 {p0}",
  "ui.timeline.depthOnceSent": "전송 후 깊이 {p0}",
  "ui.timeline.promptTimelineFirstMessageToLast": "프롬프트 타임라인: 첫 메시지부터 마지막까지",
  "ui.timeline.message": "메시지 {p0}",
  "ui.timeline.openDetails": "상세 보기",
  "ui.timeline.promptOverview": "프롬프트 개요",
  "ui.timeline.messages": "{p0} · 메시지 {p1}개",
  "ui.timeline.changeCount": "변경 {p0}개",
  "ui.timeline.of": "{p1}개 중 {p0}개",
  "ui.timeline.previousChange": "이전 변경",
  "ui.timeline.nextChange": "다음 변경",
  "labels.category.Worldinfo": "월드 정보",
  "labels.category.Preset": "프리셋",
  "labels.category.Compose": "구성",
  "labels.category.Regex": "정규식",
  "labels.category.History": "대화 기록",
  "labels.category.Character": "캐릭터",
  "labels.category.Persona": "페르소나",
  "labels.category.Context": "컨텍스트",
  "labels.category.Connection": "연결",
  "labels.category.Simulation": "시뮬레이션",
  "labels.category.DepthMutable": "깊이에 따라 변경",
  "labels.category.Variabled": "변수에 따라 변경",
  "labels.role.system": "시스템",
  "labels.role.user": "사용자",
  "labels.role.assistant": "어시스턴트",
  "labels.role.tool": "도구",
  "labels.role.function": "함수",
  "labels.role.developer": "개발자",
  "labels.field.description": "설명",
  "labels.field.personality": "성격",
  "labels.field.scenario": "시나리오",
  "labels.field.system_prompt": "시스템 프롬프트",
  "labels.field.post_history_instructions": "대화 기록 뒤 지시문",
  "labels.field.persona": "페르소나",
  "labels.field.acceptableDepth": "허용 깊이",
  "labels.field.acceptableTokens": "대화 기록 토큰 한도",
  "labels.field.refreshEvery": "갱신 사이의 성공한 응답 수",
  "labels.field.autoRefreshMinutes": "갱신 간격(분)",
  "labels.field.autoRefreshLimit": "응답당 최대 갱신 횟수",
  "labels.field.forceConsistency": "캐시 일관성 강제 유지",
  "labels.field.refreshEnabled": "예약된 캐시 깨짐 허용",
  "labels.field.autoRefreshEnabled": "캐시 유지",
  "labels.field.cacheTtl": "긴 캐시 유효 시간 설정",
  "ui.timeline.depthShort": "깊이 {p0}",
  "health.regex.anyDepth": "제한 없음",
  "health.scenarios.sample.lantern": "등불",
  "health.scenarios.sample.harbour": "항구",
  "health.scenarios.sample.garden": "정원",
  "health.scenarios.sample.compass": "나침반",
  "health.scenarios.sample.rain": "비",
  "health.scenarios.sample.window": "창문",
  "health.scenarios.sample.bridge": "다리",
  "health.scenarios.sample.letter": "편지",
  "frontend.monitoringOffBadge": "꺼짐",
  "labels.rawRole.system": "시스템",
  "labels.rawRole.user": "사용자",
  "labels.rawRole.assistant": "어시스턴트",
  "labels.rawRole.tool": "도구",
  "labels.rawRole.function": "함수",
  "labels.rawRole.developer": "개발자",
  "guard.plannedCacheRefresh": "계획된 캐시 갱신."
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

// src/settings.ts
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

// src/cache-ttl.ts
var TTL_PROVIDERS = t("cache-ttl.kimiK3AndK31ProOnMoonshot1");
var KEEP_WARM = t("cache-ttl.keepCacheWarmInLumiCacheSettings");

// src/ui/elements.ts
function el(tag, className = "", text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined)
    node.textContent = text;
  return node;
}
function externalLink(label, url) {
  const node = el("a", "lc-link", label);
  node.href = url;
  node.target = "_blank";
  node.rel = "noopener noreferrer";
  return node;
}
function button(label, action, className = "") {
  const node = el("button", `lc-button ${className}`, label);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

// src/ui/settings.ts
function policySettings(value, busy, save) {
  const initial = validateSettings(value), draft = { ...initial }, root = el("div", "lc-policy-settings");
  const fields = [], state = el("span", "lc-muted");
  state.setAttribute("role", "status");
  const apply = button(t("ui.settings.saveSettings"), () => {
    if (fields.some((input) => !input.checkValidity())) {
      fields.find((input) => !input.checkValidity())?.reportValidity();
      return;
    }
    const { hiddenCategories: _filters, ...patch } = draft;
    save(patch);
  }, "lc-primary");
  apply.dataset.setting = "save";
  const update = () => {
    const dirty = JSON.stringify(draft) !== JSON.stringify(initial), valid = fields.every((input) => input.checkValidity());
    apply.disabled = busy || !dirty || !valid;
    state.textContent = !valid ? t("ui.settings.enterValidWholeNumbers") : dirty ? t("ui.settings.unsavedChanges") : "";
  };
  const section = (title) => {
    const group = el("fieldset", "lc-settings-group");
    group.append(el("legend", "", title));
    root.append(group);
    return group;
  };
  const select = (parent, key, title, options) => {
    const row = el("label", "lc-setting-row"), input = el("select", "lc-select");
    input.dataset.setting = key;
    input.setAttribute("aria-label", title);
    input.disabled = busy;
    for (const [value, label] of options) {
      const option = el("option", "", label);
      option.value = value;
      input.append(option);
    }
    input.value = draft[key];
    input.addEventListener("change", () => {
      Object.assign(draft, { [key]: input.value });
      update();
    });
    row.append(el("span", "", title), input);
    parent.append(row);
    return row;
  };
  const number = (parent, key, title, placeholder) => {
    const required = key !== "acceptableDepth" && key !== "acceptableTokens";
    const row = el("label", "lc-setting-row"), input = el("input", "lc-number");
    input.type = "number";
    input.min = required ? "1" : "0";
    input.max = key === "acceptableTokens" ? "2000000" : key === "autoRefreshMinutes" ? "1440" : key === "autoRefreshLimit" ? "1000" : "100000";
    input.step = "1";
    input.required = required;
    input.value = draft[key] === null ? "" : String(draft[key]);
    input.placeholder = placeholder;
    input.disabled = busy;
    input.dataset.setting = key;
    input.setAttribute("aria-label", title);
    fields.push(input);
    const changed = () => {
      Object.assign(draft, { [key]: input.value === "" ? null : Number(input.value) });
      update();
    };
    input.addEventListener("input", changed);
    input.addEventListener("change", changed);
    row.append(el("span", "", title), input);
    parent.append(row);
    return row;
  };
  const toggle = (parent, key, title, subtitle, changed) => {
    const label = el("label", "lc-setting-row lc-switch-row"), copy = el("span", "lc-setting-copy"), input = el("input", "lc-switch");
    input.type = "checkbox";
    input.checked = draft[key];
    input.disabled = busy;
    input.setAttribute("role", "switch");
    input.setAttribute("aria-label", title);
    input.dataset.setting = key;
    input.addEventListener("change", () => {
      draft[key] = input.checked;
      changed();
      update();
    });
    copy.append(el("strong", "", title), el("small", "lc-muted", subtitle));
    label.append(copy, input);
    parent.append(label);
  };
  select(root, "mode", t("ui.settings.cacheBreakBehavior"), [["pause", t("ui.settings.pauseAndReview")], ["warn", t("ui.settings.warnAndSend")], ["off", t("ui.settings.off")]]);
  const tail = section(t("ui.settings.mutableTail"));
  number(tail, "acceptableDepth", t("ui.settings.acceptableDepth"), String(DEFAULT_ACCEPTABLE_DEPTH));
  number(tail, "acceptableTokens", t("ui.settings.historyTokenLimit"), t("ui.settings.notConsidered"));
  tail.append(el("p", "lc-muted", t("ui.settings.depthCountsHistoryMessagesFromTheMostRecentBlank", { p0: DEFAULT_ACCEPTABLE_DEPTH })));
  const force = section(t("ui.settings.consistency"));
  let destination, refresh;
  toggle(force, "forceConsistency", t("ui.settings.forceCacheConsistency"), t("ui.settings.restorePriorPromptContentBeforeSending"), () => {
    destination.hidden = refresh.hidden = !draft.forceConsistency;
  });
  destination = select(force, "overflowPlacement", t("ui.settings.moveOutOfRangeInjections"), [["end", t("ui.settings.afterTheLastMessage")], ["boundary", t("ui.settings.atTheAllowedBoundary")]]);
  destination.hidden = !draft.forceConsistency;
  refresh = section(t("ui.settings.periodicRefresh"));
  refresh.hidden = !draft.forceConsistency;
  let interval;
  toggle(refresh, "refreshEnabled", t("ui.settings.allowScheduledCacheBreaks"), t("ui.settings.applyCurrentPromptChangesAfterASetNumberOf"), () => {
    interval.hidden = !draft.refreshEnabled;
  });
  interval = number(refresh, "refreshEvery", t("ui.settings.successfulRepliesBetweenRefreshes"), "20");
  interval.hidden = !draft.refreshEnabled;
  const lifetime = section(t("ui.settings.cacheLifetime"));
  toggle(lifetime, "cacheTtl", t("ui.settings.setLongCacheLifetime"), t("ui.settings.asksSupportedProvidersToKeepYourCacheLongerAfter"), () => {});
  lifetime.append(el("p", "lc-muted", t("ui.settings.supportedAnthropicAndNanoGPTClaudeConnectionsSetThisIn", { p0: TTL_PROVIDERS })));
  const idle = section(t("ui.settings.keepCacheWarm"));
  let idleFields = [];
  toggle(idle, "autoRefreshEnabled", t("ui.settings.keepCacheWarm"), t("ui.settings.periodicallyResendsTheChatSLastPromptToPrevent"), () => {
    idleFields.forEach((field) => {
      field.hidden = !draft.autoRefreshEnabled;
    });
  });
  idleFields = [number(idle, "autoRefreshMinutes", t("ui.settings.minutesBetweenRefreshes"), "10"), number(idle, "autoRefreshLimit", t("ui.settings.maximumRefreshesAfterEachReply"), "3"), el("p", "lc-muted", t("ui.settings.startsAfterASuccessfulReplySetTheInterval30s"))];
  idle.append(idleFields[2]);
  idleFields.forEach((field) => {
    field.hidden = !draft.autoRefreshEnabled;
  });
  const actions = el("div", "lc-settings-actions");
  actions.append(state, apply);
  root.append(actions);
  update();
  return Object.assign(root, { setBusy(value) {
    busy = value;
    root.querySelectorAll("input,select").forEach((input) => {
      input.disabled = value;
    });
    update();
  } });
}

// src/ui/bridge.ts
class BackendReplyError extends Error {
}

class Bridge {
  ctx;
  pending = new Map;
  unsubscribe;
  disposed = false;
  sequence = 0;
  idPrefix = Date.now().toString(36);
  constructor(ctx) {
    this.ctx = ctx;
    this.unsubscribe = ctx.onBackendMessage((raw) => {
      const message = raw;
      if (message?.type !== "reply")
        return;
      const request = this.pending.get(message.id);
      if (!request)
        return;
      clearTimeout(request.timer);
      this.pending.delete(message.id);
      if (message.error)
        request.reject(new BackendReplyError(message.error));
      else
        request.resolve(message.value);
    });
  }
  call(operation, input) {
    if (this.disposed)
      return Promise.reject(new Error(t("ui.bridge.extensionUnloaded")));
    return new Promise((resolve, reject) => {
      const id = this.ctx.uuid?.v4() ?? `${this.idPrefix}-${++this.sequence}`;
      const timeout = operation === "simulate" ? 300000 : operation === "audit" || operation === "prepareSimulation" ? 120000 : 15000;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(t("ui.bridge.lumiCacheDidNotRespondCheckTheConnectionAndExtension")));
      }, timeout);
      this.pending.set(id, { resolve: (value) => resolve(value), reject, timer });
      try {
        this.ctx.sendToBackend({ type: "request", id, operation, input });
      } catch (error) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(error);
      }
    });
  }
  dispose() {
    this.disposed = true;
    this.unsubscribe();
    for (const request of this.pending.values()) {
      clearTimeout(request.timer);
      request.reject(new Error(t("ui.bridge.extensionUnloaded")));
    }
    this.pending.clear();
  }
}

// src/ui/diff.ts
var markWhitespace = (text) => text.replaceAll(" ", "·").replaceAll("\t", "⇥").replaceAll("\r", "␍").replaceAll(`
`, `↵
`);
var painted = new WeakMap;
function paint(node, text, spans, whitespace) {
  painted.set(node, { text, spans });
  const show = (value) => whitespace ? markWhitespace(value) : value;
  if (!spans?.length) {
    node.textContent = show(text);
    return;
  }
  node.replaceChildren();
  let cursor = 0;
  for (const [start, end] of spans) {
    if (start > cursor)
      node.append(show(text.slice(cursor, start)));
    node.append(el("mark", "lc-word", show(text.slice(start, end))));
    cursor = end;
  }
  if (cursor < text.length)
    node.append(show(text.slice(cursor)));
}
function whenVisible(host, load) {
  const marker = el("div", "lc-more");
  marker.setAttribute("aria-hidden", "true");
  host.append(marker);
  const run = () => {
    load().finally(() => marker.remove());
  };
  if (typeof IntersectionObserver === "undefined") {
    run();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting))
      return;
    observer.disconnect();
    run();
  }, { rootMargin: "600px 0px" });
  observer.observe(marker);
}
var lineNumber = (row) => row.newLine ?? row.oldLine;
var startsLine = (row) => (row.newColumn ?? row.oldColumn ?? 1) <= 1;
function widen(host, value) {
  if (value === undefined)
    return;
  const digits = String(value).length;
  if (digits > Number(host.style.getPropertyValue("--lc-num") || 0))
    host.style.setProperty("--lc-num", String(digits));
}
function foldLabel(item) {
  return t("ui.diff.expandContextUnchangedCharacters", { p0: item.characters.toLocaleString() });
}
function renderPrompt(snapshot, client) {
  return renderMessages(undefined, snapshot, client);
}
function renderDiff(check, client) {
  if (!check.before)
    return el("p", "lc-muted", t("ui.diff.sendAReplyToInspectTheCacheDiff"));
  const root = el("div", "lc-diffs");
  if (check.comparison.routeChanged) {
    const detail = el("details", "lc-change");
    detail.open = true;
    detail.append(el("summary", "", t("ui.diff.connectionModelChanged")));
    const pair = el("div", "lc-pair");
    for (const [label, value] of [[t("ui.diff.before"), check.before.route], [t("ui.diff.after"), check.after.route]]) {
      const panel = el("div");
      panel.append(el("strong", "", label), el("pre", "lc-raw", JSON.stringify(JSON.parse(value), null, 2)));
      pair.append(panel);
    }
    detail.append(pair);
    root.append(detail);
  }
  root.append(renderMessages(check.before, check.after, client, check.comparison.firstMessage));
  return root;
}
function renderMessages(before, after, client, firstMessage) {
  const root = el("div", "lc-diffs"), toolbar = el("div", "lc-toolbar"), list = el("div");
  let showWhitespace = false, includeUnchanged = false, revision = 0;
  const whitespace = el("input");
  whitespace.type = "checkbox";
  const field = el("label", "lc-muted");
  field.append(whitespace, document.createTextNode(t("ui.diff.showWhitespace")));
  toolbar.append(field);
  const include = el("input");
  include.type = "checkbox";
  const includeField = el("label", "lc-muted");
  includeField.append(include, document.createTextNode(t("ui.diff.includeUnchangedMessages")));
  toolbar.append(includeField);
  includeField.hidden = !before;
  const display = el("details", "lc-diff-options");
  display.append(el("summary", "", t("ui.diff.displayOptions")), toolbar);
  root.append(display, list);
  whitespace.addEventListener("change", () => {
    showWhitespace = whitespace.checked;
    for (const node of root.querySelectorAll(".lc-line-text")) {
      const value = painted.get(node);
      if (value)
        paint(node, value.text, value.spans, showWhitespace);
    }
  });
  include.addEventListener("change", () => {
    includeUnchanged = include.checked;
    load();
  });
  function line(row, host) {
    const kind = before ? row.kind : "context";
    const node = el("div", `lc-diff-row lc-${kind}${before ? "" : " lc-reference"}`);
    const number = lineNumber(row);
    widen(host, number);
    const gutter = el("span", "lc-line-number", startsLine(row) && number !== undefined ? String(number) : "");
    if (row.oldLine !== undefined && row.newLine !== undefined && row.oldLine !== row.newLine)
      gutter.title = t("ui.diff.lineBeforeNow", { p0: row.oldLine, p1: row.newLine });
    const sign = kind === "add" ? "+ " : kind === "remove" ? "− " : "  ";
    const value = el("span", "lc-line-text");
    paint(value, `${sign}${row.text}`, row.spans?.map(([start, end]) => [start + sign.length, end + sign.length]), showWhitespace);
    node.append(gutter, value);
    return node;
  }
  function showPage(host, id, first, fold) {
    host.replaceChildren();
    if (first.note)
      host.append(el("p", "lc-muted", first.note));
    const rows = el("div", "lc-diff");
    host.append(rows);
    let collapsePrevious;
    const append = (page) => {
      for (const item of page.items) {
        if (item.kind !== "fold") {
          rows.append(line(item, rows));
          continue;
        }
        const holder = el("div", "lc-fold"), context = el("div");
        let opened = false, loading = false;
        const collapse = () => {
          context.replaceChildren();
          opened = false;
          expand.setAttribute("aria-expanded", "false");
        };
        const expand = button(foldLabel(item), () => {
          if (opened) {
            collapse();
            return;
          }
          if (loading)
            return;
          loading = true;
          expand.disabled = true;
          client.call("diffPage", { id, fold: item.id, cursor: 0 }).then((next) => {
            collapsePrevious?.();
            collapsePrevious = collapse;
            opened = true;
            expand.setAttribute("aria-expanded", "true");
            showPage(context, id, next, item.id);
          }).catch((error) => context.replaceChildren(el("p", "lc-error", errorText(error)))).finally(() => {
            loading = false;
            expand.disabled = false;
          });
        });
        expand.setAttribute("aria-expanded", "false");
        holder.append(expand, context);
        rows.append(holder);
      }
      if (page.next === undefined)
        return;
      whenVisible(rows, () => client.call("diffPage", { id, cursor: page.next, fold }).then(append).catch((error) => {
        rows.append(el("p", "lc-error", errorText(error)));
      }));
    };
    append(first);
  }
  function message(change, open) {
    const details = el("details", "lc-change"), body = el("div", "lc-message-diff");
    const identity = t("ui.diff.message", { p0: (change.newIndex ?? change.oldIndex ?? 0) + 1, p1: change.depth !== undefined ? t("ui.diff.depth", { p0: change.depth }) : change.nextDepth !== undefined ? t("ui.diff.nextDepth", { p0: change.nextDepth }) : "" });
    details.append(el("summary", "", `${roleLabel(change.role)} · ${identity}${before && change.kind === "added" ? t("ui.diff.added") : before && change.kind === "removed" ? t("ui.diff.removed") : ""}`), body);
    let rendered = false, request = 0;
    const show = () => {
      if (!details.open) {
        request++;
        rendered = false;
        body.replaceChildren();
        return;
      }
      if (rendered)
        return;
      rendered = true;
      const active = ++request;
      for (const part of change.headerChanged ? ["header", "body"] : ["body"]) {
        const panel = el("div");
        if (part === "header")
          body.append(el("h3", "", t("ui.diff.messageMetadataChanged")));
        panel.append(el("p", "lc-muted", t("ui.diff.loadingDiff")));
        body.append(panel);
        client.call("diffOpen", { before: before?.reference, after: after.reference, oldIndex: change.oldIndex, newIndex: change.newIndex, part }).then((result) => {
          if (active === request)
            showPage(panel, result.id, result.page);
        }).catch((error) => {
          if (active === request)
            panel.replaceChildren(el("p", "lc-error", errorText(error)));
        });
      }
    };
    details.addEventListener("toggle", show);
    if (open) {
      details.open = true;
      show();
    }
    return details;
  }
  async function load() {
    const current = ++revision;
    list.replaceChildren(el("p", "lc-muted", t("ui.diff.loadingChangedMessages")));
    try {
      if (!after.reference || before && !before.reference)
        throw new Error(t("ui.diff.promptReferenceUnavailableRefreshTheCacheCheck"));
      const first = await client.call("diffList", { before: before?.reference, after: after.reference, cursor: 0, includeUnchanged });
      if (current !== revision)
        return;
      list.replaceChildren();
      if (first.unchanged)
        list.append(el("p", "lc-muted", t("ui.diff.unchangedMessages", { p0: first.unchanged.toLocaleString(), p1: includeUnchanged ? t("ui.diff.included") : t("ui.diff.hidden") })));
      if (first.note)
        list.append(el("p", "lc-muted", first.note));
      const items = el("div");
      list.append(items);
      const append = (page) => {
        for (const item of page.items)
          items.append(message(item, page.cursor === 0 && (page.total === 1 || (before ? item.oldIndex !== undefined && item.oldIndex === firstMessage : item.newIndex === 0))));
        if (page.next === undefined)
          return;
        whenVisible(list, async () => {
          try {
            const next = await client.call("diffList", { before: before?.reference, after: after.reference, cursor: page.next, includeUnchanged });
            if (current === revision)
              append(next);
          } catch (error) {
            if (current === revision)
              list.append(el("p", "lc-error", errorText(error)));
          }
        });
      };
      append(first);
    } catch (error) {
      if (current === revision)
        list.replaceChildren(el("p", "lc-error", errorText(error)));
    }
  }
  load();
  return root;
}
function renderTurnDiff(before, after, target, client) {
  const root = el("div", "lc-sbs-root");
  const paired = !!before && target.oldIndex !== undefined && target.newIndex !== undefined && !target.same;
  const onlyBefore = target.newIndex === undefined;
  let showWhitespace = false;
  if (paired) {
    const toggle = el("input");
    toggle.type = "checkbox";
    const field = el("label", "lc-muted lc-sbs-tools");
    field.append(toggle, document.createTextNode(t("ui.diff.showWhitespace")));
    root.append(field);
    toggle.addEventListener("change", () => {
      showWhitespace = toggle.checked;
      for (const node of root.querySelectorAll(".lc-line-text")) {
        const value = painted.get(node);
        if (value)
          paint(node, value.text, value.spans, showWhitespace);
      }
    });
  }
  function stream(host, id, first, fold) {
    const rows = el("div", `lc-sbs${paired ? "" : " lc-sbs-single"}`);
    host.append(rows);
    let waiting = [];
    const cell = (row) => {
      const node = el("div", `lc-sbs-cell${row && paired ? ` lc-${row.kind === "equal" ? "context" : row.kind}` : ""}${row ? "" : " lc-sbs-empty"}`);
      if (!row)
        return node;
      const number = paired && row.kind === "remove" ? row.oldLine : lineNumber(row);
      widen(rows, number);
      const text = el("span", "lc-line-text");
      paint(text, row.text, paired ? row.spans : undefined, showWhitespace);
      node.append(el("span", "lc-line-number", startsLine(row) && number !== undefined ? String(number) : ""), text);
      return node;
    };
    const add = (row) => {
      if (!paired) {
        const line = el("div", "lc-sbs-row");
        line.append(cell(row));
        rows.append(line);
        return;
      }
      if (row.kind === "add" && waiting.length) {
        const line = waiting.shift();
        line.lastElementChild.replaceWith(cell(row));
        return;
      }
      const line = el("div", "lc-sbs-row");
      rows.append(line);
      if (row.kind === "remove") {
        line.append(cell(row), cell());
        waiting.push(line);
        return;
      }
      waiting = [];
      if (row.kind === "add")
        line.append(cell(), cell(row));
      else
        line.append(cell(row), cell(row));
    };
    const expandFold = (item, holder, control) => {
      client.call("diffPage", { id, fold: item.id, cursor: 0 }).then((next) => {
        control?.remove();
        stream(holder, id, next, item.id);
      }).catch((error) => holder.append(el("p", "lc-error", errorText(error))));
    };
    const append = (page) => {
      for (const item of page.items) {
        if (item.kind !== "fold") {
          add(item);
          continue;
        }
        waiting = [];
        const holder = el("div", "lc-fold");
        rows.append(holder);
        if (page.items.length === 1 && page.next === undefined) {
          expandFold(item, holder);
          continue;
        }
        const control = button(foldLabel(item), () => {
          control.disabled = true;
          expandFold(item, holder, control);
        });
        holder.append(control);
      }
      if (page.next === undefined)
        return;
      whenVisible(rows, () => client.call("diffPage", { id, cursor: page.next, fold }).then(append).catch((error) => {
        rows.append(el("p", "lc-error", errorText(error)));
      }));
    };
    append(first);
  }
  const open = (part, host) => {
    const loading = el("p", "lc-muted", t("ui.diff.loading"));
    host.append(loading);
    const reference = onlyBefore ? before?.reference : after.reference, index = onlyBefore ? target.oldIndex : target.newIndex;
    const input = paired ? { before: before.reference, after: after.reference, oldIndex: target.oldIndex, newIndex: target.newIndex, part } : { after: reference, newIndex: index, part };
    client.call("diffOpen", input).then((result) => {
      loading.remove();
      if (result.page.note)
        host.append(el("p", "lc-muted", result.page.note));
      stream(host, result.id, result.page);
    }).catch((error) => loading.replaceWith(el("p", "lc-error", errorText(error))));
  };
  if (paired) {
    const heads = el("div", "lc-sbs-heads");
    heads.append(el("strong", "", t("ui.diff.before")), el("strong", "", t("ui.diff.now")));
    root.append(heads);
    if (target.headerChanged) {
      const panel = el("div");
      root.append(el("h3", "", t("ui.diff.messageMetadataChanged")), panel);
      open("header", panel);
      root.append(el("h3", "", t("ui.diff.messageText")));
    }
  }
  const panel = el("div");
  root.append(panel);
  open("body", panel);
  return root;
}

// src/ui/styles.ts
var ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></svg>`;
var STYLES = `
:has(> div > [data-spindle-drawer-tab] > .lc-root) { padding-top:0!important; padding-left:0!important; padding-right:0!important; }
[data-spindle-drawer-tab]:has(> .lc-root) { height:100%; min-height:0; }
.lc-root {
  --lc-text:var(--lumiverse-text,#eee9f3); --lc-muted:var(--lumiverse-text-muted,#b7afc5);
  --lc-accent:var(--lumiverse-primary-text,var(--lumiverse-primary,#b9a2ed)); --lc-primary:var(--lumiverse-primary,#b9a2ed);
  --lc-bg:var(--lumiverse-bg,#15121c); --lc-panel:var(--lumiverse-bg-elevated,#211c29);
  --lc-line:var(--lumiverse-border,#38323f); --lc-soft:color-mix(in srgb,var(--lc-text) 5%,var(--lc-bg));
  --lc-risk:color-mix(in srgb,var(--lc-text) 55%,var(--lumiverse-warning,#d8aa55));
  --lc-issue:color-mix(in srgb,var(--lc-text) 35%,var(--lumiverse-danger,#e78898));
  color:var(--lc-text); background:var(--lc-bg); font:13px/1.5 var(--lumiverse-font-family,system-ui,sans-serif);
  display:flex; flex-direction:column; height:100%; min-height:0; min-width:0; container-type:inline-size;
}
.lc-root *, .lc-root *::before, .lc-root *::after { box-sizing:border-box; }
.lc-root [hidden] { display:none!important; }
.lc-root h3 { font-size:14px; font-weight:600; letter-spacing:-.2px; margin:0; }
.lc-root p { margin:8px 0; }
.lc-root .lc-muted { color:var(--lc-muted); font-size:11px; line-height:1.6; }
.lc-icon { width:17px; height:17px; flex:none; }
.lc-app-toolbar { display:flex; align-items:center; gap:8px; flex:none; padding:12px; border-bottom:1px solid var(--lc-line); }
.lc-tabs { display:flex; flex:1; min-width:0; gap:3px; padding:3px; border:1px solid color-mix(in srgb,var(--lc-line) 75%,transparent); border-radius:13px; background:var(--lc-soft); }
.lc-button,.lc-select { font:inherit; color:inherit; border:1px solid var(--lc-line); background:var(--lc-panel); border-radius:10px; padding:8px 12px; line-height:1.35; }
.lc-button { display:inline-flex; align-items:center; justify-content:center; gap:7px; cursor:pointer; min-height:36px; transition:background .15s,border-color .15s,color .15s; }
.lc-button:hover:not(:disabled) { border-color:var(--lc-accent); background:color-mix(in srgb,var(--lc-accent) 8%,var(--lc-panel)); }
.lc-button:disabled { opacity:.5; cursor:default; }
.lc-tab { flex:1; padding:8px 5px; min-height:36px; background:transparent; border-color:transparent; font-size:12px; font-weight:550; color:var(--lc-muted); white-space:nowrap; }
.lc-tab[aria-selected=true] { color:var(--lc-accent); background:var(--lc-panel); border-color:color-mix(in srgb,var(--lc-accent) 22%,var(--lc-line)); box-shadow:0 1px 5px #00000015; }
.lc-icon-button { width:36px; padding:8px; border-color:transparent; background:transparent; flex:none; color:var(--lc-muted); }
.lc-icon-button[aria-expanded=true] { color:var(--lc-accent); background:var(--lc-soft); }
.lc-primary { color:var(--lumiverse-primary-contrast,#191220); background:var(--lc-primary); border-color:transparent; font-weight:600; }
.lc-primary:hover:not(:disabled) { color:var(--lumiverse-primary-contrast,#191220); background:var(--lc-primary); filter:brightness(1.08); }
.lc-quiet-button { background:transparent; border-color:transparent; color:var(--lc-muted); font-size:11px; padding:7px 9px; }
.lc-text-button { border-color:transparent; background:transparent; color:var(--lc-accent); font-size:12px; }
.lc-root :is(button,input,select,summary,[tabindex]):focus-visible { outline:2px solid var(--lc-accent); outline-offset:3px; }
.lc-content:focus-visible { outline-offset:-3px!important; }
.lc-content { flex:1; min-width:0; min-height:0; overflow:auto; padding:18px 14px 28px; scrollbar-width:thin; scrollbar-color:var(--lc-line) transparent; }
.lc-app-error { padding:0 14px; flex:none; }
.lc-app-error:empty { display:none; }
.lc-settings { flex:none; padding:12px 16px; border-bottom:1px solid var(--lc-line); background:var(--lc-soft); max-height:65%; overflow:auto; scrollbar-width:thin; }
.lc-policy-settings { display:grid; gap:14px; }
.lc-settings-actions { display:flex; align-items:center; justify-content:space-between; gap:10px; }
.lc-root .lc-count-depth { color:var(--lc-muted); background:var(--lc-soft); }
.lc-settings-group { min-width:0; margin:0; padding:12px; border:1px solid var(--lc-line); border-radius:12px; display:grid; gap:12px; }
.lc-settings-group legend { color:var(--lc-muted); font-size:11px; font-weight:600; padding:0 6px; }
.lc-setting-copy { display:flex; flex-direction:column; gap:3px; min-width:0; }
.lc-setting-copy strong { font-weight:550; }
.lc-setting-row > span { min-width:0; }
.lc-setting-row > select { max-width:55%; }
.lc-number { width:112px; flex:none; font:inherit; color:var(--lc-text); background:var(--lc-panel); border:1px solid var(--lc-line); border-radius:8px; padding:8px; }
.lc-number::placeholder { font-size:10px; color:var(--lc-muted); opacity:1; }
.lc-switch { appearance:none; width:36px; height:22px; flex:none; border:1px solid var(--lc-line); border-radius:20px; background:var(--lc-panel); position:relative; cursor:pointer; transition:background .15s; }
.lc-switch::after { content:""; position:absolute; width:14px; height:14px; border-radius:50%; top:3px; left:3px; background:var(--lc-muted); transition:transform .15s; }
.lc-switch:checked { background:var(--lc-primary); border-color:var(--lc-primary); }
.lc-switch:checked::after { transform:translateX(14px); background:var(--lumiverse-primary-contrast,#191220); }
.lc-switch:disabled { opacity:.5; cursor:default; }
.lc-policy-status { font-size:11px; color:var(--lc-accent); padding:9px 12px; background:var(--lc-soft); border-radius:10px; }
.lc-setting-row { display:flex; align-items:center; gap:10px; justify-content:space-between; font-size:12px; }
.lc-select { min-width:0; max-width:100%; font-size:12px; padding:8px; }
.lc-select option { background:var(--lc-panel); color:var(--lc-text); }
.lc-section-toolbar { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:18px; min-height:36px; }
.lc-health-pill { display:inline-flex; align-items:center; flex-wrap:wrap; gap:2px; max-width:100%; padding:4px; border:1px solid var(--lc-line); border-radius:20px; background:var(--lc-soft); font-size:12px; font-weight:550; font-variant-numeric:tabular-nums; }
.lc-pill-toggle { border:0; border-radius:16px; background:transparent; padding:7px 9px; min-height:34px; font-size:11px; }
.lc-pill-toggle[aria-pressed=false] { opacity:.5; text-decoration:line-through; }
.lc-pill-toggle[aria-pressed=true] { background:var(--lc-panel); box-shadow:0 1px 3px #00000012; }
.lc-pill-part { padding:5px 8px; }
.lc-depth-ink,.lc-depth-group .lc-group-icon { color:var(--lc-muted); }
.lc-count-depth { color:var(--lc-muted); background:var(--lc-soft); }
.lc-depth-status { display:inline-flex; flex:none; margin-top:1px; }
.lc-depth-status .lc-icon { width:16px; height:16px; stroke-width:2; }
.lc-depth-fail { color:var(--lumiverse-danger,#e78898); }
.lc-depth-pass { color:var(--lumiverse-success,#79c99e); }
.lc-pill-divider { color:var(--lc-line); font-weight:400; }
.lc-pill-part { white-space:nowrap; }
.lc-risk-ink { color:var(--lc-risk); }
.lc-variabled-ink,.lc-variabled-group .lc-group-icon { color:#5b9dff; }
.lc-dot-variabled { background:#5b9dff; }
.lc-count-variabled { color:#5b9dff; background:color-mix(in srgb,#5b9dff 14%,transparent); }
.lc-issue-ink { color:var(--lc-issue); }
.lc-updating { opacity:.65; }
.lc-health-pending { font-size:12px; color:var(--lc-muted); padding:9px 0; }
.lc-groups { display:flex; flex-direction:column; gap:10px; }
.lc-pinned { border:1px solid var(--lc-issue); border-radius:9px; background:color-mix(in srgb,var(--lc-issue) 6%,transparent); }
.lc-pinned-risk { border-color:color-mix(in srgb,var(--lc-risk) 60%,transparent); background:color-mix(in srgb,var(--lc-risk) 6%,transparent); }
.lc-pinned-summary { display:flex; align-items:center; gap:9px; padding:8px 12px; font-size:12px; }
.lc-pinned-summary > strong { flex:1; min-width:0; }
.lc-pinned-summary > .lc-dot { margin-top:0; }
.lc-pinned-body { display:flex; flex-direction:column; gap:4px; padding:0 12px 10px 26px; }
.lc-pinned-body p { margin:0; font-size:12px; overflow-wrap:anywhere; }
.lc-group { border:1px solid var(--lc-line); border-radius:13px; background:color-mix(in srgb,var(--lc-panel) 55%,var(--lc-bg)); overflow:hidden; }
.lc-root summary { cursor:pointer; list-style:none; }
.lc-root summary::-webkit-details-marker { display:none; }
.lc-group-summary,.lc-subgroup-summary,.lc-finding-summary { display:flex; align-items:center; gap:10px; min-height:48px; padding:12px; }
.lc-group-summary:hover,.lc-subgroup-summary:hover,.lc-finding-summary:hover { background:color-mix(in srgb,var(--lc-accent) 5%,transparent); }
.lc-group-icon { color:var(--lc-accent); width:18px; height:18px; }
.lc-group-name { flex:1; font-size:13px; font-weight:600; letter-spacing:.1px; }
.lc-count { display:inline-grid; place-items:center; min-width:25px; height:24px; padding:0 7px; font-size:11px; font-variant-numeric:tabular-nums; border-radius:8px; color:var(--lc-risk); background:color-mix(in srgb,var(--lc-risk) 9%,transparent); }
.lc-count-issue { color:var(--lc-issue); background:color-mix(in srgb,var(--lc-issue) 9%,transparent); }
.lc-chevron { width:13px; height:13px; color:var(--lc-muted); transition:transform .16s; }
details[open] > summary > .lc-chevron { transform:rotate(90deg); }
.lc-group[open] > .lc-group-summary { border-bottom:1px solid var(--lc-line); }
.lc-group-body { padding:4px 10px 8px; }
.lc-subgroup + .lc-subgroup { border-top:1px solid var(--lc-line); }
.lc-subgroup-summary { padding:10px 3px; }
.lc-subgroup > .lc-findings-list { border-left:1px solid var(--lc-line); margin-left:8px; padding-left:9px; }
.lc-row-copy { flex:1; min-width:0; display:flex; flex-direction:column; gap:4px; }
.lc-row-copy strong { font-size:12px; font-weight:550; overflow-wrap:anywhere; }
.lc-row-copy small { font-size:10px; }
.lc-finding-row + .lc-finding-row { border-top:1px solid color-mix(in srgb,var(--lc-line) 60%,transparent); }
.lc-finding-summary { padding:11px 4px; gap:8px; align-items:flex-start; }
.lc-finding-summary > .lc-chevron { margin-top:4px; }
.lc-dot { width:5px; height:5px; border-radius:50%; background:var(--lc-risk); flex:none; margin-top:7px; }
.lc-dot-issue { background:var(--lc-issue); }
.lc-reasons { display:flex; flex-wrap:wrap; gap:3px 8px; color:var(--lc-muted); font-size:10px; }
.lc-reason { overflow-wrap:anywhere; }
.lc-finding-body { padding:0 17px 12px; font-size:12px; }
.lc-finding-body p { margin:5px 0; }
.lc-explanation + .lc-explanation { margin-top:14px; }
.lc-explanation > strong { font-size:11px; font-weight:600; }
.lc-fix { color:var(--lc-muted); }
.lc-evidence { display:flex; flex-wrap:wrap; gap:5px; margin:7px 0; }
.lc-evidence code { color:var(--lc-accent); background:var(--lc-soft); border-radius:6px; padding:3px 6px; font:11px/1.5 ui-monospace,Consolas,monospace; overflow-wrap:anywhere; }
.lc-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; min-height:220px; padding:28px 16px; gap:9px; }
.lc-empty-icon { width:42px; height:42px; padding:10px; box-sizing:content-box; border:1px solid color-mix(in srgb,var(--lc-accent) 20%,var(--lc-line)); border-radius:20px; background:var(--lc-soft); color:var(--lc-accent); margin-bottom:6px; }
.lc-empty p { margin:0; max-width:240px; }
.lc-skeleton { display:grid; gap:10px; }
.lc-skeleton > div { height:50px; border-radius:13px; background:linear-gradient(100deg,var(--lc-soft) 30%,color-mix(in srgb,var(--lc-text) 9%,var(--lc-bg)) 50%,var(--lc-soft) 70%); background-size:200% 100%; animation:lc-shimmer 1.8s ease-in-out infinite; }
.lc-inline-status { color:var(--lc-muted); font-size:11px; }
.lc-error { color:var(--lc-issue); white-space:pre-wrap; overflow-wrap:anywhere; font-size:12px; }
.lc-error-detail { border-left:2px solid var(--lc-issue); padding:8px 12px; margin:12px 0; color:var(--lc-issue); font-size:12px; }
.lc-error-detail > summary { font-weight:600; }
.lc-progress-card { display:flex; align-items:center; gap:12px; padding:18px 14px; border:1px solid var(--lc-line); border-radius:13px; font-size:12px; }
.lc-progress-card > span { flex:1; }
.lc-spin { animation:lc-spin 1.5s linear infinite; }
.lc-run-details { border-top:1px solid var(--lc-line); margin-top:14px; font-size:12px; }
.lc-run-details > summary { padding:12px 0; color:var(--lc-muted); display:flex; justify-content:space-between; align-items:center; }
.lc-run-details > summary::after { content:'+'; font-size:16px; }
.lc-run-details[open] > summary::after { content:'−'; }
.lc-details-body { padding:0 0 12px; }
.lc-details-body summary { padding:8px 0; color:var(--lc-accent); }
.lc-review-status { display:flex; align-items:center; gap:8px; color:var(--lc-risk); font-size:13px; font-weight:550; margin-bottom:12px; }
.lc-prefix-caption { margin:4px 0 12px!important; }
.lc-modal { display:block; height:auto; padding:18px; container-type:normal; }
.lc-actions { display:flex; justify-content:flex-end; gap:8px; position:sticky; bottom:0; padding:14px 0 4px; background:var(--lc-bg); }
.lc-review-expiry { text-align:right; margin:5px 0 0!important; }
.lc-toolbar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
.lc-toolbar label { display:inline-flex; align-items:center; gap:5px; }
.lc-toolbar input[type=checkbox] { accent-color:var(--lc-primary); }
.lc-diff-options > summary { font-size:11px; color:var(--lc-muted); padding:6px 0; }
.lc-diff-options .lc-toolbar { padding:8px 0; }
.lc-change { border:1px solid var(--lc-line); border-radius:10px; margin:10px 0; overflow:hidden; }
.lc-change > summary { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:11px 12px; font-size:12px; font-weight:550; }
.lc-change > summary::after { content:'⌄'; color:var(--lc-muted); }
.lc-change[open] > summary::after { transform:rotate(180deg); }
.lc-diff,.lc-raw { font:11px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace; tab-size:4; white-space:pre-wrap; overflow-wrap:anywhere; margin:0; padding:12px; }
.lc-raw { max-height:420px; overflow:auto; scrollbar-width:thin; scrollbar-color:var(--lc-line) transparent; }
.lc-diff { padding:0; white-space:normal; --lc-num:1; }
.lc-diff-row { display:grid; grid-template-columns:calc(var(--lc-num) * 1ch + 8px) minmax(0,1fr); width:100%; font:11px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace; }
.lc-line-number { user-select:none; color:var(--lc-muted); text-align:right; padding:0 4px 0 2px; font-size:10px; font-variant-numeric:tabular-nums; }
.lc-line-text { white-space:pre-wrap; overflow-wrap:anywhere; padding:0 6px; min-height:19px; min-width:0; }
.lc-word { color:inherit; border-radius:2px; background:transparent; }
.lc-add .lc-word { background:color-mix(in srgb,#399c66 48%,transparent); }
.lc-remove .lc-word { background:color-mix(in srgb,#c85b69 52%,transparent); }
.lc-more { height:1px; }
.lc-fold { background:color-mix(in srgb,var(--lc-accent) 6%,var(--lc-bg)); padding:5px; }
.lc-fold > .lc-button { width:100%; white-space:normal; text-align:left; justify-content:flex-start; border-color:transparent; background:transparent; font-size:11px; }
.lc-add { background:color-mix(in srgb,#399c66 16%,transparent); color:var(--lc-text); border-left:2px solid #55ba81; }
.lc-remove { background:color-mix(in srgb,#c85b69 16%,transparent); color:var(--lc-text); border-left:2px solid #da7c89; }
.lc-context { color:var(--lc-muted); border-left:2px solid transparent; }
.lc-reference { color:var(--lc-text); }
.lc-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; padding:12px; }
.lc-pair strong { color:var(--lc-muted); font-size:11px; }
.lc-raw { background:var(--lc-soft); border:1px solid var(--lc-line); border-radius:7px; }
.lc-full { border-top:1px solid var(--lc-line); }
.lc-health { display:flex; flex-direction:column; min-height:100%; }
.lc-health:has(> .lc-sim) { height:100%; }
.lc-link { color:var(--lc-accent); text-decoration:underline; text-underline-offset:2px; }
.lc-promo { margin:auto 0 0!important; padding-top:16px; color:var(--lc-muted); font-size:11px; line-height:1.6; }
.lc-promo strong { color:var(--lc-text); font-weight:600; }
.lc-root {
  --k-system:#8f8cf0; --k-character:#e58fc0; --k-persona:#d3a062; --k-world:#46b6a2; --k-story:#7f8c9c;
  --k-injection:#e39b37; --k-memory:#5aa7e6; --k-extension:#b48cf0; --k-other:#8d8d8d;
  --lc-bad:var(--lumiverse-danger,#e05a6d); --lc-ok:var(--lumiverse-success,#55ba81); --lc-warn:var(--lumiverse-warning,#d8aa55);
}
[data-kind=system] { --k:var(--k-system); } [data-kind=character] { --k:var(--k-character); } [data-kind=persona] { --k:var(--k-persona); }
[data-kind=world] { --k:var(--k-world); } [data-kind=story] { --k:var(--k-story); } [data-kind=injection] { --k:var(--k-injection); }
[data-kind=memory] { --k:var(--k-memory); } [data-kind=extension] { --k:var(--k-extension); } [data-kind=other] { --k:var(--k-other); }
.lc-live-title { display:flex; flex-direction:column; min-width:0; }
.lc-sim { display:flex; flex-direction:column; flex:1 0 auto; min-height:0; gap:10px; }
.lc-sim > .lc-section-toolbar { margin-bottom:0; }
.lc-verdict { display:flex; flex-wrap:wrap; align-items:center; gap:4px 8px; padding:10px 12px; border-radius:11px; border:1px solid var(--lc-line); font-size:13px; }
.lc-verdict strong { font-weight:600; }
.lc-verdict-bad { border-color:color-mix(in srgb,var(--lc-bad) 45%,var(--lc-line)); background:color-mix(in srgb,var(--lc-bad) 9%,transparent); }
.lc-verdict-bad .lc-icon { color:var(--lc-bad); }
.lc-verdict-good { border-color:color-mix(in srgb,var(--lc-ok) 40%,var(--lc-line)); background:color-mix(in srgb,var(--lc-ok) 8%,transparent); }
.lc-verdict-good .lc-icon { color:var(--lc-ok); }
.lc-tests { display:flex; flex-direction:column; gap:6px; }
.lc-test-group { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }
.lc-test-group-name { flex:0 0 100%; color:var(--lc-muted); font-size:10px; font-weight:600; }
.lc-test { min-height:32px; padding:5px 10px; font-size:11px; border-radius:16px; gap:6px; background:transparent; }
.lc-test > i { width:7px; height:7px; border-radius:50%; background:var(--lc-ok); }
.lc-test-broken > i { background:var(--lc-bad); }
.lc-test-allowed > i { background:var(--lc-warn); }
.lc-test[aria-pressed=true] { background:var(--lc-panel); border-color:var(--lc-accent); font-weight:600; }
.lc-test-card { padding:0 2px; }
.lc-test-card p { margin:3px 0; }
.lc-test-purpose { color:var(--lc-muted); font-size:11px; }
.lc-test-result { font-size:12px; font-weight:550; overflow-wrap:anywhere; }
.lc-meter { display:flex; height:6px; gap:1px; border-radius:3px; overflow:hidden; margin:7px 0 4px; background:var(--lc-soft); }
.lc-meter > i { flex:0 0 0; min-width:0; }
.lc-meter-kept { background:var(--lc-ok); } .lc-meter-lost { background:var(--lc-bad); } .lc-meter-new { background:var(--lc-accent); }
.lc-meter-risk .lc-meter-kept { background:repeating-linear-gradient(135deg,var(--lc-bad) 0 3px,var(--lc-ok) 3px 8px); }
.lc-meter-copy-risk { color:var(--lc-bad); }
.lc-tl { display:flex; flex-direction:column; flex:1 1 auto; min-height:400px; gap:7px; }
.lc-tl-head { display:flex; align-items:flex-start; justify-content:space-between; gap:8px; }
.lc-tl-legend { display:flex; flex-wrap:wrap; gap:3px 9px; min-width:0; }
.lc-tl-key { display:inline-flex; align-items:center; gap:4px; font-size:10px; color:var(--lc-muted); overflow-wrap:anywhere; }
.lc-tl-key > i { flex:none; width:8px; height:8px; border-radius:2px; background:var(--k); }
.lc-tl-nav { display:flex; align-items:center; gap:3px; flex:none; }
.lc-tl-nav .lc-muted { margin-right:3px; white-space:nowrap; }
.lc-tl-step { width:28px; min-height:28px; padding:0; }
.lc-tl-body { display:flex; flex:1 1 0; min-height:0; gap:6px; }
.lc-rail { position:relative; flex:none; width:34px; border:1px solid var(--lc-line); border-radius:8px; overflow:hidden; background:var(--lc-soft); cursor:grab; touch-action:none; user-select:none; }
.lc-rail[data-dragging] { cursor:grabbing; }
.lc-rail-band { position:absolute; left:0; right:0; background:color-mix(in srgb,var(--k) 72%,var(--lc-bg)); }
.lc-rail-problem { background:var(--k); box-shadow:inset 0 0 0 1px var(--lc-bad),inset -9px 0 0 var(--lc-bad); z-index:2; }
.lc-tl-tolerated .lc-rail-problem { box-shadow:inset 0 0 0 1px var(--lc-warn),inset -9px 0 0 var(--lc-warn); }
.lc-rail-lost { position:absolute; left:0; right:0; z-index:1; pointer-events:none; background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--lc-bad) 40%,transparent) 0 3px,transparent 3px 7px); }
.lc-tl-tolerated .lc-rail-lost { background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--lc-warn) 35%,transparent) 0 3px,transparent 3px 7px); }
.lc-rail-thumb { position:absolute; left:0; right:0; z-index:3; pointer-events:none; border:2px solid var(--lc-text); border-radius:5px; background:color-mix(in srgb,var(--lc-text) 16%,transparent); }
.lc-tl-list { position:relative; flex:1; min-width:0; overflow-y:auto; overflow-x:hidden; display:flex; flex-direction:column; gap:3px; padding-right:2px; scrollbar-width:none; }
.lc-tl-list::-webkit-scrollbar { display:none; }
.lc-tl-break { flex:none; margin:6px 0 3px; padding:6px 8px; border-radius:7px; font-size:11px; font-weight:600; color:var(--lc-bad); background:color-mix(in srgb,var(--lc-bad) 12%,transparent); }
.lc-tl-tolerated .lc-tl-break { color:var(--lc-warn); background:color-mix(in srgb,var(--lc-warn) 12%,transparent); }
.lc-turn { flex:none; display:flex; align-items:stretch; justify-content:flex-start; gap:8px; width:100%; min-height:56px; padding:0 8px 0 0; border-radius:8px; text-align:left; overflow:hidden; background:color-mix(in srgb,var(--lc-panel) 60%,var(--lc-bg)); }
.lc-turn-stripe { flex:none; width:6px; display:flex; flex-direction:column; }
.lc-turn-stripe > i { flex:1 1 0; min-height:2px; background:var(--k); }
.lc-turn-copy { flex:1; min-width:0; display:flex; flex-direction:column; justify-content:center; gap:1px; padding:5px 0; }
.lc-turn-title { display:flex; align-items:baseline; gap:6px; min-width:0; }
.lc-turn-kind { flex:none; font-size:10px; font-weight:600; color:color-mix(in srgb,var(--k) 75%,var(--lc-text)); }
.lc-turn-name { min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-size:11px; font-weight:550; }
.lc-turn-preview { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-size:10px; color:var(--lc-muted); }
.lc-turn-meta { flex:none; display:flex; flex-direction:column; align-items:flex-end; justify-content:center; gap:2px; font-size:10px; color:var(--lc-muted); }
.lc-turn-status { font-weight:600; }
.lc-turn-depth { font-variant-numeric:tabular-nums; opacity:.8; }
.lc-turn[data-status=rewritten] { opacity:.62; }
.lc-turn[data-status=new] .lc-turn-status { color:var(--lc-accent); }
.lc-turn:is([data-status=changed],[data-status=added],[data-status=removed]) { border-color:var(--lc-bad); background:color-mix(in srgb,var(--lc-bad) 11%,var(--lc-panel)); }
.lc-turn:is([data-status=changed],[data-status=added],[data-status=removed]) .lc-turn-status { color:var(--lc-bad); }
.lc-tl-tolerated .lc-turn:is([data-status=changed],[data-status=added],[data-status=removed]) { border-color:var(--lc-warn); background:color-mix(in srgb,var(--lc-warn) 11%,var(--lc-panel)); }
.lc-tl-tolerated .lc-turn:is([data-status=changed],[data-status=added],[data-status=removed]) .lc-turn-status { color:var(--lc-warn); }
.lc-review .lc-tl { flex:none; height:min(62vh,640px); margin-bottom:10px; }
/* Leaves room for the review controls, so the modal does not scroll around its own list. */
.lc-modal .lc-review .lc-tl { min-height:260px; height:calc(min(760px,90vh) - 290px); }
.lc-sbs-tools { display:flex; align-items:center; gap:6px; margin-bottom:6px; font-size:12px; }
.lc-turn-modal { display:flex; flex-direction:column; gap:10px; }
.lc-turn-modal p { margin:0; }
.lc-turn-why { font-size:12px; }
.lc-turn-why-bad { color:var(--lc-issue); font-weight:550; }
.lc-turn-sources,.lc-turn-notes { display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; font-size:11px; }
.lc-turn-notes { flex-direction:column; align-items:flex-start; }
.lc-turn-sources strong,.lc-turn-notes strong { font-weight:600; font-size:11px; }
.lc-sbs-root { display:flex; flex-direction:column; gap:6px; min-width:0; }
.lc-sbs-heads { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1px; font-size:11px; color:var(--lc-muted); }
.lc-sbs { --lc-num:1; border:1px solid var(--lc-line); border-radius:8px; overflow:hidden; font:11px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace; tab-size:4; }
.lc-sbs .lc-sbs { border:0; border-radius:0; }
.lc-sbs-row { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1px; background:var(--lc-line); }
.lc-sbs-single .lc-sbs-row { grid-template-columns:minmax(0,1fr); }
.lc-sbs-cell { display:grid; grid-template-columns:calc(var(--lc-num) * 1ch + 8px) minmax(0,1fr); background:var(--lc-bg); min-width:0; }
.lc-sbs-cell.lc-add { background:color-mix(in srgb,#399c66 16%,var(--lc-bg)); border-left:0; }
.lc-sbs-cell.lc-remove { background:color-mix(in srgb,#c85b69 16%,var(--lc-bg)); border-left:0; }
.lc-sbs-cell.lc-context { border-left:0; }
.lc-sbs-empty { background:var(--lc-soft); }
.lc-warm-icon { width:100%; height:100%; transform-origin:center; }
.lc-root.lc-warm-banner { flex-direction:row; align-items:center; gap:8px; height:auto; min-height:auto; margin:0 0 6px; padding:5px 6px 5px 10px; border:1px solid var(--lc-line); border-radius:10px; background:var(--lc-panel); font-size:12px; container-type:normal; }
.lc-root.lc-warm-banner[hidden] { display:none; }
.lc-warm-banner .lc-icon { width:15px; height:15px; color:var(--lc-accent); }
.lc-warm-text { flex:1; min-width:0; color:var(--lc-muted); }
.lc-warm-banner .lc-button { min-height:28px; padding:3px 10px; font-size:12px; flex:none; }
.lc-root.lc-warm-modal { height:auto; gap:10px; padding:4px 2px; background:transparent; }
.lc-warm-status { display:flex; align-items:center; gap:8px; font-weight:600; }
.lc-warm-status .lc-icon { color:var(--lc-accent); }
@keyframes lc-spin { to { transform:rotate(360deg); } }
@keyframes lc-shimmer { to { background-position:-200% 0; } }
@container (max-width:340px) { .lc-tab .lc-icon { display:none; } .lc-app-toolbar { padding:10px 8px; gap:4px; } .lc-content { padding:14px 10px 24px; } .lc-tab { font-size:11px; } .lc-group-summary { padding:11px; } }
@media(max-width:600px) { .lc-pair { grid-template-columns:1fr; } .lc-actions .lc-button { flex:1; } }
@media(prefers-reduced-motion:reduce) { .lc-root *, .lc-root *::after { animation:none!important; transition:none!important; } }
`;

// src/ui/timeline.ts
var KIND_LABELS = { system: t("ui.timeline.systemPrompt"), character: t("ui.timeline.character"), persona: t("ui.timeline.persona"), world: t("ui.timeline.worldInfo"), story: t("ui.timeline.story"), injection: t("ui.timeline.injection"), memory: t("ui.timeline.memory"), extension: t("ui.timeline.extension"), other: t("ui.timeline.other") };
var STATUS_LABELS = { base: "", kept: "", new: t("ui.timeline.new"), rewritten: t("ui.timeline.recached"), changed: t("ui.timeline.changed"), added: t("ui.timeline.added"), removed: t("ui.timeline.removed") };
var isProblem = (row) => row.status === "changed" || row.status === "added" || row.status === "removed";
var tokens = (characters) => {
  const value = Math.round(characters / 4);
  return t("ui.timeline.tok", { p0: value >= 1000 ? `${(value / 1000).toFixed(value >= 1e4 ? 0 : 1)}k` : value });
};
var turnName = (row) => row.kind === "story" && row.chatIndex !== undefined ? t("ui.timeline.turn", { p0: row.chatIndex + 1, p1: row.label }) : row.label;
var breakText = (tolerated) => tolerated ? t("ui.timeline.changeStartsHereInsideYourAllowedTail") : t("ui.timeline.cacheBreaksHereBecauseThisIsOutsideYourTail");
var depthText = (row) => row.depth !== undefined ? { short: t("ui.timeline.depthShort", { p0: row.depth }), long: t("ui.timeline.depthInThePreviousPrompt", { p0: row.depth }) } : row.nextDepth !== undefined ? { short: t("ui.timeline.nextD", { p0: row.nextDepth }), long: t("ui.timeline.depthOnceSent", { p0: row.nextDepth }) } : undefined;
function renderTimeline(data, open) {
  const root = el("div", `lc-tl${data.tolerated ? " lc-tl-tolerated" : ""}`), head = el("div", "lc-tl-head"), legend = el("div", "lc-tl-legend");
  const body = el("div", "lc-tl-body"), rail = el("div", "lc-rail"), list = el("div", "lc-tl-list"), thumb = el("div", "lc-rail-thumb");
  list.id = `lc-tl-${Math.random().toString(36).slice(2)}`;
  list.tabIndex = 0;
  list.setAttribute("aria-label", t("ui.timeline.promptTimelineFirstMessageToLast"));
  for (const kind of Object.keys(KIND_LABELS)) {
    if (!data.rows.some((row) => row.parts.some((part) => part.kind === kind) || row.kind === kind))
      continue;
    const item = el("span", "lc-tl-key");
    item.dataset.kind = kind;
    item.append(el("i"), KIND_LABELS[kind]);
    legend.append(item);
  }
  head.append(legend);
  const nodes = [], problems = [];
  let breakTop;
  for (const row of data.rows) {
    if (row.root) {
      breakTop = el("div", "lc-tl-break", breakText(data.tolerated));
      list.append(breakTop);
    }
    const node = button("", () => open(row), "lc-turn");
    node.dataset.status = row.status;
    node.dataset.kind = row.kind;
    const stripe = el("span", "lc-turn-stripe");
    for (const part of row.parts.length ? row.parts : [{ kind: row.kind, share: 1, label: row.label }]) {
      const piece = el("i");
      piece.dataset.kind = part.kind;
      piece.style.flexGrow = String(Math.max(0.04, part.share));
      stripe.append(piece);
    }
    const copy = el("span", "lc-turn-copy"), title = el("span", "lc-turn-title");
    title.append(el("span", "lc-turn-kind", KIND_LABELS[row.kind]), el("span", "lc-turn-name", turnName(row)));
    copy.append(title, el("span", "lc-turn-preview", row.preview));
    const meta = el("span", "lc-turn-meta");
    if (STATUS_LABELS[row.status])
      meta.append(el("span", "lc-turn-status", STATUS_LABELS[row.status]));
    const depth = depthText(row);
    if (depth) {
      const tag = el("span", "lc-turn-depth", depth.short);
      tag.title = depth.long;
      meta.append(tag);
    }
    meta.append(el("span", "lc-turn-size", tokens(row.characters)));
    node.append(stripe, copy, meta);
    node.setAttribute("aria-label", [t("ui.timeline.message", { p0: (row.newIndex ?? row.oldIndex ?? 0) + 1 }), depth?.long ?? "", KIND_LABELS[row.kind], turnName(row), STATUS_LABELS[row.status], t("ui.timeline.openDetails")].filter(Boolean).join(", "));
    list.append(node);
    nodes.push(node);
    if (isProblem(row))
      problems.push(node);
  }
  const bands = [];
  data.rows.forEach((row, index) => {
    const last = bands.at(-1);
    if (last && !isProblem(row) && !isProblem(last.row) && last.row.kind === row.kind) {
      last.last = index;
      return;
    }
    const band = el("div", `lc-rail-band${isProblem(row) ? " lc-rail-problem" : ""}`);
    band.dataset.kind = row.kind;
    bands.push({ first: index, last: index, row, node: band });
    rail.append(band);
  });
  const lost = el("div", "lc-rail-lost");
  lost.hidden = !breakTop;
  rail.append(lost, thumb);
  rail.setAttribute("role", "scrollbar");
  rail.setAttribute("aria-orientation", "vertical");
  rail.setAttribute("aria-controls", list.id);
  rail.setAttribute("aria-label", t("ui.timeline.promptOverview"));
  rail.tabIndex = 0;
  let position, placed = false;
  const syncThumb = () => {
    const height = rail.clientHeight, full = list.scrollHeight;
    if (!height || !full)
      return;
    thumb.style.top = `${list.scrollTop / full * height}px`;
    thumb.style.height = `${Math.max(14, list.clientHeight / full * height)}px`;
    const range = full - list.clientHeight;
    rail.setAttribute("aria-valuenow", String(range > 0 ? Math.round(list.scrollTop / range * 100) : 0));
  };
  const layout = () => {
    const height = rail.clientHeight, full = list.scrollHeight;
    if (!height || !full)
      return;
    for (const band of bands) {
      const start = nodes[band.first], end = nodes[band.last], top = start.offsetTop / full * height;
      band.node.style.top = `${top}px`;
      band.node.style.height = `${Math.max(isProblem(band.row) ? 4 : 1, (end.offsetTop + end.offsetHeight - start.offsetTop) / full * height)}px`;
      band.node.title = band.first === band.last ? turnName(band.row) : t("ui.timeline.messages", { p0: KIND_LABELS[band.row.kind], p1: band.last - band.first + 1 });
    }
    if (breakTop) {
      const top = breakTop.offsetTop / full * height;
      lost.style.top = `${top}px`;
      lost.style.height = `${Math.max(0, height - top)}px`;
    }
    syncThumb();
  };
  const attached = () => {
    if (!list.clientHeight)
      return;
    if (position !== undefined)
      list.scrollTop = position;
    else if (!placed) {
      placed = true;
      if (breakTop)
        list.scrollTop = Math.max(0, breakTop.offsetTop - 12);
    }
    layout();
  };
  list.addEventListener("scroll", () => {
    position = list.scrollTop;
    syncThumb();
  });
  let grab;
  const moveTo = (y) => {
    const bounds = rail.getBoundingClientRect();
    if (!bounds.height)
      return;
    const thumbHeight = thumb.offsetHeight;
    list.scrollTop = (y - bounds.top - (grab ?? thumbHeight / 2)) / bounds.height * list.scrollHeight;
  };
  rail.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    rail.focus({ preventScroll: true });
    const bounds = thumb.getBoundingClientRect();
    grab = event.clientY >= bounds.top && event.clientY <= bounds.bottom ? event.clientY - bounds.top : undefined;
    rail.setPointerCapture?.(event.pointerId);
    rail.dataset.dragging = "true";
    moveTo(event.clientY);
    if (grab === undefined)
      grab = thumb.offsetHeight / 2;
  });
  rail.addEventListener("pointermove", (event) => {
    if (rail.dataset.dragging)
      moveTo(event.clientY);
  });
  const release = () => {
    delete rail.dataset.dragging;
    grab = undefined;
  };
  rail.addEventListener("pointerup", release);
  rail.addEventListener("pointercancel", release);
  rail.addEventListener("wheel", (event) => {
    event.preventDefault();
    list.scrollTop += event.deltaY;
  }, { passive: false });
  rail.addEventListener("keydown", (event) => {
    const page = list.clientHeight * 0.9;
    const moves = { ArrowUp: list.scrollTop - 60, ArrowDown: list.scrollTop + 60, PageUp: list.scrollTop - page, PageDown: list.scrollTop + page, Home: 0, End: list.scrollHeight };
    if (!(event.key in moves))
      return;
    event.preventDefault();
    list.scrollTop = moves[event.key];
  });
  if (problems.length) {
    const nav = el("div", "lc-tl-nav");
    let current = -1;
    const count = el("span", "lc-muted", t("ui.timeline.changeCount", { p0: problems.length, p1: problems.length === 1 ? "change" : "changes" }));
    const go = (step) => {
      current = (current + step + problems.length) % problems.length;
      const node = problems[current];
      list.scrollTop = Math.max(0, node.offsetTop - 40);
      count.textContent = t("ui.timeline.of", { p0: current + 1, p1: problems.length });
      node.focus({ preventScroll: true });
    };
    const previous = button("↑", () => go(-1), "lc-tl-step"), next = button("↓", () => go(1), "lc-tl-step");
    previous.setAttribute("aria-label", t("ui.timeline.previousChange"));
    next.setAttribute("aria-label", t("ui.timeline.nextChange"));
    nav.append(count, previous, next);
    head.append(nav);
  }
  body.append(rail, list);
  root.append(head, body);
  const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(attached);
  observer?.observe(list);
  observer?.observe(rail);
  return { root, attached, dispose: () => observer?.disconnect() };
}

// src/health/copy.ts
function simulationCopy(source, ticket) {
  if (source.chat.id !== ticket.sourceChatId || source.messages.at(-1)?.id !== ticket.lastMessageId)
    throw new Error(t("health.copy.theSourceChatChangedDuringSimulationSetupRetryWith"));
  if (!source.chat.character_id)
    throw new Error(t("health.copy.simulationCurrentlyRequiresACharacterChatCacheHealthChecks"));
  const metadata = structuredClone(source.chat.metadata);
  const anchorIndex = source.messages.findIndex((message) => message.id === metadata.context_history_anchor_message_id);
  for (const key of ["_swipe_variable_state", "branched_from", "branch_at_message", "another_one_applied_variables", "another_one_fork", "context_history_anchor_message_id"])
    delete metadata[key];
  metadata.lumicache_simulation = ticket.id;
  metadata.lumicache_simulation_source = ticket.sourceChatId;
  metadata.lumicache_simulation_anchor = anchorIndex;
  let omittedAudio = 0;
  const messages = source.messages.map((message) => {
    const extra = structuredClone(message.extra ?? {});
    delete extra.variableStateBySwipe;
    if (Array.isArray(extra.attachments))
      extra.attachments = extra.attachments.filter((attachment) => {
        if (attachment && typeof attachment === "object" && attachment.type === "audio") {
          omittedAudio++;
          return false;
        }
        return true;
      });
    return {
      is_user: message.is_user,
      name: message.name,
      content: message.content,
      send_date: message.send_date,
      swipes: message.swipes,
      swipe_id: message.swipe_id,
      swipe_dates: message.swipe_dates,
      extra
    };
  });
  metadata.lumicache_omitted_audio = omittedAudio;
  return { character_id: source.chat.character_id, chat: { name: ticket.branchName, metadata }, messages };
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

// src/health/macro-analysis.ts
var TRANSPARENT = new Set(["upper", "lower", "capitalize", "trim", "reverse"]);
// src/health/macro-findings.ts
var TITLES = { random: t("health.macro-findings.randomOutput"), clock: t("health.macro-findings.liveDateOrTime"), turn: t("health.macro-findings.changingConversationValue"), state: t("health.macro-findings.variableOperation"), condition: t("health.macro-findings.conditionalOutput"), opaque: t("health.macro-findings.macroNeedsRuntimeInspection"), variable: t("health.macro-findings.variableCheck") };
var DETAILS = { variable: t("health.macro-findings.thisTextDependsOnAVariable"), random: t("health.macro-findings.thisMacroCanProduceDifferentOutputEachTimeThe"), clock: t("health.macro-findings.thisValueChangesWithTheClock"), turn: t("health.macro-findings.thisValueDependsOnTheCurrentConversationSoRebuilding"), state: t("health.macro-findings.thisMacroChangesAVariableAndEmitsTheResult"), condition: t("health.macro-findings.aRuntimeValueControlsWhichContentEntersThePrompt"), opaque: t("health.macro-findings.theOutputCannotBeEstablishedByStaticInspection") };

// src/health/composition.ts
var KINDS = ["style", "utility", "retrofit"];
var LABELS = { style: t("health.composition.narrativeStyles"), utility: t("health.composition.loomUtilities"), retrofit: t("health.composition.retrofits") };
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

// src/ui/composition.ts
async function readComposition(api = nativeAPI) {
  const keys = ["sovereignHand", "contextFilters", "selectedLoomStyles", "selectedLoomUtils", "selectedLoomRetrofits"];
  try {
    const settings = await Promise.all(keys.map((key) => api(`settings/${key}`, "GET", undefined, true).then((value) => value?.value)));
    const selections = [];
    for (const [index, kind] of ["style", "utility", "retrofit"].entries())
      for (const item of Array.isArray(settings[index + 2]) ? settings[index + 2] : []) {
        selections.push({ id: item.id, name: item.name, content: item.content, kind });
      }
    return compositionSnapshot({ available: true, sovereign: settings[0], filters: settings[1], selections });
  } catch {
    return { available: false };
  }
}

// src/ui/simulation.ts
var TRANSFER_MS = 600000;
async function nativeAPI(path, method = "GET", body, allow404 = false, timeout = 60000) {
  let response;
  try {
    response = await fetch(`/api/v1/${path}`, {
      method,
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      ...body === undefined ? {} : { body: JSON.stringify(body) },
      signal: AbortSignal.timeout(timeout)
    });
  } catch (error) {
    if (error?.name !== "TimeoutError")
      throw error;
    throw new Error(t("ui.simulation.lumiverseDidNotAnswerWithinSecondsYourChatWas", { p0: method, p1: path.split("/")[0], p2: Math.round(timeout / 1000) }));
  }
  if (response.status === 404 && allow404)
    return null;
  const value = await response.json();
  if (!response.ok)
    throw new Error(value.error || t("ui.simulation.lumiverseReturned", { p0: response.status }));
  return value;
}
async function simulate(bridge, input, prepared, api = nativeAPI) {
  const ticket = await bridge.call("prepareSimulation", { ...input, composition: input.composition ?? await readComposition(api) });
  prepared(ticket);
  let scratchId, report, primaryError;
  let profileCopied = false, submitted = false;
  try {
    const profile = await api(`preset-profiles/chat/${encodeURIComponent(input.chatId)}`, "GET", undefined, true);
    if (ticket.copy === "branch") {
      const branch = await api(`chats/${encodeURIComponent(input.chatId)}/branch`, "POST", { message_id: ticket.lastMessageId, name: ticket.branchName });
      if (typeof branch?.id === "string" && branch.id !== input.chatId)
        scratchId = branch.id;
      if (!scratchId || branch.name !== ticket.branchName || branch.metadata?.branched_from !== input.chatId)
        throw new Error(t("ui.simulation.lumiverseReturnedAnUnexpectedSimulationCopyTheSourceChat"));
    } else {
      const source = await api(`chats/${encodeURIComponent(input.chatId)}/export`, "GET", undefined, false, TRANSFER_MS);
      const copy = simulationCopy(source, ticket);
      if (JSON.stringify(copy).length > 64000000)
        throw new Error(t("ui.simulation.theConversationIsTooLargeToCopyForThis"));
      const imported = await api("chats/import", "POST", copy, false, TRANSFER_MS);
      if (typeof imported.chat_id !== "string" || imported.chat_id === input.chatId || imported.name !== ticket.branchName)
        throw new Error(t("ui.simulation.lumiverseReturnedAnUnexpectedSimulationCopyTheSourceChat"));
      scratchId = imported.chat_id;
    }
    if (profile) {
      profileCopied = true;
      await api(`preset-profiles/chat/${encodeURIComponent(scratchId)}`, "PUT", {
        preset_id: profile.preset_id,
        block_states: profile.block_states,
        prompt_variables: profile.prompt_variables,
        linked_to_defaults: profile.linked_to_defaults
      });
    }
    submitted = true;
    report = await bridge.call("simulate", { id: ticket.id, scratchChatId: scratchId });
  } catch (error) {
    primaryError = error;
    if (error instanceof BackendReplyError)
      submitted = false;
  } finally {
    const cleanupErrors = [];
    if (scratchId && !submitted && ticket.copy === "import") {
      try {
        await api(`chats/${encodeURIComponent(scratchId)}`, "DELETE", undefined, true);
      } catch {
        cleanupErrors.push(t("ui.simulation.theTemporaryBranchCouldNotBeRemoved", { p0: scratchId }));
      }
    }
    if (scratchId && profileCopied && (!submitted || report)) {
      try {
        await api(`preset-profiles/chat/${encodeURIComponent(scratchId)}`, "DELETE", undefined, true);
      } catch {
        cleanupErrors.push(t("ui.simulation.theSimulationSTemporaryPresetProfileCouldNotBe", { p0: scratchId }));
      }
    }
    if (!submitted && ticket.copy === "branch" && scratchId) {
      try {
        await bridge.call("cancelSimulation", { id: ticket.id, scratchChatId: scratchId });
      } catch (error) {
        cleanupErrors.push(t("ui.simulation.theTemporaryBranchCouldNotBeRemoved2", { p0: scratchId, p1: error instanceof Error ? error.message : String(error) }));
      }
    } else if (!submitted) {
      try {
        await bridge.call("cancelSimulation", { id: ticket.id });
      } catch {}
    }
    if (cleanupErrors.length) {
      if (report) {
        report.cleanupError = [report.cleanupError, ...cleanupErrors].filter(Boolean).join(`
`);
        report.scratchChatId = scratchId;
      } else
        primaryError = new Error(`${primaryError instanceof Error ? primaryError.message : t("ui.simulation.simulationFailed")}
${cleanupErrors.join(`
`)}`);
    }
  }
  if (primaryError)
    throw primaryError;
  return report;
}

// src/ui/auto-health.ts
var healthKey = (input) => input ? JSON.stringify([input.chatId, input.connectionId ?? ""]) : "";

class AutoHealth {
  options;
  version = 0;
  key = "";
  dirty = false;
  blocked = false;
  disposed = false;
  timer;
  pending;
  constructor(options) {
    this.options = options;
  }
  get running() {
    return !!this.pending;
  }
  get stale() {
    return this.dirty || this.running;
  }
  sync() {
    const key = healthKey(this.options.input());
    if (key === this.key)
      return;
    this.key = key;
    this.version++;
    this.dirty = !!key;
    this.schedule();
    this.options.changed();
  }
  invalidate() {
    this.version++;
    this.dirty = !!healthKey(this.options.input());
    this.schedule();
    this.options.changed();
  }
  refresh() {
    this.version++;
    this.dirty = true;
    this.schedule(0);
    this.options.changed();
  }
  suspend(blocked) {
    this.blocked = blocked;
    if (!blocked)
      this.schedule();
  }
  accept(report, input) {
    if (healthKey(input) !== healthKey(this.options.input()))
      return;
    this.version++;
    this.dirty = false;
    clearTimeout(this.timer);
    this.options.result(report, input);
    this.options.changed();
  }
  idle() {
    return this.pending ?? Promise.resolve();
  }
  schedule(delay = this.options.delay ?? 800) {
    clearTimeout(this.timer);
    if (this.disposed || this.blocked || this.pending || !this.dirty || !this.options.input())
      return;
    this.timer = setTimeout(() => {
      this.run();
    }, delay);
  }
  async run() {
    const input = this.options.input();
    if (this.disposed || this.blocked || this.pending || !input)
      return;
    const version = this.version, key = healthKey(input);
    this.dirty = false;
    const task = Promise.resolve().then(async () => {
      try {
        const report = await this.options.check(input);
        if (!this.disposed && version === this.version && key === healthKey(this.options.input()))
          this.options.result(report, input);
      } catch (error) {
        if (!this.disposed && version === this.version && key === healthKey(this.options.input()))
          this.options.error(error);
      }
    });
    this.pending = task;
    this.options.changed();
    await task;
    this.pending = undefined;
    if (!this.disposed) {
      this.options.changed();
      this.schedule();
    }
  }
  dispose() {
    this.disposed = true;
    this.version++;
    clearTimeout(this.timer);
  }
}

// src/ui/icons.ts
var paths = {
  shield: '<path d="m12 3 8 4v5c0 5-8 9-8 9S4 17 4 12V7l8-4Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/><path d="M12 6v14"/>',
  sliders: '<path d="M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10"/><path d="M9 3v6m5 0v6M6 15v6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/><path d="M4 5v14"/>',
  diff: '<path d="M7 3v12a4 4 0 0 0 4 4h6M17 3v7M4 6l3-3 3 3m4 10 3 3-3 3"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 6a8 8 0 0 1 13 3M4.9 15a8 8 0 0 0 13 3"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  plug: '<path d="M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>'
};
function icon(name, className = "") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", `lc-icon ${className}`);
  svg.innerHTML = paths[name];
  return svg;
}

// src/ui/findings.ts
function actionable(rows) {
  return rows.filter((row) => ["risk", "issue", "observed", "depth", "variabled"].includes(row.level));
}
function filtered(rows, hidden) {
  return actionable(rows).filter((r) => !hidden.includes(r.level === "depth" || r.level === "variabled" || r.level === "risk" ? r.level : "issue"));
}
function counts(rows) {
  return { risks: rows.filter((row) => row.level === "risk").length, issues: rows.filter((row) => row.level === "issue" || row.level === "observed").length };
}
var countLabel = (risks, issues) => t("ui.findings.classificationCounts", { p0: risks, p1: risks === 1 ? "risk" : "risks", p2: issues, p3: issues === 1 ? "issue" : "issues" });
function healthPill(rows, checking = false, hidden = [], toggle) {
  const { risks, issues } = counts(rows), pill = el("div", "lc-health-pill");
  pill.setAttribute("aria-label", countLabel(risks, issues));
  pill.setAttribute("role", toggle ? "group" : "status");
  if (toggle)
    pill.setAttribute("aria-label", t("ui.findings.filterFindingClassifications"));
  const parts = [["risk", t("ui.findings.classifiedCount", { p0: risks, p1: risks === 1 ? t("ui.findings.risk") : t("ui.findings.risks") }), "lc-risk-ink"], ["issue", t("ui.findings.classifiedCount", { p0: issues, p1: issues === 1 ? t("ui.findings.issue") : t("ui.findings.issues") }), "lc-issue-ink"], ["depth", t("ui.findings.depthMutable", { p0: rows.filter((r) => r.level === "depth").length }), "lc-depth-ink"], ["variabled", t("ui.findings.variabled", { p0: rows.filter((r) => r.level === "variabled").length }), "lc-variabled-ink"]];
  for (const [category, label, ink] of parts) {
    if (pill.childElementCount) {
      const divider = el("span", "lc-pill-divider", "|");
      divider.setAttribute("aria-hidden", "true");
      pill.append(divider);
    }
    const part = toggle ? button(label, () => toggle(category), `lc-pill-toggle ${ink}`) : el("span", `lc-pill-part ${ink}`, label);
    if (toggle) {
      part.setAttribute("aria-pressed", String(!hidden.includes(category)));
      part.dataset.focus = `filter-${category}`;
      part.title = t("ui.findings.displayFilterOnlySendingProtectionStaysActive", { p0: hidden.includes(category) ? t("ui.findings.show") : t("ui.findings.hide"), p1: category === "depth" ? t("ui.findings.depthMutable2") : category === "variabled" ? t("ui.findings.variabled2") : category === "risk" ? t("ui.findings.risks") : t("ui.findings.issues") });
    }
    pill.append(part);
  }
  if (checking) {
    pill.classList.add("lc-updating");
    pill.setAttribute("aria-busy", "true");
  }
  return pill;
}
var CATEGORIES = ["Depth Mutable", "Variabled", "World info", "Preset", "Compose", "Regex", "History", "Character", "Persona", "Context", "Connection", "Simulation"];
var ICONS = { "Depth Mutable": "layers", Variabled: "sliders", "World info": "book", Preset: "sliders", Compose: "sliders", Regex: "diff", History: "layers", Character: "person", Persona: "person", Context: "layers", Connection: "plug", Simulation: "play" };
function renderFindings(rows, open) {
  const root = el("div", "lc-groups");
  const disclosures = (key, className, summary, body) => {
    summary.dataset.focus = `finding-${encodeURIComponent(key)}`;
    const details = el("details", className);
    details.open = open.has(key);
    details.append(summary, body);
    details.addEventListener("toggle", () => {
      if (details.open)
        open.add(key);
      else
        open.delete(key);
    });
    return details;
  };
  const badge = (findings) => {
    const { risks, issues } = counts(findings), depths = findings.filter((r) => r.level === "depth").length, variabled = findings.filter((r) => r.level === "variabled").length, node = el("span", `lc-count ${depths ? "lc-count-depth" : issues ? "lc-count-issue" : variabled && !risks ? "lc-count-variabled" : ""}`, String(risks + issues + depths + variabled));
    node.setAttribute("aria-label", depths ? t("ui.findings.depthMutableItemsOutsideTolerance", { p0: depths, p1: findings.filter((r) => r.level === "depth" && r.problematic).length }) : variabled && !risks && !issues ? t("ui.findings.variable", { p0: variabled, p1: variabled === 1 ? "check" : "checks" }) : countLabel(risks, issues));
    return node;
  };
  const renderItems = (findings, prefix) => {
    const list = el("div", "lc-findings-list"), items = new Map;
    for (const row of findings) {
      const key = row.itemId ?? row.item ?? row.id;
      items.set(key, [...items.get(key) ?? [], row]);
    }
    let shown = 0;
    const entries = [...items];
    const pageKey = `pages:${prefix}:`, previous = [...open].find((key) => key.startsWith(pageKey));
    const initial = previous ? Math.max(30, Number(previous.slice(pageKey.length)) || 30) : 30;
    const more = button(t("ui.findings.showMore"), () => {
      append();
      for (const key of open)
        if (key.startsWith(pageKey))
          open.delete(key);
      open.add(`${pageKey}${shown}`);
    }, "lc-text-button");
    more.dataset.focus = `more-${encodeURIComponent(prefix)}`;
    const append = () => {
      more.remove();
      const end = shown ? shown + 30 : initial;
      for (const [id, rows] of entries.slice(shown, end)) {
        const first = rows[0], summary = el("summary", "lc-finding-summary"), copy = el("span", "lc-row-copy");
        copy.append(el("strong", "", first.item || first.title));
        const reasons = el("span", "lc-reasons");
        for (const row of rows)
          reasons.append(el("span", `lc-reason ${row.level === "depth" ? "lc-depth-ink" : row.level === "variabled" ? "lc-variabled-ink" : row.level === "risk" ? "" : "lc-issue-ink"}`, row.evidence?.[0]?.startsWith("{{") ? `${row.title} · ${row.evidence.map((value) => value.length <= 45 ? value : value.replace(/::.*/, "}}")).join(", ")}` : row.title));
        if (first.item)
          copy.append(reasons);
        const indicator = first.level === "depth" ? el("span", `lc-depth-status ${first.problematic ? "lc-depth-fail" : "lc-depth-pass"}`) : el("span", `lc-dot ${rows.every((row) => row.level === "variabled") ? "lc-dot-variabled" : rows.some((row) => row.level !== "risk" && row.level !== "variabled") ? "lc-dot-issue" : ""}`);
        if (first.level === "depth") {
          indicator.append(icon(first.problematic ? "x" : "check"));
          indicator.setAttribute("role", "img");
          indicator.setAttribute("aria-label", first.problematic ? t("ui.findings.outsideConfiguredTolerance") : t("ui.findings.withinConfiguredTolerance"));
          indicator.title = indicator.getAttribute("aria-label");
        }
        summary.append(indicator, copy, icon("chevron", "lc-chevron"));
        const body = el("div", "lc-finding-body");
        for (const row of rows) {
          const reason = el("div", "lc-explanation");
          if (rows.length > 1)
            reason.append(el("strong", "", row.evidence?.[0]?.startsWith("{{") ? `${row.title} · ${row.evidence.map((value) => value.length <= 45 ? value : value.replace(/::.*/, "}}")).join(", ")}` : row.title));
          if (row.evidence?.length) {
            const evidence = el("div", "lc-evidence");
            for (const text of row.evidence)
              evidence.append(el("code", "", text));
            reason.append(evidence);
          }
          const detail = el("p", "", row.detail);
          if (row.link) {
            detail.append(" ");
            detail.append(externalLink(row.link.label, row.link.url));
          }
          reason.append(detail, el("p", "lc-fix", row.suggestion));
          body.append(reason);
        }
        list.append(disclosures(`${prefix}/${id}`, "lc-finding-row", summary, body));
      }
      shown = end;
      if (shown < entries.length) {
        more.textContent = t("ui.findings.showMore2", { p0: Math.min(30, entries.length - shown) });
        list.append(more);
      }
    };
    append();
    return list;
  };
  for (const row of actionable(rows).filter((row) => row.pinned)) {
    const summary = el("summary", "lc-pinned-summary"), body = el("div", "lc-pinned-body");
    summary.append(el("span", row.level === "risk" ? "lc-dot" : "lc-dot lc-dot-issue"), el("strong", "", row.title), icon("chevron", "lc-chevron"));
    body.append(...row.item ? [el("small", "lc-muted", row.item)] : [], el("p", "", row.detail), el("p", "lc-fix", row.suggestion));
    root.append(disclosures(`pinned/${row.id}`, `lc-pinned lc-pinned-${row.level === "risk" ? "risk" : "issue"}`, summary, body));
  }
  for (const category of CATEGORIES) {
    const selected = actionable(rows).filter((row) => !row.pinned && (row.category ?? (row.level === "observed" ? "Simulation" : "Context")) === category);
    if (!selected.length)
      continue;
    const summary = el("summary", "lc-group-summary");
    summary.append(icon(ICONS[category], "lc-group-icon"), el("span", "lc-group-name", categoryLabel(category)), badge(selected), icon("chevron", "lc-chevron"));
    const body = el("div", "lc-group-body"), groups = new Map;
    for (const row of selected) {
      const key = row.groupId ?? row.group ?? "";
      groups.set(key, [...groups.get(key) ?? [], row]);
    }
    for (const [id, group] of groups) {
      if (!id || category === "Preset" && groups.size === 1) {
        body.append(renderItems(group, category));
        continue;
      }
      const title = el("summary", "lc-subgroup-summary"), copy = el("span", "lc-row-copy");
      copy.append(el("strong", "", group[0].group || id));
      const affected = new Set(group.map((row) => row.itemId ?? row.item ?? row.id)).size;
      copy.append(el("small", "lc-muted", t("ui.findings.itemCount", { p0: affected, p1: category === "World info" ? affected === 1 ? "entry" : "entries" : affected === 1 ? "item" : "items" })));
      title.append(copy, badge(group), icon("chevron", "lc-chevron"));
      body.append(disclosures(`${category}/${id}`, "lc-subgroup", title, renderItems(group, `${category}/${id}`)));
    }
    root.append(disclosures(category, `lc-group ${category === "Depth Mutable" ? "lc-depth-group" : category === "Variabled" ? "lc-variabled-group" : ""}`, summary, body));
  }
  return root;
}

// src/ui/health.ts
var SOURCE_EVENTS = [
  "SETTINGS_UPDATED",
  "PRESET_CHANGED",
  "PRESET_DELETED",
  "PRESET_PROFILE_CHANGED",
  "CONNECTION_PROFILE_LOADED",
  "MAIN_API_CHANGED",
  "WORLD_BOOK_CHANGED",
  "WORLD_BOOK_LIBRARY_CHANGED",
  "WORLD_BOOK_DELETED",
  "WORLD_BOOK_ENTRY_CHANGED",
  "WORLD_BOOK_ENTRY_DELETED",
  "SPINDLE_BATCH_CHANGED",
  "CHARACTER_EDITED",
  "CHARACTER_LIBRARY_CHANGED",
  "PERSONA_CHANGED",
  "REGEX_SCRIPT_CHANGED",
  "REGEX_SCRIPT_DELETED",
  "MESSAGE_SENT",
  "MESSAGE_EDITED",
  "MESSAGE_DELETED",
  "MESSAGE_SWIPED",
  "SWIPE_EDITED",
  "CHAT_CHANGED",
  "GENERATION_BREAKDOWN_READY"
];
var LUMIAGENT_URL = "https://github.com/AMousePad/LumiAgent";
var TEST_LABELS = [t("ui.health.reference"), t("ui.health.regenerate"), t("ui.health.newTurn")];
var testState = (step) => step.comparison.kind !== "break" ? "held" : step.timeline?.tolerated ? "allowed" : "broken";
function simulationTests(result) {
  return [
    ...result.steps.flatMap((step, index) => index ? [{ lane: "steps", index, step, label: TEST_LABELS[index] ?? step.name }] : []),
    ...result.history.flatMap((step, index) => {
      const ago = result.history.length - 1 - index;
      return index ? [{ lane: "history", index, step, label: ago ? t("ui.health.ago", { p0: ago, p1: ago === 1 ? "turn" : "turns" }) : t("ui.health.latestTurn") }] : [];
    })
  ];
}
function testSentence(step) {
  const data = step.timeline, first = data.rows.find((row) => row.root);
  if (data.routeChanged)
    return t("ui.health.theConnectionOrModelChangedSoTheWholePrompt");
  if (first) {
    const place = t("ui.health.message", { p0: (first.newIndex ?? first.oldIndex ?? 0) + 1, p1: turnName(first) });
    return data.tolerated ? t("ui.health.changesStartAtThatIsInsideYourAllowedTail", { p0: place }) : t("ui.health.cacheBreaksAt", { p0: place });
  }
  if (step.comparison.kind === "first")
    return t("ui.health.thisIsTheStartingPromptTheTestsCompareAgainst");
  return step.comparison.kind === "append" ? t("ui.health.onlyNewTextWasAddedAtTheEndEverything") : t("ui.health.nothingChangedTheWholePromptStaysCached");
}
function cacheMeter(step, settings) {
  const data = step.timeline, atRisk = testState(step) === "broken" && !data.routeChanged && data.kept > 0 && data.rewritten > 0;
  const total = Math.max(1, data.kept + data.rewritten + data.added), meter = el("div", `lc-meter${atRisk ? " lc-meter-risk" : ""}`);
  meter.setAttribute("aria-hidden", "true");
  for (const [name, value] of [["kept", data.kept], ["lost", data.rewritten], ["new", data.added]]) {
    const part = el("i", `lc-meter-${name}`);
    part.style.flexGrow = String(value);
    meter.append(part);
  }
  const share = (value) => `${Math.round(value / total * 100)}%`;
  const tail = t("ui.health.depth", { p0: settings.acceptableDepth ?? DEFAULT_ACCEPTABLE_DEPTH, p1: settings.acceptableTokens != null ? t("ui.health.andTokens", { p0: settings.acceptableTokens.toLocaleString() }) : "" });
  const parts = atRisk ? [t("ui.health.isConsistentButAtRiskOfInvalidationDueTo", { p0: share(data.kept), p1: share(data.rewritten), p2: tail })] : [t("ui.health.cacheConsistent", { p0: share(data.kept) }), data.rewritten ? t("ui.health.recached", { p0: share(data.rewritten) }) : ""];
  return [meter, el("p", `lc-muted lc-meter-copy${atRisk ? " lc-meter-copy-risk" : ""}`, [...parts, data.added ? t("ui.health.new", { p0: share(data.added) }) : ""].filter(Boolean).join(" · "))];
}
var turnModal;
function closeTurnModal() {
  turnModal?.dismiss();
}
function openTurnModal(ctx, client, { row, before, after, tolerated, notes = [] }) {
  closeTurnModal();
  const position = (row.newIndex ?? row.oldIndex ?? 0) + 1;
  const modal = ctx.ui.showModal({ title: t("ui.health.message2", { p0: position, p1: KIND_LABELS[row.kind] }), width: 1100, maxHeight: 820 });
  turnModal = modal;
  modal.onDismiss(() => {
    if (turnModal === modal)
      turnModal = undefined;
  });
  const body = el("div", "lc-root lc-modal lc-turn-modal");
  body.append(el("h3", "", turnName(row)), el("p", `lc-turn-why${isProblem(row) ? " lc-turn-why-bad" : ""}`, turnSentence(row, tolerated)));
  const sources = row.sources.length ? row.sources : row.parts.map((part) => part.label);
  if (sources.length) {
    const from = el("div", "lc-turn-sources");
    from.append(el("strong", "", isProblem(row) ? t("ui.health.changedPart") : t("ui.health.comesFrom")));
    for (const label of sources.slice(0, 12)) {
      const kind = row.parts.find((part) => part.label === label)?.kind ?? row.kind, chip = el("span", "lc-tl-key", label);
      chip.dataset.kind = kind;
      chip.prepend(el("i"));
      from.append(chip);
    }
    body.append(from);
  }
  if (notes.length) {
    const list = el("div", "lc-turn-notes");
    list.append(el("strong", "", t("ui.health.healthFound")));
    for (const note of notes)
      list.append(el("p", "lc-muted", `${note.title}. ${note.suggestion}`));
    body.append(list);
  }
  const same = !isProblem(row) && row.status !== "new";
  body.append(renderTurnDiff(before ?? undefined, after, { oldIndex: row.oldIndex, newIndex: row.newIndex, headerChanged: row.headerChanged, same }, client));
  modal.root.replaceChildren(body);
}
function turnSentence(row, tolerated) {
  const place = row.root ? tolerated ? t("ui.health.changesStartHereInsideYourAllowedTail") : t("ui.health.cacheBreaksHereBecauseThisIsOutsideYourTail") : "";
  switch (row.status) {
    case "changed":
      return t("ui.health.thisMessageSTextChangedFromThePreviousPrompt", { p0: place });
    case "added":
      return t("ui.health.thisMessageWasNotInThePreviousPromptAnd", { p0: place });
    case "removed":
      return t("ui.health.thisMessageWasInThePreviousPromptAndIs", { p0: place });
    case "rewritten":
      return t("ui.health.thisMessageDidNotChangeButItSitsAfter");
    case "new":
      return t("ui.health.newTextAtTheEndOfThePromptThis");
    case "kept":
      return t("ui.health.thisMessageDidNotChangeAndSitsBeforeAny");
    default:
      return t("ui.health.partOfTheStartingPromptTheTestsCompareAgainst");
  }
}

class HealthPanel {
  ctx;
  bridge;
  input;
  composition;
  root = el("div", "lc-health");
  report;
  reportKey = "";
  simulation;
  simulationKey = "";
  ticket;
  runningChat;
  status = "";
  error = "";
  auditError = "";
  disposed = false;
  started = false;
  liveBusy = false;
  reviewBusy = false;
  lastKey = "";
  page = "health";
  lane = "steps";
  timeline;
  step = 0;
  open = new Set;
  unsubscribe = [];
  settings = DEFAULT_SETTINGS;
  toggleCategory;
  savingSettings = false;
  auto;
  constructor(ctx, bridge, input, composition = readComposition) {
    this.ctx = ctx;
    this.bridge = bridge;
    this.input = input;
    this.composition = composition;
    this.auto = new AutoHealth({
      input,
      check: async (value) => bridge.call("audit", { ...value, composition: await this.composition() }),
      result: (report, value) => {
        this.report = report;
        this.reportKey = healthKey(value);
        this.auditError = "";
      },
      error: (error) => {
        this.auditError = errorText(error);
      },
      changed: () => {
        if (this.page === "health")
          this.render();
      }
    });
    this.unsubscribe.push(ctx.onBackendMessage((raw) => {
      const event = raw;
      if (event?.type === "agentDiagnostic" && typeof event.id === "string")
        this.runFromAgent(event.id);
      if (event?.type === "simulationProgress" && this.ticket && this.runningChat) {
        this.status = t("ui.health.building", { p0: event.name });
        this.render();
      }
    }));
    this.render();
  }
  start() {
    if (this.started)
      return;
    this.started = true;
    this.unsubscribe.push(this.ctx.state.subscribe("chat.active", () => {
      this.liveBusy = false;
      this.reviewBusy = false;
      this.sync();
    }));
    for (const name of SOURCE_EVENTS)
      this.unsubscribe.push(this.ctx.events.on(name, (payload) => {
        const chat = payload?.chatId ?? payload?.chat_id;
        if (chat && chat !== this.input()?.chatId)
          return;
        this.auto.sync();
        this.auto.invalidate();
      }));
    this.unsubscribe.push(this.ctx.events.on("GENERATION_STARTED", (payload) => {
      if (this.currentEvent(payload))
        this.setLive(true);
    }));
    for (const name of ["GENERATION_ENDED", "GENERATION_STOPPED"])
      this.unsubscribe.push(this.ctx.events.on(name, (payload) => {
        if (this.currentEvent(payload)) {
          this.setLive(false);
          this.auto.invalidate();
        }
      }));
    this.unsubscribe.push(this.ctx.events.on("CONNECTED", () => this.auto.invalidate()));
    this.sync();
  }
  configure(settings, toggle) {
    const next = validateSettings(settings), changed = JSON.stringify(next) !== JSON.stringify(this.settings);
    const policyChanged = next.acceptableDepth !== this.settings.acceptableDepth || next.acceptableTokens !== this.settings.acceptableTokens || next.cacheTtl !== this.settings.cacheTtl || next.autoRefreshEnabled !== this.settings.autoRefreshEnabled || next.autoRefreshMinutes !== this.settings.autoRefreshMinutes;
    this.settings = next;
    this.toggleCategory = toggle;
    if (policyChanged)
      this.auto.invalidate();
    if (changed)
      this.render();
  }
  setSaving(value) {
    this.savingSettings = value;
    this.render();
  }
  currentEvent(payload) {
    const id = payload?.chatId;
    return !id || id === this.input()?.chatId;
  }
  sync() {
    this.auto.suspend(this.liveBusy || this.reviewBusy || !!this.runningChat);
    this.auto.sync();
    this.render();
  }
  setLive(value) {
    if (value === this.liveBusy)
      return;
    this.liveBusy = value;
    this.auto.suspend(value || this.reviewBusy || !!this.runningChat);
    this.render();
  }
  setReview(value) {
    if (value === this.reviewBusy)
      return;
    this.reviewBusy = value;
    this.auto.suspend(value || this.liveBusy || !!this.runningChat);
    this.render();
  }
  show(page) {
    if (this.page !== page) {
      this.page = page;
      this.render();
    }
  }
  empty(title, text, type = "shield") {
    const box = el("div", "lc-empty");
    box.append(icon(type, "lc-empty-icon"), el("h3", "", title));
    if (text)
      box.append(el("p", "lc-muted", text));
    return box;
  }
  failure(message) {
    const detail = el("details", "lc-error-detail");
    detail.append(el("summary", "", t("ui.health.checkUnavailable")), el("p", "lc-error", message));
    return detail;
  }
  render() {
    if (this.disposed)
      return;
    const key = healthKey(this.input());
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.auditError = "";
      this.error = "";
    }
    const parent = this.root.closest(".lc-content"), scroll = parent?.scrollTop;
    const focused = this.root.contains(document.activeElement) ? document.activeElement.dataset.focus : undefined;
    this.root.replaceChildren();
    if (!this.input())
      this.root.append(this.empty(t("ui.health.openAChat"), t("ui.health.yourCacheCheckWillAppearHere")));
    else {
      if (this.page === "health")
        this.renderHealth();
      else
        this.renderSimulation();
      const promo = el("p", "lc-promo");
      promo.append(t("ui.health.struggling"), el("strong", "", "LumiAgent"), t("ui.health.integratesWithThisExtensionToHelpMakeThingsCache"), externalLink(t("ui.health.here"), LUMIAGENT_URL), ".");
      this.root.append(promo);
    }
    if (parent && scroll !== undefined)
      parent.scrollTop = scroll;
    if (this.page === "simulation")
      this.timeline?.view.attached();
    if (focused)
      this.root.querySelector(`[data-focus="${focused}"]`)?.focus({ preventScroll: true });
  }
  renderHealth() {
    const report = this.reportKey === healthKey(this.input()) ? this.report : undefined;
    const toolbar = el("div", "lc-section-toolbar");
    if (report)
      toolbar.append(healthPill(actionable(report.findings), this.auto.stale, this.settings.hiddenCategories, (category) => {
        if (this.toggleCategory)
          this.toggleCategory(category);
        else {
          this.settings = { ...this.settings, hiddenCategories: this.settings.hiddenCategories.includes(category) ? this.settings.hiddenCategories.filter((c) => c !== category) : [...this.settings.hiddenCategories, category] };
          this.render();
        }
      }));
    else
      toolbar.append(el("span", "lc-health-pending", this.auditError ? t("ui.health.checkUnavailable") : this.liveBusy || this.reviewBusy ? t("ui.health.waitingForGeneration") : t("ui.health.checkingHealth")));
    const refresh = button(t("ui.health.refresh"), () => {
      this.auditError = "";
      this.auto.refresh();
    }, "lc-quiet-button");
    refresh.prepend(icon("refresh", this.auto.running ? "lc-spin" : ""));
    refresh.dataset.focus = "refresh-health";
    refresh.setAttribute("aria-label", t("ui.health.refreshCacheHealth"));
    refresh.title = report ? t("ui.health.lastChecked", { p0: new Date(report.at).toLocaleTimeString() }) : t("ui.health.refreshCacheHealth");
    refresh.disabled = this.auto.running || !!this.runningChat || this.liveBusy || this.reviewBusy;
    toolbar.append(refresh);
    this.root.append(toolbar);
    for (const control of toolbar.querySelectorAll(".lc-pill-toggle"))
      control.disabled = this.savingSettings;
    if (this.auditError)
      this.root.append(this.failure(this.auditError));
    if (report) {
      const rows = filtered(report.findings, this.settings.hiddenCategories);
      if (rows.length)
        this.root.append(renderFindings(rows, this.open));
      else
        this.root.append(actionable(report.findings).length ? this.empty(t("ui.health.categoriesHidden"), t("ui.health.selectACategoryAboveToShowItsFindings")) : this.empty(t("ui.health.nothingFlagged"), t("ui.health.noConcreteCacheRisksFoundInThisCheck")));
      if (report.findingsOmitted)
        this.root.append(el("p", "lc-muted", t("ui.health.moreFindingsExceedTheReportLimit", { p0: report.findingsOmitted })));
    } else if (!this.auditError && !this.liveBusy && !this.reviewBusy) {
      const skeleton = el("div", "lc-skeleton");
      skeleton.setAttribute("aria-hidden", "true");
      for (let i = 0;i < 3; i++)
        skeleton.append(el("div"));
      this.root.append(skeleton);
    }
    if ((this.liveBusy || this.reviewBusy) && report)
      this.root.append(el("p", "lc-inline-status", t("ui.health.updatesAfterGenerationFinishes")));
  }
  renderSimulation() {
    const input = this.input(), result = this.simulationKey === healthKey(input) ? this.simulation : undefined;
    const view = el("div", "lc-sim");
    this.root.append(view);
    const toolbar = el("div", "lc-section-toolbar"), run = button(result ? t("ui.health.runAgain") : t("ui.health.simulateCaching"), () => {
      this.run();
    }, "lc-primary");
    run.prepend(icon("play"));
    run.dataset.focus = "simulate";
    run.disabled = !!this.runningChat || this.liveBusy || this.reviewBusy;
    toolbar.append(run, el("span", "lc-muted", t("ui.health.testPromptsAndHistoricalCacheBehaviour")));
    view.append(toolbar);
    if (this.runningChat) {
      const state = el("div", "lc-progress-card"), spinner = icon("refresh", "lc-spin");
      state.setAttribute("role", "status");
      state.append(spinner, el("span", "", this.status || t("ui.health.preparingSimulation")));
      if (this.ticket)
        state.append(button(t("ui.health.cancel"), () => {
          this.cancel();
        }, "lc-text-button"));
      view.append(state);
      return;
    }
    if (this.error)
      view.append(this.failure(this.error));
    if (!result) {
      view.append(this.empty(t("ui.health.seeWhereYourCacheBreaks"), t("ui.health.buildsYourNextFewPromptsAndShowsEveryMessage"), "play"));
      return;
    }
    if (result.error)
      view.append(el("p", "lc-error", result.error));
    if (result.cleanupError)
      view.append(el("p", "lc-error", t("ui.health.cleanupNeeded", { p0: result.cleanupError, p1: result.scratchChatId ? t("ui.health.copy", { p0: result.scratchChatId }) : "" })));
    const tests = simulationTests(result), broken = tests.filter((test) => testState(test.step) === "broken").length, allowed = tests.filter((test) => testState(test.step) === "allowed").length;
    const verdict = el("div", `lc-verdict ${broken ? "lc-verdict-bad" : "lc-verdict-good"}`);
    verdict.append(icon(broken ? "x" : "check"), el("strong", "", !tests.length ? t("ui.health.noTestFinished") : broken ? t("ui.health.cacheBrokeInOfTests", { p0: broken, p1: tests.length }) : t("ui.health.cacheHeldInAllTests", { p0: tests.length })));
    if (allowed || !result.complete)
      verdict.append(el("span", "lc-muted", [allowed ? t("ui.health.insideYourAllowedTail", { p0: allowed }) : "", result.complete ? "" : t("ui.health.incompleteRun")].filter(Boolean).join(" · ")));
    view.append(verdict);
    const picker = el("div", "lc-tests");
    picker.setAttribute("role", "group");
    picker.setAttribute("aria-label", t("ui.health.chooseATest"));
    const addGroup = (title, group) => {
      if (!group.length)
        return;
      const row = el("div", "lc-test-group");
      row.append(el("span", "lc-test-group-name", title));
      for (const test of group) {
        const pick = button(test.label, () => {
          this.lane = test.lane;
          this.step = test.index;
          this.render();
        }, `lc-test lc-test-${testState(test.step)}`);
        pick.prepend(el("i"));
        pick.dataset.focus = `test-${test.lane}-${test.index}`;
        pick.title = test.step.purpose;
        pick.setAttribute("aria-pressed", String(this.lane === test.lane && this.step === test.index));
        row.append(pick);
      }
      picker.append(row);
    };
    addGroup(t("ui.health.futureTurns"), tests.filter((test) => test.lane === "steps"));
    addGroup(t("ui.health.pastTurns"), tests.filter((test) => test.lane === "history"));
    view.append(picker);
    const steps = result[this.lane];
    this.step = Math.max(0, Math.min(this.step, steps.length - 1));
    const step = steps[this.step];
    if (step) {
      const card = el("section", "lc-test-card"), data = step.timeline;
      card.append(el("p", "lc-test-purpose", step.purpose));
      if (data) {
        card.append(el("p", "lc-test-result", testSentence(step)));
        card.append(...cacheMeter(step, this.settings));
      }
      if (this.lane === "history")
        card.append(el("p", "lc-muted", t("ui.health.rebuiltWithYourCurrentSettingsSoThisIsNot")));
      if (step.clipping?.messagesDropped)
        card.append(el("p", "lc-issue-ink", t("ui.health.historyMessagesClipped", { p0: step.clipping.messagesDropped })));
      view.append(card);
      if (data) {
        const key = `${result.seed}:${this.lane}:${this.step}`;
        if (this.timeline?.key !== key) {
          this.timeline?.view.dispose();
          this.timeline = { key, view: renderTimeline(data, (row) => this.openTurn(result, steps, this.step, row)) };
        }
        view.append(this.timeline.view.root);
      }
    }
    const details = el("details", "lc-run-details");
    details.append(el("summary", "", t("ui.health.testDetails")));
    const body = el("div", "lc-details-body");
    if (step?.inputs.length)
      body.append(el("strong", "", t("ui.health.testInput")), el("pre", "lc-raw", step.inputs.map((message) => `${roleLabel(message.role, true)}:
${String(message.content)}`).join(`

`)));
    if (step?.recordedPrompt) {
      const recorded = el("details");
      recorded.append(el("summary", "", t("ui.health.savedOriginalPrompt")));
      let opened = false;
      const saved = step.recordedPrompt;
      recorded.addEventListener("toggle", () => {
        if (recorded.open && !opened) {
          opened = true;
          recorded.append(renderPrompt(saved, this.bridge));
        }
      });
      body.append(recorded);
    }
    if (step?.recordedUsage?.read !== undefined)
      body.append(el("p", "lc-muted", t("ui.health.savedCacheReadTokens", { p0: step.recordedUsage.read.toLocaleString() })));
    for (const note of result.limitations)
      body.append(el("p", "lc-muted", note));
    details.append(body);
    view.append(details);
  }
  openTurn(result, steps, index, row) {
    const sources = row.sources.length ? row.sources : row.parts.map((part) => part.label);
    const notes = actionable(result.health.findings).filter((finding) => finding.item && sources.some((source) => source.includes(finding.item))).slice(0, 4);
    const before = this.lane === "steps" ? index ? steps[0] : undefined : steps[index - 1];
    openTurnModal(this.ctx, this.bridge, { row, before: before?.snapshot, after: steps[index].snapshot, tolerated: !!steps[index].timeline?.tolerated, notes });
  }
  async begin(input) {
    this.runningChat = input.chatId;
    this.auto.suspend(true);
    this.error = "";
    this.status = t("ui.health.preparingSimulation");
    this.render();
    await this.auto.idle();
  }
  end() {
    this.runningChat = undefined;
    this.ticket = undefined;
    this.auto.suspend(this.liveBusy || this.reviewBusy);
    this.render();
  }
  setSimulation(result, input) {
    this.simulation = result;
    this.simulationKey = healthKey(input);
    const tests = simulationTests(result), first = tests.find((test) => testState(test.step) === "broken") ?? tests.find((test) => testState(test.step) === "allowed") ?? tests[0];
    this.lane = first?.lane ?? "steps";
    this.step = first?.index ?? 0;
  }
  async runFromAgent(id) {
    let claimed = false, ownsRun = false, kind;
    try {
      const job = await this.bridge.call("agentClaim", { id });
      claimed = true;
      kind = job.kind;
      if (this.runningChat)
        throw new Error(t("ui.health.lumiCacheIsAlreadyRunningADiagnosticInThisBrowser"));
      ownsRun = true;
      await this.begin(job.input);
      this.status = t("ui.health.diagnosticRequestedByLumiAgent");
      this.render();
      const input = { ...job.input, agentJobId: id };
      if (job.kind === "audit")
        this.auto.accept(await this.bridge.call("audit", { ...input, composition: await this.composition() }), job.input);
      else {
        const result = await simulate(this.bridge, input, (ticket) => {
          this.ticket = ticket;
          this.render();
        });
        this.setSimulation(result, job.input);
        await this.bridge.call("agentFinish", { id, cleanupError: result.cleanupError, scratchChatId: result.scratchChatId });
      }
    } catch (error) {
      this.error = errorText(error);
      if (kind === "audit")
        this.auditError = this.error;
      if (claimed)
        try {
          await this.bridge.call("agentFinish", { id, error: this.error });
        } catch {}
    } finally {
      if (ownsRun)
        this.end();
    }
  }
  async run() {
    const input = this.input();
    if (!input || this.runningChat || this.liveBusy || this.reviewBusy)
      return;
    await this.begin(input);
    try {
      this.setSimulation(await simulate(this.bridge, input, (ticket) => {
        this.ticket = ticket;
        this.render();
      }), input);
    } catch (error) {
      this.error = errorText(error);
    } finally {
      this.end();
    }
  }
  async cancel() {
    if (!this.ticket)
      return;
    try {
      await this.bridge.call("cancelSimulation", { id: this.ticket.id });
      this.status = t("ui.health.finishingCleanup");
    } catch (error) {
      this.error = errorText(error);
    }
    this.render();
  }
  dispose() {
    this.disposed = true;
    closeTurnModal();
    this.timeline?.view.dispose();
    this.auto.dispose();
    for (const off of this.unsubscribe)
      off();
  }
}

// src/ui/keep-warm.ts
function clock(ms) {
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

class KeepWarm {
  ctx;
  bridge;
  chat;
  state = null;
  settings;
  received = 0;
  busy = false;
  error = "";
  ticker;
  removeSpin;
  modal;
  modalStatus;
  action;
  offClick;
  banner = el("div", "lc-root lc-warm-banner");
  bannerText = el("span", "lc-warm-text");
  bannerStop = button(t("ui.keep-warm.stop"), () => {
    this.toggle(false);
  });
  constructor(ctx, bridge, chat) {
    this.ctx = ctx;
    this.bridge = bridge;
    this.chat = chat;
    this.action = ctx.ui.registerInputBarAction({ id: "lumicache_keep_warm", label: t("ui.keep-warm.keepCacheWarm"), subtitle: t("ui.keep-warm.off"), iconSvg: icon("refresh", "lc-warm-icon").outerHTML });
    this.offClick = this.action.onClick(() => this.open());
    this.bannerStop.setAttribute("aria-label", t("ui.keep-warm.stopKeepingCacheWarm"));
    this.banner.hidden = true;
    this.banner.append(icon("refresh", "lc-spin"), this.bannerText, this.bannerStop);
    ctx.ui.mount("chat_composer_above").append(this.banner);
  }
  update(settings, state) {
    this.settings = validateSettings(settings);
    this.setState(state);
  }
  setState(state) {
    this.state = state;
    this.received = Date.now();
    this.render();
  }
  dispose() {
    clearInterval(this.ticker);
    this.removeSpin?.();
    this.modal?.dismiss();
    this.offClick();
    this.action.destroy();
    this.banner.remove();
  }
  blocked() {
    return this.settings?.mode === "off";
  }
  status() {
    if (this.error)
      return this.error;
    const job = this.state;
    if (!job) {
      if (!this.settings?.autoRefreshEnabled)
        return t("ui.keep-warm.off");
      return this.blocked() ? t("ui.keep-warm.onButCacheMonitoringIsOffSoThereIs") : t("ui.keep-warm.onStartsAfterYourNextReply");
    }
    const where = job.chatId === this.chat() ? t("ui.keep-warm.keepingCacheWarm") : t("ui.keep-warm.keepingAnotherChatSCacheWarm");
    const left = job.nextIn === null ? null : Math.max(0, job.nextIn - (Date.now() - this.received));
    return t("ui.keep-warm.ofUsed", { p0: where, p1: left === null ? t("ui.keep-warm.refreshingNow") : t("ui.keep-warm.nextIn", { p0: clock(left) }), p2: job.done, p3: job.limit });
  }
  tick() {
    const text = this.status();
    this.bannerText.textContent = text;
    if (this.modalStatus)
      this.modalStatus.textContent = text;
  }
  render() {
    const running = !!this.state, enabled = !!this.settings?.autoRefreshEnabled;
    this.action.setSubtitle(running ? t("ui.keep-warm.on") : enabled ? t("ui.keep-warm.onWaitingForAReply") : t("ui.keep-warm.off"));
    if (running && !this.removeSpin)
      this.removeSpin = this.ctx.dom.addStyle("@media(prefers-reduced-motion:no-preference) { .lc-warm-icon { animation:lc-spin 1.5s linear infinite; } }");
    if (!running) {
      this.removeSpin?.();
      this.removeSpin = undefined;
    }
    this.banner.hidden = !running;
    this.bannerStop.disabled = this.busy;
    clearInterval(this.ticker);
    this.ticker = undefined;
    if (this.state?.nextIn !== null && this.state)
      this.ticker = setInterval(() => this.tick(), 1000);
    this.tick();
    this.renderModal();
  }
  open() {
    if (this.modal)
      return;
    const modal = this.modal = this.ctx.ui.showModal({ title: t("ui.keep-warm.keepCacheWarm"), width: 400 });
    modal.onDismiss(() => {
      if (this.modal === modal) {
        this.modal = undefined;
        this.modalStatus = undefined;
      }
    });
    this.renderModal();
  }
  renderModal() {
    if (!this.modal)
      return;
    const settings = this.settings, on = !!settings?.autoRefreshEnabled, body = el("div", "lc-root lc-warm-modal");
    const status = el("div", "lc-warm-status"), text = el("span");
    if (this.state)
      status.append(icon("refresh", "lc-spin"));
    status.append(text);
    this.modalStatus = text;
    body.append(status);
    const every = settings?.autoRefreshMinutes ?? 10, limit = settings?.autoRefreshLimit ?? 3;
    body.append(el("p", "lc-muted", t("ui.keep-warm.resendsTheChatSLastPromptEveryMinuteUp", { p0: every, p1: every === 1 ? "" : "s", p2: limit, p3: limit === 1 ? "" : "s" })));
    const control = on ? button(t("ui.keep-warm.turnOff"), () => {
      this.toggle(false);
    }) : button(t("ui.keep-warm.keepCacheWarm2"), () => {
      this.toggle(true);
    }, "lc-primary");
    control.disabled = this.busy || !settings || !on && this.blocked();
    body.append(control);
    this.modal.root.replaceChildren(body);
    this.tick();
  }
  async toggle(enabled) {
    if (this.busy)
      return;
    this.busy = true;
    this.error = "";
    this.render();
    try {
      const chatId = this.chat(), result = await this.bridge.call("keepWarm", { enabled, ...chatId ? { chatId } : {} });
      this.settings = validateSettings(result.settings);
      this.state = result.state;
      this.received = Date.now();
    } catch (cause) {
      this.error = errorText(cause);
    } finally {
      this.busy = false;
      this.render();
    }
  }
}

// src/frontend.ts
function setup(ctx) {
  const removeStyle = ctx.dom.addStyle(STYLES), bridge = new Bridge(ctx);
  const tab = ctx.ui.registerDrawerTab({
    id: "lumicache",
    title: t("frontend.lumiCache"),
    shortName: t("frontend.cache"),
    iconSvg: ICON,
    description: t("frontend.cacheHealthAndPromptDiffs"),
    keywords: ["cache", "diff", "prompt", "prefix", "캐시", "차이", "프롬프트", "프리픽스"]
  });
  const root = el("div", "lc-root"), toolbar = el("div", "lc-app-toolbar"), tabs = el("div", "lc-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", t("frontend.lumiCache"));
  const settingsPanel = el("div", "lc-settings"), content = el("div", "lc-content"), error = el("p", "lc-error lc-app-error");
  error.setAttribute("role", "alert");
  root.append(toolbar, settingsPanel, error, content);
  tab.root.append(root);
  const chat = () => ctx.state.get("chat.active").chatId;
  const warm = new KeepWarm(ctx, bridge, chat);
  let view = null, disposed = false, revision = 0, busy = false, settingsOpen = false;
  let policyPanel, policyPanelKey = "";
  let selected = "health";
  let modal, modalId;
  const health = new HealthPanel(ctx, bridge, () => {
    const chatId = chat();
    if (!chatId)
      return null;
    const connectionId = ctx.connections?.getActive?.().activeProfileId;
    return { chatId, ...connectionId ? { connectionId } : {} };
  });
  const buttons = new Map;
  for (const [id, label, symbol] of [["health", t("frontend.health"), "shield"], ["simulation", t("frontend.simulation"), "play"], ["check", t("frontend.cacheDiff"), "diff"]]) {
    const control = button(label, () => {
      selected = id;
      render();
      content.scrollTop = 0;
    }, "lc-tab");
    control.prepend(icon(symbol));
    control.id = `lumicache-ko-tab-${id}`;
    control.setAttribute("role", "tab");
    control.setAttribute("aria-controls", "lumicache-ko-panel");
    control.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
        return;
      event.preventDefault();
      const ids = ["health", "simulation", "check"], index = ids.indexOf(selected);
      selected = ids[event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (event.key === "ArrowRight" ? 1 : 2)) % 3];
      render();
      buttons.get(selected).focus();
    });
    buttons.set(id, control);
    tabs.append(control);
  }
  const gear = button("", () => {
    settingsOpen = !settingsOpen;
    renderSettings();
  }, "lc-icon-button");
  gear.append(icon("settings"));
  gear.setAttribute("aria-label", t("frontend.cacheSettings"));
  gear.title = t("frontend.cacheSettings");
  toolbar.append(tabs, gear);
  content.id = "lumicache-ko-panel";
  content.setAttribute("role", "tabpanel");
  content.tabIndex = 0;
  const inspectors = new Map;
  let textOpen = false;
  function closeModal() {
    modalId = undefined;
    const old = modal;
    modal = undefined;
    old?.dismiss();
  }
  function renderSettings() {
    gear.setAttribute("aria-expanded", String(settingsOpen));
    settingsPanel.hidden = !settingsOpen;
    settingsPanel.replaceChildren();
    if (!settingsOpen || !view)
      return;
    const { hiddenCategories: _filters, ...editable } = validateSettings(view.settings), key = JSON.stringify(editable);
    if (!policyPanel || policyPanelKey !== key) {
      policyPanelKey = key;
      policyPanel = policySettings(view.settings, busy, (patch) => {
        save(patch);
      });
    }
    policyPanel.setBusy(busy);
    settingsPanel.append(policyPanel);
    if (chat() && view.hasBaseline) {
      const reset = button(t("frontend.resetComparison"), () => {
        clearBaseline();
      }, "lc-text-button");
      reset.disabled = busy || ["waiting", "allowed"].includes(view.check?.status ?? "");
      reset.title = t("frontend.useTheNextSuccessfulRequestAsANewBaseline");
      settingsPanel.append(reset);
    }
  }
  function detail(check, actionable, slot) {
    const section = el("div", "lc-review");
    if (check.policy) {
      const labels = { tolerated: t("frontend.withinYourTailTolerance"), preserved: t("frontend.priorPromptContentRestored"), refresh: t("frontend.scheduledRefresh"), seed: t("frontend.startingAFrozenBaseline") };
      const status = el("p", "lc-policy-status", labels[check.policy.action]);
      const details = [check.policy.restored ? t("frontend.restored", { p0: check.policy.restored }) : "", check.policy.relocated ? t("frontend.moved", { p0: check.policy.relocated }) : "", check.policy.approximate ? t("frontend.estimatedTokens") : ""].filter(Boolean);
      if (details.length)
        status.append(document.createTextNode(` · ${details.join(" · ")}`));
      section.append(status);
    }
    if (check.status === "waiting") {
      const status = el("div", "lc-review-status");
      status.append(icon("diff"), el("span", "", actionable ? t("frontend.sendingIsPaused") : t("frontend.awaitingReviewInTheSendingBrowser")));
      section.append(status);
    }
    if (check.before) {
      const percent = check.comparison.previousCharacters ? Math.floor(100 * check.comparison.commonCharacters / check.comparison.previousCharacters) : 0;
      const caption = el("p", "lc-muted lc-prefix-caption", check.comparison.routeChanged ? t("frontend.connectionOrModelChanged") : t("frontend.ofThePreviousPrefixMatches", { p0: percent }));
      caption.title = t("frontend.matchingCharactersUnchangedMessages", { p0: check.comparison.commonCharacters.toLocaleString(), p1: check.comparison.commonMessages });
      section.append(caption);
    }
    const data = check.timeline;
    if (data) {
      let held = inspectors.get(slot);
      if (held?.id !== check.id) {
        held?.view.dispose();
        held = { id: check.id, view: renderTimeline(data, (row) => openTurnModal(ctx, bridge, { row, before: check.before, after: check.after, tolerated: data.tolerated })) };
        inspectors.set(slot, held);
      }
      section.append(held.view.root);
    }
    const text = el("details", "lc-run-details"), body = el("div", "lc-details-body");
    let opened = false;
    text.append(el("summary", "", check.comparison.routeChanged ? t("frontend.connectionChangeAndText") : t("frontend.allChangesAsText")), body);
    const reveal = () => {
      if (text.open && !opened) {
        opened = true;
        body.append(renderDiff(check, bridge));
      }
    };
    text.addEventListener("toggle", () => {
      textOpen = text.open;
      reveal();
    });
    text.open = !data || textOpen;
    reveal();
    section.append(text);
    if (check.status === "waiting" && actionable) {
      const actions = el("div", "lc-actions"), cancel = button(t("frontend.cancelSend"), () => {
        decide(check.id, false);
      }), send = button(t("frontend.sendAnyway"), () => {
        decide(check.id, true);
      }, "lc-primary");
      cancel.disabled = send.disabled = busy;
      actions.append(cancel, send);
      section.append(actions);
      section.append(el("p", "lc-muted lc-review-expiry", t("frontend.reviewBy", { p0: new Date(check.deadline).toLocaleTimeString() })));
    } else if (check.status === "waiting")
      section.append(el("p", "lc-muted", t("frontend.useTheBrowserSessionThatStartedThisRequest")));
    return section;
  }
  function renderLive() {
    const page = el("div", "lc-live");
    if (!view) {
      page.append(el("p", "lc-muted", t("frontend.loading")));
      return page;
    }
    if (!chat() || !view.check?.before) {
      if (chat() && view.settings.mode === "off")
        page.append(el("p", "lc-inline-status", t("frontend.monitoringIsOff")));
      const empty = el("div", "lc-empty");
      empty.append(icon("diff", "lc-empty-icon"), el("h3", "", chat() ? t("frontend.readyForCacheComparison") : t("frontend.openAChat")), el("p", "lc-muted", chat() ? t("frontend.sendAReplyToInspectTheCacheDiff") : t("frontend.openAChatToInspectItsCacheDiff")));
      page.append(empty);
      return page;
    }
    const check = view.check, heading = el("div", "lc-section-toolbar");
    const first = check.comparison.firstMessage;
    const verdict = check.comparison.kind === "same" ? t("frontend.cacheKeptPromptUnchanged") : check.comparison.kind === "append" ? t("frontend.cacheKeptOnlyNewTextAtTheEnd") : check.comparison.routeChanged ? t("frontend.cacheBreaksConnectionOrModelChanged") : check.policy?.action === "tolerated" ? t("frontend.changesInsideYourAllowedTail") : first === null ? t("frontend.cacheBreaks") : t("frontend.cacheBreaksAtMessage", { p0: first + 1 });
    const states = { waiting: t("frontend.waitingForYourReview"), allowed: t("frontend.generating"), completed: t("frontend.replyFinished"), cancelled: t("frontend.sendCancelled"), failed: t("frontend.generationStopped") };
    const titles = el("div", "lc-live-title");
    titles.append(el("h3", "", verdict), el("span", "lc-muted", states[check.status]));
    heading.append(titles);
    const refresh = button("", () => {
      load();
    }, "lc-icon-button");
    refresh.append(icon("refresh"));
    refresh.title = t("frontend.refreshCacheDiff");
    refresh.setAttribute("aria-label", t("frontend.refreshCacheDiff"));
    heading.append(refresh);
    page.append(heading);
    if (view.settings.mode === "off")
      page.append(el("p", "lc-inline-status", t("frontend.monitoringIsOff")));
    page.append(detail(check, view.canDecide, "live"));
    return page;
  }
  function render() {
    if (disposed)
      return;
    for (const [id, control] of buttons) {
      control.setAttribute("aria-selected", String(selected === id));
      control.tabIndex = selected === id ? 0 : -1;
    }
    content.setAttribute("aria-labelledby", `lumicache-ko-tab-${selected}`);
    renderSettings();
    if (view)
      health.configure(view.settings, (category) => {
        const hidden = validateSettings(view.settings).hiddenCategories;
        save({ hiddenCategories: hidden.includes(category) ? hidden.filter((c) => c !== category) : [...hidden, category] });
      });
    health.setReview(!!view?.check && ["waiting", "allowed"].includes(view.check.status));
    if (selected === "check") {
      content.replaceChildren(renderLive());
      inspectors.get("live")?.view.attached();
    } else {
      health.show(selected);
      if (content.firstChild !== health.root)
        content.replaceChildren(health.root);
    }
    tab.setBadge(view?.settings.mode === "off" ? t("frontend.monitoringOffBadge") : view?.check?.comparison.kind === "break" && !view.check.policy?.accepted ? "!" : null);
    const pending = view?.check?.status === "waiting" && view.canDecide ? view.check : undefined;
    if (!pending || pending.id !== modalId)
      closeModal();
    if (pending && !modal) {
      modal = ctx.ui.showModal({ title: t("frontend.reviewPromptChanges"), width: 960, maxHeight: 760, persistent: true });
      modalId = pending.id;
      modal.onDismiss(() => {
        if (modalId !== pending.id)
          return;
        modalId = undefined;
        modal = undefined;
      });
    }
    if (pending && modal) {
      const body = el("div", "lc-root lc-modal"), message = el("p", "lc-error", error.textContent ?? "");
      message.setAttribute("role", "alert");
      body.append(message, detail(pending, true, "review"));
      modal.root.replaceChildren(body);
      inspectors.get("review")?.view.attached();
    }
  }
  async function load() {
    const current = ++revision, chatId = chat();
    try {
      const next = await bridge.call("load", chatId ? { chatId } : {});
      if (disposed || current !== revision || chatId !== chat())
        return;
      view = next;
      warm.update(next.settings, next.keepWarm ?? null);
      error.textContent = "";
      render();
    } catch (cause) {
      if (!disposed && current === revision) {
        error.textContent = errorText(cause);
        render();
      }
    }
  }
  async function decide(id, allow) {
    if (busy)
      return;
    busy = true;
    error.textContent = "";
    render();
    try {
      await bridge.call("decide", { id, allow });
      closeModal();
    } catch (cause) {
      error.textContent = errorText(cause);
    } finally {
      busy = false;
      await load();
    }
  }
  async function save(patch) {
    if (!view || busy)
      return;
    const focused = document.activeElement;
    const setting = focused?.dataset.setting, filter = focused?.dataset.focus;
    busy = true;
    error.textContent = "";
    renderSettings();
    health.setSaving(true);
    let failure;
    try {
      await bridge.call("settings", { ...validateSettings(view.settings), ...patch });
    } catch (cause) {
      failure = errorText(cause);
    } finally {
      busy = false;
      health.setSaving(false);
      await load();
      if (failure !== undefined)
        error.textContent = failure;
      if (document.activeElement === document.body && (setting || filter))
        root.querySelector(setting ? `[data-setting="${setting}"]` : `[data-focus="${filter}"]`)?.focus({ preventScroll: true });
    }
  }
  async function clearBaseline() {
    const chatId = chat();
    if (!chatId)
      return;
    busy = true;
    error.textContent = "";
    renderSettings();
    try {
      await bridge.call("clear", { chatId });
    } catch (cause) {
      error.textContent = errorText(cause);
    } finally {
      busy = false;
      await load();
    }
  }
  const unsubs = [
    ctx.onBackendMessage((raw) => {
      const event = raw;
      if (event?.type === "keepWarm")
        warm.setState(event.state ?? null);
      if (event?.type === "changed" && (!event.chatId || event.chatId === chat()))
        load();
    }),
    ctx.state.subscribe("chat.active", () => {
      closeModal();
      view = null;
      render();
      load();
    }),
    ctx.events.on("CONNECTED", () => {
      load();
    }),
    ctx.events.on("__ws_close", () => {
      error.textContent = t("frontend.connectionLostPausedSendsRemainBlocked");
      render();
    }),
    tab.onActivate(() => {
      health.auto.sync();
      load();
    })
  ];
  const presence = () => {
    const chatId = chat(), connectionId = ctx.connections?.getActive?.().activeProfileId;
    bridge.call("agentPresence", { ...chatId ? { chatId } : {}, ...connectionId ? { connectionId } : {} }).catch(() => {});
  };
  const presenceTimer = setInterval(presence, 20000);
  presence();
  render();
  load();
  health.start();
  return () => {
    closeTurnModal();
    for (const { view } of inspectors.values())
      view.dispose();
    clearInterval(presenceTimer);
    bridge.call("agentPresence", { offline: true }).catch(() => {});
    disposed = true;
    revision++;
    for (const off of unsubs)
      off();
    closeModal();
    health.dispose();
    warm.dispose();
    bridge.dispose();
    tab.destroy();
    removeStyle();
  };
}
export {
  setup
};
