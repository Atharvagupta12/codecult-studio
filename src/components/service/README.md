# Service pages

`/services` lists every service. `/services/<slug>` is one page per service, all drawn by the same template
from a data file. A new service needs a new data file and no new page design.

| What | Where |
| --- | --- |
| Prices (Reel Pack, Content Care) | `src/data/services/prices.ts`: the only place to change them |
| A service's text, steps, packages, FAQs, showcase reels | `src/data/services/<slug>.ts` |
| Which services exist (+ hub / menu / footer cards) | `src/data/services/index.ts` → `SERVICE_PAGES`, `ALL_SERVICES` |
| Data shapes | `src/data/services/types.ts` |
| Page template (section order, numbering, JSON-LD) | `src/components/service/ServicePage.tsx` |
| Sections | `ServiceHero`, `sections.tsx` (Problem, Tiles, Compare), `Steps`, `Showcase`, `Packages`, `ServiceFaq`, `ServiceCta` |
| Reel player, raw-vs-edited slider, "one reel at a time" | `src/components/video/` |
| WhatsApp messages (say which page they came from), Instagram DM | `src/lib/service-links.ts` |
| Titles, descriptions, structured data | `src/lib/service-seo.ts` |
| Link-preview image (WhatsApp / Instagram card) | `public/og/<slug>.jpg`, hub: `src/app/services/opengraph-image.jpg`. 1200×630 JPG, ~100 KB; wired in `serviceMetadata()` |
| Services menu (desktop dropdown, mobile list) | `src/components/nav/ServicesMenu.tsx` |

## Add a new showcase video

1. Upload the reel to Cloudinary (vertical 9:16 MP4, keep the original quality, Cloudinary makes the small versions).
2. Copy its URL and take the **public ID**: the part after `/upload/v123…/`, without `.mp4`
   (e.g. `COdecult.studio/brew-lane-reel_1_uxinzw`). Upload the MP4 file itself, not an Instagram link.
3. Add it to `src/data/services/reels.ts` (title, type, one line, `video`, `badge`, `tint`), then list it in
   `showcase.items` of the page(s) it belongs on: `{ id: "brew-lane", ...REELS.brewLane }`.
   Set `badge` honestly: `"Client work"`, `"CodeCult work"` or `"CodeCult concept"`.
   A 16:9 video gets `landscape: true`; if the 1-second frame is a poor poster, set `posterAt` (seconds).
4. The poster and phone-sized versions come from Cloudinary automatically.
   Items without a `video` are hidden on the live site and show as "To fill" in `npm run dev`.

The Cloudinary cloud name is set once with `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` (Vercel env var). Until then,
and for any item without a `video`, a designed placeholder in the same 9:16 size is shown, so nothing moves
when the video arrives. A full `https://…mp4` URL also works instead of an ID.

The raw-vs-edited slider on the video page uses `compare.raw` and `compare.edited` (the same clip, ideally
under 10 seconds each).

## Add a new service

1. Copy `src/data/services/video-editing.ts` to `src/data/services/<new-slug>.ts` and rewrite it.
   - `order` picks the sections and their order: `problem`, `compare`, `tiles`, `steps`, `showcase`, `pricing`, `audience`, `faq`.
   - `pricing.layout`: `"cards"` for packs, `"plan"` for one monthly plan.
   - Put its prices in `prices.ts` and import them, so they're never typed twice.
2. Add it to `SERVICE_PAGES` in `src/data/services/index.ts`.

3. Add its link-preview card as `public/og/<new-slug>.jpg` (1200×630 JPG, about 100 KB, same style as the others).

The page, the hub card, the nav menu, the footer, the sitemap and structured data all pick it up automatically.

## Things only the owner can fill in

Text that needs the owner's input is an `OwnerText` (`{ value, fallback, todo }`). Until `value` is set,
visitors and Google see the safe `fallback`. Development builds (`npm run dev`) also show a dashed
**"To fill"** badge on the page. Search the code for `TODO(owner)` to find all of them.
