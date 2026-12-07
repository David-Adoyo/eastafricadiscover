import { describe, expect, it } from "vitest";
import { facts } from "@/content/facts";
import { allPages, duplicateKeywords, getPage, isIndexable, qualityGate } from "@/content/registry";
import { sampleListings, sampleProviders } from "@/content/samples";
import { pageLd } from "@/lib/seo";

const MARKETS = ["kenya", "tanzania", "zanzibar", "uganda", "rwanda", "regional", undefined];

describe("content registry", () => {
  it("has unique, slash-terminated paths", () => {
    const paths = allPages.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p).toMatch(/^\/.*\/$/);
  });

  it("stays within the five markets", () => {
    for (const p of allPages) expect(MARKETS).toContain(p.market);
  });

  it("only links to pages that exist", () => {
    for (const p of allPages) for (const r of p.related ?? []) expect(getPage(r), `${p.path} → ${r}`).toBeDefined();
  });

  it("has no duplicate primary keywords", () => {
    expect(duplicateKeywords()).toEqual([]);
  });

  it("keeps every page noindex until the gate passes and indexing is enabled", () => {
    for (const p of allPages) {
      if (!qualityGate(p).pass) expect(isIndexable(p)).toBe(false);
    }
  });

  it("never puts SAMPLE data into structured data", () => {
    for (const p of allPages) expect(JSON.stringify(pageLd(p))).not.toMatch(/\bSAMPLE\b/);
  });

  it("labels every sample record", () => {
    for (const s of [...sampleProviders, ...sampleListings]) {
      expect(s.sample).toBe(true);
      expect(s.slug.startsWith("sample-")).toBe(true);
    }
  });

  it("has dated, sourced facts", () => {
    for (const f of facts) {
      expect(f.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(f.sources.length).toBeGreaterThan(0);
    }
  });
});
