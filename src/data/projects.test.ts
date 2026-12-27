import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  projects,
  featuredProjects,
  selectedProjects,
  PRIVATE_CASE_STUDY_NOTE,
} from "./projects";
import { PROJECT_CATEGORIES } from "@/lib/projectMeta";

describe("projects — curated portfolio data", () => {
  it("selects 6 to 10 projects: 3 featured first, then 3 to 7 selected", () => {
    expect(projects.length).toBeGreaterThanOrEqual(6);
    expect(projects.length).toBeLessThanOrEqual(10);
    expect(featuredProjects).toHaveLength(3);
    expect(selectedProjects.length).toBeGreaterThanOrEqual(3);
    expect(selectedProjects.length).toBeLessThanOrEqual(7);
    // Featured entries must come first, in ranked order.
    expect(projects.slice(0, 3).every((p) => p.tier === "featured")).toBe(true);
    expect(projects.slice(3).every((p) => p.tier === "selected")).toBe(true);
  });

  it("gives every project the full entry shape", () => {
    for (const p of projects) {
      expect(p.title.trim().length).toBeGreaterThan(0);
      expect(p.outcome.trim().length).toBeGreaterThan(0);
      expect(p.role.trim().length).toBeGreaterThan(0);
      expect(p.summary.trim().length).toBeGreaterThan(0);
      expect(p.insight.trim().length).toBeGreaterThan(0);
      // One or two verified proof points, never a wall of bullets.
      expect(p.proof.length).toBeGreaterThanOrEqual(1);
      expect(p.proof.length).toBeLessThanOrEqual(2);
      expect(p.tech.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("uses a known category label", () => {
    for (const p of projects) {
      expect(PROJECT_CATEGORIES).toContain(p.category);
    }
  });

  it("links every project somewhere public, unless it is a labelled private case study", () => {
    for (const p of projects) {
      const url = p.href ?? p.repoHref;
      if (url) {
        expect(url).toMatch(/^https:\/\/.+/);
      } else {
        // No public link is only allowed for a private case study that the UI
        // labels "Private case study, available on request".
        expect(p.source).toBe("private");
        expect(PRIVATE_CASE_STUDY_NOTE).toBe(
          "Private case study, available on request"
        );
      }
    }
  });

  it("never sends a private-source project to a github.com URL or a repo link", () => {
    // A private repo URL 404s for every visitor who is not the owner — the
    // exact broken-link failure this field exists to prevent.
    for (const p of projects.filter((p) => p.source === "private")) {
      expect(p.repoHref).toBeUndefined();
      expect(p.href ?? "").not.toMatch(/github\.com/i);
    }
  });

  it("only sets repoHref on a public github.com URL", () => {
    for (const p of projects.filter((p) => p.repoHref)) {
      expect(p.repoHref).toMatch(/^https:\/\/github\.com\/.+/);
      expect(p.source).not.toBe("private");
    }
  });

  it("has unique titles — look-ups resolve projects by exact title", () => {
    const titles = projects.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("points every screenshot at a file that exists in public/", () => {
    for (const p of projects.filter((p) => p.imageSrc)) {
      expect(p.imageSrc).toMatch(/^\/images\/projects\/.+\.(jpg|jpeg|png|webp)$/);
      expect(
        existsSync(resolve(process.cwd(), "public", p.imageSrc!.slice(1)))
      ).toBe(true);
      expect((p.imageAlt ?? "").trim().length).toBeGreaterThan(0);
    }
  });
});
