#!/usr/bin/env node
// Fills image slots in the built pages (audit findings F-022, F-046).
//
// The images themselves are made by a person (briefs: design/ASSET-BRIEFS.md of
// the audit delivery). This script only wires them in, and does NOTHING while a
// slot is empty: pages keep the default share image and carry no `image`
// property, exactly as before.
//
// A slot is filled by an APPROVED asset in data/media/manifest.json (the existing
// registry already checks origin, hash, licence, approver, size and alt text)
// plus a link whose entityType, entityKey and placement match a slot declared in
// data/media/slots.json. Then, for every built page that the slot covers:
//   - og:image and twitter:image point to the asset (and og:image:width/height/alt
//     are added),
//   - the Product JSON-LD gets `image`.
// Share previews do not reliably take AVIF, so share slots need JPEG, PNG or WebP.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(APP, "dist/public");
const SHARE_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const SLOT_KINDS = { header: new Set(["CATEGORY_HERO", "PRODUCT_HERO"]), hero: new Set(["PRODUCT_HERO"]), share: new Set(["OG_IMAGE"]) };
const FORBIDDEN_TEXT = /\{\{|\}\}|BDT\s*_{2,}/;

/** Index of filled slots: Map("entityType:entityKey:placement" -> asset). Throws on a bad link. */
export function filledSlots(manifest, slotsFile) {
  const declared = new Set((slotsFile.slots ?? []).map((s) => `${s.entityType}:${s.entityKey}:${s.placement}`));
  const assets = new Map((manifest.assets ?? []).map((a) => [a.id, a]));
  const filled = new Map();
  for (const link of manifest.links ?? []) {
    if (!["header", "hero", "share"].includes(link.placement)) continue; // other placements are not slots
    const key = `${link.entityType}:${link.entityKey}:${link.placement}`;
    const isProductHero = link.entityType === "product" && link.placement === "hero";
    if (!declared.has(key) && !isProductHero) {
      throw new Error(`media link ${link.mediaId} -> ${key} matches no slot in data/media/slots.json (typo?)`);
    }
    const asset = assets.get(link.mediaId);
    if (!asset) throw new Error(`media link points to unknown asset ${link.mediaId}`);
    if (asset.publicationStatus !== "APPROVED") continue; // a draft never reaches a page
    if (!SLOT_KINDS[link.placement].has(asset.kind)) throw new Error(`${asset.id}: kind ${asset.kind} cannot fill slot ${key}`);
    if (!SHARE_MIME.has(asset.mimeType)) throw new Error(`${asset.id}: slot ${key} needs image/jpeg, image/png or image/webp (share previews do not take ${asset.mimeType})`);
    if (!Number.isInteger(asset.width) || !Number.isInteger(asset.height)) throw new Error(`${asset.id}: slot ${key} needs width and height`);
    if (FORBIDDEN_TEXT.test(`${asset.altEn ?? ""} ${asset.altBn ?? ""}`)) throw new Error(`${asset.id}: alt text still has a template placeholder`);
    if (filled.has(key)) throw new Error(`slot ${key} has more than one approved asset`);
    filled.set(key, asset);
  }
  return filled;
}

/** Candidate slot keys for a page, most specific first. */
export function candidateSlots(routePath, html) {
  const keys = [];
  const parts = routePath.split("/").filter(Boolean);
  if (parts.length === 0) keys.push("template:home:share");
  else if (parts[0] === "product" && parts[1]) {
    keys.push(`product:${parts[1]}:hero`);
    const crumbs = /<nav aria-label="breadcrumb">([\s\S]*?)<\/nav>/i.exec(html)?.[1] ?? "";
    const category = [...crumbs.matchAll(/<a href="\/([a-z0-9-]+)"/g)].map((m) => m[1])[0];
    if (category) keys.push(`category:${category}:header`);
    keys.push("template:product:share");
  } else if (parts.length === 1 && /^ai-[a-z-]+$|^bundles$/.test(parts[0])) keys.push(`category:${parts[0]}:header`);
  else if (parts[0] === "services") keys.push("template:service:share");
  else if (parts[0] === "guides" || parts[0] === "blog") keys.push("template:guide:share");
  else if (parts[0] === "ai-tools") keys.push("template:directory:share");
  return keys;
}

const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Returns the page with the asset wired in, or null if nothing applies. */
export function applyAsset(html, asset) {
  if (!/<meta property="og:image" content="[^"]*"\s*\/?>/.test(html)) return null;
  let out = html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, () => {
    const lines = [`<meta property="og:image" content="${escapeAttr(asset.publicUri)}" />`];
    lines.push(`<meta property="og:image:width" content="${asset.width}" />`, `<meta property="og:image:height" content="${asset.height}" />`);
    if (asset.altEn) lines.push(`<meta property="og:image:alt" content="${escapeAttr(asset.altEn)}" />`);
    return lines.join("\n    ");
  });
  out = out.replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${escapeAttr(asset.publicUri)}" />`);
  out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (whole, open, body, close) => {
    let data;
    try { data = JSON.parse(body); } catch { return whole; }
    if (data?.["@type"] !== "Product" || data.image) return whole;
    return `${open}${JSON.stringify({ ...data, image: asset.publicUri })}${close}`;
  });
  return out === html ? null : out;
}

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "__preview") continue;
      yield* htmlFiles(full);
    } else if (name.endsWith(".html")) yield full;
  }
}

function main() {
  const manifest = JSON.parse(readFileSync(join(APP, "data/media/manifest.json"), "utf8"));
  const slotsFile = JSON.parse(readFileSync(join(APP, "data/media/slots.json"), "utf8"));
  const filled = filledSlots(manifest, slotsFile);
  const declared = slotsFile.slots.length;
  if (filled.size === 0) {
    console.log(`[media-slots] PASS: ${declared} slots declared, 0 filled; pages left exactly as built (default share image, no image property)`);
    return;
  }
  let updated = 0;
  for (const file of htmlFiles(DIST)) {
    const rel = relative(DIST, file).replace(/\\/g, "/");
    const routePath = "/" + rel.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
    const html = readFileSync(file, "utf8");
    const key = candidateSlots(routePath === "/" ? "/" : routePath.replace(/\/$/, ""), html).find((k) => filled.has(k));
    if (!key) continue;
    const next = applyAsset(html, filled.get(key));
    if (next) { writeFileSync(file, next, "utf8"); updated += 1; }
  }
  console.log(`[media-slots] PASS: ${declared} slots declared, ${filled.size} filled; ${updated} pages updated`);
}

if (process.argv[1]?.endsWith("apply-media-slots.mjs")) main();
