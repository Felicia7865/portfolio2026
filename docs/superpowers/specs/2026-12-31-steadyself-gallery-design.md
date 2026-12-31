# SteadySelf Gallery Match Design

## Goal

Make the SteadySelf visual gallery follow the same carousel layout and behavior as the StatDoctor visual gallery.

## Scope

The change is limited to `steadyself.html`.

- Keep the existing shared `.cs-gallery` and `.cs-slide` markup and styles.
- Keep the gallery as a horizontal, scroll-snap carousel with no visible scrollbar.
- Add `src/assets/steadyself/learnings-4.png` as a fourth slide.
- Preserve the existing slide order: `learnings-1.png`, `learnings-2.png`, `learnings-3.png`, then `learnings-4.png`.
- Preserve the existing descriptive alt text pattern.
- Do not add gallery-specific CSS or JavaScript.
- Do not change the gallery used on StatDoctor or the other case-study sections.

## Implementation

Add a fourth `<div class="cs-slide">` after the current three slides. It will contain:

- `src="/src/assets/steadyself/learnings-4.png"`
- `alt="SteadySelf banner, app screens, and brand guidelines"`

The shared case-study CSS will determine slide height, horizontal gap, padding, scrolling, and snap alignment. This matches the StatDoctor gallery without introducing project-specific overrides.

## Validation

- Run `npm run build`.
- Confirm the SteadySelf gallery displays four slides.
- Confirm the fourth asset loads at the same rendered height and carousel behavior as the existing slides.
- Confirm horizontal scrolling, snap alignment, and hidden scrollbar work consistently with StatDoctor.
