/**
 * Prices for the service pages. The ONE place to change them:
 * service pages, menus, hub cards, the mobile bar, WhatsApp messages,
 * link previews and Google structured data all read from here.
 * (Website tiers and add-ons stay in src/data/samples.ts.)
 */

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Video editing: Reel Pack (editing only, we don't shoot) */
export const REEL_PACKS = [
  { id: "reel-1", reels: 1, amount: 699 },
  { id: "reel-4", reels: 4, amount: 2199 },
  { id: "reel-8", reels: 8, amount: 4499 },
].map((p) => ({ ...p, price: inr(p.amount) }));

export const REEL_FROM = REEL_PACKS[0].price;

/** Revision rounds included on every reel and every Content Care month */
export const REVISION_ROUNDS = 2;

/** Social media management: Content Care */
export const CONTENT_CARE = {
  name: "Content Care",
  amount: 8999,
  price: inr(8999),
  unit: "/month",
  reels: 8,
  posts: 8,
  advance: "50%",
} as const;
