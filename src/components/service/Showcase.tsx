"use client";

import type { ServiceDef } from "@/data/services/types";
import { CarouselDots, useCarouselIndex } from "../ui/CarouselDots";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ReelPlayer } from "../video/ReelPlayer";

/** Vertical reel cards: swipe on phones, 4-up grid on desktop. */
export function Showcase({ index, data }: { index: string; data: ServiceDef["showcase"] }) {
  const [trackRef, active] = useCarouselIndex();
  // Slots still waiting for a video only show in development
  const items = data.items.filter((i) => i.video || process.env.NODE_ENV !== "production");
  return (
    <section id="work" className="relative scroll-mt-10 px-5 py-16 sm:px-8 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-16 select-none overflow-hidden text-center font-serif text-[22vw] italic leading-none text-cream/[0.025]">
        reels
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHeading index={index} label={data.label} title={data.title} italic={data.italic} intro={data.intro} align="split" />

        <div
          ref={trackRef}
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:mt-14 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {items.map((it, i) => (
            <Reveal key={it.id} delay={i * 0.08} className="w-[72%] shrink-0 snap-center sm:w-[42%] lg:w-auto">
              <figure className="group">
                <div className="relative overflow-hidden rounded-[22px] border border-line sm:rounded-[26px]">
                  <ReelPlayer src={it.video} poster={it.poster} title={it.title} type={it.type} tint={it.tint} landscape={it.landscape} posterAt={it.posterAt} />
                  {it.badge && (
                    <span
                      className={`pointer-events-none absolute right-3 top-3 z-30 rounded-full px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${
                        it.badge === "Client work" ? "bg-wa text-ink" : it.badge === "CodeCult work" ? "bg-ember text-ink" : "bg-ink/80 text-cream backdrop-blur"
                      }`}
                    >
                      {it.badge}
                    </span>
                  )}
                </div>
                <figcaption className="px-1 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ember">{it.type}</p>
                  <p className="mt-1 text-[20px] font-medium tracking-[-0.03em]">{it.title}</p>
                  <p className="mt-1 text-[14px] leading-snug text-cream/55">{it.line}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <CarouselDots count={items.length} index={active} hint="Swipe reels" className="mt-2" />

        {data.note && <p className="mt-8 max-w-[44rem] border-l-2 border-ember/60 pl-4 text-[14px] leading-relaxed text-cream/50">{data.note}</p>}
      </div>
    </section>
  );
}
