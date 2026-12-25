/**
 * Checks on the site content: every product is reachable and illustrated,
 * every image file exists and has alt text, and no prices slip into the data.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

import { categories, productHref, productImages, productOptions, products, relatedProducts } from "../src/data/catalogue.ts";
import { catalogueImages } from "../src/data/catalogue-images.generated.ts";
import { catalogueModels, modelImage, modelKey } from "../src/data/catalogue-models.ts";
import { clientGroups, sectors, showcaseClients } from "../src/data/clients.ts";
import { designRenders, galleryFilters, galleryItems } from "../src/data/gallery.ts";
import { imageSets, siteImages, videoThumbnails } from "../src/data/images.generated.ts";
import { videos } from "../src/data/videos.ts";

const PUBLIC = join(import.meta.dirname, "..", "public");
const fileExists = (src: string) => existsSync(join(PUBLIC, src));

describe("catalogue", () => {
  it("has unique product slugs", () => {
    const slugs = products.map((p) => p.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  });

  it("places every product in an existing category and subcategory", () => {
    for (const p of products) {
      const c = categories.find((x) => x.slug === p.category);
      assert.ok(c, `${p.slug}: unknown category ${p.category}`);
      assert.ok(
        c.subcategories.some((s) => s.slug === p.sub),
        `${p.slug}: unknown subcategory ${p.sub}`,
      );
      assert.equal(productHref(p), `/products/${p.category}/${p.sub}/${p.slug}`);
    }
  });

  it("has at least one product in every subcategory", () => {
    for (const c of categories) {
      for (const s of c.subcategories) {
        assert.ok(
          products.some((p) => p.category === c.slug && p.sub === s.slug),
          `${c.slug}/${s.slug} is empty`,
        );
      }
    }
  });

  it("gives every product a photo, a summary, a description and specifications", () => {
    for (const p of products) {
      assert.ok(productImages(p.slug).length > 0, `${p.slug} has no images`);
      assert.ok(p.summary.length > 20, `${p.slug} summary`);
      assert.ok(p.description.length > 0, `${p.slug} description`);
      assert.ok(p.specs.length > 0, `${p.slug} specs`);
      assert.ok(p.sources.length > 0, `${p.slug} has no source listing`);
    }
  });

  it("does not show prices", () => {
    const price = /(₹|\bRs\.?\s?\d|\bINR\b|\/\s?piece|per piece)/i;
    for (const p of products) {
      const text = [p.name, p.summary, ...p.description, ...p.specs.flatMap((s) => [s.label, s.value]), p.seoDescription ?? ""].join(" ");
      assert.doesNotMatch(text, price, p.slug);
      for (const row of p.variants?.rows ?? []) assert.doesNotMatch(row.join(" "), price, p.slug);
    }
  });

  it("keeps SEO descriptions within a sensible length", () => {
    for (const c of categories) assert.ok(c.seoDescription.length <= 170, `${c.slug}: ${c.seoDescription.length}`);
    for (const p of products) if (p.seoDescription) assert.ok(p.seoDescription.length <= 170, `${p.slug}: ${p.seoDescription.length}`);
  });

  it("offers every product in the quotation form", () => {
    const offered = productOptions().flatMap((g) => g.items.map((i) => i.value));
    assert.deepEqual([...offered].sort(), products.map((p) => p.slug).sort());
  });

  it("suggests related products from the same category, never the product itself", () => {
    for (const p of products) {
      for (const r of relatedProducts(p)) {
        assert.notEqual(r.slug, p.slug);
        assert.equal(r.category, p.category);
      }
    }
  });
});

describe("images", () => {
  it("stores every image locally, with alt text", () => {
    const all = [...Object.values(imageSets).flat(), ...Object.values(siteImages), ...Object.values(catalogueImages)];
    assert.ok(all.length > 100);
    for (const img of all) {
      assert.ok(img.src.startsWith("/images/"), img.src);
      assert.ok(fileExists(img.src), `missing file ${img.src}`);
      assert.ok(img.alt.trim().length > 10, `alt text for ${img.src}`);
      assert.ok(img.width > 0 && img.height > 0, `size of ${img.src}`);
    }
  });

  it("has a local thumbnail for every video", () => {
    for (const v of videos) {
      const thumb = videoThumbnails[v.id];
      assert.ok(thumb, `no thumbnail for ${v.id}`);
      assert.ok(fileExists(thumb.src), `missing file ${thumb.src}`);
    }
  });

  it("uses only existing images in the gallery", () => {
    const filters = new Set(galleryFilters.map((f) => f.value));
    for (const item of galleryItems) {
      assert.ok(filters.has(item.filter), item.image.src);
      assert.ok(fileExists(item.image.src), item.image.src);
    }
    for (const r of designRenders) assert.ok(fileExists(r.src), r.src);
    for (const f of galleryFilters) assert.ok(galleryItems.some((i) => i.filter === f.value), `no photos for ${f.value}`);
  });
});

describe("printed catalogue models", () => {
  it("lists each model once", () => {
    const keys = catalogueModels.map(modelKey);
    assert.equal(new Set(keys).size, keys.length);
  });

  it("places every model in an existing subcategory, and on a product of that subcategory", () => {
    for (const m of catalogueModels) {
      const c = categories.find((x) => x.slug === m.category);
      assert.ok(c?.subcategories.some((s) => s.slug === m.sub), `${modelKey(m)}: unknown subcategory ${m.category}/${m.sub}`);
      if (!m.product) continue;
      const p = products.find((x) => x.slug === m.product);
      assert.ok(p, `${modelKey(m)}: unknown product ${m.product}`);
      assert.equal(`${p.category}/${p.sub}`, `${m.category}/${m.sub}`, modelKey(m));
    }
  });

  it("has a picture file with alt text for every pictured model, and none for the others", () => {
    for (const m of catalogueModels) {
      const img = modelImage(m);
      if (!m.picture) {
        assert.equal(img, undefined, `${modelKey(m)} has no published picture`);
        assert.equal(catalogueImages[modelKey(m)], undefined, `${modelKey(m)} picture is generated but withheld`);
        continue;
      }
      assert.ok(img, `no picture for ${modelKey(m)}: run npm run catalogue-images`);
      assert.ok(fileExists(img.src), `missing file ${img.src}`);
      assert.ok(img.alt.includes(m.name), `alt text for ${modelKey(m)}`);
    }
  });

  it("gives every catalogue-only product its models as specifications", () => {
    for (const p of products.filter((x) => x.origin === "catalogue")) {
      assert.ok(catalogueModels.some((m) => m.product === p.slug), `${p.slug} has no catalogue models`);
      assert.ok(p.specs.length > 0, p.slug);
    }
  });

  it("does not print prices in model names or sizes", () => {
    const price = /(₹|\bRs\.?\s?\d|\bINR\b|\/\s?piece|per piece)/i;
    for (const m of catalogueModels) assert.doesNotMatch(`${m.name} ${m.size ?? ""}`, price, modelKey(m));
  });
});

describe("videos and clients", () => {
  it("lists each video once with a valid upload date", () => {
    assert.equal(new Set(videos.map((v) => v.id)).size, videos.length);
    for (const v of videos) assert.match(v.uploadDate, /^\d{4}-\d{2}-\d{2}$/, v.id);
  });

  it("links sectors only to existing categories", () => {
    for (const s of sectors) for (const c of s.categories) assert.ok(categories.some((x) => x.slug === c), `${s.name}: ${c}`);
  });

  it("has names in every client group", () => {
    for (const g of clientGroups) assert.ok(g.names.length > 0, g.sector);
  });

  it("shows only listed clients, each once, with logo files that exist", () => {
    const listed = new Set(clientGroups.flatMap((g) => g.names));
    assert.equal(new Set(showcaseClients.map((c) => c.name)).size, showcaseClients.length);
    for (const c of showcaseClients) {
      assert.ok(listed.has(c.name), `${c.name} is not in clientGroups`);
      if (!c.logo) continue;
      assert.match(c.logo.src, /^\/images\/clients\/[a-z0-9-]+\.(svg|webp)$/, c.name);
      assert.ok(fileExists(c.logo.src), c.logo.src);
      assert.ok(c.logo.width > 0 && c.logo.height > 0, c.name);
    }
  });
});
