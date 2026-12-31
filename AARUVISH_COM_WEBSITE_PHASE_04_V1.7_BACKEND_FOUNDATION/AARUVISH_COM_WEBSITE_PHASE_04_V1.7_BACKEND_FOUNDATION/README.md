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
