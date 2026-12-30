import { Navbar } from "@/components/Navbar";
import { BanglaVersionLink } from "@/components/BanglaVersionLink";
import { PageFooter } from "@/components/PageFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BackToTop } from "@/components/BackToTop";
import { TierASeoLayer } from "@/components/TierASeoLayer";

interface PageLayoutProps {
  children: React.ReactNode;
  /** Page-specific WhatsApp message for the header, floating and footer buttons. */
  whatsapp?: { href: string; productName: string; label?: string };
}

export function PageLayout({ children, whatsapp }: PageLayoutProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27", color: "#fff" }}>
      <Navbar whatsapp={whatsapp} />
      <BanglaVersionLink />
      <main className="pb-16 lg:pb-0">
        {children}
      </main>
      <TierASeoLayer />
      <PageFooter whatsappHref={whatsapp?.href} />
      <FloatingWhatsApp whatsapp={whatsapp} />
      <BackToTop />
    </div>
  );
}
