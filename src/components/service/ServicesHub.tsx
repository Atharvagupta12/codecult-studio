import Link from "next/link";
import { SERVICES } from "@/data/samples";
import { ALL_SERVICES } from "@/data/services";
import { hubWaLink } from "@/lib/service-links";
import { cta } from "@/lib/track";
import { SiteLink } from "../nav/SiteLink";
import { ArrowIcon, CheckIcon } from "../ui/icons";
import { Reveal, RiseText } from "../ui/Reveal";
import { GhostButton, WaButton } from "./parts";
import { ServiceCta } from "./ServiceCta";
import { MiniVisual } from "./visuals";

/** /services: one card per service. Cards come from ALL_SERVICES in src/data/services/index.ts. */
export function ServicesHub() {
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pb-6 pt-28 sm:px-8 sm:pt-36">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{ background: "radial-gradient(50% 50% at 80% 30%, rgb(255 90 31 / 0.18) 0%, transparent 70%)" }} />
          <div className="bg-rules absolute inset-0" />
        </div>
        <div className="mx-auto max-w-[1400px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/45">
              <li>
                <Link href="/" className="hover:text-cream">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream/70">
                Services
              </li>
            </ol>
          </nav>
          <h1 className="mt-8 text-[clamp(3rem,8vw,7.6rem)] font-medium leading-[0.9] tracking-[-0.055em]">
            <RiseText text="Everything your" /> <RiseText text="business needs" delay={0.08} className="lg:block" />{" "}
            <RiseText text="to look premium online." delay={0.15} className="block font-serif font-normal italic tracking-[-0.02em] text-ember" />
          </h1>
          <Reveal delay={0.2} className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[36rem] text-[17px] leading-[1.6] text-cream/65 sm:text-[19px]">
              Websites, reels, social media and WhatsApp + Google setup. Designed and made by one studio, with clear prices and no surprises.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WaButton href={hubWaLink()} where="services hero">
                Ask what fits you
              </WaButton>
              <GhostButton href="#all" name="browse services">
                Browse services
              </GhostButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cards */}
      <section id="all" aria-label="All services" className="scroll-mt-10 px-5 py-12 sm:px-8 sm:py-16">
        <ul className="mx-auto grid max-w-[1400px] gap-4 md:grid-cols-2 lg:gap-5">
          {ALL_SERVICES.map((c, i) => (
            <Reveal as="li" key={c.key} delay={(i % 2) * 0.08}>
              <article className="group relative flex h-full flex-col rounded-[28px] border border-line bg-ink-2 p-2.5 transition-colors duration-500 hover:border-cream/20">
                <div className="relative h-[200px] overflow-hidden rounded-[20px] bg-ink-3 sm:h-[240px]">
                  <div aria-hidden className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
                    <MiniVisual kind={c.visual} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/80 backdrop-blur">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-5 sm:pb-5">
                  <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                    <div>
                      <h2 className="text-[26px] font-medium tracking-[-0.03em] sm:text-[30px]">{c.name}</h2>
                      <p className="mt-1 max-w-[28rem] text-[15px] leading-snug text-cream/55">{c.line}</p>
                    </div>
                    <p className="text-right leading-none">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45">{c.priceLabel.lead}</span>
                      <span className="font-serif text-[40px] tracking-[-0.02em]">{c.priceLabel.price}</span>
                      {c.priceLabel.suffix && <span className="text-[13px] text-cream/50">{c.priceLabel.suffix}</span>}
                    </p>
                  </div>
                  <ul className="mt-5 grid gap-2.5 border-t border-line pt-5 text-[14px] text-cream/75 sm:grid-cols-3 sm:gap-3">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckIcon className="mt-[3px] size-3.5 shrink-0 text-ember" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <SiteLink
                      href={c.href}
                      {...cta("explore service", c.key)}
                      className="group/btn relative flex h-12 items-center justify-between overflow-hidden rounded-full bg-cream pl-5 pr-1.5 text-[14px] font-semibold text-ink sm:w-fit sm:gap-8"
                    >
                      <span className="relative z-10">{c.cta}</span>
                      <span className="relative z-10 grid size-9 place-items-center rounded-full bg-ink text-cream transition-transform duration-500 group-hover/btn:-rotate-45">
                        <ArrowIcon className="size-4" />
                      </span>
                      <span className="absolute inset-0 origin-left scale-x-0 bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/btn:scale-x-100" />
                    </SiteLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mx-auto mt-4 flex max-w-[1400px] flex-col items-start justify-between gap-3 rounded-[24px] border border-dashed border-cream/15 p-5 sm:mt-5 sm:flex-row sm:items-center sm:p-7">
          <p className="text-[15px] leading-relaxed text-cream/60 sm:text-[16px]">
            Also: <span className="text-cream">SEO setup, logo design, posters & thumbnails and domain setup</span>, from {SERVICES.poster}.
          </p>
          <SiteLink href="/#addons" className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-cream">
            See add-ons
            <ArrowIcon className="size-4 text-ember transition-transform group-hover:translate-x-1" />
          </SiteLink>
        </Reveal>
      </section>

      <ServiceCta
        index=""
        label="Not sure?"
        final={{
          title: "Not sure where",
          italic: "to start?",
          text: "Tell us about your business and what you want to improve. We'll suggest what fits and give you a clear price.",
          cta: "Ask on WhatsApp",
        }}
        href={hubWaLink()}
        where="services final"
      />
    </main>
  );
}
