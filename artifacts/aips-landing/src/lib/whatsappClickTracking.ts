/**
 * Sitewide WhatsApp click measurement.
 *
 * Most WhatsApp links on the site are plain anchors, so only the few that use
 * WhatsAppLink or the homepage bridge reported `whatsapp_click`. This listener
 * reports every other click on a wa.me link. Links that already report the
 * event themselves carry `data-wa-tracked` and are skipped, so nothing is
 * counted twice. It sends nothing unless analytics is already loaded, which
 * only happens after cookie consent.
 */
let installed = false;

export function installWhatsAppClickTracking(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null;
      if (!link || link.hasAttribute("data-wa-tracked")) return;

      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          product_name: "unknown",
          page_path: window.location.pathname,
          button_location: link.getAttribute("data-testid") ?? "page_link",
        });
      }
    },
    { capture: true },
  );
}
