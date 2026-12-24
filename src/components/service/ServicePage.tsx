import type { SectionKey, ServiceDef } from "@/data/services/types";
import { serviceWaLink } from "@/lib/service-links";
import { serviceJsonLd } from "@/lib/service-seo";
import { Packages } from "./Packages";
import { Compare, Problem, Tiles } from "./sections";
import { ServiceBar } from "./ServiceBar";
import { OtherServices, ServiceCta } from "./ServiceCta";
import { ServiceFaq } from "./ServiceFaq";
import { ServiceHero } from "./ServiceHero";
import { Showcase } from "./Showcase";
import { Steps } from "./Steps";

/**
 * One template for every service page. The data decides which sections appear and in what order
 * (`order` in the service's data file); section numbers follow that order.
 * Nav + footer come from src/app/services/layout.tsx.
 */
export function ServicePage({ s }: { s: ServiceDef }) {
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  const render = (key: SectionKey) => {
    switch (key) {
      case "problem":
        return s.problem && <Problem key={key} index={next()} data={s.problem} />;
      case "compare":
        // Until both clips exist, the raw-vs-edited section only shows in development
        if (!s.compare || (!(s.compare.raw && s.compare.edited) && process.env.NODE_ENV === "production")) return null;
        return <Compare key={key} index={next()} data={s.compare} />;
      case "tiles":
        return s.tiles && <Tiles key={key} index={next()} data={s.tiles} id="what-we-do" />;
      case "audience":
        return s.audience && <Tiles key={key} index={next()} data={s.audience} id="who-its-for" />;
      case "steps":
        return <Steps key={key} index={next()} data={s.steps} />;
      case "showcase":
        return <Showcase key={key} index={next()} data={s.showcase} />;
      case "pricing":
        return <Packages key={key} index={next()} s={s} />;
      case "faq":
        return <ServiceFaq key={key} index={next()} s={s} />;
    }
  };

  const wa = serviceWaLink(s);

  return (
    <>
      {serviceJsonLd(s).map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <main>
        <ServiceHero s={s} />
        {s.order.map(render)}
        <ServiceCta index={next()} final={s.final} href={wa} where="final" />
        <OtherServices current={s.slug} />
      </main>
      <ServiceBar lead={s.priceLabel.lead} price={s.priceLabel.price} suffix={s.priceLabel.suffix} href={wa} slug={s.slug} />
    </>
  );
}
