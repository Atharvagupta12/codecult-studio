import { ServicesHub } from "@/components/service/ServicesHub";
import { hubJsonLd, hubMetadata } from "@/lib/service-seo";

export const metadata = hubMetadata();

export default function ServicesPage() {
  return (
    <>
      {hubJsonLd().map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <ServicesHub />
    </>
  );
}
