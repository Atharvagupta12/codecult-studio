import { SERVICES, TIERS } from "@/data/samples";
import { socialMediaManagement } from "./social-media-management";
import type { ServiceDef } from "./types";
import { videoEditing } from "./video-editing";

/** Every service with its own page at /services/<slug>. Add a new one here. */
export const SERVICE_PAGES: ServiceDef[] = [videoEditing, socialMediaManagement];

export function getService(slug: string) {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}

export const servicePath = (slug: string) => `/services/${slug}`;

/** A card on the /services hub, in the nav menu and in the footer */
export type HubCard = {
  key: string;
  name: string;
  short: string;
  line: string;
  priceLabel: { lead: string; price: string; suffix?: string };
  bullets: string[];
  href: string;
  visual: "browser" | "reel" | "calendar" | "chat";
  /** Button text on the hub card */
  cta: string;
};

/**
 * All services, in the order they're listed.
 * Websites and WhatsApp + Google still live on the home page; give them a ServiceDef
 * (and a page) later just by adding a data file.
 */
export const ALL_SERVICES: HubCard[] = [
  {
    key: "websites",
    name: "Websites",
    short: "Websites",
    line: "Stunning websites for local businesses, designed and built by one team.",
    priceLabel: { lead: "From", price: TIERS.Essential.price, suffix: " one-time" },
    bullets: ["12 ready designs to pick from", `Live in ${TIERS.Essential.days}–${TIERS.Premium.days} days`, "UI/UX design + hosting included"],
    href: "/#work",
    visual: "browser",
    cta: "See website designs",
  },
  ...SERVICE_PAGES.map<HubCard>((s) => ({
    key: s.slug,
    name: s.name,
    short: s.short,
    line: s.line,
    priceLabel: s.priceLabel,
    bullets: s.bullets,
    href: servicePath(s.slug),
    visual: s.hero.visual === "showreel" ? "reel" : "calendar",
    cta: `Explore ${s.short.toLowerCase()}`,
  })),
  {
    key: "whatsapp-google",
    name: "WhatsApp + Google setup",
    short: "WhatsApp + Google",
    line: "Get found on Google, get orders on WhatsApp.",
    priceLabel: { lead: "One-time", price: SERVICES.whatsappGoogle },
    bullets: ["WhatsApp Business profile & catalogue", "Google Business Profile on Search & Maps", "Review link + QR poster"],
    href: "/#services",
    visual: "chat",
    cta: "See the WhatsApp + Google setup",
  },
];
