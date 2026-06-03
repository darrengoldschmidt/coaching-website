# INVENTORY.md — All accounts, IDs, and credentials for michoelgoldschmidt.com

> **Audience:** any human or AI agent that needs to find a credential, account ID, or service for this site.
> **Single rule:** identifiers below are documented here. **Credential VALUES are NOT in this file** — they live in Vercel env vars (production source of truth) and in your local `.env.local` (gitignored, pulled from Vercel).
>
> **How to get the values locally:** from project root, run `vercel env pull .env.local --environment=production`. That populates `.env.local` with every env var below.

---

## 1. Hosting + repo

| Asset | Value | Notes |
|---|---|---|
| Production URL | https://michoelgoldschmidt.com | Auto-deploys on push to `master` |
| Vercel project | `coaching-website` | Owned by `darrengoldschmidt-7585s-projects` |
| Vercel CLI | `vercel whoami` should show `darrengoldschmidt-7585` | Re-auth via `vercel login` if expired |
| GitHub repo | `Michoel-Goldschmidt/michoelgoldschmidt.com` | Vercel hook pulls from `master` |
| Agent system `business_id` | `6f1fcfe7-6eba-4151-8bb5-56c10f8676ce` | Lives in the separate Agents project at `marketing.business_profiles`. Used by the 7-agent marketing pipeline (`/run-pipeline` slash command in the Agents repo) to drive campaign generation for this site. |

## 2. DNS

| Asset | Value | Notes |
|---|---|---|
| DNS provider | **Cloudflare** | Zone ID `f58a6a11ae84fc01e87e5a5ef84bbe10`, Free plan |
| Nameservers | `julissa.ns.cloudflare.com`, `zahir.ns.cloudflare.com` | Set at registrar (registrar itself is "Third Party" per Vercel) |
| Vercel A records | michoelgoldschmidt.com → 76.76.21.21 | Plus `www` |
| Verification TXT records | `google-site-verification=...`, `facebook-domain-verification=...` | At root |
| Cloudflare DNS API | User API token, "Edit zone DNS" template, zone-scoped | Tokens are ephemeral per session — user creates, agent uses inline, user revokes. Never committed. Endpoint base: `https://api.cloudflare.com/client/v4` |

## 3. Meta (Facebook) — michoelgoldschmidt.com tracking + ad delivery

| Asset | ID / Value | Notes |
|---|---|---|
| Business Portfolio | `1699307627733065` | "Michoel Goldschmidt Coaching" |
| Facebook Page | "Michoel Goldschmidt" | Categories: Personal Coach + Author |
| Ad Account | `853799094426571` (one picker view) / `1668958277766361` (another picker view) | "Michoel Goldschmidt Coaching - Main"; America/New_York; USD; payment method NOT YET ATTACHED. Meta surfaces two IDs in different UI views — likely Business Asset ID vs Ad Account ID. Confirm via Meta Ads CLI when installed; try `act_` prefix on each in API calls. |
| Pixel / Dataset | `1468825835258884` | "Michoel Goldschmidt Pixel"; CAPI-enabled; domain `michoelgoldschmidt.com` verified |
| Pixel ID env var | `NEXT_PUBLIC_META_PIXEL_ID` | Browser-bundled and public-by-design (appears in every Pixel HTTP request) |
| CAPI access token env var | `META_CAPI_ACCESS_TOKEN` | **Server-only secret.** Lives in Vercel env (all 3 environments). Used by `pages/api/meta-capi.js` and `pages/api/stripe-session.js` |
| Graph API base | `https://graph.facebook.com/v21.0` | Per `pages/api/meta-capi.js` |
| Events Manager URL | `business.facebook.com/events_manager2/list/dataset?business_id=1699307627733065` | Direct link to this Portfolio's Datasets list |
| Account Quality | `business.facebook.com/accountquality` | Check here if ads are rejected or Portfolio is restricted |

### 3.1 Pixel + CAPI events wired (4 total)

| Event | Where it fires | Browser Pixel call | CAPI mirror |
|---|---|---|---|
| **Lead** | `src/components/Contact.jsx` after EmailJS submit success | `fbq('track', 'Lead', {}, {eventID})` | POST `/api/meta-capi` with email + first/last name hashed |
| **Purchase** | `pages/success.js` on mount, after `/api/stripe-session` returns paid | `fbq('track', 'Purchase', {value, currency}, {eventID})` | Server-fired from `/api/stripe-session` using Stripe `customer_details` |
| **ViewContent** | `pages/articles/[slug].js` mount `useEffect` | `fbq('track', 'ViewContent', {content_name: slug, content_category: 'article'})` | POST `/api/meta-capi` mirror |
| **InitiateCheckout** | `pages/pay.js` button click BEFORE Stripe redirect | `fbq('track', 'InitiateCheckout', {value, currency: 'USD'})` | POST `/api/meta-capi` with `keepalive:true` (survives navigation) |

Shared `event_id` between Pixel + CAPI = Meta dedups the pair. Implementation in `src/utils/metaTracking.js`.

## 4. Stripe

| Asset | Value | Notes |
|---|---|---|
| Secret key env var | `STRIPE_SECRET_KEY` | Server-only |
| API version | `2024-06-20` | Pinned in `pages/api/create-variable-checkout.js` |
| Product | "Coaching Session — Variable Investment Structure" | Created per-session via `price_data` (no Stripe Product object) |
| Min / Max amount | $25 / $2000 | Enforced in `create-variable-checkout.js` |
| Success URL | `${NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}` | Triggers Meta Purchase event |
| Cancel URL | `${NEXT_PUBLIC_SITE_URL}/cancel` | |

## 5. EmailJS

| Asset | env var | Notes |
|---|---|---|
| Service ID | `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | Browser-bundled |
| Template ID | `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Template must accept fields `user_name`, `user_email`, `subject`, `message` |
| Public key | `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS calls this "public" but rotate it via env for hygiene |
| Used by | `src/components/Contact.jsx` `emailjs.sendForm` | |

## 6. Google Analytics 4

| Asset | env var | Notes |
|---|---|---|
| Measurement ID | `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Browser-bundled |
| Library | `react-ga4` | `GoogleAnalytics.jsx` |
| Attribution events | AI-source + social-source detection in `src/utils/aiAttribution.js` | Custom GA4 dimensions/events |

## 7. How to access credentials

### As a developer / agent on this machine
```bash
cd "c:/Users/Owner/OneDrive/GitHub/coaching-website 2"
vercel env pull .env.local --environment=production
# .env.local now contains every env var with its real value.
# .env.local is gitignored — never committed.
```

### To verify Vercel auth is working
```bash
vercel whoami       # should show: darrengoldschmidt-7585
vercel env ls       # shows all env var names + their environments
```

### To add a new env var
```bash
# Use Bash, not PowerShell — PowerShell adds CRLF newlines which break the value
printf "the-value-here" | vercel env add VAR_NAME production
printf "the-value-here" | vercel env add VAR_NAME preview
printf "the-value-here" | vercel env add VAR_NAME development
```

### To rotate an env var
```bash
echo "y" | vercel env rm VAR_NAME production
printf "$NEW_VALUE" | vercel env add VAR_NAME production
# Repeat for preview + development.
# Trigger a redeploy: git commit --allow-empty -m "Rotate VAR_NAME" && git push
```

### To rotate the Meta CAPI access token specifically
1. Events Manager → "Michoel Goldschmidt Pixel" Dataset → Settings → Conversions API → Generate new access token
2. Run the rotate commands above for `META_CAPI_ACCESS_TOKEN`
3. (Optional) Revoke the old token via the same Events Manager screen

---

## 8. Security rules — read this before touching anything

1. **Never commit** `.env.local`, `.env`, or `vercel_env.txt`. All are gitignored.
2. **Never log** the CAPI access token, Stripe secret, or any `EAA*` / `sk_*` / `re_*` strings.
3. **Never expose** any non-`NEXT_PUBLIC_` env var to the browser. Browser-bundled = the variable name starts with `NEXT_PUBLIC_`. Server-only = no prefix.
4. **The Pixel ID is intentionally public.** It appears in every browser Pixel HTTP request. Don't worry about it leaking.
5. **The CAPI access token is sensitive.** It can submit conversion events on behalf of this Portfolio. Treat it like the Stripe secret key.

---

## 9. What's NOT here (yet)

These are planned but not provisioned as of 2026-05-13:

- **Meta payment method on ad account** — required before any campaign can run real ad spend
- **Replicate API** (image generation for ads pipeline) — `REPLICATE_API_TOKEN`
- **fal.ai API** (video generation) — `FAL_KEY`
- **ElevenLabs API** (voiceover) — `ELEVENLABS_API_KEY`
- **Resend API** (transactional email for approval workflow) — `RESEND_API_KEY`, plus DKIM/SPF DNS records at Cloudflare
- **Instagram business account** linked to the Page
- **Meta business verification** (LLC/EIN docs upload) — optional, would unlock higher trust + faster ad reviews
- **Anthropic API key for the agent pipeline** (separate Agents project, not this site). Will live in a different env scope.

Each of these will be added here when provisioned.

---

*Last updated: 2026-05-13 — Meta integration shipped (commit `fc4055e`); INVENTORY.md created.*
