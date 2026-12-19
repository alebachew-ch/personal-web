# Alebachew — Portfolio & Journal

A minimal, dark-themed personal website featuring a filterable portfolio with case-study lightboxes, a technical journal with an article reader, an editorial bio/experience section, and a validated contact form.

## Structure

- `src/data/` — Profile, portfolio projects, and blog essays (edit here to personalize)
- `src/components/` — Modular React & Tailwind CSS components (`Navbar`, `Hero`, `PortfolioSection`, `ProjectModal`, `BlogSection`, `ArticleModal`, `AboutSection`, `ContactSection`, `Footer`, `MediaFrame`)
- `src/types/portfolio.ts` — Shared TypeScript interfaces
- `server.ts` — Express server serving the Vite app and handling `POST /api/contact`
- `vercel.json` — Ready for deployment on Vercel

## Scripts

```bash
npm install
npm run dev      # Local development server on port 3000
npm run build    # Production build
npm run lint     # TypeScript type checking
```

## Adapting for Next.js (App Router) on Vercel

Each component in `src/components/` is self-contained and styled solely with Tailwind CSS v4. To move into a Next.js App Router project:

1. Copy `src/components/`, `src/data/`, `src/types/`, and `src/index.css` (`app/globals.css`).
2. Add `'use client';` to interactive components (`Navbar`, `PortfolioSection`, `ProjectModal`, `BlogSection`, `ArticleModal`, `ContactSection`).
3. Move the `POST /api/contact` validation handler from `server.ts` into `app/api/contact/route.ts`.
4. Push the repository to GitHub and import it in Vercel for automatic deployments.
