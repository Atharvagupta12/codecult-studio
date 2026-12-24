import type { Package, ServiceDef } from "@/data/services/types";
import { SITE, waLink } from "./site";

/**
 * WhatsApp messages for the service pages, in the same format as src/lib/site.ts
 * (greeting → what they want → a checklist to fill in → polite close),
 * plus a last line saying which page the message came from.
 * (Kept in its own file so a running `next dev` doesn't need a restart.)
 */

function compose(interest: string, details: string[], page: string) {
  return [
    "Hello CodeCult Studio 👋",
    "",
    interest,
    ...(details.length ? ["", ...details.map((d) => `• ${d}`)] : []),
    "",
    "Could you please share the next steps? Thank you.",
    "",
    `_Sent from the ${page} page_`,
  ].join("\n");
}

/** Message for a service page, optionally for one package */
export function serviceMessage(s: ServiceDef, pkg?: Package) {
  if (!pkg || s.pricing.packages.length === 1) return compose(s.wa.interest, s.wa.details, s.name);
  const family = s.pricing.title.replace(/\.$/, "");
  return compose(`I'm interested in *${s.name}*: ${family} · *${pkg.name}* (${pkg.price}${pkg.unit ?? ""}).`, s.wa.details, s.name);
}

export const serviceWaLink = (s: ServiceDef, pkg?: Package) => waLink(serviceMessage(s, pkg));

/** Message from the /services hub */
export const hubWaLink = () =>
  waLink(compose("I visited your website and I'd like to know more about your *services* for my business.", ["Business name: ", "City: ", "What I need help with: "], "Services"));

/** Opens a direct Instagram DM with CodeCult */
export const INSTAGRAM_DM = `https://ig.me/m/${SITE.instagramHandle.replace(/^@/, "")}`;
