// Rules of the smoke check. Pure (no file access), so the tests can feed it
// small broken sites. `scripts/smoke.ts` runs it on `dist/`.
export interface Site {
  // Built HTML by path relative to the site root, e.g. "en/cv/index.html".
  pages: Map<string, string>;
  // Every built file, pages included.
  files: Set<string>;
  // Public origin, e.g. "https://gcatcode.com".
  origin: string;
  // hreflang values every indexable page must offer.
  hreflangs: string[];
}

const decodeEntities = (text: string) =>
  text
    .replace(/&#38;|&amp;/g, "&")
    .replace(/&#34;|&quot;/g, '"')
    .replace(/&#39;/g, "'");

// Astro always writes attribute values between double quotes.
const attribute = (tag: string, name: string) => {
  const value = tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
  return value === undefined ? undefined : decodeEntities(value);
};

const tagsOf = (html: string) => html.match(/<[a-z][a-z0-9]*(?:\s+[^\s=>]+(?:="[^"]*")?)*\s*\/?>/gi) ?? [];

// `data-*` attributes may carry templates that the browser fills, such as the
// "{count}" of the CV skills toggle.
const findPlaceholders = (html: string) => new Set(html.replace(/\sdata-[\w-]+="[^"]*"/g, "").match(/\{\w+\}/g) ?? []);

// URLs a tag asks the browser to open or load, plus the share images.
function urlsOf(tag: string): string[] {
  const property = attribute(tag, "property") ?? attribute(tag, "name");
  const srcset = attribute(tag, "srcset");
  return [
    attribute(tag, "href"),
    attribute(tag, "src"),
    ...(srcset ? srcset.split(",").map((candidate) => candidate.trim().split(/\s+/)[0]) : []),
    property === "og:image" || property === "twitter:image" ? attribute(tag, "content") : undefined,
  ].filter((url) => url !== undefined);
}

// Built file that Firebase Hosting serves for a path, if there is one.
function resolveFile(pathname: string, files: Set<string>): string | undefined {
  const path = decodeURIComponent(pathname).replace(/^\//, "");
  const directory = path === "" || path.endsWith("/") ? path : `${path}/`;
  return [path, `${directory}index.html`].find((candidate) => files.has(candidate));
}

// Returns one message per problem; an empty list means the site is fine.
export function checkSite({ pages, files, origin, hreflangs }: Site): string[] {
  const problems: string[] = [];
  const tagsByPage = new Map([...pages].map(([page, html]) => [page, tagsOf(html)]));
  const idsByPage = new Map(
    [...tagsByPage].map(([page, tags]) => [page, new Set(tags.map((tag) => attribute(tag, "id")))]),
  );

  for (const [page, html] of pages) {
    const tags = tagsByPage.get(page) ?? [];

    for (const placeholder of findPlaceholders(html)) problems.push(`${page}: unresolved placeholder ${placeholder}`);

    const base = new URL(page.replace(/index\.html$/, ""), `${origin}/`);
    for (const url of new Set(tags.flatMap(urlsOf))) {
      const target = URL.canParse(url, base) ? new URL(url, base) : undefined;
      if (!target) {
        problems.push(`${page}: invalid URL "${url}"`);
        continue;
      }
      if (target.origin !== origin) continue;
      const file = target.pathname === base.pathname ? page : resolveFile(target.pathname, files);
      const anchor = decodeURIComponent(target.hash.slice(1));
      if (!file) problems.push(`${page}: broken link "${url}"`);
      else if (anchor && !idsByPage.get(file)?.has(anchor)) problems.push(`${page}: missing anchor "${url}"`);
    }

    // Pages kept out of search engines (the 404) have no alternates on purpose.
    const noindex = tags.some((tag) => attribute(tag, "name") === "robots" && attribute(tag, "content") === "noindex");
    if (noindex) continue;
    const offered = new Set(
      tags.filter((tag) => attribute(tag, "rel") === "alternate").map((tag) => attribute(tag, "hreflang")),
    );
    for (const hreflang of hreflangs) {
      if (!offered.has(hreflang)) problems.push(`${page}: missing hreflang "${hreflang}"`);
    }
  }
  return problems;
}
