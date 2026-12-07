# Ramesh Kumar – Portfolio

Dark, responsive developer portfolio built with React, Vite and Tailwind CSS.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build   # output in dist/
```

## Edit content
All links, skills, projects, services and experience live in `src/config.js`.
Contact form opens the visitor's email app (mailto). Project source links are empty because the projects are private.

## Deploy

**GitHub Pages (automatic):** push to `main`, then in the repo go to Settings > Pages and set Source to "GitHub Actions". The included workflow builds and publishes the site on every push.

**Vercel:** import the repo at vercel.com/new. Framework preset: Vite. No other settings needed.
