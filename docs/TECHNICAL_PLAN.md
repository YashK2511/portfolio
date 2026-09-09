# Technical Plan

## Recommended stack

- React + TypeScript + Vite for a fast, maintainable static portfolio.
- React Router for detail routes.
- CSS modules or Tailwind CSS for components and responsive styling.
- Framer Motion only if a lightweight implementation cannot achieve the required interaction with CSS.
- Static deployment to Netlify or Vercel.

This should remain a static site for version one. No database, authentication, CMS, or server is needed.

## Proposed source structure

```text
src/
  app/
    App.tsx
    routes.tsx
  components/
    layout/
    home/
    projects/
    shared/
  content/
    profile.ts
    projects.ts
    timeline.ts
  pages/
    HomePage.tsx
    ProjectsPage.tsx
    ProjectDetailPage.tsx
    ExperiencePage.tsx
    AboutPage.tsx
    ContactPage.tsx
  styles/
    tokens.css
    global.css
public/
  yash-kamble-resume.pdf
```

## Data-first implementation

Store all visible claims in typed data files. One project interface should cover the project listing and detail page:

```ts
type Project = {
  slug: string;
  title: string;
  category: "AI/ML" | "Software Engineering" | "Web";
  summary: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  linkStatus: "ready" | "coming-soon";
};
```

Use [CONTENT.md](CONTENT.md) as the editorial source when filling these files. Do not invent URLs, timelines, project screenshots, or metrics.

## Build order

1. Scaffold the app and add global tokens, routes, and semantic layout.
2. Populate typed profile, projects, and timeline data from `CONTENT.md`.
3. Build the mobile-first Home page and project cards.
4. Build project detail pages and add verified external links.
5. Add Experience, About, Contact, and résumé download.
6. Add the mission-control visual enhancement and motion.
7. Test keyboard navigation, reduced motion, responsive breakpoints, and production build.

## Definition of done

- The content exactly reflects the content model.
- The page works without JavaScript for core reading and outbound navigation where feasible.
- No external URL is a placeholder disguised as a real project link.
- Production build completes with no TypeScript errors or console warnings.
- Readability, accessibility, and responsive behavior meet the requirements in [PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md).
