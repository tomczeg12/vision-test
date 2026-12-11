# Vision+ website — engineering conventions

Static Astro site (no client framework) for Vision+ Rådgivende ingeniører. Danish only (`lang="da"`).

## Commands
- `npm run dev` / `npm run build` / `npm run preview` (port 4321)
- `npm run check`: astro check (types + templates). Must report 0 errors.
- With preview running: `npm run test:visual` (screenshots at 390/768/1440/1920, console errors, overflow, headings, alt, ids) and `npm run test:interactions` (form, menu, filters, building section, reduced motion, redirects).
- `npm run assets` regenerates `public/og/default.png` and the PNG favicons.

## Content rules
- All business facts live in `src/data/*.ts` and must be traceable to visionplus.dk (see `docs/PROJECT_BRIEF.md`). Never invent clients, figures, testimonials or certifications.
- Legal texts in `src/content/legal/*.md` are verbatim from the old site. Don't edit their wording without client approval.

## Styling
- Tokens only: `src/styles/tokens.css` (colour, type, space, motion). Global utilities are in `global.css` (`.wrap`, `.grid`, `.h1–.h4`, `.eyebrow`, `.btn`, `.link`, `.theme-ink|paper|white`).
- Component styles are scoped. `scopedStyleStrategy: 'class'` means a parent's scoped class reaches the `class` prop it passes to a child component. Reference html-level classes (`.motion`) with `:global()`.
- Sections pick a theme class. Components read `--fg/--muted/--line/--accent`, never raw colours.
- Text must meet WCAG AA in every state, including inactive and animated states.

## Motion
- Reveals: add `data-reveal="fade|clip|wipe|draw|split|rule"` (+ `style="--d:ms"`). `src/scripts/reveal.ts` toggles `.is-in`. Content is only pre-hidden under `html.motion`, which is set inline only when reduced motion is off, with a failsafe.
- Headlines: `<SplitText>` splits words at build time.
- GSAP is only for scrubbed timelines (`src/scripts/blueprint.ts`). It is lazy-loaded near the viewport, scoped with `gsap.context`, and reverted on teardown. Use native scroll + CSS `position: sticky`; never pin or hijack scroll.
- Parallax uses CSS `animation-timeline: view()` inside `@supports` and a no-preference media query.

## Images
- Source images go in `src/assets/**`. Always render through `<Picture>` from `astro:assets` with `widths`, `sizes`, `formats={['avif','webp']}` and real Danish `alt` text (`alt=""` only when decorative).

## Routing & SEO
- `trailingSlash: 'always'`. Every page passes a unique `title` + `description` to `BaseLayout`, and optional JSON-LD nodes via `schema`.
- Legacy WordPress URLs → `public/_redirects` (Cloudflare Pages/Netlify syntax). Add a line when renaming any route.

## Contact form
- `PUBLIC_FORM_ENDPOINT` (JSON POST, 2xx = success). Without it, the form opens a prefilled `mailto:`. Never show a success state that wasn't confirmed by a server.
