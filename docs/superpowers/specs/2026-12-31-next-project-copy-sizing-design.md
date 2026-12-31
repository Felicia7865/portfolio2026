# Next-Project Copy Sizing Design

## Goal

Slightly reduce paragraph text size in the next-project sections on case-study pages, without changing their headings or other case-study copy.

## Scope

The change is limited to `src/case-study.css`.

- Apply a relative `0.9em` font size to paragraphs inside `.cs-next`.
- Keep the heading and next-project layout unchanged.
- Preserve responsive scaling by basing the paragraph size on the existing inherited case-study body size.
- Do not alter paragraph sizing in other sections or project-specific styles.

## Validation

- Run `npm run build`.
- Confirm the new selector targets only `.cs-next` paragraphs.
