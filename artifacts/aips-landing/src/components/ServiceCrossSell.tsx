import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { serviceBySlug, servicePriceLabel, trackServiceCrossSell } from "@/lib/services";

const WHATSAPP = "https://wa.me/8801865385348";

// Business services shown to subscription readers. Names, prices and links come from data/services.json;
// only the short Bangla line is written here. A slug missing from services.json is skipped, never shown stale.
const PICKS: { slug: string; title: string; line: string }[] = [
  { slug: "ai-customer-support-assistant", title: "AI চ্যাটবট", line: "ওয়েবসাইটে কাস্টমারের সাধারণ প্রশ্নের উত্তর দেয়, লিড জমা রাখে।" },
  { slug: "lead-automation-setup", title: "লিড অটোমেশন", line: "নতুন ইনকোয়ারি এলেই নোটিফিকেশন, লিড এক জায়গায়, ফলো-আপ সাজানো।" },
  { slug: "custom-ai-agent-workflow-build", title: "কাস্টম AI এজেন্ট", line: "আপনার ব্যবসার একটা নির্দিষ্ট কাজের জন্য AI এজেন্ট বা ওয়ার্কফ্লো।" },
  { slug: "business-website-pro", title: "বিজনেস ওয়েবসাইট", line: "লিড আনার জন্য বানানো সাইট, অ্যানালিটিক্স আর SEO সহ।" },
];

export function ServiceCrossSell({ location, className = "" }: { location: string; className?: string }) {
  const items = PICKS.flatMap((pick) => {
    const service = serviceBySlug(pick.slug);
    return service ? [{ ...pick, service }] : [];
  });
  if (!items.length) return null;
  const href = `${WHATSAPP}?text=${encodeURIComponent("হ্যালো AI Premium Shop, আমার ব্যবসার জন্য AI সেবা নিয়ে জানতে চাই।\nআমার ব্যবসা:\nকী দরকার:")}`;

  return (
    <section aria-labelledby={`service-crosssell-${location}`} data-testid="service-crosssell" className={`rounded-2xl border border-[#f4b942]/20 bg-[#f4b942]/[0.06] p-5 md:p-6 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id={`service-crosssell-${location}`} className="text-xl font-bold text-white">ব্যবসার জন্য AI সেবা</h2>
          <p className="mt-1 text-sm leading-6 text-slate-300">সাবস্ক্রিপশনের পাশাপাশি আমরা নিজেরাই সেটআপ করে দিই। সেবার ফি আলাদা।</p>
        </div>
        <Link href="/services" onClick={() => trackServiceCrossSell("all-services", location)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#f4b942]">সব সেবা <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ slug, title, line, service }) => (
          <li key={slug}>
            <Link href={`/services/${slug}`} onClick={() => trackServiceCrossSell(slug, location)} data-service-slug={slug} className="flex h-full min-h-11 flex-col rounded-xl border border-white/10 bg-[#151b3d] p-4 transition hover:border-[#f4b942]/40">
              <span className="font-bold text-white">{title}</span>
              <span className="mt-1 text-sm leading-6 text-slate-300">{line}</span>
              <span className="mt-auto pt-2 text-sm font-bold text-[#f4b942]">{servicePriceLabel(service)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <WhatsAppLink href={href} productName="business-ai-services" buttonLocation={location} data-testid="service-crosssell-whatsapp" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-4 py-2 text-sm font-bold text-white hover:bg-[#00993f]">
        <MessageCircle className="h-4 w-4" /> WhatsApp-এ জিজ্ঞেস করুন
      </WhatsAppLink>
    </section>
  );
}
