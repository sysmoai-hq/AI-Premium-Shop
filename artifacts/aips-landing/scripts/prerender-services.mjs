#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(APP, "dist/public");
const SITE = "https://aipremiumshop.com";
const services = JSON.parse(fs.readFileSync(path.join(APP, "data/services.json"), "utf8")).services ?? [];

const templatePath = path.join(DIST, "index.html");
if (!fs.existsSync(templatePath)) throw new Error("[services-prerender] dist/public/index.html missing");
// Keep only site-level structured data (Organization, WebSite) from the homepage template.
// index.html can carry page-specific blocks such as the homepage FAQPage; a route built from the
// template must never inherit them, because structured data has to match what that page shows.
const SITE_LEVEL_LD = /"@type"\s*:\s*(?:\[\s*"Organization"|"Organization"|"WebSite")/;
const template = fs
  .readFileSync(templatePath, "utf8")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, (block) => (SITE_LEVEL_LD.test(block) ? block : ""));

const esc = (s) => String(s ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const priceLabel = (service) => {
  const amount = `BDT ${Number(service.priceBdt).toLocaleString("en-BD")}`;
  if (service.priceSuffix === "from") return `${amount} থেকে`;
  if (service.priceSuffix === "setup from") return `${amount} setup থেকে`;
  if (service.priceSuffix === "per month from") return `${amount}/month থেকে`;
  return amount;
};

function replaceRootContents(html, body) {
  const openToken = '<div id="root">';
  const start = html.indexOf(openToken);
  if (start < 0) throw new Error("[services-prerender] root container missing from template");

  let cursor = start + openToken.length;
  let depth = 1;
  const tokenRe = /<div\b[^>]*>|<\/div\s*>/gi;
  tokenRe.lastIndex = cursor;

  let match;
  while ((match = tokenRe.exec(html))) {
    if (/^<\/div/i.test(match[0])) depth -= 1;
    else depth += 1;

    if (depth === 0) {
      const end = match.index + match[0].length;
      return html.slice(0, start) + `<div id="root"><div id="prerender-shell">${body}</div></div>` + html.slice(end);
    }
  }

  throw new Error("[services-prerender] could not find closing root container");
}

const write = (route, title, description, body, jsonLd = []) => {
  const canonical = `${SITE}${route}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>(?:\r?\n)?/gi, "\n")
    .replace(/\s*<meta\s+property="og:(?:title|description|url)"\s+content="[^"]*"\s*\/?>(?:\r?\n)?/gi, "\n")
    // Service pages have no Bangla equivalent: drop index.html's homepage hreflang pair.
    .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n?/g, "");

  html = replaceRootContents(html, body);

  html = html.replace(
    "</head>",
    `<link rel="canonical" href="${esc(canonical)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(canonical)}" />
${jsonLd.map((entry) => `<script type="application/ld+json">${JSON.stringify(entry)}</script>`).join("\n")}
</head>`
  );

  const dir = path.join(DIST, route.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
};

const listItem = (service) => `<li><a href="/services/${esc(service.slug)}">${esc(service.name)}</a> — ${esc(priceLabel(service))}. ${esc(service.summary)}</li>`;

const indexBody = `
<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › Services</nav>
<h1>AI services: setup, training, automation and websites</h1>
<p>AI Premium Shop offers AI workspace setup and training, team workshops, a monthly managed AI plan, custom AI agents, websites, SEO, maintenance and AI-assisted content services. Third-party provider costs are separate unless explicitly included in the quotation.</p>
<h2>AI setup, training and managed plans</h2>
<p>For people and teams who want more than access: the right tools set up on your own accounts, your people trained, and one partner to keep it working.</p>
<ul>
${services.filter((service) => service.group === "ai").map(listItem).join("\n")}
</ul>
<h2>Website, SEO, maintenance and content</h2>
<ul>
${services.filter((service) => service.group !== "ai").map(listItem).join("\n")}
</ul>
<h2>How a service order works</h2>
<ol><li>Tell us on WhatsApp what you need.</li><li>We confirm scope, timeline and fee in writing.</li><li>You pay only after you agree to that scope.</li><li>We deliver on a call and hand over what we built.</li></ol>
<p>Outside Bangladesh? Send the same message on WhatsApp and we will confirm scope and a quote for your country.</p>
<p>Paid AI/API usage, domains, premium software, gateway fees, paid hosting and other third-party costs are separate unless explicitly included. SEO rankings, traffic, leads, sales and AI accuracy are not guaranteed outcomes.</p>
</main>`;

write(
  "/services",
  "AI Setup, Training, Agent Services in Bangladesh | AI Premium Shop",
  "AI Premium Shop services: AI workspace setup and training, team workshops, a monthly managed AI plan, custom AI agents, websites, SEO and content. Prices in BDT.",
  indexBody,
  [{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AI Premium Shop Services",
    url: `${SITE}/services`,
    numberOfItems: services.length,
  }]
);

for (const service of services) {
  const route = `/services/${service.slug}`;
  const body = `
<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/services">Services</a> › ${esc(service.name)}</nav>
<h1>${esc(service.name)}</h1>
<p><strong>${esc(priceLabel(service))}</strong></p>
<p>${esc(service.summary)}</p>
${service.audience ? `<h2>Who it is for</h2><p>${esc(service.audience)}</p>` : ""}
<h2>What you get</h2>
<ul>${(service.features ?? []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<h2>Duration</h2>
<p>${esc(service.duration)}</p>
${(service.steps ?? []).length ? `<h2>How it works</h2><ol>${service.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}
<h2>Important limits</h2>
<ul>${(service.limitations ?? []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<p>Final scope, third-party provider charges and delivery details are confirmed before payment.</p>
<p><a href="/services">View all AIPS services</a></p>
</main>`;

  write(
    route,
    `${service.name} in Bangladesh | AI Premium Shop`,
    service.summary,
    body,
    [{
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.summary,
      url: `${SITE}${route}`,
      provider: {
        "@type": "Organization",
        name: "AI Premium Shop",
        url: SITE,
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "BDT",
        price: String(service.priceBdt),
        url: `${SITE}${route}`,
      },
    }]
  );
}

console.log(`[services-prerender] wrote ${services.length + 1} static service pages`);
