import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/locale";
import { Link } from "wouter";

const STORAGE_KEY = "cookie_consent";
// Page chrome that sits at the bottom of the screen (the mobile order bar, the
// WhatsApp bubble) reads this variable so the notice never covers it.
const HEIGHT_VAR = "--cookie-banner-height";

interface CookieBannerProps {
  onConsent: () => void;
}

/**
 * Cookie notice with two equal choices.
 *   "true"  = accepted: analytics and the pixel may load (onConsent runs).
 *   "false" = declined: nothing loads and the notice does not come back.
 *   no value = not answered yet: nothing loads, the notice shows.
 */
export function CookieBanner({ onConsent }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (consent === "true") onConsent();
    else if (consent === null) setVisible(true);
    // consent === "false": the refusal is remembered, so stay silent.
  }, []);

  // While the notice is open, leave room for it at the bottom of the page and
  // tell fixed bottom elements how tall it is.
  useEffect(() => {
    const el = ref.current;
    if (!visible || !el) return undefined;
    const apply = () => {
      const height = `${Math.ceil(el.getBoundingClientRect().height)}px`;
      document.documentElement.style.setProperty(HEIGHT_VAR, height);
      document.body.style.paddingBottom = height;
    };
    apply();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(apply);
    observer?.observe(el);
    return () => {
      observer?.disconnect();
      document.documentElement.style.removeProperty(HEIGHT_VAR);
      document.body.style.paddingBottom = "";
    };
  }, [visible]);

  const t = useT();

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setVisible(false);
    onConsent();
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, "false");
    setVisible(false);
  };

  if (!visible) return null;

  const buttonClass = "min-h-[44px] flex-1 rounded-lg border px-4 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 sm:flex-none";

  return (
    <section
      ref={ref}
      aria-label={t("Cookie notice", "কুকি নোটিস")}
      data-testid="cookie-notice"
      className="fixed bottom-0 inset-x-0 z-50 flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-8"
      style={{ backgroundColor: "#151b3d", borderTop: "1px solid rgba(255,255,255,0.1)", minHeight: "56px" }}
    >
      <p className="text-xs md:flex-1" style={{ color: "#c9ceda" }}>
        {t("We use cookies to improve your experience.", "আপনার অভিজ্ঞতা উন্নত করতে আমরা কুকি ব্যবহার করি।")}{" "}
        <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center underline hover:text-white" style={{ color: "#c9ceda" }}>
          {t("Privacy Policy", "প্রাইভেসি পলিসি")}
        </Link>
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={decline}
          data-testid="cookie-decline"
          className={buttonClass}
          style={{ backgroundColor: "#f4b942", color: "#0a0e27", borderColor: "#f4b942" }}
        >
          {t("No thanks", "না, ধন্যবাদ")}
        </button>
        <button
          type="button"
          onClick={accept}
          data-testid="cookie-accept"
          className={buttonClass}
          style={{ backgroundColor: "#f4b942", color: "#0a0e27", borderColor: "#f4b942" }}
        >
          {t("Accept", "ঠিক আছে")}
        </button>
      </div>
    </section>
  );
}
