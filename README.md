# Dipak Rathod — Portfolio

A simple, responsive, statically exported Next.js App Router portfolio built with TypeScript, Tailwind CSS, and Lucide icons.

## Local Development
```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

The production build outputs static files to `out/`. No backend, credentials, or environment variables are required.

## Deploy on Render (Static Site)
This repo includes a `render.yaml` Blueprint for Render.

1. Go to Render → **New +** → **Blueprint** (or **Static Site**).
2. Connect `https://github.com/DIPAK-RATHOD/Portfolio`.
3. If configuring manually as a **Static Site**, use:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `out`
   - **Node Version:** `20`

## Files
- `components/data.ts` — Projects, skills, and profile links (`email`, `github`, `linkedin`, `resume`).
- `components/Home.tsx` — Home page layout.
- `components/CaseStudy.tsx` — Individual project case study pages.
- `components/Common.tsx` — Header, footer, contact links, and email composer.
- `public/screenshots/` — Project screenshots.
- `public/resume.pdf` — Downloadable resume.
- `render.yaml` — Render Static Site configuration.
