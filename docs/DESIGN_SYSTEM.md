# Design System

## Visual direction

“AI Mission Control” balances technical confidence with recruiter readability. It should feel contemporary and composed, not like a dashboard template.

## Tokens

```css
:root {
  --ink: #09111f;
  --surface: #101b31;
  --surface-raised: #172640;
  --text: #eef5ff;
  --text-muted: #aab9d0;
  --cyan: #57e6ff;
  --violet: #9b7bff;
  --lime: #a8f27a;
  --line: rgba(238, 245, 255, 0.14);
  --radius-card: 20px;
  --radius-control: 10px;
}
```

## Typography

- Display: `Space Grotesk` or `Sora` - concise, modern, and expressive.
- Body: `Inter` or `Manrope` - readable at small sizes.
- Code/data accents: `JetBrains Mono`.
- Use monospace only for labels, metrics, and small technical details; never for long body copy.

## Components

| Component | Purpose |
| --- | --- |
| Command rail | Non-essential desktop enhancement for section navigation/status. Collapse into top navigation on mobile. |
| Proof metric | A measurable outcome with a short, readable label. |
| Project card | Project name, category, one-sentence value, metric, technologies, and link state. |
| Case-study panel | Full project narrative: problem, approach, outcome, stack, and links. |
| Timeline signal | Hackathon/internship entry with date, organization, contribution, and result. |
| Skill constellation | Plain list enhanced with a responsive visual grouping; must remain useful without JavaScript. |

## Layout

- Desktop: 12-column centered grid, maximum content width 1200px.
- Tablet: 8-column grid with project cards in two columns.
- Mobile: single column; reserve 16px minimum page gutters.
- Hero should fit essential content in the first viewport. Decorative visualization moves below the actions on narrow screens.

## Motion

- Use 160-240ms transitions for navigation and card focus.
- Use one gentle ambient animation in the hero only.
- Disable or substantially reduce all non-essential movement under `prefers-reduced-motion: reduce`.

## Content hierarchy

1. What Yash builds.
2. Evidence of ability.
3. Best projects.
4. Technical range and learning trajectory.
5. Contact and résumé.
