# AUREX — Premium Fintech Landing Page

Production-ready, CRED-inspired marketing site built with React, Vite, Tailwind CSS, and Framer Motion.

## Highlights

- **Accessibility** — Skip link, focus states, ARIA labels, semantic HTML, reduced-motion support
- **SEO** — Open Graph, Twitter cards, JSON-LD structured data, meta tags
- **UX** — Scroll spy nav, progress bar, back-to-top, carousel pause on hover
- **Architecture** — Centralized `site` config, reusable UI primitives, motion utilities
- **Performance** — `font-display: swap`, passive scroll listeners, optimized build

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI |
| Vite 6 | Build tool |
| Tailwind CSS 3 | Styling |
| Framer Motion 11 | Animations |

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, SkipLink, ScrollProgress, BackToTop
│   ├── sections/     # Page sections (Hero, Features, CTA, …)
│   ├── seo/          # StructuredData (JSON-LD)
│   └── ui/           # Button, Logo, GlassCard, Container, …
├── config/
│   └── site.js       # Brand, URLs, contact, app store links
├── data/
│   └── content.js    # Copy & section data
├── hooks/            # useInView, useScrollSpy, usePrefersReducedMotion, …
└── utils/            # cn(), motion variants
```

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Production build → dist/
npm run preview  # Preview production build
npm run lint
```

## Customize

1. **Brand** — Edit `src/config/site.js`
2. **Copy** — Edit `src/data/content.js`
3. **Theme** — Edit `tailwind.config.js`

## Deploy

Build output is static (`dist/`). Deploy to Vercel, Netlify, Cloudflare Pages, or any static host.

```bash
npm run build
```

## License

MIT — demo project.
