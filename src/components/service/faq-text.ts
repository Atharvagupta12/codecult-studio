import type { Faq } from "@/data/services/types";

/** The answer visitors (and Google) see: the owner's text once filled in, the safe fallback until then. */
export const answerText = (a: Faq["a"]) => (typeof a === "string" ? a : (a.value ?? a.fallback));
