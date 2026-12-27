/**
 * Deep narrative copy for the /projects case-study page and the homepage
 * spotlight.
 *
 * The homepage only shows the spotlight version (Problem -> Approach ->
 * Proof); /projects expands each featured project to a fuller story. That
 * expansion is keyed by the project's exact `title`, which makes it a silent
 * failure mode: add a project to `projects.ts` and, without a matching entry
 * here, the page renders generic boilerplate instead of the real narrative.
 *
 * `projectDeepContent.test.ts` closes that hole by asserting every project
 * resolves to real copy rather than the fallback.
 *
 * Stays grounded in the real portfolio data: no fabrication.
 */

const PROBLEM_BY_TITLE: Record<string, string> = {
  Veil: "Encrypted chat usually asks for an account, a server that stores the transcript, or a protocol nobody can inspect. The question was whether two to six browsers could talk privately with no accounts, no message history on a server, and a threat model a reader could actually check.",
  Meridian:
    "Paper trading systems usually show a happy path: a signal, an order, and a fill. The real problem was proving that unsafe orders cannot slip through, and reporting the fee-honest result even when it is negative.",
  Nalar:
    "University entrance-test practice across Southeast Asia is uneven: paid prep, few localised questions, and little access to a quiet offline study loop. The question was whether one free, independent study aid could cover 11 countries without pretending every exam works the same way.",
  FinChatAdvisor:
    "Financial literacy apps tend to either lecture or ask for a bank connection. The question was whether one app could coach a budget, track spending, teach through games, and stay honest when no AI, news, or market key is configured.",
  Forge:
    "Local AI agents are easy to demo and hard to trust: a model can run a command, write a file, or load a plugin with little visibility into what happened. The question was whether a local workbench could make every action reviewable, journaled, and contained.",
  Compass:
    "Browser agents tend to act first and explain later. The problem was a Chrome side-panel agent that reads the page, shows a checklist, previews each action, highlights the target, and stops for approval before anything sensitive.",
  Terminus:
    "Most MCP terminal tools start a fresh process for every call, so state disappears between steps. The problem was a persistent interactive terminal session that an AI client can drive, and that does not leave orphaned processes behind.",
  ViralIQ:
    "Virality is the most over-claimed target in social analytics: models train on engagement that only exists after a video has been seen, then present the result as a forecast. The problem was to predict from pre-publication metadata alone and be explicit about the ceiling that imposes.",
  CodeMentor:
    "Student project teams juggle milestones, timesheets, and code review across tools that were not built for coursework. The question was whether one Expo app could cover project tracking, Orbital timesheets, and AI-assisted code review without shipping API keys in the client.",
  "Blob Brawl":
    "Real-time browser games usually hide the hard part: keeping every player on the same simulation without trusting the client. The question was whether a small multiplayer game could run authoritatively on one Node process and still feel responsive over WebSockets.",
};

const APPROACH_BY_TITLE: Record<string, string> = {
  Veil: "Built per-pair sessions in the browser with Web Crypto: ECDH P-256 identity and ephemeral keys, HKDF-SHA-256 derivation, AES-256-GCM packets, and four one-way ratchets. Messages travel over a direct WebRTC data channel when possible and an encrypted WebSocket relay when not; safety numbers are compared out of band, a changed key pauses sending, and the Security page publishes the same threat table the README documents.",
  Meridian:
    "Built a C++20 replay core that feeds real Binance BTCUSDT events through a single-producer ring buffer into an order manager with client-order-id idempotency, hard risk limits, a file-based kill switch, and a hash-chained audit log. A reconciler compares local and exchange state; the live gate stays closed until testnet, key-permission, reconciliation and capital-cap checks are explicitly passed. The React panel exposes orders, fills, PnL, latency and audit events.",
  Nalar:
    "Wrote 180 original quantitative and reading questions with worked solutions, then built a per-country study loop: diagnostic, drills targeting the weakest skill, an unseen matched retest, and a local-language parent summary. The app is an offline-capable React PWA wrapped with Capacitor for Android and iOS, stores progress on-device with no accounts or backend, and ships automated tests that recompute every answer key.",
  FinChatAdvisor:
    "Built three clients against one versioned JSON Schema contract: a React 18 PWA, an Expo app, and an Express API with Joi validation, scrypt-hashed passwords, opaque bearer sessions, and SQLite persistence with versioned migrations and online backups. Services are pure functions with injected clocks and HTTP, so they test without a network; CI runs contract, format, lint, tests, builds, Playwright E2E, and an axe-core audit over every route.",
  Forge:
    "Built one TypeScript task engine shared by a React dashboard and a CLI, with a single approval queue and SQLite journal. Plugins are installed disabled, pinned by SHA-256 and isolated in workers; a Linux Landlock and seccomp broker runs commands in a temporary workspace mirror; every step is checkpointed. A Fault Lab plugin exercises nine failure modes, and a live OpenRouter run verified denial, quarantine and restart recovery.",
  Compass:
    "Built a Manifest V3 extension with a React panel, a service worker that owns the single active task and one-use approvals, and an isolated content script that re-checks node identity, state, visibility and hit target before dispatch. Page text is treated as untrusted data; each action is verified against a fresh observation; model fallback happens before tool dispatch, never by replaying a browser action.",
  Terminus:
    "Built a Go MCP server over stdio with a per-session controlling PTY, FIFO-ordered input and cursor-based output reads. A session monitor tracks process groups and detached descendants, escalates TERM to KILL after a grace period, and reports when cleanup cannot be confirmed. The release ships cross-compiled binaries with SHA-256 checksums and a stdlib-only smoke test.",
  ViralIQ:
    "Built a DuckDB and Polars pipeline over 148 monthly Parquet files (460.48 GB) from a 5.6B-video TikTok dataset, trained logistic regression, LightGBM, and CatBoost on 300,000 September rows, and scored 199,998 October rows the models never saw. Labels whose engagement stats predate publication are emitted as NULL rather than estimated, and the API returns a selection note explaining that logistic regression wins on PR-AUC while CatBoost wins at the decision cutoff.",
  CodeMentor:
    "Built an Expo Router app for iOS, Android, and web with Zustand stores, Supabase auth and row-level-secured sync, and GitHub OAuth with PKCE. OpenAI and OAuth exchanges run through a server-side proxy with per-user and per-IP rate limits, and tokens live in SecureStore. CI enforces typecheck, zero-warning lint, Vitest and Jest suites, a tracked-file secret scan, a full-history Gitleaks scan, and a production web export.",
  "Blob Brawl":
    "Built a 30 Hz fixed-step server simulation shared with the client through typed protocol and physics modules. The server validates input sequences and never accepts a client position, score or hit; the client predicts only its local blob, replays unacknowledged inputs, and interpolates remote bodies slightly behind the newest snapshot. Rooms, reconnect grace periods, host migration and rate limits are covered by Node tests and real WebSocket peers.",
};

/** Shown only if a project title has no entry above. Guarded by the test. */
export const PROBLEM_FALLBACK =
  "A real-world problem worth solving. The detail belongs to the project page; this is the home-page summary.";

export const APPROACH_FALLBACK =
  "The approach is documented in the project repository and in the detail panel above.";

/**
 * Every title that has bespoke copy. The test asserts this set matches the
 * project titles exactly, so a rename or a new project cannot quietly leave
 * orphaned copy behind or fall through to boilerplate.
 */
export const deepContentTitles = [
  ...new Set([
    ...Object.keys(PROBLEM_BY_TITLE),
    ...Object.keys(APPROACH_BY_TITLE),
  ]),
];

export const problemFor = (title: string): string =>
  PROBLEM_BY_TITLE[title] ?? PROBLEM_FALLBACK;

export const approachFor = (title: string): string =>
  APPROACH_BY_TITLE[title] ?? APPROACH_FALLBACK;
