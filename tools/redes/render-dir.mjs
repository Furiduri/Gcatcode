// Stages the files the HTML templates load by relative URL (logo, fonts, phone
// screenshots) into a git-ignored work folder. Each file is copied from its single
// source in the repo, so the generators never keep a second copy that can drift.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = new URL("../../", import.meta.url);

// File name used by the templates -> source path from the repo root.
const ASSETS = {
  "favicon.svg": "public/favicon.svg",
  "gifttree-mobile.jpg": "src/assets/case-study/gifttree-mobile.jpg",
  "eclipse-mobile.jpg": "src/assets/case-study/eclipse-mobile.jpg",
  "crotona-mobile.jpg": "src/assets/case-study/crotona-mobile.jpg",
  "creepy-boardday-mobile.jpg": "src/assets/case-study/creepy-boardday-mobile.jpg",
  "juegalajara-mobile.jpg": "src/assets/case-study/juegalajara-mobile.jpg",
  "gcatcode-mobile.png": "tools/redes/assets/gcatcode-mobile.png",
  "outfit-latin-wght-normal.woff2": "node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  "inter-latin-wght-normal.woff2": "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
};

export function renderDir() {
  const dir = fileURLToPath(new URL("./.render/", import.meta.url));
  mkdirSync(dir, { recursive: true });
  for (const [name, source] of Object.entries(ASSETS)) {
    const from = fileURLToPath(new URL(source, ROOT));
    if (!existsSync(from)) {
      throw new Error(`render-dir: missing ${source}${source.startsWith("node_modules") ? " (run npm ci first)" : ""}`);
    }
    copyFileSync(from, `${dir}${name}`);
  }
  return dir;
}
