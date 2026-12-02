<div align="center">

# Darwin K — Portfolio

**Full-stack developer** · Chennai, India

[![Live site](https://img.shields.io/badge/Live_site-darwinsurya.github.io-2f6f4e?style=for-the-badge&logo=googlechrome&logoColor=white)](https://darwinsurya.github.io/Portfolio/)
[![GitHub](https://img.shields.io/badge/GitHub-darwinsurya-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/darwinsurya)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-darwin--surya-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/darwin-surya/)

![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-Proprietary_·_All_Rights_Reserved-b3261e?style=flat-square&logo=creativecommons&logoColor=white)


</div>

<p align="center">
  <img src="docs/preview-desktop.jpg" alt="Portfolio home page on desktop" width="640">
  &nbsp;&nbsp;
  <img src="docs/preview-mobile.jpg" alt="Portfolio home page on mobile" width="150">
  <br>
  <sub>Desktop and mobile home page</sub>
</p>

---

## Overview

A light, editorial-style portfolio built as a fast client-side single-page application. Hash-based routing makes every section and case study directly linkable on static hosting — no server rewrites required.

| | |
| --- | --- |
| **Pages** | Home, Code, Lab, Work archive, Contact |
| **Case studies** | One per project at `#case/<project-id>` |
| **Certificate deck** | Browse all 13 certifications, each linked to its credential |
| **Motion** | Scroll reveals, technologies canvas, gallery transitions, view transitions |
| **Accessibility** | Skip link, focus management on route change, keyboard-operable deck, reduced-motion support |

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript |
| Build tool | Vite 8 |
| Styling | Hand-written CSS with custom properties |
| Fonts | Bricolage Grotesque, Epilogue, IBM Plex Mono — self-hosted via Fontsource |
| Routing | Hash router in `src/App.tsx` |
| Hosting | GitHub Pages |

No runtime dependencies beyond React and self-hosted fonts.

## Routes

| Route | Page |
| --- | --- |
| `#top` | Home — hero, technologies, selected work, archive, contact |
| `#code` | Code — engineering focus and experience |
| `#lab` | Lab — experiments and certifications |
| `#work/all` | Work — full project archive |
| `#contact` | Contact |
| `#case/<id>` | Project case study |

## Project structure

```text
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
git clone https://github.com/darwinsurya/Portfolio.git
cd Portfolio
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

The site is published from the **`gh-pages`** branch, which serves the contents of `dist/` at <https://darwinsurya.github.io/Portfolio/>.

Build with the repository sub-path, then publish the output:

```powershell
# Windows PowerShell
$env:BASE_PATH="/Portfolio/"; npm run build
```

```bash
# macOS / Linux
BASE_PATH=/Portfolio/ npm run build
```

`vite.config.ts` reads `BASE_PATH` into `base`, and `src/data/asset.ts` prefixes every image, video, resume, and certificate URL with `import.meta.env.BASE_URL`, so assets resolve correctly under `/Portfolio/`.

To publish, commit the contents of `dist/` (including an empty `.nojekyll` file) to the `gh-pages` branch.

> **Tip:** To automate this, add a GitHub Pages workflow using `actions/upload-pages-artifact` and `actions/deploy-pages`, then set **Settings → Pages → Source** to **GitHub Actions**.

## Editing content

Most content lives in `src/data/portfolioData.ts`:

- `PROFILE` — name, role, location, email, social links, resume path
- `PROJECTS` — case-study text, stack, repository and live URLs, cover images
- Certifications and strengths — rendered by `Pages.tsx`

Drop new images into `public/portfolio/` and reference them with `asset('portfolio/<file>')`.

## License

**© 2026 Darwin K. All rights reserved.**

This repository is publicly visible for review only. It is **not** open source. No permission is granted to copy, fork, clone, redistribute, modify, or reuse the code, design, layout, written content, images, or videos — in whole or in part — for any other project or portfolio.

Viewing the live site is permitted; copying it is not. See [LICENSE](LICENSE) for the full terms. For permission requests, contact <ds6panimalar@gmail.com>.

---

<div align="center">

**Darwin K** · [GitHub](https://github.com/darwinsurya) · [LinkedIn](https://www.linkedin.com/in/darwin-surya/) · [Resume](https://darwinsurya.github.io/Portfolio/portfolio/darwin-k-resume.pdf)

</div>
