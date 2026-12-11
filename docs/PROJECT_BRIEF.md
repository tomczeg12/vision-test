# Project brief — Vision+ website redesign

Source of truth: the live site https://visionplus.dk (WordPress 7.1, Gutenverse theme), crawled 2026‑12‑11 via the public pages and `wp-json` API. Nothing below is invented. Items marked **(verify)** need client confirmation.

## Company

| | |
|---|---|
| Legal name | Vision+ ApS (trading as "Vision+ Rådgivende ingeniører") |
| CVR | 33 14 63 61 |
| Address | Trigevej 20, 8382 Hinnerup, Danmark |
| Phone | +45 2088 6654 |
| Email | info@visionplus.dk |
| Opening hours | 08:00–16:00 |
| Social | linkedin.com/company/visionplus-byggeraadgivning · Facebook "Vision+ Rådgivende Ingeniører ApS" |
| Language | Danish (`da-DK`) only |
| Founders | Thor Kappel and Rolf Dixen, founded "15 years ago" at Thor's kitchen table |

**Published figures (homepage counters):** 15+ years' experience · 160+ clients · 2100+ completed projects · 8 employees. On the F24 page: "more than 40 conversion cases" (Q8 → F24 unmanned stations).

**Positioning (their words):** "Fra vision til virkelighed". A small, personal engineering consultancy: "Folk før tal" (people before numbers). They pick up the phone, start right away and follow a project "from the first line on the drawing board to the last hedge trim". Specialism: energy renovation and new thinking. Values: transparency, efficiency, dialogue.

## Services (from /services-ny/)
1. **Byggerådgivning**: needs analysis, finance/legislation/schedule advice, handling all parties.
2. **Energioptimering**: energy analysis, works with certified specialists, savings and sustainability.
3. **Projektledelse**: planning and risk, coordination of client and suppliers, schedule and budget control, reporting.
4. **Indeklima**: air quality, temperature and ventilation analysis and optimisation.
5. **Renovering**: condition analysis, aesthetic and functional improvements, budget, coordination of trades and authorities.
6. **LCA**: life-cycle/CO₂ calculations and documentation for the building regulations' climate requirements.

The team texts also show strong **myndighedsbehandling** (permits for building, wastewater, signage, road building lines, EV chargers, gas), plus tendering, contractor negotiation, structural calculations, 2D/3D drawing and legal work (contracts, easements).

## Clients shown on the site
McDonald's, Q8, F24, AAB, Kosangas, FoodFolk, Stella (logo alt text says "Viggo" **(verify)**), IDS, Thisted Kommune.

## Verified case material (legacy pages /projekter, /mcdonalds, /f24, /aab)
- **McDonald's Danmark** (since 2015): a building concept for future restaurants; 3 new restaurants (Brande, Ikast, Vordingborg); a 78 m² extension in Sønderborg (2018); Frederiksværk rebuild, opened on time on 22 Dec 2016; Fredericia permit project with a 30 m motorway pylon.
- **Q8 / F24**: new wash halls (Hillerød, Karlslunde, Silkeborg, Egå, Horsens, F24 Ikast); the LNG plant at IDS Padborg; the F24 light concept (Kerteminde); 40+ Q8 → F24 conversions; new motorway stations.
- **AAB Aarhus**: underground waste system at Trillegården (handed over summer 2020); balcony renovation at Viborggården (fibre concrete); stack renovation at Trøjborg (2016); installations; roof condition survey; Sandkåsparken renovation.
- **Lethal, Harboøre**, with JaJa architects for the LOA foundation: received an Olympic bronze medal from the IOC; budget capped at DKK 5m.
- **Kalø Slotsruin** (Realdania "Stedet Tæller"), with MAP Architects, MAST‑Studio and Marco Mercuri: the staircase was 3D-scanned and redrawn 72 times, is fixed at only 4 points and is removable; opened 13 Jan 2016.
- **Hasle Sognegård**: the engineering project (installations, structures, fire), with OOJA and Kimthorsell Architects.
- **Jelling Sognehus** (competition): praised by the jury for its technical, sustainability and energy description.

## Team (from /om-vision/)
Thor Kappel (partner, CEO, project manager) · Rolf Dixen (partner, CEO, project manager) · Claus Mols Jensen (client advisor) · Patrick Thielemann (project manager, BEng) · Jesper Clausen (project manager, building technician) · Janni Kielsgaard Kappel (lawyer) · Anja Kiilsgaard (project manager) · Lumina Koch (technical draughtsperson). Direct emails and phones are published.

## Weaknesses of the current site
- Testimonials are **lorem ipsum** with stock photos and fake names. They will be removed entirely.
- Case studies ("Learn More") link to `#`, and the rich legacy case pages are orphaned from the navigation.
- URLs carry draft suffixes (`/services-ny/`, `/kontakt-os-ny/`), and "test" pages are public.
- The footer "Referencer" link is empty, and the Lumina email on the contact page links to `jc@`.
- There is no contact form, only mailto and phone links. A generic hero and template look, mixed English/Danish UI ("Learn More").
- Duplicated team markup (desktop and mobile), a 450 KB homepage HTML file, and no structured data.

## Customer journey
Facility and property owners, chains (fuel and restaurants), housing associations and municipalities need **one accountable adviser** who takes a building project from idea, through permits and tender, to handover. Questions to answer quickly: what they do, for whom, proof (named clients and cases), who I will talk to, and how to start (phone, email or a free project assessment: "gratis projektvurdering").

## Creative direction: "Fra streg til bygning" (from line to building)
- **Concept:** the engineer's drawing becoming a real building. Thin precise linework, measurement annotations and section cuts transition into full-bleed photography of finished projects.
- **Palette:** ink `#0D1417`, paper `#F2F0EA`, and the brand sage `#9BB99C` (sampled from the logo) as the accent, with a deeper sage for text contrast on paper. Mixed theme: dark cinematic hero and signature section, light editorial body.
- **Type:** Archivo Variable (its condensed width axis echoes the bold condensed "Vision+" wordmark) for display and body; IBM Plex Mono for technical labels and annotations. Self-hosted.
- **Motion:** line-drawing (SVG stroke) as the signature verb; masked typographic reveals; image "unveil" clips; native scroll only (no hijacking), using CSS sticky with a scrubbed GSAP timeline.
- **Signature experience:** "Fra idé til aflevering", a sticky blueprint that builds a building phase by phase (behovsanalyse → myndighed → projektering → udbud → byggeledelse → aflevering) as you scroll. Each phase names what Vision+ actually does in it. Also an interactive section cut on the services page mapping each service to part of a building.
