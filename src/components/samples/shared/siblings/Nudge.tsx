"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SampleSite } from "@/data/samples";
import { nicheWord } from "./family";
import { EASE } from "./parts";

/** When to draw attention to the "other designs" button (ms after the sample opens). Never more than this. */
const SCHEDULE = [3_200, 22_000, 45_000, 75_000];
const TIP_FOR = 3_800;
const MIN_GAP = 12_000; // if a nudge was held back, don't fire the next ones back to back

/**
 * Counts up each time the button should get a nudge. Waits while anything else
 * is on screen (tray, tour, popups, peek) or the tab is hidden, and stops for good
 * once the visitor has opened the tray.
 */
export function useNudge(blocked: boolean, done: boolean) {
  const [count, setCount] = useState(0);
  const [tip, setTip] = useState(false);
  const blockedRef = useRef(blocked);
  useEffect(() => {
    blockedRef.current = blocked;
  }, [blocked]);

  useEffect(() => {
    if (done) return;
    const start = Date.now();
    let fired = 0;
    let last = 0;
    let hide: ReturnType<typeof setTimeout> | undefined;
    const tick = setInterval(() => {
      if (fired >= SCHEDULE.length) return clearInterval(tick);
      const now = Date.now();
      if (now - start < SCHEDULE[fired] || now - last < MIN_GAP) return;
      if (blockedRef.current || document.visibilityState !== "visible") return;
      fired++;
      last = now;
      setCount(fired);
      setTip(true);
      clearTimeout(hide);
      hide = setTimeout(() => setTip(false), TIP_FOR);
    }, 500);
    return () => {
      clearInterval(tick);
      clearTimeout(hide);
    };
  }, [done]);

  const hideTip = useCallback(() => setTip(false), []);
  return { count: done ? 0 : count, tip: tip && !blocked && !done, hideTip };
}

/** Light sweep + ember ring around the button, replayed on every nudge. */
export function NudgeGlow({ count }: { count: number }) {
  const reduce = useReducedMotion();
  if (!count) return null;
  return (
    <span key={count} aria-hidden className="pointer-events-none absolute inset-0 rounded-full">
      <motion.span
        className="absolute -inset-[3px] rounded-full ring-2 ring-ember"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.94, 1, 1.02, 1.06] }}
        transition={{ duration: 1.8, ease: EASE, times: [0, 0.2, 0.6, 1] }}
        style={{ boxShadow: "0 0 24px 2px rgba(255,90,31,0.45)" }}
      />
      {!reduce && (
        <span className="absolute inset-0 overflow-hidden rounded-full">
          <motion.span
            className="absolute inset-y-0 w-1/2 -skew-x-12"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)" }}
            initial={{ x: "-120%" }}
            animate={{ x: "260%" }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: 0.15 }}
          />
        </span>
      )}
    </span>
  );
}

/** Small speech bubble above the button. Says something slightly different each time. */
export function NudgeTip({ show, count, current, others, onOpen }: { show: boolean; count: number; current: SampleSite; others: SampleSite[]; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const n = others.length;
  const word = nicheWord(current);
  const lines = [
    <>
      Tap to see <b className="font-semibold">{n} more</b> {word} design{n === 1 ? "" : "s"}
    </>,
    <>
      Compare all <b className="font-semibold">{n + 1} prices</b> side by side
    </>,
    <>
      <b className="font-semibold">{others.map((o) => o.name).join(" & ")}</b> {n === 1 ? "is" : "are"} here too
    </>,
  ];
  const line = lines[(count - 1) % lines.length];

  return (
    <AnimatePresence>
      {show && count > 0 && (
        <motion.button
          key={count}
          type="button"
          onClick={onOpen}
          className="absolute bottom-[calc(100%+14px)] left-0 z-10 flex w-max max-w-[min(320px,calc(100vw-112px))] origin-bottom-left items-center gap-2 rounded-[18px] bg-cream py-2 pl-2.5 pr-3.5 text-left text-[12.5px] leading-snug text-ink shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.8 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: [10, -4, 0], scale: [0.8, 1.04, 1] }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.92, transition: { duration: 0.25 } }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <span className="relative grid size-5 shrink-0 place-items-center rounded-full bg-ember text-ink">
            {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-50" />}
            <svg viewBox="0 0 24 24" className="relative size-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m6 15 6-6 6 6" />
            </svg>
          </span>
          <span>{line}</span>
          {/* Pointer down to the button */}
          <span aria-hidden className="absolute -bottom-[5px] left-[22px] size-3 rotate-45 rounded-[2px] bg-cream" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/** Label above the price: flips between the tier and "+2 more" every few seconds. */
export function FlipLabel({ a, b, active }: { a: React.ReactNode; b: React.ReactNode; active: boolean }) {
  const reduce = useReducedMotion();
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    if (!active || reduce) return;
    const t = setInterval(() => setFlip((f) => !f), 3200);
    return () => clearInterval(t);
  }, [active, reduce]);
  const showB = flip && active;
  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={showB ? "b" : "a"}
          className="block truncate"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {showB ? b : a}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
