# Footer Component Design

## Goal

Extract the existing portfolio footer from `index.html` into a reusable component while preserving its appearance and behavior.

## Design

Follow the existing `site-nav` pattern: implement a vanilla JavaScript custom element in `src/components/site-footer.js` and register it as `<site-footer>`. The component renders the current semantic `<footer>` markup, including its brand, navigation, social links, legal text, and existing class names. Import the logo asset through Vite, consistent with the navigation component.

Replace the inline footer in `index.html` with `<site-footer data-reveal></site-footer>`. Keep the reveal attribute on the custom element so the existing page reveal logic continues to include the footer. Give the custom-element host block layout; leave footer-specific styling in `src/home.css`.

Import the component from `src/main.js`. Keep the existing Sydney clock logic in `src/home.js`; its `[data-clock]` target remains in the rendered footer markup.

## Behavior and validation

Preserve all existing links, accessible labels, footer content, and CSS classes. Verify the extraction with the existing production build; no new dependencies or build tooling are needed.
