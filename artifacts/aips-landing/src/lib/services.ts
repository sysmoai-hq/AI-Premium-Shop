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
  if (service.priceSuffix === "from") return `${amount} থেকে`;
  if (service.priceSuffix === "setup from") return `${amount} setup থেকে`;
  if (service.priceSuffix === "per month from") return `${amount}/month থেকে`;
  return amount;
}

export function serviceWhatsApp(service: Service) {
  return `https://wa.me/8801865385348?text=${encodeURIComponent(`Hi AI Premium Shop, I want to know about the ${service.name} package.`)}`;
}
