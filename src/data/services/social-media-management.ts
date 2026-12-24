import { CONTENT_CARE, REVISION_ROUNDS } from "./prices";
import { REELS } from "./reels";
import type { ServiceDef } from "./types";

const PRICE = `${CONTENT_CARE.price}${CONTENT_CARE.unit}`;

export const socialMediaManagement: ServiceDef = {
  slug: "social-media-management",
  name: "Social Media Management",
  short: "Social media",
  line: "Monthly content that turns your business into a brand.",
  priceLabel: { lead: CONTENT_CARE.name, price: CONTENT_CARE.price, suffix: CONTENT_CARE.unit },
  bullets: [`${CONTENT_CARE.reels} reels + ${CONTENT_CARE.posts} posts every month`, "Content calendar & weekly shot list", "Scheduling + monthly report"],

  seo: {
    title: `Social Media Management for Local Businesses · ${PRICE} | CodeCult Studio`,
    description: `CodeCult Studio runs Instagram for cafés, gyms, salons, shops and creators: brand setup, a monthly content calendar, ${CONTENT_CARE.reels} reels + ${CONTENT_CARE.posts} posts a month, captions, scheduling and a monthly report. ${PRICE}, no lock-in. Based in Indore, working across India.`,
    keywords: [
      "social media management",
      "Instagram management",
      "social media agency Indore",
      "social media marketing Indore",
      "Instagram content for business",
      "content calendar",
      "reels for small business",
      "social media for cafes",
      "social media for gyms",
    ],
    ogTitle: "We turn local businesses into online brands.",
    ogLine: `Social media management · ${PRICE} · No lock-in`,
    serviceType: "Social media management",
  },

  wa: {
    interest: `I'm interested in *Social Media Management* (${CONTENT_CARE.name} · ${PRICE}) for my business.`,
    details: ["Business name: ", "City: ", "Instagram handle: "],
  },

  hero: {
    eyebrow: `Social media · ${PRICE}`,
    title: "We turn local businesses",
    italic: "into online brands.",
    sub: "You run your business. We run your brand online: the plan, the reels, the posts, the captions and the posting, every month.",
    primary: "Plan my content",
    secondary: { label: "How it works", href: "#how" },
    proof: [
      [`${CONTENT_CARE.reels} + ${CONTENT_CARE.posts}`, "Reels & posts a month"],
      ["10 min", "Of filming from you a week"],
      ["Monthly", "Report on what worked"],
      ["No lock-in", "Billed monthly"],
    ],
    visual: "calendar",
  },

  order: ["problem", "steps", "pricing", "audience", "showcase", "faq"],

  problem: {
    label: "The problem",
    title: "Posting randomly",
    italic: "isn't a plan.",
    intro: "Most local businesses know they should be on Instagram. Here's what usually happens.",
    points: [
      { title: "No idea what to post", text: "Another offer poster? A blurry photo of the counter? Every post starts from zero." },
      { title: "No idea when to post", text: "Three posts in one week, then nothing for a month. Followers forget you're there." },
      { title: "Stopping when nothing works", text: "A few posts get no response, it feels like a waste of time, and the page goes quiet." },
    ],
    close: "Sound familiar? That's exactly the gap we fill.",
  },

  steps: {
    label: "Our system",
    title: "A system,",
    italic: "not random posts.",
    intro: "Four steps that run every month, so your page never goes quiet and you never wonder what to post.",
    items: [
      {
        when: "First month",
        title: "Brand foundation",
        text: "We set up how your brand looks and sounds online, so every post feels like you.",
        points: ["Colours & fonts", "Tone of voice", "Profile & bio clean-up", "Highlight covers"],
      },
      {
        when: "Every month",
        title: "Monthly plan",
        text: "A content calendar that says exactly what to post and when, planned around your business.",
        points: ["Content calendar", "Post ideas", "Posting schedule"],
      },
      {
        when: "Every week",
        title: "You film 10 minutes, we create the rest",
        text: "Every week you get a simple shot list. Film the clips on your phone in about 10 minutes and send them over. We edit the reels, design the posts and carousels, and write the captions.",
        points: ["Weekly shot list", "Reel editing", "Posts & carousels", "Captions"],
      },
      {
        when: "Every month",
        title: "Publish & improve",
        text: "We schedule everything to go out on time, then send you a monthly report on what worked and what we'll do next.",
        points: ["Scheduled posting", "Monthly report", "Next month's plan"],
      },
    ],
  },

  pricing: {
    layout: "plan",
    label: "What's included",
    title: `${CONTENT_CARE.name}.`,
    italic: "One simple plan.",
    intro: "Everything your page needs every month, for one fixed price.",
    packages: [
      {
        id: "content-care",
        name: CONTENT_CARE.name,
        detail: "Monthly social media management",
        price: CONTENT_CARE.price,
        amount: CONTENT_CARE.amount,
        unit: CONTENT_CARE.unit,
        featured: true,
        items: [],
        cta: "Plan my content",
      },
    ],
    included: [
      `${CONTENT_CARE.reels} reels a month`,
      `${CONTENT_CARE.posts} posts or carousels a month`,
      "Captions for every post",
      "Weekly shot list",
      "Content calendar",
      "Scheduled posting",
      "Profile tidy-up",
      "Monthly report",
      `${REVISION_ROUNDS} revision rounds`,
    ],
    notes: ["Billed monthly", `${CONTENT_CARE.advance} in advance`, "No long-term lock-in"],
  },

  audience: {
    label: "Who it's for",
    title: "Made for",
    italic: "local businesses.",
    items: [
      { icon: "cup", title: "Cafés & restaurants", text: "Food, drinks and the vibe that brings people in." },
      { icon: "dumbbell", title: "Gyms", text: "Training, trainers and the energy of your members." },
      { icon: "scissors", title: "Salons", text: "Looks, makeovers and the care behind every visit." },
      { icon: "store", title: "Local shops", text: "New arrivals, offers and what makes you different." },
      { icon: "user", title: "Creators", text: "A consistent page that grows your personal brand." },
    ],
  },

  showcase: {
    label: "Our work",
    title: "Launch reels &",
    italic: "brand concepts.",
    intro: "Our own launch content and brand concepts, made the same way we'd make yours. Tap a reel for sound.",
    note: "These are CodeCult's own reels and concept work, clearly labelled. No fake client results.",
    // Items without a `video` only show in development (as "To fill" slots).
    items: [
      { id: "do-dost-do-dukaan", ...REELS.doDost },
      { id: "business-wrapped", ...REELS.wrapped },
      { id: "cafe-glow-up", ...REELS.cafeGlowUp },
      { id: "gym-showcase", ...REELS.ironpeak },
    ],
  },

  faq: {
    label: "FAQ",
    title: "Questions owners",
    italic: "ask us.",
    items: [
      {
        q: "Do I need to shoot anything?",
        a: "Just short phone clips. Every week we send a simple shot list that says what to film and how. You film it in about 10 minutes and send the clips, and we do everything else: editing, design, captions and posting.",
      },
      {
        q: "How much of my time does it take each week?",
        a: "About 10 minutes of filming from the shot list, plus a few minutes to look at the content we share with you before it goes out.",
      },
      {
        q: "Do you need my Instagram password? Is it safe?",
        a: {
          value: null, // TODO(owner): confirm how you get posting access
          fallback:
            "We schedule posts with Meta's own tools (Meta Business Suite), where you can give us access without sharing your password and remove it anytime. You always stay the owner of your account.",
          todo: "Confirm how you get posting access",
        },
      },
      {
        q: "What if I want more reels?",
        a: "Just tell us. We can add extra reels to your month, and we always share the price before we start.",
      },
      {
        q: "Can I cancel?",
        a: {
          value: null, // TODO(owner): notice period, e.g. "Yes, just tell us 7 days before your next month starts."
          fallback: `Yes. ${CONTENT_CARE.name} is billed month to month with no long-term lock-in.`,
          todo: "Confirm the cancellation notice period",
        },
      },
      {
        q: "How does payment work?",
        a: {
          value: null, // TODO(owner): when the remaining 50% is due
          fallback: `${CONTENT_CARE.name} is billed monthly, with ${CONTENT_CARE.advance} paid in advance. We share the full payment schedule on WhatsApp before we start.`,
          todo: "Confirm when the remaining 50% is due",
        },
      },
      {
        q: "When will I see results?",
        a: "Honestly: consistency builds over months, not days. The first month sets up your brand and a steady rhythm. After that, the monthly report shows what's working and we do more of it. We don't promise follower numbers, because nobody honestly can.",
      },
    ],
  },

  final: {
    title: "Ready to look",
    italic: "like a brand?",
    text: "Tell us about your business. We'll reply with the next steps and how we'd plan your first month.",
    cta: "Plan my content",
  },
};
