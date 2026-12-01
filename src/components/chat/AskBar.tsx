"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { SparkIcon } from "@/components/ui/icons";
import { openChat } from "@/lib/chat/store";

const EXAMPLES = ["Which design suits my café?", "How much is a gym website?", "Can you build an online store?", "What's included in ₹9,999?", "Mere salon ke liye kya best hai?"];

/** Hero shortcut: "don't want to scroll? just ask" — opens the chat. */
export function AskBar({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setI((x) => (x + 1) % EXAMPLES.length), 3200);
    return () => clearTimeout(t);
  }, [i, reduce]);

  return (
    <button
      type="button"
      onClick={openChat}
      aria-label="Open the CodeCult guide"
      className={`group flex w-full items-center gap-3 rounded-full border border-line bg-cream/[0.04] py-1.5 pl-1.5 pr-4 text-left backdrop-blur transition-colors hover:border-cream/25 hover:bg-cream/[0.07] sm:max-w-[30rem] ${className}`}
    >
      <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-cream text-ink">
        <SparkIcon className="size-4 transition-transform duration-700 group-hover:rotate-90" />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-cream/45">Don&apos;t want to scroll? Ask</span>
        <span className="relative block h-[1.35em] overflow-hidden text-[15px] text-cream/80">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={i}
              className="absolute inset-0 truncate"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              &ldquo;{EXAMPLES[i]}&rdquo;
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-ember transition-transform duration-500 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
