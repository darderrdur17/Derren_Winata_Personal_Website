export type ProjectTier = "featured" | "selected";

export interface Project {
  title: string;
  /** `featured` projects are the three ranked case studies shown first. */
  tier: ProjectTier;
  /** Short category label shown on cards and case-study eyebrows. */
  category: string;
  /** One-line outcome: what shipped and why it matters. */
  outcome: string;
  /** What Derren did on the project. */
  role: string;
  /** Short context line for the case-study header. */
  summary: string;
  /** Longer reflection shown in the Insight callout. */
  insight: string;
  /**
   * One or two verified proof points. Every figure here must trace back to a
   * README, a test run, or the live product — nothing is estimated.
   */
  proof: string[];
  /** Stack, lead technology first. */
  tech: string[];
  /**
   * Verified live or demo link. Absent only for private case studies that have
   * neither a public demo nor a public repo; those render the on-request note.
   */
  href?: string;
  /**
   * Public repository link. Only set when the repo is actually public — a
   * private repo URL 404s for every visitor who is not the owner.
   */
  repoHref?: string;
  /** Set when the source repo is private. */
  source?: "private";
  /** Optional screenshot under /public/images/projects. */
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Shown when a private project has neither a public demo nor a public repo.
 * The repo should be made public before it is linked.
 */
export const PRIVATE_CASE_STUDY_NOTE = "Private case study, available on request";

/**
 * Curated project set — the single source of truth for the homepage
 * "Selected work" section, the /projects page, and the JSON-LD ItemList.
 *
 * Ordered by tier and rank: the three featured projects first, in ranked
 * order, then the selected projects. Invariants (guarded by
 * `projects.test.ts`):
 *   - Exactly three `featured` entries, all before any `selected` entry.
 *   - Six to ten entries total, with three to seven selected.
 *   - Titles are unique — deep-content look-ups resolve by exact title.
 *   - A private-source entry never carries a github.com link or a `repoHref`.
 *   - Every entry has a public link unless it is a private case study.
 */
export const projects: Project[] = [
  // ---------------------------------------------------------------------------
  // Featured — ranked
  // ---------------------------------------------------------------------------
  {
    title: "Veil",
    tier: "featured",
    category: "Security",
    outcome:
      "End-to-end encrypted browser chat for two to six people: no accounts, and a server that cannot read the messages.",
    role: "Engineering: encryption protocol, browser client, signaling server, and threat model",
    summary:
      "A browser chat that encrypts every message per pair before choosing a transport: direct WebRTC when it works, an encrypted WebSocket relay when it does not.",
    insight:
      "The hard part was making the trust model legible, not the primitives. Safety numbers are compared out of band, a changed key pauses sending, and the Security page states plainly what a relay can still see: who is connected, when, and roughly how much they send.",
    proof: [
      "Two signed-out Chromium browsers exchanged messages both ways over direct WebRTC and, after reconnecting, the encrypted WebSocket relay",
      "Per-pair AES-256-GCM sessions from ECDH P-256 keys, four one-way ratchets, and a documented threat model",
    ],
    tech: ["TypeScript", "WebRTC", "Web Crypto", "Node.js", "Vite"],
    href: "https://veilchat-zpwdhdhq.manus.space",
    source: "private",
    imageSrc: "/images/projects/veil.jpg",
    imageAlt:
      "Veil landing page: private chat headline with a create-room panel over a night mountain lake",
  },
  {
    title: "Meridian",
    tier: "featured",
    category: "Systems",
    outcome:
      "A paper-first C++20 BTC/USDT trading engine that proves unsafe orders cannot slip through, and publishes its own negative result.",
    role: "Engineering: C++20 replay core, risk controls, audit trail, and React dashboard",
    summary:
      "A single-venue crypto trading system replayed against a real Binance BTCUSDT tape, with hard risk limits, an idempotent order state machine, a hash-chained audit log, and a live gate that stays closed until every readiness check passes.",
    insight:
      "The fee-honest result is net -2.17 USDT, not the +1.11 the gross number suggested. That honesty is the point: the dashboard shows the losing number, and the risk tests found and fixed a real kill-switch bypass.",
    proof: [
      "Replayed 50,747 real Binance BTCUSDT events at 333 ns median / 2,083 ns p99 per-event latency",
      "111 accepted orders and 97 fills under hard risk limits with a valid audit chain: net -2.17 USDT after fees",
    ],
    tech: ["C++20", "CMake", "SQLite", "React", "TypeScript"],
    href: "https://darderrdur17.github.io/meridian-paper-trading/",
    repoHref: "https://github.com/darderrdur17/meridian-paper-trading",
    imageSrc: "/images/projects/meridian.jpg",
    imageAlt:
      "Meridian control panel showing replay events, orders, fills, latency and PnL tiles",
  },
  {
    title: "Nalar",
    tier: "featured",
    category: "Education",
    outcome:
      "Free, offline-capable university entrance-test practice for 11 Southeast Asian countries, with 180 original questions localised per country.",
    role: "Engineering and content: study logic, country packs, web app, and Capacitor shells",
    summary:
      "An independent study aid with a complete loop per country: diagnostic, drills targeting the weakest skill, an unseen matched retest, and a parent summary in the local language.",
    insight:
      "The product constraint was trust: no accounts, no backend, no analytics, and every pack carries a warning that translations have not been reviewed by native speakers. Where a country has no single verified entrance exam, the pack uses the narrower evidence-backed route label rather than inventing one.",
    proof: [
      "180 original questions across 11 country packs; 47 automated tests recompute every answer key",
      "All 11 country flows passed offline browser testing; Android debug APK built and verified",
    ],
    tech: ["React", "TypeScript", "Vite", "Capacitor", "PWA"],
    href: "https://nalar-vercel.vercel.app",
    source: "private",
    imageSrc: "/images/projects/nalar.jpg",
    imageAlt:
      "Nalar Indonesia study plan for UTBK-SNBT 2027 with a diagnostic, focus drills and a retest",
  },

  // ---------------------------------------------------------------------------
  // Selected — ranked
  // ---------------------------------------------------------------------------
  {
    title: "FinChatAdvisor",
    tier: "selected",
    category: "Full-stack",
    outcome:
      "An AI-assisted financial literacy app: a React PWA, an Expo mobile client, and one Express API with real accounts and SQLite persistence.",
    role: "Engineering: React PWA, Expo mobile app, Express API, shared contract, and CI gates",
    summary:
      "A financial literacy app with a chat coach, budgeting dashboard, learning games, and news, sharing one versioned API contract across web, mobile, and server.",
    insight:
      "Everything works without API keys: chat falls back to a deterministic offline guide, news to built-in articles, and quotes are labelled sample data, so the app never pretends to be live.",
    proof: [
      "68 server tests and 17 client tests, plus Playwright E2E and an axe-core audit over every route, all run in CI on Node 22",
      "One JSON Schema contract covers 29 endpoints; a stale generated client fails the build before it can drift",
    ],
    tech: ["JavaScript", "React", "Express", "SQLite", "Expo"],
    repoHref: "https://github.com/darderrdur17/FinChatAdvisor",
    imageSrc: "/images/projects/finchatadvisor.jpg",
    imageAlt:
      "FinChatAdvisor home page: a FinBot chat preview beside income, spending and savings tiles with a budget health bar",
  },
  {
    title: "Forge",
    tier: "selected",
    category: "AI · Agents",
    outcome:
      "A local AI agent workbench where every command, file write, and plugin action is approved, journaled, and contained.",
    role: "Engineering: task engine, plugin isolation, approvals, and dashboard",
    summary:
      "A React dashboard and CLI share one TypeScript task engine, one approval queue, and one SQLite journal, so a task started in the browser can be approved from the terminal and reopened after a restart.",
    insight:
      "The interesting part is fault containment: a plugin that tries to read .env is quarantined at the host bridge, a denied approval never executes, and a server killed mid-task restores the pending request instead of auto-approving it.",
    proof: [
      "A live OpenRouter run denied an optional command, ran the approved checks once, and quarantined a plugin for a blocked .env request",
      "Killed the server at checkpoint six; a new process restored the session and the model finished the review",
    ],
    tech: ["TypeScript", "React", "Node.js", "SQLite", "OpenRouter"],
    source: "private",
  },
  {
    title: "Compass",
    tier: "selected",
    category: "AI · Agents",
    outcome:
      "A Chrome side-panel agent that plans in plain language, highlights the target, previews each action, and asks before anything sensitive.",
    role: "Engineering: extension architecture, DOM engine, approval flow, and panel UI",
    summary:
      "A Manifest V3 extension that reads the current page, shows a checklist, and executes one verified action at a time, with pause, take-over, stop, and a one-use approval for sensitive steps.",
    insight:
      "The design favours a visible stop over guessing. A click alone is not proof of a purchase or a saved form, so Compass re-reads the page after each action and reports only what it could verify.",
    proof: [
      "Two public tasks passed in Chrome Stable 159 with live OpenRouter calls; automatic fallback to a backup model worked before the first edit",
      "41 offline tests, 19 local browser checks, and 3 React/Vue framework checks passed",
    ],
    tech: ["TypeScript", "React", "Chrome Extensions", "OpenRouter"],
    source: "private",
  },
  {
    title: "Terminus",
    tier: "selected",
    category: "Backend",
    outcome:
      "An MCP server that gives an AI client a real terminal session that stays alive between calls.",
    role: "Engineering: Go server, PTY session manager, process-tree cleanup, and release binaries",
    summary:
      "Each session gets its own controlling PTY, so a client can keep a Python variable, answer a prompt, or resize Vim across tool calls. It speaks MCP over stdio only and opens no network listener.",
    insight:
      "The hard part is cleanup: a session must not leave orphaned processes behind. Terminus tracks process groups and detached descendants, escalates TERM to KILL after a grace period, and reports when cleanup cannot be confirmed.",
    proof: [
      "45 Go tests passed normally and under the race detector; 18 black-box tests passed without skips",
      "Native smoke test passed on macOS 27.0.1 arm64; Manus made 11 calls against the packaged Linux binary",
    ],
    tech: ["Go", "MCP", "PTY", "JSON-RPC"],
    source: "private",
  },
  {
    title: "ViralIQ",
    tier: "selected",
    category: "Data · ML",
    outcome:
      "TikTok virality scoring from pre-publication metadata only, with an evaluation that says what the model cannot do.",
    role: "Engineering: data pipeline, models, API, and dashboard",
    summary:
      "A leakage-controlled ranking model that sees only what exists before a video is posted: caption, hashtags, duration, format, timing, language, country, commercial flags, and sound history.",
    insight:
      "Virality models usually train on engagement and then predict engagement. ViralIQ nulls the 34.72% of October labels whose stats predate publication rather than imputing them, and reports both the PR-AUC champion and the model that actually wins at the cutoff.",
    proof: [
      "PR-AUC 0.0318 vs 0.0146 random (2.18x) on a held-out month; ROC-AUC 0.742",
      "DuckDB and Polars over 148 monthly Parquet files (460.48 GB); 300,000 train rows and 199,998 unseen test rows",
    ],
    tech: ["Python", "FastAPI", "DuckDB", "Polars", "CatBoost"],
    href: "https://vercel-mu-ochre-19.vercel.app",
    repoHref: "https://github.com/darderrdur17/ViralIQ",
    imageSrc: "/images/projects/viraliq.jpg",
    imageAlt:
      "ViralIQ dashboard showing videos analysed, median views, country coverage and a publication-hour chart",
  },
  {
    title: "CodeMentor",
    tier: "selected",
    category: "Mobile",
    outcome:
      "Project management, Orbital timesheet tracking, and AI-assisted code review for student developers, on iOS, Android, and web from one Expo codebase.",
    role: "Engineering: Expo app, backend proxy, Supabase auth and sync, tests, and CI",
    summary:
      "A React Native and Expo app with project milestones, timesheets, and GitHub-backed AI code reviews, plus a server-side proxy that keeps model and OAuth secrets off the device.",
    insight:
      "The hard part was trust: model keys stay behind a proxy with rate limits, GitHub tokens live in SecureStore, and CI scans the full git history for secrets, because a student project that ships a key is worse than one that ships no AI.",
    proof: [
      "CI runs typecheck, zero-warning lint, Vitest unit tests, Jest component tests, a secret scan, a full-history Gitleaks scan, and a production web export on every push",
      "OpenAI and GitHub OAuth secrets stay server-side behind a proxy with per-user and per-IP rate limits; GitHub tokens live in SecureStore, never AsyncStorage",
    ],
    tech: ["TypeScript", "React Native", "Expo", "Supabase", "OpenAI"],
    source: "private",
    imageSrc: "/images/projects/codementor.jpg",
    imageAlt:
      "CodeMentor dashboard: project, review and task totals above recent projects with progress bars and recent code reviews",
  },
  {
    title: "Blob Brawl",
    tier: "selected",
    category: "Realtime",
    outcome:
      "A real-time browser sumo game for two to four players, with a server-authoritative simulation and client-side prediction.",
    role: "Engineering: game server, netcode, client, and deployment",
    summary:
      "Steer a blob, time a dash, and stay on the shrinking ring. Rooms run on one Node process over WebSockets; the server never accepts a client position, score, hit, or winner.",
    insight:
      "The netcode is the project: the client predicts only its own blob, replays unacknowledged inputs, and decays small corrections, while remote bodies render slightly behind the newest snapshot so a lag spike becomes a smooth correction rather than a teleport.",
    proof: [
      "Node tests cover movement, reconciliation, rooms, HTTP, and real WebSocket peers",
      "Chromium and Firefox played the same match: 1-1 in round three and a 3-1 finish; same-seat recovery after a dropped connection",
    ],
    tech: ["TypeScript", "Node.js", "WebSocket", "Canvas 2D"],
    href: "https://blob-brawl-y3rz.onrender.com/",
    source: "private",
    imageSrc: "/images/projects/blob-brawl.jpg",
    imageAlt:
      "Blob Brawl title screen with a create-room panel and two cartoon blob characters",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const selectedProjects = projects.filter((p) => p.tier === "selected");

/** Primary public link for a project: demo first, then public repo. */
export const primaryHref = (p: Project): string | undefined =>
  p.href ?? p.repoHref;
