# Responsive and functional QA

Opening hours confirmed: Monday–Friday 10am–6pm, Saturday 10am–4pm, Sunday closed. Updated homepage, contact and shipping pages.

## Executed checks
200 assertions passed using an isolated JavaScript DOM mock and HTML source checks. These cover all 35 shipping prices, printing prices at multiple quantities, invalid inputs, increment/decrement limits, navigation open/close/resize/Escape, package selection, page headings, duplicate IDs, labels and internal links.

## Responsive design changes
1080px navigation breakpoint, 860px stacked content columns, 480px narrow-phone layout, flexible grid minimums, touch targets, scrollable package table, validation feedback, reduced-motion support and older media-query listener compatibility.

## Browser verification still required
Real-device rendering and external links not exercised in this run. Test each page at 320, 375, 390, 768, 1024, 1280 and 1920 CSS pixels; Chrome, Firefox, Edge, Safari and iOS/Android. Verify no horizontal document overflow, menu operation, focus, table scrolling, calculator values and 200% zoom. Run Lighthouse and confirm GitHub Pages deployment before launch.
