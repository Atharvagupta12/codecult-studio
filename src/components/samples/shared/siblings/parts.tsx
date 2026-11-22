"use client";

import { motion, useReducedMotion } from "motion/react";
import type { SampleSite } from "@/data/samples";
import { TIER_STYLE } from "@/components/sections/Work";
import { DesktopPreview } from "@/components/hero/NichePreview";
import { ScaledFrame } from "@/components/hero/ScaledFrame";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** A tiny abstract "website" in a sample's own colours: logo bar, headline, arch photo. */
export function MiniSite({ s, className = "" }: { s: SampleSite; className?: string }) {
  return (
    <span aria-hidden className={`relative block overflow-hidden rounded-[3px] ring-1 ring-white/15 ${className}`} style={{ background: s.bg }}>
      <span className="absolute left-[12%] top-[16%] h-[9%] w-[26%] rounded-full" style={{ background: s.fg, opacity: 0.55 }} />
      <span className="absolute left-[12%] top-[40%] h-[13%] w-[42%] rounded-full" style={{ background: s.fg }} />
      <span className="absolute left-[12%] top-[60%] h-[13%] w-[30%] rounded-full" style={{ background: s.accent === s.bg ? s.fg : s.accent }} />
      <span className="absolute bottom-0 right-[10%] top-[30%] w-[28%] rounded-t-full" style={{ background: s.accent === s.fg ? s.fg : s.accent, opacity: 0.45 }} />
    </span>
  );
}

/**
 * The other designs, stacked like cards in a hand. Spreads on hover,
 * and "deals" once shortly after the bar appears to hint that it's tappable.
 */
export function SwatchFan({ others, open, nudge }: { others: SampleSite[]; open: boolean; nudge: number }) {
  const reduce = useReducedMotion();
  const n = others.length;
  return (
    <span className="relative mr-1 block h-6 w-7.5 shrink-0">
      {others.map((s, i) => {
        const spread = n > 1 ? (i - (n - 1) / 2) * (2 / (n - 1)) : 0; // -1 … 1
        return (
          // Outer layer: the "deal" on each nudge. Inner layer: resting vs open.
          <motion.span
            key={`${s.slug}-${nudge}`}
            className="absolute left-0.75 top-0.75 block"
            style={{ zIndex: i }}
            animate={nudge && !reduce ? { rotate: [0, spread * 16, 0], x: [0, spread * 7, 0], y: [0, -6, 0] } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.06, times: [0, 0.45, 1] }}
          >
            <motion.span
              className="block"
              initial={false}
              animate={open && !reduce ? { rotate: spread * 16, x: spread * 6, y: -3 } : { rotate: spread * 7, x: spread * 2, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              <MiniSite s={s} className="h-4.5 w-6 shadow-[0_4px_10px_-2px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:-translate-y-0.5" />
            </motion.span>
          </motion.span>
        );
      })}
      <motion.span
        key={`badge-${nudge}`}
        className="absolute -right-1.5 -top-1.5 z-10 grid h-3.75 min-w-3.75 place-items-center rounded-full bg-ember px-0.75 font-mono text-[9px] font-bold leading-none text-ink ring-2 ring-ink"
        animate={nudge && !reduce ? { scale: [1, 1.45, 1] } : undefined}
        transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
      >
        +{n}
      </motion.span>
    </span>
  );
}

export function TierPill({ s, className = "" }: { s: SampleSite; className?: string }) {
  return (
    <span className={`rounded-full px-2.5 py-[3px] font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${TIER_STYLE[s.tier].pill} ${className}`}>{s.tier}</span>
  );
}

export const tierDot = (s: SampleSite) => TIER_STYLE[s.tier].dot;

/** A sample's homepage in a slim browser frame. The ref marks where the "door" transition starts. */
export function SitePreview({
  s,
  sizes,
  className = "",
  children,
  ref,
}: {
  s: SampleSite;
  sizes: string;
  className?: string;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[16px] bg-[#1C1916] ring-1 ring-white/10 ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="flex gap-1">
          <span className="size-[6px] rounded-full bg-white/15" />
          <span className="size-[6px] rounded-full bg-white/15" />
          <span className="size-[6px] rounded-full bg-white/15" />
        </span>
        <span className="mx-auto truncate font-mono text-[9px] text-white/40">{s.domain}</span>
        <span className="w-5" />
      </div>
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
          <ScaledFrame baseWidth={1280} baseHeight={800}>
            <DesktopPreview s={s} sizes={sizes} />
          </ScaledFrame>
        </div>
        {children}
      </div>
    </div>
  );
}
