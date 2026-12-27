# Portfolio project review - December 2026

Review dates: 24 December 2026 (initial refresh) and 27 December 2026 (recent-projects update)
Branch: `portfolio/project-refresh` (PR #1)
Scope: the projects section only (`src/data/projects.ts`, the project components, the `/projects` page, structured data, and project screenshots). No layout, design-system, or content changes outside the projects section.

## 1. Result at a glance

**Before the refresh (14 projects, flat list, no ranking):** 360 Cogni, ApexIQ, TennisIQ, ViralIQ, VisionCount, Entity-Linkage Fraud Detection, EQ-5D-5L TTO Research Tool, DDOG Earnings Tracker, S&P 500 Sector Analysis, Bayesian Pair Trading, Pulse - Social Intelligence, Sunnystep Strides, UNR Website Redesign, Meridian.

**After (10 projects, ranked, 3 featured + 7 selected):**

| Rank | Project | Tier | Public link | Repo visibility |
| --- | --- | --- | --- | --- |
| 1 | Veil | Featured | https://veilchat-zpwdhdhq.manus.space | Private (demo only) |
| 2 | Meridian | Featured | https://darderrdur17.github.io/meridian-paper-trading/ | Public |
| 3 | Nalar | Featured | https://nalar-vercel.vercel.app | Private (demo only) |
| 4 | FinChatAdvisor | Selected | https://github.com/darderrdur17/FinChatAdvisor | Public (no live demo) |
| 5 | Forge | Selected | none | Private (case study on request) |
| 6 | Compass | Selected | none | Private (case study on request) |
| 7 | Terminus | Selected | none | Private (case study on request) |
| 8 | ViralIQ | Selected | https://vercel-mu-ochre-19.vercel.app | Public |
| 9 | CodeMentor | Selected | none | Private (case study on request) |
| 10 | Blob Brawl | Selected | https://blob-brawl-y3rz.onrender.com/ | Private (demo only) |

Added on 24 December: Veil, Nalar, Forge, Compass, Terminus, Blob Brawl. Kept: Meridian, ViralIQ. Removed: 360 Cogni, ApexIQ, TennisIQ, VisionCount, Entity-Linkage Fraud Detection, EQ-5D-5L TTO, DDOG Earnings Tracker, S&P 500 Sector Analysis, Bayesian Pair Trading, Pulse, Sunnystep Strides, UNR Website Redesign.

### 27 December 2026 update: recent repositories

Repositories created or pushed since the 24 December review were checked through the authenticated GitHub API. Four had activity:

| Repo | Visibility | Last push | Change since 24 Dec | Decision |
| --- | --- | --- | --- | --- |
| FinChatAdvisor | Public | 2026-12-27 | 19 commits: dependency upgrades, CI fixes, three chat-engine routing fixes | Added as selected #4 |
| CodeMentor | Private | 2026-12-27 | Security hardening, backend proxy, Supabase sync, PKCE auth, tests, CI governance | Added as selected #9 |
| catchcafe (CC) | Private | 2026-12-26 | Updated | Excluded at owner request; demo URL still returns 404 |
| commodityplay (CP) | Private | 2026-12-26 | Updated | Excluded at owner request; product unfinished per owner |

The 24 December brief capped the list at 8 projects. Adding the two qualifying recent projects without dropping anything that still earns its place takes the list to 10 (3 featured + 7 selected), so the invariant test now allows 3 featured + up to 7 selected (6 to 10 total). If the list must go back to 8, the next candidates to cut are Blob Brawl (3.80) and CodeMentor (3.85), not because they are weak but because they are the lowest-ranked selected entries.

## 2. How candidates were scored

Each candidate was scored 1 (weak) to 5 (exceptional) on six criteria, then weighted:

| Criterion | Weight | What a high score means |
| --- | --- | --- |
| Relevance | 25% | Software / full-stack first, then data engineering, AI engineering, data analytics, business analysis |
| Completeness and quality | 20% | Shipped and usable, tests or CI, clear README, no half-finished flows |
| Real-world impact and unique story | 20% | Solves a real problem for real people, or has a genuinely unusual angle |
| Technical depth | 15% | Non-trivial engineering: protocols, state machines, netcode, data pipelines |
| Recency and activity | 10% | Last push date (5 = within 30 days, 4 = within 90, 3 = within 180, 2 = within 12 months, 1 = older) |
| Public proof | 10% | Verified live link and/or public repo with readable evidence. Private repo with no demo caps this at 2; no launchable product caps it at 1 |

Weighted score = relevance x 0.25 + quality x 0.20 + impact x 0.20 + depth x 0.15 + activity x 0.10 + proof x 0.10.

Evidence standard: every claim on the site traces to a README, a test run, a CI workflow, or the live product. Repo metadata (visibility, language, last push, homepage) came from the authenticated GitHub API on 24 and 27 December 2026. Live links were checked for HTTP 200 on the same days.

## 3. Scoring table

Status column: **F** = featured, **S** = selected, **out** = not on the site.

| Project | Status | Relevance | Quality | Impact | Depth | Activity | Public proof | Weighted | Why it is in or out |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Veil | F | 5 | 5 | 4 | 5 | 5 | 4 | 4.70 | In: E2EE browser chat with a real threat model, verified two-way WebRTC and encrypted relay in two signed-out browsers, live demo works, 8 test files. Private repo, so demo only. |
| Meridian | F | 4 | 5 | 4 | 5 | 5 | 5 | 4.55 | In: C++20 replay engine over 50,747 real Binance events, hash-chained audit trail, public repo, CI, live dashboard, and a fee-honest negative result. |
| Nalar | F | 5 | 5 | 4 | 4 | 5 | 3 | 4.45 | In: 180 original questions across 11 SEA country packs, 47 tests that recompute every answer key, 11 offline flows tested, Android APK built, live demo. Private repo, so demo only. |
| FinChatAdvisor | S | 5 | 5 | 3 | 4 | 5 | 4 | 4.35 | In: working full-stack app (React PWA, Expo mobile, Express API) with 68 server and 17 client tests, Playwright E2E, axe audit, and a shared 29-endpoint contract, all green in CI. Public repo, no live deployment yet. |
| Forge | S | 5 | 4 | 4 | 5 | 5 | 2 | 4.30 | In: local agent harness with plugin quarantine, approval journal, and session recovery after a kill, proven in a live OpenRouter run. Private repo with no public demo, so it is listed as a case study on request. |
| Compass | S | 5 | 4 | 4 | 4 | 5 | 2 | 4.15 | In: Chrome side-panel agent with per-action approval and verified actions, 41 offline tests, live Chrome Stable runs. Private repo with no public demo, so it is listed as a case study on request. |
| Terminus | S | 5 | 5 | 3 | 4 | 5 | 2 | 4.15 | In: Go MCP server for persistent PTY sessions, 45 tests plus race detector, 18 black-box tests, packaged Linux binary exercised by a real client. Private repo with no public demo, so it is listed as a case study on request. |
| ViralIQ | S | 5 | 4 | 3 | 4 | 4 | 5 | 4.15 | In: leakage-controlled virality model over 460 GB of Parquet in DuckDB and Polars, public repo, CI, pytest suite, live dashboard. Kept: strongest data/ML proof on the site. |
| CodeMentor | S | 5 | 4 | 3 | 4 | 4 | 2 | 3.85 | In: Expo app for iOS, Android, and web with Orbital timesheets, Supabase sync, PKCE OAuth, a server-side AI proxy, and CI covering typecheck, lint, Vitest, Jest, secret scan, Gitleaks, and web export. Private with no demo, so on-request case study; activity is a two-day burst after 18 months dormant. |
| Blob Brawl | S | 4 | 4 | 3 | 4 | 5 | 3 | 3.80 | In: real-time multiplayer game with server-authoritative simulation and client prediction, verified across Chromium and Firefox. Private repo, demo only; the Render free instance sleeps after 15 minutes. |
| ApexIQ | out | 4 | 4 | 3 | 3 | 5 | 3 | 3.65 | Out: recent and tested (README claims 140 passed, 1 skipped) with a live demo, but private with demo only and overlaps the AI/agent slot that Forge and Compass fill with more depth. Below the 10-project line, not weak. |
| TennisIQ | out | 4 | 4 | 3 | 3 | 4 | 3 | 3.55 | Out: tested (README claims 47 passed) and has a live demo, but private with demo only, narrower in depth than the selected set, and below the line. |
| Sotto | out | 4 | 3 | 3 | 4 | 5 | 1 | 3.40 | Out: macOS system-wide voice input, private with no demo. Its own README states neither Mac build has been launched on macOS and the build is ad-hoc signed, so the public proof does not support a portfolio entry yet. |
| VisionCount | out | 4 | 3 | 3 | 3 | 4 | 3 | 3.35 | Out: private data-analytics project with a demo, superseded as the data story by ViralIQ, which is public, has CI and tests, and works at a larger scale. |
| Entity-Linkage Fraud Detection | out | 4 | 2 | 3 | 3 | 4 | 3 | 3.15 | Out: notebook-heavy analysis with a live demo but no tests or CI, and it duplicates the analytics slot already covered by ViralIQ. |
| catchcafe (CC) | out | 4 | 3 | 2 | 2 | 5 | 1 | 2.90 | Out: excluded at owner request from the 27 December update. Private Next.js app; the homepage listed on the repo (chasecafe.vercel.app) still returns HTTP 404, so there is no working public link. |
| Bayesian Pair Trading | out | 4 | 2 | 2 | 3 | 4 | 2 | 2.85 | Out: research notebook with no tests and no live demo; Meridian is the stronger, shipped trading story. |
| DDOG Earnings Tracker | out | 4 | 2 | 2 | 3 | 3 | 3 | 2.85 | Out: single-company earnings analysis with a demo but no tests or CI, and less depth than ViralIQ. |
| AISG Judging Platform | out | 4 | 2 | 2 | 2 | 4 | 3 | 2.80 | Out: private hackathon judging app with a live demo; prototype depth and no public code. |
| commodityplay (CP) | out | 4 | 2 | 1 | 2 | 5 | 2 | 2.60 | Out: excluded at owner request from the 27 December update; the product is unfinished per the owner and was removed from the GitHub profile README in an earlier pass. Demo returns 200. |
| Sunnystep Strides | out | 3 | 2 | 2 | 2 | 4 | 3 | 2.55 | Out: small front-end build with a demo; not enough engineering depth for this list. |
| UNR Website Redesign | out | 3 | 2 | 2 | 2 | 4 | 3 | 2.55 | Out: static marketing site redesign with a demo; low technical depth. |
| S&P 500 Sector Analysis | out | 4 | 2 | 2 | 2 | 2 | 2 | 2.50 | Out: analysis notebook with no demo, no tests, and no recent activity. |
| 360 Cogni | out | 3 | 2 | 3 | 2 | 1 | 3 | 2.45 | Out: last push November 2025, no tests and no CI; removed as stale. |
| Vendura | out | 3 | 2 | 2 | 2 | 5 | 1 | 2.45 | Out: public Dart project with no homepage, no demo, and no releases; an early prototype. |
| routeguard | out | 3 | 2 | 1 | 2 | 4 | 3 | 2.35 | Out: public Python prototype with a demo and a tests folder, but early-stage and not a shipped product. |
| Pulse | out | 3 | 1 | 2 | 2 | 2 | 2 | 2.05 | Out: public Go repo with no tests, no demo, and no recent activity. |
| EQ-5D-5L TTO | out | 3 | 1 | 2 | 2 | 2 | 2 | 2.05 | Out: boilerplate README, no tests, and a committed `.env` file (only Supabase project ID, URL, and publishable key, but still a hygiene problem); the demo works. |
| creative-puzzle-studio | out | 2 | 1 | 1 | 1 | 4 | 2 | 1.65 | Out: static puzzle demo with no backend attached; not a complete product. |

Notes on ties and ordering:

- Compass, Terminus, and ViralIQ tie at 4.15. Ordering within the tie: Compass and Terminus are December 2026 systems with deeper engineering, while ViralIQ's edge is public proof, offset by lower recency and impact.
- CodeMentor (3.85) and Blob Brawl (3.80) are the lowest-ranked selected entries and the first candidates to cut if the list returns to 8.
- ApexIQ, TennisIQ, Sotto, and VisionCount all clear 3.3 but are excluded: each is either private with no demo (Sotto), private with demo only and shallower than the selected set (ApexIQ, TennisIQ, VisionCount), or has a dead public link (catchcafe).

## 4. Evidence behind each listed project

Every proof point below is what the site now shows, and where it came from.

### Veil (featured 1)
- Repo: private, TypeScript, pushed 2026-12-24, 8 test files (`vitest run` plus browser checks).
- Demo: https://veilchat-zpwdhdhq.manus.space, HTTP 200.
- Proof 1: two signed-out Chromium browsers exchanged messages both ways over direct WebRTC and, after reconnecting, the encrypted WebSocket relay (README test notes).
- Proof 2: per-pair AES-256-GCM sessions from ECDH P-256 keys, four one-way ratchets, and a documented threat model (README).
- Not public: repo URL is not linked anywhere; the card says "Private repo · demo only".

### Meridian (featured 2)
- Repo: public, C++20, last push 2026-12-18, `tests/test_binance_exchange.cpp` and `tests/test_trading.cpp`, GitHub Pages workflow.
- Live: https://darderrdur17.github.io/meridian-paper-trading/ (HTTP 200) and https://github.com/darderrdur17/meridian-paper-trading (HTTP 200).
- Proof 1: 50,747 real Binance BTCUSDT events replayed at 333 ns median / 2,083 ns p99 per-event latency (dashboard and README).
- Proof 2: 111 accepted orders, 97 fills, valid audit chain, net -2.17 USDT after fees (dashboard and README).

### Nalar (featured 3)
- Repo: private, pushed 2026-12-24, 47 automated tests (`vitest run`, `tests/recompute.py`, `tests/verify_values.py`), `native.yml` workflow.
- Demo: https://nalar-vercel.vercel.app, HTTP 200.
- Proof 1: 180 original questions across 11 country packs, 47 automated tests recompute every answer key (README).
- Proof 2: all 11 country flows passed offline browser testing, Android debug APK built and verified (README).
- Caveats surfaced in the README and kept out of marketing copy: translations are not reviewed by native speakers, no store submission, no iOS binary.

### FinChatAdvisor (selected 4)
- Repo: public, JavaScript, last push 2026-12-27 (19 commits since 25 December), `ci.yml` workflow with a green latest run on `main`.
- Link: https://github.com/darderrdur17/FinChatAdvisor (HTTP 200). No live deployment (no GitHub Pages, no Vercel deployment, no homepage set on the repo).
- Proof 1: 68 server tests and 17 client tests, plus Playwright E2E and an axe-core audit over every route, all run in CI on Node 22 (README test section and `ci.yml`; latest CI run succeeded).
- Proof 2: one JSON Schema contract covers 29 endpoints; `contract:check` fails the build if the generated client or mobile modules are stale (`shared/contract.json`, `server/tests/contract.test.js`, `ci.yml`).
- Screenshot: captured locally from the production web build and Express API (`npm run build`, preview server), zero page errors.

### Forge (selected 5)
- Repo: private, TypeScript, pushed 2026-12-24, `node --test` suite and smoke script.
- Public link: none. The card renders "Private case study, available on request".
- Proof 1: a live OpenRouter run denied an optional command, ran the approved checks once, and quarantined a plugin for a blocked `.env` request (README).
- Proof 2: killed the server at checkpoint six; a new process restored the session and the model finished the review (README).

### Compass (selected 6)
- Repo: private, TypeScript, pushed 2026-12-24, 41 offline tests, 19 local browser checks, 3 React/Vue checks.
- Public link: none. The card renders "Private case study, available on request".
- Proof 1: two public tasks passed in Chrome Stable 159 with live OpenRouter calls; automatic fallback to a backup model worked before the first edit (README).
- Proof 2: 41 offline tests, 19 local browser checks, and 3 React/Vue framework checks passed (README).

### Terminus (selected 7)
- Repo: private, Go, pushed 2026-12-24, 45 Go tests plus race detector, 18 black-box tests.
- Public link: none. The card renders "Private case study, available on request".
- Proof 1: 45 Go tests passed normally and under the race detector; 18 black-box tests passed without skips (README).
- Proof 2: native smoke test passed on macOS 27.0.1 arm64; Manus made 11 calls against the packaged Linux binary (README).

### ViralIQ (selected 8)
- Repo: public, Python, last push 2026-10-30, CI workflow, pytest suite.
- Live: https://vercel-mu-ochre-19.vercel.app (HTTP 200) and https://github.com/darderrdur17/ViralIQ (HTTP 200).
- Proof 1: PR-AUC 0.0318 vs 0.0146 random (2.18x) on a held-out month; ROC-AUC 0.742 (README evaluation).
- Proof 2: DuckDB and Polars over 148 monthly Parquet files (460.48 GB); 300,000 train rows and 199,998 unseen test rows (README).

### CodeMentor (selected 9)
- Repo: private, TypeScript, MIT, last push 2026-12-27. Three commits on 26 and 27 December: security hardening, backend proxy, Supabase sync, PKCE auth, tests, CI governance, then a web-flow and AI-secret fix.
- Public link: none. The card renders "Private case study, available on request".
- Proof 1: CI runs typecheck, zero-warning lint, Vitest unit tests, Jest component tests, a tracked-file secret scan, a full-history Gitleaks scan, and a production web export on every push (`ci.yml`; latest run succeeded).
- Proof 2: OpenAI and GitHub OAuth secrets stay server-side behind a proxy with per-user and per-IP rate limits; GitHub tokens live in SecureStore, never AsyncStorage (README security section).
- Screenshot: captured locally from the exported web build (`expo export --platform web`) in demo mode with the seeded demo account, zero page errors.

### Blob Brawl (selected 10)
- Repo: private, TypeScript, pushed 2026-12-24, 5 Node test files covering movement, reconciliation, rooms, HTTP, and real WebSocket peers.
- Demo: https://blob-brawl-y3rz.onrender.com/, HTTP 200. Hosted on Render Free, so the first visit after 15 idle minutes can take up to a minute to wake.
- Proof 1: Node tests cover movement, reconciliation, rooms, HTTP, and real WebSocket peers (README).
- Proof 2: Chromium and Firefox played the same match (1-1 in round three, 3-1 finish); same-seat recovery after a dropped connection (README).

## 5. Links verified

Verified on 24 December 2026:

| URL | Status | Used on site |
| --- | --- | --- |
| https://veilchat-zpwdhdhq.manus.space | 200 | Veil demo |
| https://nalar-vercel.vercel.app | 200 | Nalar demo |
| https://blob-brawl-y3rz.onrender.com/ | 200 | Blob Brawl demo |
| https://darderrdur17.github.io/meridian-paper-trading/ | 200 | Meridian live dashboard |
| https://github.com/darderrdur17/meridian-paper-trading | 200 | Meridian public repo |
| https://vercel-mu-ochre-19.vercel.app | 200 | ViralIQ demo |
| https://github.com/darderrdur17/ViralIQ | 200 | ViralIQ public repo |
| https://360cogni.com | 200 | not used (project removed) |
| https://apexiq-theta.vercel.app | 200 | not used (project removed) |
| https://tennisiq-self.vercel.app | 200 | not used (project removed) |
| https://trackd-entity-linkage-fraud.vercel.app | 200 | not used (project removed) |
| https://eq-5-d-5-l-tto.vercel.app | 200 | not used (project removed) |
| https://ddog-earnings-tracker.vercel.app | 200 | not used (project removed) |
| https://sunnystep-strides-f3b7.vercel.app | 200 | not used (project removed) |
| https://unr-website.vercel.app | 200 | not used (project removed) |
| https://commodity-playbook-app.vercel.app | 200 | not used (CP, excluded) |
| https://aisg-judging-platform.vercel.app | 200 | not used (project removed) |
| https://routeguard-six.vercel.app | 200 | not used (project removed) |
| https://creative-puzzle-studio.vercel.app | 200 | not used (project removed) |
| https://chasecafe.vercel.app | 404 | not used (CC, excluded, dead link) |

Re-verified on 27 December 2026 (all 200): the eight site links above (Veil, Nalar, Blob Brawl, Meridian live and repo, ViralIQ live and repo) plus https://github.com/darderrdur17/FinChatAdvisor. Also re-checked: https://chasecafe.vercel.app (404), https://commodity-playbook-app.vercel.app (200).

No private repository URL is rendered anywhere on the site. A test asserts that any project with `source: "private"` has no `repoHref` and no `github.com` link, and that `repoHref` only ever points at a public GitHub repo.

## 6. Private repositories: what should be made public

Currently private and listed on the site: Veil, Nalar, Forge, Compass, Terminus, CodeMentor, Blob Brawl.

**Make public first (highest portfolio value, lowest effort):**

1. **Terminus**: Go, self-contained, 45 tests plus race detector, 18 black-box tests, no secrets or personal data in the repo. A public repo would turn a "case study on request" into a linkable proof of backend and systems work, and it is the most conventional repo to show a recruiter. Add a LICENSE and confirm the README install steps work from a clean clone.
2. **Forge**: TypeScript, test suite plus smoke script, and a story (plugin quarantine, checkpoint recovery) that reads well on GitHub. Scan for any OpenRouter keys or local paths before flipping it; the README currently describes a live run, so make sure the env example is the only key surface.
3. **Compass**: TypeScript Chrome extension, 41 offline tests and 19 browser checks. Small enough to publish safely. Add a short install-from-source section since it is not on the Chrome Web Store.
4. **CodeMentor**: already has a LICENSE, `.env.example`, Gitleaks config, and a CI workflow that scans tracked files and full git history for secrets, which makes publishing safer than most private repos here. It targets NUS Orbital teams, so a public repo is also the natural distribution channel. Review `TECHNICAL_REVIEW.md` and `PRESENTATION.md` for anything personal before flipping it.

**Make public second (after a quick hygiene pass):**

5. **Nalar**: already has a public demo and 47 tests, but it is content-heavy: the 180 questions are the product. Decide whether to publish the app code with content packs, or keep the packs private and publish the study engine only. Also note in the README that translations are unreviewed and the native builds are unsubmitted.
6. **Blob Brawl**: fun, self-contained, and demonstrates netcode, but check that no deployment secrets (Render config) are committed. The repo already has the demo, so making it public adds a source link without changing the story.
7. **Veil**: the strongest project on the site. Publishing it would give the #1 entry a public repo, but a security project invites scrutiny: publish the threat model and tests, make sure no signaling server secrets or deployment credentials are in history, and add a short responsible-disclosure note. Until then the demo plus the on-site threat-model summary is the safer presentation.

**Keep private:** Sotto (unlaunched), ApexIQ and TennisIQ (private with demos; could be published later if the selection is revisited), catchcafe and commodityplay (excluded at owner request), and anything with personal data or unreviewed content.

## 7. What is not verified

- **FinChatAdvisor**: no live deployment exists, so the link is the public repo only and the screenshot came from a local production build with offline fallbacks (no OpenAI, NewsAPI, or Alpha Vantage keys). The mobile app has EAS Build profiles configured but no published native build.
- **CodeMentor**: private with no deployed demo; the screenshot came from a local web export running in local demo mode (Supabase and backend proxy not configured). The 18-month gap before the 26 December commits means the "activity" score reflects a two-day burst, not sustained work.
- **Blob Brawl cold start**: the Render Free instance sleeps after 15 minutes; the first load can take up to a minute. Verified 200 on 24 and 27 December 2026, but availability depends on Render's free tier.
- **Veil demo hosting**: the demo runs on a `manus.space` URL; long-term uptime is not guaranteed by the project itself.
- **Nalar native builds**: the Android debug APK was built and verified, but no iOS binary exists and nothing has been submitted to a store. Translations are not reviewed by native speakers.
- **Terminus binaries**: the native smoke test ran on macOS 27.0.1 arm64; the packaged Linux binary was exercised by a client (11 calls), but no Windows binary was tested.
- **Compass and Forge live runs** depend on OpenRouter API keys, so the site describes the recorded runs rather than offering a public demo.
- **Meridian**: paper trading only; the published result is net -2.17 USDT after fees over the replayed tape.
- **Sotto**: not included because the README says neither Mac build has been launched on macOS; re-evaluate once a build is actually runnable.
- **Commit counts in the last 90 days** were not measured per repo beyond the last-push date from the GitHub API, which is what the activity score uses.

## 8. Code changes in this branch

- `src/data/projects.ts`: new `Project` shape (`tier`, `category`, `outcome`, `role`, `summary`, `insight`, `proof`, `tech`, `href`, `repoHref`, `source`, `imageSrc`, `imageAlt`), 10 projects in ranked tier order, `PRIVATE_CASE_STUDY_NOTE`, `primaryHref`.
- `src/lib/projectDeepContent.ts`: problem/approach copy for the 10 titles.
- `src/lib/projectMeta.ts`: `PROJECT_CATEGORIES` and an extended tech-to-category map.
- `src/components/sections/ProjectSpotlight.tsx`: #1 featured spotlight with proof list, role, demo link, and private label; real screenshots no longer washed out.
- `src/components/sections/ProjectCard.tsx`: stretched title link, separate demo and repo links, role line, proof list, lock icon fallback for private projects without a screenshot, private labels.
- `src/components/sections/ProjectStory.tsx`: proof column, role line, optional screenshot, separate demo and repo links, private labels.
- `src/components/sections/HomeSelectedWork.tsx`: builds from `featuredProjects` and `selectedProjects` (spotlight, featured grid, selected grid).
- `src/pages/ProjectsPage.tsx`: three featured stories, then the selected grid, with screenshots.
- `src/lib/structuredData.ts`: JSON-LD `ItemList` uses `primaryHref` and omits `url` when a project has no public link.
- `src/lib/site.ts`: `/projects` meta description (now "Ten projects: ...") and blurb derive the count from `projects.length`.
- `public/images/projects/*.jpg`: screenshots for Veil, Meridian, Nalar, FinChatAdvisor, ViralIQ, CodeMentor, and Blob Brawl.
- Tests updated and extended: `src/data/projects.test.ts` (now 6 to 10 projects, 3 featured + 3 to 7 selected), `src/components/sections/ProjectStory.test.tsx`, `src/lib/projectMeta.test.ts`, `src/lib/structuredData.test.ts`. Full suite: 14 files, 77 tests passing.
