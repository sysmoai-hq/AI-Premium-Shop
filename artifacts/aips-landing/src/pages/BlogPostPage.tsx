import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, CheckCircle2, ChevronRight, MessageCircle, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { ServiceCrossSell } from "@/components/ServiceCrossSell";
import { BrandIcon } from "@/components/BrandIcon";
import { OrderSteps } from "@/components/OrderSteps";
import { formatBDT } from "@/lib/format";
import { orderMessage } from "@/lib/orderMessage";
import { productPath } from "@/lib/productRoutes";
import { SERVICES, servicePriceLabel, type Service } from "@/lib/services";
import { AIPS_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import blogGuides from "../../data/blog-guides.json";
import productsData from "../../data/catalog-pages.json";

const SITE = "https://aipremiumshop.com";
// The card every post shows when shared (SEOHead's default og:image).
const OG_IMAGE = `${SITE}/images/og/default-og.png`;
const RETIRED = new Set(["replit-bangladesh"]);

interface ProductRecord {
  name: string;
  slug: string;
  brand?: string | null;
  brandColor?: string | null;
  category: string;
  price?: number | null;
  requestPrice?: boolean;
  accessType?: string | null;
}

interface BlogDefinition {
  slug: string;
  title: string;
  description: string;
  h1: string;
  categoryKey: string;
  categoryLabel: string;
  intro: string;
  checks: string[];
  categories: string[];
  focusSlugs: string[];
  // Long-form articles only (validated by scripts/validate-blog-articles.mjs).
  /** BCP-47 tag of the article text, e.g. "bn-BD" for posts written in Bangla. Omitted = English. */
  lang?: string;
  /** The day the post first went live (YYYY-MM-DD); required, checked by scripts/sanitize-blog-prerender.mjs. */
  publishedOn: string;
  updatedOn?: string;
  productSlug?: string;
  /** Service packages (data/services.json slugs) this article leads to. The first one is the page's main call to action. */
  serviceSlugs?: string[];
  sections?: { heading: string; paragraphs?: string[]; bullets?: string[]; links?: { href: string; label: string }[] }[];
  faq?: { q: string; a: string }[];
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

interface Family {
  slug: string;
  first: ProductRecord;
  records: ProductRecord[];
  minPrice: number | null;
  access: string[];
}

const posts = blogGuides.posts as BlogDefinition[];
const catalog = (productsData.products as ProductRecord[]).filter((record) => !RETIRED.has(record.slug));

const CATEGORY_LABELS: Record<string, string> = {
  "ai-assistant": "AI Assistants",
  "ai-image": "AI Image",
  "ai-video": "AI Video",
  "ai-voice-music": "AI Voice & Music",
  "ai-code": "AI Code",
  "ai-workspace": "AI Workspace",
  "ai-writing": "AI Writing & SEO",
  "ai-design": "AI Design",
  bundles: "Bundles & Services",
};

function baseName(value: string) {
  return value.split(/—\s*/)[0].split(/\s+-\s+/)[0].trim();
}

function accessLabel(value?: string | null) {
  if (value === "shared") return "Shared";
  if (value === "personal") return "Personal";
  if (value === "team") return "Team";
  if (value === "bundle") return "Bundle";
  if (value === "setup-service" || value === "setup" || value === "service") return "Setup / Service";
  return "Confirm";
}

function familiesFor(definition: BlogDefinition): Family[] {
  const groups = new Map<string, ProductRecord[]>();
  for (const record of catalog) {
    if (!groups.has(record.slug)) groups.set(record.slug, []);
    groups.get(record.slug)?.push(record);
  }

  const chosen: string[] = [];
  for (const slug of definition.focusSlugs) if (groups.has(slug) && !chosen.includes(slug)) chosen.push(slug);

  if (chosen.length < 8) {
    for (const category of definition.categories) {
      const candidates = [...groups.entries()]
        .filter(([, records]) => records.some((record) => record.category === category))
        .map(([slug, records]) => {
          const prices = records.filter((record) => !record.requestPrice && typeof record.price === "number" && record.price > 0).map((record) => Number(record.price));
          return { slug, price: prices.length ? Math.min(...prices) : Infinity };
        })
        .sort((a, b) => a.price - b.price || a.slug.localeCompare(b.slug));
      for (const candidate of candidates) {
        if (chosen.includes(candidate.slug)) continue;
        chosen.push(candidate.slug);
        if (chosen.length >= 8) break;
      }
      if (chosen.length >= 8) break;
    }
  }

  return chosen.slice(0, 8).map((slug) => {
    const records = groups.get(slug) ?? [];
    const first = records[0];
    const prices = records.filter((record) => !record.requestPrice && typeof record.price === "number" && record.price > 0).map((record) => Number(record.price));
    return {
      slug,
      first,
      records,
      minPrice: prices.length ? Math.min(...prices) : null,
      access: [...new Set(records.map((record) => accessLabel(record.accessType)))],
    };
  }).filter((family) => Boolean(family.first));
}

/** The cheapest published plan on the buyer's own account for the product a guide is about, or null. */
function planFor(productSlug?: string) {
  const plans = catalog.filter((record) => record.slug === productSlug && record.accessType === "personal" && !record.requestPrice && Number(record.price) > 0);
  if (!plans.length) return null;
  const cheapest = plans.reduce((low, plan) => (Number(plan.price) < Number(low.price) ? plan : low));
  return { name: baseName(cheapest.name), price: Number(cheapest.price), from: plans.length > 1 };
}

/** One short Bangla message; the last line tells us which guide the buyer came from. */
function askMessage(plan: ReturnType<typeof planFor>, services: Service[]) {
  if (plan) return orderMessage({ ...plan, personal: true });
  if (services.length) return `হ্যালো AI Premium Shop, আমি ${services.map((service) => service.name).join(" / ")} নিয়ে কথা বলতে চাই।\nটাকা দেওয়ার আগে জানাবেন: কী কী থাকবে, কত দিন লাগবে, আর মোট খরচ কত।`;
  return "হ্যালো AI Premium Shop, আপনাদের গাইড পড়ে একটা AI plan নিতে চাই।\nটাকা দেওয়ার আগে জানাবেন: আমার কাজে কোনটা ঠিক হবে, দাম কত, আর কখন চালু হবে।\nকী কাজে লাগবে:";
}

function relatedFor(definition: BlogDefinition) {
  const same = posts.filter((post) => post.slug !== definition.slug && post.categoryKey === definition.categoryKey);
  const others = posts.filter((post) => post.slug !== definition.slug && post.categoryKey !== definition.categoryKey);
  return [...same, ...others].slice(0, 3);
}

export default function BlogPostPage({ postSlug }: { postSlug: string }) {
  const reducedMotion = useReducedMotion();
  const definition = posts.find((post) => post.slug === postSlug);
  const shortlist = useMemo(() => definition ? familiesFor(definition) : [], [definition]);

  if (!definition) {
    return (
      <PageLayout>
        <SEOHead title="Guide not found | AI Premium Shop" description="This AI Premium Shop guide is not available." canonical={`${SITE}/blog`} noindex />
        <div id="main-content" className="mx-auto max-w-3xl px-4 py-24 text-center md:px-8">
          <h1 className="text-3xl font-bold text-white">Guide not found</h1>
          <Link href="/blog" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#f4b942]">Browse current guides <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </PageLayout>
    );
  }

  const canonical = `${SITE}/blog/${definition.slug}`;
  const related = relatedFor(definition);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: definition.title,
    description: definition.description,
    image: OG_IMAGE,
    datePublished: definition.publishedOn,
    // Same rule as scripts/sanitize-blog-prerender.mjs: never earlier than the publish date.
    dateModified: [definition.updatedOn ?? blogGuides.updatedOn, definition.publishedOn].sort().pop(),
    mainEntityOfPage: canonical,
    inLanguage: definition.lang ?? "en",
    author: { "@type": "Organization", name: "AI Premium Shop", url: SITE },
    publisher: { "@type": "Organization", name: "AI Premium Shop", url: SITE },
  };
  const sections = definition.sections ?? [];
  const faq = definition.faq ?? [];
  const faqJsonLd = faq.length
    ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }
    : null;
  const productHref = definition.productSlug ? productPath(definition.productSlug) : null;
  const services = (definition.serviceSlugs ?? []).map((slug) => SERVICES.find((service) => service.slug === slug)).filter((service): service is Service => Boolean(service));
  const serviceHref = services.length ? `/services/${services[0].slug}` : null;
  const plan = planFor(definition.productSlug);
  const askUrl = `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(`${askMessage(plan, services)}\nপেজ: ${canonical}`)}`;
  const priceLabel = plan ? `${plan.name} ${plan.from ? "from " : ""}${formatBDT(plan.price)}/month` : "Plans and prices";

  return (
    <PageLayout>
      <SEOHead title={definition.title} description={definition.description} canonical={canonical} lang={definition.lang} jsonLd={faqJsonLd ? [jsonLd, faqJsonLd] : [jsonLd]} />
      <article id="main-content" className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-14">
        <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Link href="/">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link href="/blog">Blog</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-white">{definition.categoryLabel}</span>
        </nav>

        <motion.header initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-10 max-w-4xl">
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#f4b942]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#f4b942]"><ShieldCheck className="h-3.5 w-3.5" /> Verification-first editorial</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"><CalendarDays className="h-3.5 w-3.5" /> Updated {formatDate(definition.updatedOn ?? blogGuides.updatedOn)}</span>
          </div>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl">{definition.h1}</h1>
          <p className="text-base leading-7 text-slate-300 md:text-lg">{definition.intro}</p>
          {/* The data-testid values are reported as `button_location` by the sitewide WhatsApp click listener. */}
          <div className="mt-5 flex flex-wrap gap-3">
            <a data-testid="blog_intro_whatsapp" href={askUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-5 py-2.5 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask on WhatsApp</a>
            {serviceHref && <Link data-testid="blog_intro_service" href={serviceHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#f4b942]/40 px-5 py-2.5 text-sm font-bold text-[#f4b942]">Service package and price <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
            {productHref && (plan || !serviceHref) && <Link data-testid="blog_intro_prices" href={productHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#f4b942]/40 px-5 py-2.5 text-sm font-bold text-[#f4b942]">{priceLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
          </div>
          {plan && <OrderSteps personal className="mt-5 max-w-2xl" />}
        </motion.header>

        <section className="mb-10 rounded-2xl border border-white/10 bg-[#151b3d] p-6 md:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f4b942]">Decision framework</p>
          <h2 className="text-2xl font-bold text-white">What to verify first</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {definition.checks.map((check, index) => <div key={check} className="rounded-xl border border-white/10 bg-[#0a0e27] p-4"><div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#f4b942]/15 text-xs font-bold text-[#f4b942]">{index + 1}</div><p className="text-sm leading-6 text-slate-300">{check}</p></div>)}
          </div>
        </section>

        {sections.length > 0 && (
          <div className="mb-12 max-w-4xl" data-testid="blog-article">
            {sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="mb-4 text-2xl font-bold text-white">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mb-4 leading-7 text-slate-300">{paragraph}</p>)}
                {section.bullets && (
                  <ul className="space-y-3">
                    {section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 leading-7 text-slate-300"><CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-[#f4b942]" aria-hidden="true" />{bullet}</li>)}
                  </ul>
                )}
                {section.links && (
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {section.links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-[#f4b942] hover:border-[#f4b942]/40">{link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>)}
                  </ul>
                )}
              </section>
            ))}
            {services.length > 0 && (
              <div className="rounded-2xl border border-[#f4b942]/30 bg-[#151b3d] p-6" data-testid="blog-services">
                <h2 className="text-xl font-bold text-white">Service packages for this work</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">Starting fees from our services page. The exact scope, timeline and fee are confirmed in writing on WhatsApp before you pay.</p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {services.map((service) => (
                    <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-xl border border-white/10 bg-[#0a0e27] p-4 transition hover:border-[#f4b942]/40">
                      <p className="font-bold text-white">{service.name}</p>
                      <p className="mt-1 text-sm font-semibold text-[#f4b942]">{servicePriceLabel(service)}</p>
                      <p className="mt-2 text-xs leading-5 text-slate-400">{service.summary}</p>
                    </Link>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href={serviceHref ?? "/services"} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#f4b942] px-5 py-2.5 text-sm font-bold text-[#0a0e27]">View the package <ArrowRight className="h-4 w-4" /></Link>
                  <a href={askUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-5 py-2.5 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
                </div>
              </div>
            )}
            {!services.length && productHref && (
              <div className="rounded-2xl border border-[#f4b942]/30 bg-[#151b3d] p-6">
                <h2 className="text-xl font-bold text-white">See current plans and prices</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">Published Taka prices, plan details and the full question list are on the product page. Confirm the plan on WhatsApp before you pay.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href={productHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#f4b942] px-5 py-2.5 text-sm font-bold text-[#0a0e27]">View plans and prices <ArrowRight className="h-4 w-4" /></Link>
                  <a href={askUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-5 py-2.5 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
                </div>
              </div>
            )}
          </div>
        )}

        {faq.length > 0 && (
          <section className="mb-12 max-w-4xl" aria-labelledby="blog-faq">
            <h2 id="blog-faq" className="mb-5 text-2xl font-bold text-white">Questions and answers</h2>
            <div className="space-y-3">
              {faq.map((item) => (
                <details key={item.q} className="group rounded-xl border border-white/10 bg-[#151b3d] open:border-white/20">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-white [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-semibold">{item.q}</h3>
                    <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 leading-7 text-slate-300">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {shortlist.length > 0 && (
          <section className="mb-12">
            <div className="mb-5 max-w-3xl"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f4b942]">Current AIPS catalog</p><h2 className="text-2xl font-bold text-white">Relevant catalog families</h2><p className="mt-2 text-sm leading-6 text-slate-400">These cards use current public AIPS identity, price and access fields only. They are discovery examples, not rankings, endorsements or proof of a provider entitlement.</p></div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {shortlist.map((family, index) => (
                <motion.article key={family.slug} initial={reducedMotion ? false : { opacity: 0, y: 10 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.12) }} className="rounded-2xl border border-white/10 bg-[#151b3d] p-5">
                  <div className="mb-4 flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10" style={{ backgroundColor: `${family.first.brandColor || "#f4b942"}16` }}><BrandIcon brand={family.first.brand ?? baseName(family.first.name)} color={family.first.brandColor || "#f4b942"} size={25} /></div><div className="min-w-0"><h3 className="font-bold text-white">{baseName(family.first.name)}</h3><p className="mt-1 text-xs text-slate-400">{CATEGORY_LABELS[family.first.category] ?? "AI tool"}</p></div></div>
                  <p className="font-bold text-[#f4b942]">{family.minPrice ? `From ${formatBDT(family.minPrice)}` : "Check current price"}</p>
                  <p className="mt-1 text-xs text-slate-400">{family.access.join(", ")} · {family.records.length} {family.records.length === 1 ? "plan record" : "plan records"}</p>
                  <Link href={productPath(family.slug)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">Current details <ArrowRight className="h-4 w-4" /></Link>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        <ServiceCrossSell location="blog_service_crosssell" className="mb-12" />

        <section className="mb-12 grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="rounded-2xl border border-white/10 bg-[#151b3d]/70 p-6 md:p-8">
            <h2 className="text-xl font-bold text-white">Provider facts and AIPS commercial facts are different</h2>
            <div className="mt-4 space-y-3">
              {[
                "AIPS catalog fields can establish the public product identity, published BDT price and stated access model.",
                "Models, credits, quotas, storage, exports, integrations, licensing and other entitlements are controlled by the provider and can change.",
                "Availability and delivery ETA are order-specific. Confirm them together with the exact access model and applicable terms before payment.",
                "For privacy-sensitive work, choose an access arrangement appropriate to the data you will process and verify the provider's current data controls.",
              ].map((point) => <div key={point} className="flex gap-2.5"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" /><p className="text-sm leading-6 text-slate-300">{point}</p></div>)}
            </div>
          </div>
          <aside className="rounded-2xl border border-white/10 bg-[#151b3d] p-6">
            <h2 className="text-lg font-bold text-white">Need current order details?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">Send the exact tool or workflow. Ask for the current price, access model, availability, provider-controlled limits, delivery ETA and applicable terms before payment.</p>
            <a href={askUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#008236] px-4 py-3 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" /> Ask AIPS</a>
          </aside>
        </section>

        <section className="border-t border-white/10 pt-8">
          <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-xl font-bold text-white">Related decision guides</h2><Link href="/blog" className="text-sm font-semibold text-[#f4b942]">All guides</Link></div>
          <div className="grid gap-3 md:grid-cols-3">{related.map((post) => <Link key={post.slug} href={`/blog/${post.slug}`} className="rounded-xl border border-white/10 bg-[#151b3d] p-4 transition hover:border-[#f4b942]/30"><p className="text-xs font-semibold text-[#f4b942]">{post.categoryLabel}</p><h3 className="mt-2 font-semibold leading-6 text-white">{post.title}</h3></Link>)}</div>
        </section>
      </article>
    </PageLayout>
  );
}
