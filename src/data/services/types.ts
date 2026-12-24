/**
 * Shapes for the service pages (/services/<slug>).
 * A new service = a new data file + one line in ./index.ts. No new page design.
 */

/** Where a video lives: a Cloudinary public ID ("codecult/chai-luxury") or a full https URL to an MP4. */
export type VideoSrc = string;

/**
 * Text that still needs the owner's input.
 * `value` is shown when filled in. Until then the live site shows `fallback`,
 * and development builds also show a dashed "to fill" badge with `todo`.
 */
export type OwnerText = { value: string | null; fallback: string; todo: string };

export type IconKey =
  | "film"
  | "cup"
  | "dumbbell"
  | "spark"
  | "type"
  | "wave"
  | "scissors"
  | "store"
  | "user"
  | "palette"
  | "calendar"
  | "camera"
  | "send";

export type Heading = {
  /** Small mono label after the section number, e.g. "How it works" */
  label: string;
  title: string;
  /** Second line, set in serif italic */
  italic?: string;
  intro?: string;
};

export type Tile = { icon: IconKey; title: string; text: string };

export type Step = {
  title: string;
  text: string;
  /** Short mono tag above the title, e.g. "Day 1" or "Every month" */
  when?: string;
  /** Optional chips under the text */
  points?: string[];
};

export type ShowcaseItem = {
  id: string;
  title: string;
  /** e.g. "Luxury ad" */
  type: string;
  line: string;
  /** Cloudinary public ID or MP4 URL. Items without one are hidden on the live site. */
  video?: VideoSrc;
  /** Optional poster override (otherwise the video's first frame) */
  poster?: string;
  /** Second of the video used as its poster (default 1) */
  posterAt?: number;
  /** A 16:9 video: shown whole inside the 9:16 card, on a blurred backdrop */
  landscape?: boolean;
  /** Honest labelling, shown as a badge */
  badge?: "CodeCult concept" | "CodeCult work" | "Client work";
  /** Colour of the placeholder poster while there's no video yet */
  tint: string;
};

export type Package = {
  id: string;
  name: string;
  /** Short line under the name */
  detail: string;
  price: string;
  amount: number;
  /** e.g. "/month" */
  unit?: string;
  featured?: boolean;
  items: string[];
  /** Button text, e.g. "Get 4 reels" */
  cta: string;
};

export type SectionKey = "problem" | "compare" | "tiles" | "steps" | "showcase" | "pricing" | "audience" | "faq";

export type Faq = { q: string; a: string | OwnerText };

export type ServiceDef = {
  slug: string;
  /** Full name, e.g. "Social Media Management" */
  name: string;
  /** Short name for menus, e.g. "Social media" */
  short: string;
  /** One line for menus and cards */
  line: string;
  /** "Reels from ₹699" style price for menus, cards and the mobile bar */
  priceLabel: { lead: string; price: string; suffix?: string };
  /** Hub card bullets */
  bullets: string[];

  seo: { title: string; description: string; keywords: string[]; ogTitle: string; ogLine: string; serviceType: string };

  /** WhatsApp message */
  wa: { interest: string; details: string[] };

  hero: {
    eyebrow: string;
    title: string;
    italic: string;
    sub: string;
    primary: string;
    secondary: { label: string; href: string };
    proof: [string, string][];
    visual: "showreel" | "calendar";
    /** Showcase item shown in the hero phone (showreel visual) */
    reel?: string;
  };

  /** Which sections appear, in order */
  order: SectionKey[];

  problem?: Heading & { points: { title: string; text: string }[]; close: string };
  compare?: Heading & { raw?: VideoSrc; edited?: VideoSrc; rawPoster?: string; editedPoster?: string; caption: string };
  tiles?: Heading & { items: Tile[] };
  audience?: Heading & { items: Tile[] };
  steps: Heading & { items: Step[] };
  showcase: Heading & { items: ShowcaseItem[]; note?: string };
  pricing: Heading & { packages: Package[]; notes: string[]; layout: "cards" | "plan"; included?: string[] };
  faq: Heading & { items: Faq[] };
  final: { title: string; italic: string; text: string; cta: string };
};
