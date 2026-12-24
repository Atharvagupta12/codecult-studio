import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service/ServicePage";
import { SERVICE_PAGES, getService } from "@/data/services";
import { serviceMetadata } from "@/lib/service-seo";

/** Every service page is built ahead of time from src/data/services. */
export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return s ? serviceMetadata(s) : {};
}

// Params are known at build time, so they're read at the top (no Suspense):
// an unknown slug then gets a real 404 instead of a 200 "not found" page.
// Both pages are prerendered, so opting out of instant-navigation streaming costs nothing.
export const instant = false;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
