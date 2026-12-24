import { ALL_SERVICES } from "@/data/services";
import { priceText } from "@/data/services/price-text";
import type { ServiceDef } from "@/data/services/types";
import { INSTAGRAM_DM } from "@/lib/service-links";
import { SITE } from "@/lib/site";
import { cta } from "@/lib/track";
import { SiteLink } from "../nav/SiteLink";
import { ArrowIcon, ArrowUpRightIcon, WhatsAppIcon } from "../ui/icons";
import { Magnetic } from "../ui/Magnetic";
import { Reveal, RiseText } from "../ui/Reveal";
import { ServiceIcon } from "../ui/service-icons";
import { Eyebrow } from "./parts";

/** Big closing call-to-action (same look as the home page's final section). */
export function ServiceCta({ index, final, href, label = "Let's talk", where }: { index: string; final: ServiceDef["final"]; href: string; label?: string; where: string }) {
  return (
    <section id="contact" className="relative overflow-hidden px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16">
      <div aria-hidden className="pointer-events-none absolute bottom-[-30%] left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-ember/20 blur-[160px]" />
      <div aria-hidden className="bg-rules pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center text-center">
        <Reveal>
          <Eyebrow index={index}>{label}</Eyebrow>
        </Reveal>

        <h2 className="mt-8 max-w-[16ch] text-[clamp(3rem,9vw,9rem)] font-medium leading-[0.88] tracking-[-0.06em]">
          <RiseText text={final.title} />{" "}
          <RiseText text={final.italic} delay={0.15} className="block font-serif font-normal italic tracking-[-0.02em] text-ember" />
        </h2>

        <Reveal delay={0.25} className="mt-8 max-w-[34rem] text-[18px] leading-[1.6] text-cream/60">
          {final.text}
        </Reveal>

        <Reveal delay={0.35} className="mt-10 sm:mt-12">
          <Magnetic strength={0.25}>
            <a
              href={href}
              target="_blank"
              rel="noopener"
              {...cta("whatsapp", where)}
              className="group relative grid size-[200px] place-items-center rounded-full bg-wa text-ink shadow-[0_30px_80px_-20px_rgba(37,211,102,0.55)] transition-transform duration-500 hover:scale-105 sm:size-[230px]"
            >
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-wa/30 [animation-duration:2.4s] motion-reduce:animate-none" />
              <span className="relative flex flex-col items-center gap-2 px-6">
                <WhatsAppIcon className="size-10" />
                <span className="text-[17px] font-semibold leading-tight">{final.cta}</span>
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.4} className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] text-cream/55">
          <a href={INSTAGRAM_DM} target="_blank" rel="noopener" {...cta("instagram dm", where)} className="inline-flex items-center gap-1 hover:text-cream">
            Prefer Instagram? DM {SITE.instagramHandle} <ArrowUpRightIcon className="size-3.5" />
          </a>
          <span className="hidden h-4 w-px bg-cream/15 sm:block" />
          <span>{SITE.location}</span>
        </Reveal>
      </div>
    </section>
  );
}

/** "Other services" strip at the end of a service page */
export function OtherServices({ current }: { current: string }) {
  const others = ALL_SERVICES.filter((c) => c.key !== current);
  return (
    <section aria-labelledby="other-services" className="px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between gap-4 border-t border-line pt-8 sm:pt-10">
          <h2 id="other-services" className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-none tracking-[-0.04em]">
            More from <span className="font-serif font-normal italic text-cream/60">CodeCult.</span>
          </h2>
          <SiteLink href="/services" className="group hidden shrink-0 items-center gap-2 text-[15px] font-semibold sm:inline-flex">
            All services <ArrowIcon className="size-4 text-ember transition-transform group-hover:translate-x-1" />
          </SiteLink>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {others.map((c) => (
            <li key={c.key}>
              <SiteLink href={c.href} className="group flex h-full items-center gap-4 rounded-[22px] border border-line bg-ink-2 p-5 transition-colors duration-500 hover:border-cream/20 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-line bg-ink text-ember transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                  <ServiceIcon name={c.visual} className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-medium tracking-[-0.02em]">{c.name}</span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45">{priceText(c)}</span>
                </span>
                <ArrowUpRightIcon className="size-4 shrink-0 text-cream/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-ember" />
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
