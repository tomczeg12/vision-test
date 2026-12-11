# Vision+ Rådgivende ingeniører: website

A redesign of visionplus.dk as a static Astro site.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview
```

**Deploy:** serve `dist/` from any static host. `dist/_redirects` (legacy WordPress URLs) and `dist/_headers` work as-is on Cloudflare Pages and Netlify (build command `npm run build`, output `dist`, Node 22).

**Optional environment variable:** `PUBLIC_FORM_ENDPOINT`. See `.env.example`.

**More:** `docs/PROJECT_BRIEF.md` (business facts, creative direction) · `docs/PROJECT_STATUS.md` (status, verification, limitations) · `CLAUDE.md` (engineering conventions).
