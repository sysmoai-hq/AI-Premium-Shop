import { Gift, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import program from "../../data/referral-program.json";

const SITE = "https://aipremiumshop.com";
const WHATSAPP = `https://wa.me/8801865385348?text=${encodeURIComponent(program.whatsappText)}`;

// The rules come from data/referral-program.json (owner decision 2026-12-11), the same file the
// prerendered HTML is built from, so the page and the crawler copy cannot drift.
export default function ReferralPage() {
  return (
    <PageLayout>
      <SEOHead title={program.title} description={program.description} canonical={`${SITE}${program.path}`} lang="bn-BD" />
      <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Referral" }]} />

      <div id="main-content" lang="bn" className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
        <header className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#f4b942]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#f4b942]"><Gift className="h-3.5 w-3.5" /> Referral</div>
          <h1 className="text-3xl font-bold text-white md:text-5xl">{program.h1}</h1>
          <p className="mt-4 text-base leading-7 text-slate-300">{program.intro}</p>
        </header>

        <section className="mt-10" aria-labelledby="referral-how">
          <h2 id="referral-how" className="text-2xl font-bold text-white">কীভাবে কাজ করে</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {program.steps.map((step, index) => (
              <li key={step} className="rounded-2xl border border-white/10 bg-[#151b3d] p-5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4b942]/15 text-xs font-bold text-[#f4b942]">{index + 1}</div>
                <p className="mt-3 text-sm leading-6 text-slate-200">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 rounded-2xl border border-white/10 bg-[#151b3d] p-6" aria-labelledby="referral-rules" data-testid="referral-rules">
          <h2 id="referral-rules" className="text-xl font-bold text-white">নিয়ম</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
            {program.rules.map((rule) => <li key={rule} className="flex gap-2"><span aria-hidden="true" className="text-[#f4b942]">•</span><span>{rule}</span></li>)}
          </ul>
        </section>

        <aside className="mt-10 rounded-2xl border border-white/10 bg-[#151b3d] p-6 text-center">
          <h2 className="text-lg font-bold text-white">কোড পাবেন WhatsApp-এ, order-এর পরে</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-300">Order বা referral নিয়ে প্রশ্ন থাকলে WhatsApp-এ লিখুন।</p>
          <WhatsAppLink href={WHATSAPP} productName="referral" buttonLocation="referral_page" data-testid="referral-whatsapp" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-5 py-3 text-sm font-bold text-white hover:bg-[#00993f]"><MessageCircle className="h-4 w-4" /> WhatsApp-এ লিখুন</WhatsAppLink>
          <p className="mt-4 text-sm text-slate-400"><Link href="/products" className="hover:text-white">সব AI tool দেখুন</Link> · <Link href="/how-to-order" className="hover:text-white">কীভাবে order করবেন</Link></p>
        </aside>
      </div>
    </PageLayout>
  );
}
