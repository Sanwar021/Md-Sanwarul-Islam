<<<<<<< HEAD
# Md Sanwarul Islam — Portfolio

A React + TypeScript + Vite + Tailwind CSS rebuild of the original Figma
export (Next.js snippet) for the personal portfolio site.

## Project structure

```
portfolio/
├── index.html
├── package.json
├── tsconfig.json / tsconfig.node.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── public/              ← all Figma-exported images
├── dist/                ← production build output
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── pages/
    │   └── HomePage.tsx
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── Stats.tsx
        ├── Publications.tsx
        ├── DataScienceResearch.tsx
        ├── UIUXResearch.tsx
        ├── BestPaperAward.tsx
        ├── WorkedGroup.tsx
        ├── FeaturedResearch.tsx
        └── Footer.tsx
```

## What changed from the original export

- The original was a raw Next.js `layout.tsx` + one giant page component
  (`Group1`) using `next/font/google`. That's been converted to a Vite +
  React + TypeScript app.
- `next/font/google` calls were replaced with a Google Fonts `<link>` in
  `index.html`, and the same CSS variable names (`--font-inria-serif`, etc.)
  are now defined in `src/index.css` so all `font-*` Tailwind classes keep
  working unchanged.
- `tailwind.config.ts` font family values were fixed to use `var(--font-*)`
  (the original array values were bare custom-property names, which isn't
  valid CSS).
- The one massive page component was split into 10 section components
  (Navbar, Hero, Stats, Publications, Data Science Research, UI/UX Research,
  Best Paper Award, Worked Group, Featured Research, Footer) for
  maintainability — every element, class name, and pixel position was kept
  identical to the original export.
- All images were extracted from `figma_images.zip` into `public/`, since
  every `<img src="/Rectangle*.png">` reference expects them there.

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```
=======
# Md-Sanwarul-Islam
Portfolio Desgin
>>>>>>> d11be575572833be44d381aa4f681031815e70f3
