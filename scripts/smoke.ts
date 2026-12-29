// Smoke check of the built site: `npm run smoke`, after `npm run build`.
// Node runs this file directly, so its imports carry the .ts extension.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { hreflangByLocale } from "../src/i18n/config.ts";
import { checkSite } from "./checkSite.ts";

const root = "dist";
const files = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name).replaceAll("\\", "/").slice(`${root}/`.length));
const pages = new Map(
  files.filter((file) => file.endsWith(".html")).map((file) => [file, readFileSync(join(root, file), "utf8")]),
);

// The home page knows the public origin (`site` in astro.config.mjs).
const canonical = pages.get("index.html")?.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical) throw new Error(`[smoke] ${root}/index.html is missing or has no canonical URL.`);

const problems = checkSite({
  pages,
  files: new Set(files),
  origin: new URL(canonical).origin,
  hreflangs: [...Object.values(hreflangByLocale), "x-default"],
});

if (problems.length > 0) {
  console.error(`[smoke] ${problems.length} problem(s) in ${root}/:\n  - ${problems.join("\n  - ")}`);
  process.exitCode = 1;
} else {
  console.log(`[smoke] ${pages.size} pages checked: placeholders, links, anchors and hreflang are fine.`);
}
