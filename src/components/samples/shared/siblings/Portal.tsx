"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { TIERS, type SampleSite } from "@/data/samples";
import { EASE } from "./parts";

export type PortalState = { to: SampleSite; rect: DOMRect | null } | null;

/**
 * The "door": the tapped preview grows to fill the screen in the next site's own
 * colours and type, then the next sample loads underneath it. This component lives
 * in the old sample, so it disappears the moment the new one is on screen.
 */
export function PortalOverlay({ state }: { state: PortalState }) {
  const reduce = useReducedMotion();
  if (!state) return null;
  const { to, rect } = state;
  const tier = TIERS[to.tier];

  const vw = typeof window !== "undefined" ? window.innerWidth : 0;
  const vh = typeof window !== "undefined" ? window.innerHeight : 0;
  const from = rect
    ? `inset(${rect.top}px ${Math.max(0, vw - rect.right)}px ${Math.max(0, vh - rect.bottom)}px ${rect.left}px round 18px)`
    : `inset(45% 30% 45% 30% round 24px)`;

  return (
    <motion.div
      aria-live="polite"
      className="fixed inset-0 z-[90] overflow-hidden"
      style={{ background: to.bg, color: to.fg }}
      initial={reduce ? { opacity: 0 } : { clipPath: from }}
      animate={reduce ? { opacity: 1 } : { clipPath: "inset(0px 0px 0px 0px round 0px)" }}
      transition={{ duration: reduce ? 0.25 : 0.75, ease: EASE }}
    >
      {/* The new site's photo, softly behind its name */}
      <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 0.32, scale: 1 }} transition={{ duration: 1.4, ease: EASE }}>
        <Image src={to.image} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: to.imagePosition }} />
      </motion.div>
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at center, ${to.bg}E6 0%, ${to.bg}B3 45%, ${to.bg} 100%)` }} />

      <div className="relative grid h-full place-items-center px-6 text-center">
        <div>
          <motion.p
            className="font-mono text-[10px] uppercase tracking-[0.24em] sm:text-[11px]"
            style={{ color: to.accent === to.bg ? to.fg : to.accent }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          >
            Opening live demo
          </motion.p>
          <div className="overflow-hidden pb-[0.08em]">
            <motion.h2
              className={`mt-3 text-[clamp(52px,12vw,150px)] leading-[0.92] ${to.uppercase ? "uppercase" : "tracking-[-0.04em]"} ${to.fontClass}`}
              style={{ fontWeight: to.weight ?? (to.uppercase ? 400 : 700) }}
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            >
              {to.name}
            </motion.h2>
          </div>
          <motion.p
            className="mt-4 text-[14px] opacity-70 sm:text-[15px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {to.kind} · {to.tier} {tier.price}
          </motion.p>
          {/* Loading line */}
          <div className="mx-auto mt-8 h-px w-40 overflow-hidden" style={{ background: `${to.fg}26` }}>
            <motion.div
              className="h-full w-1/2"
              style={{ background: to.accent === to.bg ? to.fg : to.accent }}
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity, delay: 0.4 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
