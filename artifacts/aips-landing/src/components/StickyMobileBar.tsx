import { useEffect, useState } from "react";
import { MIN_PRICE, taka } from "@/lib/catalogStats";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_LINK = "https://wa.me/8801865385348";

interface StickyMobileBarProps {
  heroRef?: React.RefObject<HTMLElement | null>;
}

export function StickyMobileBar({ heroRef }: StickyMobileBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (heroRef) {
      const observer = new IntersectionObserver(
        ([entry]) => setVisible(!entry.isIntersecting),
        { threshold: 0 }
      );
      if (heroRef.current) observer.observe(heroRef.current);
      return () => observer.disconnect();
    } else {
      const onScroll = () => setVisible(window.scrollY > 200);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, [heroRef]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-white/10"
          style={{ backgroundColor: "#0a0e27", bottom: "var(--cookie-banner-height, 0px)" }}
          data-testid="sticky-mobile-bar"
        >
          <div className="flex items-center justify-between px-4 py-3 gap-4">
            <div>
              <div className="text-xs" style={{ color: "#c9ceda" }}>AI tools starting from</div>
              <div className="text-lg font-semibold text-white">{taka(MIN_PRICE)}/month</div>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap"
            >
              Order Now
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
