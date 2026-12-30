#!/usr/bin/env node
// Puts a real WhatsApp link and the main navigation at the top of every
// prerendered page body (#prerender-shell), so a visitor without JavaScript can
// still order and move around (audit finding F-016: 13 of 14 templates had no
// WhatsApp link in the served HTML).
//
// The shell is hidden for browsers that run JavaScript (`html.js
// #prerender-shell { display: none }`, see docs/performance/page-load-flash.md),
// so this changes nothing for them. It is what search engines that read the raw
// HTML, no-JS visitors and the "page did not load" fallback show.
//
// Wording and link target are the ones the site already uses: the footer's
// prefilled message and the mobile menu's "Confirm current details" label.
// Pages written in Bangla are skipped: their labels need a native reader.
// Restricted informational pages get the navigation only (no direct order link).
//
// An English page that has a Bangla version (src/lib/hreflang-pairs.json, the
// table behind the hreflang tags) also gets one link to that version. Before
// this, no English page linked its Bangla page in the served HTML, so a reader
// of the raw HTML reached the Bangla pages from the sitemap only.
//
// Runs after all prerender/sanitize steps. Ends with a check that fails the
// build if a non-Bangla shell is left without the link or the navigation, or an
// English page without the link to its Bangla version.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(APP, "dist/public");
const PAIRS = JSON.parse(readFileSync(join(APP, "src/lib/hreflang-pairs.json"), "utf8"));

export const WHATSAPP_HREF =
  "https://wa.me/8801865385348?text=Hi%2C%20please%20help%20me%20confirm%20the%20current%20details%20for%20an%20AI%20tool%20before%20payment.";
export const NAV_LINKS = [
  ["/", "Home"],
  ["/products", "Products"],
  ["/ai-tools", "AI Directory"],
  ["/services", "Services"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
  ["/support", "Support"],
  ["/how-to-order", "How to order"],
];
const SHELL_OPEN = '<div id="prerender-shell">';
const NAV_MARK = "data-nojs-nav";
const ORDER_MARK = "data-nojs-order";
const LANG_MARK = "data-nojs-lang";
// "Read in Bangla". The app shows the same words (src/components/BanglaVersionLink.tsx).
export const BANGLA_LABEL = "বাংলায় পড়ুন";
const BENGALI = /[ঀ-৿]/g;
const LATIN = /[A-Za-z]/g;

// Informational pages for providers whose resale is blocked must not carry a direct
// order link (audit-informational-routes.mjs enforces it): they get the navigation only.
export const isRestricted = (shellText) =>
  /No current purchasable AI Premium Shop plan is published|does not represent an offer for sale/i.test(shellText);

const navBlock = () =>
  `<nav aria-label="Main" ${NAV_MARK}>${NAV_LINKS.map(([href, label]) => `<a href="${href}">${label}</a>`).join(" · ")}</nav>`;
const orderBlock = () => `<p ${ORDER_MARK}><a href="${WHATSAPP_HREF}">Confirm current details on WhatsApp</a></p>`;
const langBlock = (banglaHref) =>
  banglaHref ? `<p ${LANG_MARK}><a href="${banglaHref}" hreflang="bn-BD" lang="bn">${BANGLA_LABEL}</a></p>` : "";
export const nojsBlock = (restricted = false, banglaHref = null) =>
  navBlock() + langBlock(banglaHref) + (restricted ? "" : orderBlock());

// The route a built file is served at: product/x/index.html -> /product/x.
export const routeOf = (relPath) =>
  "/" + relPath.replace(/\\/g, "/").replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
const fileOf = (route) => join(DIST, route === "/" ? "" : route.slice(1), "index.html");

// The Bangla version of an English page, or null. Same rule as banglaVersionOf()
// in src/lib/hreflang.ts, which the app uses for the link a visitor sees.
export const banglaVersionOf = (route, pairs = PAIRS) =>
  route === "/bn" || route.endsWith("-bn") ? null : pairs[route] ?? null;

// A page is "Bangla" when most of its letters are Bengali. An English page that
// carries a Bangla paragraph (some product pages do) still counts as English.
export function isBangla(shellText) {
  const text = shellText.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " ");
  const bengali = (text.match(BENGALI) ?? []).length;
  const latin = (text.match(LATIN) ?? []).length;
  return bengali >= 20 && bengali / (bengali + latin) > 0.4;
}

/** Returns the page with the block added, or null when the page is left alone. */
export function inject(html, banglaHref = null) {
  const at = html.indexOf(SHELL_OPEN);
  if (at === -1) return null;
  const start = at + SHELL_OPEN.length;
  if (html.includes(NAV_MARK)) return null;
  const bodyAt = html.indexOf("</body>");
  const shellText = html.slice(start, bodyAt === -1 ? undefined : bodyAt);
  if (isBangla(shellText)) return null;
  // Inside the page's own <main> when it opens the shell, so the block gets the same
  // width, padding and link colour as the rest of the text; otherwise at the top.
  const main = /^\s*<main\b[^>]*>/.exec(html.slice(start));
  const at2 = start + (main ? main[0].length : 0);
  return html.slice(0, at2) + nojsBlock(isRestricted(shellText), banglaHref) + html.slice(at2);
}

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "__preview") continue; // noindex previews keep their own shell
      yield* htmlFiles(full);
    } else if (name.endsWith(".html")) yield full;
  }
}

function main() {
  let changed = 0;
  let skipped = 0;
  const missing = [];
  for (const file of htmlFiles(DIST)) {
    const html = readFileSync(file, "utf8");
    if (!html.includes(SHELL_OPEN)) continue;
    const next = inject(html, banglaVersionOf(routeOf(relative(DIST, file))));
    if (next) {
      writeFileSync(file, next, "utf8");
      changed += 1;
    } else skipped += 1;
  }
  // Check: every non-Bangla shell must now carry the navigation and an order link.
  let checked = 0;
  for (const file of htmlFiles(DIST)) {
    const html = readFileSync(file, "utf8");
    const at = html.indexOf(SHELL_OPEN);
    if (at === -1) continue;
    const shell = html.slice(at);
    if (isBangla(shell)) continue;
    checked += 1;
    const hasWa = isRestricted(shell) || /<a\s[^>]*href="https:\/\/wa\.me\/8801865385348[^"]*"/.test(shell);
    const hasNav = shell.includes(NAV_MARK) || /<nav\b/.test(shell);
    if (!hasWa || !hasNav) missing.push(`${relative(DIST, file)} (${hasWa ? "" : "no WhatsApp link"}${!hasWa && !hasNav ? ", " : ""}${hasNav ? "" : "no navigation"})`);
  }
  if (missing.length) {
    console.error(`[nojs-actions] FAIL: ${missing.length} page(s) without a working order link or navigation:\n  ${missing.slice(0, 20).join("\n  ")}`);
    process.exit(1);
  }
  // Check: every English page that has a Bangla version links to it, and that version was built.
  const unlinked = [];
  let linked = 0;
  for (const route of Object.keys(PAIRS)) {
    const bangla = banglaVersionOf(route);
    if (!bangla) continue;
    const file = fileOf(route);
    if (!existsSync(fileOf(bangla))) unlinked.push(`${route} (its Bangla version ${bangla} was not built)`);
    else if (!existsSync(file) || !readFileSync(file, "utf8").includes(langBlock(bangla))) unlinked.push(`${route} (no link to ${bangla})`);
    else linked += 1;
  }
  if (unlinked.length) {
    console.error(`[nojs-actions] FAIL: ${unlinked.length} English page(s) without a link to their Bangla version:\n  ${unlinked.slice(0, 20).join("\n  ")}`);
    process.exit(1);
  }
  console.log(`[nojs-actions] PASS: block added to ${changed} pages, ${skipped} left alone (already present or Bangla); ${checked} non-Bangla shells all have a WhatsApp link and navigation; ${linked} English pages link their Bangla version`);
}

if (process.argv[1]?.endsWith("inject-nojs-actions.mjs")) main();
