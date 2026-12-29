import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import firebase from "../firebase.json";

// The Content-Security-Policy only allows files of the site itself and the
// analytics script that Cloudflare injects in production (ADR-0022). The dev
// server does not send it, so inline code would work locally and break in
// production: these tests catch it first.
const files = import.meta.glob("../src/**/*.astro", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;
const matching = (pattern: RegExp) =>
  Object.entries(files)
    .filter(([, source]) => pattern.test(source))
    .map(([path]) => path);

describe("Content-Security-Policy", () => {
  const everyPage = firebase.hosting.headers.find(({ source }) => source === "**");
  const policy = everyPage?.headers.find(({ key }) => key === "Content-Security-Policy")?.value ?? "";

  it("applies to every page and allows no inline code", () => {
    expect(policy).toContain("default-src 'self'");
    expect(policy).not.toMatch(/unsafe|\*/);
  });

  it("allows no other host than Cloudflare Web Analytics", () => {
    expect(policy.match(/https?:[^\s;]*/g)).toEqual(["https://static.cloudflareinsights.com"]);
  });

  it("scans the components", () => {
    expect(Object.keys(files).length).toBeGreaterThan(0);
  });

  it("no component has an inline script", () => {
    expect(matching(/<script[^>]*\sis:inline/)).toEqual([]);
  });

  it("no component uses inline styles or event handlers", () => {
    expect(matching(/\s(style=|define:vars=|on[a-z]+=["'{])/)).toEqual([]);
  });

  it("scripts and styles are never inlined by the build", () => {
    expect(readFileSync("astro.config.mjs", "utf8")).toContain("assetsInlineLimit: 0");
  });
});
