import type { ShowcaseItem } from "./types";

/**
 * CodeCult's own reels, hosted on Cloudinary (folder COdecult.studio).
 * Used on more than one service page, so they're described once here.
 * `video` is the Cloudinary public ID: the part of the URL after /upload/v123…/, without ".mp4".
 */
export const REELS = {
  versatility: {
    title: "Versatility",
    type: "Showreel",
    line: "Brands that look nothing alike, except the team behind them.",
    video: "COdecult.studio/CodeCult-Versatility-v3_1_pkinrz",
    posterAt: 4,
    badge: "CodeCult work",
    tint: "#b8431a",
  },
  doDost: {
    title: "Do Dost, Do Dukaan",
    type: "3D story ad",
    line: "Two friends, two shops on the same street, and what changed when one went online.",
    video: "COdecult.studio/CodeCult-DoDost-DoDukaan-Reel_vwmjue",
    badge: "CodeCult work",
    tint: "#6b4a2e",
  },
  wrapped: {
    title: "Business Wrapped 2026",
    type: "Trend edit",
    line: "A year-in-review style reel about the shops customers can't find on Google.",
    video: "COdecult.studio/CodeCult-Business-Wrapped-2026_1_lpjwq8",
    badge: "CodeCult work",
    tint: "#c2306b",
  },
  cafeGlowUp: {
    title: "Café glow-up",
    type: "Café promo",
    line: "An everyday cup of coffee, edited into a “today's special” worth stopping for.",
    video: "COdecult.studio/codecult-cafe-todays-special-reel-v2_muycfw",
    badge: "CodeCult work",
    tint: "#6b4a2e",
  },
  ironpeak: {
    title: "IRONPEAK · 8 reps",
    type: "Gym reel",
    line: "A high-energy reel for IRONPEAK, the gym website we designed.",
    video: "COdecult.studio/codecult-ironpeak-8reps-2K_yf3ecc",
    badge: "CodeCult work",
    tint: "#4a5a12",
  },
  brewLane: {
    title: "Brew Lane",
    type: "Café website reel",
    line: "“POV: your café finally has a website.” A walkthrough of the Brew Lane design.",
    video: "COdecult.studio/brew-lane-reel_1_uxinzw",
    badge: "CodeCult work",
    tint: "#8a5a2b",
  },
  kulhad: {
    title: "Kulhad Co.",
    type: "Chai café reel",
    line: "“Poora adda, ab online.” A desi, bold reel for the Kulhad Co. website.",
    video: "COdecult.studio/kulhad-co-reel_1_cw8hbr",
    badge: "CodeCult work",
    tint: "#1e3a2f",
  },
  forge: {
    title: "FORGE website reel",
    type: "Website promo",
    line: "A chat-style reveal of FORGE, the gym website we designed.",
    video: "COdecult.studio/CodeCult-FORGE-Website-Reel-Final_uctbwp",
    badge: "CodeCult work",
    landscape: true,
    tint: "#1f4a3a",
  },
} satisfies Record<string, Omit<ShowcaseItem, "id">>;
