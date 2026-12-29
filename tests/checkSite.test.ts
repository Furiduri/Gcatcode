import { describe, expect, it } from "vitest";
import { checkSite } from "../scripts/checkSite";

const origin = "https://example.com";
const alternates =
  '<link rel="alternate" hreflang="es" href="https://example.com/"><link rel="alternate" hreflang="en" href="https://example.com/en/">';

const check = (body: string, head = alternates) =>
  checkSite({
    pages: new Map([
      ["index.html", `${head}<main id="top">${body}</main>`],
      ["en/index.html", `${alternates}<h2 id="faq"></h2>`],
    ]),
    files: new Set(["index.html", "en/index.html", "logo.svg"]),
    origin,
    hreflangs: ["es", "en"],
  });

describe("checkSite", () => {
  it("accepts a site where everything resolves", () => {
    const links =
      '<a href="/en/#faq"></a><a href="#top"></a><a href="/en"></a><a href="https://other.com/x"></a><a href="mailto:a@b.co"></a>';
    expect(check(`${links}<img src="/logo.svg" srcset="/logo.svg 1x, /logo.svg 2x">`)).toEqual([]);
  });

  it("reports an unresolved placeholder in text and attributes, not in data attributes", () => {
    expect(check('{warantyDays}<img alt="{name}"><p data-label="{count}">')).toEqual([
      "index.html: unresolved placeholder {warantyDays}",
      "index.html: unresolved placeholder {name}",
    ]);
  });

  it.each([
    '<a href="/nope/"></a>',
    '<a class="x" href="https://example.com/nope/"></a>',
    '<img src="/nope/">',
    '<img srcset="/logo.svg 1x, /nope/ 2x">',
    '<meta property="og:image" content="https://example.com/nope/">',
  ])("reports a broken link in %s", (tag) => {
    expect(check(tag)).toEqual([expect.stringMatching(/^index\.html: broken link ".*\/nope\/"$/)]);
  });

  it("reports an anchor missing in the same page or in another one", () => {
    expect(check('<a href="#faq"></a><a href="/en/#top"></a>')).toEqual([
      'index.html: missing anchor "#faq"',
      'index.html: missing anchor "/en/#top"',
    ]);
  });

  it("reports a missing hreflang, except in pages that are not indexed", () => {
    expect(check("", "")).toEqual(['index.html: missing hreflang "es"', 'index.html: missing hreflang "en"']);
    expect(check("", '<meta name="robots" content="noindex">')).toEqual([]);
  });
});
