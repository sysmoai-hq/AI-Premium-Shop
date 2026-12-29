import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronRight, Info, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { BrandIcon } from "@/components/BrandIcon";
import { OrderSteps } from "@/components/OrderSteps";
import { orderHref } from "@/lib/orderMessage";
import { ChatGPTMoneyPageV2 } from "@/components/ChatGPTMoneyPageV2";
import ProductGuide, { productGuideFor } from "@/components/ProductGuide";
import { TierAMoneyPageV2 } from "@/components/TierAMoneyPageV2";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { WhyShopTrustBox } from "@/components/WhyShopTrustBox";
import { formatBDT } from "@/lib/format";
import { readableAccent } from "@/lib/readableAccent";
import { productPath } from "@/lib/productRoutes";
import { metaDescriptionFor } from "@/lib/metaDescriptions";
import productsData from "../../data/catalog-pages.json";
import chatgptMoneyData from "../../data/chatgpt-money-page-v2.json";
import tierAMoneyData from "../../data/tier-a-money-page-v2.json";
import tierASeoLinks from "../../data/tier-a-seo-links.json";
import { NOT_AFFILIATED } from "@/lib/notAffiliated";

// Tier-A SEO-layer routes already get their single Product node from TierASeoLayer.
const TIER_A_SEO_PATHS = new Set(((tierASeoLinks as { routes?: Array<{ path: string }> }).routes ?? []).map((route) => route.path));

const SITE = "https://aipremiumshop.com";
const RETIRED = new Set(["replit-bangladesh"]);

type Product = (typeof productsData.products)[number];
const ALL = (productsData.products as Product[]).filter((product) => !RETIRED.has(product.slug));

const CATEGORY_LABELS: Record<string, string> = {
  "ai-assistant": "AI Chat & Assistants", "ai-image": "AI Image & Design", "ai-video": "AI Video",
  "ai-voice-music": "AI Voice & Music", "ai-code": "AI Code & Development", "ai-workspace": "AI Workspace",
  "ai-writing": "AI Writing & SEO", "ai-design": "AI Design & Creative", bundles: "Bundles & Services",
};

function baseName(value: string) { return value.split(/—\s*/)[0].split(/\s+-\s+/)[0].trim(); }
function accessLabel(value: string | null | undefined) {
  if (value === "shared") return "Shared access";
  if (value === "personal") return "Personal access";
  if (value === "team") return "Team access";
  if (value === "bundle") return "Bundle";
  if (value === "setup-service" || value === "setup" || value === "service") return "Setup / service";
  return "Confirm access model";
}
function categoryPath(value: string) { return value === "bundles" ? "/bundles" : `/${value}`; }
function safeTag(value: string) { return value.replaceAll("-", " "); }
function fitTitle(value: string) { return value.length <= 68 ? value : `${value.slice(0, 47).trimEnd()}… | AI Premium Shop`; }
// "{price}" in an editorial search title or description is the current catalog price.
// Mirrors fillPrice() in scripts/enhance-chatgpt-money-prerender.mjs.
function fillPrice(value: string | undefined, price: number | null) {
  if (!value?.includes("{price}")) return value;
  return price ? value.replaceAll("{price}", `BDT ${price.toLocaleString("en-US")}`) : undefined;
}
function fitDescription(value: string) { return value.length <= 158 ? value : `${value.slice(0, 157).trimEnd()}…`; }

export default function BrandPage({ brandSlug }: { brandSlug: string }) {
  const reducedMotion = useReducedMotion();
  const products = useMemo(() => {
    if (RETIRED.has(brandSlug)) return [];
    const direct = ALL.filter((product) => product.slug === brandSlug);
    const selected = direct.length ? direct : ALL.filter((product) => product.brandSlug === brandSlug);
    return selected.slice().sort((a, b) => (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY));
  }, [brandSlug]);

  if (!products.length) {
    return (
      <PageLayout>
        <SEOHead title="Listing Not Available | AI Premium Shop" description="This listing is not part of the current public AI Premium Shop catalog." noindex />
        <div id="main-content" className="mx-auto max-w-4xl px-4 py-24 text-center">
          <Info className="mx-auto mb-4 h-7 w-7 text-[#f4b942]" />
          <h1 className="text-3xl font-bold text-white">Listing not available</h1>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">Browse the current catalog for active AI tools and plans.</p>
          <Link href="/products" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#f4b942] px-5 py-3 font-semibold text-[#0a0e27]">Browse current catalog <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </PageLayout>
    );
  }

  const first = products[0];
  const distinctSlugs = new Set(products.map((product) => product.slug));
  const name = distinctSlugs.size > 1 ? (first.brand ?? baseName(first.name)) : baseName(first.name);
  const accent = first.brandColor || "#f4b942";
  const category = first.category;
  const priced = products.filter((product) => !product.requestPrice && typeof product.price === "number" && product.price > 0);
  const fromPrice = priced.length ? Math.min(...priced.map((product) => Number(product.price))) : null;
  const capabilities = [...new Set(products.flatMap((product) => product.capabilities ?? []))].slice(0, 10);
  const chatgptRouteEditorial = brandSlug in chatgptMoneyData.routes
    ? chatgptMoneyData.routes[brandSlug as keyof typeof chatgptMoneyData.routes]
    : null;
  const tierARouteEditorial = brandSlug in tierAMoneyData.routes
    ? tierAMoneyData.routes[brandSlug as keyof typeof tierAMoneyData.routes]
    : null;
  const routeEditorial = chatgptRouteEditorial ?? tierARouteEditorial;
  const suppressGenericPlanGrid = tierARouteEditorial?.suppress_generic_plan_grid === true;
  // Validated long-form guide (data/product-guides.json), keyed by tier like the product page.
  // Money-page editorial routes keep their own copy. Mirrors scripts/sanitize-brand-prerender.mjs.
  const guidePrices = new Map(priced.map((product) => [product.tier ?? baseName(product.name), Number(product.price)] as [string, number]));
  const guide = routeEditorial ? null : productGuideFor(brandSlug, guidePrices);
  const title = fillPrice(routeEditorial?.title, fromPrice) ?? guide?.seoTitle ?? fitTitle(`${name} Price in Bangladesh | AI Premium Shop`);
  const description = metaDescriptionFor(`/${brandSlug}`) ?? fillPrice(routeEditorial?.description, fromPrice) ?? guide?.seoDescription ?? fitDescription(`${fromPrice ? `${name} AIPS plans currently start from ${formatBDT(fromPrice)}.` : `Check the current AIPS price for ${name}.`} Compare published access options and confirm availability, provider limits, delivery ETA and terms before payment.`);
  const h1 = routeEditorial?.h1 ?? guide?.h1 ?? `${name} in Bangladesh`;
  const heroPriceLabel = tierARouteEditorial?.hero_price_label ?? (fromPrice ? `Published plans from ${formatBDT(fromPrice)}/month` : "Current price on request");
  const heroIntro = tierARouteEditorial?.hero_intro ?? `Compare the current AI Premium Shop listings for ${name}. This page publishes AI Premium Shop catalog price and access information; provider-controlled models, quotas, credits, storage and feature limits can change independently.`;
  const canonical = `${SITE}/${brandSlug}`;
  const related = ALL.filter((product, index, array) => product.category === category && !distinctSlugs.has(product.slug) && array.findIndex((candidate) => candidate.slug === product.slug) === index).slice(0, 4);

  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: routeEditorial?.h1 ?? `${name} plans in Bangladesh`, url: canonical,
    description, mainEntity: { "@type": "ItemList", numberOfItems: products.length, itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: `${SITE}${productPath(product.slug)}` })) },
  };
  const personalOnly = priced.length > 0 && priced.every((product) => product.accessType === "personal");
  const askUrl = orderHref({ name, price: fromPrice, from: priced.length > 1, personal: personalOnly });

  return (
    <PageLayout whatsapp={{ href: askUrl, productName: brandSlug, label: `Ask about ${name}` }}>
      <SEOHead title={title} description={description} canonical={canonical} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div id="main-content">
        <section className="relative overflow-hidden border-b border-white/10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="absolute -right-24 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: accent }} /></div>
          <div className="relative mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
            <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400"><Link href="/">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link href={categoryPath(category)}>{CATEGORY_LABELS[category] ?? category}</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-white">{name}</span></nav>
            <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
              <motion.div initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <div className="mb-5 flex items-center gap-3"><div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10" style={{ backgroundColor: `${accent}18` }}><BrandIcon brand={first.brand ?? name} color={accent} size={36} /></div><span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-[#f4b942]"><Sparkles className="h-3.5 w-3.5" /> {routeEditorial?.kicker ?? "Current public catalog"}</span></div>
                <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">{h1}</h1>
                {(routeEditorial || guide) && <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400" data-testid="not-affiliated">{NOT_AFFILIATED}</p>}
                <p className="mt-4 text-xl font-semibold" style={{ color: readableAccent(accent) }}>{heroPriceLabel}</p>
                {/* Phones stack the order aside below the first screen, so priced pages repeat the action here. */}
                {fromPrice !== null && <WhatsAppLink href={askUrl} productName={brandSlug} buttonLocation="brand_mobile_top" data-testid="brand-mobile-order" className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#008236] px-4 py-3 text-sm font-bold text-white sm:max-w-xs lg:hidden"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</WhatsAppLink>}
                {fromPrice !== null && <OrderSteps personal={personalOnly} className="mt-4 max-w-2xl" />}
                <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">{heroIntro}</p>
              </motion.div>
              <aside className="rounded-2xl border border-white/10 bg-[#151b3d] p-5"><h2 className="font-bold text-white">Before you pay</h2><div className="mt-4 space-y-3 text-sm text-slate-300">{["Confirm the exact access model.", "Confirm current availability and delivery ETA.", "Check provider-controlled limits for the exact plan.", "Confirm applicable order and support terms."].map((item) => <div key={item} className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>{item}</span></div>)}</div><a href={askUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#008236] px-4 py-3 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" /> Confirm current details</a></aside>
            </div>
          </div>
        </section>

        {!suppressGenericPlanGrid && <section className="mx-auto max-w-6xl px-4 py-12 md:px-8" aria-labelledby="brand-current-plans">
          <div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4b942]">Current options</p><h2 id="brand-current-plans" className="mt-2 text-2xl font-bold text-white md:text-3xl">Compare published plans</h2></div><span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">{products.length} plan record{products.length === 1 ? "" : "s"}</span></div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => {
              const price = product.requestPrice || product.price == null ? "Price on request" : `${formatBDT(product.price)}/month`;
              const wa = orderHref({
                name: `${baseName(product.name)}${product.tier ? ` (${product.tier})` : ""}`,
                price: product.requestPrice || product.price == null ? null : Number(product.price),
                personal: product.accessType === "personal",
              });
              return <motion.article key={product.id} initial={reducedMotion ? false : { opacity: 0, y: 12 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.15) }} className="rounded-2xl border border-white/10 bg-[#151b3d] p-5"><h3 className="font-bold text-white">{product.tier ?? baseName(product.name)}</h3><p className="mt-2 text-xl font-bold text-[#f4b942]">{price}</p><p className="mt-2 text-sm text-slate-300">{accessLabel(product.accessType)}</p><p className="mt-4 text-xs leading-5 text-slate-400">Availability, provider limits and delivery ETA: confirm before payment.</p><div className="mt-5 flex gap-2"><Link href={productPath(product.slug)} className="flex flex-1 min-h-[44px] items-center justify-center rounded-xl border border-white/10 px-3 py-2 text-center text-xs font-bold text-white">Details</Link><a href={wa} target="_blank" rel="noopener noreferrer" className="flex flex-1 min-h-[44px] items-center justify-center rounded-xl bg-[#008236] px-3 py-2 text-center text-xs font-bold text-white">Confirm</a></div></motion.article>;
            })}
          </div>
        </section>}

        {guide && <section className="mx-auto max-w-6xl px-4 py-12 md:px-8"><ProductGuide guide={guide} prices={guidePrices} whatsappLink={askUrl} canonical={canonical} showNotAffiliated={false} showProductSchema={!TIER_A_SEO_PATHS.has(`/${brandSlug}`)} /></section>}

        <ChatGPTMoneyPageV2 brandSlug={brandSlug} products={products} />
        <TierAMoneyPageV2 brandSlug={brandSlug} products={products} />

        {/* The ChatGPT and Tier-A money pages place the box inside their own layout. */}
        {!routeEditorial && <div className="mx-auto max-w-6xl px-4 pb-12 md:px-8"><WhyShopTrustBox /></div>}

        {capabilities.length > 0 && <section className="border-y border-white/10 bg-[#0d1230] py-10"><div className="mx-auto max-w-6xl px-4 md:px-8"><h2 className="text-xl font-bold text-white">Catalog discovery tags</h2><div className="mt-4 flex flex-wrap gap-2">{capabilities.map((capability) => <span key={capability} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm capitalize text-slate-300">{safeTag(capability)}</span>)}</div><p className="mt-4 text-xs leading-5 text-slate-400">Discovery tags help visitors narrow the catalog. They are not a guarantee that every provider feature is included in every plan.</p></div></section>}

        <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:px-8 lg:grid-cols-[1fr_320px]">
          <div className="rounded-2xl border border-white/10 bg-[#151b3d] p-6"><h2 className="text-xl font-bold text-white">How to compare this brand safely</h2><div className="mt-4 space-y-3">{["Start with the access model your work requires.", "Use the published AI Premium Shop price as the local buying reference.", "Verify provider-controlled features and limits for the exact plan.", "Confirm current delivery and applicable terms before payment."].map((item) => <div key={item} className="flex gap-2.5 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>{item}</span></div>)}</div></div>
          <div className="rounded-2xl border border-white/10 bg-[#151b3d] p-6"><h2 className="text-lg font-bold text-white">Compare the category</h2><p className="mt-2 text-sm leading-6 text-slate-300">Brand choice should follow the workflow, access requirement and current provider terms—not an unsupported universal ranking.</p><Link href={categoryPath(category)} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#f4b942]">Browse {CATEGORY_LABELS[category] ?? category} <ArrowRight className="h-4 w-4" /></Link></div>
        </section>

        {related.length > 0 && <section className="mx-auto max-w-6xl px-4 pb-14 md:px-8"><h2 className="mb-5 text-xl font-bold text-white">Related current catalog routes</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{related.map((product) => <Link key={product.slug} href={productPath(product.slug)} className="rounded-xl border border-white/10 bg-[#151b3d] p-4"><div className="font-semibold text-white">{baseName(product.name)}</div><div className="mt-2 text-xs text-slate-400">{product.requestPrice || product.price == null ? "Check current price" : `From ${formatBDT(product.price)}`}</div></Link>)}</div></section>}
      </div>
    </PageLayout>
  );
}
