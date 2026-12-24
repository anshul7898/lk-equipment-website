// Builds the static GitHub Pages export into ./out.
//
// A static export cannot run src/proxy.ts, its metadata routes (robots,
// sitemap) must be marked force-static, and it cannot use Cache Components. So
// for this build only, the proxy is moved aside, the flag is appended to those
// two files, the "use cache" directives are removed (the values they cache,
// the current year and today's valid certificates, are fixed at build time
// instead), and the product routes lose their `instant` setting, which only
// exists with Cache Components. Everything is put back afterwards, even if the
// build fails.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const proxy = "src/proxy.ts";
const parked = "src/proxy.ts.pages-off";
const metadataRoutes = ["src/app/robots.ts", "src/app/sitemap.ts"];
const cachedFiles = ["src/app/quality/page.tsx", "src/components/site-footer.tsx"];
const instantRoutes = [
  "src/app/products/[category]/page.tsx",
  "src/app/products/[category]/[sub]/page.tsx",
  "src/app/products/[category]/[sub]/[product]/page.tsx",
];
const originals = new Map();

if (existsSync(proxy)) renameSync(proxy, parked);
for (const file of metadataRoutes) {
  const source = readFileSync(file, "utf8");
  originals.set(file, source);
  writeFileSync(file, `${source}\nexport const dynamic = "force-static";\n`);
}

for (const file of cachedFiles) {
  const source = readFileSync(file, "utf8");
  originals.set(file, source);
  writeFileSync(file, source.replace(/^\s*"use cache";\n/m, "").replace(/^\s*cacheLife\([^)]*\);\n/m, ""));
}

for (const file of instantRoutes) {
  const source = readFileSync(file, "utf8");
  originals.set(file, source);
  writeFileSync(file, source.replace(/^export const instant = false;\n/m, ""));
}

let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: { ...process.env, GITHUB_PAGES: "true" },
  });
  status = result.status ?? 1;
  if (status === 0) writeFileSync("out/.nojekyll", "");
} finally {
  for (const [file, source] of originals) writeFileSync(file, source);
  if (existsSync(parked)) renameSync(parked, proxy);
}
process.exit(status);
