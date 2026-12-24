import { getSample } from "@/data/samples";
import { ALL_SERVICES, type HubCard } from "@/data/services";
import { priceText, shortPrice } from "@/data/services/price-text";
import { REELS } from "@/data/services/reels";
import { cta } from "@/lib/track";
import { DesktopPreview } from "../hero/NichePreview";
import { ScaledFrame } from "../hero/ScaledFrame";
import { SiteLink } from "../nav/SiteLink";
import { CalendarMock } from "../service/visuals";
import { SnapCarousel } from "../ui/CarouselDots";
import { ArrowIcon, ArrowUpRightIcon, CheckIcon } from "../ui/icons";
import { Reveal, RiseText } from "../ui/Reveal";
import { ServiceIcon } from "../ui/service-icons";
import { ReelPlayer } from "../video/ReelPlayer";

const site = getSample("ember-bistro");
const reel = REELS.versatility;

/**
 * Home page, right after the hero: every service at a glance.
 * Three big cards (websites, video editing, social media), then a slim row for the rest.
 * Cards come from ALL_SERVICES (src/data/services/index.ts), so prices never drift.
 */
export function ServicesOverview() {
  const [web, video, social, ...rest] = ALL_SERVICES;
  return (
    <section id="what-we-do" aria-labelledby="what-we-do-title" className="relative scroll-mt-10 overflow-hidden px-5 py-16 sm:px-8 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 size-[760px] -translate-x-1/2 rounded-full bg-ember/[0.07] blur-[150px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
                <span className="text-ember">✦</span>
                <span className="h-px w-10 bg-cream/20" />
                What we do
              </span>
            </Reveal>
            <h2 id="what-we-do-title" className="max-w-[16ch] text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.95] tracking-[-0.045em]">
              <RiseText text="One studio." />{" "}
              <RiseText text="Everything online." delay={0.15} className="block font-serif font-normal italic tracking-[-0.02em]" />
            </h2>
          </div>
          <Reveal delay={0.2} className="max-w-[30rem] text-[17px] leading-[1.65] text-cream/65">
            Your website, your reels and your Instagram, made by <span className="text-cream">the same team</span>, so your brand looks
            premium everywhere a customer finds you. Pick one, or let us handle all three.
          </Reveal>
        </div>

        {/* Phones: all three at a glance before the swipe cards */}
        <Reveal className="mt-8 flex flex-col gap-2 lg:hidden">
          {[web, video, social].map((c, i) => (
            <SiteLink
              key={c.key}
              href={c.href}
              {...cta("home services pill", c.key)}
              className="flex items-center gap-3 rounded-full border border-line bg-ink-2 py-2 pl-2 pr-4"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-ember">
                <ServiceIcon name={c.visual} className="size-4" />
              </span>
              <span className="min-w-0 flex-1 truncate text-[15px] font-medium">
                <span className="mr-1.5 font-mono text-[10px] text-cream/40">0{i + 1}</span>
                {c.short}
              </span>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-ember">{shortPrice(c)}</span>
              <ArrowIcon className="size-3.5 shrink-0 text-cream/50" />
            </SiteLink>
          ))}
        </Reveal>

        <div className="mt-6 sm:mt-14">
          <SnapCarousel count={3} hint="Swipe services" colors={["#F3EEE6", "#FF5A1F", "#FF8A5C"]} gridClass="lg:grid lg:grid-cols-3 lg:gap-5">
            <Reveal className="h-full">
              <Card n="01" c={web} visual={<WebsiteVisual />} />
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <Card n="02" c={video} visual={<ReelVisual />} />
            </Reveal>
            <Reveal delay={0.16} className="h-full">
              <Card n="03" c={social} visual={<CalendarVisual />} />
            </Reveal>
          </SnapCarousel>
        </div>

        {/* The rest, in one slim row */}
        <Reveal className="mt-4 grid gap-3 sm:mt-5 md:grid-cols-[1.2fr_1fr_auto]">
          {rest.map((c) => (
            <SiteLink
              key={c.key}
              href={c.href}
              {...cta("home services", c.key)}
              className="group flex items-center gap-4 rounded-[22px] border border-line bg-ink-2 p-5 transition-colors duration-500 hover:border-cream/20"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-line bg-ink text-wa transition-colors duration-500 group-hover:border-wa/50">
                <ServiceIcon name={c.visual} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-medium tracking-[-0.02em]">
                  04 · {c.name}
                </span>
                <span className="block text-[14px] text-cream/50">{c.line}</span>
              </span>
              <span className="hidden shrink-0 font-serif text-[26px] sm:block">{c.priceLabel.price}</span>
              <ArrowUpRightIcon className="size-4 shrink-0 text-cream/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-ember" />
            </SiteLink>
          ))}
          <SiteLink
            href="#addons"
            className="group flex items-center gap-4 rounded-[22px] border border-dashed border-cream/15 p-5 transition-colors duration-500 hover:border-cream/30"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-medium">SEO, logo, posters & domain</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45">Add-ons from ₹499</span>
            </span>
            <ArrowIcon className="size-4 shrink-0 text-ember transition-transform group-hover:translate-x-1" />
          </SiteLink>
          <SiteLink
            href="/services"
            {...cta("home services", "all")}
            className="group flex items-center justify-center gap-2 rounded-[22px] bg-cream px-6 py-5 text-[15px] font-semibold text-ink transition-colors hover:bg-ember"
          >
            All services
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </SiteLink>
        </Reveal>
      </div>
    </section>
  );
}

function Card({ n, c, visual }: { n: string; c: HubCard; visual: React.ReactNode }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[28px] border border-line bg-ink-2 p-2.5 transition-colors duration-500 hover:border-cream/20">
      <div className="relative h-[300px] overflow-hidden rounded-[20px] bg-ink-3 sm:h-[340px]">
        {visual}
        <span className="pointer-events-none absolute left-3 top-3 z-30 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/80 backdrop-blur">
          {n}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
        <h3 className="text-[24px] font-medium tracking-[-0.03em] sm:text-[26px]">{c.name}</h3>
        <p className="mt-1 text-[15px] leading-snug text-cream/55">{c.line}</p>

        <div className="mt-5 border-t border-line pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ember">{c.priceLabel.lead}</p>
          <p className="mt-2 flex items-end gap-1.5">
            <span className="font-serif text-[46px] leading-[0.85] tracking-[-0.02em]">{c.priceLabel.price}</span>
            {c.priceLabel.suffix && <span className="pb-1 text-[13px] text-cream/50">{c.priceLabel.suffix.trim()}</span>}
          </p>
        </div>

        <ul className="mt-5 flex flex-col gap-2.5 text-[14px] text-cream/75">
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
            {...cta("home services", c.key)}
            aria-label={`${c.cta}: ${priceText(c)}`}
            className="group/btn relative flex h-12 items-center justify-between overflow-hidden rounded-full bg-cream pl-5 pr-1.5 text-[14px] font-semibold text-ink"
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
  );
}

/* ── Card visuals ── */

function WebsiteVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-5">
      <div className="w-full overflow-hidden rounded-[12px] border border-cream/10 bg-ink shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]">
        <div className="flex items-center gap-2 border-b border-cream/[0.07] px-3 py-2">
          <span className="flex gap-1">
            <span className="size-1.5 rounded-full bg-cream/20" />
            <span className="size-1.5 rounded-full bg-cream/20" />
            <span className="size-1.5 rounded-full bg-cream/20" />
          </span>
          <span className="mx-auto truncate font-mono text-[9px] text-cream/45">{site.domain}</span>
          <span className="w-5" />
        </div>
        <ScaledFrame baseWidth={1280} baseHeight={800}>
          <DesktopPreview s={site} sizes="(min-width: 1024px) 440px, 86vw" />
        </ScaledFrame>
      </div>
      <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream backdrop-blur">
        <span className="size-1.5 animate-pulse rounded-full bg-wa motion-reduce:animate-none" /> 12 live designs
      </span>
    </div>
  );
}

function ReelVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: "radial-gradient(60% 60% at 50% 40%, rgb(255 90 31 / 0.25) 0%, transparent 70%)" }}>
      <div className="w-[158px] sm:w-[176px]">
        <div className="rounded-[1.7rem] bg-[#050505] p-[5px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-cream/15">
          <div className="relative overflow-hidden rounded-[1.4rem]">
            <span aria-hidden className="absolute left-1/2 top-1.5 z-30 h-[12px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
            <ReelPlayer src={reel.video} title={reel.title} type={reel.type} tint={reel.tint} posterAt={reel.posterAt} compact />
          </div>
        </div>
      </div>
      <span className="pointer-events-none absolute bottom-4 left-4 rotate-[-4deg] rounded-full bg-cream px-3 py-1.5 text-[11px] font-semibold text-ink shadow-xl">Colour · captions · sound</span>
    </div>
  );
}

function CalendarVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-5">
      <div className="w-full max-w-[320px] transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]">
        <CalendarMock size="sm" />
      </div>
      <span className="absolute right-4 top-4 inline-flex rotate-[4deg] items-center gap-1.5 rounded-full bg-cream py-1.5 pl-1.5 pr-3 text-[11px] font-semibold text-ink shadow-xl">
        <span className="grid size-4 place-items-center rounded-full bg-ink text-ember">
          <CheckIcon className="size-2.5" />
        </span>
        Posted on schedule
      </span>
    </div>
  );
}
