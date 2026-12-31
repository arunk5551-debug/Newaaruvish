# AARUVISH Phase 04 v1.7 — Backend foundation

This package preserves the v1.6 bilingual React/Vite website and adds an Express API, Supabase schema, and Razorpay test-mode server endpoints. It is a development foundation, not a live-ready payment system.

## Your current account state
- Razorpay: existing Business account, API keys not yet available.
- Payment preference: UPI only (must be enabled/confirmed in Razorpay dashboard).
- Domain: purchased.
- Hosting: Hostinger.

## 1. Create Supabase database
1. Create a project at https://supabase.com/.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy Project URL and service-role key from Project Settings → API. Keep service-role key server-side only.

## 2. Configure API
1. Copy `server/.env.example` to `server/.env`.
2. Fill Supabase values. Generate a long random `ADMIN_API_TOKEN`.
3. Do not commit `.env`, send secrets in chat, or put service-role/Razorpay secret in frontend code.
4. Install dependencies: `npm.cmd install`.
5. Start API: `npm.cmd run server`.
6. In another terminal start website: `npm.cmd run dev`.
7. Check `http://localhost:4000/api/health`.

## 3. Razorpay account/API key access
Your account currently does not expose API keys. In Razorpay Dashboard, complete merchant activation/KYC and request Website/App Payment Gateway/API access. Then switch to Test Mode → Account & Settings → API Keys → Generate Test Key. If the API Keys menu is missing, contact Razorpay support/account owner; a Business/QR account alone does not prove Website Payment Gateway API access is activated. Do not generate or use live keys yet.

Official links:
- Account setup: https://razorpay.com/docs/payments/set-up
- Sandbox: https://razorpay.com/docs/api/sandbox-setup
- Web integration: https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps
- Webhooks: https://razorpay.com/docs/webhooks

## 4. UPI-only setting
UPI-only checkout must be confirmed with Razorpay for your merchant account and current checkout product. Do not assume the frontend can securely enforce accepted payment instruments. Verify enabled payment methods in Razorpay Dashboard / with support before going live.

## 5. API endpoints included
- `GET /api/health` — configuration status only.
- `POST /api/enquiries` — validates and stores public enquiry in Supabase.
- `GET /api/admin/enquiries` — requires `Authorization: Bearer ADMIN_API_TOKEN`.
- `PATCH /api/admin/enquiries/:id/status` — requires admin token.
- `POST /api/payments/create-order` — server creates order only when an enquiry has admin-approved amount in paise.
- `POST /api/payments/verify` — server-side signature + captured-status verification.
- `POST /api/payments/webhook` — verifies Razorpay webhook signature.

## 6. Important integration status
The backend routes and SQL are included, but the current v1.6 frontend form and admin screen still need to be wired to these API routes and protected with a proper admin sign-in flow before operational use. Do not treat browser-local demo records as centrally stored. The included admin token is a temporary server-to-server protection mechanism, not a finished human admin login.

## 7. Hostinger deployment
Hostinger's Node.js web-app deployment supports Express and can connect to Supabase. Confirm your exact plan's Node.js web-app availability in hPanel. Configure all `.env` values in Hostinger environment variables, deploy backend and frontend, set `ALLOWED_ORIGINS` to your HTTPS domain, and configure Razorpay webhook URL as `https://YOUR_DOMAIN/api/payments/webhook`. Use HTTPS. Never deploy `.env` inside a public static directory.

## 8. Before accepting real orders
- Complete human admin authentication/roles and wire admin UI to protected endpoints.
- Wire the public form to `POST /api/enquiries`.
- Build quotation approval UI that writes `approved_total_paise` and status after admin action.
- Test UPI success, failure, cancellation, webhook retries and duplicate events.
- Verify captured status and reconciliation in Razorpay Dashboard.
- Use live keys only after KYC, payment method approval and end-to-end testing.


## Admin architecture decision
AARUVISH uses one administrator account only. No staff accounts, staff roles or staff-management module. The administrator manages all five initiatives, enquiries, quotations, orders, payments, packing and Delhivery delivery from one central workspace.
