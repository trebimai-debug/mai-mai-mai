# AGENTS.md

Overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A personal "hub" site: a homepage linking out to a simplified Mus card game simulation, a physics formula reference, and a canvas-based drawing/animation/music playground, alongside a blog, projects list, resume, and contact form. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 (file-based routing) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── content/                    # Markdown content (jobs, education, blog, projects)
├── public/                     # Static assets (favicon, headshot, contact.html for Netlify Forms)
├── src/
│   ├── components/
│   │   ├── ui/                 # Radix-based primitives: card, badge, checkbox, hover-card, separator
│   │   └── nav-bar.tsx         # Shared top nav across every page
│   ├── lib/utils.ts            # cn() class-merging helper
│   ├── routes/
│   │   ├── __root.tsx          # Root HTML shell + head metadata
│   │   ├── index.tsx           # Hub homepage — cards linking to /mus, /physics, /visuals
│   │   ├── mus.tsx             # Simplified Mus card game deal/reveal simulation
│   │   ├── physics.tsx         # Static physics formula reference
│   │   ├── visuals.tsx         # Canvas drawing, generative animation, and Web Audio tone player
│   │   ├── blog/index.tsx      # Blog listing (was the old homepage)
│   │   ├── blog/$slug.tsx      # Blog post detail
│   │   ├── projects.tsx        # Projects list
│   │   ├── resume.tsx          # Resume page
│   │   └── contact.tsx         # Contact form (Netlify Forms)
│   ├── router.tsx              # Router instance from the generated route tree
│   └── styles.css              # Tailwind entrypoint + theme tokens
├── content-collections.ts      # Zod schemas for jobs/education/blog/projects
├── netlify.toml                # Build command, publish dir, dev server settings
└── vite.config.ts              # TanStack Start, Netlify, Tailwind, Content Collections plugins
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are files under `src/routes/`. `index.tsx` → `/`, `blog/index.tsx` → `/blog`, `blog/$slug.tsx` → `/blog/:slug`. The route tree is generated automatically at build/dev time — do not hand-edit `routeTree.gen.ts`.

### The three feature pages

- **`/mus`** — deals four four-card hands client-side from a Spanish deck and computes simplified Grande/Chica/Pares/Juego values. Pure client state, no persistence.
- **`/physics`** — static reference content (formulas grouped by topic). No data fetching.
- **`/visuals`** — tabbed view with a pointer-driven `<canvas>` sketchpad, a `requestAnimationFrame` particle animation, and a Web Audio oscillator-based note player. All client-only, no audio/image assets.

### Navigation

`src/components/nav-bar.tsx` renders the same link set on every route (Hub, Mus, Physics, Visuals, Blog, Projects). Add new top-level routes to its `links` array to surface them in the nav.

## Conventions

- Components: PascalCase. Utilities/hooks: camelCase. Route files: kebab-case / TanStack's `$param` convention.
- Tailwind utility classes throughout; `cn()` for conditional class merging.
- Strict TypeScript; import paths use the `@/` alias for `src/*`.
- Content-driven pages (blog, projects, resume) pull from `content-collections`; the three feature pages are self-contained and don't touch content collections or a database.

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Environment Variables

None required for the current feature set.
