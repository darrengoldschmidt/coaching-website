# Coaching Website — michoelgoldschmidt.com

> A production Next.js coaching site with Stripe variable-amount checkout, custom **AI-traffic attribution** in GA4, and answer-engine-optimized JSON-LD throughout. Built and shipped solo.

**Live:** [michoelgoldschmidt.com](https://michoelgoldschmidt.com) (Vercel, `master` → deploy)
**Stack:** Next.js (Pages Router) · React · Tailwind CSS · Framer Motion · Stripe · EmailJS · GA4

## What it is

The full web presence for a coaching practice — homepage, article platform, service/offer pages, a contact flow, and live payments, deployed with push-to-deploy CI/CD. The interesting engineering isn't "a website exists" — it's three things most marketing sites don't do.

## What's actually interesting here

### 1. AI-traffic attribution in GA4
Standard analytics can't tell you when a visitor arrived because ChatGPT, Perplexity, or Gemini recommended you. This site can. [`src/utils/aiAttribution.js`](src/utils/aiAttribution.js) detects AI-assistant origin in layers — high confidence from an `ai_source`/`utm_source` on the landing URL, medium from a known AI referrer domain (`perplexity.ai`, `gemini.google.com`, `chatgpt.com`) — persists it once per tab session, and [`src/components/GoogleAnalytics.jsx`](src/components/GoogleAnalytics.jsx) fires a GA4 `ai_visit` event plus a `traffic_type = ai` user property. That turns "where is my traffic from" into "which AI answer engines are sending me clients" — an attribution dimension most analytics setups don't have. (Full detection + GA4 setup notes are in [`docs/DEVELOPER-HANDBOOK.md`](docs/DEVELOPER-HANDBOOK.md).)

### 2. Stripe variable-amount checkout
Coaching isn't fixed-price. [`pages/api/create-variable-checkout.js`](pages/api/create-variable-checkout.js) builds a Stripe Checkout session for a client-chosen amount — not a static price — with the secret key held strictly server-side and POST-only API routes that return proper 400/405/500 codes. Real money, real server-side payment handling.

### 3. AEO-first JSON-LD
Every page ships structured data tuned for AI answer-engine citation — `Person`, `Service`, `Offer`, `Review`, `Rating`, `Organization`, `WebSite`, `BreadcrumbList`, `WebPage`, `ProfessionalService`. This is Answer Engine Optimization applied to a personal brand: structure the content so ChatGPT / Perplexity / Gemini / Google AI Overviews can parse and cite it. Paired with full `next/head` meta (canonical, Open Graph, Twitter) on every page.

Plus content-ops Python helpers (`decode_article.py`, `restore_full_article.py`, `add_summary_sentence.py`) for working with the static article corpus — comfort across the stack, not just inside the framework.

## Running locally

```bash
npm install
cp .env.example .env   # fill in your own keys; never commit .env
npm run dev
npm run build          # production build (catches errors before deploy)
```

Environment variables (names in [`.env.example`](.env.example)): `STRIPE_SECRET_KEY` (server-side only), and `NEXT_PUBLIC_*` for GA4, site URL, and EmailJS IDs.

## Architecture notes

- **Content is static** — articles and the Human Systems Framework live as typed JS objects in `src/data/`; no database.
- **Pages Router** with `getStaticPaths`/`getStaticProps` for article pages.
- See [`docs/DEVELOPER-HANDBOOK.md`](docs/DEVELOPER-HANDBOOK.md) for the full route/API/integration reference.

## Author

Darren Goldschmidt · [darrengoldschmidt@gmail.com](mailto:darrengoldschmidt@gmail.com)

## License

MIT — see [LICENSE](LICENSE).
