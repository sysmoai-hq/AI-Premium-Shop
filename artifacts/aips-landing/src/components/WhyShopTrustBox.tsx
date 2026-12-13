import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import trustBox from "../../data/trust-box.json";

type TrustItem = { id: string; heading: string; text: string; link?: { href: string; label: string } };

// "কেন AI Premium Shop": the same Bangla lines on every product page and money page. The copy lives in
// data/trust-box.json so the prerendered HTML (scripts/lib/trust-box.mjs) and this component cannot drift.
export function WhyShopTrustBox({ className = "" }: { className?: string }) {
  const items = trustBox.items as TrustItem[];
  return (
    <section lang="bn" aria-labelledby="why-shop-title" data-testid="why-shop-trust-box" className={`rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6 ${className}`}>
      <h2 id="why-shop-title" className="text-xl font-bold text-white">{trustBox.title}</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} data-trust-item={item.id} className="flex gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold text-white">{item.heading}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-300">{item.text}</p>
              {item.link && <Link href={item.link.href} className="mt-1 inline-block text-sm font-semibold text-[#f4b942] hover:underline">{item.link.label}</Link>}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm"><Link href={trustBox.referral.href} className="font-semibold text-[#f4b942] hover:underline">{trustBox.referral.label}</Link></p>
    </section>
  );
}
