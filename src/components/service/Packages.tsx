import type { Package, ServiceDef } from "@/data/services/types";
import { serviceWaLink } from "@/lib/service-links";
import { WA, waLink } from "@/lib/site";
import { cta } from "@/lib/track";
import { SnapCarousel } from "../ui/CarouselDots";
import { CountUp } from "../ui/CountUp";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "../ui/icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Pricing on a cream "paper" panel, like the home page pricing. Cards (packs) or one plan. */
export function Packages({ index, s }: { index: string; s: ServiceDef }) {
  const data = s.pricing;
  return (
    <section id="pricing" className="scroll-mt-6 px-3 sm:px-5">
      <div className="relative overflow-hidden rounded-[32px] bg-cream px-5 py-16 text-ink sm:rounded-[48px] sm:px-8 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-ember/15 blur-[120px]" />
        <div className="relative mx-auto max-w-[1300px]">
          <SectionHeading tone="light" index={index} label={data.label} title={data.title} italic={data.italic} intro={data.intro} align="split" />

          <div className="mt-10 sm:mt-14">
            {data.layout === "cards" ? (
              <SnapCarousel count={data.packages.length} tone="light" hint="Swipe packs" colors={["#0A0908", "#FF5A1F", "#0A0908"]} gridClass="lg:grid lg:grid-cols-3 lg:gap-5">
                {data.packages.map((p, i) => (
                  <Reveal key={p.id} delay={i * 0.1} className="h-full">
                    <PackCard s={s} p={p} i={i} />
                  </Reveal>
                ))}
              </SnapCarousel>
            ) : (
              <Reveal>
                <Plan s={s} p={data.packages[0]} included={data.included ?? []} />
              </Reveal>
            )}
          </div>

          {/* Notes */}
          <Reveal className="mt-8 flex flex-col gap-5 sm:mt-10 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap gap-2">
              {data.notes.map((n) => (
                <li key={n} className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[14px]">
                  <CheckIcon className="size-3.5 text-ember" />
                  {n}
                </li>
              ))}
            </ul>
            <a href={waLink(WA.question(`${s.name.toLowerCase()} pricing`))} target="_blank" rel="noopener" {...cta("pricing question", s.slug)} className="group inline-flex items-center gap-2 text-[15px] font-semibold">
              Questions about pricing? Ask on WhatsApp
              <ArrowIcon className="size-4 text-ember transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PackCard({ s, p, i }: { s: ServiceDef; p: Package; i: number }) {
  const f = p.featured;
  return (
    <article className={`relative flex h-full flex-col rounded-[24px] p-6 sm:rounded-[28px] sm:p-9 ${f ? "bg-ink text-cream shadow-[0_40px_80px_-30px_rgba(10,9,8,0.6)] lg:-my-4 lg:py-12" : "border border-ink/10 bg-white/60"}`}>
      <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${f ? "text-ember" : "text-ink/50"}`}>
        0{i + 1} · {p.name}
      </p>
      <CountUp to={p.amount} className="mt-5 block font-serif text-[60px] leading-[0.85] tracking-[-0.02em] sm:text-[80px]" />
      <p className={`mt-3 text-[14px] ${f ? "text-cream/55" : "text-ink/55"}`}>{p.detail}</p>
      <ul className={`mt-7 flex flex-col gap-2.5 border-t pt-6 ${f ? "border-cream/10" : "border-ink/10"}`}>
        {p.items.map((it) => (
          <li key={it} className="flex items-start gap-2.5 text-[14px] sm:text-[15px]">
            <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${f ? "bg-ember text-ink" : "bg-ink text-cream"}`}>
              <CheckIcon className="size-3" />
            </span>
            {it}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <a
          href={serviceWaLink(s, p)}
          target="_blank"
          rel="noopener"
          {...cta("package", p.id)}
          className={`group flex h-13 items-center justify-between rounded-full py-1.5 pl-6 pr-1.5 text-[15px] font-semibold transition-colors ${
            f ? "bg-cream text-ink hover:bg-ember" : "bg-ink text-cream hover:bg-ember hover:text-ink"
          }`}
        >
          {p.cta}
          <span className={`grid size-10 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-45 ${f ? "bg-ink text-cream" : "bg-cream text-ink"}`}>
            <ArrowIcon className="size-4" />
          </span>
        </a>
      </div>
    </article>
  );
}

function Plan({ s, p, included }: { s: ServiceDef; p: Package; included: string[] }) {
  return (
    <article className="grid overflow-hidden rounded-[24px] bg-ink text-cream shadow-[0_40px_80px_-30px_rgba(10,9,8,0.6)] sm:rounded-[32px] lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative flex flex-col justify-between gap-10 overflow-hidden p-7 sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 size-[380px] rounded-full bg-ember/25 blur-[110px]" />
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">{p.detail}</p>
          <h3 className="mt-3 font-serif text-[40px] italic leading-none sm:text-[52px]">{p.name}</h3>
          <div className="mt-8 flex items-end gap-2">
            <CountUp to={p.amount} className="block font-serif text-[72px] leading-[0.85] tracking-[-0.02em] sm:text-[96px]" />
            <span className="pb-2 text-[16px] text-cream/55">{p.unit}</span>
          </div>
        </div>
        <a
          href={serviceWaLink(s, p)}
          target="_blank"
          rel="noopener"
          {...cta("package", p.id)}
          className="group relative flex h-14 items-center justify-between overflow-hidden rounded-full bg-ember pl-6 pr-2 text-[16px] font-semibold text-ink sm:w-fit sm:gap-6"
        >
          <span className="relative z-10">{p.cta}</span>
          <span className="relative z-10 grid size-10 place-items-center rounded-full bg-ink text-wa">
            <WhatsAppIcon className="size-5" />
          </span>
          <span className="absolute inset-0 origin-left scale-x-0 bg-cream transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
        </a>
      </div>
      <div className="border-t border-cream/10 p-7 sm:p-10 lg:border-l lg:border-t-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/45">Every month you get</p>
        <ul className="mt-6 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
          {included.map((it) => (
            <li key={it} className="flex items-start gap-2.5 text-[15px] text-cream/85">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ember text-ink">
                <CheckIcon className="size-3" />
              </span>
              {it}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
