import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GAMES, PROJECTS, TEACHERS, projectPath } from "./projects.ts";

const SHOTS = new URL("../../public/shots/", import.meta.url);
const shotFiles = (p: (typeof PROJECTS)[number]) => [p.slug, ...p.shots.map((s) => s.file)];

describe("projects", () => {
  it("have unique slugs that work as page paths", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z][a-z0-9-]*$/);
    expect(projectPath({ slug: "glow" })).toBe("/glow/");
  });

  it("have every screenshot they name, and no unused ones", () => {
    const named = PROJECTS.flatMap(shotFiles).map((f) => `${f}.webp`);
    for (const file of named) expect(existsSync(new URL(file, SHOTS)), file).toBe(true);
    expect(readdirSync(SHOTS).sort()).toEqual([...new Set(named)].sort());
  });

  it("fill in every page section", () => {
    for (const p of PROJECTS) {
      expect(p.about.length, p.slug).toBeGreaterThan(0);
      expect(p.features.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.shots.length, p.slug).toBeGreaterThanOrEqual(2);
      if (p.kind === "teacher") expect(p.path.length, p.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("use hex accents", () => {
    for (const { accent } of PROJECTS) expect(accent).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("keep Trains apart from the teaching games", () => {
    expect(GAMES.map((p) => p.slug)).toEqual(["trains"]);
    expect(TEACHERS.map((p) => p.slug)).toEqual(["glow", "graphicon", "descent"]);
  });
});
