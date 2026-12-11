import { describe, it, expect } from "vitest";
import { projects, homeGridTitles, homeSpotlightTitle } from "./projects";

describe("projects — curated portfolio data", () => {
  it("keeps the flagship first — JSON-LD and the homepage spotlight key off it", () => {
    expect(projects[0].title).toBe("360 Cogni");
  });

  it("gives every project the full story shape", () => {
    for (const p of projects) {
      expect(p.title.trim().length).toBeGreaterThan(0);
      expect(p.summary.trim().length).toBeGreaterThan(0);
      expect(p.insight.trim().length).toBeGreaterThan(0);
      expect(p.outcomes.length).toBeGreaterThanOrEqual(3);
      expect(p.tech.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("links every project to a real, absolute URL", () => {
    for (const p of projects) {
      expect(p.href).toMatch(/^https:\/\/.+/);
    }
  });

  it("has unique titles — look-ups resolve projects by exact title", () => {
    const titles = projects.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("never sends a private-source project to a github.com URL", () => {
    // A private repo URL 404s for every visitor who is not the owner — the
    // exact broken-link failure this field exists to prevent. If a repo goes
    // private, `href` has to move to a demo and `source` has to say so.
    for (const p of projects.filter((p) => p.source === "private")) {
      expect(p.href).not.toMatch(/github\.com/i);
    }
  });

  it("links every private-source project somewhere a visitor can actually go", () => {
    for (const p of projects.filter((p) => p.source === "private")) {
      expect(p.href).toMatch(/^https:\/\/.+/);
    }
  });

  it("resolves every homepage pick — the grid non-null asserts these", () => {
    // The homepage looks each title up and asserts non-null, so a rename or a
    // removal that forgets the curation list is a render-time crash rather than
    // a test failure. This converts it back into a test failure.
    for (const title of [homeSpotlightTitle, ...homeGridTitles]) {
      expect(projects.some((p) => p.title === title)).toBe(true);
    }
  });
});
