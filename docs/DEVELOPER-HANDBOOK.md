# Developer handbook — Michoel Goldschmidt coaching website

Single technical reference for humans and LLM agents working in this repository: what the site is, how it is built, what it contains, and how integrations work.

**Production site:** [https://michoelgoldschmidt.com](https://michoelgoldschmidt.com)  
**Hosting:** Vercel — pushing to `master` triggers a production deploy.

**Companion docs:** Root [`CLAUDE.md`](../CLAUDE.md) is the concise Cursor/agent rule set (conventions, env var names, guardrails). This handbook goes wider and deeper.

---

## 1. Product and content (non-code)

- **Offering:** Remote (Zoom) mental performance coaching for high-performing men. The Human Systems Framework (a synthesis training system combining habits, CBT, applied stoicism, executive functioning, and a practical toolbox for talking back to your own thoughts) plus supporting articles for SEO/AEO.
- **Business facts** (entity, services, positioning) for AI/consumers live in [`public/llms.txt`](../public/llms.txt) (short) and [`public/llms-full.txt`](../public/llms-full.txt) (expanded). [`public/sitemap.xml`](../public/sitemap.xml) lists crawlable URLs; [`public/robots.txt`](../public/robots.txt) defines crawler rules.
- **Structured data:** Pages are heavily optimized with JSON-LD (schema.org): Article, FAQPage, HowTo, Person, Organization, ProfessionalService, Service, BreadcrumbList, etc., per page needs.

---

## 2. Tech stack

| Layer | Choice |
|--------|--------|
| Framework | **Next.js 16** — **Pages Router** only (`pages/`), not App Router |
| UI | **React 19** |
| Styling | **Tailwind CSS 3.4** + **@tailwindcss/typography**; global CSS in `src/index.css` |
| Motion | **Framer Motion** |
| Icons | **lucide-react** |
| Analytics | **react-ga4** (GA4) + custom attribution in `src/utils/aiAttribution.js` |
| Payments | **Stripe** — variable-amount Checkout sessions |
| Contact | **@emailjs/browser** (browser-side form submit) |

**Note:** `package.json` still lists **Vite** and related devDependencies, and `src/App.jsx` / `src/main.jsx` exist from an older setup. The **live app is Next.js** (`next dev` / `next build`). Do not assume Vite drives production.

---

## 3. Commands

```bash
npm run dev    # Next.js dev server
npm run build  # Production build — run before pushing to catch errors
npm run start  # Production server (after build)
npm run lint   # next lint
```

---

## 4. Repository layout (high level)

```
pages/                 # Next routes + API
  _app.js              # Global Layout, GoogleAnalytics, scroll behavior
  _document.js         # HTML shell, font preconnect, llms.txt discovery link
  index.js             # Homepage
  about.js
  work-with-me.js
  human-systems-framework.js
  pay.js               # Variable Stripe checkout UI
  success.js / cancel.js
  coaching-terms.js
  articles/index.js
  articles/[slug].js   # Article detail (SSG)
  api/
    create-variable-checkout.js
src/
  components/          # React UI (mostly JSX)
  data/
    articles.js        # All articles (static)
    humanSystemsFramework.js
  utils/
    aiAttribution.js   # AI + social referrer attribution for GA4
  index.css
public/
  llms.txt, llms-full.txt, sitemap.xml, robots.txt
docs/
  playbooks/add-article.md
.claude/commands/      # Cursor/Claude slash workflows (e.g. article)
```

---

## 5. Routes (user-facing pages)

| Path | Source file | Purpose |
|------|-------------|---------|
| `/` | `pages/index.js` | Homepage (hero, services, framework preview, articles, testimonials, contact, etc.) |
| `/about` | `pages/about.js` | About |
| `/work-with-me` | `pages/work-with-me.js` | Work-with-me / booking narrative |
| `/human-systems-framework` | `pages/human-systems-framework.js` | Framework landing |
| `/articles` | `pages/articles/index.js` | Article index |
| `/articles/[slug]` | `pages/articles/[slug].js` | Article detail — data from `src/data/articles.js` |
| `/pay` | `pages/pay.js` | Choose USD amount → POST `/api/create-variable-checkout` → Stripe Checkout |
| `/success` | `pages/success.js` | Post-checkout success |
| `/cancel` | `pages/cancel.js` | Checkout cancelled |
| `/coaching-terms` | `pages/coaching-terms.js` | Terms |

**Navigation** (primary + footer) is defined in [`src/components/Layout.jsx`](../src/components/Layout.jsx): mix of in-page anchors on home (`#services`, `#contact`, …) and full paths (`/human-systems-framework`, `/articles`, `/work-with-me`). Terms link appears in the footer.

---

## 6. API routes and integrations

### First-party HTTP APIs (this repository)

These routes are served by Next.js on the **same origin** as the marketing site (for example `https://michoelgoldschmidt.com/api/...`). Browsers call them from this app with relative URLs (`/api/...`).

#### `POST /api/create-variable-checkout`

| Field | Detail |
|--------|--------|
| **Implementation** | [`pages/api/create-variable-checkout.js`](../pages/api/create-variable-checkout.js) |
| **Authentication** | None |
| **Headers** | `Content-Type: application/json` |
| **Request body** | `{ "amount": number }` — amount in **USD dollars** (not cents), e.g. `100` |
| **Rules** | `amount` must be finite; **minimum $25**, **maximum $2000** |
| **Environment** | `STRIPE_SECRET_KEY` — if missing: `500` `{ "error": "Missing STRIPE_SECRET_KEY" }`. `NEXT_PUBLIC_SITE_URL` — if missing before session create: `500` `{ "error": "Missing NEXT_PUBLIC_SITE_URL" }` |
| **Stripe** | SDK API version **`2024-06-20`**; Checkout **`mode: payment`**; **`payment_method_types: ["card"]`**; one line item built with **`price_data`** (currency `usd`, dynamic `unit_amount` in cents). Success redirect: `{NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`; cancel: `{NEXT_PUBLIC_SITE_URL}/cancel`. **`metadata`:** `investment_usd`, `offering: "variable_investment_coaching_session"` |
| **Success response** | `200` — JSON `{ "url": "<https://checkout.stripe.com/...>" }`. Client must redirect the browser to `url`. |
| **Error responses** | `405` — wrong method, JSON `{ "error": "Method Not Allowed" }`, header `Allow: POST`. `400` — invalid / out-of-range amount. `500` — Stripe failure or missing env (message in `error`). |

**UI that calls it:** [`pages/pay.js`](../pages/pay.js) — preset buttons ($75–$200), validates **min $25** client-side before POST.

### Third-party services (keys and call sites)

| Service | Called from | Configuration | What it does |
|---------|-------------|---------------|----------------|
| **Stripe** | `create-variable-checkout.js` | `STRIPE_SECRET_KEY` | Create Checkout Session (server) |
| **EmailJS** | `Contact.jsx` | `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | `emailjs.sendForm` from the browser; EmailJS template must accept fields **`user_name`**, **`user_email`**, **`subject`**, **`message`** |
| **Google GA4** | `GoogleAnalytics.jsx` | `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Pageviews + `ai_visit` / `social_visit` and user properties (see § 9) |

---

## 7. Important components

| Component | Role |
|-----------|------|
| `Layout.jsx` | Shell: nav, footer, mobile menu, hash routing to home sections |
| `GoogleAnalytics.jsx` | GA4 init, pageviews on route change, AI + social attribution events |
| `Contact.jsx` | Contact section + EmailJS `sendForm` |
| `Hero`, `Services`, `Bio`, `FrameworkPreview`, `RecentArticles`, `Testimonials`, `FAQ` | Homepage / marketing sections |
| `ArticleFAQ.jsx`, `ShareBar.jsx`, `ContinueSystem.jsx` | Article page: FAQ UI, sharing, related “Continue the system” |
| `ScrollToTop.jsx` | Utility scroll behavior where imported |

---

## 8. Data model (static, no database)

- **`src/data/articles.js` —** Exported `articles` array. Each article: `id`, `title`, `subtitle`, `slug`, `excerpt`, `categories`, HTML `content`, optional `faqs`, `steps`, `featured`, `related` slugs, etc. **Current count:** 8 articles (verify anytime in repo).
- **`src/data/humanSystemsFramework.js` —** `frameworkModules`, `frameworkLayers` (and related exports) driving framework pages and article ↔ module linkage.

**Add/change articles:** Follow [`docs/playbooks/add-article.md`](playbooks/add-article.md) (sitemap, `llms.txt` / `llms-full.txt`, framework links, homepage featuring, `npm run build`).

---

## 9. Analytics and attribution

- **Library:** `react-ga4` in [`src/components/GoogleAnalytics.jsx`](../src/components/GoogleAnalytics.jsx); measurement ID from `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
- **AI traffic:** [`src/utils/aiAttribution.js`](../src/utils/aiAttribution.js) detects landing params / UTM / known referrers, persists in `sessionStorage`, sends once per session. GA4: user props `traffic_type`, `ai_source`; events `ai_visit` (and `traffic_segment_llm` alias). See also README section on GA4 custom definitions (event/user scoped dimensions).
- **Social traffic:** Same utility tags `social_visit` and user props `traffic_type: social`, `social_source`.

---

## 10. Configuration files

- **[`next.config.mjs`](../next.config.mjs):** `reactStrictMode: true`; `images.unoptimized: true`
- **[`tailwind.config.cjs`](../tailwind.config.cjs):** `content` globs `pages/` and `src/`; theme colors `primary` `#1e3a8a`, `secondary` `#f3f4f6`, `accent` `#d97706`; fonts Inter/Merriweather; typography plugin
- **`_document.js`:** `lang="en"`, Google Fonts preconnect, `<link rel="alternate" … href="/llms.txt">` for LLM discovery

---

## 11. Environment variables

**Never commit secrets.** Use Vercel → Project → Settings → Environment Variables for production. Locally, copy [`.env.example`](../.env.example) to `.env` and fill in values (`.env` is gitignored). Do not commit files like `vercel_env.txt` if they contain real keys.

| Variable | Exposure | Where used |
|----------|-----------|------------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Bundled to browser | `GoogleAnalytics.jsx` |
| `NEXT_PUBLIC_SITE_URL` | Bundled to browser | Stripe `success_url` / `cancel_url` in `create-variable-checkout.js` |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | Bundled to browser | `Contact.jsx` |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Bundled to browser | `Contact.jsx` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Bundled to browser | `Contact.jsx` (EmailJS “public” key; still use env for rotation and staging) |
| `STRIPE_SECRET_KEY` | Server only | `create-variable-checkout.js` |

**Vercel migration:** If the project previously used `VITE_EMAILJS_*`, those names are **not** read by this Next.js app. Add **`NEXT_PUBLIC_EMAILJS_*`** with the same values from the EmailJS dashboard.

If EmailJS env vars are missing, the contact form shows an inline message pointing to this handbook and `.env.example` (see [`Contact.jsx`](../src/components/Contact.jsx)).

---

## 12. Coding conventions (summary)

Align with [`CLAUDE.md`](../CLAUDE.md):

- Default component exports; `.jsx` for React, `.js` for data/utils
- Relative imports only (no `@/` alias)
- Pages: `Layout` + `next/head` (title, description, canonical, OG, Twitter) + JSON-LD where appropriate
- API routes: POST-first patterns, JSON errors, appropriate HTTP status codes
- Tailwind only (no CSS modules / styled-components for primary styling)
- Git: short, imperative commit messages

---

## 13. Features checklist (for orientation)

- Marketing site with long-form articles (SSG)
- Human Systems Framework module pages and cross-links
- Email contact form (EmailJS)
- Stripe variable-amount session payment (`/pay`)
- GA4 with AI and social attribution
- LLM-facing plaintext (`/llms.txt`) and expanded `llms-full.txt`
- SEO/AEO: meta tags + rich schema

---

## 14. Testing and quality

- **No automated test runner** is configured; verify with `npm run dev` and `npm run build`.
- Before `master` push: **`npm run build`** to avoid Vercel failures.

---

## 15. Quick “where do I change X?”

| Goal | Location |
|------|----------|
| Homepage copy/sections | `pages/index.js` + components under `src/components/` |
| Article text | `src/data/articles.js` + playbook |
| Framework content | `src/data/humanSystemsFramework.js` |
| Nav / footer | `src/components/Layout.jsx` |
| Stripe amounts / limits | `pages/api/create-variable-checkout.js`, `pages/pay.js` |
| GA / attribution logic | `GoogleAnalytics.jsx`, `aiAttribution.js` |
| Global SEO shell | `_document.js`, per-page `Head` |

---

*Last generated as a full-repo snapshot for maintainers; update this file when architecture or integrations change materially.*
