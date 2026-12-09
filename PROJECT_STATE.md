# SKYMIG Corporate Website: Project State

## Current phase
**All 14 phases are built.** The site is feature-complete with placeholder business data. Before launch, the owner must replace the placeholder facts and get legal sign-off (see "Facts to replace" and "Before launch").

| Phase | Status |
|---|---|
| 1 Understanding | Done |
| 2 Foundation | Done |
| 3 Design system | Done |
| 4 Global layout | Done (header, mega-menu, mobile menu, footer, breadcrumbs, CTA band, skip link, 404, floating WhatsApp) |
| 5 Core sections | Done |
| 6 Home | Done |
| 7 Services | Done: `/services`, 4 category pages, 14 country pages |
| 8 Offices | Done: `/offices` (country filter and card/list view kept in the URL), 6 office pages |
| 9 About | Done: sticky in-page nav, story, mission and vision, values, what we do, timeline, figures, leadership, FAQ. Partners render only when real data exists. |
| 10 Contact | Done: form, `/api/inquiry`, Resend or SMTP delivery, spam checks, prefill from `?category=&country=` and on office pages |
| 11 Legal and imagery | Done: `/privacy` and `/terms` with placeholder text marked "requires legal review". All 21 image slots filled. |
| 12 Responsive | Done: checked at 360, 390, 1280 and 1440. No horizontal overflow at 360 on any template. |
| 13 SEO and accessibility | Done: sitemap, robots, generated Open Graph image, per-page metadata and canonicals, keyboard audit, Lighthouse |
| 14 QA and handover | Done: placeholder report, figure and copy scans, link crawl, build, lint, typecheck, format |

## How to run
```
npm install
cp .env.example .env.local
npm run dev                      # http://localhost:3000
npm run build                    # validates content and reports placeholders first
npm run check:placeholders       # full placeholder report grouped by page
npm run validate:content         # schema and cross-reference checks
npm run images:process           # regenerate image sizes and blur data
npm run flags:generate           # regenerate the flag subset after adding a country
npm run typecheck && npm run lint && npm run format:check
```

## Routes (46 prerendered)
- `/`, `/services`, `/services/[category]` (4), `/services/[category]/[country]` (14)
- `/about`, `/contact`, `/offices`, `/offices/[slug]` (6), `/privacy`, `/terms`, 404
- `/sitemap.xml`, `/robots.txt` (disallows `/api/`), `/opengraph-image`, icons
- `POST /api/inquiry` (dynamic)

## Environment facts
- Next.js 16.5.1 (App Router, Turbopack), React 19.3, Tailwind CSS 4.3 (tokens in `src/app/globals.css` via `@theme`), TypeScript strict with `noUncheckedIndexedAccess`, zod 4.
- `cacheComponents` is on. `dynamicParams` is not available, so unknown slugs call `notFound()` in the page. Anything reading `searchParams` (offices filter, contact prefill) is a client component behind `<Suspense>`, and its fallback renders the full static version.
- Route types (`PageProps<"/route">`) are generated. After adding a route, run `npx next typegen` (or `next build`) before `tsc`.
- `next/image` `priority` is deprecated in Next 16. `Photo` uses `preload` with `fetchPriority="high"` for hero images.
- The app lives in `src/app`, and the `@/*` alias maps to `src/*`.
- Dependencies: `zod`, `lucide-react` (icons), `nodemailer` (SMTP, loaded only when used). Dev tools: `tsx`, `sharp`, `prettier` with the Tailwind plugin, and `country-flag-icons` (used only by the flag generator).

## Decisions
| Decision | Reason |
|---|---|
| Logo redrawn as vectors: a triskele mark calculated from centre lines, and a Cinzel wordmark (SIL OFL) converted to outlines | Owner asked for higher quality. Crisp at every size. No font dependency. Files: `public/brand/*.svg`, `src/components/brand/`. |
| Headline emphasis is grey by default, blue only as the section's single accent | Keeps the accent rare. |
| Hero CTA uses the accent button and the hero headline is not blue | Brief: one accent moment per section. |
| Destinations defined once and referenced by offerings | USA, UK and Canada appear under several categories. |
| All counts derived (`src/lib/stats.ts`) | Avoids contradictory figures. Copy uses `{offices}` style tokens, never typed numbers. A Phase 14 scan removed the last hard-coded counts. |
| Years in operation = build year minus `site.foundedYear`. The first timeline year must equal `foundedYear` (validated). | The timeline and the stats can never disagree. |
| Each office has unique phone numbers (validated) and exactly one head office (validated) | Prevents contradictory contact data. |
| Approximate city `marker` per office, used only by the stylised world visual. Real `geo`/`mapUrl` stay empty until confirmed. | Office maps (OpenStreetMap embed) and map links render only for offices with real data and `geo`. |
| Flags come from a generated subset. Schengen uses a neutral "S" mark, not the EU flag. | Small bundle. Schengen is not the EU. |
| Dot-matrix world map from Natural Earth 1:110m land (public domain), server-rendered | No map library, no client JavaScript. |
| Scroll reveal is CSS-only (`animation-timeline: view()`), with `prefers-reduced-motion` respected | No JavaScript. |
| Mobile menu uses the native modal `<dialog>` | Built-in focus trap, Escape to close and an inert background. |
| Mega-menu panels switch `visibility` instantly on open and fade it only on close | A panel still transitioning from hidden cannot take focus, so ArrowDown could not move into it. |
| Keep conflicting display classes (`hidden` vs `inline-flex`) off the same element | There is no tailwind-merge. Use a wrapper element. |
| JSON-LD: Organization emits only name, URL and logo while site data is placeholder. FAQPage, LocalBusiness and Service descriptions are emitted only for non-placeholder records. | Brief section 3. |
| Contact form: one zod schema on client and server. Honeypot plus a 3 s to 24 h timing check. The handler re-checks that the category, offering and office exist. | Same rules everywhere. Basic spam control without third-party scripts. |
| Email delivery returns `not-configured` (HTTP 503) when no provider is set, and the form shows an honest "could not send, please call or WhatsApp" message | The site never claims a message was sent when it was not. |
| Offices filter and view live in the URL (`?country=ae&view=list`) | Shareable, and works with the back button. |
| Default social image generated from the logo vectors (`src/app/opengraph-image.tsx`) and referenced explicitly by `pageMetadata()` | A page-level `openGraph` object replaces the inherited file-based image, so it must be set explicitly. |

## Measured contrast (WCAG 2.1)
- **Accent and text on light:**
  - Sky on White 5.13
  - Sky on Paper 4.74
  - Sky Hover on White 7.60
  - Grey600 on White 6.33
  - Grey600 on Paper 5.85
- **On dark backgrounds:**
  - Sky Light on Black 6.19
  - Sky Light on Charcoal 5.56
  - Grey400 on Charcoal 7.44
  - Grey400 on Black 8.29
- **Buttons, borders and errors:**
  - White on Sky (accent button) 5.13
  - Field border `#7D838C` on White 3.82
  - Danger `#D92D20` on White 4.83
  - Sky on Black 3.86 (fails for normal text, so never used)

## Facts to replace
The live list is `npm run check:placeholders`, currently **133 records across 33 pages**. With `STRICT_PLACEHOLDERS=true` the build fails until this list is empty. Main groups:
- **`src/config/site.ts`:**
  - legal name, tagline, founding year (currently 2015), phone, WhatsApp, email and hours
  - social URLs
  - regulatory registrations (hidden until real)
  - disclaimer, which **requires legal review**
- **`src/content/offices.ts`:** all 6 offices (Dubai head office, Abu Dhabi, Lahore, Karachi, London, Manchester). Cities and roles are guesses for the owner to confirm. Addresses, phones, emails, hours and team contacts are placeholders. Add `geo` and `mapUrl` to show maps.
- **`src/content/categories.ts`:** category copy, process, audience and expectations. Names, slugs and order are real.
- **`src/content/offerings.ts`:** all route details, documents, stages, itineraries, inclusions and group sizes. These need adviser review against current official guidance.
- **`src/content/destinations.ts`:** summaries and facts. The Schengen note needs legal review.
- **`src/content/leadership.ts`:** 5 people as "Name Surname".
- **`src/content/timeline.ts`:** 6 milestones.
- **`src/content/values.ts`:** 4 values.
- **`src/content/stats.ts`:** "Clients advised" (9,000+).
- **`src/content/faqs.ts`:** all 66 questions.
- **Page copy:**
  - `src/content/copy/home.ts`: hero, intro, process and "why".
  - `src/content/copy/services.ts`: Services index.
  - `src/content/copy/contact.ts`: contact copy and the reply-time statement.
  - `src/content/copy/about.ts`: story, mission and vision.
- **`src/content/legal.ts`:** Privacy notice and Terms of use. **Placeholder text that requires legal review**, including the last-updated dates, retention periods, governing law and liability wording.

## Before launch
1. Replace the placeholder facts above, then set `STRICT_PLACEHOLDERS=true` in Vercel production so a deploy with placeholders left fails.
2. Get legal review of Privacy, Terms, the site disclaimer and the Schengen note.
3. Have advisers review every country page against current official guidance.
4. Set `NEXT_PUBLIC_SITE_URL` to the production domain (canonicals, sitemap, Open Graph and JSON-LD use it).
5. Configure email (see "Deployment") and send a real test enquiry.
6. Confirm the rights to the logo design (see Known issues).

## Deployment (Vercel)
- Import the repo. The framework preset is Next.js, the build command is `npm run build` and no output settings are needed.
- **Production environment variables:**
  - `NEXT_PUBLIC_SITE_URL=https://<domain>`
  - `STRICT_PLACEHOLDERS=true` once the content is real
  - Email:
    - **Resend:** `EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` (on a domain verified in Resend).
    - **SMTP:** `EMAIL_PROVIDER=smtp` and `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, plus the two inquiry addresses.
  - Optional analytics: `NEXT_PUBLIC_ANALYTICS_PROVIDER`, `NEXT_PUBLIC_ANALYTICS_ID`. The `Analytics` component is a stub; wire the chosen provider there.
- `src/lib/env.ts` validates the variables at startup, so a missing email setting shows up as `not-configured` (503) rather than a silent failure.
- **Recommended:** add rate limiting to `/api/inquiry`, for example Vercel Firewall rate-limit rules or a KV-backed limiter. The honeypot and timing check stop simple bots only.

## Image manifest status
21 of 21 slots sourced: Unsplash License, downloaded through Unsplash's download link, at most 2400px wide, recorded in `public/images/IMAGE_MANIFEST.md`. No stock photos depict staff, offices or clients. Photos with government crests were rejected. The owner may replace any slot with their own photography using `npm run images:process -- --from <dir>`.

## Env vars
See `.env.example`:
- **Site and placeholders:**
  - `NEXT_PUBLIC_SITE_URL`
  - `NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS`
  - `STRICT_PLACEHOLDERS`
- **Email delivery:**
  - `EMAIL_PROVIDER`
  - `INQUIRY_TO_EMAIL`
  - `INQUIRY_FROM_EMAIL`
  - `RESEND_API_KEY`
  - `SMTP_*`
- **Analytics:**
  - `NEXT_PUBLIC_ANALYTICS_PROVIDER`
  - `NEXT_PUBLIC_ANALYTICS_ID`

`src/lib/env.ts` validates them.

## Known issues
- **Unknown slugs return HTTP 200.** On `/offices/x` and `/services/x` the 404 page renders with `noindex`, but the status code is 200. With Cache Components the prerendered shell is streamed before `notFound()` runs. Search engines treat it as a soft 404 because of the `noindex`. Unknown top-level paths return a real 404.
- **No rate limiting** on `/api/inquiry` (see Deployment).
- **The logo source may not be cleared for use.** The owner's original logo file shows a faint watermark under the mark, which suggests it came from a logo-template service. The owner should confirm they hold the rights to the design.
- **Lighthouse performance varies between runs.** Local runs vary by about 10 points because of machine load (Total Blocking Time). Measure again on the deployed site.

## QA status (Phase 14)
- **Static checks:** content validation, TypeScript, ESLint and Prettier pass. Production build passes, with 46 routes prerendered.
- **Placeholders:** the report lists 133 records. Strict mode exits 1 as designed.
- **Copy scans:**
  - No em or en dashes and no emoji in the source.
  - No superlatives about SKYMIG ("Best for" is used only in tour facts).
  - "Guarantee" appears only in statements that say we cannot guarantee outcomes.
  - No hard-coded counts.
- **Links:** a crawl of all 31 sitemap pages found 35 unique internal links, all returning 200.
- **Inquiry API:**
  - valid payload with no provider: 503 `not-configured`
  - missing fields: 422 with a readable message for each field
  - honeypot or timing failure: 400 `spam`
- **Keyboard and interaction (headless Chrome):**
  - The tab order starts with the skip link, then the utility strip, logo and navigation. The skip link moves focus to `main`.
  - Mega-menu: ArrowDown opens the panel and focuses its first link. Escape closes it and returns focus to the trigger. Enter toggles. Closed panels are `inert`.
  - Mobile dialog opens with focus on Close. Escape closes it and returns focus to the menu button.
  - About scroll-spy sets `aria-current="location"` correctly.
  - The offices filter updates `?country=` with arrow keys, and the view toggle updates `?view=list`.
  - Contact prefill from the query works. An empty submit focuses the error summary and marks 7 fields invalid.
  - No console errors.
- **Responsive:** no horizontal overflow at 360px on About, Offices, an office page, Contact, a tour page and Privacy. Screenshots reviewed at 360 and 1440.
- **Lighthouse (mobile, local `next start`):** Accessibility, Best Practices and SEO score 100 on Home, a visa page, About, Contact and Offices. Performance ranges from 76 to 93, with LCP 3.1 to 3.9 s under simulated throttling and CLS 0.

## Future-backend migration notes
1. **Contact submissions** (first). `sendInquiry()` in `src/lib/inquiry/index.ts` is the only module that changes, from email to a CRM, GoHighLevel webhook or API. Add a provider in `src/lib/inquiry/providers/`. The route handler and form stay the same.
2. **Offices.** `getOffices*` in `src/lib/data.ts` read from the database and parse with `officeSchema`. Components are unchanged.
3. **Insights or CMS.** Add a `getInsights` function, a schema and a route. Nothing existing changes.

## How to add things
- **Destination:** add an entry to `src/content/destinations.ts`, add an image slot in `src/content/images.ts`, then run `npm run images:process -- --from <dir>` and `npm run flags:generate`.
- **Country offering:** add an entry to `src/content/offerings.ts` (`kind: "visa"` or `"tour"`). The page, menus, footer, chips, sitemap, contact form options and counts update automatically.
- **Category:** add an entry to `src/content/categories.ts` with at least one offering. Validation fails if a category has none.
- **Office:** add an entry to `src/content/offices.ts`. Phone numbers must be unique. Counts, menus, footer, filters, sitemap, form options and the map update automatically. Run `npm run flags:generate` if the country is new.
- **Nav item:** primary navigation is fixed at five tabs in `src/config/navigation.ts`. Footer quick links and legal links live in the same file.
- **New page:** create `src/app/<route>/page.tsx`, put its copy in `src/content/copy/<page>.ts`, export `metadata` with `pageMetadata()`, and add it to `src/app/sitemap.ts`.
