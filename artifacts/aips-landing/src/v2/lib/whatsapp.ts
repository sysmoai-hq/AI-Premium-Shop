import { AIPS_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import type { T } from "../i18n";

/**
 * v2 WhatsApp links. The number is imported from the governed module (never
 * retyped here). Messages come from the dictionary and carry the page and
 * language so the owner can see what the visitor was looking at. No access
 * model wording appears in any v2 message.
 */
export type WaContext = { page: string; langName: string };

export function waHref(message: string): string {
  return `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function generalMessage(t: T, ctx: WaContext): string {
  return t("waMsgGeneral", { page: ctx.page, lang: ctx.langName });
}

export function itemMessage(t: T, ctx: WaContext, item: string, plan: string): string {
  return t("waMsgItem", { item, plan, page: ctx.page, lang: ctx.langName });
}

export function serviceMessage(t: T, ctx: WaContext, item: string): string {
  return t("waMsgService", { item, page: ctx.page, lang: ctx.langName });
}
