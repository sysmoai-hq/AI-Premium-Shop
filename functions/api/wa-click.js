// Counts a press of a WhatsApp link: POST /api/wa-click/<page path>, sent by
// artifacts/aips-landing/src/lib/whatsappClickCount.ts.
//
// Nothing is read from the request and nothing is stored or logged here. The
// count is Cloudflare's own number of requests per path
// (ops/commerce/WHATSAPP-CLICK-COUNT.md).
export function onRequest({ request }) {
  const headers = { "Cache-Control": "no-store" };
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { ...headers, Allow: "POST" } });
  return new Response(null, { status: 204, headers });
}
