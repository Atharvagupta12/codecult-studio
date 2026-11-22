"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TIERS, type SampleSite } from "@/data/samples";
import { ArrowIcon } from "@/components/ui/icons";
import { nicheWord } from "./family";
import { markPeekDone, peekDone } from "./memory";
import { MiniSite } from "./parts";

const SCROLLED = 0.6; // share of the page scrolled
const MIN_TIME = 15_000; // ms on the sample before it may appear
const SHOW_FOR = 9_000; // ms before it leaves on its own

/**
 * Shows the peek once per niche per visit, only after the visitor has spent time
 * on the sample and scrolled most of the page, and never over another panel.
 */
export function usePeek(current: SampleSite, blocked: boolean) {
  const [show, setShow] = useState(false);
  const blockedRef = useRef(blocked);
  useEffect(() => {
    blockedRef.current = blocked;
  }, [blocked]);

  useEffect(() => {
    if (peekDone(current.niche)) return;
    const start = Date.now();
    let fired = false;
    const check = () => {
      if (fired || blockedRef.current || Date.now() - start < MIN_TIME) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0 || window.scrollY / max < SCROLLED) return;
      fired = true;
      markPeekDone(current.niche);
      setShow(true);
    };
    window.addEventListener("scroll", check, { passive: true });
    const tick = setInterval(check, 1500);
    return () => {
      window.removeEventListener("scroll", check);
      clearInterval(tick);
    };
  }, [current.niche]);

  const dismiss = useCallback(() => setShow(false), []);
  return [show && !blocked, dismiss] as const;
}

export function PeekCard({ show, current, others, onOpen, onDismiss }: { show: boolean; current: SampleSite; others: SampleSite[]; onOpen: () => void; onDismiss: () => void }) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  // Leave on its own after a few seconds (paused while hovered or touched)
  useEffect(() => {
    if (!show || paused) return;
    const t = setTimeout(onDismiss, SHOW_FOR);
    return () => clearTimeout(t);
  }, [show, paused, onDismiss]);

  const from = Math.min(...others.map((o) => TIERS[o.tier].amount));
  const n = others.length;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="peek"
          className="pointer-events-none fixed inset-x-3 bottom-[84px] z-[71] flex justify-center font-sans sm:bottom-[92px]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          {/* Same width as the demo bar; card sits on its left so the sample's own floating button stays visible */}
          <div className="flex w-full max-w-[640px] pr-[68px] sm:pr-0">
            <motion.div
              role="status"
              drag={reduce ? false : "y"}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.1, bottom: 0.8 }}
              onDragEnd={(_, info) => (info.offset.y > 40 || info.velocity.y > 400) && onDismiss()}
              onHoverStart={() => setPaused(true)}
              onHoverEnd={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.92, rotate: -2 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.95, transition: { duration: 0.3, ease: [0.7, 0, 0.84, 0] } }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="pointer-events-auto relative w-full overflow-hidden rounded-[20px] border border-white/10 bg-ink/95 text-cream shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:w-[380px]"
            >
              <button type="button" onClick={onOpen} className="group flex w-full items-center gap-3.5 py-3 pl-3.5 pr-11 text-left">
                {/* The other designs, fanned like a hand of cards */}
                <span className="relative block h-[46px] w-[58px] shrink-0">
                  {others.map((o, i) => {
                    const spread = n > 1 ? (i - (n - 1) / 2) * (2 / (n - 1)) : 0;
                    return (
                      <motion.span
                        key={o.slug}
                        className="absolute left-[7px] top-[6px] block"
                        style={{ zIndex: i }}
                        initial={reduce ? false : { rotate: 0, x: 0, y: 10, opacity: 0 }}
                        animate={{ rotate: spread * 9, x: spread * 7, y: 0, opacity: 1 }}
                        whileHover={{ rotate: spread * 14, x: spread * 10 }}
                        transition={{ type: "spring", stiffness: 300, damping: 18, delay: reduce ? 0 : 0.25 + i * 0.08 }}
                      >
                        <MiniSite s={o} className="h-[34px] w-[44px] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)]" />
                      </motion.span>
                    );
                  })}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-ember">
                    {n} more {nicheWord(current)} design{n === 1 ? "" : "s"}
                  </span>
                  <span className="mt-0.5 block text-[15px] font-medium leading-snug tracking-[-0.01em]">
                    Liked <span className="font-serif text-[17px] italic">{current.name}</span>?<span className="hidden sm:inline"> See the others</span>
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 whitespace-nowrap text-[12px] text-cream/50">
                    <span className="text-cream/80">Compare</span> · from ₹{from.toLocaleString("en-IN")}
                    <ArrowIcon className="size-3 shrink-0 text-ember transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss"
                className="absolute right-2 top-2 grid size-8 place-items-center rounded-full text-cream/40 transition-colors hover:bg-white/5 hover:text-cream"
              >
                <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
              {/* Time left before it slides away */}
              {!reduce && (
                <motion.span
                  key={paused ? "paused" : "running"}
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-ember/70"
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: paused ? 1 : 0 }}
                  transition={{ duration: SHOW_FOR / 1000, ease: "linear" }}
                />
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
