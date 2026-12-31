# AARUVISH.COM — Phase 03 integrated frontend

This package preserves the bilingual v1.3 homepage and five initiative pages and adds the Phase 03 product/programme enquiry experience.

## Run
1. Open this folder (the one containing package.json) in VS Code.
2. Run `npm.cmd install`
3. Run `npm.cmd run dev`
4. For a production build check, run `npm.cmd run build`.

## Included
- Premium bilingual homepage and five connected initiative pages.
- Product-specific enquiry quantity rules and course registration fields.
- PhonePe UPI-only payment workflow description after quotation approval.
- Courier fulfilment with separately confirmed courier charges.
- Owner decisions and outstanding requirements in `PHASE_03_DATA_REQUIRED.md`.

## Important
This is a frontend-only implementation. Enquiries are stored in the visitor's browser for demonstration and do not reach AARUVISH. PhonePe is not connected. No student dashboard, LMS, learning platform, study-material system or online examination is included. A secure backend and central admin integration are required before live use.

## Phase 04 – Website Enquiries and Central Super Admin

- Open the public website normally. The Super Admin demonstration is available at `/#admin`.
- Product and programme requests submitted through the Phase 03 forms are stored in the browser's `localStorage` under `aaruvish_phase03_requests`.
- The admin view lists requests across all five initiatives, supports search and initiative/status filters, allows local status updates, and exports a CSV.
- Customer login, My Account, student dashboard, LMS, study-material library, online examinations and student document uploads are intentionally excluded.

**Important prototype limitation:** Phase 04 is a browser-local frontend demonstration. Records are not shared across devices or users, and the admin route is not protected by server authentication. Do not use it for real customer data or live business operations yet. A secure backend, database, authenticated admin access, server-side validation and deployment are required before production. PhonePe UPI integration remains a later phase.


## Phase 04 v1.8 — Central Admin UI prototype
- Replaces the limited enquiry-only admin screen with a single-admin workspace.
- Navigation covers Dashboard, Enquiries, Quotations, Orders, Payments, Courier & Delivery, Product Management, Programme Management, Registrations, Initiative Management, Website Content, Reports and Settings.
- Staff Management is intentionally excluded: one administrator manages the entire business.
- The dashboard shows the approved order journey: enquiry → availability check → quotation → customer acceptance → Razorpay verification → packing → Delhivery shipment → delivery.
- Product catalogue demo supports adding and activating/deactivating items in browser localStorage.
- Enquiry list reads the existing browser-local Phase 03 records and supports status changes and CSV export.

### Important implementation boundary
This v1.8 package is a **local admin-interface prototype**, not a production-ready admin system. Most modules are interface placeholders pending secure API/database implementation. Enquiries still use localStorage in the current public form; product demo data is browser-local. There is no real admin login, Supabase persistence, quotation persistence, Razorpay transaction reconciliation, Delhivery booking/API or live shipment tracking yet. Do not enter real customer/payment data or deploy as an operational admin until these are implemented and security-tested.
