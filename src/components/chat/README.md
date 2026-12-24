# Chat guide

A button-led chat on the **main page only** (not on the sample sites). No AI, no API, no cost.
Visitors tap options to find a design, see prices and services, or fill a short brief. Every
"I want this" ends in a ready-made WhatsApp message they send with one tap. Typed questions
are answered when they clearly match a topic; anything else becomes a WhatsApp message to the team.

| What | Where |
| --- | --- |
| Conversation logic: menus, answers, flows, keyword matching | `src/lib/chat/bot.ts` |
| Chat state, sessionStorage, typing delay | `src/lib/chat/store.ts` |
| Data shapes | `src/lib/chat/types.ts` |
| WhatsApp message format | `src/lib/chat/whatsapp.ts` |
| Panel, option buttons, typing box | `src/components/chat/ChatPanel.tsx` |
| Sample cards, WhatsApp card, text rendering | `src/components/chat/parts.tsx` |
| Hero "Don't want to scroll? Ask" bar | `src/components/chat/AskBar.tsx` |
| Floating entry points (phone bar ✦, desktop "Ask CodeCult") | `src/components/FloatingWhatsApp.tsx` |

## Where the answers come from

The guide reads the same data the site shows, so prices never drift:
`src/data/samples.ts` (tiers, services, samples), `src/data/site-content.ts` (pricing table, process,
add-ons, about…), `src/data/faq.ts`, and `src/data/sample-guide.ts` (one-line pitch per sample, who it
suits, and its features, mirrored from each sample's "What's included" tour).

## Flows

- **Suggest a design**: business type → how much the site should do (Essential / Signature / Premium / all 3)
  → sample cards → "Order X" (business name, city) → WhatsApp.
- **Custom website**: 7 short steps (business, city, needs, pages, timeline, budget, name) → WhatsApp brief.
- **Services**: WhatsApp + Google setup and add-ons → business name, city → WhatsApp.
- **Reel & video editing / Social media management**: summary from `src/data/services/` (prices from `prices.ts`),
  a link to the service page, or business name, city → WhatsApp.
- **Talk to the team / unknown typed question** → the question, pre-typed for WhatsApp.

## Changing things

- New FAQ: add it to `src/data/faq.ts`; it appears under "Common questions" automatically. To make typed
  questions find it, add keywords to `TOPICS` in `bot.ts` (value = words from the FAQ question).
- New sample: add it to `samples.ts` + a `sample-guide.ts` entry, and to a business in `BUSINESSES` in `bot.ts`.
- Open the chat straight from a link with `#ask`, e.g. `https://yoursite/#ask`.
