# WhatsApp presses, counted by page

Added 2026-12-29. Before this, a WhatsApp press was reported only to Google Analytics, and only after cookie
consent, so most presses were not counted.

## What is counted
Each press of a `wa.me` link sends one empty `POST /api/wa-click/<page path>` (`home` for `/`). The Worker answers
204 and stores nothing. No cookie value we set, name, phone number, message text or visitor identifier is sent.

## Reading it
Cloudflare GraphQL, zone `aipremiumshop.com`, dataset `httpRequestsAdaptiveGroups`. On the current plan only about
the last week is kept, so read it at least weekly and write the total down.

    httpRequestsAdaptiveGroups(
      limit: 200
      filter: { datetime_geq: "...", datetime_leq: "...", clientCountryName: "BD",
                clientRequestHTTPMethodName: "POST", clientRequestPath_like: "/api/wa-click/%" }
      orderBy: [count_DESC]
    ) { count dimensions { clientRequestPath } }

Compare with visits by page from Web Analytics (`rumPageloadEventsAdaptiveGroups`), then with new paid rows in the
order sheet: visits -> presses -> new orders.

## Limits
- A press is not a sent message, and one person can press twice.
- Anyone can send the request by hand, so keep the BD filter and distrust sudden jumps.
- Browser tests run against a local server, so their presses do not reach production.
