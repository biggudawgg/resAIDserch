# Graph Report - C:\Users\vivek\graphify-workspace\resAIDserch  (2027-01-01)

## Corpus Check
- 101 files · ~106,219 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 935 nodes · 2315 edges · 49 communities (45 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Question Detail|Question Detail]]
- [[_COMMUNITY_Demo server|Demo server]]
- [[_COMMUNITY_Widget Grid|Widget Grid]]
- [[_COMMUNITY_Types|Types]]
- [[_COMMUNITY_Dependencies|Dependencies]]
- [[_COMMUNITY_Get or 404|Get or 404]]
- [[_COMMUNITY_Docker compose backend service (uvicorn|Docker compose backend service (uvicorn]]
- [[_COMMUNITY_Onboarding Checklist|Onboarding Checklist]]
- [[_COMMUNITY_Research Pipeline (Search → Extract|Research Pipeline (Search → Extract]]
- [[_COMMUNITY_Profile Menu|Profile Menu]]
- [[_COMMUNITY_Metric Card|Metric Card]]
- [[_COMMUNITY_Marker Text|Marker Text]]
- [[_COMMUNITY_Providers|Providers]]
- [[_COMMUNITY_New id|New id]]
- [[_COMMUNITY_Action Search|Action Search]]
- [[_COMMUNITY_Card Stack|Card Stack]]
- [[_COMMUNITY_Pipeline|Pipeline]]
- [[_COMMUNITY_Compiler Options|Compiler Options]]
- [[_COMMUNITY_Theme Lamp|Theme Lamp]]
- [[_COMMUNITY_Avatar Picker|Avatar Picker]]
- [[_COMMUNITY_Format|Format]]
- [[_COMMUNITY_Cited Briefing|Cited Briefing]]
- [[_COMMUNITY_Faces|Faces]]
- [[_COMMUNITY_Log activity|Log activity]]
- [[_COMMUNITY_Uptime Card|Uptime Card]]
- [[_COMMUNITY_Ask Question Modal|Ask Question Modal]]
- [[_COMMUNITY_App Shell|App Shell]]
- [[_COMMUNITY_Error Boundary|Error Boundary]]
- [[_COMMUNITY_Topbar|Topbar]]
- [[_COMMUNITY_Status Island|Status Island]]
- [[_COMMUNITY_Agent Progress|Agent Progress]]
- [[_COMMUNITY_Spend By Task|Spend By Task]]
- [[_COMMUNITY_Count Stepper|Count Stepper]]
- [[_COMMUNITY_Face|Face]]
- [[_COMMUNITY_Sidebar|Sidebar]]
- [[_COMMUNITY_Command Palette|Command Palette]]
- [[_COMMUNITY_Execute run|Execute run]]
- [[_COMMUNITY_Search|Search]]
- [[_COMMUNITY_Provider public|Provider public]]
- [[_COMMUNITY_Smooth Tabs|Smooth Tabs]]
- [[_COMMUNITY_Compiler Options - Tsconfig.node|Compiler Options - Tsconfig.node]]
- [[_COMMUNITY_Undo Button|Undo Button]]
- [[_COMMUNITY_Avatar|Avatar]]
- [[_COMMUNITY_Scroll Index|Scroll Index]]
- [[_COMMUNITY_Vercel|Vercel]]
- [[_COMMUNITY_Alloydb setup.sh script|Alloydb setup.sh script]]
- [[_COMMUNITY_AVATAR STORAGE KEY|AVATAR STORAGE KEY]]

## God Nodes (most connected - your core abstractions)
1. `cx()` - 84 edges
2. `useUI()` - 39 edges
3. `now()` - 24 edges
4. `useApiMutation()` - 24 edges
5. `useMemberName()` - 21 edges
6. `plural()` - 19 edges
7. `timeAgo()` - 18 edges
8. `log_activity()` - 17 edges
9. `get_or_404()` - 17 edges
10. `question_public()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Keep backend warm: ping job` --semantically_similar_to--> `Single-instance due to in-process state`  [INFERRED] [semantically similar]
  .github/workflows/keep-warm.yml → backend/cloudbuild.yaml
- `docker-compose frontend service (node:20-alpine Vite dev)` --conceptually_related_to--> `React + Vite + TypeScript frontend (TanStack Query, React Router) on Vercel`  [INFERRED]
  docker-compose.yml → README.md
- `React + Vite + TypeScript frontend (TanStack Query, React Router) on Vercel` --references--> `/src/main.tsx module entry`  [INFERRED]
  README.md → frontend/index.html
- `Inline theme initialisation (localStorage hs-theme)` --conceptually_related_to--> `React + Vite + TypeScript frontend (TanStack Query, React Router) on Vercel`  [INFERRED]
  frontend/index.html → README.md
- `Vite dev-server /api proxy (API_TARGET, port 8001)` --shares_data_with--> `docker-compose backend service (uvicorn demo_server:app)`  [INFERRED]
  README.md → docker-compose.yml

## Import Cycles
- 1-file cycle: `backend/demo_server.py -> backend/demo_server.py`

## Hyperedges (group relationships)
- **Keep-warm / cold-start mitigation flow** — workflows_keep_warm_ping_job, workflows_keep_warm_api_health, backend_cloudbuild_cloud_run_service, backend_cloudbuild_single_instance_decision [EXTRACTED 1.00]
- **Optional Postgres/AlloyDB persistence stack** — readme_resaidserch_postgres_alloydb_persistence, docker_compose_postgres_service, backend_requirements_sqlalchemy, backend_requirements_psycopg2 [INFERRED 0.85]
- **Local Docker Compose development stack** — docker_compose_postgres_service, docker_compose_backend_service, docker_compose_frontend_service [EXTRACTED 1.00]
- **Team beliefs shown on the Beliefs review board** — pics_beliefs_io_aware_attention_belief, pics_beliefs_paged_kv_cache_belief, pics_beliefs_grouped_query_attention_belief, pics_beliefs_sink_plus_window_eviction_belief, pics_beliefs_fp8_mixed_precision_belief, pics_beliefs_page [EXTRACTED 1.00]
- **Research agent pipeline from question to draft belief review** — pics_question_speculative_decoding_question, pics_question_research_pipeline, pics_question_draft_belief, pics_mobile_review_gate, pics_providers_routing_fallback [INFERRED 0.85]
- **Connected LLM providers with per-task routing, feedback fallback and health tracking** — pics_providers_anthropic_claude_provider, pics_providers_openai_provider, pics_providers_groq_provider, pics_providers_openai_compatible_provider, pics_providers_routing_fallback, pics_providers_provider_health_heatmap [EXTRACTED 1.00]

## Communities (49 total, 4 thin omitted)

### Community 0 - "Question Detail"
Cohesion: 0.05
Nodes (110): api, ApiError, useApiMutation(), useBeliefs(), useDeadEnds(), useMeeting(), useMeetings(), useMemberName() (+102 more)

### Community 1 - "Demo server"
Cohesion: 0.07
Nodes (43): add_months(), apply_preset(), ApproveBody, classify_stance(), content_words(), DeadEndBody, extract_stances(), get_meeting() (+35 more)

### Community 2 - "Widget Grid"
Cohesion: 0.06
Nodes (30): Body, CellProps, clampSpan(), clampTilt(), createBody(), DragState, GridEngine, integrate() (+22 more)

### Community 3 - "Types"
Cohesion: 0.09
Nodes (34): get(), request(), send(), Belief, BeliefHistoryEntry, Contradiction, DeadEnd, Executor (+26 more)

### Community 4 - "Dependencies"
Cohesion: 0.06
Nodes (35): dependencies, axios, date-fns, @emotion/react, @emotion/styled, @fontsource/ibm-plex-mono, @fontsource-variable/ibm-plex-sans, @fontsource-variable/source-serif-4 (+27 more)

### Community 5 - "Get or 404"
Cohesion: 0.11
Nodes (30): belief_public(), BeliefPatch, briefing(), claim_public(), dead_end_public(), delete_meeting(), delete_question(), findings_public() (+22 more)

### Community 6 - "Docker compose backend service (uvicorn"
Cohesion: 0.09
Nodes (28): Cloud Build step 1: build Docker image, lit-scout-backend Cloud Run service (asia-south1), Cloud Build step 3: deploy to Cloud Run, Cloud Build step 2: push image to GCR, Single-instance due to in-process state, fastapi==0.141.1, psycopg2-binary==2.9.10 (Postgres driver), pydantic==2.13.4 (+20 more)

### Community 7 - "Onboarding Checklist"
Cohesion: 0.11
Nodes (20): EASE_OUT, OnboardingChecklist(), StepDef, STEPS, hideOnboarding(), markOnboardingStep(), OnboardingState, OnboardingStep (+12 more)

### Community 8 - "Research Pipeline (Search → Extract"
Cohesion: 0.13
Nodes (28): Belief: FP8 mixed precision matches 16-bit fine-tuning quality, Belief: Grouped-query attention cuts KV-cache size, Belief: IO-aware exact attention (FlashAttention) is a safe default, Beliefs Review Board UI, Belief: Paged KV-cache allocation raises throughput, Belief: Sink-plus-window/heavy-hitter KV eviction cannot replace full KV cache, Mobile Dark Overview UI, Human Approval Gate for Team Beliefs (+20 more)

### Community 9 - "Profile Menu"
Cohesion: 0.09
Nodes (21): EASE_OUT, Identity(), INDICATOR_SPRING, INSTANT, NAV_KEYS, nextTarget(), Page, Phase (+13 more)

### Community 10 - "Metric Card"
Cohesion: 0.11
Nodes (20): breakdown(), buildPeriod(), DIGITS, formatDay(), formatShort(), MetricCard(), MetricEvent, MetricPoint (+12 more)

### Community 11 - "Marker Text"
Cohesion: 0.10
Nodes (16): Transcript(), DEFAULT_COLOR, Entry, Mark(), MarkerContext, MarkerText(), MarkType, outline() (+8 more)

### Community 12 - "Providers"
Cohesion: 0.15
Nodes (15): useProviders(), useTaskHistory(), useTasks(), useUsage(), Provider, ProviderId, Routing, TaskLog (+7 more)

### Community 13 - "New id"
Cohesion: 0.19
Nodes (22): add_paper(), add_task(), ago(), ask_question(), AskBody, attach_findings(), blank_step(), cost_of() (+14 more)

### Community 14 - "Action Search"
Cohesion: 0.14
Nodes (16): ActionSearch(), buildSections(), CommandItem, CommandTone, Entry, findEntry(), flatten(), fuzzyMatch() (+8 more)

### Community 15 - "Card Stack"
Cohesion: 0.11
Nodes (13): Body, CardStack(), Drag, FLIGHT, HOME, makeBody(), Phase, Pose (+5 more)

### Community 16 - "Pipeline"
Cohesion: 0.18
Nodes (16): RunDetail, RunSummary, StepStatus, formatDuration(), formatUsdPrecise(), executorLabel(), providerLabel(), RunTotals() (+8 more)

### Community 17 - "Compiler Options"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+10 more)

### Community 18 - "Theme Lamp"
Cohesion: 0.12
Nodes (9): ANCHOR, REST, REST_PATH, ThemeLamp(), Theme, ThemeContext, ThemeContextValue, ThemeMode (+1 more)

### Community 19 - "Avatar Picker"
Cohesion: 0.14
Nodes (15): readAvatarVariant(), saveAvatarVariant(), AvatarPicker(), CoinProps, DRAG_SPRING, DragState, FLY, pad3() (+7 more)

### Community 20 - "Format"
Cohesion: 0.15
Nodes (13): Activity, LINK_TEXT, compact(), compactFmt, formatDateTime(), formatNumber(), formatShortDate(), formatUsd() (+5 more)

### Community 21 - "Cited Briefing"
Cohesion: 0.16
Nodes (13): Claim, Stance, ABBREVIATIONS, chipLabel(), CitedBriefing(), EASE_OUT, Preview, sentenceStart() (+5 more)

### Community 22 - "Faces"
Cohesion: 0.19
Nodes (14): BACKGROUNDS, createFace(), describe(), HAIRS, hashString(), lerp(), lerpFace(), lerpRgb() (+6 more)

### Community 23 - "Log activity"
Cohesion: 0.32
Nodes (14): add_member(), add_paper_by_ref(), approve_belief(), clip(), create_dead_end(), create_meeting(), dead_end_action(), get_usage() (+6 more)

### Community 24 - "Uptime Card"
Cohesion: 0.18
Nodes (9): DayStatus, describeDay(), formatDay(), Incident, incidentsOn(), IncidentUpdate, STATUS_TEXT, UptimeCard() (+1 more)

### Community 25 - "Ask Question Modal"
Cohesion: 0.18
Nodes (11): useRouting(), Priority, ProviderStatus, RunStep, PRIORITY_META, PROVIDER_LABEL, PROVIDER_ORDER, AskQuestionModal() (+3 more)

### Community 26 - "App Shell"
Cohesion: 0.24
Nodes (9): Sparkline(), SparkPoint, AppShell(), GO_KEYS, RouteLoader(), onAvatarChange(), useElementWidth(), useGoShortcuts() (+1 more)

### Community 27 - "Error Boundary"
Cohesion: 0.17
Nodes (7): ErrorBoundary, Props, State, ThemeProvider(), UIProvider(), App(), queryClient

### Community 28 - "Topbar"
Cohesion: 0.21
Nodes (8): CommandPalette(), DemoSplash(), POINTS, Topbar(), Wordmark(), markDemoSplashSeen(), shouldShowDemoSplash(), useDialog()

### Community 29 - "Status Island"
Cohesion: 0.19
Nodes (9): describe(), IslandTask, IslandTaskStatus, MORPH, StatusIsland(), SWAP, TaskIcon(), useResearchTasks() (+1 more)

### Community 30 - "Agent Progress"
Cohesion: 0.22
Nodes (10): AgentProgress(), EASE_OUT, formatClock(), formatStepTime(), logOf(), Status, statusOf(), StepLog() (+2 more)

### Community 31 - "Spend By Task"
Cohesion: 0.21
Nodes (6): COLORS, SpendByTask(), arc(), polar(), SpendingCategory, SpendingRing()

### Community 32 - "Count Stepper"
Cohesion: 0.21
Nodes (10): cx(), animations, CountStepper(), EASE_OUT, RollingText(), SNAP_BACK, Menu(), MenuItem (+2 more)

### Community 33 - "Face"
Cohesion: 0.29
Nodes (11): Face, RGB, round2(), blobPath(), FaceArt(), FaceArtProps, hairFrontPath(), MORPH (+3 more)

### Community 34 - "Sidebar"
Cohesion: 0.27
Nodes (8): useOverview(), prefetchRoute(), ROUTE_QUERIES, warmAllRoutes(), NavItem, PRIMARY_NAV, SYSTEM_NAV, Sidebar()

### Community 35 - "Command Palette"
Cohesion: 0.25
Nodes (9): useSearch(), LinkType, NAV_KEY, NAV_TONE, PaletteBody(), TYPE_META, ALL_NAV, useDebounced() (+1 more)

### Community 36 - "Execute run"
Cohesion: 0.31
Nodes (9): Any, _decode(), _encode(), execute_run(), fail_run(), _get_engine(), init_state(), load_env_keys() (+1 more)

### Community 37 - "Search"
Cohesion: 0.31
Nodes (9): arxiv_query(), clean_latex(), keywords(), search(), stance_of(), step_claims(), step_search(), StepError (+1 more)

### Community 38 - "Provider public"
Cohesion: 0.25
Nodes (9): list_providers(), provider_available(), provider_public(), ProviderBody, route(), save_provider(), short_name(), test_provider() (+1 more)

### Community 39 - "Smooth Tabs"
Cohesion: 0.28
Nodes (8): clamp(), EASE_OUT, indicatorRect(), lerp(), SmoothTabItem, SmoothTabs(), SPRING, TabRect

### Community 40 - "Compiler Options - Tsconfig.node"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

### Community 41 - "Undo Button"
Cohesion: 0.25
Nodes (4): EASE_OUT, Phase, UndoButton(), UndoButtonProps

### Community 42 - "Avatar"
Cohesion: 0.50
Nodes (3): initials(), Avatar(), AvatarStack()

## Knowledge Gaps
- **229 isolated node(s):** `RedirectResponse`, `PlainTextResponse`, `name`, `private`, `version` (+224 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `Count Stepper` to `Question Detail`, `Widget Grid`, `Onboarding Checklist`, `Profile Menu`, `Metric Card`, `Marker Text`, `Providers`, `Action Search`, `Card Stack`, `Pipeline`, `Theme Lamp`, `Avatar Picker`, `Format`, `Cited Briefing`, `Uptime Card`, `Ask Question Modal`, `App Shell`, `Topbar`, `Status Island`, `Agent Progress`, `Spend By Task`, `Sidebar`, `Smooth Tabs`, `Undo Button`, `Avatar`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Why does `useUI()` connect `Question Detail` to `Command Palette`, `Onboarding Checklist`, `Profile Menu`, `Providers`, `Ask Question Modal`, `App Shell`, `Topbar`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **What connects `RedirectResponse`, `PlainTextResponse`, `resAIDserch demo API.  An in-memory workspace that powers the frontend without` to the rest of the system?**
  _230 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Question Detail` be split into smaller, more focused modules?**
  _Cohesion score 0.052445000521322074 - nodes in this community are weakly interconnected._
- **Should `Demo server` be split into smaller, more focused modules?**
  _Cohesion score 0.0726950354609929 - nodes in this community are weakly interconnected._
- **Should `Widget Grid` be split into smaller, more focused modules?**
  _Cohesion score 0.0627177700348432 - nodes in this community are weakly interconnected._
- **Should `Types` be split into smaller, more focused modules?**
  _Cohesion score 0.09009009009009009 - nodes in this community are weakly interconnected._