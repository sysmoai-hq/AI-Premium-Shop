#!/usr/bin/env node
// Home page wording guard (built output side).
//
// History: this script used to patch one phrase in the built home pages and aborted when the phrase was
// missing. The static text now comes from scripts/prerender-homepage-v2-preview.mjs already worded correctly,
// so this script only fails the build when forbidden wording appears in the built home pages.
// Owner decisions D4 and D6, 2026-12-02.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const files = [
  path.join(APP, "dist/public/index.html"),
  path.join(APP, "dist/public/__preview/homepage-v2/index.html"),
];

const FORBIDDEN = [
  [/\bshared\b/i, "retired plan type word"],
  [/Team\s*\/\s*Workspace/i, "unapproved replacement label"],
  [/CEO-attested|Owner-attested/i, "internal trust wording"],
  [/governed public projection/i, "maintainer note shown as copy"],
  [/first-class buying fact/i, "maintainer note shown as copy"],
];

for (const file of files) {
  if (!fs.existsSync(file)) throw new Error(`[homepage-positioning-static] missing built homepage: ${file}`);
  // HTML comments are developer notes in the page template, not text a visitor reads.
  const html = fs.readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  for (const [pattern, why] of FORBIDDEN) {
    const match = pattern.exec(html);
    if (match) throw new Error(`[homepage-positioning-static] "${match[0]}" (${why}) found in ${file}`);
  }
}

console.log(`[homepage-positioning-static] ${files.length} homepage artifact(s) clean`);
