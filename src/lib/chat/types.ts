/** Shapes used by the chat guide. Everything here is plain data, so it can live in sessionStorage. */

/** What the visitor wants the team to do; becomes the pre-typed WhatsApp message */
export type HandoffInput = {
  intent: "custom" | "sample" | "service" | "question" | "general";
  sample_slug?: string;
  service?: string;
  question?: string;
  details: { label: string; value: string }[];
};

/** One piece of a bot message */
export type Block =
  | { kind: "text"; text: string } // supports **bold** and "- " bullets
  | { kind: "samples"; items: { slug: string; reason: string }[] }
  | { kind: "handoff"; input: HandoffInput };

export type Msg = { from: "user"; text: string } | { from: "bot"; blocks: Block[]; tag?: string };

/** A button under the latest bot message */
export type Option = {
  label: string;
  action: string;
  /** Extra data for the action (a chip's answer, a typed question…) */
  value?: string;
  kind?: "primary" | "ghost" | "toggle";
  /** Links instead of answering: "#work" scrolls the page, http(s) opens a new tab */
  href?: string;
};

/** The bot is waiting for a typed answer */
export type Ask = { placeholder: string };

/** A step-by-step form in progress (custom brief, ordering a design…) */
export type Flow = {
  kind: "custom" | "order" | "service" | "question" | "suggest";
  step: number;
  data: Record<string, string>;
  slug?: string;
  service?: string;
  /** Chips ticked on a pick-several step */
  multi?: string[];
};

export type Reply = { blocks: Block[]; tag?: string; options: Option[]; ask: Ask | null; flow: Flow | null };
