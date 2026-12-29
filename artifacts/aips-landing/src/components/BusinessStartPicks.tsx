import { MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { AIPS_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { serviceBySlug, servicePriceLabel } from "@/lib/services";

// Three packages to start from, in Bangla, above the full list of twenty. Names, prices and scope come from
// data/services.json; only the short "for whom / what you get" lines are written here and must stay inside
// that scope. A slug missing from services.json is skipped, never shown stale.
const PICKS: { slug: string; title: string; who: string; get: string }[] = [
  {
    slug: "google-business-local-seo",
    title: "Google-এ আপনার দোকান",
    who: "দোকান, ক্লিনিক, কোচিং বা রেস্টুরেন্ট, যেখানে কাস্টমার এলাকা ধরে খোঁজেন।",
    get: "Google Business Profile সাজানোর নির্দেশনা, ঠিকানা আর তথ্যের মিল দেখা, এলাকার সার্চের শব্দ, আর রিভিউ নেওয়ার পরামর্শ।",
  },
  {
    slug: "ai-workspace-setup-training",
    title: "নিজের কাজে AI চালু করা",
    who: "ফ্রিল্যান্সার, উদ্যোক্তা বা চাকরিজীবী, যাঁর AI প্ল্যান আছে কিন্তু কাজে লাগছে কম।",
    get: "আপনার account-এ সেটআপ, আপনার কাজের অন্তত ১৫টা prompt, ৬০ মিনিটের ভিডিও কল, আর ৭ দিন WhatsApp-এ প্রশ্নের উত্তর।",
  },
  {
    slug: "team-ai-training-workshop",
    title: "পুরো টিমকে AI শেখানো",
    who: "এজেন্সি, অনলাইন দোকান, স্কুল বা অফিস, ১০ জন পর্যন্ত।",
    get: "৩ ঘণ্টার লাইভ অনলাইন ক্লাস, আপনার টিমের আসল কাজ ধরে অনুশীলন, আর টিমের জন্য prompt-এর তালিকা।",
  },
];

export function BusinessStartPicks({ className = "" }: { className?: string }) {
  const items = PICKS.flatMap((pick) => {
    const service = serviceBySlug(pick.slug);
    return service ? [{ ...pick, service }] : [];
  });
  if (!items.length) return null;

  return (
    <section lang="bn" aria-labelledby="business-start-title" data-testid="business-start-picks" className={`rounded-2xl border border-[#f4b942]/20 bg-[#f4b942]/[0.06] p-5 md:p-6 ${className}`}>
      <h2 id="business-start-title" className="text-2xl font-bold text-white">ছোট ব্যবসার জন্য এখান থেকে শুরু করুন</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">কী পাবেন আর কত লাগবে, কাজ শুরুর আগেই লিখে জানাই। AI প্ল্যানের দাম আলাদা।</p>
      <ul className="mt-5 grid gap-4 lg:grid-cols-3">
        {items.map(({ slug, title, who, get, service }) => {
          const message = `হ্যালো AI Premium Shop, আমি "${title}" সেবাটা (${service.name}) নিতে চাই।\nআমার ব্যবসা: \nকী দরকার: \nটাকা দেওয়ার আগে কাজের তালিকা, সময় আর ফি জানাবেন।`;
          return (
            <li key={slug} data-service-slug={slug} className="flex flex-col rounded-xl border border-white/10 bg-[#151b3d] p-5">
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="mt-1 text-xl font-extrabold text-[#f4b942]">{servicePriceLabel(service)}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">কার জন্য:</strong> {who}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300"><strong className="text-white">কী পাবেন:</strong> {get}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <WhatsAppLink href={`https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} productName={slug} buttonLocation="services_start_picks" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#008236] px-4 py-2 text-sm font-bold text-white hover:bg-[#00993f]">
                  <MessageCircle className="h-4 w-4" /> WhatsApp-এ কথা বলুন
                </WhatsAppLink>
                <Link href={`/services/${slug}`} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/5">বিস্তারিত</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
