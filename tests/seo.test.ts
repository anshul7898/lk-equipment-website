/**
 * Checks on search-facing content: unique titles and descriptions of a sensible
 * length, real content on every range and subcategory page, FAQ answers without
 * prices, and the canonical address of subcategories that repeat another page.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { categories, categoryHref, productHref, products, productsIn, subcategoryCanonical, subcategoryHref } from "../src/data/catalogue.ts";

const SUFFIX = " | L. K. Equipment".length;
const PRICE = /(₹|\bRs\.?\s?\d|\bINR\b|\/\s?piece|per piece|\blakh\b|\bcrore\b)/i;

const pages = [
  ...categories.map((c) => ({ id: c.slug, title: c.seoTitle, description: c.seoDescription })),
  ...categories.flatMap((c) => c.subcategories.map((s) => ({ id: `${c.slug}/${s.slug}`, title: s.seoTitle, description: s.seoDescription }))),
  ...products.map((p) => ({ id: p.slug, title: p.seoTitle ?? p.name, description: p.seoDescription ?? p.summary })),
];

describe("titles and descriptions", () => {
  it("gives every range, subcategory and product its own title", () => {
    const seen = new Map<string, string>();
    for (const p of pages) {
      const key = p.title.toLowerCase();
      assert.ok(!seen.has(key), `"${p.title}" is used by ${seen.get(key)} and ${p.id}`);
      seen.set(key, p.id);
    }
  });

  it("gives every range, subcategory and product its own description", () => {
    const seen = new Map<string, string>();
    for (const p of pages) {
      assert.ok(!seen.has(p.description), `${p.id} repeats the description of ${seen.get(p.description)}`);
      seen.set(p.description, p.id);
    }
  });

  it("keeps titles within 70 characters including the site name", () => {
    for (const p of pages) assert.ok(p.title.length + SUFFIX <= 70, `${p.id}: ${p.title.length + SUFFIX} characters`);
  });

  it("keeps range and subcategory descriptions between 70 and 160 characters", () => {
    for (const p of pages.filter((x) => !products.some((pr) => pr.slug === x.id))) {
      assert.ok(p.description.length >= 70 && p.description.length <= 160, `${p.id}: ${p.description.length} characters`);
    }
  });
});

describe("range and subcategory content", () => {
  it("gives every range a heading, an introduction, a planning guide and FAQs", () => {
    for (const c of categories) {
      assert.ok(c.heading.length > 10, c.slug);
      assert.ok(c.intro.length > 0, c.slug);
      assert.ok(c.guide.points.length >= 3, `${c.slug}: guide`);
      assert.ok(c.faqs.length >= 2, `${c.slug}: faqs`);
    }
  });

  it("gives every subcategory an introduction of its own", () => {
    const seen = new Set<string>();
    for (const c of categories) {
      for (const s of c.subcategories) {
        assert.ok(s.intro.length > 0 && s.intro.every((p) => p.length > 60), `${c.slug}/${s.slug}: intro`);
        for (const p of s.intro) {
          assert.ok(!seen.has(p), `${s.slug} repeats a paragraph`);
          seen.add(p);
        }
      }
    }
  });

  it("asks each FAQ question only once across the site", () => {
    const questions = categories.flatMap((c) => [...c.faqs, ...c.subcategories.flatMap((s) => s.faqs ?? [])]).map((f) => f.question.toLowerCase());
    assert.equal(new Set(questions).size, questions.length);
  });

  it("does not show prices in range content, guides or FAQs", () => {
    for (const c of categories) {
      const text = [
        c.heading,
        ...c.intro,
        c.seoDescription,
        ...c.guide.points.flatMap((p) => [p.title, p.text]),
        ...c.faqs.flatMap((f) => [f.question, f.answer]),
        ...c.subcategories.flatMap((s) => [s.heading ?? "", s.seoDescription, ...s.intro, ...(s.faqs ?? []).flatMap((f) => [f.question, f.answer])]),
      ].join(" ");
      assert.doesNotMatch(text, PRICE, c.slug);
    }
  });
});

describe("canonical addresses", () => {
  it("points a range's only subcategory to the range", () => {
    // No range has a single subcategory at the moment, so the rule is checked on a one-subcategory copy of one.
    const furniture = categories.find((c) => c.slug === "park-furniture")!;
    const single = { ...furniture, subcategories: [furniture.subcategories[0]] };
    assert.equal(subcategoryCanonical(single, single.subcategories[0]), categoryHref("park-furniture"));
    for (const c of categories) if (c.subcategories.length === 1) assert.equal(subcategoryCanonical(c, c.subcategories[0]), categoryHref(c.slug));
  });

  it("points a one-product subcategory to that product", () => {
    for (const c of categories) {
      for (const s of c.subcategories) {
        const list = productsIn(c.slug, s.slug);
        if (c.subcategories.length > 1 && list.length === 1) assert.equal(subcategoryCanonical(c, s), productHref(list[0]), s.slug);
      }
    }
  });

  it("keeps other subcategories on their own address", () => {
    const water = categories.find((c) => c.slug === "water-park-equipment")!;
    const slides = water.subcategories.find((s) => s.slug === "frp-water-slides")!;
    assert.equal(subcategoryCanonical(water, slides), subcategoryHref(water.slug, slides.slug));
  });
});
