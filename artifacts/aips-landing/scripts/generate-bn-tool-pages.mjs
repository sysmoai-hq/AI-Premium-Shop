#!/usr/bin/env node
// Builds src/generated/bnToolPages.json: Bangla buyer pages for the top-demand
// tools listed in data/bn-tool-pages.json. Also builds
// src/generated/bnToolIndex.json: each page's route and tool name only, for the
// list of Bangla tool pages on /bn.
//
// Prices are never written by hand. Every plan and price comes from the governed
// public projection (data/public-products.json, made by generate-public-projection.mjs),
// so a Bangla page can only show a plan the English page is allowed to show, and
// shared-credential rows the projection excludes can never appear here.
//
// Usage: node scripts/generate-bn-tool-pages.mjs [--check]
//   --check  fail if the committed generated file differs from a fresh build.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(APP, "data/bn-tool-pages.json");
const PROJECTION = path.join(APP, "data/public-products.json");
const SITEMAP = path.join(APP, "public/sitemap.xml");
const REDIRECTS = path.join(APP, "vercel.json");
const PAIRS = path.join(APP, "src/lib/hreflang-pairs.json");
const OUT = path.join(APP, "src/generated/bnToolPages.json");
const INDEX_OUT = path.join(APP, "src/generated/bnToolIndex.json");

const routeKey = (route) => route.replace(/\/$/, "") || "/";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const bnDigits = (v) => String(v).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
export const bnTaka = (n) => `৳${bnDigits(Number(n).toLocaleString("en-US"))}`;

const PAYMENT = "bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফার";
// Same limit the build enforces on every page (normalize-public-brand-name.mjs).
export const DESCRIPTION_MAX = 158;

// `redirects` is the redirect list of vercel.json (the same list that becomes the
// live _redirects file). public/sitemap.xml still lists a retired English page
// until the build prunes it, so the sitemap alone cannot tell that the page is gone.
export function buildPages(source, products, sitemapXml, redirects = []) {
  const errors = [];
  const redirectTo = new Map(redirects.map((r) => [routeKey(r.source), r.destination]));
  const pages = source.pages.map((entry) => {
    if (!entry.route.endsWith("-bn")) errors.push(`${entry.key}: route must end with -bn (hreflang convention)`);
    // enRoute null: the Bangla page is published without an English pair, so it
    // gets no hreflang tags and no "English page" link.
    const paired = entry.enRoute !== null;
    const enKey = paired ? routeKey(String(entry.enRoute)) : null;
    if (paired && redirectTo.has(enKey)) {
      errors.push(`${entry.key}: English page ${entry.enRoute} redirects to ${redirectTo.get(enKey)}; set enRoute to null to keep the Bangla page without a language pair, or remove the entry`);
    } else if (paired && !sitemapXml.includes(`<loc>https://aipremiumshop.com${entry.enRoute}</loc>`)) {
      errors.push(`${entry.key}: English page ${entry.enRoute} is not in public/sitemap.xml`);
    }
    const rows = products.filter((p) => p.slug === entry.productSlug);
    if (!rows.length) errors.push(`${entry.key}: no published plan for ${entry.productSlug} in the public projection`);
    const plans = rows.map((r) => ({
      tier: r.tier || r.name,
      price: typeof r.price === "number" && !r.requestPrice ? r.price : null,
    }));
    const priced = plans.filter((p) => p.price !== null).sort((a, b) => a.price - b.price);
    const service = rows.some((r) => r.accessType === "service");
    const tool = entry.tool;

    const priceLine = priced.length
      ? `AI Premium Shop-এ এখন ${priced.map((p) => `${p.tier} ${bnTaka(p.price)}/মাস`).join(", ")}।`
      : "এই প্ল্যানের দাম WhatsApp-এ জানানো হয়, কারণ প্রোভাইডারের দাম আর প্রাপ্যতা সময়ের সাথে বদলায়।";
    const fromText = priced.length ? `${bnTaka(priced[0].price)} থেকে` : "দাম WhatsApp-এ জানুন";
    const base = `${tool} বাংলাদেশে টাকায় কিনুন, ${fromText}।`;

    const faq = [
      {
        q: `বাংলাদেশে ${tool}-এর দাম কত?`,
        a: `${priceLine} প্রোভাইডারের দাম আর ডলার রেট বদলালে দামও বদলাতে পারে, তাই পেমেন্টের আগে WhatsApp-এ চূড়ান্ত দাম নিশ্চিত করা হয়।`,
      },
      {
        q: `bKash দিয়ে কি ${tool} কেনা যায়?`,
        a: `হ্যাঁ। ${PAYMENT}ে পেমেন্ট করা যায়, আন্তর্জাতিক কার্ড লাগে না। প্ল্যান আর দাম WhatsApp-এ নিশ্চিত হওয়ার পরেই পেমেন্ট করবেন।`,
      },
      service
        ? {
            q: `${tool} অর্ডার করলে কী পাব?`,
            a: "এটি একটি সেটআপ সার্ভিস। ঠিক কী সেটআপ করা হবে আর কী আপনার দায়িত্বে থাকবে, তা পেমেন্টের আগে লিখিতভাবে জানানো হয়।",
          }
        : {
            q: "অ্যাকাউন্ট কার নামে থাকবে?",
            a: "পার্সোনাল প্ল্যান আপনার নিজের অ্যাকাউন্টে চলে। কোন পদ্ধতিতে অ্যাক্সেস পাবেন, তা পেমেন্টের আগে লিখিতভাবে জানানো হয়।",
          },
      {
        q: "ডেলিভারিতে কত সময় লাগে?",
        a: "প্রোভাইডার আর প্ল্যানভেদে সময় আলাদা হয়, তাই পেমেন্টের আগে WhatsApp-এ সময় জানিয়ে দেওয়া হয়।",
      },
    ];

    return {
      key: entry.key,
      rank: entry.rank,
      tool,
      route: entry.route,
      enRoute: entry.enRoute,
      // The build cuts titles over 68 characters (normalize-public-brand-name.mjs),
      // so long tool names get the shorter form instead of a cut-off word.
      title: [`${tool} বাংলাদেশে: দাম টাকায়, bKash-এ পেমেন্ট`, `${tool}: দাম টাকায়, bKash-এ পেমেন্ট`, `${tool} দাম, bKash পেমেন্ট`]
        .map((t) => `${t} | AI Premium Shop`)
        .find((t) => t.length <= 68) ?? `${tool} | AI Premium Shop`,
      // The build cuts descriptions over 158 characters mid-word and adds "…"
      // (normalize-public-brand-name.mjs), so the longest form that fits is used.
      description: [
        `${base} ${PAYMENT}ে পেমেন্ট, অর্ডার WhatsApp-এ। কেনার আগে প্ল্যান আর অ্যাক্সেস নিশ্চিত করুন।`,
        `${base} ${PAYMENT}ে পেমেন্ট, অর্ডার WhatsApp-এ।`,
        `${base} bKash বা Nagad-এ পেমেন্ট, অর্ডার WhatsApp-এ।`,
      ].find((d) => d.length <= DESCRIPTION_MAX) ?? base,
      h1: `${tool} বাংলাদেশে: দাম টাকায়, bKash-এ পেমেন্ট`,
      what: entry.what,
      uses: entry.uses,
      limits: entry.limits,
      plans: plans.map((p) => ({ tier: p.tier, priceText: p.price === null ? "দাম WhatsApp-এ" : `${bnTaka(p.price)}/মাস` })),
      faq,
      whatsappText: `আমি ${tool} নিতে চাই (AI Premium Shop)। বর্তমান প্ল্যান, দাম আর অ্যাক্সেস পদ্ধতি জানাবেন?`,
    };
  });
  return { pages, errors };
}

// /bn lists every Bangla tool page (src/pages/BanglaBN.tsx and the static /bn
// body in prerender-products.mjs). Both read this short list instead of the full
// page data, so /bn does not download the text of every page.
export const buildToolIndex = (pages) => pages.map(({ route, tool }) => ({ route, tool }));

// src/lib/hreflang-pairs.json is the table the app (after hydration) and the
// product prerender read. It has to agree with the Bangla pages, or hydration
// puts back a pair that the static HTML left out.
export function pairTableErrors(pages, pairs, redirects = []) {
  const errors = [];
  const listed = new Set([...Object.keys(pairs), ...Object.values(pairs)]);
  for (const page of pages) {
    if (page.enRoute) {
      if (pairs[page.route] !== page.enRoute || pairs[page.enRoute] !== page.route) {
        errors.push(`${page.key}: src/lib/hreflang-pairs.json must pair ${page.enRoute} and ${page.route} in both directions`);
      }
    } else if (listed.has(page.route)) {
      errors.push(`${page.key}: ${page.route} has no English pair, so src/lib/hreflang-pairs.json must not list it`);
    }
  }
  for (const r of redirects) {
    if (listed.has(routeKey(r.source))) {
      errors.push(`src/lib/hreflang-pairs.json lists ${routeKey(r.source)}, which redirects to ${r.destination}`);
    }
  }
  return errors;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const source = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
  const projection = JSON.parse(fs.readFileSync(PROJECTION, "utf8"));
  const redirects = JSON.parse(fs.readFileSync(REDIRECTS, "utf8")).redirects ?? [];
  const built = buildPages(source, projection.products, fs.readFileSync(SITEMAP, "utf8"), redirects);
  const { pages } = built;
  const errors = [...built.errors, ...pairTableErrors(pages, JSON.parse(fs.readFileSync(PAIRS, "utf8")), redirects)];
  if (errors.length) {
    console.error(`[bn-tool-pages] FAIL\n- ${errors.join("\n- ")}`);
    process.exit(1);
  }
  const json = `${JSON.stringify({ generatedFrom: "data/bn-tool-pages.json + data/public-products.json", pages }, null, 2)}\n`;
  const indexJson = `${JSON.stringify({ generatedFrom: "data/bn-tool-pages.json", pages: buildToolIndex(pages) }, null, 2)}\n`;
  const outputs = [[OUT, json], [INDEX_OUT, indexJson]];
  if (process.argv.includes("--check")) {
    const stale = outputs.filter(([file, fresh]) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "") !== fresh);
    if (stale.length) {
      const names = stale.map(([file]) => path.relative(APP, file).replace(/\\/g, "/")).join(" and ");
      console.error(`[bn-tool-pages] ${names} ${stale.length > 1 ? "are" : "is"} stale; run node scripts/generate-bn-tool-pages.mjs`);
      process.exit(1);
    }
  } else {
    for (const [file, fresh] of outputs) fs.writeFileSync(file, fresh, "utf8");
  }
  console.log(`[bn-tool-pages] PASS — ${pages.length} Bangla tool pages`);
}
