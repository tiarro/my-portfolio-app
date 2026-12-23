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

The [GitHub Pages workflow](.github/workflows/static.yml) uses the Pages base path when building with Vite and publishes `dist/` on pushes to `main`. The résumé link uses the same base path. [Résumé URL](src/enums/UrlEnum.ts)

Vercel deploys from its GitHub integration using the default Vite build.
