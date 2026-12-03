import { describe, expect, it } from "vitest";
import { defaultLocale, locales } from "../src/i18n/config";
import { findMissingPaths, format, useTranslations } from "../src/i18n/utils";

describe("findMissingPaths", () => {
  it("returns nothing when both shapes match", () => {
    expect(findMissingPaths({ a: "x", b: ["y"] }, { a: "z", b: ["w"] }, "")).toEqual([]);
  });

  it("reports a missing nested key with its full path", () => {
    expect(findMissingPaths({ hero: { title: "x", lead: "y" } }, { hero: { title: "x" } }, "")).toEqual([
      "hero.lead",
    ]);
  });

  it("reports arrays of different length", () => {
    expect(findMissingPaths({ items: ["a", "b"] }, { items: ["a"] }, "")).toEqual([
      "items (expected 2 items, found 1)",
    ]);
  });

  it("reports a value of the wrong shape", () => {
    expect(findMissingPaths({ faq: [] }, { faq: "none" }, "")).toEqual(["faq (expected an array)"]);
    expect(findMissingPaths({ meta: {} }, { meta: null }, "")).toEqual(["meta (expected an object)"]);
  });
});

describe("dictionaries", () => {
  it("every locale has the same shape as the default locale", () => {
    const reference = useTranslations(defaultLocale);
    for (const locale of locales) {
      expect(findMissingPaths(reference, useTranslations(locale), ""), locale).toEqual([]);
    }
  });
});

describe("format", () => {
  it("replaces known placeholders", () => {
    expect(format("{count} years", { count: 7 })).toBe("7 years");
  });

  it("leaves unknown placeholders untouched", () => {
    expect(format("{warantyDays} days", { warrantyDays: 30 })).toBe("{warantyDays} days");
  });
});
