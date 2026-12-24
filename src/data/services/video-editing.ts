import { REEL_FROM, REEL_PACKS, REVISION_ROUNDS } from "./prices";
import { REELS } from "./reels";
import type { ServiceDef } from "./types";

const PACK_DETAIL: Record<number, string> = { 1: "Try us with one reel", 4: "One reel a week for a month", 8: "Two reels a week for a month" };

export const videoEditing: ServiceDef = {
  slug: "video-editing",
  name: "Video Editing",
  short: "Video editing",
  line: "Premium reel edits for businesses and creators.",
  priceLabel: { lead: "Reels from", price: REEL_FROM },
  bullets: ["Cinematic ads, promos & creator reels", `${REVISION_ROUNDS} revision rounds on every reel`, "4K / 1080p, ready for Instagram"],

  seo: {
    title: `Reel Editing for Businesses & Creators · from ${REEL_FROM} | CodeCult Studio`,
    description: `Premium Instagram reel editing by CodeCult Studio: cinematic and luxury ads, café and gym promos, creator reels and motion graphics. Reel Pack from ${REEL_FROM}, ${REVISION_ROUNDS} revision rounds, 4K/1080p delivery. Based in Indore, working across India.`,
    keywords: [
      "reel editing",
      "video editing services",
      "Instagram reel editor",
      "reel editing Indore",
      "video editor Indore",
      "cafe promo video",
      "gym reel editing",
      "creator reel editing",
      "motion graphics",
    ],
    ogTitle: "Reels that stop the scroll.",
    ogLine: `Premium reel editing · from ${REEL_FROM} · ${REVISION_ROUNDS} revision rounds`,
    serviceType: "Video editing",
  },

  wa: {
    interest: "I'm interested in *Video Editing* (Reel Pack).",
    details: ["Business / creator name: ", "Type of reel: ", "When do you need it: "],
  },

  hero: {
    eyebrow: `Video editing · Reels from ${REEL_FROM}`,
    title: "Reels that",
    italic: "stop the scroll.",
    sub: "Premium edits for businesses and creators: cinematic ads, café and gym promos, creator reels and motion graphics. You shoot it, we make it look expensive.",
    primary: "Get your reel edited",
    secondary: { label: "See our work", href: "#work" },
    proof: [
      [REEL_FROM, "Per reel, from"],
      [String(REVISION_ROUNDS), "Revision rounds"],
      ["4K", "Or 1080p delivery"],
      ["9:16", "Ready for Instagram"],
    ],
    visual: "showreel",
    reel: "versatility",
  },

  // To bring back the raw-vs-edited slider: add "compare" at the start and fill in compare.raw / compare.edited.
  order: ["tiles", "showcase", "steps", "pricing", "faq"],

  compare: {
    label: "Raw vs edited",
    title: "Same clip.",
    italic: "Different league.",
    intro: "Drag the handle to see what an edit changes: the cut, the colour, the captions and the motion.",
    // TODO(owner): Cloudinary IDs of the SAME clip, raw and edited (keep both under 10 seconds)
    raw: undefined,
    edited: undefined,
    caption: "Same footage, before and after our edit.",
  },

  tiles: {
    label: "What we edit",
    title: "Every kind of reel",
    italic: "your brand needs.",
    items: [
      { icon: "film", title: "Cinematic & luxury ads", text: "Slow, premium edits with colour grading that make a product feel high-end." },
      { icon: "cup", title: "Café & restaurant promos", text: "Food, drinks and ambience, cut so people want to visit tonight." },
      { icon: "dumbbell", title: "Gym edits", text: "High-energy reels for your space, trainers, classes and offers." },
      { icon: "user", title: "Creator & influencer reels", text: "Talking heads, aesthetic vlogs and trend edits with clean captions." },
      { icon: "type", title: "Motion graphics & text", text: "Animated titles, kinetic captions, logos and on-screen highlights." },
      { icon: "wave", title: "Sound design", text: "Music sync, sound effects and clean audio, so the reel feels finished." },
    ],
  },

  showcase: {
    label: "Our work",
    title: "Recent",
    italic: "edits.",
    intro: "Tap any reel to hear it with sound.",
    // Items without a `video` only show in development (as "To fill" slots).
    items: [
      { id: "versatility", ...REELS.versatility },
      { id: "cafe-glow-up", ...REELS.cafeGlowUp },
      { id: "gym-showcase", ...REELS.ironpeak },
      { id: "do-dost-do-dukaan", ...REELS.doDost },
      { id: "business-wrapped", ...REELS.wrapped },
      { id: "brew-lane", ...REELS.brewLane },
      { id: "kulhad-co", ...REELS.kulhad },
      { id: "forge-reel", ...REELS.forge },
    ],
  },

  steps: {
    label: "How it works",
    title: "Raw footage to",
    italic: "ready reel.",
    intro: "No meetings and no software to learn. Everything happens on WhatsApp.",
    items: [
      { title: "Send your raw footage", text: "Upload your clips to Google Drive and share the link with us on WhatsApp." },
      { title: "Share a short brief", text: "Tell us the style, music and captions you want. A reference reel you like helps a lot." },
      { title: "We send the first cut", text: "We edit, colour-grade and caption your reel, then send you a preview." },
      { title: `Up to ${REVISION_ROUNDS} revision rounds`, text: `Ask for changes to the cut, text, music or colour. ${REVISION_ROUNDS} rounds are included.` },
      { title: "Final delivery", text: "You get the final reel in 4K or 1080p, ready to post on Instagram." },
    ],
  },

  pricing: {
    layout: "cards",
    label: "Pricing",
    title: "Reel Pack.",
    italic: "Pick your pack.",
    intro: "Simple pack pricing. Editing only: you shoot, we edit.",
    packages: REEL_PACKS.map((p) => ({
      id: p.id,
      name: p.reels === 1 ? "1 reel" : `${p.reels} reels`,
      detail: PACK_DETAIL[p.reels] ?? "",
      price: p.price,
      amount: p.amount,
      featured: p.reels === 4,
      items: [
        p.reels === 1 ? "1 edited reel" : `${p.reels} edited reels`,
        `${REVISION_ROUNDS} revision rounds per reel`,
        "Captions, music & sound to your brief",
        "4K / 1080p, ready for Instagram",
      ],
      cta: p.reels === 1 ? "Get 1 reel" : `Get ${p.reels} reels`,
    })),
    notes: ["Editing only: we don't shoot, you send the footage", `${REVISION_ROUNDS} revision rounds included`, "Delivered in 4K or 1080p"],
  },

  faq: {
    label: "FAQ",
    title: "Questions about",
    italic: "editing.",
    items: [
      {
        q: "What footage should I send?",
        a: "Everything you shot, uncut. More angles give us more to work with. Film vertically (9:16) if you can, in good light, with the phone steady. A reference reel you like helps us match the style.",
      },
      {
        q: "How do I send large video files?",
        a: "Upload the clips to a Google Drive folder and share the link on WhatsApp (set to “anyone with the link”). Please don't send videos directly on WhatsApp: it compresses them and the quality drops.",
      },
      {
        q: "How long does it take?",
        a: {
          value: null, // TODO(owner): e.g. "A single reel is delivered in 48 hours; packs in 5–7 days."
          fallback: "It depends on the length and style of the reel. We confirm the delivery date when you send your footage, before we start.",
          todo: "Confirm the turnaround time (per reel and per pack)",
        },
      },
      {
        q: "What about music and copyright?",
        a: "Tell us the vibe or send a track you like. For business accounts we recommend royalty-free music or Instagram's own library, so your reel doesn't get muted, and we'll flag any track that could cause a copyright problem.",
      },
      {
        q: "How do revisions work?",
        a: `Every reel includes ${REVISION_ROUNDS} revision rounds. Send all your changes for a round together (cuts, text, music, colour) and we update the reel. Extra rounds or a full re-edit are quoted before we start.`,
      },
      {
        q: "Which formats and sizes do I get?",
        a: "A vertical 9:16 MP4 in 4K or 1080p, ready for Instagram Reels, YouTube Shorts and WhatsApp status. Need a square (1:1) or landscape (16:9) version as well? Just ask.",
      },
      {
        q: "Can you shoot the video too?",
        a: "No, we're an editing service. You film on your phone or camera and we handle everything after that. Not sure what to film? Message us and we'll guide you.",
      },
      {
        q: "How do I pay?",
        a: {
          value: null, // TODO(owner): payment terms for reel packs, e.g. "50% to start, 50% on delivery."
          fallback: "We confirm the payment details on WhatsApp before we start. UPI or bank transfer, whichever is easier for you.",
          todo: "Confirm payment terms for reel packs",
        },
      },
    ],
  },

  final: {
    title: "Got footage?",
    italic: "Let's make it a reel.",
    text: "Send us a message with what you shot and the style you want. We'll reply with the next steps and a clear price.",
    cta: "Get your reel edited",
  },
};
