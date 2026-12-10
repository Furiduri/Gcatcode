# Document generators

Scripts that render GCatcode business documents as images and PDFs, with the brand's look, from a JSON data file. They print an HTML template with headless Google Chrome.

Client data never lives in this repository (it is public). Each document's JSON and its outputs live in the private vault, under `Attachments/gcatcode/cotizaciones/<year>/<folio>-<client>/`.

| Script | Input | Output (next to the input) |
|---|---|---|
| `cotizaciones/generar.py` | `datos.json` (quote) | `cotizacion.html`, `<numero>.png`, `<numero>.pdf` |
| `cotizaciones/generar_acta.py` | `acta.json` (delivery record) | `acta.html`, `<numero>.png`, `<numero>.pdf` |
| `anuncios/generar.py` | `anuncio.json` (promotion ad) | `anuncio-post.png` (1080×1350, feed and WhatsApp), `anuncio-estado.png` (1080×1920, stories) |

## Usage

Run from the repository root, passing the path to the data file:

```bash
python tools/cotizaciones/generar.py      <vault>/Attachments/gcatcode/cotizaciones/2026/<folio>-<client>/datos.json
python tools/cotizaciones/generar_acta.py <vault>/Attachments/gcatcode/cotizaciones/2026/<folio>-<client>/acta.json
python tools/anuncios/generar.py          <vault>/Attachments/gcatcode/cotizaciones/2026/<folio>-<client>/anuncio.json
```

To start a new document, copy the JSON of a previous folio and edit it. `generar.py` prints the computed totals so they can be checked before sending.

## Quote (`datos.json`)

Fields: `numero`, `fecha`, `vigencia_dias`, `cliente`, `proyecto`, `tarifa_hora`, `actividades`, `precio_promocion`, `etiqueta_descuento`, `extras`, `iva`, `anticipo`, `momento_saldo`, `nota_pago`, `condiciones`.

| Field | Effect on the totals |
|---|---|
| `cliente` | `nombre` and `lineas` (contact lines) for a single client. For a promotion aimed at an audience, use `etiqueta: "Dirigida a"`, the audience in `nombre`, and no `lineas` |
| `actividades[].horas` × `tarifa_hora` | Real value of the project |
| `precio_promocion` | If present, the difference from the real value is shown as a discount. Remove it (or set `null`) when there is no promotion |
| `extras[]` | Added without discount; `cantidad: 0` hides the line |
| `iva` | Rate used to split the total (VAT included) into subtotal + VAT |
| `anticipo` | `porcentaje` of the total; if that exceeds `minimo`, the minimum deposit is `minimo` (`null` for no minimum). The rest is the balance |

All prices include VAT. Pricing rules are documented in the vault note `precios-paginas-estaticas`.

## Delivery record (`acta.json`)

Fields: `numero` (the quote folio plus `-E`), `fecha`, `referencia` (the quote folio), `cliente`, `proyecto`, `entregables` (each with a status), `accesos` (service, owner/account, conditions), `responsabilidades_cliente`, `garantia`, `nota`. It reuses the quote's header, logo and PDF export, so both documents look the same.

## Promotion ad (`anuncio.json`)

Fields: `badge`, `aliado_logo` (optional, path to a partner PNG relative to `anuncio.json`), `titulo`, `precio`, `valor_real`, `incluye[]`, `datos[]` (text with `**highlight**`), `cta`, `letra_chica`, and `acento` (`"orgullo"` for the rainbow arch or `"marca"` for the brand greens).

## Requirements

- Python 3.11+ (standard library only).
- Google Chrome at the path in `CHROME` (top of each `generar.py`; default `C:\Program Files\Google\Chrome\Application\chrome.exe`).
- Internet access: fonts load from Google Fonts.
- Contact details in the templates must match `src/data/business.ts`.
