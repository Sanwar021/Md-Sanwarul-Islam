# Md. Sanwarul Islam

**Software Engineer | AI/ML Engineer | Researcher**  
Also known as **Sanwar Islam** · **Sanwarul Islam** · Bangladesh

Official professional and academic portfolio of **Md. Sanwarul Islam** (also known professionally as **Sanwar Islam**), a Bangladesh-based **Software Engineer**, **AI/ML Engineer**, and **Researcher** educated in Computer Science and Engineering at **East West University**. Focus areas include full-stack web engineering (TypeScript, React, Next.js, Astro, Go, PostgreSQL), artificial intelligence, machine learning, computer vision, medical AI, green machine learning, and sustainable computing.

## Recommended External Profile Settings

- **GitHub (`@Sanwar021`) Display Name:** `Md. Sanwarul Islam`
- **GitHub Bio:** `Software Engineer | AI/ML Engineer | Researcher | TypeScript · React · ML · East West University`
- **GitHub Website:** `https://md-sanwarul-islam.vercel.app/`
- **Facebook Bio:** `Md. Sanwarul Islam | Sanwar Islam. Software Engineer, AI/ML Engineer and Researcher. Bangladesh. Official website: https://md-sanwarul-islam.vercel.app/`
- **Instagram Bio:** `Sanwar Islam | Software Engineer • AI/ML Engineer • Researcher. Bangladesh. Portfolio: md-sanwarul-islam.vercel.app`

## Verified Online Profiles

- **Personal Website:** [https://md-sanwarul-islam.vercel.app/](https://md-sanwarul-islam.vercel.app/)
- **About & Full Identity Page:** [https://md-sanwarul-islam.vercel.app/about](https://md-sanwarul-islam.vercel.app/about)
- **LinkedIn:** [https://www.linkedin.com/in/sanwarislam17/](https://www.linkedin.com/in/sanwarislam17/)
- **Google Scholar:** [https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en](https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en)
- **GitHub:** [https://github.com/Sanwar021](https://github.com/Sanwar021)
- **ResearchGate:** [https://www.researchgate.net/profile/Md-Islam-2707](https://www.researchgate.net/profile/Md-Islam-2707)
- **Instagram:** [https://www.instagram.com/mr.raw420_/](https://www.instagram.com/mr.raw420_/)
- **Facebook:** [https://www.facebook.com/sanwar.islam.2024/](https://www.facebook.com/sanwar.islam.2024/)
- **Recognition:** [East West University — Best Paper Award at ICDMIS 2024](https://fse.ewubd.edu/achievement-details/cse-students-won-two-springer-icdmis-2024-best-paper-awards)

---

## Project Overview

This portfolio documents Md. Sanwarul Islam’s (`Sanwar Islam`) software engineering career (`Fame IT Networks LTD`, `Softvence`), production full-stack applications, academic research, Springer and IEEE publications, and East West University CSE credentials. Every core route (`/`, `/about`, `/research`, `/publications`, `/projects`) is statically prerendered to semantic HTML via Astro with interactive React islands, per-route canonical and social metadata, canonical Schema.org JSON-LD (`https://md-sanwarul-islam.vercel.app/#person`, `WebSite`, `ProfilePage`, `CollectionPage` / `ScholarlyArticle`), `robots.txt`, and `sitemap.xml`.

## Technology Stack

- **Static Site Generation & Routing:** [Astro](https://astro.build/) (`v5`) with `@astrojs/react` and `astro-seo`
- **UI Components:** React 18 & TypeScript
- **Styling & Icons:** Custom CSS (`src/index.css`, `src/components/navigation.css`), Tailwind CSS, PostCSS, and `lucide-react`
- **Data Source of Truth:** `src/data/portfolio.ts` & `src/data/github-projects.json`

## Project Structure

```text
Main Portfolio/
├── astro.config.mjs           # Astro site config (site URL, clean HTML format, React integration)
├── vercel.json                # Non-redirecting clean-URL rewrites for Vercel static hosting
├── astro/
│   ├── Layout.astro           # Shared HTML shell, SEO tags, View Transitions, JSON-LD slot
│   └── pages/                 # Static prerendered routes
│       ├── index.astro        # /
│       ├── about.astro        # /about (with ProfilePage & canonical Person JSON-LD)
│       ├── research.astro     # /research
│       ├── publications.astro # /publications (linked to canonical Person @id)
│       ├── projects.astro     # /projects
│       └── games.astro        # /games
├── public/
│   ├── robots.txt             # Search engine crawl directives & sitemap reference
│   ├── sitemap.xml            # Canonical URL sitemap
│   └── ...                    # Brand marks, portraits, research visuals, project previews
├── src/
│   ├── components/            # Navbar, Footer, Chatbot, PageHero, PortfolioLink, LoadingSignature
│   ├── data/
│   │   ├── portfolio.ts       # Single source of truth for identity, Person JSON-LD, links & publications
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
