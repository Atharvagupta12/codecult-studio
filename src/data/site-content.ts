import { SERVICES, TIERS } from "./samples";

/**
 * Landing-page copy that is also the chat assistant's knowledge.
 * Change it here and both the website and the assistant update together.
 */

/* ── Why CodeCult (WhyUs) ── */
export const WHY_COMPARE: [string, string, string][] = [
  ["UI/UX design", "Paid separately", "₹0 extra"],
  ["Development", "Another freelancer", "Same team"],
  ["Who you talk to", "2–3 people", "One WhatsApp chat"],
  ["Your design", "A template", "Made for your brand"],
];

/* ── Pricing table (Pricing) ── */
export type PricingCell = boolean | string;
export const PRICING_ROWS: [string, PricingCell, PricingCell, PricingCell][] = [
  ["Custom UI/UX design", true, true, true],
  ["Mobile-first & lightning fast", true, true, true],
  ["WhatsApp button + Google Maps", true, true, true],
  ["Pages", "1 long page", "Up to 4", "Up to 6"],
  ["Gallery & customer reviews", false, true, true],
  ["Scroll animations", false, true, true],
  ["Smart features (filters, booking, cart…)", false, "1 feature", "Up to 3"],
  ["Premium motion & page transitions", false, false, true],
  ["Basic SEO setup", false, false, true],
  ["Rounds of changes", "2", "2", "2"],
];

export const ALWAYS_INCLUDED = ["Custom UI/UX design", "Free hosting, forever", "SSL security (https)", "Works on every phone", "WhatsApp enquiry button", "You own your website"];

/* ── WhatsApp Business + Google profile setup (WhatsAppSetup) ── */
export const WA_SETUP_GROUPS = [
  {
    title: "WhatsApp Business",
    items: ["Business profile with logo, hours & address", "Product or menu catalogue", "Automatic greeting & away messages", "Quick replies for common questions"],
  },
  {
    title: "Google Business Profile",
    items: ["Listing on Google Search & Maps", "Photos, timings & services added", "Review link + QR poster for your counter", "Map pin so customers find you"],
  },
];

/* ── Add-ons (AddOns) ── */
export const ADDONS = [
  { key: "seo", price: SERVICES.seo, title: "SEO setup", msg: "SEO setup", text: "Titles, descriptions, Google Search Console and a sitemap, so Google understands your business and shows it properly." },
  { key: "logo", price: SERVICES.logo, title: "Logo design", msg: "Logo design", text: "A logo that looks great on your signboard, Instagram and menu." },
  { key: "poster", price: SERVICES.poster, title: "Posters & thumbnails", msg: "Poster / thumbnail design", text: "Offer posts, festival creatives, menus and YouTube thumbnails." },
  {
    key: "domain",
    price: SERVICES.domain,
    title: "Domain setup",
    msg: "Domain setup",
    text: "Want us to handle the domain? We'll buy it in your name and connect it to your website. Domain price depends on the name.",
  },
] as const;

/* ── Custom websites (CustomBand) ── */
export const CUSTOM_IDEAS = ["Online store", "Booking system", "Restaurant ordering", "Landing page", "Multi-branch business", "Real-estate listings", "Event website", "School / coaching portal"];

/* ── How it works (Process) ── */
export const PROCESS_STEPS = [
  { n: "01", when: "Day 0", title: "Pick a design", text: "Choose a sample you love from the showcase. Not sure which one fits? Tell us about your business and we'll suggest one." },
  { n: "02", when: "Day 1", title: "Send your details", text: "Share your logo, photos, menu or services, timings and address on WhatsApp. No forms, no tech talk." },
  { n: "03", when: "Day 2–4", title: "We make it yours", text: "Your name, colours, photos and content go in. You review a live preview and ask for changes. Two rounds are included." },
  { n: "04", when: `Day ${TIERS.Essential.days}–${TIERS.Premium.days}`, title: "You go live", text: "We connect your domain, launch on free hosting and walk you through everything. The website is yours." },
];

export const INCLUDED = ["Your name, logo & brand colours", "Your photos, text, menu & prices", "Small layout tweaks within the design", "2 rounds of changes before launch", "Free hosting + SSL security", "WhatsApp button & Google Maps"];

export const EXTRA = [
  "Pages beyond your tier",
  "Features not in the sample (payments, logins…)",
  "Writing your content or professional photoshoots",
  "Bigger changes after launch",
  `Domain name (from ${SERVICES.domain})`,
];

/* ── About (About) — the CodeCult story, approved by the founder (Nov 2026) ── */
export const ABOUT_MANIFESTO =
  "CodeCult started as a community of people who love building for the web. We learned together, shipped projects together and pushed each other to get better. Now we're turning that energy into a studio, so local businesses get the same craft and care that big brands do.";

export const ABOUT_CHAPTERS = [
  {
    n: "01",
    title: "The community",
    text: "CodeCult began as a community of developers and designers who met to learn, share and build things for the web together.",
  },
  {
    n: "02",
    title: "Building together",
    text: "Members teamed up on real projects, events and experiments, and learned what separates a good website from a great one.",
  },
  {
    n: "03",
    title: "The studio",
    text: "Today we're turning that experience into CodeCult Studio: a focused team designing and building websites for businesses across India.",
  },
];
