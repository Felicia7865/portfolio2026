# StatDoctor Case Study Layout Design

## Goal

Adjust the StatDoctor case-study page to more closely match the supplied reference while preserving the existing `:root` design tokens and keeping the page static.

## Design

Keep the current HTML content structure and make the visual corrections in `src/statdoctor.css`, scoped to `.statdoctor` and `.statdoctor-*` selectors:

- Make the blue hero banner span the viewport even though the case-study content remains in its narrow reading column.
- Let `.statdoctor-gallery` grow beyond the reading column, capped at `90rem`, with clean horizontal padding and one column below `640px`.
- Remove tile-colored backgrounds from the organization logo, app mark, and challenge icons.
- Reduce excess section-label top margin, remove the unused `.statdoctor-screens` responsive rule, and preserve the existing root tokens.
- Do not add scroll-triggered animation behavior.

Inspect image references in `statdoctor.html` and report any likely path or missing-file issues for verification in `npm run dev`; do not replace assets as part of this layout task.

## Validation

Run the production build and check that all referenced StatDoctor assets resolve from the project. Visually inspect the page at desktop and mobile widths when a browser preview is available.
