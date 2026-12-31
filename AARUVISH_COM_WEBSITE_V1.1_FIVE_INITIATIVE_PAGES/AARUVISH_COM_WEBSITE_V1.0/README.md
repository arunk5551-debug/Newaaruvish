# AARUVISH.COM — Website starter + five initiative pages

This package extends the AARUVISH.COM Phase 01 homepage with five dedicated initiative presentation pages. It is a fresh project and does not depend on any older AARUVISH POSHAN VATIKA website archive.

## Included

- Premium Hybrid homepage retained from v1.0.
- Five dedicated initiative pages with responsive layouts:
  1. Soil to Soul
  2. Mushroom Mantra
  3. Harvest to Heritage
  4. Wisdom to Wings
  5. Earth to Essence
- Approved catalogue/programme lists represented on the relevant pages.
- Product/programme enquiry form with item selection, quantity/unit and contact details.
- Soil to Soul natural-farming context section with public reference links (NITI Aayog, MANAGE and ICAR).
- Shared visual identity: forest green, antique gold, cream and white.
- Hash-based page navigation, so initiative pages can be opened directly at `#initiative/soil-to-soul`, etc.

## Run locally

1. Extract the ZIP.
2. Open the folder containing `package.json` in VS Code.
3. In the VS Code terminal run:

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173/`).

If PowerShell reports that `npm.ps1` scripts are disabled, use `npm.cmd` exactly as shown above.

## Important content and commerce notes

- Soil to Soul product names are retained from the approved AARUVISH catalogue. Public references describe natural-farming practices and commonly discussed inputs; they do **not** verify the composition, use, efficacy or performance of AARUVISH-branded products.
- Exact product descriptions, label declarations, pack sizes, units, stock, prices, directions and claims must be verified by the owner before publication. `भूमिसार` is marked as a proposed name. `WDC` is retained without expanding the acronym because its full form is not confirmed.
- The enquiry form is currently a front-end preview. It does not send or store customer enquiries. A backend/API and admin workflow must be connected before launch.
- The website is designed for online-only payment after the customer receives and accepts a confirmed quotation. No payment gateway is connected in this package. Configure the selected payment provider, merchant account, server-side order creation, payment verification, webhook handling and receipts before accepting real payments.
- No public price or pack quantity has been invented. The enquiry flow asks customers for the required quantity and the team confirms price, pack size and availability.
- Images are remote Unsplash image URLs used as visual placeholders. Replace them with AARUVISH-owned or appropriately licensed, final photographs before production launch. External image availability and licensing should be checked before commercial use.
- This package does not include customer login, cart persistence, order management, admin dashboard, payment gateway, email/SMS notifications or production database. These belong to the later approved roadmap phases.

## Soil to Soul public background references

- NITI Aayog, *Empowering Farmers: Natural Farming Training Toolkit and Best Practices Guide*: https://www.niti.gov.in/sites/default/files/2026-03/Training-Manual-English.pdf
- MANAGE, *Natural Farming Research Compendium*: https://www.manage.gov.in/nf/resextn/publications/NF%20compendium.pdf
- ICAR, *Production Techniques in Natural Farming*, Indian Farming (August 2025): https://icar.gov.in/sites/default/files/2025-12/August_2025%20Indian%20Farming.pdf

## Technology

React 18, TypeScript, Vite 6 and Lucide React.
