// Fails the build when a prerendered page carries more than one FAQPage or more than one Product node.
// Google treats duplicate FAQPage/Product items on one URL as an error in rich results.
// The rendered (after React) side is covered by tests/e2e/structured-data-uniqueness.spec.ts.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), "../dist/public");
const LIMITED = ["FAQPage", "Product"];

const types = (node) => [].concat(node?.["@type"] ?? []).map(String);
function nodes(value) {
  return [].concat(value).flatMap((node) => (node && typeof node === "object" ? [node, ...(Array.isArray(node["@graph"]) ? nodes(node["@graph"]) : [])] : []));
}

const pages = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) pages.push(full);
  }
})(DIST);

const problems = [];
for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  const counts = Object.fromEntries(LIMITED.map((type) => [type, 0]));
  for (const match of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(match[1]); } catch { continue; } // invalid JSON-LD is reported by audit-structured-data-parity
    for (const node of nodes(data)) for (const type of LIMITED) if (types(node).includes(type)) counts[type] += 1;
  }
  for (const type of LIMITED) if (counts[type] > 1) problems.push(`${path.relative(DIST, file)}: ${counts[type]} ${type} nodes (max 1)`);
}

if (problems.length) {
  console.error(`[structured-data-uniqueness] ${problems.length} problem(s):\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`[structured-data-uniqueness] OK: ${pages.length} prerendered pages carry at most one FAQPage and one Product node`);
