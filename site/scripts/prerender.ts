// Runs after both Vite builds and writes one finished HTML file per page into dist.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import type { Page } from "../src/pages.tsx";

const SITE_URL = "https://pkgsnitch.benedikt-pkr.info";
const dist = new URL("../dist/", import.meta.url);
const { pages } = (await import(new URL("../.ssr/pages.js", import.meta.url).href)) as { pages: Page[] };

const template = readFileSync(new URL("index.html", dist), "utf8");
const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

// The two fonts that are visible first.
const preloads = readdirSync(new URL("assets/", dist))
  .filter((file) => /^funnel-(?:display|sans)-latin-wght-normal-.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`);
if (preloads.length !== 2) throw new Error("Font files not found");

function fill(html: string, placeholder: string, value: string): string {
  if (!html.includes(placeholder)) throw new Error(`Placeholder ${placeholder} is missing`);
  return html.replace(placeholder, () => value);
}

for (const page of pages) {
  const head = page.path
    ? [
        `<link rel="canonical" href="${SITE_URL}${page.path}" />`,
        ...Object.entries(page.translations ?? {}).map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${SITE_URL}${path}" />`),
        `<meta property="og:type" content="${page.translations ? "article" : "website"}" />`,
        `<meta property="og:url" content="${SITE_URL}${page.path}" />`,
        `<meta property="og:title" content="${escape(page.title)}" />`,
        `<meta property="og:description" content="${escape(page.description)}" />`,
        `<meta property="og:image" content="${SITE_URL}/${page.image ?? "og.png"}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
      ]
    : [`<meta name="robots" content="noindex" />`];

  let html = fill(template, "%title%", escape(page.title));
  html = fill(html, "%description%", escape(page.description));
  html = fill(html, "<!--page-head-->", [...head, ...preloads].join("\n    "));
  html = fill(html, "<!--page-->", page.html);
  if (page.lang) html = fill(html, '<html lang="en">', `<html lang="${page.lang}">`);
  if (!page.interactive) html = html.replace(/\s*<(?:script type="module"|link rel="modulepreload")[^>]*>(?:<\/script>)?/g, "");
  const target = new URL(page.file, dist);
  mkdirSync(new URL(".", target), { recursive: true });
  writeFileSync(target, html);
  console.log(`${page.file} (${Math.round(html.length / 1024)} KB)`);
}
