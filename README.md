# YashOS Portfolio

A retro-desktop styled portfolio website with a desktop window manager UI (YashOS v1.0). Built with Vite, React 19, and TypeScript 6, featuring a single-page application with multiple desktop windows (Terminal, Projects, About, Experience, Tech Stack, Resume, Contact, My Computer, Games).

## Technology Stack

- **Framework**: Vite 8 + React 19 + TypeScript 6
- **Styling**: CSS modules + custom CSS variables (dark/light themes)
- **Routing**: react-router-dom v7 (used in legacy pages, live app is a window manager)
- **Build**: `tsc -b && vite build`
- **Lint**: oxlint

## Project Structure

- `src/content/`: Profile, education, skills, proof metrics, projects, timeline data
- `src/components/games/`: SnakeGame, TetrisGame (live app windows)
- `src/components/layout/`: PageWrapper, Navbar, Footer (window manager UI components)
- `src/pages/`: Legacy Next.js-style pages (About, Contact, Experience, Projects, ProjectDetail, Home) - not used in live app
- `src/assets/`: hero.png, react.svg, vite.svg (unreferenced assets)
- `public/`: favicon.svg, icons.svg, yash-kamble-resume.pdf (served at /yash-kamble-resume.pdf)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build for Production

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Live App

The live desktop window manager is in `src/App.tsx` with 9 windows. Games are accessible from the desktop. No routing is active in the live app.

## Deployment

Connect this repository to Vercel (Vite preset). No env vars required. Build command: `npm run build`. Output: `dist/`. Vercel auto-detects the framework.