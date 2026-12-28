import { Link } from "wouter";
import { SEOHead } from "@/components/SEOHead";
import { Navbar } from "@/components/Navbar";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { AIPS_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { breadcrumbSchema, faqSchema } from "@/utils/schemas";
import bnToolPages from "@/generated/bnToolPages.json";

const SITE = "https://aipremiumshop.com";

/**
 * Bangla buyer page for one top-demand tool. All text and prices come from
 * src/generated/bnToolPages.json (scripts/generate-bn-tool-pages.mjs), the same
 * file the static prerender uses, so crawlers and visitors see the same page.
 */
export default function ToolBN({ route }: { route: string }) {
  const page = bnToolPages.pages.find((p) => p.route === route);
  if (!page) return null;
  const crumbs = [{ name: "হোম", href: "/bn" }, { name: page.tool }];
  const waHref = `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(page.whatsappText)}`;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27", color: "#fff" }}>
      <SEOHead
        title={page.title}
        description={page.description}
        canonical={`${SITE}${page.route}`}
        lang="bn-BD"
        jsonLd={[faqSchema(page.faq), breadcrumbSchema([{ name: "হোম", href: `${SITE}/bn` }, { name: page.tool, href: `${SITE}${page.route}` }])]}
        hreflang={page.enRoute ? { "bn-BD": page.route, "en-BD": page.enRoute } : undefined}
      />
      <Navbar />
      <Breadcrumb items={crumbs} />

      <main className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        <section>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{page.h1}</h1>
          <p className="text-lg text-gray-300">{page.what}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppLink href={waHref} productName={page.tool} buttonLocation="bn-tool-hero" className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold text-black" style={{ backgroundColor: "#25d366" }}>
              WhatsApp-এ দাম আর প্ল্যান জানুন
            </WhatsAppLink>
            {page.enRoute && (
              <Link href={page.enRoute} className="inline-flex items-center px-6 py-3 rounded-xl border border-white/20">
                English page
              </Link>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">প্ল্যান আর দাম</h2>
          <ul className="space-y-2">
            {page.plans.map((plan) => (
              <li key={plan.tier} className="flex justify-between rounded-lg border border-white/10 px-4 py-3">
                <span>{page.tool} {plan.tier}</span>
                <span className="font-semibold">{plan.priceText}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-400">দাম প্রোভাইডারের দাম আর ডলার রেটের সাথে বদলাতে পারে। পেমেন্টের আগে WhatsApp-এ চূড়ান্ত দাম নিশ্চিত করা হয়।</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">কী কাজে লাগে</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-200">
            {page.uses.map((use) => <li key={use}>{use}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">কেনার আগে জেনে নিন</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-200">
            {page.limits.map((limit) => <li key={limit}>{limit}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">কীভাবে অর্ডার করবেন</h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-200">
            <li>WhatsApp-এ জানান কোন প্ল্যান চান।</li>
            <li>বর্তমান দাম, অ্যাক্সেস পদ্ধতি আর সময় লিখিতভাবে নিশ্চিত করা হবে।</li>
            <li>নিশ্চিত হওয়ার পর bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।</li>
          </ol>
          <p className="mt-3"><Link href="/how-to-order" className="underline">অর্ডারের পুরো নিয়ম</Link></p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">সাধারণ প্রশ্ন</h2>
          <div className="space-y-4">
            {page.faq.map((item) => (
              <div key={item.q} className="rounded-lg border border-white/10 p-4">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-gray-300">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
