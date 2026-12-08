import { MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { WhatsAppLink } from "@/components/WhatsAppLink";

const WHATSAPP = "https://wa.me/8801865385348";

// Shown on product pages and the single-plan money pages. The WhatsApp message names the package and the tool,
// so staff can tell a service enquiry from a plan order.
export function SetupHelpStrip({ tool, className = "" }: { tool: string; className?: string }) {
  const href = `${WHATSAPP}?text=${encodeURIComponent(`Hi AI Premium Shop, I want to know about the AI Workspace Setup + Training package for ${tool}.`)}`;
  return (
    <section className={`rounded-2xl border border-[#f4b942]/20 bg-[#f4b942]/[0.06] p-6 ${className}`} data-testid="service-upsell">
      <h2 className="text-xl font-bold text-white">Want it set up for your work?</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">A plan is only the start. AIPS can set up the tool on your own account, write prompts for your job and train you or your team on a live call. Service fees are separate from the subscription.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/services/ai-workspace-setup-training" className="inline-flex min-h-11 items-center rounded-xl border border-[#f4b942]/40 px-4 py-2 text-sm font-bold text-[#f4b942] hover:bg-[#f4b942]/10">Setup + training, BDT 2,990</Link>
        <WhatsAppLink href={href} productName="ai-workspace-setup-training" buttonLocation="product_service_upsell" data-testid="service-upsell-whatsapp" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-4 py-2 text-sm font-bold text-white hover:bg-[#00993f]"><MessageCircle className="h-4 w-4" /> Ask about setup on WhatsApp</WhatsAppLink>
        <Link href="/services" className="inline-flex min-h-11 items-center rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/5">All AI services</Link>
      </div>
    </section>
  );
}
