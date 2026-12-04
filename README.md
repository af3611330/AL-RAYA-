# AL RAYA | الراية: bilingual corporate website

Astro 5 (static) · GSAP · Sanity CMS · Cloudflare Pages + Pages Functions. Arabic (RTL, `/ar`) and English (LTR, `/`).

## Run locally
```bash
npm install
cp .env.example .env      # fill in values (all optional for a first run)
npm run dev               # http://localhost:4321
npm run build             # type check + static build into dist/
```
Without `SANITY_PROJECT_ID` the site builds from the local content in `src/lib/content.ts`.

## What is wired to the CMS today
| Content | Source |
|---|---|
| Phones, WhatsApp, email, address, hours, social links, logo | `siteSettings` |
| Homepage section show/hide | `homePage.hiddenSections` |
| Service name, short text, hero image, publish/unpublish | `service` (matched by slug) |
| Blog (EN/AR), categories, search, SEO fields, related services | `post` |
| Testimonials (shown only if `permission` and `display` are both ticked) | `testimonial` |
| FAQ (global, or per service) | `faq` |

**Not wired yet (schemas exist, front-end still reads code):** `navigation` menus, the generic `page` type, per-page SEO overrides for non-blog pages, localized slugs. Service problem/solution/scope copy lives in `src/lib/content.ts`.

## Sanity setup
1. Create a project at sanity.io, note the **project ID**, dataset `production`.
2. Put `SANITY_PROJECT_ID` / `SANITY_DATASET` in `.env` and in the Cloudflare Pages variables; put `SANITY_STUDIO_PROJECT_ID` / `SANITY_STUDIO_DATASET` for the studio build.
3. Add your site URL to the project's **CORS origins** (API → CORS) with credentials.
4. `npm run studio` for local editing; `npm run build:studio` builds the Studio into `dist/studio` (served at `/studio`). Editors sign in with Sanity auth: invite them in the Sanity dashboard.
5. **Auto-rebuild:** in Cloudflare Pages → Settings → Builds → *Deploy hooks* create a hook, then in Sanity → API → Webhooks add it (trigger on create/update/delete, dataset production).
> The Studio code was written but not run in this environment (no Sanity project available). Expect to fix small issues on first `npm run studio`.

## Deploy to Cloudflare Pages
- Build command: `npm run build` (add `&& npm run build:studio` to ship `/studio`). Output directory: `dist`. Node 20+.
- Variables: everything in `.env.example`. **`PUBLIC_SITE_URL` must be your real domain** (drives canonicals, hreflang, sitemap, robots).
- Custom domain: Pages → Custom domains. If bought at Hostinger, either move the nameservers to Cloudflare or add the CNAME Cloudflare gives you. HTTPS is automatic.
- Contact form (`functions/api/contact.ts`): set `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM`, `EMAIL_TO` (Resend-compatible API; change `EMAIL_API_URL` for another provider). Add `TURNSTILE_SECRET_KEY` + `PUBLIC_TURNSTILE_SITE_KEY` for spam protection. Until email is configured the form shows an error (never a fake success) and points visitors to WhatsApp.

## Before launch: information and assets needed
- **Photography.** Image slots currently show a brand pattern. Upload real photos in Sanity (`service.heroImage`) or replace the `Slot` usages.
- **Verify the four trust items**, especially "Licensed services" (`brand.trust` in `content.ts`).
- Working hours, verified testimonials, service scope for: water tank, residential, commercial, deep and each steam-cleaning page (hidden in production until supplied).
- Optional: SVG/vector logo (the current PNG is cut from a 1024px image), vertical logo lockup, Google Business Profile link.
- No pricing, guarantees, certifications, statistics or ratings are published; no review/rating structured data is generated.

## Structure
`src/lib/content.ts` all bilingual copy and the service list · `src/lib/sanity.ts` CMS fetchers with local fallback · `src/components/pages/*` page templates · `src/pages/[...slug].astro` (+ `ar/`) generate every route · `src/scripts/motion.ts` GSAP · `src/scripts/ui.ts` menus/forms · `sanity/` studio · `functions/` Cloudflare Functions · `tests/e2e.py` Playwright suite.

## Tests
`npm run build && npx astro preview` then `python3 tests/e2e.py` (needs `pip install playwright` + Chromium). Covers all pages in both languages at 390 and 1440 px (status, `dir`, single H1, overflow, console errors), extra widths, fonts, language switcher, WhatsApp numbers, mega menu, mobile menu, form validation/failure, GSAP, reduced motion.
