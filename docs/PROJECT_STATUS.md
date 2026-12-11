# Project status: Vision+ redesign

Branch `feat/website-redesign` · Updated 2026‑12‑11 · Phases 1–5 complete; ready for PM review. Nothing has been pushed or deployed.

## Delivered
| Route | Content |
|---|---|
| `/` | Cinematic hero (dimension lines draw, photo unveils, split headline) · intro + animated verified stats · **signature "Fra streg til bygning" blueprint** · service index with cursor image preview · asymmetric featured projects · client index · team/story · CTA |
| `/ydelser/` | 6 services + **interactive building section** (pick a service → its zone in the building is highlighted; click, hover or arrow keys) |
| `/projekter/` | Accessible sector filter (live region) over 7 verified cases |
| `/projekter/[slug]/` | 7 case pages (Q8/F24, McDonald's, AAB, Kalø, Lethal, Hasle, Jelling): facts, chapters, collaborators, next-project link, breadcrumb schema |
| `/om-os/` | Principles, founding story, figures, full team with direct contacts |
| `/kontakt/` | Form with validation + honest submission, direct contacts |
| `/jobs/`, `/privatlivspolitik/`, `/cookiepolitik/`, `/forretningsbetingelser/`, `/404` | Ported or verified content |

SEO: unique titles and descriptions, canonical URLs, Open Graph + Twitter tags, a 1200×630 OG image, sitemap, robots.txt, and JSON-LD (Organization/ProfessionalService, WebSite, Service list, Person, CreativeWork, BreadcrumbList, ContactPage). `public/_redirects` maps every old WordPress route, and `public/_headers` sets security and cache headers.

## Key decisions
- **Astro 7 static output, with no UI framework at runtime.** The site is content-heavy and SEO-critical, so pages ship as HTML/CSS. The only JavaScript is small scripts, plus GSAP (~45 KB gz), which is lazy-loaded on the homepage only.
- **One animation library.** CSS + IntersectionObserver handle reveals; GSAP ScrollTrigger handles only the scrubbed blueprint; CSS view timelines handle parallax.
- **Creative direction:** engineering drawing → real building. Ink/paper with the logo's sage, and Archivo condensed (which echoes the wordmark) + IBM Plex Mono annotations. No card grids, gradients or glass.
- **Verified content only.** The old site's lorem-ipsum testimonials were removed rather than replaced. Client logos (low-res, inconsistent) are shown as a typographic index.

## Verification (commands run, 2026‑12‑11)
| Command | Result |
|---|---|
| `npm run check` | 0 errors, 0 warnings |
| `npm run build` | 17 pages built, no warnings |
| `npm run test:visual` (9 pages × 390/768/1440/1920) | All checks passed: no console errors, failed requests, horizontal overflow, missing alt, heading jumps or duplicate ids |
| `test:visual --reduced` | Passed |
| `npm run test:interactions` | 6/6 passed (form validation + mailto fallback, mobile menu focus trap/Escape/inert, project filter, building section keyboard, reduced motion, redirects) |
| Lighthouse 13.8 on 8 pages, mobile + desktop | **100 / 100 / 100 / 100** (Perf / A11y / Best practices / SEO) on every run. Mobile LCP 0.8–1.6 s, CLS 0, TBT 0 ms |

Lighthouse ran against `astro preview` on localhost (simulated mobile throttling). Real CDN numbers will differ slightly. Screenshots are written to `qa/screenshots/` (gitignored); regenerate them with `npm run test:visual`.

## Known limitations / blockers
1. **Contact form backend.** The old site had no form, only mailto/phone. With no `PUBLIC_FORM_ENDPOINT` set, the form opens the visitor's email client with a prefilled message and says so. To enable direct submission, set the variable to a Formspree, Web3Forms or own-Worker URL. This needs a client account and decision.
2. **Logo.** Only a raster logo exists. The header and footer use a typeset vector stand-in (`src/components/Wordmark.astro`). Replace it with the official vector file.
3. **Cookie policy wording** (verbatim from the old site) describes analytics and ad cookies. The new site sets **no cookies** and has no analytics. The client should approve an updated text.
4. **No analytics.** No credentials or existing configuration were found. Add one only with client approval (and update the cookie policy).
5. **Hosting unknown.** The current site is WordPress. The build is plain static output (`dist/`); `_redirects` and `_headers` work as-is on Cloudflare Pages or Netlify and need translating for other hosts.
6. **To verify with the client:** the "Stella" logo had alt text "Viggo"; whether team phone numbers stay public; the testimonial section (removed, can be restored with real quotes); image rights for the project photos (taken from the current site); and whether case texts from 2016–2020 are still representative.
7. Some project photos are low resolution (940 px from the old site). Higher-resolution originals would improve the case pages.

## Next steps
- Client review of the copy and the open points above → choose hosting → set the form endpoint → deploy a preview → DNS cut-over, keeping `_redirects`.
- Optional: English version, more cases (Thisted Kommune, Kosangas, FoodFolk have no case material yet), and real testimonials.
