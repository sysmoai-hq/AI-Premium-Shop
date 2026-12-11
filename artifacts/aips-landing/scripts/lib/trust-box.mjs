// Static HTML for the "কেন AI Premium Shop" box, from the same data/trust-box.json the React component reads.
// Used by the prerender scripts so crawlers and readers without JavaScript see the box too.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function loadTrustBox() {
  return JSON.parse(fs.readFileSync(path.join(APP, "data/trust-box.json"), "utf8"));
}

export function trustBoxHtml(box = loadTrustBox()) {
  const items = box.items
    .map((item) => `<li data-trust-item="${esc(item.id)}"><h3>${esc(item.heading)}</h3><p>${esc(item.text)}</p>${item.link ? `<p><a href="${esc(item.link.href)}">${esc(item.link.label)}</a></p>` : ""}</li>`)
    .join("");
  return `<section lang="bn" data-testid="why-shop-trust-box"><h2>${esc(box.title)}</h2><ul>${items}</ul><p><a href="${esc(box.referral.href)}">${esc(box.referral.label)}</a></p></section>`;
}
