# AARUVISH.COM V2.0 — implementation status

## Baseline and scope
This package is built from the uploaded `AARUVISH_COM_PHASE_04_V1.9_FUNCTIONAL_ADMIN_IMPLEMENTATION.zip` source. The approved five-initiative identity, existing React/Vite site, visual system and single-owner administration model are retained. Razorpay is the selected gateway.

## Implemented in this development package
- Replaced the former admin placeholder screens with working browser-preview workspaces.
- Seeded the requested initial product catalogue (45 entries) across all five initiatives. Product create, edit, activate/deactivate and catalogue CSV export are available.
- Added programme create/edit, registration create/edit, enquiry search/filter/status updates, quotation draft calculation with separate delivery charge, quotation status workflow, accepted-quotation order creation, order processing status, manual shipment/AWB records, initiative copy editing, homepage banner editing and CSV exports.
- Added expanded Supabase SQL data model for products, programmes, registrations, quotations/items, orders, payments/refunds, shipments, initiatives, website content, audit records and Razorpay webhook event IDs.
- Razorpay remains the selected payment gateway. The admin UI deliberately does not allow a browser user to mark a payment as verified.

## Important current limitation
The admin workspaces currently persist preview data in browser `localStorage`. This is a functional interface prototype, not a multi-device central database. The existing Express/Supabase API still only implements the original enquiry and partial Razorpay endpoints. The new tables are schema foundations and are not yet wired to full CRUD API routes.

## Not production-ready
Before live use, engineering work remains:
1. Implement secure single-admin authentication (hashed credentials, secure HttpOnly cookie/session, expiry, CSRF protections, rate limits and audit logging). Remove direct hash-based admin access or protect it.
2. Implement and validate authenticated API routes for every admin entity; migrate all UI persistence away from localStorage.
3. Harden Razorpay: validate order/payment/quotation association, amount and currency; add idempotent webhook event storage, duplicate/retry handling, refund API and reconciliation; verify account and payment-method activation in merchant dashboard.
4. Implement Delhivery API booking/tracking only after credentials and API access are confirmed. Until then, manual AWB records are only administrative notes.
5. Add storage-backed image uploads, server-side validation, database constraints, automated tests and deployment/rollback procedure.
6. Test authorization, payment success/failure/cancellation, duplicate webhook events, refunds, order state transitions, shipment exceptions and backups.

## Run the preview
```powershell
npm.cmd install
npm.cmd run dev
```
Open the Vite URL and use the Super Admin link in the site footer. Preview records are stored in that browser only.

## Build validation
```powershell
npm.cmd run build
```

Do not put `.env`, API keys, Supabase service-role keys or merchant secrets in the archive or frontend. Configure secrets only in server environment variables after secure backend work is complete.
