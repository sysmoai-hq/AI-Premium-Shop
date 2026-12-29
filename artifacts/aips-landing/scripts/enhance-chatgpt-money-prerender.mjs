#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NOT_AFFILIATED } from "./lib/product-guides.mjs";
import { trustBoxHtml } from "./lib/trust-box.mjs";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(APP, "dist/public");
const evidence = JSON.parse(fs.readFileSync(path.join(APP, "data/chatgpt-money-page-v2.json"), "utf8"));
const publicCatalog = JSON.parse(fs.readFileSync(path.join(APP, "data/public-products.json"), "utf8"));
const products = Array.isArray(publicCatalog) ? publicCatalog : publicCatalog.products ?? [];
const SITE = "https://aipremiumshop.com";
const ROUTES = ["chatgpt-go-bangladesh", "chatgpt-plus-bangladesh", "chatgpt-business-bangladesh", "chatgpt-plans-bangladesh"];

const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (value) => `BDT ${Number(value).toLocaleString("en-BD")}`;

// Multi-month prices. Six months is six monthly payments; the 12-month Business
// seat is the governed annual_fixed_bdt in ops/ssot/pricing-v2.json.
const pricingSsot = JSON.parse(fs.readFileSync(path.join(APP, "../../ops/ssot/pricing-v2.json"), "utf8"));
const BUSINESS_ANNUAL = Number(pricingSsot.rules.find((rule) => rule.id === "chatgpt-business")?.annual_fixed_bdt);
if (!Number.isFinite(BUSINESS_ANNUAL)) throw new Error("[chatgpt-prerender] chatgpt-business annual_fixed_bdt missing from pricing-v2.json");
// Worked example for a small office, not a minimum. Mirrors CHATGPT_BUSINESS_EXAMPLE_SEATS in src/lib/termPricing.ts.
const BUSINESS_EXAMPLE_SEATS = 5;

function personalTerms(plan, listing) {
  if (!listing) return "";
  return `<section><h2>Pay for one month or six</h2><ul>
<li><strong>1 month:</strong> ${money(listing.price)}. The current monthly price.</li>
<li><strong>6 months:</strong> ${money(listing.price * 6)}. One payment for six months at the same monthly rate (6 × ${money(listing.price)}). We renew the plan each month for the period you paid.</li>
<li><strong>12 months:</strong> Confirmed on WhatsApp. OpenAI bills ChatGPT ${plan} monthly and has no annual plan, so a 12-month price is confirmed for your order.</li>
</ul></section>`;
}

function businessTerms(listing) {
  if (!listing) return "";
  const seats = BUSINESS_EXAMPLE_SEATS;
  return `<section><h2>Price per seat for 1, 6 or 12 months</h2>
<p>Prices below are for one seat. OpenAI says a new Business workspace can start with one paid seat, so you can begin alone and add people later. The second figure is an example for an office of ${seats}.</p><ul>
<li><strong>1 month:</strong> ${money(listing.price)} per seat. ${money(listing.price * seats)} for ${seats} seats.</li>
<li><strong>6 months:</strong> ${money(listing.price * 6)} per seat. ${money(listing.price * 6 * seats)} for ${seats} seats. One payment at the same monthly rate.</li>
<li><strong>12 months:</strong> ${money(BUSINESS_ANNUAL)} per seat. ${money(BUSINESS_ANNUAL * seats)} for ${seats} seats. That is ${money(listing.price * 12 - BUSINESS_ANNUAL)} per seat less than twelve monthly payments, because OpenAI charges less for seats billed annually.</li>
</ul><p>OpenAI bills annual Business seats for the full year up front. Confirm the refund terms for a 12-month order before you pay.</p></section>`;
}
const access = (value) => value === "personal" ? "Personal access" : value === "team" ? "Team access" : "Confirm exact access model";

function recordsFor(slug) {
  if (slug === "chatgpt-plans-bangladesh") {
    return products.filter((product) => ["chatgpt-go-bangladesh", "chatgpt-plus-bangladesh", "chatgpt-pro-bangladesh", "chatgpt-business-bangladesh"].includes(product.slug));
  }
  return products.filter((product) => product.slug === slug);
}

function currentRecord(records, slug) {
  return records
    .filter((record) => record.slug === slug && !record.requestPrice && typeof record.price === "number" && record.price > 0)
    .sort((a, b) => a.price - b.price)[0] ?? null;
}

function sourceList(ids) {
  const sources = evidence.sources.filter((source) => ids.includes(source.id));
  return `<section><h2>First-party sources reviewed</h2><p>Evidence reviewed ${esc(evidence.reviewed_at)}. Provider prices, plans, models and usage limits can change.</p><ul>${sources.map((source) => `<li><a href="${esc(source.url)}" rel="nofollow noopener">${esc(source.title)}</a> — checked ${esc(source.checked_at)}</li>`).join("")}</ul></section>`;
}

function safetySection() {
  return `<section><h2>Account and access safety</h2><p>${esc(evidence.provider_facts.account_policy.statement)}</p><p>Under current AI Premium Shop provider governance, shared OpenAI account offers are not published on these ChatGPT money pages. Confirm the exact access model before payment.</p></section>`;
}

function goBody(records) {
  const route = evidence.routes["chatgpt-go-bangladesh"];
  const go = evidence.provider_facts.go;
  const listing = currentRecord(records, "chatgpt-go-bangladesh");
  const priceText = listing ? `${money(listing.price)}/month` : "confirmed on WhatsApp";
  return `<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/ai-assistant">AI Chat & Assistants</a> › ChatGPT Go</nav>
<h1>${esc(route.h1)}</h1>
<p>${esc(NOT_AFFILIATED)}</p>
<p>Compare the current AI Premium Shop Personal listing with OpenAI's first-party ChatGPT Go information before you order in Bangladesh.</p>
<section><h2>Quick answer</h2><ul>
<li><strong>Current AI Premium Shop listing:</strong> ${listing ? `${money(listing.price)}/month · ${esc(access(listing.accessType))}` : "Confirm current price and access"}. Exact order price is reconfirmed before payment.</li>
<li><strong>OpenAI provider reference:</strong> ${esc(go.official_reference)} · ${esc(go.billing)}.</li>
<li><strong>AI Premium Shop payment references:</strong> ${evidence.local_payment.methods.map(esc).join(" and ")}. These do not describe payment methods accepted directly by OpenAI.</li>
</ul></section>
<section><h2>What OpenAI currently says ChatGPT Go includes</h2><p>${esc(go.positioning)}</p><ul>${go.features.map((feature) => `<li>${esc(feature)}</li>`).join("")}</ul><h3>Important provider limits</h3><ul>${go.caveats.map((caveat) => `<li>${esc(caveat)}</li>`).join("")}</ul></section>
${safetySection()}
${personalTerms("Go", listing)}
<section><h2>Before ordering ChatGPT Go</h2><ul><li>Confirm Personal access for the exact order.</li><li>Reconfirm the current AI Premium Shop price before payment.</li><li>Check OpenAI's current Go availability and plan limits for the account.</li><li>Confirm availability, delivery ETA and applicable order terms.</li></ul></section>
<section><h2>How ordering works with AI Premium Shop</h2><ol>${route.ordering_steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol></section>
<section><h2>Go or Plus?</h2><p>Go is positioned as a lower-cost individual plan with expanded access over Free. Compare the exact current provider limits before choosing.</p><p><a href="/chatgpt-plus-bangladesh">Open the ChatGPT Plus guide</a> · <a href="/chatgpt-plans-bangladesh">Compare all ChatGPT plans</a></p></section>
<section><h2>ChatGPT Go in Bangladesh: questions and answers</h2>${route.faq.map((item) => `<h3>${esc(item.q)}</h3><p>${esc(item.a.replace("{price}", priceText))}</p>`).join("")}</section>
${trustBoxHtml()}
${sourceList(route.source_ids)}
<p><a href="/products">Browse all AI tools</a> · <a href="/pricing">Compare current pricing</a> · <a href="/how-to-order">How to order</a></p>
</main>`;
}

function plusBody(records) {
  const route = evidence.routes["chatgpt-plus-bangladesh"];
  const plus = evidence.provider_facts.plus;
  const listing = currentRecord(records, "chatgpt-plus-bangladesh");
  const priceText = listing ? `${money(listing.price)}/month` : "confirmed on WhatsApp";
  return `<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/ai-assistant">AI Chat & Assistants</a> › ChatGPT Plus</nav>
<h1>${esc(route.h1)}</h1>
<p>${esc(NOT_AFFILIATED)}</p>
<p>Compare the current AI Premium Shop Personal listing with OpenAI's first-party ChatGPT Plus reference before you order in Bangladesh.</p>
<section><h2>Quick answer</h2><ul>
<li><strong>Current AI Premium Shop listing:</strong> ${listing ? `${money(listing.price)}/month · ${esc(access(listing.accessType))}` : "Confirm current price and access"}. Exact order price is reconfirmed before payment.</li>
<li><strong>OpenAI provider reference:</strong> ${esc(plus.official_reference)} · ${esc(plus.billing)}.</li>
<li><strong>AI Premium Shop payment references:</strong> ${evidence.local_payment.methods.map(esc).join(" and ")}. These do not describe payment methods accepted directly by OpenAI.</li>
</ul></section>
<section><h2>What OpenAI currently says ChatGPT Plus includes</h2><p>${esc(plus.positioning)}</p><ul>${plus.features.map((feature) => `<li>${esc(feature)}</li>`).join("")}</ul><p>Model names, feature availability and usage limits are provider-controlled and can change.</p></section>
${safetySection()}
${personalTerms("Plus", listing)}
<section><h2>Before ordering ChatGPT Plus</h2><ul><li>Confirm Personal access for the exact order.</li><li>Reconfirm the current AI Premium Shop price before payment.</li><li>Check OpenAI's current model and usage limits for Plus.</li><li>Confirm availability, delivery ETA and applicable order terms.</li></ul></section>
<section><h2>How ordering works with AI Premium Shop</h2><ol>${route.ordering_steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol></section>
<section><h2>Need to compare other ChatGPT plans?</h2><p><a href="/chatgpt-plans-bangladesh">Compare ChatGPT Go vs Plus vs Pro vs Business in Bangladesh</a>.</p></section>
<section><h2>ChatGPT Plus in Bangladesh: questions and answers</h2>${route.faq.map((item) => `<h3>${esc(item.q)}</h3><p>${esc(item.a.replace("{price}", priceText))}</p>`).join("")}</section>
${trustBoxHtml()}
${sourceList(route.source_ids)}
<p><a href="/products">Browse all AI tools</a> · <a href="/pricing">Compare current pricing</a> · <a href="/how-to-order">How to order</a></p>
</main>`;
}

function businessBody(records) {
  const route = evidence.routes["chatgpt-business-bangladesh"];
  const business = evidence.provider_facts.business;
  const listing = currentRecord(records, "chatgpt-business-bangladesh");
  const priceText = listing ? `${money(listing.price)} per seat a month` : "confirmed on WhatsApp";
  return `<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/ai-assistant">AI Chat & Assistants</a> › ChatGPT Business</nav>
<h1>${esc(route.h1)}</h1>
<p>${esc(NOT_AFFILIATED)}</p>
<p>Compare the current AI Premium Shop listing with OpenAI's current ChatGPT Business seat and workspace rules. The two references are separate facts and must not be treated as automatically equivalent.</p>
<section><h2>Quick answer</h2><ul>
<li><strong>Current AI Premium Shop listing:</strong> ${listing ? `${money(listing.price)}/month · catalog label ${esc(access(listing.accessType))}` : "Confirm current price and access"}. The local label is not proof of an OpenAI workspace or seat configuration.</li>
<li><strong>OpenAI provider reference:</strong> ${esc(business.official_reference)} · ${esc(business.billing)}.</li>
<li><strong>AI Premium Shop payment references:</strong> ${evidence.local_payment.methods.map(esc).join(" and ")}. These do not describe payment methods accepted directly by OpenAI.</li>
</ul></section>
<section><h2>How ChatGPT Business seats work</h2><p>${esc(business.positioning)}</p><ul>${business.features.map((feature) => `<li>${esc(feature)}</li>`).join("")}</ul><h3>Important provider limits</h3><ul>${business.caveats.map((caveat) => `<li>${esc(caveat)}</li>`).join("")}</ul></section>
<section><h2>Do not infer the workspace from the local listing</h2><p>OpenAI sells Business by the seat, and a workspace can start with one paid seat. A local AI Premium Shop catalog row or access label does not itself prove that a direct OpenAI workspace, seat count, owner role or specific seat type is included. Confirm the exact arrangement before payment.</p></section>
${businessTerms(listing)}
<section><h2>Before ordering ChatGPT Business</h2><ul><li>Confirm exactly what AI Premium Shop is selling and who owns or administers the workspace.</li><li>Confirm the exact number and type of seats, if any, included in the order.</li><li>Reconfirm the current local price, availability and delivery ETA.</li><li>Check OpenAI's current Business billing, usage and workspace rules.</li><li>Confirm applicable order and support terms before payment.</li></ul></section>
<section><h2>Need an individual ChatGPT plan instead?</h2><p>Business is a workspace product. If you are buying only for yourself, compare Go, Plus and Pro separately.</p><p><a href="/chatgpt-plans-bangladesh">Compare all ChatGPT plans</a></p></section>
<section><h2>ChatGPT Business in Bangladesh: questions and answers</h2>${route.faq.map((item) => `<h3>${esc(item.q)}</h3><p>${esc(item.a.replace("{price}", priceText))}</p>`).join("")}</section>
${trustBoxHtml()}
${sourceList(route.source_ids)}
<p><a href="/products">Browse all AI tools</a> · <a href="/pricing">Compare current pricing</a> · <a href="/how-to-order">How to order</a></p>
</main>`;
}

const PLAN_SPECS = [
  { slug: "chatgpt-go-bangladesh", label: "Go", fact: "go", fit: "Lower-cost individual access when you need more core ChatGPT use than Free.", check: "Check OpenAI's current country/currency price and current Go limits before comparing it with Plus." },
  { slug: "chatgpt-plus-bangladesh", label: "Plus", fact: "plus", fit: "Individual use when broader tools, higher limits and advanced reasoning access matter.", check: "Model availability and usage limits can change; verify the current account before purchase." },
  { slug: "chatgpt-pro-bangladesh", label: "Pro", fact: "pro", fit: "Higher-usage individual work where additional Pro allowance is valuable.", check: "OpenAI currently documents $100 and $200 Pro tiers. Confirm which exact provider tier the local listing corresponds to before payment." },
  { slug: "chatgpt-business-bangladesh", label: "Business", fact: "business", fit: "A team workspace when centralized billing and admin controls are required.", check: "OpenAI Business can start with one paid seat. Confirm the exact seat and workspace arrangement instead of inferring it from a local listing name or access label." }
];

function plansBody(records) {
  const route = evidence.routes["chatgpt-plans-bangladesh"];
  const rows = PLAN_SPECS.map((spec) => {
    const listing = currentRecord(records, spec.slug);
    const fact = evidence.provider_facts[spec.fact];
    return `<tr><th scope="row"><a href="/${esc(spec.slug)}">${esc(spec.label)}</a></th><td><strong>${esc(fact.official_reference)}</strong><br>${esc(fact.positioning)}</td><td>${listing ? `<strong>${money(listing.price)}/month</strong><br>${esc(access(listing.accessType))}` : "Confirm current price and access"}</td><td>${esc(spec.fit)}<br><small>${esc(spec.check)}</small></td></tr>`;
  }).join("");
  return `<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/ai-assistant">AI Chat & Assistants</a> › ChatGPT plans</nav>
<h1>${esc(route.h1)}</h1>
<p>${esc(NOT_AFFILIATED)}</p>
<p>Compare OpenAI's current plan structure with the separate AI Premium Shop local catalog references. Provider references and local seller prices are different facts and should not be treated as a hidden conversion of each other.</p>
<section><h2>Go vs Plus vs Pro vs Business</h2><table><thead><tr><th>Plan</th><th>OpenAI reference</th><th>Current AI Premium Shop listing</th><th>Best fit and what to check</th></tr></thead><tbody>${rows}</tbody></table><p>AI Premium Shop prices come from the current governed public catalog and are reconfirmed before payment.</p></section>
<section><h2>How to choose</h2><ul><li>Start with whether this is individual use or a team workspace.</li><li>Compare provider-controlled limits and tools for the exact plan.</li><li>Use the AI Premium Shop BDT price only as the current local seller reference.</li><li>Confirm access, availability, delivery ETA and applicable order terms before payment.</li></ul></section>
<section><h2>Buying ChatGPT Plus specifically?</h2><p><a href="/chatgpt-plus-bangladesh">Open the dedicated ChatGPT Plus price and buying guide</a>.</p></section>
${safetySection()}
${trustBoxHtml()}
${sourceList(route.source_ids)}
<p><a href="/products">Browse all AI tools</a> · <a href="/pricing">Compare current pricing</a> · <a href="/how-to-order">How to order</a></p>
</main>`;
}

// "{price}" in a search title or description is the current public catalog price, so the
// evidence file never holds a BDT figure. Mirrors fillPrice() in src/pages/BrandPage.tsx.
function fillPrice(text, listing, slug) {
  if (!text.includes("{price}")) return text;
  if (!listing) throw new Error(`[chatgpt-money-prerender] ${slug} search text needs a price but the public catalog has none`);
  return text.replaceAll("{price}", money(listing.price));
}

function setMeta(html, route, canonical) {
  const escapedDescription = esc(route.description);
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, (_match, prefix, suffix) => `${prefix}${escapedDescription}${suffix}`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/i, `<meta property="og:title" content="${esc(route.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/i, `<meta property="og:description" content="${escapedDescription}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/i, `<meta property="og:url" content="${esc(canonical)}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${esc(canonical)}" />`);
}

function replaceRoot(html, body) {
  const match = /<div\s+id="root"[^>]*>/i.exec(html);
  const bodyEnd = html.search(/<\/body>/i);
  if (!match || bodyEnd < 0) throw new Error("[chatgpt-money-prerender] cannot replace root");
  return `${html.slice(0, match.index)}<div id="root"><div id="prerender-shell">${body}</div></div>\n  ${html.slice(bodyEnd)}`;
}

let count = 0;
for (const slug of ROUTES) {
  const file = path.join(DIST, slug, "index.html");
  if (!fs.existsSync(file)) throw new Error(`[chatgpt-money-prerender] missing built route ${slug}`);
  const route = evidence.routes[slug];
  const records = recordsFor(slug);
  if (!records.length) throw new Error(`[chatgpt-money-prerender] no governed public records for ${slug}`);
  const canonical = `${SITE}${route.path}`;
  const body = slug === "chatgpt-go-bangladesh" ? goBody(records) : slug === "chatgpt-plus-bangladesh" ? plusBody(records) : slug === "chatgpt-business-bangladesh" ? businessBody(records) : plansBody(records);
  let html = fs.readFileSync(file, "utf8");
  const listing = currentRecord(records, slug);
  html = setMeta(html, { ...route, title: fillPrice(route.title, listing, slug), description: fillPrice(route.description, listing, slug) }, canonical);
  html = replaceRoot(html, body);
  fs.writeFileSync(file, html, "utf8");
  count += 1;
}

console.log(`[chatgpt-money-prerender] enhanced ${count} owned ChatGPT route(s) from governed public catalog + first-party evidence`);
