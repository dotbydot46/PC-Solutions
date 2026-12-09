# P C Solutions V3

Independent React + TypeScript + Vite redesign, inspired by modern editorial/service-led design, not a copy of iTop. The existing static site remains in the parent directory and on main. No deployment workflow is included to avoid replacing the live site.

## Preview locally
From the repository root on branch react-v3:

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
Build produces seven individually addressable HTML pages in dist/ using React server rendering and browser hydration. Relative asset URLs are intended for GitHub Pages subpaths or custom domains. All pages remain noindex during development. Keep the existing live site until client approval and successful build/browser tests.

## Design and facts
White-led editorial typography, navy/blue/gold accents, original service icons and existing custom illustration; no shop photographs. Dedicated DHL yellow/red theme. No invented reviews or contact numbers. Confirmed opening hours and address retained. Printing and DHL guide prices carried over from existing code; not live quotes. Guided email enquiries are reviewed locally before opening the user's mail app; no backend, booking or automatic sending. No vape/shisha promotion or unverified money-transfer claims.

## Pending
- Replace the previously uploaded logo with the newest spaced-letter P C Solutions image when its binary asset can be transferred; update intrinsic dimensions if necessary. Current V3 uses the existing generated website logo, not the newest revision.
- Install dependencies, generate lockfile, run TypeScript/build/prerender and test the compiled site in real browsers at 320, 375, 390, 768, 1024, 1440 and 1920px. Test keyboard focus, dialog, 200% zoom, mobile nav, printing/shipping estimators and external links.
- Confirm phone, final service rates and privacy notice. Review external DHL links and brand permissions. Approve final design before deploying and enabling indexing.
