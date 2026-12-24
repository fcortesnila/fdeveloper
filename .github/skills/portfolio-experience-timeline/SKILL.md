---
name: portfolio-experience-timeline
description: Keep portfolio experience entries, chronological timeline labels, and PCB-style SVG milestones synchronized when career history changes.
---

# Portfolio experience timeline

Keep the Experience page's career history and PCB timeline in sync. The experience data is the source of truth; do not add unsupported role details, dates, locations, or career claims.

## Workflow

1. Inspect `src/data/experience.ts`, `src/components/CareerTimeline.tsx`, the Experience page, its styles, and focused tests before editing.
2. When adding or changing an experience role, update the timeline at the same time. Add a concise `timelineLabel` for each new milestone by default. If a role is intentionally omitted from the selected timeline, make that choice explicit and verify the remaining timeline still tells an accurate story.
3. Preserve the repository's reverse-chronological experience-data order and verify the rendered timeline is chronological. Keep milestone labels, employers, and periods derived from the same role data rather than duplicating dates or text.
4. Keep the SVG data-driven: derive every milestone pad, branch, via, and delay from the milestone collection. Do not hardcode a milestone count, fixed per-role coordinates, or index-specific CSS rules.
5. Update or add a focused test proving the new role appears in both the experience list and accessible timeline, and that SVG milestone-pad count matches the timeline list count.
6. Review desktop and mobile rendering, check for overflow, verify the reduced-motion state, then run the relevant tests, build, and lint.

## Visual and accessibility requirements

- Follow the portfolio's PCB-print visual identity and crisp-vector standards in [portfolio-svg-theme](../portfolio-svg-theme/SKILL.md).
- Keep SVG geometry responsive and grounded in actual milestone order; do not imply measured progress or duration with arbitrary vertical movement or spacing.
- Keep milestone labels, employers, and dates available as accessible HTML even though the SVG track itself is decorative.
- Preserve a complete static timeline when `prefers-reduced-motion: reduce` is active.
