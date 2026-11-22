"use client";

import { AnimatePresence, motion, useDragControls, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { TIERS, type SampleSite } from "@/data/samples";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { CarouselDots, useCarouselIndex } from "@/components/ui/CarouselDots";
import { NUMBER_WORDS, gains, newTabClick, nicheWord, priceDelta, rupees, sampleHref } from "./family";
import { EASE, SitePreview, TierPill, tierDot } from "./parts";

type Props = {
  open: boolean;
  current: SampleSite;
  family: SampleSite[];
  seen: string[];
  onClose: () => void;
  onGo: (to: SampleSite, from: HTMLElement | null) => void;
};

/**
 * "Same business, three budgets." The other designs in this niche on a price ladder,
 * each with what it adds (or saves) compared with the one being viewed.
 * Panel above the demo bar on larger screens, swipe-down bottom sheet on phones.
 */
export function SiblingsTray({ open, current, family, seen, onClose, onGo }: Props) {
  const reduce = useReducedMotion();
  const drag = useDragControls();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const word = nicheWord(current);
  const n = family.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="tray" className="fixed inset-0 z-[75] font-sans" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="siblings-title"
            tabIndex={-1}
            data-lenis-prevent
            drag="y"
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.7 }}
            onDragEnd={(_, info) => (info.offset.y > 110 || info.velocity.y > 600) && onClose()}
            initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6 }}
            animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6, transition: { duration: 0.4, ease: [0.7, 0, 0.84, 0] } }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto rounded-t-[28px] border-t border-white/10 bg-ink/95 text-cream shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.8)] outline-none backdrop-blur-xl [scrollbar-width:none] sm:inset-x-3 sm:bottom-[96px] sm:mx-auto sm:max-h-[calc(100svh-120px)] sm:max-w-[760px] sm:rounded-[28px] sm:border"
            style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0px)" }}
          >
            {/* Grab area: drag down to close on phones */}
            <div onPointerDown={(e) => drag.start(e)} className="touch-none px-5 pt-2.5 sm:cursor-default sm:px-7 sm:pt-6">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                    {word} designs · {n} tiers
                  </p>
                  <h2 id="siblings-title" className="mt-1.5 text-[22px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[26px]">
                    Same business, <span className="font-serif text-[1.15em] italic">{NUMBER_WORDS[n] ?? n} budgets.</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="-mr-1 grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-cream/60 transition-colors hover:border-white/30 hover:text-cream"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </div>

            <Ladder current={current} family={family} seen={seen} />

            <Cards current={current} family={family} seen={seen} onGo={onGo} />

            <p className="mx-5 mt-1 border-t border-white/10 py-4 text-[12px] leading-relaxed text-cream/45 sm:mx-7 sm:py-5">
              Every design is customised with your name, logo, photos and colours. Free hosting included.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────── Price ladder: one stop per design, aligned with the cards below on larger screens ───────── */

function Ladder({ current, family, seen }: { current: SampleSite; family: SampleSite[]; seen: string[] }) {
  const reduce = useReducedMotion();
  const ci = family.findIndex((f) => f.slug === current.slug);
  const n = family.length;
  // Line runs between the centres of the first and last column
  const inset = `${50 / n}%`;
  return (
    <div className="relative mx-5 mt-5 sm:mx-7 sm:mt-6">
      <div className="absolute top-[7px] h-px bg-white/10" style={{ left: inset, right: inset }} />
      <motion.div
        className="absolute top-[7px] h-px origin-left"
        style={{ left: inset, right: inset, background: `linear-gradient(90deg, ${family.map(tierDot).join(", ")})` }}
        initial={{ scaleX: reduce ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.25 }}
      />
      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {family.map((f, i) => {
          const here = i === ci;
          const was = !here && seen.includes(f.slug);
          return (
            <motion.li
              key={f.slug}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.12 }}
            >
              <span className="relative grid size-[15px] place-items-center">
                {here && !reduce && <span className="absolute inset-[-5px] animate-ping rounded-full opacity-40" style={{ background: tierDot(f) }} />}
                <span
                  className={`relative grid place-items-center rounded-full ring-4 ring-ink ${here ? "size-[15px]" : "size-[11px]"}`}
                  style={{ background: here || was ? tierDot(f) : "#2A2622", boxShadow: here ? `0 0 18px ${tierDot(f)}` : undefined }}
                >
                  {was && <CheckIcon className="size-2 text-ink" />}
                </span>
              </span>
              <span className="mt-2 font-serif text-[19px] leading-none sm:text-[22px]">{TIERS[f.tier].price}</span>
              <span className={`mt-1 font-mono text-[9px] uppercase tracking-[0.14em] ${here ? "text-ember" : "text-cream/40"}`}>
                {here ? "You're here" : was ? "Seen" : f.tier}
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/* ───────── Design cards: swipe on phones, side by side from `sm` ───────── */

function Cards({ current, family, seen, onGo }: { current: SampleSite; family: SampleSite[]; seen: string[]; onGo: Props["onGo"] }) {
  const [trackRef, active] = useCarouselIndex();
  const trackEl = useRef<HTMLDivElement | null>(null);
  const ci = family.findIndex((f) => f.slug === current.slug);

  // Phones: start with the next design peeking in, not the one already on screen
  useLayoutEffect(() => {
    const el = trackEl.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const target = el.children[Math.min(ci + 1, family.length - 1)] as HTMLElement | undefined;
    if (target) el.scrollLeft = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
  }, [ci, family.length]);

  return (
    <div className="mt-5 sm:mt-6">
      <div
        ref={(el) => {
          trackEl.current = el;
          trackRef(el);
        }}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] sm:grid sm:overflow-visible sm:px-7"
        style={{ gridTemplateColumns: `repeat(${family.length}, minmax(0, 1fr))` }}
      >
        {family.map((f, i) => (
          <Card key={f.slug} s={f} current={current} seen={seen.includes(f.slug)} index={i} onGo={onGo} />
        ))}
      </div>
      <div className="px-5 sm:hidden">
        <CarouselDots count={family.length} index={active} colors={family.map(tierDot)} hint="Swipe to compare" className="mt-3" />
      </div>
    </div>
  );
}

function Card({ s, current, seen, index, onGo }: { s: SampleSite; current: SampleSite; seen: boolean; index: number; onGo: Props["onGo"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const here = s.slug === current.slug;
  const delta = priceDelta(current, s);
  const tier = TIERS[s.tier];
  const extras = gains(s).slice(0, 2);

  const body = (
    <>
      <SitePreview ref={ref} s={s} sizes="(min-width: 640px) 240px, 76vw">
        <TierPill s={s} className="absolute left-2.5 top-2.5 shadow-lg" />
        {here ? (
          <span className="absolute inset-0 grid place-items-center bg-ink/55 backdrop-blur-[1px]">
            <span className="flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-[11px] font-semibold text-ink">
              <span className="size-1.5 rounded-full bg-ember" /> Viewing now
            </span>
          </span>
        ) : (
          <span className="absolute inset-0 hidden place-items-center bg-ink/0 opacity-0 transition-all duration-500 group-hover:bg-ink/40 group-hover:opacity-100 sm:grid">
            <span className="flex translate-y-2 items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-[11px] font-semibold text-ink transition-transform duration-500 group-hover:translate-y-0">
              Open live demo <ArrowUpRightIcon className="size-3" />
            </span>
          </span>
        )}
        {seen && !here && (
          <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-ink/80 px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.12em] text-cream/80 backdrop-blur">
            <CheckIcon className="size-2.5 text-ember" /> Seen
          </span>
        )}
      </SitePreview>

      <div className="px-1 pb-1 pt-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-[16px] font-medium tracking-[-0.02em]">{s.name}</h3>
          <span className="shrink-0 font-serif text-[20px] leading-none">{tier.price}</span>
        </div>
        <p className="mt-1 flex items-center justify-between gap-2 text-[12px] text-cream/50">
          <span className="truncate">{s.kind}</span>
          {!here && (
            <span className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] ${delta > 0 ? "text-ember" : "text-wa"}`}>
              {delta > 0 ? `+${rupees(delta)}` : `Save ${rupees(delta)}`}
            </span>
          )}
        </p>
        <ul className="mt-3 flex flex-col gap-1.5 border-t border-white/10 pt-3 text-[12.5px] text-cream/70">
          <li className="flex items-start gap-2">
            <CheckIcon className="mt-[3px] size-3 shrink-0 text-ember" />
            <span>
              {tier.pages} · live in {tier.days} days
            </span>
          </li>
          {extras.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <CheckIcon className="mt-[3px] size-3 shrink-0 text-ember" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <span
          className={`mt-4 flex h-10 items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold transition-colors ${
            here ? "border border-white/10 text-cream/45" : "bg-cream text-ink group-hover:bg-ember"
          }`}
        >
          {here ? "You're viewing this" : "Open live demo"}
          {!here && <ArrowUpRightIcon className="size-3.5" />}
        </span>
      </div>
    </>
  );

  const cls = `group w-[78%] shrink-0 snap-center rounded-[22px] border p-2 text-left transition-colors duration-500 sm:w-auto ${
    here ? "border-ember/40 bg-white/[0.02]" : "border-white/10 bg-ink-2 hover:border-white/25"
  }`;

  const anim = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay: 0.2 + index * 0.08 },
  };

  return here ? (
    <motion.div {...anim} className={cls} aria-current="page">
      {body}
    </motion.div>
  ) : (
    <motion.a
      {...anim}
      href={sampleHref(s)}
      onClick={(e) => {
        if (newTabClick(e)) return; // let ctrl/cmd-click open a new tab
        e.preventDefault();
        onGo(s, ref.current);
      }}
      className={cls}
      aria-label={`Open the ${s.name} live demo, ${s.tier} ${tier.price}`}
    >
      {body}
    </motion.a>
  );
}
