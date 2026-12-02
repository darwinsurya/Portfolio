# Darwin K — Portfolio

A light, editorial-style personal portfolio for **Darwin K**, a full-stack developer based in Chennai, India. It presents selected projects, interactive lab experiments, certifications, and contact details in a single fast React application.

**Live site:** https://darwinsurya.github.io/Portfolio/

---

## Overview

The site is a client-side single-page application with hash-based routing, so every section and case study is directly linkable and works on static hosting without server rewrites.

- **Pages:** Home, Code, Lab, Work archive, Contact
- **Case studies:** one per project at `#case/<project-id>`
- **Certificate deck:** browse all 13 certifications with links to each credential
- **Motion:** scroll reveals, a technologies canvas, gallery transitions, and view transitions where supported
- **Accessibility:** skip link, focus management on route changes, keyboard-operable certificate deck, reduced-motion support

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript |
| Build tool | Vite 8 |
| Styling | Hand-written CSS with custom properties |
| Fonts | Bricolage Grotesque, Epilogue, IBM Plex Mono (self-hosted via Fontsource) |
| Routing | Hash router implemented in `src/App.tsx` |
| Hosting | GitHub Pages |

No runtime dependencies beyond React and self-hosted fonts.

## Project structure

```
portfolio/
├─ public/
│  ├─ favicon.svg
│  └─ portfolio/            # resume, work images, certification images, demo videos
├─ src/
│  ├─ components/
│  │  ├─ Home.tsx           # hero, technologies canvas, selected work, archive, contact
│  │  ├─ Pages.tsx          # Code, Lab, Work, Contact pages and certificate deck
│  │  ├─ ProjectCaseStudy.tsx
│  │  ├─ ProjectCover.tsx
│  │  └─ useVisibleAnimation.ts
│  ├─ data/
│  │  ├─ portfolioData.ts   # profile, projects, certifications, strengths
│  │  └─ asset.ts           # base-path-aware asset URL helper
│  ├─ App.tsx               # hash router, header, footer, page transitions
│  ├─ index.css             # design tokens, layout, responsive rules
│  └─ main.tsx
├─ index.html
└─ vite.config.ts
```

## Getting started

**Requirements:** Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL (typically `http://localhost:5173/`).

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with HMR |
| `npm run build` | Type-check with `tsc -b` and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Type-check only |

## Deployment

The site is published from the **`gh-pages`** branch, which serves the contents of `dist/` at https://darwinsurya.github.io/Portfolio/.

Build with the repository sub-path, then publish the output:

```bash
# Windows PowerShell
$env:BASE_PATH="/Portfolio/"; npm run build

# macOS / Linux
BASE_PATH=/Portfolio/ npm run build
```

`vite.config.ts` reads `BASE_PATH` into `base`, and `src/data/asset.ts` prefixes every image, video, resume, and certificate URL with `import.meta.env.BASE_URL`, so assets resolve correctly under `/Portfolio/`.

To publish, commit the contents of `dist/` (including an empty `.nojekyll` file) to the `gh-pages` branch.

Alternatively, add a GitHub Pages workflow (for example with `actions/upload-pages-artifact` and `actions/deploy-pages`) to build and deploy on every push to `main`, then set **Settings → Pages → Source** to **GitHub Actions**.

## Editing content

Most content lives in `src/data/portfolioData.ts`:

- `PROFILE` — name, role, location, email, social links, resume path
- `PROJECTS` — case-study text, stack, repository and live URLs, cover images
- Certifications and strengths — rendered by `Pages.tsx`

Drop new images into `public/portfolio/` and reference them with `asset('portfolio/<file>')`.

## Links

- GitHub: https://github.com/darwinsurya
- LinkedIn: https://www.linkedin.com/in/darwin-surya/
- Resume: https://darwinsurya.github.io/Portfolio/portfolio/darwin-k-resume.pdf
