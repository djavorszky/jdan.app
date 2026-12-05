import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GAMES, PROJECTS, TEACHERS, projectUrl } from "./projects.ts";

describe("projects", () => {
  it("have unique slugs that work as subdomains", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z][a-z0-9-]*$/);
  });

  it("link to their own subdomain over https", () => {
    expect(projectUrl({ slug: "glow" })).toBe("https://glow.jdan.app/");
  });

  it("each have a screenshot", () => {
    for (const { slug } of PROJECTS) {
      expect(existsSync(new URL(`../../public/shots/${slug}.webp`, import.meta.url))).toBe(true);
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
