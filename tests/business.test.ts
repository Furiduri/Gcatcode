import { describe, expect, it } from "vitest";
import { business, businessPlaceholders, termsDurations } from "../src/data/business";
import { locales } from "../src/i18n/config";
import { formatDate, formatDeep, formatDurations, useTranslations } from "../src/i18n/utils";

describe("published prices (ADR-0017)", () => {
  it("keep their value", () => {
    expect(business.staticFromMxn).toBe(7000);
    expect(business.staticExtraPageMxn).toBe(1000);
  });
});

describe("formatDate", () => {
  it("writes the date in each language, without shifting the day", () => {
    expect(formatDate("2026-10-28", "es")).toBe("28 de octubre de 2026");
    expect(formatDate("2026-10-28", "en")).toBe("October 28, 2026");
  });
});

describe("formatDurations", () => {
  const durations = { one: { value: 1, unit: "hour" }, two: { value: 2, unit: "hour" } } as const;

  it("uses the unit and plural of each language", () => {
    expect(formatDurations(durations, "es")).toEqual({ one: "1 hora", two: "2 horas" });
    expect(formatDurations(durations, "en")).toEqual({ one: "1 hour", two: "2 hours" });
  });
});

describe("legal pages", () => {
  it.each(locales)("leave no placeholder unresolved in %s", (locale) => {
    const { terms, privacy } = useTranslations(locale).legal;
    const values = { ...businessPlaceholders, ...formatDurations(termsDurations, locale) };
    const text = JSON.stringify([formatDeep(terms, values), formatDeep(privacy, businessPlaceholders)]);
    expect(text.match(/\{\w+\}/g)).toBeNull();
  });
});
