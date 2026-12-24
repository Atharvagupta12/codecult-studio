import type { Heading, ServiceDef, Tile } from "@/data/services/types";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceIcon } from "../ui/service-icons";
import { BeforeAfter } from "../video/BeforeAfter";

/* Static sections of the service template (no client state of their own). */

const SECTION = "relative scroll-mt-10 px-5 py-16 sm:px-8 sm:py-24";

export function Problem({ index, data }: { index: string; data: NonNullable<ServiceDef["problem"]> }) {
  return (
    <section className={SECTION}>
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index={index} label={data.label} title={data.title} italic={data.italic} intro={data.intro} align="split" />
        <ol className="mt-10 grid gap-3 sm:mt-14 md:grid-cols-3 md:gap-4">
          {data.points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="relative overflow-hidden rounded-[24px] border border-line bg-ink-2 p-6 sm:rounded-[28px] sm:p-8">
              <span aria-hidden className="absolute -right-2 -top-6 select-none font-serif text-[130px] italic leading-none text-cream/[0.04]">
                0{i + 1}
              </span>
              <span className="grid size-9 place-items-center rounded-full border border-ember/40 text-ember">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </span>
              <h3 className="mt-6 text-[22px] font-medium tracking-[-0.03em] sm:text-[26px]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cream/60 sm:text-[16px]">{p.text}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 text-center sm:mt-14">
          <p className="mx-auto max-w-[30ch] font-serif text-[clamp(1.8rem,3.6vw,3rem)] italic leading-[1.1] text-cream">{data.close}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Tiles({ index, data, id }: { index: string; data: Heading & { items: Tile[] }; id?: string }) {
  const five = data.items.length === 5;
  return (
    <section id={id} className={SECTION}>
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index={index} label={data.label} title={data.title} italic={data.italic} intro={data.intro} align={data.intro ? "split" : "left"} />
        <ul className={`mt-10 grid gap-3 sm:mt-14 sm:gap-4 ${five ? "grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {data.items.map((t, i) => (
            <Reveal
              as="li"
              key={t.title}
              delay={(i % 3) * 0.06}
              className={`group rounded-[22px] border border-line bg-ink-2 transition-colors duration-500 hover:border-cream/20 sm:rounded-[28px] ${five ? "p-5 sm:p-6" : "p-6 sm:p-8"} ${
                five && i === 4 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="grid size-11 place-items-center rounded-2xl border border-line bg-ink text-ember transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                <ServiceIcon name={t.icon} className="size-5" />
              </span>
              <h3 className={`font-medium tracking-[-0.03em] ${five ? "mt-5 text-[18px] sm:text-[20px]" : "mt-6 text-[22px] sm:text-[24px]"}`}>{t.title}</h3>
              <p className={`mt-2 leading-relaxed text-cream/60 ${five ? "text-[14px]" : "text-[15px] sm:text-[16px]"}`}>{t.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const CHANGES = ["Cut & pacing", "Colour grade", "Captions & text", "Motion & transitions"];

export function Compare({ index, data }: { index: string; data: NonNullable<ServiceDef["compare"]> }) {
  return (
    <section className={`${SECTION} overflow-hidden`}>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[700px] -translate-x-1/2 rounded-full bg-ember/[0.08] blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading index={index} label={data.label} title={data.title} italic={data.italic} intro={data.intro} />
          <Reveal delay={0.15}>
            <ul className="flex flex-wrap gap-2">
              {CHANGES.map((c) => (
                <li key={c} className="rounded-full border border-line px-4 py-2 text-[14px] text-cream/75">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-cream/45">{data.caption}</p>
          </Reveal>
        </div>
        <Reveal y={50} className="w-full lg:w-[380px]">
          <BeforeAfter raw={data.raw} edited={data.edited} rawPoster={data.rawPoster} editedPoster={data.editedPoster} title={data.title} />
        </Reveal>
      </div>
    </section>
  );
}
