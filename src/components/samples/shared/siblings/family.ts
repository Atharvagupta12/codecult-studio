import { NICHES, SAMPLES, TIERS, type SampleSite, type Tier } from "@/data/samples";

/**
 * A sample's "family" = every live sample in the same niche, cheapest first.
 * Brew Lane → [Brew Lane, Kulhad Co., Ember]. New samples join automatically.
 */

const ORDER: Tier[] = ["Essential", "Signature", "Premium"];

export function getFamily(s: SampleSite): SampleSite[] {
  return SAMPLES.filter((x) => x.niche === s.niche && (x.ready || x.slug === s.slug)).sort((a, b) => ORDER.indexOf(a.tier) - ORDER.indexOf(b.tier));
}

/** "café", "gym", "portfolio", "beauty & jewellery" */
export function nicheWord(s: SampleSite) {
  return (NICHES.find((n) => n.id === s.niche)?.short ?? "").toLowerCase();
}

export const sampleHref = (s: SampleSite) => `/samples/${s.slug}`;

/** Price difference in rupees (positive = `to` costs more) */
export function priceDelta(from: SampleSite, to: SampleSite) {
  return TIERS[to.tier].amount - TIERS[from.tier].amount;
}

export const rupees = (n: number) => `₹${Math.abs(n).toLocaleString("en-IN")}`;

/** Highlights minus the "Up to 4 pages" line (pages are shown separately). */
export function gains(s: SampleSite) {
  return s.highlights.filter((h) => !/page/i.test(h));
}

/**
 * What to recommend after this sample: the next tier up first,
 * then back down. Unseen designs win over ones already visited.
 */
export function nextUp(current: SampleSite, family: SampleSite[], seen: string[]) {
  const i = family.findIndex((f) => f.slug === current.slug);
  const order = [...family.slice(i + 1), ...family.slice(0, i).reverse()];
  return order.find((f) => !seen.includes(f.slug)) ?? order[0];
}

export const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five"];

/** Ctrl/Cmd/Shift/middle click: let the browser open a new tab as usual */
export function newTabClick(e: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number }) {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}
