# Matiq Labs V2 implementation handoff

Local feature branch: `feat/matiq-revamp-v2`. Nothing deployed.

## Inventory and implementation

Preserved Next.js 16 App Router, React 19, TypeScript, npm lockfile and existing deployment approach. No added dependencies, analytics, booking vendors or database. Existing blue raster company logos retained; no QuoteMatiq mark, screenshots, product application code or approved founder information was present. System sans/monospace avoids third-party font fetches. The homepage hero lazily loads the existing Three.js ColorBends animation; other marketing sections do not load scroll effects or animation libraries. Existing unused product components and assets remain on disk.

Rebuilt homepage, product, company, contact and demo pages; added privacy/terms review placeholders and 404; accessible responsive navigation, skip link, focus states, native FAQ disclosures and reduced-motion styles. Major approved copy and metadata live in `content/marketing.json`; shared identity and metadata helpers in `lib/marketing.ts`. The product workflow freight signal uses semantic HTML and synthetic data. Product screenshots and founder content are visibly placeholders as requested. Blue replaces the proposed teal to preserve established branding.

The old lead handler logged personal data and returned fake success. It now validates origin, JSON, size, field lengths and select values, checks a honeypot, limits attempts per email hash in memory and forwards only to a configured HTTPS endpoint. No form data is logged. Success requires the delivery receiver to return 2xx. Client prevents duplicate submissions, retains fields after errors and reuses an idempotency key on retries. The receiver must also enforce durable idempotency; process-local limits are not a substitute for deployment edge rate limits.

## Feature evidence matrix

| Claim | Evidence | Implementation |
| --- | --- | --- |
| Company positioning, founding month, location | Approved specification | Published in preview copy |
| QuoteMatiq product category and SaaS direction | Approved specification | Direction/descriptor copy |
| Email ingestion, OCR, supported files | No application/screens supplied | No shipped-feature assertion |
| Historical rates, pricing recommendations | No application/screens supplied | Omitted |
| Quote generation/autonomous sending | No application/screens supplied | Workflow ends at pricing review |
| Security credentials/customer traction | No verifiable evidence | No badges, metrics or claims |
| Founder identities/product imagery | Missing | Explicit preview placeholders |

## Route mapping

- `/`: new company homepage; legacy `#services`, `#about`, `#contact` anchors retained at relevant sections.
- `/quotematiq`, `/about`, `/demo`, `/contact`: active marketing routes.
- `/services`, `/products`: permanent Next.js 308 redirects to `/quotematiq`.
- `/cargomatiq`: neutral archived page, noindex, removed from navigation/sitemap. Source and assets retained.
- `/blog`, `/blog/[slug]`: existing articles preserved as noindex archive; excluded from active navigation and sitemap.
- `/privacy`, `/terms`: noindex placeholders pending owner review.
- Unknown paths: actual 404 with recovery links.

## Required owner inputs / release gates

1. Approved QuoteMatiq screenshots (redacted or sample data), optional captioned demo, confirmed supported features and freight modes.
2. Founder names, roles, edited biographies, optional portraits and verified profile links.
3. Reviewed website legal notices: operator identity, hosting/form processors, retention and rights/contact details. Current pages are placeholders, not legal policies.
4. Approved form receiver delivering to `info@matiqlabs.com`; document persistence, retention and deletion. Confirm delivery with a staging test mailbox before production.
5. Review the founding story and commercial copy. Remove all placeholders before launch.

## Configuration and delivery contract

Copy `.env.example` to `.env.local` (never commit secrets). If the example is excluded by existing ignore rules, its settings are:

```dotenv
MARKETING_LAUNCH_READY=false
DEMO_FORM_ENABLED=false
MARKETING_PRIVACY_APPROVED=false
MARKETING_ORIGIN=http://localhost:3000
LEAD_WEBHOOK_URL=
LEAD_WEBHOOK_TOKEN=
```

All flags default false. Preview is noindex; robots disallows crawling. After content/legal review set launch-ready true, update origin to the exact HTTPS production origin, and enable the form only after configuring an approved receiver. `MARKETING_PRIVACY_APPROVED` must also be true. The receiver receives JSON (name, email, company, optional role/mode/volume/details, intent, destination), an `Idempotency-Key`, and optional bearer token. Return 2xx **only** after durable persistence/delivery, deduplicate that key, and escape text when composing email. No vendor has been chosen. Configure trusted edge request limits for distributed production; current local limiter lasts 10 minutes with five attempts per email hash and does not persist across restarts.

## Deployment / rollback

Run `npm ci`, `npm run build`; preview using `npm run start`. Run `node scripts/marketing-smoke.mjs` against an unconfigured local preview. Do not deploy until owner gates above and browser/form-delivery QA pass. Deploy through the existing hosting process only after owner approval; no hosting provider migration is required. Keep the previous known-good deployment available. Roll back by restoring that deployment and its environment configuration; disable `DEMO_FORM_ENABLED` immediately if intake fails. This work introduces no database migrations.

## Verification

Results are recorded below. Screen-reader testing and measured Lighthouse scores are not claimed. Actual webhook delivery/failure/duplicate behavior across replicas remains a release gate until an approved receiver is available.

### Actual results (27 November 2026)

- `npm ci`: completed using existing lockfile; no dependency changes. Audit reported 18 vulnerabilities (1 low, 8 moderate, 8 high, 1 critical). Dependency remediation is a separate release review item; no automatic major-version upgrades applied.
- `npx tsc --noEmit`: passed.
- `npm run build`: passed; all 22 static pages generated, dynamic demo/API routes compiled. Initial sandbox run failed on Turbopack internal port binding; rerun with local process permission passed.
- `node scripts/marketing-smoke.mjs`: passed against a production preview with `MARKETING_ORIGIN` matching `TEST_BASE_URL`. Covers 9 routes, canonicals, one H1/main landmark, legacy redirects, 404, origin/field/spam/payload validation, honest disabled-delivery response and sitemap.
- Chrome headless responsive QA: all five main pages passed horizontal overflow checks at 1440, 1280, 1024, 768, 390, 375 and 320px. Mobile menu opening and Escape dismissal, plus native FAQ disclosure, passed.
- Full-page screenshots: `docs/screenshots/{home,quotematiq,demo}-{desktop,mobile}.png` at 1440/390px. Homepage mobile/desktop and demo desktop visually reviewed.
- `git diff --check`: passed.
- No measured Lighthouse scores, automated accessibility scan, screen-reader session or actual external delivery test. Those remain release checks. Browser QA used isolated local Chrome because the in-app browser runtime was unavailable.
- Existing user deletions of `AGENTS.md` and `CLAUDE.md` were preserved.

### Hero styling follow-up

At the owner’s request, restored the original animated ColorBends background, dark hero, serif/mint headline treatment and centred pill navigation. New logistics copy, product/demo links and remaining V2 pages are retained. The homepage hero uses a centred editorial layout; the illustrative freight signal remains on the product workflow page. Navigation changes to its light treatment after scrolling beyond the hero. Existing animation is dynamically loaded and falls back to a static background if WebGL fails; reduced motion renders a still frame.

Production build and TypeScript passed. Homepage and product navigation passed 320–1440px overflow checks and mobile menu/Escape behavior. Updated hero captures: `screenshots/home-hero-desktop.png` and `screenshots/home-hero-mobile.png`. These supersede the earlier homepage screenshot treatment.
