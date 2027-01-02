// Checks the built site, _site/: what a search engine or a shared link reads, links that lead nowhere, and what the
// Content-Security-Policy would block. Run by `npm run check`, after the build.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "_site";
const ORIGIN = "https://armcade.dev";
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

const errors = [];
const text = (html) =>
  html.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const first = (html, pattern) => (pattern.exec(html) ? text(pattern.exec(html)[1]) : undefined);

// pages: each HTML file by its address, as Cloudflare serves it: blog/x.html at /blog/x.
const pages = new Map();
for (const file of readdirSync(ROOT, { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(join(ROOT, file), "utf8");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  pages.set(`/${file.replace(/(^index)?\.html$/, "")}`, { html, ids: new Set(ids), count: ids.length });
}

const isFile = (path) => existsSync(join(ROOT, path)) && statSync(join(ROOT, path)).isFile();

// checkLink reports an address of this site, with its anchor, that is neither a page nor a file.
function checkLink(from, href) {
  const url = new URL(href, ORIGIN + from);
  if (url.origin !== ORIGIN) return;
  const page = pages.get(url.pathname);
  if (!page && !isFile(url.pathname)) errors.push(`${from}: ${href} does not exist`);
  else if (page && url.hash && !page.ids.has(decodeURIComponent(url.hash.slice(1)))) {
    errors.push(`${from}: ${href} has no such anchor`);
  }
}

const sitemap = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
const feed = readFileSync(join(ROOT, "feed.xml"), "utf8");
const seen = { title: new Map(), description: new Map() };

for (const [path, { html, ids, count }] of pages) {
  const error = (message) => errors.push(`${path}: ${message}`);

  if (count !== ids.size) error("an id is repeated");
  for (const [, attributes] of html.matchAll(/<script([^>]*)>/g)) {
    if (!/\ssrc="/.test(attributes) && !attributes.includes("application/ld+json")) error("inline script");
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json);
    } catch (e) {
      error(`JSON-LD: ${e.message}`);
    }
  }
  // A <use> that names a page, even this one, is another document to the browser, which draws nothing.
  if (/<use\s[^>]*href="[^#]/.test(html)) error("a <use> that is not of this page");
  if (/<style|\sstyle="/.test(html)) error("inline style");
  for (const [, href] of html.matchAll(/\s(?:href|src|poster|srcset)="([^"]+)"/g)) checkLink(path, text(href));

  if (path === "/404") continue;
  if ([...html.matchAll(/<h1[\s>]/g)].length !== 1) error("needs one h1");
  const meta = {
    title: first(html, /<title>([^<]*)<\/title>/),
    description: first(html, /<meta name="description" content="([^"]*)"/),
  };
  for (const [name, max] of [["title", TITLE_MAX], ["description", DESCRIPTION_MAX]]) {
    const value = meta[name];
    if (!value) error(`no ${name}`);
    else if (value.length > max) error(`${name} of ${value.length} characters, over ${max}`);
    if (seen[name].has(value)) error(`same ${name} as ${seen[name].get(value)}`);
    seen[name].set(value, path);
  }
  const address = ORIGIN + path;
  if (first(html, /<link rel="canonical" href="([^"]*)"/) !== address) error(`canonical is not ${address}`);
  const card = first(html, /<meta property="og:image" content="([^"]*)"/);
  if (!card) error("no og:image");
  else checkLink(path, card);
  if (!sitemap.includes(`<loc>${address}</loc>`)) error("not in sitemap.xml");
  if (path.startsWith("/blog/") && !feed.includes(`<id>${address}</id>`)) error("not in feed.xml");
}

for (const [, address] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) checkLink("/sitemap.xml", address);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${pages.size} pages checked`);
