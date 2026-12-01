# Md. Sanwarul Islam

**AI/ML Engineer | Researcher | Computer Vision**  
Also known as **Sanwar Islam** · **Sanwarul Islam** · Bangladesh

Official academic and engineering portfolio of **Md. Sanwarul Islam** (also known professionally as **Sanwar Islam**), a Bangladesh-based AI/ML Engineer and BSc in Computer Science and Engineering graduate from **East West University** specializing in artificial intelligence, machine learning, computer vision, medical AI, deep learning, green machine learning, sustainable computing, and software engineering.

## Recommended GitHub Profile Settings (`@Sanwar021`)

- **Display Name:** `Md. Sanwarul Islam`
- **Bio:** `AI/ML Engineer | Researcher | Computer Vision | Green AI | East West University`
- **Website:** `https://md-sanwarul-islam.vercel.app/`

## Verified Online Profiles

- **Personal Website:** [https://md-sanwarul-islam.vercel.app/](https://md-sanwarul-islam.vercel.app/)
- **About & Full Identity Page:** [https://md-sanwarul-islam.vercel.app/about](https://md-sanwarul-islam.vercel.app/about)
- **Google Scholar:** [https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en](https://scholar.google.com/citations?user=eqFfAEMAAAAJ&hl=en)
- **GitHub:** [https://github.com/Sanwar021](https://github.com/Sanwar021)
- **ResearchGate:** [https://www.researchgate.net/profile/Md-Islam-2707](https://www.researchgate.net/profile/Md-Islam-2707)
- **LinkedIn:** [https://www.linkedin.com/in/sanwarislam17/](https://www.linkedin.com/in/sanwarislam17/)
- **Instagram:** [https://www.instagram.com/mr.raw420_/](https://www.instagram.com/mr.raw420_/)
- **Facebook:** [https://www.facebook.com/sanwar.islam.2024/](https://www.facebook.com/sanwar.islam.2024/)
- **Recognition:** [East West University — Best Paper Award at ICDMIS 2024](https://fse.ewubd.edu/achievement-details/cse-students-won-two-springer-icdmis-2024-best-paper-awards)

---

## Project Overview

This portfolio documents Md. Sanwarul Islam’s (`Sanwar Islam`) academic research, Springer and IEEE publications, AI/ML engineering systems, software projects, and leadership experience at East West University. Every core route (`/`, `/about`, `/research`, `/publications`, `/projects`) is statically prerendered to semantic HTML via Astro with interactive React islands, per-route canonical and social metadata, canonical Schema.org JSON-LD (`https://md-sanwarul-islam.vercel.app/#person`, `WebSite`, `ProfilePage`, `CollectionPage` / `ScholarlyArticle`), `robots.txt`, and `sitemap.xml`.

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
