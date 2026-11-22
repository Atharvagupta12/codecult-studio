"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { TIERS, type SampleSite } from "@/data/samples";
import { ArrowIcon, ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { gains, newTabClick, nextUp, nicheWord, priceDelta, rupees, sampleHref } from "./family";
import { EASE, SitePreview, TierPill, tierDot } from "./parts";

type Props = {
  current: SampleSite;
  family: SampleSite[];
  seen: string[];
  onGo: (to: SampleSite, from: HTMLElement | null) => void;
  onCompare: () => void;
  onNear: () => void;
};

/**
 * After the sample's own footer: the next design in the same niche, waiting like
 * the next episode. Goes up a tier first, then back down; skips designs already seen.
 */
export function UpNext({ current, family, seen, onGo, onCompare, onNear }: Props) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const next = nextUp(current, family, seen);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const previewY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, 0]);
  const previewRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [4, 0]);
  if (!next) return null;

  const delta = priceDelta(current, next);
  const cheaper = delta < 0;
  const tier = TIERS[next.tier];
  const word = nicheWord(current);
  const others = family.filter((f) => f.slug !== current.slug && f.slug !== next.slug);
  const seenAll = family.every((f) => f.slug === current.slug || seen.includes(f.slug));
  const seenCount = family.filter((f) => f.slug === current.slug || seen.includes(f.slug)).length;

  const go = (e: React.MouseEvent) => {
    if (newTabClick(e)) return;
    e.preventDefault();
    onGo(next, previewRef.current);
  };

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10% 0px" },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    // The sample's own colour behind the rounded top, so the section reads as a sheet sliding up under the site
    <div style={{ background: current.bg }} className="font-sans">
      <motion.section
        ref={sectionRef}
        aria-label={`Next ${word} design`}
        onViewportEnter={onNear}
        viewport={{ margin: "0px 0px 600px 0px", once: true }}
        className="relative overflow-hidden rounded-t-[32px] bg-ink px-5 pb-36 pt-12 text-cream sm:rounded-t-[48px] sm:px-10 sm:pb-40 sm:pt-16"
      >
        {/* Ghost word */}
        <div aria-hidden className="pointer-events-none absolute -right-[4vw] top-0 select-none font-serif text-[30vw] italic leading-[0.8] text-cream/[0.03] lg:text-[22vw]">
          next
        </div>
        {/* Glow in the next site's accent */}
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 size-[520px] rounded-full opacity-25 blur-[120px]" style={{ background: tierDot(next) }} />

        <div className="relative mx-auto max-w-[1280px]">
          {/* Top row: progress through this niche */}
          <motion.div {...reveal()} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/50 sm:text-[11px]">
              <span className="text-ember">Up next</span> · {word} designs
            </p>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                {family.map((f) => {
                  const done = f.slug === current.slug || seen.includes(f.slug);
                  return (
                    <span
                      key={f.slug}
                      title={`${f.name} · ${f.tier}`}
                      className={`h-1.5 rounded-full transition-all duration-700 ${f.slug === next.slug ? "w-7" : "w-1.5"}`}
                      style={{ background: done || f.slug === next.slug ? tierDot(f) : "rgba(243,238,230,0.15)", opacity: f.slug === next.slug ? 0.9 : 1 }}
                    />
                  );
                })}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45">
                {seenCount} of {family.length} seen
              </span>
            </div>
          </motion.div>

          <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Copy */}
            <div className="order-2 lg:order-1">
              <motion.p {...reveal(0.05)} className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">
                {seenAll ? `Take another look` : cheaper ? `Same feel, smaller budget` : `One step up`}
              </motion.p>

              {/* Name set in the next site's own typeface */}
              <div className="mt-3 overflow-hidden pb-[0.1em]">
                <motion.h2
                  initial={{ y: reduce ? 0 : "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1, ease: EASE, delay: 0.1 }}
                  className={`text-[clamp(52px,11vw,112px)] leading-[0.9] ${next.uppercase ? "uppercase" : "tracking-[-0.04em]"} ${next.fontClass}`}
                  style={{ fontWeight: next.weight ?? (next.uppercase ? 400 : 700), fontSynthesis: "none" }}
                >
                  {next.name}
                </motion.h2>
              </div>
              <motion.p {...reveal(0.15)} className="mt-3 text-[15px] text-cream/55 sm:text-[16px]">
                {next.kind} · {next.style}
              </motion.p>

              <motion.div {...reveal(0.2)} className="mt-7 flex flex-wrap items-end gap-x-4 gap-y-2 border-t border-white/10 pt-6">
                <span className="font-serif text-[52px] leading-[0.8] tracking-[-0.02em]">{tier.price}</span>
                <span className="flex flex-col gap-1.5 pb-0.5">
                  <TierPill s={next} className="w-fit" />
                  <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${cheaper ? "text-wa" : "text-cream/50"}`}>
                    {cheaper ? `${rupees(delta)} less than ${current.name}` : `+${rupees(delta)} over ${current.name}`}
                  </span>
                </span>
              </motion.div>

              <motion.ul {...reveal(0.25)} className="mt-6 grid gap-2.5 text-[14.5px] text-cream/75 sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <CheckIcon className="mt-[4px] size-3.5 shrink-0 text-ember" />
                  {tier.pages} · live in {tier.days} days
                </li>
                {gains(next).map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckIcon className="mt-[4px] size-3.5 shrink-0 text-ember" />
                    {h}
                  </li>
                ))}
              </motion.ul>

              <motion.div {...reveal(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={sampleHref(next)}
                  onClick={go}
                  className="group/btn relative flex h-14 items-center gap-3 overflow-hidden rounded-full bg-cream pl-6 pr-1.5 text-[15px] font-semibold text-ink"
                >
                  <span className="relative z-10">Open {next.name}</span>
                  <span className="relative z-10 grid size-11 place-items-center rounded-full bg-ink text-cream transition-transform duration-500 group-hover/btn:-rotate-45">
                    <ArrowIcon className="size-4" />
                  </span>
                  <span className="absolute inset-0 origin-left scale-x-0 bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/btn:scale-x-100" />
                </a>
                <button
                  type="button"
                  onClick={onCompare}
                  className="flex h-14 items-center gap-2 rounded-full border border-white/15 px-5 text-[14px] font-medium text-cream transition-colors hover:border-white/35"
                >
                  Compare all {family.length}
                </button>
              </motion.div>

              {others.length > 0 && (
                <motion.p {...reveal(0.35)} className="mt-6 text-[13px] text-cream/45">
                  or{" "}
                  {others.map((o, i) => (
                    <span key={o.slug}>
                      {i > 0 && " · "}
                      <a
                        href={sampleHref(o)}
                        onClick={(e) => {
                          if (newTabClick(e)) return;
                          e.preventDefault();
                          onGo(o, null);
                        }}
                        className="text-cream/75 underline decoration-white/20 underline-offset-4 transition-colors hover:text-cream hover:decoration-ember"
                      >
                        {o.name}
                      </a>{" "}
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
                        {o.tier} {TIERS[o.tier].price}
                      </span>
                    </span>
                  ))}
                </motion.p>
              )}
            </div>

            {/* Big live preview */}
            <motion.div style={{ y: previewY, rotate: previewRotate }} className="order-1 lg:order-2">
              <a href={sampleHref(next)} onClick={go} aria-label={`Open the ${next.name} live demo`} className="group block">
                <div className="rounded-[26px] border border-white/10 bg-ink-2 p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] transition-colors duration-500 group-hover:border-white/25 sm:p-2.5">
                  <SitePreview ref={previewRef} s={next} sizes="(min-width: 1024px) 680px, 92vw" className="rounded-[18px]">
                    <TierPill s={next} className="absolute left-3 top-3 shadow-lg" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35">
                      <span className="flex translate-y-3 items-center gap-2 rounded-full bg-cream px-4 py-2 text-[13px] font-semibold text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        Open live demo <ArrowUpRightIcon className="size-3.5" />
                      </span>
                    </span>
                    <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream backdrop-blur lg:hidden">
                      <span className="size-1.5 animate-pulse rounded-full bg-wa" /> Live demo
                    </span>
                  </SitePreview>
                </div>
              </a>
            </motion.div>
          </div>

          <motion.div {...reveal(0.1)} className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-cream/45 sm:mt-20 sm:flex-row sm:items-center">
            <p>Every design is customised with your name, logo, photos and colours.</p>
            <Link href="/#work" className="group inline-flex items-center gap-2 font-medium text-cream/80 transition-colors hover:text-cream">
              See every niche
              <ArrowIcon className="size-3.5 text-ember transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
