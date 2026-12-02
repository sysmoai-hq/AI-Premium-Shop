#!/usr/bin/env node
// Static HTML for the AI tools directory (/ai-tools, its categories and needs),
// plus their sitemap entries. The site serves missing paths as 404, so every
// directory address needs a real file. Prices come from the governed public
// projection of this build; titles and offer rules are shared with the app.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { directoryPageMeta } from "../src/lib/aiDirectorySeo.ts";
import { groupCatalog, offerRank, shopOffer, takaText } from "../src/lib/aiDirectoryShop.ts";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(APP, "dist/public");
const DATA = path.join(APP, "data/ai-directory");
const SITE = "https://aipremiumshop.com";
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

const meta = read(path.join(DATA, "meta.json"));
const index = read(path.join(DATA, "tools-index.json")).tools;
const map = read(path.join(DATA, "aips-map.json")).tools;
const catalog = groupCatalog(read(path.join(APP, "data/public-products.json")).products);
const informational = new Map(
  (read(path.join(APP, "data/informational-products.json")).products ?? []).map((p) => [p.slug, p.name]),
);
const offerFor = (slug) => shopOffer(map[slug], catalog, informational);
const forReaders = (tools) =>
  [...tools].sort(
    (a, b) => offerRank(offerFor(a.slug).kind, a.status === "closed") - offerRank(offerFor(b.slug).kind, b.status === "closed"),
  );

const templatePath = path.join(DIST, "index.html");
if (!fs.existsSync(templatePath)) throw new Error("[ai-directory] dist/public/index.html missing");
// Keep only site-level structured data (Organization, WebSite) from the homepage template.
// index.html can carry page-specific blocks such as the homepage FAQPage; a route built from the
// template must never inherit them, because structured data has to match what that page shows.
const SITE_LEVEL_LD = /"@type"\s*:\s*(?:\[\s*"Organization"|"Organization"|"WebSite")/;
const template = fs
  .readFileSync(templatePath, "utf8")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, (block) => (SITE_LEVEL_LD.test(block) ? block : ""));

const esc = (value) =>
  String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function replaceRootContents(html, body) {
  const openToken = '<div id="root">';
  const start = html.indexOf(openToken);
  if (start < 0) throw new Error("[ai-directory] root container missing from template");
  const tokens = /<div\b[^>]*>|<\/div\s*>/gi;
  tokens.lastIndex = start + openToken.length;
  let depth = 1;
  let match;
  while ((match = tokens.exec(html))) {
    depth += /^<\/div/i.test(match[0]) ? -1 : 1;
    if (depth === 0) {
      const end = match.index + match[0].length;
      return `${html.slice(0, start)}<div id="root"><div id="prerender-shell">${body}</div></div>${html.slice(end)}`;
    }
  }
  throw new Error("[ai-directory] could not find closing root container");
}

const written = [];
function write(page, body, jsonLd) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, open, close) => `${open}${esc(page.description)}${close}`)
    .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>(?:\r?\n)?/gi, "\n")
    .replace(/\s*<meta\s+property="og:(?:title|description|url)"\s+content="[^"]*"\s*\/?>(?:\r?\n)?/gi, "\n")
    // No Bangla twin exists for these addresses: drop index.html's homepage hreflang pair.
    .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n?/g, "");
  html = replaceRootContents(html, body);
  const ld = jsonLd.map((entry) => `<script type="application/ld+json">${JSON.stringify(entry).replace(/</g, "\\u003c")}</script>`);
  const head = `<link rel="canonical" href="${page.canonical}" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${page.canonical}" />
${ld.join("\n")}
</head>`;
  html = html.replace("</head>", () => head);
  const dir = path.join(DIST, page.path.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  written.push(page.path);
}

const crumbs = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, route], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${route}` })),
});
const collection = (page, items) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: page.heading,
  url: page.canonical,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.slice(0, 50).map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: item.url })),
  },
});
const breadcrumbHtml = (trail) =>
  `<nav aria-label="Breadcrumb">${trail.map(([name, route], i) => (i < trail.length - 1 ? `<a href="${route}">${esc(name)}</a>` : esc(name))).join(" › ")}</nav>`;
const list = (title, items) => (items.length ? `<h3>${title}</h3><ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : "");

function offerHtml(tool) {
  if (tool.status === "closed") return "<p>No longer available from the provider.</p>";
  const offer = offerFor(tool.slug);
  if (offer.kind === "priced") {
    return `<h3>AI Premium Shop plans</h3><ul>${offer.plans
      .map((plan) => `<li><a href="${plan.href}">${esc(plan.label)}</a>: ${takaText(plan.price)}</li>`)
      .join("")}</ul><p>Confirm the exact plan, access type and price before payment.</p>`;
  }
  const heading = { ask: "Price on request", service: "Setup service available", info: "Not currently offered", none: "Not in our catalog yet" }[offer.kind];
  const links = offer.links.map((link) => `<a href="${link.href}">${esc(link.label)}</a>`).join(", ");
  return `<p>${heading}${links ? `: ${links}` : ""}</p>`;
}

const HOME = ["Home", "/"];
const HUB = ["AI Tools Directory", "/ai-tools"];

// Hub
{
  const page = directoryPageMeta.hub(meta.toolCount, meta.categories.length, meta.needs.length);
  const body = `<main>
${breadcrumbHtml([HOME, HUB])}
<h1>AI Tools Directory</h1>
<p>${esc(page.description)}</p>
<h2>Start with what you need to do</h2>
${meta.groups
    .map((group) => `<h3>${esc(group.en)}</h3><ul>${meta.needs
      .filter((need) => need.group === group.key)
      .map((need) => `<li><a href="/ai-tools/need/${need.key}">${esc(need.en)}</a> (${need.count} tools)</li>`)
      .join("")}</ul>`)
    .join("\n")}
<h2>Browse by category</h2>
<ul>${meta.categories.map((c) => `<li><a href="/ai-tools/category/${c.key}">${esc(c.en)}</a> (${c.count} tools)</li>`).join("")}</ul>
<h2>Real tasks, step by step</h2>
${meta.sectors
    .map((sector) => `<h3>${esc(sector.en)}</h3><ul>${meta.tasks
      .filter((task) => task.sector === sector.key)
      .map((task) => `<li><strong>${esc(task.en)}.</strong> ${esc(task.how.en)} ${task.tools
        .map((slug) => `<a href="/ai-tools/category/${meta.taskTools[slug].category}#${slug}">${esc(meta.taskTools[slug].name)}</a>`)
        .join(", ")}</li>`)
      .join("")}</ul>`)
    .join("\n")}
<p><a href="/pricing">Compare all AI Premium Shop prices</a></p>
</main>`;
  write(page, body, [
    crumbs([HOME, HUB]),
    collection(page, meta.categories.map((c) => ({ name: c.en, url: `${SITE}/ai-tools/category/${c.key}` }))),
  ]);
}

// Categories: the one home of every tool's full record.
for (const category of meta.categories) {
  const page = directoryPageMeta.category(category.key, category.en, category.count);
  const tools = forReaders(read(path.join(DATA, "categories", `${category.key}.json`)).tools);
  const trail = [HOME, HUB, [category.en, page.path]];
  const body = `<main>
${breadcrumbHtml(trail)}
<h1>${esc(category.en)}</h1>
<p>${esc(page.description)}</p>
${tools
    .map((tool) => `<article id="${tool.slug}"><h2>${esc(tool.name)}</h2>
${tool.what.en ? `<p>${esc(tool.what.en)}</p>` : ""}
${list("Good for", tool.uses.en)}${list("Limits to know", tool.limits.en)}${offerHtml(tool)}
${tool.officialUrl ? `<p><a href="${esc(tool.officialUrl)}" rel="nofollow noopener noreferrer">Provider website</a></p>` : ""}</article>`)
    .join("\n")}
<h2>Other categories</h2>
<ul>${meta.categories.filter((c) => c.key !== category.key).map((c) => `<li><a href="/ai-tools/category/${c.key}">${esc(c.en)}</a></li>`).join("")}</ul>
</main>`;
  write(page, body, [crumbs(trail), collection(page, tools.map((t) => ({ name: t.name, url: `${page.canonical}#${t.slug}` })))]);
}

// Needs: short rows that lead to the full record.
for (const need of meta.needs) {
  const page = directoryPageMeta.need(need.key, need.en, need.count);
  const tools = forReaders(index.filter((tool) => tool.needs.includes(need.key)));
  const trail = [HOME, HUB, [need.en, page.path]];
  const body = `<main>
${breadcrumbHtml(trail)}
<h1>${esc(need.en)}</h1>
<p>${esc(page.description)}</p>
<ul>${tools
    .map((tool) => {
      const from = tool.status === "closed" ? null : offerFor(tool.slug).from;
      return `<li><a href="/ai-tools/category/${tool.category}">${esc(tool.name)}</a>${from == null ? "" : ` (from ${takaText(from)})`}: ${esc(tool.what.en)}</li>`;
    })
    .join("\n")}</ul>
<p><a href="/ai-tools">All needs and categories</a></p>
</main>`;
  write(page, body, [crumbs(trail), collection(page, tools.map((t) => ({ name: t.name, url: `${SITE}/ai-tools/category/${t.category}#${t.slug}` })))]);
}

// Sitemap
const sitemapPath = path.join(DIST, "sitemap.xml");
let xml = fs.readFileSync(sitemapPath, "utf8");
if (!xml.includes("</urlset>")) throw new Error("[ai-directory] malformed sitemap");
const entries = written
  .filter((route) => !xml.includes(`<loc>${SITE}${route}</loc>`))
  .map((route) => `  <url>\n    <loc>${SITE}${route}</loc>\n    <lastmod>${meta.updated}</lastmod>\n  </url>\n`);
xml = xml.replace(/<\/urlset>\s*$/, () => `${entries.join("")}</urlset>\n`);
fs.writeFileSync(sitemapPath, xml, "utf8");

const priced = Object.keys(map).filter((slug) => offerFor(slug).kind === "priced").length;
console.log(`[ai-directory] wrote ${written.length} pages (${meta.categories.length} categories, ${meta.needs.length} needs), ${meta.toolCount} tools, ${priced} with AI Premium Shop prices; sitemap +${entries.length}`);
