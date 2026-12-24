"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import type { ServiceDef } from "@/data/services/types";
import { serviceWaLink } from "@/lib/service-links";
import { CheckIcon } from "../ui/icons";
import { ReelPlayer } from "../video/ReelPlayer";
import { GhostButton, WaButton } from "./parts";
import { CalendarMock, ShotList } from "./visuals";

const EASE = [0.16, 1, 0.3, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

export function ServiceHero({ s }: { s: ServiceDef }) {
  const h = s.hero;
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-36">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "radial-gradient(55% 50% at 80% 40%, rgb(255 90 31 / 0.22) 0%, transparent 70%), radial-gradient(40% 40% at 5% 100%, rgb(255 90 31 / 0.10) 0%, transparent 70%)" }} />
        <div className="bg-rules absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Copy */}
        <div className="relative z-10 flex flex-col items-start">
          <motion.nav aria-label="Breadcrumb" {...rise(0)}>
            <ol className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/45">
              <li>
                <Link href="/" className="hover:text-cream">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/services" className="hover:text-cream">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream/70">
                {s.short}
              </li>
            </ol>
          </motion.nav>

          <motion.span
            {...rise(0.05)}
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-cream/[0.04] py-1.5 pl-2 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/70 backdrop-blur"
          >
            <span className="relative flex size-2.5 items-center justify-center">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-wa/60 motion-reduce:animate-none" />
              <span className="relative size-1.5 rounded-full bg-wa" />
            </span>
            {h.eyebrow}
          </motion.span>

          <h1 className="mt-6 text-[clamp(3rem,7.4vw,7.2rem)] font-medium leading-[0.92] tracking-[-0.055em]">
            <motion.span className="block" {...rise(0.1)}>
              {h.title}
            </motion.span>
            <motion.span className="block font-serif font-normal italic tracking-[-0.02em] text-ember" {...rise(0.2)}>
              {h.italic}
            </motion.span>
          </h1>

          <motion.p {...rise(0.3)} className="mt-6 max-w-[36rem] text-[16px] leading-[1.6] text-cream/65 sm:mt-8 sm:text-[19px]">
            {h.sub}
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row">
            <WaButton href={serviceWaLink(s)} where="hero" className="w-full sm:w-auto">
              {h.primary}
            </WaButton>
            <GhostButton href={h.secondary.href} name={`${h.secondary.label} · hero`}>
              {h.secondary.label}
            </GhostButton>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          {h.visual === "showreel" ? <Showreel s={s} /> : <Calendar />}
        </motion.div>
      </div>

      {/* Proof strip */}
      <motion.div {...rise(0.6)} className="mx-auto mt-14 w-full max-w-[1400px] px-5 pb-6 sm:px-8 lg:mt-16">
        <dl className="grid grid-cols-2 border-t border-line pt-3 sm:pt-6 md:grid-cols-4">
          {h.proof.map(([k, v], i) => (
            <div key={v} className={`flex flex-col gap-1 py-3 md:px-6 ${i > 0 ? "md:border-l md:border-line" : "md:pl-0"} ${i % 2 ? "pl-5" : ""}`}>
              <dt className="order-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/45">{v}</dt>
              <dd className="font-serif text-[26px] leading-none sm:text-[36px]">{k}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

function Float({ children, className, delay = 0, y = 8 }: { children: React.ReactNode; className: string; delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div animate={reduce ? undefined : { y: [0, -y, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }} className={className}>
      {children}
    </motion.div>
  );
}

function Showreel({ s }: { s: ServiceDef }) {
  const item = s.showcase.items.find((i) => i.id === s.hero.reel) ?? s.showcase.items[0];
  return (
    <div className="relative mx-auto w-[min(300px,74vw)] sm:w-[320px]">
      <div className="rounded-[2.6rem] bg-[#050505] p-[7px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)] ring-1 ring-cream/15">
        <div className="relative overflow-hidden rounded-[2.2rem]">
          <span aria-hidden className="absolute left-1/2 top-2 z-30 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
          <ReelPlayer src={item.video} poster={item.poster} title={item.title} type={item.type} tint={item.tint} landscape={item.landscape} posterAt={item.posterAt} eager />
        </div>
      </div>
      {["Colour grade", "Captions", "Sound design"].map((t, i) => (
        <Float
          key={t}
          delay={i * 0.8}
          className={`absolute z-20 ${["-left-[18%] top-[14%]", "-right-[16%] top-[42%]", "-left-[12%] bottom-[16%]"][i]} hidden sm:block`}
        >
          <span className={`inline-flex items-center gap-2 rounded-full py-2 pl-2 pr-4 text-[13px] font-semibold shadow-2xl ${i === 1 ? "bg-ember text-ink" : "bg-cream text-ink"} ${i % 2 ? "rotate-[4deg]" : "-rotate-[4deg]"}`}>
            <span className="grid size-6 place-items-center rounded-full bg-ink text-ember">
              <CheckIcon className="size-3.5" />
            </span>
            {t}
          </span>
        </Float>
      ))}
    </div>
  );
}

function Calendar() {
  return (
    <div className="relative pb-24 sm:pb-16">
      <Float className="relative" y={6}>
        <CalendarMock />
      </Float>
      <Float className="absolute -bottom-2 left-0 z-10 sm:-left-8" delay={1} y={10}>
        <ShotList />
      </Float>
      <Float className="absolute -right-2 -top-6 z-10 sm:-right-6" delay={0.5} y={8}>
        <span className="inline-flex rotate-[4deg] items-center gap-2 rounded-full bg-cream py-2 pl-2 pr-4 text-[13px] font-semibold text-ink shadow-2xl">
          <span className="grid size-6 place-items-center rounded-full bg-ink text-ember">
            <CheckIcon className="size-3.5" />
          </span>
          Posted on schedule
        </span>
      </Float>
    </div>
  );
}
