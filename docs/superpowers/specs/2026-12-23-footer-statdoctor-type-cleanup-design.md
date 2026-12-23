# Footer and StatDoctor Typography Cleanup Design

## Goal

Make the footer typography consistent on the home page and the StatDoctor case study, and simplify StatDoctor's ad hoc font-size rules without changing the page's visual hierarchy.

## Scope

This change is limited to:

- `src/components/site-footer.js`
- `src/home.css`
- `src/statdoctor.css`

The page structure, footer content, links, reveal behavior, assets, and color palette remain unchanged.

## Footer

Replace the invalid `font-size="12px"` attributes in the shared footer legal text with semantic markup that has no presentation attributes.

In `src/home.css`, add an explicit `.footer__legal` font size of `0.75rem` (12px). This ensures the legal text is consistent regardless of the page's inherited body font. Preserve the existing line-height, spacing, wrap behavior, and secondary text color.

The StatDoctor page-specific font shorthand must not override the footer legal text. The footer rule will use the shared CSS cascade and remain deterministic.

## StatDoctor typography

Clean up StatDoctor font sizing with readable fluid formulas and the existing root rem scale:

- Replace decimal and unusually precise `clamp()` values with rem-based minimum and maximum values.
- Preserve each text role's existing approximate hierarchy: body copy, section labels, decisions, challenge copy, impact labels, and next-project copy.
- Use `clamp()` only where the current design already benefits from viewport fluidity.
- Use the existing `--text-*` tokens where they match a text role.
- Keep breakpoint overrides concise and remove repeated or redundant declarations.

The implementation will retain the existing page layout and visual intent. It will not introduce breakpoint-specific redesigns or change copy.

## Validation

- Run `npm run build`.
- Confirm the footer legal text renders at `12px` on both the home and StatDoctor pages.
- Inspect the StatDoctor CSS for invalid attributes, duplicate text-role declarations, and unclear numeric values.
- Confirm the existing StatDoctor build assets and routes continue to resolve.
