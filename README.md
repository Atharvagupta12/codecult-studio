# CodeCult Studio

Agency website for CodeCult Studio: websites, reel editing, social media management and
WhatsApp & Google setup for local businesses, plus the live sample websites clients can buy.
Built with Next.js 16 (App Router), Tailwind CSS v4, Motion and Lenis.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project map

```
src/
  app/
    page.tsx                 CodeCult landing page
    services/                /services hub + /services/<slug> pages (one template)
    samples/<slug>/          one folder per sample website (routes)
  components/
    hero/, sections/, ui/    landing page building blocks
    nav/                     Services menu, links that work from any page
    service/                 service-page template (see src/components/service/README.md)
    video/                   reel player + raw-vs-edited slider
    samples/                 sample websites (see src/components/samples/README.md)
      shared/                demo bar, feature tour, open-now status, India clock, lightbox
      brew-lane/  kulhad-co/  ember/                       café samples
      pulse-fitness/  ironpeak/  forge-athletics/          gym samples
      riya-sharma/  kabir-rao/  aarav-mehta/               portfolio samples
      glow-studio/  kalaa-jewels/  mehr-bridal/            beauty & jewellery samples
  data/
    samples.ts               prices, tiers, the 12 sample cards
    services/                service pages' content + prices (prices.ts)
    hero-niches.ts           hero business picker
  lib/
    site.ts                  WhatsApp number, Instagram, location
    service-links.ts         service WhatsApp messages, Instagram DM link
    media.ts                 video URLs (Cloudinary)
    fonts.ts                 landing page + card preview fonts
public/images/
  covers/                    sample card cover photos
  landing/                   photos used on the landing page
  <slug>/                    photos for each sample website
```

## Where to change things

| What | Where |
| --- | --- |
| Website prices (tiers + add-ons) | `src/data/samples.ts` → `TIERS`, `SERVICES` |
| Reel Pack / Content Care prices | `src/data/services/prices.ts` |
| Service page text, FAQs, showcase reels | `src/data/services/<slug>.ts` |
| Sample cards on the landing page | `src/data/samples.ts` → `SAMPLES` (`ready: true` once the demo is live) |
| WhatsApp number, Instagram, location | `src/lib/site.ts` |
| Landing page sections | `src/components/sections/*` |

## Environment variables (Vercel → Settings → Environment Variables)

| Name | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional. Your domain, once you buy one. |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name. Turns on the reels (until then they show placeholders). |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Your Umami website ID. Turns on analytics (page views, UTM sources, every WhatsApp / Instagram / CTA click). |

## SEO & sharing

- `src/app/robots.ts`, `src/app/sitemap.ts`: crawl rules and sitemap (home + services are indexed; samples are `noindex`).
- `src/lib/seo.ts`: site URL, keywords, JSON-LD for the business and FAQ.
- `src/lib/service-seo.ts`: titles, descriptions and JSON-LD (Service, Offer, FAQ, breadcrumbs) for the service pages.
- Link-preview images: `src/app/opengraph-image.jpg` and one per sample in `src/app/samples/<slug>/`.
  These are screenshots of each site on a branded card (1200×630 JPG); re-take them if a design changes.
  Service pages use the same kind of designed card: `public/og/<slug>.jpg` (video editing, social media) and
  `src/app/services/opengraph-image.jpg` (the /services hub). Keep them around 100 KB so WhatsApp shows the preview;
  re-make them if a service's price or headline changes.
- Site URL: Vercel production URL by default. After buying a domain, add it in Vercel (it becomes the production URL automatically)
  or set `NEXT_PUBLIC_SITE_URL`.
