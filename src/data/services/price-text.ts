import type { HubCard } from "./index";

/** "Reels from ₹699", "Content Care ₹8,999/month", "₹2,999 one-time" */
export const priceText = ({ priceLabel: p }: HubCard) => (p.lead === "One-time" ? `${p.price} one-time` : `${p.lead} ${p.price}${p.suffix ?? ""}`);

/** Compact, for lists: "from ₹699", "₹8,999/month", "₹2,999" */
export const shortPrice = ({ priceLabel: p }: HubCard) =>
  /from/i.test(p.lead) ? `from ${p.price}` : p.suffix?.startsWith("/") ? `${p.price}${p.suffix}` : p.price;
