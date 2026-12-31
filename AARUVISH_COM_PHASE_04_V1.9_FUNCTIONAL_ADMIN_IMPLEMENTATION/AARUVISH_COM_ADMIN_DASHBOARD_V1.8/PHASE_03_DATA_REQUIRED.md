# AARUVISH.COM Phase 03 — implementation and owner data checklist

## Confirmed owner decisions
- One bilingual public website and one central admin purchase/order workflow. No student dashboard, LMS, study materials, online exams, learner portal, attendance or student progress features.
- Wisdom to Wings courses are taught online or offline; AARUVISH does not provide its own online learning platform.
- PhonePe Payment Gateway; UPI only; payment only after AARUVISH approves the quotation. Live gateway is not connected yet.
- Admin confirms product availability and final price for every enquiry.
- Courier fulfilment; courier charges calculated separately and confirmed by admin.
- Soil to Soul: 500 ml and 1000 ml; ml/litre units.
- Mushroom Mantra retail: 100 g, 250 g, 500 g, 1 kg; wholesale: 5 kg, 10 kg, 20 kg, 25 kg.
- Harvest to Heritage: order quantity 5–50 kg.
- Wisdom to Wings fees: Class 11 Physics ₹500/month; Class 12 Physics ₹500/month; ICAR UG ₹2,000/month; UPCATET ₹2,000/month; other guidance fees admin-confirmed. Rolling admissions; online/offline teaching.
- Earth to Essence: 100 g, 250 g, 500 g and 1 kg pack options.
- Wisdom to Wings purchase captures student name, mobile/WhatsApp, selected programme and preferred teaching mode. Product purchase captures customer name, mobile/WhatsApp, delivery address, product, quantity/pack and order details.

## Implemented in this frontend package
- Existing v1.3 homepage, five bilingual initiative pages and navigation retained.
- Initiative-specific enquiry form and quantity/pack options.
- Mushroom retail/wholesale category.
- Wisdom to Wings online/offline selection and minimal course purchase details.
- Quote-first, UPI-only payment explanation.
- Browser-local demonstration request storage only.

## Still required before live operation
- Official customer support phone, WhatsApp and email (confirm public display details).
- Final product descriptions, actual images, labels, ingredients, shelf-life, storage, allergens and batch availability where applicable.
- Confirm exact Soil to Soul product specifications, WDC full form and whether BhoomiSaar is an approved name.
- Confirm courier coverage, delivery timelines, quotation validity, tax treatment, cancellation/refund terms and privacy policy.
- Confirm PhonePe merchant account onboarding and production credentials. Never put secret keys in frontend source.
- Build secure backend/database, central admin authentication, quotation approval, server-side payment initiation and verification, webhook processing, and order status management.

## Production boundary
This ZIP is a frontend integration, not a live order/payment system. Form requests are stored in the visitor browser only and are not sent to AARUVISH. PhonePe payment is not activated. Do not accept real orders or payments until backend, admin and gateway integration are deployed and tested.
