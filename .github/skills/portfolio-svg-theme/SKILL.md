---
name: portfolio-svg-theme
description: Create or review portfolio SVG artwork that matches the FCN site's PCB-inspired identity, with crisp responsive rendering and accessible, motion-safe animation.
---

# Portfolio SVG theme

Create and refine SVG artwork that feels native to this portfolio. Preserve the meaning of the information being illustrated; do not add unsupported career, project, or technical claims.

## Workflow

1. Inspect the target SVG, its component and styles, the current site palette, and nearby artwork before editing. Treat the live CSS tokens and existing PCB artwork as the source of truth.
2. Identify the intended role of the SVG: meaningful diagram, data visualization, or decorative illustration. Keep its information legible in surrounding HTML where practical.
3. Make the smallest focused change that improves theme fit, clarity, or behavior. Keep graphics editable as vectors and reuse existing colors and patterns.
4. Review the rendered result at desktop and mobile sizes, and check the reduced-motion state. Run the relevant project checks after code changes.
5. Summarize what changed, what information the graphic communicates, and which checks were run.

## FCN visual direction

- Follow the portfolio's deep green surfaces, restrained mint and lime highlights, muted green rules, and sparing warm orange accents. Prefer existing CSS variables; verify their current values instead of assuming the palette has not changed.
- Use a PCB-print language where appropriate: clean, deliberate traces; consistent turns and spacing; readable pads and via holes; and a clear visual hierarchy between routes, components, and annotations.
- Keep geometry crisp: use a deliberate `viewBox`, even stroke weights, clean joins, and enough inset to prevent clipped strokes. Avoid blurry effects, excessive glow, noisy grids, and tiny labels that become illegible when scaled.
- Keep the illustration balanced with the surrounding page. Circuit motifs should support the content rather than compete with headings, milestones, or project details.
- Preserve the site's typography and contrast. Do not introduce a new palette or decorative style without a clear reason.

## SVG and animation requirements

- Use `viewBox` and responsive sizing so vectors remain sharp without horizontal overflow. Keep essential copy as HTML when scaling SVG text would make it too small.
- For charts and timelines, ensure the geometry represents the data honestly. Do not use rising lines, spacing, or animation to imply a measurement or outcome that is not present.
- Keep animation restrained and purposeful. Suitable examples include drawing a trace or revealing milestone pads in sequence. Avoid distracting perpetual motion unless explicitly requested.
- Provide a complete static state. Under `prefers-reduced-motion: reduce`, remove delays and animation, show every trace and pad in its final visible state, and avoid leaving dashed paths or nodes hidden.
- Give informative SVGs an accessible name and description using a `<title>` and `<desc>` referenced with `aria-labelledby`, or an equivalent accessible label. Mark purely decorative SVGs `aria-hidden="true"` and keep their meaning in nearby accessible content.
- Keep SVG IDs unique when artwork can appear more than once on a page. Avoid relying on color alone to distinguish meaningful states.

## Review checklist

- Does the artwork match the current site palette and PCB visual language?
- Are traces, pads, labels, and essential details sharp and readable at the rendered size?
- Does the graphic preserve the facts, order, and limitations represented by the source content?
- Does it reflow cleanly on narrow screens without clipping or overflow?
- Is its meaning accessible, and does reduced motion reveal the complete static graphic?
