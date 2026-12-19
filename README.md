# Portfolio — Min Jeong Park

Personal portfolio site: designer and researcher working between data, spatial media and applied AI.

Built with React, React Router, Tailwind CSS and Vite. Originally created in Figma Make and moved here so it can be edited and hosted independently.

## Pages

- `/` — work, shown as a rotating 3D latent space of projects (`src/app/pages/Work.tsx`)
- `/about` — statement, research threads, skills, CV, contact (`src/app/pages/About.tsx`)
- `/project/touch` — Embodied Geographies: plant and human touch (`src/app/pages/ProjectTouch.tsx`)
- `/project/3` — Poché in the Library, B.Arch thesis (`src/app/pages/Project3.tsx`)

Projects, captions and links for the home page live in the `PROJECTS` list at the top of `Work.tsx`. Images live in `src/imports/`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Pushing to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).
One-time setup: repository **Settings → Pages → Source: GitHub Actions**.
For a custom domain, add it under Settings → Pages and change `BASE_PATH` in the workflow to `/`.
