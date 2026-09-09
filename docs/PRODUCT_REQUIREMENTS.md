# Product Requirements

## Core pages

### Home (`/`)

- Show Yash's role, headline, location, and primary actions above the fold.
- Include an interactive but optional mission-control visualization.
- Surface three featured projects: MahaLang, ConceptFix, and AI Copilot.
- Present four quantified proof points: 9.32 CGPA, 50+ test programs, 75% recognition accuracy, and 3 hours/week saved.
- Include a concise skills preview and contact call to action.

### Projects (`/projects`)

- Render all project cards with title, problem, outcome, tech tags, and verified links.
- Filter by `AI/ML`, `Software Engineering`, and `Web` only when enough projects exist; otherwise use a simple responsive grid.
- Each project must have a dedicated accessible detail route (`/projects/[slug]`) or panel with a shareable URL.

### Experience (`/experience`)

- Present the two hackathons and two internships chronologically.
- Visually distinguish team leadership, implementation, and result.

### About (`/about`)

- Include education, interests, and grouped skill list.
- State current learning areas accurately: LangChain, RAG pipelines, and LLM fine-tuning.

### Contact (`/contact`)

- Link to `mailto:yash140805@gmail.com`.
- Reserve GitHub and LinkedIn buttons until verified URLs are supplied.
- Offer résumé download once the PDF is placed in `public/yash-kamble-resume.pdf`.

## Functional requirements

- Responsive from 320px wide through desktop.
- Keyboard navigation, visible focus indicators, semantic headings, and alt text.
- Respect `prefers-reduced-motion`; no motion may block content or navigation.
- Meet WCAG AA contrast for body text and interactive controls.
- Project links open securely when external (`target="_blank"` with `rel="noreferrer"`).
- No tracking, contact-form backend, or third-party dependency is required for the initial release.

## Acceptance criteria

- A visitor can reach a project, résumé, and email within two interactions from any page.
- Each featured project contains an outcome, a technical summary, and either a real link or an explicit “link coming soon” state.
- Metrics are traceable to the content model and not duplicated with conflicting wording.
- Mobile layout has no horizontal scrolling at 320px.
- Lighthouse targets: performance >= 90, accessibility >= 95, best practices >= 95, SEO >= 95 on the production build.
