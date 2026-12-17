# Social media generators

Scripts that render the GCatcode Instagram pieces with the brand style v2: carousels (1080×1350) and stories and highlight covers (1080×1920). They write an HTML page per slide and screenshot it with headless Microsoft Edge; carousels are rendered as one panorama and cut into slides with ffmpeg, so the connector line and the logo continue across the swipe.

| Script | What it does |
|---|---|
| `carruseles.mjs` | Carousels. Each set is a list of slides; the background theme follows the dark → green → light cycle with a per-set offset so the pinned covers also alternate in the profile grid. Also writes `_panorama.png` |
| `historias.mjs` | Stories and highlight covers |
| `precios.mjs` | Single source for prices and terms in the images: reads `src/data/business.ts`, so a price change there flows into every regenerated image. Slides reference values as `[[token]]` |
| `render-dir.mjs` | Copies the files the templates need (logo, fonts, phone screenshots) from their source in the repo into the git-ignored `tools/redes/.render/` before rendering |

## Usage

Run from the repository root after `npm ci` (the fonts come from `@fontsource-variable/*`):

```bash
node tools/redes/carruseles.mjs <outDir> buen-fin conoce-gcatcode pagina-web asi-trabajamos
node tools/redes/historias.mjs  <outDir> historia-buen-fin destacadas-portadas destacada-faq destacada-proyectos
```

Each set is written to its own folder inside `<outDir>` (`carrusel-<set>/` for carousels, `<set>/` for stories), which is deleted and recreated on every run. The published pieces live in the private vault, under `Attachments/gcatcode/`.

To add a piece, add a set to the `sets` object of the matching script, reusing its helpers (`point()`, `card()`, `badge()`), and render only that key.

## Assets

| File used by the templates | Source |
|---|---|
| `favicon.svg` | `public/favicon.svg` |
| `gifttree-mobile.jpg`, `eclipse-mobile.jpg`, `crotona-mobile.jpg`, `creepy-boardday-mobile.jpg`, `juegalajara-mobile.jpg` | `src/assets/case-study/` |
| `gcatcode-mobile.png` | `tools/redes/assets/` (only used here) |
| `outfit-latin-wght-normal.woff2`, `inter-latin-wght-normal.woff2` | `node_modules/@fontsource-variable/{outfit,inter}/files/` |

## Requirements

- Node 22+ and `npm ci` (for the fonts).
- Microsoft Edge at `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe`.
- `ffmpeg` on the `PATH` (carousels only).

Brand rules, safe zones and the pre-delivery checklist are in the vault note `lineamientos-marca-redes`.
