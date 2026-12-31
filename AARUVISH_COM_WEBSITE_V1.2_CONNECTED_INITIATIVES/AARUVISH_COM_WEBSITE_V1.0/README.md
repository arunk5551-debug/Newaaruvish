# AARUVISH.COM — Five Initiative Pages (v1.2)

This package contains the homepage and all five connected initiative catalogue pages.

## Run locally

1. Open the folder containing `package.json` in VS Code.
2. In PowerShell run:

```powershell
npm.cmd install
npm.cmd run dev
```

3. Open the local URL printed by Vite (normally http://localhost:5173/).

## Homepage navigation

- Use the five initiative presentation rows and click either the image or **Explore initiative**.
- The hero slide's call-to-action opens the initiative represented by the active slide.
- Featured product/programme cards open their relevant initiative page.
- Each initiative page has an **AARUVISH Home** control to return to the homepage.
- Initiative pages are also addressable by hash, e.g. `#initiative/soil-to-soul`.

## Scope and important limitations

This is a front-end presentation and catalogue prototype. Enquiry submissions are not yet sent to a server or stored. Customer accounts, shared cart, quotation management and online payment gateway are not connected. Do not accept real orders or payments until those backend services are implemented and tested.

Prices, pack sizes and stock are intentionally not invented. The enquiry form collects requested quantity and contact details for a future quotation workflow. Payment is intended to be online only after quotation confirmation and gateway integration.

Some imagery is sourced from remote Unsplash image URLs and requires an internet connection. Replace with approved AARUVISH-owned/licensed images before launch.
