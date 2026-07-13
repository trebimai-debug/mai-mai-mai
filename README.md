# The Hub

A personal hub site linking to the things I like: a simplified simulation of the Spanish card game **Mus**, a quick-reference page of **physics** formulas, and a small **animation, drawing & music** playground. Also includes a blog, project list, resume, and contact form.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router, file-based routing)
- Tailwind CSS 4
- Radix UI primitives
- [Content Collections](https://www.content-collections.dev/) for type-safe markdown (blog, projects, resume content)
- Deployed on Netlify

## Pages

- `/` — hub homepage
- `/mus` — deal and reveal a simulated Mus hand
- `/physics` — formula reference (kinematics, dynamics, energy, waves, electromagnetism, relativity)
- `/visuals` — draw on a canvas, watch a generative particle animation, or play notes with the Web Audio API
- `/blog`, `/projects`, `/resume`, `/contact`

## Running locally

```bash
npm install
npm run dev
```

The dev server runs on port 3000 by default. For full Netlify feature emulation, use the Netlify CLI instead:

```bash
netlify dev
```

## Build

```bash
npm run build
```
