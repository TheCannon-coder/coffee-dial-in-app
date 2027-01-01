import { describe, it, expect } from "vitest";
import { FIXES, FIX_METHODS, FIX_TASTES } from "../taste-fixes.js";
import { fixMyCoffeeHtml } from "../../routes/fix-my-coffee.js";

describe("taste fixes", () => {
  it("has an answer for every brewer and taste", () => {
    for (const m of FIX_METHODS) for (const t of FIX_TASTES) {
      expect(FIXES[m.key][t.key].change).toBeTruthy();
      expect(FIXES[m.key][t.key].why).toBeTruthy();
    }
  });
  it("matches the coach: time for immersion, grind for the rest, never coarser on sour", () => {
    for (const m of ["aeropress", "french-press", "cold-brew"] as const) {
      expect(FIXES[m].sour.change).toMatch(/longer/);
      expect(FIXES[m].bitter.change).toMatch(/shorter/);
    }
    for (const m of ["espresso", "v60", "chemex", "drip"] as const) {
      expect(FIXES[m].sour.change).toMatch(/finer/);
      expect(FIXES[m].bitter.change).toMatch(/coarser/);
    }
    for (const m of FIX_METHODS) {
      expect(FIXES[m.key].sour.change).not.toMatch(/coarser/);
      expect(FIXES[m.key].good.change).toBe("Change nothing");
    }
  });
  it("embeds parseable data in the page", () => {
    const json = fixMyCoffeeHtml.match(/id="fx-data">(.*?)<\/script>/s)![1];
    expect(Object.keys(JSON.parse(json).fixes)).toHaveLength(FIX_METHODS.length);
  });
});
