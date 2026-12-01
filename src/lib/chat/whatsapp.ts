import { SAMPLES, TIERS } from "@/data/samples";
import type { HandoffInput } from "./types";

/**
 * The WhatsApp message the assistant prepares for the visitor to send.
 * Same format as every other "Message us" button (src/lib/site.ts):
 * greeting → what they want → their details → polite close.
 */
export function handoffMessage(h: HandoffInput) {
  const sample = h.sample_slug ? SAMPLES.find((s) => s.slug === h.sample_slug) : undefined;
  let interest: string;
  let closing = "Could you please share the next steps? Thank you.";

  if (h.intent === "sample" && sample) {
    const t = TIERS[sample.tier];
    interest = `I'd like a website like *${sample.name}* (${sample.kind.toLowerCase()} design).\nPlan: *${sample.tier}* · ${t.price} · live in ${t.days} days`;
  } else if (h.intent === "service" && h.service) {
    interest = `I'm interested in *${h.service}*.`;
  } else if (h.intent === "question") {
    interest = `I have a question${h.question ? `:\n${h.question}` : "."}`;
    closing = "Thank you.";
  } else if (h.intent === "custom") {
    interest = "I'd like to discuss a *custom website* for my business.";
    closing = "Could we schedule a quick call? Thank you.";
  } else {
    interest = "I'm interested in getting a *website for my business*.";
  }

  const details = h.details.map((d) => `• ${d.label}: ${d.value}`);
  return ["Hello CodeCult Studio 👋", "", interest, ...(details.length ? ["", ...details] : []), "", closing, "", "_Sent via the chat on your website_"].join("\n");
}

/** Title shown on the hand-off card */
export function handoffTitle(h: HandoffInput) {
  const sample = h.sample_slug ? SAMPLES.find((s) => s.slug === h.sample_slug) : undefined;
  if (h.intent === "sample" && sample) return `Order ${sample.name}`;
  if (h.intent === "custom") return "Your custom website brief";
  if (h.intent === "service") return h.service ?? "Service enquiry";
  if (h.intent === "general") return "Message the team";
  return "Your question";
}
