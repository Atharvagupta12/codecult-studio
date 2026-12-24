import { FAQS } from "@/data/faq";
import { SAMPLE_GUIDE } from "@/data/sample-guide";
import { SAMPLES, SERVICES, TIERS, type Tier } from "@/data/samples";
import { ABOUT_MANIFESTO, ADDONS, ALWAYS_INCLUDED, EXTRA, INCLUDED, PRICING_ROWS, PROCESS_STEPS, WA_SETUP_GROUPS } from "@/data/site-content";
import { servicePath } from "@/data/services";
import { CONTENT_CARE, REEL_FROM, REEL_PACKS, REVISION_ROUNDS } from "@/data/services/prices";
import { socialMediaManagement } from "@/data/services/social-media-management";
import { videoEditing } from "@/data/services/video-editing";
import { SITE } from "@/lib/site";
import type { Block, Flow, HandoffInput, Option, Reply } from "./types";

/**
 * The chat guide: a button-led conversation, no AI.
 * Every answer comes from the site's own data files, so it can never get a price wrong.
 * Typed questions are matched to a topic when the match is clear; anything else
 * becomes a ready-to-send WhatsApp message to the team.
 */

const ORDER: Tier[] = ["Essential", "Signature", "Premium"];
const bySlug = (slug: string) => SAMPLES.find((s) => s.slug === slug);
const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");

/* ───────────────────────── Shared buttons ───────────────────────── */

const MENU: Option = { label: "↩ Main menu", action: "home", kind: "ghost" };

export const HOME_OPTIONS: Option[] = [
  { label: "✦ Suggest a design for my business", action: "find", kind: "primary" },
  { label: "Prices & plans", action: "pricing" },
  { label: "I want a custom website", action: "custom" },
  { label: "Reel & video editing", action: "video" },
  { label: "Social media management", action: "social" },
  { label: `WhatsApp + Google setup`, action: "setup" },
  { label: "Logo, posters, SEO & domain", action: "addons" },
  { label: "How it works", action: "process" },
  { label: "Common questions", action: "faqs" },
  { label: "About CodeCult", action: "about" },
  { label: "Talk to the team", action: "team" },
];

const reply = (blocks: Block[], options: Option[], extra: Partial<Reply> = {}): Reply => ({ blocks, options, ask: null, flow: null, ...extra });
const text = (t: string): Block => ({ kind: "text", text: t });

/* ───────────────────────── Design finder ───────────────────────── */

type Business = { id: string; label: string; word: string; fits: string[]; reasons?: Record<string, string> };

const BUSINESSES: Business[] = [
  { id: "cafe", label: "Café, restaurant or food", word: "café", fits: ["brew-lane", "kulhad-co", "ember-bistro"] },
  { id: "gym", label: "Gym, fitness or yoga", word: "gym", fits: ["pulse-fitness", "ironpeak", "forge-athletics"] },
  {
    id: "salon",
    label: "Salon, makeup or beauty",
    word: "salon",
    fits: ["glow-studio", "kalaa-jewels", "mehr-bridal"],
    reasons: { "kalaa-jewels": "4 elegant pages with a service catalogue and appointment booking, restyled for your salon" },
  },
  {
    id: "store",
    label: "Jewellery, boutique or shop",
    word: "store",
    fits: ["glow-studio", "kalaa-jewels", "mehr-bridal"],
    reasons: {
      "glow-studio": "One elegant page with your products, prices, offers and WhatsApp enquiries",
      "mehr-bridal": "6 premium pages with collections, a style quiz and appointment booking",
    },
  },
  {
    id: "photo",
    label: "Photographer or videographer",
    word: "work",
    fits: ["riya-sharma", "kabir-rao", "aarav-mehta"],
    reasons: {
      "riya-sharma": "One-page portfolio with a filterable gallery and a WhatsApp enquiry form",
      "kabir-rao": "4 pages with a full page for every shoot and call booking, restyled for photography",
    },
  },
  { id: "creator", label: "Designer, developer or freelancer", word: "portfolio", fits: ["riya-sharma", "kabir-rao", "aarav-mehta"] },
];

const LEVELS = ["Simple & affordable", "More pages & features", "Premium, all the extras"];

function reasonFor(b: Business, slug: string) {
  return b.reasons?.[slug] ?? SAMPLE_GUIDE[slug]?.pitch ?? "";
}

function finder(): Reply {
  return reply(
    [text("Happy to help you choose! What kind of business is it?")],
    [...BUSINESSES.map((b) => ({ label: b.label, action: "biz", value: b.id })), { label: "Something else", action: "other" }, MENU],
  );
}

function levels(b: Business): Reply {
  return reply(
    [text(`Nice! How much do you want your ${b.word === "work" ? "website" : b.word + " website"} to do?`)],
    [
      ...b.fits.map((slug, i) => {
        const s = bySlug(slug)!;
        return { label: `${LEVELS[i]} · ${TIERS[s.tier].price}`, action: "level", value: `${b.id}:${i}` };
      }),
      { label: "Show me all 3", action: "level", value: `${b.id}:all` },
      { label: "← Change business", action: "find", kind: "ghost" },
    ],
  );
}

function results(b: Business, pick: number | "all"): Reply {
  const slugs = pick === "all" ? b.fits : [b.fits[pick]];
  const items = slugs.map((slug) => ({ slug, reason: reasonFor(b, slug) }));
  const lead =
    pick === "all"
      ? `Here are all 3, from simple to premium. Open any live demo to try it like a real visitor.`
      : `Here's my pick for your ${b.word}. Tap the photo to try the live demo.`;
  const options: Option[] =
    pick === "all"
      ? slugs.map((slug) => ({ label: `Order ${bySlug(slug)!.name}`, action: "order", value: slug }))
      : [
          { label: `Order ${bySlug(slugs[0])!.name}`, action: "order", value: slugs[0], kind: "primary" },
          { label: "See the other 2 designs", action: "level", value: `${b.id}:all` },
          { label: `What's in ${bySlug(slugs[0])!.tier}?`, action: "plan", value: bySlug(slugs[0])!.tier },
        ];
  return reply(
    [text(lead), { kind: "samples", items }, text("Every design is made yours: your name, logo, photos, colours and content.")],
    [...options, { label: "I need something custom", action: "custom" }, MENU],
  );
}

function otherBusiness(): Reply {
  return reply(
    [
      text(
        "No problem! Any of our 12 designs can be redesigned for your business. Price depends on the plan, not the business.\n\nYou can browse them all and pick a style you like, or tell the team about your business and they'll suggest one.",
      ),
    ],
    [
      { label: "Browse all 12 designs", action: "link", href: "#work", kind: "primary" },
      { label: "Ask the team to suggest one", action: "suggest" },
      { label: "I need something custom", action: "custom" },
      MENU,
    ],
  );
}

/* ───────────────────────── Information answers ───────────────────────── */

function pricing(): Reply {
  const tiers = ORDER.map((t) => `- **${t} · ${TIERS[t].price}**: ${TIERS[t].pages.toLowerCase()}, live in ${TIERS[t].days} days`).join("\n");
  return reply(
    [
      text(
        `Every design comes in one of 3 plans. You pay once, no monthly fees:\n${tiers}\n\nAll plans include ${ALWAYS_INCLUDED.slice(0, 4).join(", ").toLowerCase()} and 2 rounds of changes. UI/UX design costs ₹0 extra.`,
      ),
    ],
    [
      { label: "✦ Suggest a design for me", action: "find", kind: "primary" },
      ...ORDER.map((t) => ({ label: `What's in ${t}?`, action: "plan", value: t })),
      { label: "What costs extra?", action: "extras" },
      MENU,
    ],
  );
}

function plan(tier: Tier): Reply {
  const i = ORDER.indexOf(tier);
  const lines = PRICING_ROWS.filter(([, ...v]) => v[i] !== false).map(([label, ...v]) => (typeof v[i] === "string" ? `${label}: **${v[i]}**` : label));
  const t = TIERS[tier];
  return reply(
    [text(`**${tier} · ${t.price}** one-time, live in ${t.days} days.\n${t.tagline}\n\n${list(lines)}\n- Free hosting forever + SSL`)],
    [
      { label: `See ${tier} designs`, action: "tierdesigns", value: tier, kind: "primary" },
      ...ORDER.filter((x) => x !== tier).map((x) => ({ label: `What's in ${x}?`, action: "plan", value: x })),
      { label: "What costs extra?", action: "extras" },
      MENU,
    ],
  );
}

function tierDesigns(tier: Tier): Reply {
  const items = SAMPLES.filter((s) => s.tier === tier && s.ready).map((s) => ({ slug: s.slug, reason: SAMPLE_GUIDE[s.slug]?.pitch ?? "" }));
  return reply(
    [text(`Here are the ${tier} designs (${TIERS[tier].price}). Any of them can be made for any business.`), { kind: "samples", items }],
    [...items.map((s) => ({ label: `Order ${bySlug(s.slug)!.name}`, action: "order", value: s.slug })), { label: "✦ Help me choose", action: "find" }, MENU],
  );
}

function extras(): Reply {
  return reply(
    [text(`**Included in your price**\n${list(INCLUDED)}\n\n**Quoted separately**\n${list(EXTRA)}\n\nWe always tell you the price before doing anything extra.`)],
    [{ label: "Prices & plans", action: "pricing" }, { label: "Domain, payments & hosting", action: "faqs" }, MENU],
  );
}

function setup(): Reply {
  const groups = WA_SETUP_GROUPS.map((g) => `**${g.title}**\n${list(g.items)}`).join("\n\n");
  return reply(
    [
      text(
        `**WhatsApp Business + Google profile setup · ${SERVICES.whatsappGoogle}** one-time\nMost customers search Google, then message on WhatsApp. We set up both properly so they find you and reach you in one tap.\n\n${groups}\n\nWorks on its own or with any website.`,
      ),
    ],
    [{ label: "Set this up for me", action: "service", value: "setup", kind: "primary" }, { label: "✦ Also see website designs", action: "find" }, MENU],
  );
}

function video(): Reply {
  const packs = REEL_PACKS.map((p) => `- **${p.reels === 1 ? "1 reel" : `${p.reels} reels`} · ${p.price}**`).join("\n");
  return reply(
    [
      text(
        `**Video editing · Reels from ${REEL_FROM}**\nPremium reel edits for businesses and creators: cinematic ads, café and gym promos, creator reels and motion graphics.\n\n**Reel Pack**\n${packs}\n\nEditing only: you shoot, we edit. ${REVISION_ROUNDS} revision rounds, delivered in 4K or 1080p, ready for Instagram.`,
      ),
    ],
    [
      { label: "See our reels & details", action: "link", href: servicePath(videoEditing.slug), kind: "primary" },
      { label: "Get my reel edited", action: "service", value: "video" },
      MENU,
    ],
  );
}

function social(): Reply {
  return reply(
    [
      text(
        `**Social media management · ${CONTENT_CARE.name} ${CONTENT_CARE.price}${CONTENT_CARE.unit}**\nYou run your business, we run your brand online.\n\n${list(socialMediaManagement.pricing.included ?? [])}\n\nYou film about 10 minutes a week from our shot list; we create and post the rest. Billed monthly, ${CONTENT_CARE.advance} in advance, no long-term lock-in.`,
      ),
    ],
    [
      { label: "See how it works", action: "link", href: servicePath(socialMediaManagement.slug), kind: "primary" },
      { label: "Plan my content", action: "service", value: "social" },
      MENU,
    ],
  );
}

const ADDON_LABELS: Record<(typeof ADDONS)[number]["key"], string> = {
  seo: "Get SEO setup",
  logo: "Get a logo",
  poster: "Get posters & thumbnails",
  domain: "Get domain setup",
};

function addons(): Reply {
  return reply(
    [text(`Add these to any website, or order them on their own:\n${ADDONS.map((a) => `- **${a.title}** · from ${a.price}: ${a.text}`).join("\n")}`)],
    [...ADDONS.map((a) => ({ label: ADDON_LABELS[a.key], action: "service", value: a.key })), MENU],
  );
}

function processInfo(): Reply {
  return reply(
    [
      text(
        `You don't need to know anything technical. If you can send a WhatsApp message, you can get a website:\n${PROCESS_STEPS.map((s) => `${s.n.replace(/^0/, "")}. **${s.title}** (${s.when}): ${s.text}`).join("\n")}\n\n**Payment:** 50% to start, 50% when your website goes live. UPI or bank transfer.`,
      ),
    ],
    [{ label: "✦ Suggest a design for me", action: "find", kind: "primary" }, { label: "Common questions", action: "faqs" }, MENU],
  );
}

function faqs(): Reply {
  return reply([text("Pick a question:")], [...FAQS.map(([q], i) => ({ label: q, action: "faq", value: String(i) })), MENU]);
}

/** A FAQ by position ("3") or by words from its question ("domain") */
function faq(value = ""): Reply {
  const i = /^\d+$/.test(value) ? Number(value) : FAQS.findIndex(([q]) => q.toLowerCase().includes(value.toLowerCase()));
  const f = FAQS[i];
  if (!f) return faqs();
  return reply([text(`**${f[0]}**\n${f[1]}`)], [{ label: "More questions", action: "faqs" }, { label: "Ask the team something else", action: "team" }, MENU]);
}

function about(): Reply {
  return reply(
    [text(`${ABOUT_MANIFESTO}\n\n**${SITE.location}.** We work over WhatsApp and calls, and if you're in Indore we're happy to meet in person. We usually reply the same day.`)],
    [
      { label: `Follow ${SITE.instagramHandle} on Instagram`, action: "link", href: SITE.instagram },
      { label: "✦ Suggest a design for me", action: "find", kind: "primary" },
      MENU,
    ],
  );
}

export function home(greeting = "What would you like to know? Pick an option below."): Reply {
  return reply([text(greeting)], HOME_OPTIONS);
}

/* ───────────────────────── Step-by-step flows ───────────────────────── */

type Step = { key: string; q: string; type: "text" | "chips" | "multi"; chips?: string[]; placeholder?: string; skip?: boolean };

const CITY: Step = { key: "City", q: "Which city are you in?", type: "text", chips: ["Indore"], placeholder: "Type your city" };

const STEPS: Record<Flow["kind"], Step[]> = {
  custom: [
    { key: "Business", q: "Let's put your brief together. It takes about a minute.\n\nWhat's your business called, and what does it do? Type it below.", type: "text", placeholder: "e.g. Sharma Sweets, a sweet shop" },
    CITY,
    {
      key: "Needs",
      q: "What should the website do? Pick all that apply, then tap Continue.",
      type: "multi",
      chips: ["Sell online with payments", "Bookings / appointments", "Show services & prices", "Product catalogue + enquiries", "Customer logins", "Blog / updates"],
      placeholder: "Or type something else",
    },
    { key: "Pages", q: "Roughly how many pages?", type: "chips", chips: ["1–3 pages", "4–6 pages", "7+ pages", "Not sure"], placeholder: "Or type your answer" },
    { key: "Timeline", q: "When do you need it?", type: "chips", chips: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"], placeholder: "Or type your answer" },
    {
      key: "Budget",
      q: "Do you have a budget in mind? It just helps the team suggest the right approach.",
      type: "chips",
      chips: ["Under ₹15,000", "₹15,000 – ₹30,000", "₹30,000 – ₹60,000", "₹60,000+", "Not sure yet"],
      placeholder: "Or type your budget",
    },
    { key: "Name", q: "Last one: what's your name?", type: "text", placeholder: "Your name", skip: true },
  ],
  order: [{ key: "Business", q: "Great choice! What's your business called?", type: "text", placeholder: "Business name" }, CITY],
  service: [{ key: "Business", q: "Sure! What's your business called?", type: "text", placeholder: "Business name" }, CITY],
  question: [{ key: "Question", q: "Of course! Type your question below and I'll turn it into a WhatsApp message for the team.", type: "text", placeholder: "Type your question…" }],
  suggest: [
    { key: "Business", q: "Tell me about your business: what you do and where. The team will suggest the design that fits best.", type: "text", placeholder: "e.g. Dental clinic in Indore" },
  ],
};

const SERVICE_NAMES: Record<string, string> = {
  setup: `WhatsApp Business + Google profile setup (${SERVICES.whatsappGoogle})`,
  video: `Video Editing (Reel Pack, from ${REEL_FROM})`,
  social: `Social Media Management (${CONTENT_CARE.name}, ${CONTENT_CARE.price}${CONTENT_CARE.unit})`,
  ...Object.fromEntries(ADDONS.map((a) => [a.key, `${a.msg} (from ${a.price})`])),
};

function startFlow(kind: Flow["kind"], extra: Partial<Flow> = {}): Reply {
  return askStep({ kind, step: 0, data: {}, ...extra });
}

function askStep(flow: Flow): Reply {
  const steps = STEPS[flow.kind];
  const s = steps[flow.step];
  const tag = flow.kind === "custom" ? `Custom brief · ${flow.step + 1} of ${steps.length}` : undefined;
  const options: Option[] = [];
  if (s.type === "multi") {
    s.chips!.forEach((c) => options.push({ label: c, action: "toggle", value: c, kind: "toggle" }));
    options.push({ label: "Continue →", action: "multi", kind: "primary" });
  } else {
    (s.chips ?? []).forEach((c) => options.push({ label: c, action: "answer", value: c }));
  }
  if (s.skip) options.push({ label: "Skip", action: "answer", value: "" });
  if (flow.kind === "question") options.push({ label: "Just open WhatsApp", action: "wa" });
  options.push({ label: "✕ Cancel", action: "home", kind: "ghost" });
  return { blocks: [text(s.q)], tag, options, ask: { placeholder: s.placeholder ?? "Type your answer" }, flow: { ...flow, multi: s.type === "multi" ? [] : undefined } };
}

/** Record the answer to the current step, then ask the next one or finish. */
function answer(flow: Flow, value: string): Reply {
  const steps = STEPS[flow.kind];
  const s = steps[flow.step];
  const v = value.trim();
  const data = { ...flow.data };
  if (v) data[s.key] = v.slice(0, 240);
  const next = { ...flow, data, step: flow.step + 1, multi: undefined };
  return next.step < steps.length ? askStep(next) : finish(next);
}

function finish(flow: Flow): Reply {
  const details = STEPS[flow.kind].filter((s) => s.key !== "Question" && flow.data[s.key]).map((s) => ({ label: s.key, value: flow.data[s.key] }));
  let input: HandoffInput;
  let lead: string;
  if (flow.kind === "custom") {
    input = { intent: "custom", details };
    lead = "Here's your brief 👇 Tap send and the team will reply on WhatsApp, usually the same day. Custom websites are priced after a quick call, once we understand what you need.";
  } else if (flow.kind === "order") {
    input = { intent: "sample", sample_slug: flow.slug, details };
    lead = "All set! Here's your message 👇 Tap send and the team will share the next steps, usually the same day.";
  } else if (flow.kind === "service") {
    input = { intent: "service", service: flow.service, details };
    lead = "Done! Here's your message 👇 Tap send and the team will take it from there.";
  } else if (flow.kind === "suggest") {
    input = { intent: "question", question: "Which of your website designs would you suggest for my business?", details };
    lead = "Here's your message 👇 Tap send and the team will suggest the right design, usually the same day.";
  } else {
    input = { intent: "question", question: flow.data.Question, details };
    lead = "Here's your question as a WhatsApp message 👇 Tap send and the team will answer, usually the same day.";
  }
  const options: Option[] = flow.kind === "custom" ? [{ label: "Start the brief again", action: "custom" }, MENU] : [MENU];
  return reply([text(lead), { kind: "handoff", input }], options);
}

function handoffQuestion(question: string, lead = "Good question! I'll pass it to the team so you get the right answer. Tap send 👇"): Reply {
  return reply(
    [
      text(lead),
      { kind: "handoff", input: { intent: "question", question: question.slice(0, 400), details: [] } },
    ],
    [{ label: "✦ Suggest a design for me", action: "find" }, MENU],
  );
}

/* ───────────────────────── Typed messages ───────────────────────── */

/** Topic keywords (English + Hinglish). A topic is used only when it clearly wins. */
const TOPICS: { action: string; value?: string; words: string[] }[] = [
  { action: "custom", words: ["custom", "online store", "ecommerce", "e-commerce", "payment gateway", "booking system", "portal", "login", "app ", "multi branch", "real estate", "school", "coaching"] },
  { action: "pricing", words: ["price", "pricing", "cost", "kitna", "kitne ka", "kitne me", "kitne mein", "charge", "rate", "fees", "fee ", "budget", "paisa", "paise", "rupee", "rs ", "plan", "package", "essential", "signature", "premium"] },
  { action: "setup", words: ["google", "maps", "gmb", "business profile", "listing", "whatsapp business", "catalogue on whatsapp"] },
  { action: "video", words: ["reel", "reels", "video edit", "video editing", "editing", "editor", "edit my video", "shorts", "motion graphics"] },
  { action: "social", words: ["social media", "smm", "manage my instagram", "instagram manage", "handle my instagram", "content calendar", "posting", "followers", "page manage"] },
  { action: "addons", words: ["logo", "poster", "thumbnail", "seo", "banner", "creative", "social media post"] },
  { action: "faq", value: "domain", words: ["domain", ".com", ".in", "url", "website name", "web address"] },
  { action: "faq", value: "every month", words: ["monthly", "hosting", "renewal", "every month", "har mahine", "maintenance"] },
  { action: "faq", value: "payments", words: ["payment", "pay ", "upi", "advance", "installment", "emi"] },
  { action: "faq", value: "how long", words: ["how long", "kitne din", "kab tak", "days", "time lagega", "delivery", "deadline", "kitna time", "how many days"] },
  { action: "faq", value: "change things in the sample", words: ["change", "edit", "modify", "customi", "my logo", "my photos", "badal"] },
  { action: "faq", value: "after the website is live", words: ["after live", "after launch", "update later", "baad me"] },
  { action: "faq", value: "instagram", words: ["instagram", "why website", "why do i need", "kyu chahiye", "kyon chahiye"] },
  { action: "faq", value: "indore", words: ["outside indore", "other city", "only indore", "dusre shehar", "across india"] },
  { action: "faq", value: "not technical", words: ["not technical", "non technical", "no idea about", "computer nahi"] },
  { action: "process", words: ["process", "how it works", "how does it work", "steps", "kaise", "procedure"] },
  { action: "about", words: ["who are you", "about you", "about your", "about codecult", "codecult", "your team", "company", "where are you", "location", "office", "experience"] },
  {
    action: "find",
    words: ["suggest", "recommend", "which design", "best design", "kaunsa", "konsa", "kon sa", "design for my", "which one", "options", "samples", "sample", "demo", "template", "want a website", "need a website", "chahiye", "banwana", "banwani", "banana hai"],
  },
  { action: "wa", words: ["call me", "talk to", "contact", "phone number", "human", "person", "baat", "call karo", "meet"] },
  { action: "biz", value: "cafe", words: ["cafe", "café", "restaurant", "food", "bakery", "dhaba", "cloud kitchen", "hotel", "chai", "coffee", "sweet", "mithai", "catering"] },
  { action: "biz", value: "gym", words: ["gym", "fitness", "yoga", "zumba", "crossfit", "trainer", "workout", "dance studio"] },
  { action: "biz", value: "salon", words: ["salon", "parlour", "parlor", "makeup", "make up", "beauty", "spa", "nail", "bridal", "mehendi", "mehndi", "barber"] },
  { action: "biz", value: "store", words: ["jewel", "boutique", "saree", "clothing", "fashion", "showroom", "kapde"] },
  { action: "biz", value: "photo", words: ["photograph", "videograph", "wedding shoot", "photo studio", "camera", "film"] },
  { action: "biz", value: "creator", words: ["portfolio", "designer", "developer", "freelanc", "resume", "personal website"] },
];

const GREETING = /^(hi+|hey+|hello+|helo|namaste|namaskar|good (morning|afternoon|evening)|yo)\b/i;
const THANKS = /\b(thank|thanks|thx|ty|shukriya|dhanyavad|dhanyawad)\b/i;

function matchTopic(input: string) {
  const t = ` ${input.toLowerCase().replace(/[^\p{L}\p{N}.₹ ]+/gu, " ").replace(/\s+/g, " ")} `;
  const scores = TOPICS.map((topic) => ({ topic, score: topic.words.filter((w) => t.includes(` ${w}`) || (w.length > 4 && t.includes(w))).length }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!scores.length) return null;
  // A business type plus a question word ("gym website price") → help them choose
  const biz = scores.find((s) => s.topic.action === "biz");
  if (biz && scores.every((s) => s === biz || ["pricing", "find"].includes(s.topic.action))) return biz.topic;
  if (scores.length > 1 && scores[0].score === scores[1].score) return null;
  return scores[0].topic;
}

function onTyped(input: string): Reply {
  const topic = matchTopic(input);
  if (!topic) {
    // Short "hi" / "thanks" messages get the menu; any other question goes to the team
    if (GREETING.test(input.trim()) && input.length < 30) return home("Hi! 👋 What can I help you with? Pick an option below, or type your question.");
    if (THANKS.test(input) && input.length < 40) return home("You're welcome! Anything else I can help with?");
    return handoffQuestion(input);
  }
  // Never jump into a step-by-step form from a typed message: ask first
  if (topic.action === "custom") return customIntro(input);
  if (topic.action === "wa") return handoffQuestion(input, "Sure! Tap send and the team will get back to you on WhatsApp, usually the same day 👇");
  const r = route(topic.action, topic.value);
  // Always offer a way out in case the match isn't what they meant
  return { ...r, options: [...r.options.filter((o) => o !== MENU), { label: "Not what I asked → ask the team", action: "askq", value: input, kind: "ghost" }, MENU] };
}

function customIntro(question: string): Reply {
  return reply(
    [text("That sounds like a custom website. I can put together a quick brief for the team (about a minute), or send your question to them as it is.")],
    [
      { label: "Start my brief", action: "custom", kind: "primary" },
      { label: "Just send my question", action: "askq", value: question },
      { label: "See ready designs instead", action: "find" },
      MENU,
    ],
  );
}

/* ───────────────────────── Router ───────────────────────── */

function route(action: string, value?: string): Reply {
  switch (action) {
    case "home":
      return home();
    case "find":
      return finder();
    case "biz": {
      const b = BUSINESSES.find((x) => x.id === value);
      return b ? levels(b) : finder();
    }
    case "level": {
      const [id, pick] = (value ?? "").split(":");
      const b = BUSINESSES.find((x) => x.id === id);
      if (!b) return finder();
      return results(b, pick === "all" ? "all" : Math.min(2, Math.max(0, Number(pick) || 0)));
    }
    case "other":
      return otherBusiness();
    case "pricing":
      return pricing();
    case "plan":
      return ORDER.includes(value as Tier) ? plan(value as Tier) : pricing();
    case "tierdesigns":
      return ORDER.includes(value as Tier) ? tierDesigns(value as Tier) : pricing();
    case "extras":
      return extras();
    case "setup":
      return setup();
    case "video":
      return video();
    case "social":
      return social();
    case "addons":
      return addons();
    case "process":
      return processInfo();
    case "faqs":
      return faqs();
    case "faq":
      return faq(value);
    case "about":
      return about();
    case "custom":
      return startFlow("custom");
    case "order":
      return bySlug(value ?? "") ? startFlow("order", { slug: value }) : finder();
    case "service":
      return SERVICE_NAMES[value ?? ""] ? startFlow("service", { service: SERVICE_NAMES[value!] }) : addons();
    case "team":
      return startFlow("question");
    case "suggest":
      return startFlow("suggest");
    case "askq":
      return handoffQuestion(value ?? "");
    case "wa":
      return reply([text("Here you go 👇 Tap send and the team will reply, usually the same day."), { kind: "handoff", input: { intent: "general", details: [] } }], [MENU]);
    default:
      return home();
  }
}

/** The bot's reply to a tapped option or a typed message. */
export function respond(input: { option?: Option; text?: string }, flow: Flow | null): Reply {
  const o = input.option;
  if (flow) {
    if (o?.action === "answer") return answer(flow, o.value ?? "");
    if (o?.action === "multi") return answer(flow, (flow.multi ?? []).join(", ") || "Not sure yet");
    if (input.text !== undefined) {
      // A typed answer; on a pick-several step it's added to what they ticked
      const typed = flow.multi ? [...flow.multi, input.text].join(", ") : input.text;
      return answer(flow, typed);
    }
  }
  if (o) return route(o.action, o.value);
  return onTyped(input.text ?? "");
}
