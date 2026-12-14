import servicesData from "../../data/services.json";

export type Service = {
  slug: string;
  name: string;
  group: "ai" | "business";
  priceBdt: number;
  priceSuffix: string;
  duration: string;
  summary: string;
  audience?: string;
  features: string[];
  steps?: string[];
  limitations: string[];
};

export const SERVICES = servicesData.services as Service[];
export const AI_SERVICES = SERVICES.filter((service) => service.group === "ai");
export const BUSINESS_SERVICES = SERVICES.filter((service) => service.group !== "ai");

export function servicePriceLabel(service: Service) {
  const amount = `BDT ${Number(service.priceBdt).toLocaleString("en-BD")}`;
  if (service.priceSuffix === "from") return `From ${amount}`;
  if (service.priceSuffix === "setup from") return `From ${amount} setup`;
  if (service.priceSuffix === "per month from") return `From ${amount}/month`;
  return amount;
}

export function serviceWhatsApp(service: Service) {
  return `https://wa.me/8801865385348?text=${encodeURIComponent(`Hi AI Premium Shop, I want to know about the ${service.name} package.\nMy work/business: \nWhat I need: `)}`;
}

export const SERVICES_WHATSAPP = `https://wa.me/8801865385348?text=${encodeURIComponent("Hi AI Premium Shop, I want to know about your services.\nMy work/business: \nWhat I need: ")}`;

export function serviceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

// Business-type subscriptions (ChatGPT Business, Claude Team, Google Workspace and the like) are bought for a team,
// so their product pages also point to the team workshop.
const TEAM_WORDS = /\b(team|business|workspace|enterprise)\b/i;

export function isTeamProduct(slug: string, name: string, planNames: string[] = []) {
  return [slug.replace(/-/g, " "), name, ...planNames].some((text) => TEAM_WORDS.test(text));
}

// GA4 event for a click from a subscription page to a service page. Only controlled identifiers are sent.
export function trackServiceCrossSell(serviceSlug: string, buttonLocation: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "service_crosssell_click", {
    service_slug: serviceSlug,
    page_path: window.location.pathname,
    button_location: buttonLocation,
  });
}
