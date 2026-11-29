#!/usr/bin/env node
// Fail-closed checks on the exported AI tools directory (data/ai-directory/).
// The export is regenerated often, so a bad one must stop the build, not ship.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(APP, "data/ai-directory");
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const errors = [];
const fail = (message) => errors.push(message);

const meta = read(path.join(DATA, "meta.json"));
const index = read(path.join(DATA, "tools-index.json")).tools;
const map = read(path.join(DATA, "aips-map.json"));
const catalog = read(path.join(APP, "data/products.json")).products;
const products = new Set(catalog.map((p) => p.slug));
// Sold only as setup help: must never be listed as if the shop sold the subscription itself.
const setupOnly = new Set(
  [...products].filter((slug) => catalog.filter((p) => p.slug === slug).every((p) => String(p.accessType).toLowerCase() === "service")),
);
const files = fs.readdirSync(path.join(DATA, "categories")).filter((f) => f.endsWith(".json"));

const bySlug = new Map(index.map((tool) => [tool.slug, tool]));
if (bySlug.size !== index.length) fail("tools-index.json repeats a tool");
if (index.length !== meta.toolCount) fail(`meta says ${meta.toolCount} tools, index has ${index.length}`);

const categoryKeys = new Set(meta.categories.map((c) => c.key));
const needKeys = new Set(meta.needs.map((n) => n.key));
if (files.length !== categoryKeys.size) fail(`${files.length} category files for ${categoryKeys.size} categories`);

const seen = new Set();
const records = [];
for (const category of meta.categories) {
  const file = path.join(DATA, "categories", `${category.key}.json`);
  if (!fs.existsSync(file)) { fail(`missing category file ${category.key}`); continue; }
  const tools = read(file).tools;
  if (tools.length !== category.count) fail(`${category.key}: meta says ${category.count}, file has ${tools.length}`);
  for (const tool of tools) {
    if (seen.has(tool.slug)) fail(`${tool.slug} is in two categories`);
    seen.add(tool.slug);
    records.push(tool);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tool.slug)) fail(`bad tool address ${tool.slug}`);
    if (bySlug.get(tool.slug)?.category !== category.key) fail(`${tool.slug}: index and category file disagree`);
    if (tool.officialUrl && !tool.officialUrl.startsWith("https://")) fail(`${tool.slug}: website is not https`);
    for (const need of tool.needs) if (!needKeys.has(need)) fail(`${tool.slug}: unknown need ${need}`);
    for (const key of Object.keys(tool)) if (/price|bdt|usd|plans/i.test(key)) fail(`${tool.slug}: price field "${key}" must not be exported`);
  }
}
if (seen.size !== bySlug.size) fail(`category files hold ${seen.size} tools, index holds ${bySlug.size}`);
for (const need of meta.needs) {
  const count = index.filter((tool) => tool.needs.includes(need.key)).length;
  if (count !== need.count) fail(`need ${need.key}: meta says ${need.count}, found ${count}`);
}
for (const task of meta.tasks) {
  for (const slug of task.tools) {
    if (!bySlug.has(slug) || meta.taskTools[slug]?.category !== bySlug.get(slug).category) fail(`task ${task.id}: bad tool ${slug}`);
  }
}

// Which AI Premium Shop pages belong to which tool.
if (map.business_id !== "aips") fail("aips-map.json belongs to another business");
for (const [slug, entry] of Object.entries(map.tools)) {
  const tool = bySlug.get(slug);
  if (!tool) { fail(`map: unknown tool ${slug}`); continue; }
  if (entry.category !== tool.category) fail(`map: ${slug} category differs`);
  if (entry.closed !== (tool.status === "closed")) fail(`map: ${slug} closed flag differs`);
  for (const family of [...(entry.plan ?? []), ...(entry.service ?? [])]) {
    if (!products.has(family)) fail(`map: ${slug} points at a product that does not exist: ${family}`);
  }
  for (const family of entry.plan ?? []) {
    if (setupOnly.has(family)) fail(`map: ${slug} lists the setup service ${family} as a subscription plan`);
  }
}

// Claims this site does not publish: provider prices, authorization wording, other brands.
const text = [meta, index, records].map((value) => JSON.stringify(value)).join("\n");
const banned = {
  "currency amount": /[$৳€£¥]\s?\d|\b(?:USD|BDT|EUR)\b|[০-৯\d]\s*টাকা|ডলার/i,
  "authorization claim": /\bofficial (?:partner|reseller|provider|seller)\b/i,
  "other business": /saveonsub|softsuper|aipremium\.tools|aiteampremium|sysmoai/i,
  "placeholder": /\blorem ipsum\b|\bcoming soon\b|\bTODO\b|\b404\b|\bpage not found\b/i,
  "absolute safety claim": /\b(?:100% safe|zero risk|guaranteed permanent)\b/i,
};
for (const [name, pattern] of Object.entries(banned)) {
  const match = text.match(pattern);
  if (match) fail(`${name} in the directory data: "${text.slice(Math.max(0, match.index - 60), match.index + 60)}"`);
}

if (errors.length) {
  console.error(`[ai-directory] ${errors.length} problem(s):`);
  for (const error of errors.slice(0, 40)) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`[ai-directory] data OK: ${meta.toolCount} tools, ${meta.categories.length} categories, ${meta.needs.length} needs, ${meta.tasks.length} tasks, ${Object.keys(map.tools).length} tools linked to products`);
