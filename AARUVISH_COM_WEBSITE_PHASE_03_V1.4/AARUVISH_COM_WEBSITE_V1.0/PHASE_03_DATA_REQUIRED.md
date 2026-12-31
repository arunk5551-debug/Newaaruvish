# AARUVISH.COM Phase 03 — owner data required before launch

This package adds bilingual product/programme enquiry and quotation-request UI to the existing v1.3 project.

## Implemented in this starter
- Product/programme selection on each of the five initiative pages.
- Requested quantity and unit; optional pack preference for products.
- Customer name, phone, optional email, location and notes.
- Additional qualification and preferred learning mode fields for Wisdom to Wings.
- No public prices or stock claims are invented.
- Four-step quote-first flow: request → AARUVISH confirms availability and price → customer accepts → online payment.
- Browser-local request preview saved under `aaruvish_phase03_requests` in localStorage.
- English/Hindi labels for the new flow.

## Important production boundary
This is a front-end Phase 03 implementation. Requests are stored only in the visitor's browser for demonstration; they are NOT sent to AARUVISH, not visible to an administrator, and not a production order system. Payment is intentionally NOT activated. Do not accept real orders/payments until the server, database, authenticated admin quotation workflow, payment verification and webhook are deployed and tested.

## Information required from AARUVISH owner

### A. All products
For every product: final display name (English/Hindi), approved description, actual product photographs, ingredients/composition where relevant, net pack sizes, unit, current availability rule, storage/shelf-life, allergens/label information for foods, dispatch/pickup/delivery areas, and whether made-to-order or batch-limited.

### B. Soil to Soul
Confirm exact product names and spellings; full form of WDC; whether BhoomiSaar is approved as the manure name; product composition, intended use, quality/label details, pack units, safety/handling directions and supporting evidence for any agronomic claims. Do not publish dosages or performance claims until approved.

### C. Mushroom Mantra / Harvest to Heritage / Earth to Essence
Confirm actual pack sizes, product specifications, ingredient declarations, food licence display preference, batch availability, shelf life, storage, allergen/cross-contact declarations, and product photos. Do not infer organic certification or health claims.

### D. Wisdom to Wings
For each programme: eligibility, age/class/qualification, subjects, mode, location, duration, batch start date, class schedule, seat availability, fee/instalment terms, documents required, cancellation/refund policy and contact person.

### E. Customer and order operations
Official business name, customer support phone, WhatsApp, email, address, order fulfilment process, quotation validity, tax/GST treatment if applicable, shipping charges, delivery timelines, cancellation/refund policy, privacy policy and terms.

### F. Payment gateway
Confirm the merchant account and gateway (Razorpay is only a proposed option, not yet connected), account activation/KYC, settlement bank account, test API key configuration and production domain. Never share API secrets in chat or source code. Use server-side secrets only.

## Recommended live payment architecture
1. Admin creates/approves a quotation and fixed total on the server.
2. Customer accepts the quotation.
3. Server creates a gateway order for that exact amount.
4. Checkout receives only the public key and server-created order ID.
5. Server verifies the payment signature and payment status; webhook updates the order.
6. Mark as paid only after verified/captured payment. Keep initiative ID and quotation ID with every transaction.

Razorpay documentation: https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps and https://razorpay.com/docs/webhooks
