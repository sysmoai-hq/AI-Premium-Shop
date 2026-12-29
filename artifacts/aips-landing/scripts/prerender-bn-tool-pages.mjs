#!/usr/bin/env node
// Static HTML for the Bangla buyer pages (src/generated/bnToolPages.json), so
// crawlers and AI assistants read the full Bangla page, prices and FAQ without
// running JavaScript. Mirrors src/pages/ToolBN.tsx section by section.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(APP, "dist/public");
const SITE = "https://aipremiumshop.com";
const WHATSAPP = "8801865385348";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ldJson = (x) => JSON.stringify(x).replace(/</g, "\\u003c");

export function renderPage(template, page) {
  const canonical = `${SITE}${page.route}`;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "হোম", item: `${SITE}/bn` },
      { "@type": "ListItem", position: 2, name: page.tool, item: canonical },
    ],
  };
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(page.whatsappText)}`;
  // A page without an English pair (enRoute null) links to no English page and,
  // like every unpaired route (src/lib/hreflang.ts), carries no hreflang tags.
  const englishLink = page.enRoute ? ` · <a href="${esc(page.enRoute)}" hreflang="en">English page</a>` : "";
  const hreflangTags = page.enRoute
    ? `<link rel="alternate" hreflang="bn-BD" href="${canonical}" />
<link rel="alternate" hreflang="en-BD" href="${SITE}${page.enRoute}" />
<link rel="alternate" hreflang="x-default" href="${SITE}${page.enRoute}" />
`
    : "";
  const body = `<main>
<nav aria-label="breadcrumb"><a href="/bn">হোম</a> › ${esc(page.tool)}</nav>
<h1>${esc(page.h1)}</h1>
<p>${esc(page.what)}</p>
<p><a href="${esc(wa)}" rel="noopener">WhatsApp-এ দাম আর প্ল্যান জানুন</a>${englishLink}</p>
<section><h2>প্ল্যান আর দাম</h2><ul>${page.plans.map((p) => `<li>${esc(page.tool)} ${esc(p.tier)}: ${esc(p.priceText)}</li>`).join("")}</ul>
<p>দাম প্রোভাইডারের দাম আর ডলার রেটের সাথে বদলাতে পারে। পেমেন্টের আগে WhatsApp-এ চূড়ান্ত দাম নিশ্চিত করা হয়।</p></section>
<section><h2>কী কাজে লাগে</h2><ul>${page.uses.map((u) => `<li>${esc(u)}</li>`).join("")}</ul></section>
<section><h2>কেনার আগে জেনে নিন</h2><ul>${page.limits.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></section>
<section><h2>কীভাবে অর্ডার করবেন</h2><ol><li>WhatsApp-এ জানান কোন প্ল্যান চান।</li><li>বর্তমান দাম, অ্যাক্সেস পদ্ধতি আর সময় লিখিতভাবে নিশ্চিত করা হবে।</li><li>নিশ্চিত হওয়ার পর bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।</li></ol>
<p><a href="/how-to-order">অর্ডারের পুরো নিয়ম</a></p></section>
<section><h2>সাধারণ প্রশ্ন</h2>${page.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}</section>
</main>`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
    .replace(/<html lang="[^"]*"/, '<html lang="bn-BD"')
    .replace(/(<meta property="og:locale" content=")[^"]*(")/, "$1bn_BD$2")
    .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, "")
    .replace(/\s*<link rel="canonical"[^>]*>/g, "")
    .replace('<div id="root"></div>', `<div id="root"><div id="prerender-shell">${body}</div></div>`);
  html = html.replace("</head>", `<link rel="canonical" href="${canonical}" />
${hreflangTags}<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${canonical}" />
<script type="application/ld+json">${ldJson(faqLd)}</script>
<script type="application/ld+json">${ldJson(crumbLd)}</script>
</head>`);
  return html;
}

// The list of Bangla tool pages on /bn. Without it these pages had no link from
// inside the site, only a sitemap entry: /bn linked the audience pages, and a
// tool page links back to /bn and to its English page. prerender-products.mjs
// puts this into the static /bn body; src/pages/BanglaBN.tsx renders the same
// list from the same two files (data/bn-homepage.json, bnToolIndex.json).
export function renderHubToolLinks(copy, index) {
  return `<section><h2>${esc(copy.h2)}</h2>
<p>${esc(copy.intro)}</p>
<ul>${index.map((t) => `<li><a href="${esc(t.route)}">${esc(t.tool)}</a></li>`).join("")}</ul>
</section>`;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
  const { pages } = JSON.parse(fs.readFileSync(path.join(APP, "src/generated/bnToolPages.json"), "utf8"));
  for (const page of pages) {
    const dir = path.join(DIST, page.route.replace(/^\//, ""));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), renderPage(template, page));
  }
  console.log(`prerender: wrote ${pages.length} Bangla tool pages`);
}
