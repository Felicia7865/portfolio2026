# Case Study Typography Design

## Goal

Give all case-study pages a shared, readable typographic hierarchy while preserving project-specific color accents and the intentionally hand-drawn StatDoctor stat figures.

## Findings

The shared case-study body currently inherits Nohemi at 16–30px, while several selectors switch to PP Mori at 16–24px. Section labels reach 26px, project brand lines reach 40px, and the Steadyself image caption reaches 44px. Case-study headings request Nohemi 600 even though the loaded Nohemi faces declare only 400 and 500. The StatDoctor figures use Delicious Handrawn intentionally and remain bespoke.

## Shared type roles

Use the existing global font tokens without changing them:

| Role | Family and weight | Size | Line height |
| --- | --- | --- | --- |
| Page title (`h1`) | Nohemi 500 | 28–56px, fluid | 1.12 |
| Decision heading (`h3`) | Nohemi 500 | 22–32px, fluid | 1.2 |
| Section label (`.cs-label`) | PP Mori 600 | 16–20px, fluid | 1.3 |
| Paragraph copy | PP Mori 400 | 18–30px, fluid | 150% |
| Challenge/list copy | PP Mori 400 | 18–24px, fluid | 1.2 |
| Project brand line | PP Mori 600 | 18–24px, fluid | 1.3 |
| Stats labels | PP Mori 600 | 18–30px, fluid | 1.35 |
| Pills and large image callouts | PP Mori 600 | 18–24px, fluid | 1.3 |

Font sizes scale continuously with the viewport rather than changing at the 640px breakpoint. On small screens, paragraph and challenge/list copy remain at 18px; section labels stay at 16px.

## Implementation scope

Centralize shared text roles and mobile adjustments in `src/case-study.css`. Remove conflicting project-specific family, weight, and size overrides from case-study stylesheets; keep layout, color, and genuinely bespoke display treatments. Add shared role classes to project brand lines or callouts only where needed. Preserve the current case-study content, page structure except those role classes, navigation, module scripts, global tokens, and unrelated pages. Preserve existing uncommitted changes in all affected files.

## Validation

Run `npm run build`. Review the resulting shared and project CSS to verify that each shared role has one predictable definition, responsive sizes honor the 640px mobile rules, the Delicious Handrawn stat figures remain intact, and no global tokens or module scripts changed.
