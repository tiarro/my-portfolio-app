# Tiarro Elprida Tamba | Frontend Portfolio

A responsive, single-page portfolio featuring my frontend experience, selected projects, résumé, and contact links. The site includes light and dark themes.

Built with React, TypeScript, Vite, Tailwind CSS, and PrimeReact.

## Run locally

Node.js 22 or later is recommended. Install dependencies with npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173/`.

## Update the content

- Edit the profile in [Home](src/components/oganisms/home/index.tsx) and the career timeline in [Experience](src/components/oganisms/experience/index.tsx).
- Edit the project cards in [Projects](src/components/oganisms/projects/index.tsx) and external links in [UrlEnum.ts](src/enums/UrlEnum.ts).
- Replace the résumé PDF at [public/my-cv.pdf](public/my-cv.pdf).

## Build and deploy

```sh
npm run build
npm run preview
```

Publish the generated `dist/` directory to a static host. For a GitHub Pages project site, set Vite's `base` to the repository path and use that base in the résumé URL. [Vite config](vite.config.ts) · [Résumé URL](src/enums/UrlEnum.ts)

A GitHub Pages workflow for this app needs to run the Vite build and upload `dist/`. The workflows on `main` publish the repository root or a Jekyll build. [Static workflow](https://github.com/tiarro/my-portfolio-app/blob/main/.github/workflows/static.yml) · [Jekyll workflow](https://github.com/tiarro/my-portfolio-app/blob/main/.github/workflows/jekyll-gh-pages.yml)
