"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { ServiceDef } from "@/data/services/types";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Process / "our system" timeline: sticky heading, steps on a rail that fills as you scroll (same as the home "How it works"). */
export function Steps({ index, data }: { index: string; data: ServiceDef["steps"] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="how" className="relative scroll-mt-10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading index={index} label={data.label} title={data.title} italic={data.italic} intro={data.intro} />
        </div>

        <ol ref={listRef} className="relative flex flex-col gap-3 pl-9 sm:gap-4 sm:pl-14">
          <span aria-hidden className="absolute bottom-6 left-[11px] top-6 w-px bg-line sm:left-[15px]" />
          <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-6 left-[11px] top-6 w-px origin-top bg-ember sm:left-[15px]" />

          {data.items.map((s, i) => {
            const n = String(i + 1).padStart(2, "0");
            return (
              <Reveal as="li" key={s.title} delay={i * 0.05} className="relative">
                <span className="absolute -left-9 top-6 grid size-6 place-items-center rounded-full border border-ember bg-ink sm:-left-14 sm:size-8">
                  <span className="size-2 rounded-full bg-ember" />
                </span>
                <div className="group relative overflow-hidden rounded-[22px] border border-line bg-ink-2 p-5 transition-colors duration-500 hover:border-cream/20 sm:rounded-[28px] sm:p-9">
                  <span aria-hidden className="absolute -right-2 -top-6 hidden select-none font-serif text-[150px] italic leading-none text-cream/[0.04] transition-colors duration-500 group-hover:text-ember/10 sm:block">
                    {n}
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">
                    Step {n}
                    {s.when ? ` · ${s.when}` : ""}
                  </p>
                  <h3 className="mt-2 text-[24px] font-medium tracking-[-0.03em] sm:mt-3 sm:text-[34px]">{s.title}</h3>
                  <p className="mt-2 max-w-[36rem] text-[15px] leading-relaxed text-cream/60 sm:mt-3 sm:text-[16px]">{s.text}</p>
                  {s.points && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="rounded-full border border-line bg-ink/60 px-3 py-1.5 text-[13px] text-cream/75">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
