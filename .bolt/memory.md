# Project memory

## Product intent & audience

- E-commerce site ("Print and Peel") selling printed products; built with Vite + React.
- Checkout currently saves orders to a database first, with a WhatsApp order option available afterward (restored database flow; user previously had a WhatsApp-only flow — status unconfirmed).
- Founder: Rudransh Gupta. Site contact: printandpeep521@gmail.com → use `printandpeel521@gmail.com` everywhere emails appear.

## Brand personality & voice

- Small-business / founder-led brand; founder credit is displayed prominently.

## Visual design & UX direction

- Footer includes a copyright line with founder credit and a contact email link.
- About page has a highlighted founder line with contact email beneath it.

## Decisions, constraints & rationale

- Founder credit ("Founded by Rudransh Gupta") added in footer (all pages) and About page.
- Contact email updated to `printandpeel521@gmail.com` across footer, About, and all policy pages (Privacy, Terms, Shipping, Cancellation & Refunds), both link hrefs and visible text.
- Supabase dependencies were refreshed to fix a build error from stale installed modules; Supabase import in checkout retained intentionally.

## Open questions & assumptions

- Confirm whether the user wants the database-first checkout restored (current state) or the pure WhatsApp-only ordering flow back.
- Database credentials/auth details are handled via secure storage; never store tokens or keys in memory.