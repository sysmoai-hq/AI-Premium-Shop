// Fails the build when a page's FAQPage structured data contains a question that the page does not show.
// Structured data must match visible content; this also stops one route inheriting another route's markup.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), "../dist/public");
const norm = (text) => text.replace(/&amp;/g, "&").replace(/&#39;|&apos;|\u2019/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
const visible = (html) => norm(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
const pages = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === "index.html") pages.push(full);
  }
})(DIST);

const problems = [];
for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  const text = visible(html);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(match[1]); } catch { problems.push(`${path.relative(DIST, file)}: invalid JSON-LD`); continue; }
    for (const node of [].concat(data)) {
      if (node?.["@type"] !== "FAQPage") continue;
      for (const item of node.mainEntity ?? []) {
        if (!text.includes(norm(String(item.name ?? "")))) problems.push(`${path.relative(DIST, file)}: FAQ question not visible on the page: "${item.name}"`);
      }
    }
  }
}
if (problems.length) {
  console.error(`[structured-data-parity] FAIL: ${problems.length} problem(s)`);
  for (const line of problems.slice(0, 40)) console.error("  " + line);
  process.exit(1);
}
console.log(`[structured-data-parity] PASS: ${pages.length} pages checked; every FAQPage question is visible on its page`);
