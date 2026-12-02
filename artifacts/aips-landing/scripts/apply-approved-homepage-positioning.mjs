#!/usr/bin/env node
// Home page wording guard (source side).
//
// History: this script used to rewrite phrases inside src/pages/HomeV2.tsx at build time and aborted when a
// phrase was missing (audit finding F-009). The approved wording now lives in the source files themselves, so
// there is nothing left to replace. The script stays in the build order as a fail-closed check: the retired plan
// type, internal policy sentences and maintainer notes must not come back into the home page sources or into the
// generated home view. Owner decisions D4 and D6, 2026-12-02.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

// Phrases to rewrite in HomeV2.tsx. Empty on purpose: the source is the approved text.
const replacements = [];

const homeFile = path.join(APP, "src/pages/HomeV2.tsx");
let source = fs.readFileSync(homeFile, "utf8");
for (const [from, to] of replacements) {
  if (!source.includes(from)) {
    throw new Error(`[homepage-positioning] expected source phrase is missing: ${from}`);
  }
  source = source.replaceAll(from, to);
}
if (replacements.length) fs.writeFileSync(homeFile, source, "utf8");

const componentDir = path.join(APP, "src/components/homepage");
const GENERATED = path.join(APP, "src/generated/homepageV2.ts");
const guarded = [
  homeFile,
  GENERATED,
  ...fs.readdirSync(componentDir).filter((name) => name.endsWith(".tsx")).map((name) => path.join(componentDir, name)),
];

// The generated view also carries catalog product names (protected data, for example "ChatGPT Business — Team /
// Workspace Access"), so the label check applies to the hand-written sources only.
const FORBIDDEN = [
  [/\bshared\b/i, "retired plan type word"],
  [/Team\s*\/\s*Workspace/i, "unapproved replacement label", { sourcesOnly: true }],
  [/CEO-attested|Owner-attested/i, "internal trust wording"],
  [/governed public projection/i, "maintainer note shown as copy"],
  [/first-class buying fact/i, "maintainer note shown as copy"],
];

const problems = [];
for (const file of guarded) {
  const text = fs.readFileSync(file, "utf8");
  for (const [pattern, why, options] of FORBIDDEN) {
    if (options?.sourcesOnly && file === GENERATED) continue;
    const match = pattern.exec(text);
    if (match) problems.push(`${path.relative(APP, file)}: "${match[0]}" (${why})`);
  }
}
if (problems.length) {
  throw new Error(`[homepage-positioning] forbidden home page wording found:\n  ${problems.join("\n  ")}`);
}

console.log(`[homepage-positioning] ${replacements.length} rewrites, ${guarded.length} home sources clean`);
