# P C Solutions V3

Independent React + TypeScript + Vite redesign, inspired by modern editorial/service-led design, not a copy of iTop. The existing static site remains in the parent directory as a fallback. GitHub Pages now publishes the built React site from main via the production workflow. The initial deployment succeeded.

## Preview locally
From the repository root on main:

```sh
cd v3
npm install
npm run dev
````

## Verify and build
```sh
npm test
npm run build
npm run preview
````
Build produces seven individually addressable HTML pages in dist/ using React server rendering and browser hydration. Relative asset URLs are intended for GitHub Pages subpaths or custom domains. All pages remain noindex during development. The user approved the V3 design. Keep noindex until the business approves indexing.

## Design and facts
White-led editorial typography, navy/blue/gold accents, original service icons and existing custom illustration; no shop photographs. Dedicated DHL yellow/red theme. No invented reviews or contact numbers. Confirmed opening hours and address retained. Printing and DHL guide prices carried over from existing code; not live quotes. Confirmed telephone: 020 3302 3547. Confirmed WhatsApp: 07438 451107. Guided enquiries are reviewed locally before opening a WhatsApp or email draft; no backend, booking or automatic sending. No vape/shisha promotion or unverified money-transfer claims.

## Pending
- New spaced-letter logo uploaded as logo-v3.webp (400 × 156, 6,728 bytes). Original high-resolution artwork retained separately; header uses the optimised version.
- Automated Playwright browser QA added to production build for Chromium, Firefox and WebKit at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels. It tests all seven pages, overflow, logo decode, phone/WhatsApp links, mobile navigation, enquiry flow and calculators. Physical devices, 200% zoom, external destinations and Lighthouse still need separate verification.
- Canonicals, Open Graph metadata and verified LocalBusiness structured data added. Keep noindex until wider shop privacy and official search launch are approved. Confirm final service rates, external DHL links and brand permissions.

## Print & Collect (Phase 1)
The printing page includes a separate request builder with paper/colour, pages, copies, collection and payment preferences, a locally generated request reference, review, WhatsApp/email handoff and manual attachment instructions. It is not a booking, checkout, database or confirmed order. Staff must confirm all terms and payment arrangements. No minimum order or payment provider is assumed. See PRINT-COLLECT-STAFF.md for launch steps and message templates.
