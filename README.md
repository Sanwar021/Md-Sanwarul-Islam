# Md. Sanwarul Islam — Portfolio

**AI/ML Engineer | Researcher | Computer Vision & Sustainable AI**

Official academic and engineering portfolio of **Md. Sanwarul Islam**, a B.Sc. in Computer Science and Engineering graduate from East West University working in machine learning, computer vision, medical AI, Sustainable and Green Machine Learning, and full-stack software engineering.

- **Live Website:** [https://md-sanwarul-islam-one.vercel.app/](https://md-sanwarul-islam-one.vercel.app/)
- **Repository:** [https://github.com/Sanwar021/Md-Sanwarul-Islam](https://github.com/Sanwar021/Md-Sanwarul-Islam)
- **Google Scholar:** [Md. Sanwarul Islam](https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en)
- **LinkedIn:** [sanwarislam17](https://www.linkedin.com/in/sanwarislam17/)
- **ResearchGate:** [Md-Islam-2707](https://www.researchgate.net/profile/Md-Islam-2707)

---

## Project Overview

This portfolio presents Md. Sanwarul Islam’s academic profile, research areas, IEEE and Springer publications, software engineering projects, and community leadership. Each core route (`/`, `/about`, `/research`, `/publications`, `/projects`) is statically prerendered to semantic HTML via Astro with interactive React islands, per-route canonical and social metadata, Schema.org JSON-LD structured data (`ProfilePage` / `Person`, `WebSite`, `CollectionPage` / `ScholarlyArticle`), `robots.txt`, and `sitemap.xml`.

## Technology Stack

- **Static Site Generation & Routing:** [Astro](https://astro.build/) (`v5`) with `@astrojs/react` and `astro-seo`
- **UI Components:** React 18 & TypeScript
- **Styling & Icons:** Custom CSS (`src/index.css`, `src/components/navigation.css`), Tailwind CSS, PostCSS, and `lucide-react`
- **Data Source of Truth:** `src/data/portfolio.ts` & `src/data/github-projects.json`

## Project Structure

```text
Main Portfolio/
├── astro.config.mjs           # Astro site config (site URL, srcDir, React integration)
├── astro/
│   ├── Layout.astro           # Shared HTML shell, SEO tags, View Transitions, JSON-LD slot
│   └── pages/                 # Static prerendered routes
│       ├── index.astro        # /
│       ├── about.astro        # /about (with ProfilePage & Person JSON-LD)
│       ├── research.astro     # /research
│       ├── publications.astro # /publications (with CollectionPage & ScholarlyArticle JSON-LD)
│       ├── projects.astro     # /projects
│       └── games.astro        # /games
├── public/
│   ├── robots.txt             # Search engine crawl directives & sitemap reference
│   ├── sitemap.xml            # Canonical URL sitemap
│   └── ...                    # Brand marks, portraits, research visuals, project previews
├── src/
│   ├── components/            # Navbar, Footer, Chatbot, PageHero, PortfolioLink
│   ├── data/
│   │   ├── portfolio.ts       # Single source of truth for profile, links & publications
│   │   └── github-projects.json
│   ├── pages/                 # React page views hydrated via Astro
│   └── index.css              # Design tokens, layout styles, responsive rules
├── index.html                 # Root HTML metadata fallback
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

Start the local Astro development server (default `http://localhost:4321/`):

```bash
npm run dev
```

To expose the dev server on `127.0.0.1` and local network interfaces as well:

```bash
npm run dev -- --host
```

### Production Build

Typecheck with TypeScript and generate the static production output in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```
