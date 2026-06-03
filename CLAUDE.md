# Coaching Website — CLAUDE.md

**Full technical handbook (routes, APIs, features, data):** [`docs/DEVELOPER-HANDBOOK.md`](docs/DEVELOPER-HANDBOOK.md)

## Project Overview

Coaching website for Michoel Goldschmidt (https://michoelgoldschmidt.com). Mental performance coaching for high-performing men. Creator of the Human Systems Framework, a synthesis training system combining habits, CBT, applied stoicism, executive functioning, and a practical toolbox for talking back to the thoughts that keep men stuck. Deployed on Vercel — pushing to `master` triggers a live deploy.

## Tech Stack

- **Framework**: Next.js 16 (pages router, NOT app router)
- **Styling**: Tailwind CSS 3.4 with custom theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Analytics**: GA4 with custom AI traffic attribution
- **Payments**: Stripe (variable-amount checkout sessions)
- **Contact form**: EmailJS (client-side)

## Commands

```bash
npm run dev      # Local dev server
npm run build    # Production build (run before pushing to catch errors)
npm run lint     # ESLint check
```

## Project Structure

```
pages/                  # Next.js pages (SSR + static generation)
  api/                  # API routes (Stripe checkout, Claude chat)
  articles/[slug].js    # Dynamic article pages (getStaticPaths/getStaticProps)
  index.js              # Homepage
src/
  components/           # React components (.jsx)
  data/                 # Static content (articles.js, humanSystemsFramework.js)
  utils/                # Utilities (aiAttribution.js)
public/                 # Static assets
```

## Key Conventions

### Components
- Default exports only
- `.jsx` extension for React components, `.js` for data/utilities
- Arrow functions or function declarations (both are fine)
- Tailwind classes inline — no CSS modules, no styled-components

### Pages
- Every page imports `Layout` from `../src/components/Layout`
- Every page uses `next/head` with: title, meta description, canonical URL, Open Graph tags, Twitter cards
- Extensive JSON-LD structured data (schema.org) — this site is heavily AEO-optimized (Answer Engine Optimization)
- Schema types used: ProfessionalService, Person, Organization, Article, FAQPage, BreadcrumbList, HowTo, Service

### Styling
- Custom Tailwind colors: `primary` (#1e3a8a navy), `secondary` (#f3f4f6 light gray), `accent` (#d97706 amber)
- Custom fonts: Inter (sans), Merriweather (serif)
- No dark mode
- Responsive: use `sm:`, `md:`, `lg:`, `xl:` breakpoints
- Common grid pattern: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

### Animations (Framer Motion)
Standard entrance pattern used throughout:
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
  viewport={{ once: true }}
>
```

### Imports
- Relative paths only (no `@/` aliases)
- Order: external libs → next imports → internal components → data
```jsx
import { useState } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Brain, Target } from 'lucide-react';
import Layout from '../src/components/Layout';
import { articles } from '../../src/data/articles';
```

### API Routes
- POST-only with `405` for other methods
- Try-catch with status codes: 400 (bad input), 405 (wrong method), 500 (server error)
- JSON responses with `error` field on failure

### Git Commits
- Action-verb-first: "Add X", "Fix Y", "Update Z", "Remove W"
- Lowercase after verb
- Short and descriptive (50–70 chars)

## Data

- **Articles**: Defined in `src/data/articles.js` as JS objects with HTML content strings, slugs, categories, related links, optional FAQs and steps
- **Framework modules**: Defined in `src/data/humanSystemsFramework.js`
- No database — all content is static

## Environment Variables

These are set in Vercel and in local `.env` (never commit `.env`):

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 tracking ID |
| `NEXT_PUBLIC_SITE_URL` | Site URL for Stripe redirects |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID (`Contact.jsx`) |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key (browser-safe) |
| `STRIPE_SECRET_KEY` | Stripe API (server-side only) |

Template: see `.env.example`; API details: `docs/DEVELOPER-HANDBOOK.md` § “API routes & integrations”.

## Workflows

### Adding a New Article
Use the `/article` slash command, which follows the full playbook at `docs/playbooks/add-article.md`. This handles: article data, framework module (if applicable), sitemap, llms.txt, llms-full.txt, related article linking, and homepage featuring. Always run `npm run build` before pushing.

## Important Rules

- **Never commit `.env`** — it contains API keys
- **Always include JSON-LD schema** on new pages — this is core to the SEO strategy
- **Always include full Head meta tags** (title, description, canonical, OG, Twitter) on new pages
- **Run `npm run build` before pushing** — Vercel will fail on build errors
- **No testing framework** is set up — verify changes manually via `npm run dev`
- **Pushing to master = live deploy** — be sure before pushing
