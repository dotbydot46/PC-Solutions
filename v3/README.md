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

## Bank transfer (V3.4)
Owner-selected bank-transfer approach, currently demo only. Receiving details are isolated in src/bank-payment.mjs; placeholders cannot be copied as bank details and no QR code/payment destination is generated. A verified reference is copied only if generated locally. Real account details require owner verification and publication approval; staff confirm final amount and verify cleared funds manually. Browser tests cover the demo, order reference, reset, and internal links. All seven pages and existing browser quality gates retained.

## V3.5 — service usability
Factual, non-promotional in-store retail notice on the home page only, with 18+ age restriction. No products, brands, prices, pictures, ordering or sales links. Owner must confirm continuing compliance and review before changes to UK advertising restrictions take effect. Added native keyboard-operable FAQs to printing, shipping, digital services, packaging and contact; no unverified appointment or turnaround claims. Google Maps directions and location links use the confirmed address, without an embedded third-party tracker or an unverified business-profile link. Existing payment demo and noindex retained. Browser QA now checks the FAQ keyboard interaction and neutral retail notice.

## V3.6 professional polish
Clearer home hero and primary print action, dedicated printing section links, service navigation and hours in footer, outside-click mobile menu dismissal, copy-reference action and printed-page count, clearer demo payment heading, and consistent component radii and spacing. The factual retail notice remains unchanged. Browser checks include metadata, mobile menu dismissal, printing navigation and reference-copy control. Production workflow writes a release marker and independently verifies the public Pages URL after deployment. Live bank details, Google indexing, custom domain, owner-approved privacy and physical-device/Lighthouse testing remain outstanding.
