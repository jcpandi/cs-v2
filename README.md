# CS Septic & Services — Homepage

One-page homepage built with **Next.js 16 (App Router) + Tailwind CSS 4 + GSAP 3**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Swap in real details before launch

All placeholders live in `src/lib/site.ts`:

- `PHONE_DISPLAY` / `PHONE_HREF` — currently the fake **(555) 010-0123**
- `REVIEW_RATING` / `REVIEW_COUNT` — currently **5.0 · 120+** (placeholder)

The Google badge in the hero links to `#`; point it at the real Google Business profile.

Logo: `public/logo-cs-white.png` is the supplied white logo with the phone-number strip
cropped off (the original file contains the company's real number).

## Non-indexable

Three layers, so nothing gets indexed while this is a preview:

1. `<meta name="robots" content="noindex, nofollow, nocache">` + `googlebot` noindex (in `src/app/layout.tsx`)
2. `X-Robots-Tag: noindex, nofollow, noarchive` header on every response (in `next.config.ts`)
3. `robots.txt` → `User-agent: * / Disallow: /` (in `src/app/robots.txt`)

**Remove all three when the site goes live.**

## Sections

Header (sticky, phone + Call Now) → Hero (full-bleed truck photo, Google rating, Call Now +
Request an Estimate) → Trust strip → Services (6 photo cards; clicking one preselects it in the
estimate form) → Why Us (photo split) → How it works (pinned, scroll-driven walkthrough of a
septic system on a dark forest panel) → "Something not working right?" symptom picker
(guidance only, not a diagnosis) → Estimate form (demo, not wired up) → Final CTA → Footer.
Phones also get a sticky call bar.

## Photos

`public/photos/` holds web-optimised WebP files.

- `hero-truck*.webp`, `risers-lids.webp`: the client-supplied truck photo. Another company's
  name and logo on the tank were edited out, and the CS logo plus "Septic service for South
  Carolina homes" were painted onto the tank digitally (`hero-truck*.webp`). Get a real photo
  of CS's own truck before launch.
- `cta-truck*.webp` (behind "Need septic service? Let's talk."): client-supplied photo. The other
  company's logo on the tank, door and shirt was removed and replaced with CS branding digitally.
- `why-install.webp`, `why-lid.webp` (Why Us section): client-supplied photos.
- Everything else: stock photos from Pexels (free to use under the Pexels license). Shirt
  logos on `repair.webp` and `new-systems.webp` were blurred. Replace with the client's own
  job photos when available.
