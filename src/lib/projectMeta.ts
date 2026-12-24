/**
 * Shared project-presentation helpers.
 *
 * `categoryFromTech` maps a project's lead technology to the short category
 * label shown on cards and the /projects eyebrows. Projects may also declare
 * an explicit `category` when the lead technology alone would be misleading
 * (a TypeScript codebase can be a security tool, not a frontend).
 */

/** Categories the projects section is allowed to display. */
export const PROJECT_CATEGORIES = [
  "Security",
  "Systems",
  "Education",
  "AI · Agents",
  "Backend",
  "Data · ML",
  "Realtime",
  "Full-stack",
  "Frontend",
  "Mobile",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

const CATEGORY_BY_TECH: Record<string, string> = {
  React: "Frontend",
  "React Native": "Mobile",
  "Next.js": "Full-stack",
  TypeScript: "Frontend",
  JavaScript: "Frontend",
  HTML: "Frontend",
  CSS: "Frontend",
  Vite: "Frontend",
  PWA: "Frontend",
  Capacitor: "Mobile",
  "Node.js": "Backend",
  Go: "Backend",
  "C++20": "Backend",
  MCP: "Backend",
  PTY: "Backend",
  "JSON-RPC": "Backend",
  Python: "Data · ML",
  SQL: "Data · ML",
  SQLite: "Data · ML",
  "Jupyter Notebook": "Data · ML",
  "scikit-learn": "Data · ML",
  pandas: "Data · ML",
  Tableau: "Data · ML",
  DuckDB: "Data · ML",
  Polars: "Data · ML",
  CatBoost: "Data · ML",
  WebRTC: "Realtime",
  WebSocket: "Realtime",
  "Canvas 2D": "Realtime",
  "Web Crypto": "Security",
  "Chrome Extensions": "Frontend",
  OpenRouter: "AI · Agents",
};

/**
 * Resolve a category label for a project's primary technology.
 *
 * Versioned labels ("React 19", "Next.js 15") are normalised to their base
 * name before lookup, otherwise the leading project silently falls back to
 * the generic label the moment a major version is appended.
 */
export function categoryFromTech(tech: string): string {
  const direct = CATEGORY_BY_TECH[tech];
  if (direct) return direct;

  const base = tech.replace(/\s*v?\d+(\.\d+)*$/i, "").trim();
  return CATEGORY_BY_TECH[base] ?? "Build";
}
