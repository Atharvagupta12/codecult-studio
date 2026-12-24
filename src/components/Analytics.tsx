"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * Umami analytics (cookieless). Off until NEXT_PUBLIC_UMAMI_WEBSITE_ID is set in Vercel.
 *
 * Page views and UTM tags (?utm_source=instagram…) are recorded by Umami itself.
 * Clicks are tracked here for the whole site, with no changes needed on buttons:
 * - every WhatsApp link       → "whatsapp_click"
 * - every Instagram link      → "instagram_click"
 * - anything with data-cta    → "cta_click" (see src/lib/track.ts)
 * Each event carries the page path and the button's name or text.
 */
const ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

type Umami = { track: (event: string, data?: Record<string, string>) => void };

export function Analytics() {
  useEffect(() => {
    if (!ID) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      const name = el.dataset.cta;
      const event = href.includes("wa.me/") ? "whatsapp_click" : /instagram\.com|ig\.me/.test(href) ? "instagram_click" : name ? "cta_click" : null;
      if (!event) return;
      const label = (name || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
      (window as Window & { umami?: Umami }).umami?.track(event, { page: location.pathname, cta: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!ID) return null;
  return <Script src="https://cloud.umami.is/script.js" data-website-id={ID} strategy="lazyOnload" />;
}
