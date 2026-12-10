// Single source for prices and terms used in GCatcode social images.
// Values are read from the website repo (src/data/business.ts) so a price change
// there flows into every regenerated image. Slides reference them as [[token]].
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SOURCE = fileURLToPath(new URL("../../src/data/business.ts", import.meta.url));

// token -> business.ts key. Keep in sync with the "Piezas con precios" table in
// the vault note lineamientos-marca-redes.
const MAP = {
  staticFrom: "staticFromMxn",         // web page price, e.g. 7,000
  staticExtraPage: "staticExtraPageMxn", // extra page, e.g. 1,000
  staticDeposit: "staticDepositPercent", // web page deposit %
  rate: "hourlyRateMxn",               // advisory per hour
  attendees: "advisoryMaxAttendees",   // advisory group size
  deposit: "depositPercent",           // first module deposit %
  minutes: "freeCallMinutes",          // free call length
  warrantyDays: "warrantyDays",
  cycleWeeks: "cycleWeeks",
  cycleDays: "cycleBusinessDays",
};

// Last known values (2026-11-08), used only if the repo is not available.
const FALLBACK = {
  staticFromMxn: 7000, staticExtraPageMxn: 1000, staticDepositPercent: 50, hourlyRateMxn: 500,
  advisoryMaxAttendees: 3, depositPercent: 25, freeCallMinutes: 30, warrantyDays: 30,
  cycleWeeks: 2, cycleBusinessDays: 10,
};

function load() {
  if (!existsSync(SOURCE)) {
    console.warn(`precios: ${SOURCE} not found, using fallback values`);
    return FALLBACK;
  }
  const src = readFileSync(SOURCE, "utf8");
  const values = {};
  for (const key of Object.values(MAP)) {
    const m = src.match(new RegExp(`\\b${key}:\\s*(\\d+)`));
    if (!m) throw new Error(`precios: ${key} not found in ${SOURCE}`);
    values[key] = Number(m[1]);
  }
  return values;
}

const raw = load();
export const P = Object.fromEntries(
  Object.entries(MAP).map(([token, key]) => [token, raw[key].toLocaleString("en-US")]),
);

// Promotions are not in business.ts (each one defines its own terms, ADR-0017),
// so their percent and deadline live here, once, for every generator.
export const BUEN_FIN = { percent: 30, until: "5 de enero", untilFull: "5 de enero de 2027" };

// Discounted price derived from a base token, so it follows business.ts.
export const discount = (token, percent) => {
  const base = Number(P[token].replace(/,/g, ""));
  const price = Math.round((base * (100 - percent)) / 100);
  return { price: price.toLocaleString("en-US"), saving: (base - price).toLocaleString("en-US") };
};

// Replaces every [[token]] in the HTML; an unknown token is an error, never silent.
export const fill = (html) => html.replace(/\[\[(\w+)\]\]/g, (_, k) => {
  if (!(k in P)) throw new Error(`precios: unknown token [[${k}]]`);
  return P[k];
});
