import type { Metadata } from "next";
import { SERVICE_PAGES, servicePath } from "@/data/services";
import type { ServiceDef } from "@/data/services/types";
import { answerText } from "@/components/service/faq-text";
import { SITE_URL } from "./seo";
import { SITE } from "./site";

/** Titles, link previews and Google structured data for /services and /services/<slug>. */

const og = (title: string, description: string, url: string): Metadata => ({
  openGraph: { title, description, siteName: SITE.name, type: "website", locale: "en_IN", url },
  twitter: { card: "summary_large_image", title, description },
});

/**
 * Link-preview card for a service page: public/og/<slug>.jpg (1200×630, ~100 KB so WhatsApp shows it).
 * Like the sample-site previews, it's a designed image: re-make it if the price or headline changes.
 */
const ogCard = (s: ServiceDef) => ({ url: `/og/${s.slug}.jpg`, width: 1200, height: 630, alt: `${s.name} by ${SITE.name}: ${s.seo.ogLine}` });

export function serviceMetadata(s: ServiceDef): Metadata {
  const url = servicePath(s.slug);
  const base = og(`${s.seo.ogTitle} | ${SITE.name}`, s.seo.description, url);
  const image = ogCard(s);
  return {
    title: s.seo.title,
    description: s.seo.description,
    keywords: s.seo.keywords,
    alternates: { canonical: url },
    openGraph: { ...base.openGraph, images: [image] },
    twitter: { ...base.twitter, images: [image.url] },
  };
}

export const HUB_SEO = {
  title: "Services · Websites, Reel Editing & Social Media | CodeCult Studio",
  description:
    "Everything a local business needs online, from one studio: websites from ₹7,999, premium reel editing, monthly social media management and WhatsApp + Google setup. Based in Indore, working across India.",
};

export function hubMetadata(): Metadata {
  return {
    title: HUB_SEO.title,
    description: HUB_SEO.description,
    alternates: { canonical: "/services" },
    ...og(`Services | ${SITE.name}`, HUB_SEO.description, "/services"),
  };
}

/** The business, repeated briefly so each page's data stands on its own */
const provider = () => ({
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE.name,
  url: SITE_URL,
  telephone: `+${SITE.whatsapp}`,
  address: { "@type": "PostalAddress", addressLocality: "Indore", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
});

const AREA = [
  { "@type": "City", name: "Indore" },
  { "@type": "Country", name: "India" },
];

function breadcrumb(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}

export function serviceJsonLd(s: ServiceDef) {
  const url = `${SITE_URL}${servicePath(s.slug)}`;
  const family = s.pricing.title.replace(/\.$/, "");
  const offers = s.pricing.packages.map((p) => ({
    "@type": "Offer",
    name: s.pricing.packages.length > 1 ? `${family} · ${p.name}` : p.name,
    price: p.amount,
    priceCurrency: "INR",
    url,
    ...(p.unit === "/month"
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: p.amount,
            priceCurrency: "INR",
            unitText: "month",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
        }
      : {}),
  }));
  const amounts = s.pricing.packages.map((p) => p.amount);

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      serviceType: s.seo.serviceType,
      description: s.seo.description,
      url,
      provider: provider(),
      areaServed: AREA,
      offers:
        offers.length > 1
          ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: Math.min(...amounts), highPrice: Math.max(...amounts), offerCount: offers.length, offers }
          : offers[0],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: answerText(f.a) } })),
    },
    breadcrumb([
      ["Home", "/"],
      ["Services", "/services"],
      [s.name, servicePath(s.slug)],
    ]),
  ];
}

export function hubJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${SITE.name} services`,
      itemListElement: SERVICE_PAGES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE_URL}${servicePath(s.slug)}` })),
    },
    breadcrumb([
      ["Home", "/"],
      ["Services", "/services"],
    ]),
  ];
}
