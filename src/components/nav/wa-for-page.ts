import { getService } from "@/data/services";
import { hubWaLink, serviceWaLink } from "@/lib/service-links";
import { waLink } from "@/lib/site";

/** The nav's WhatsApp button speaks about the page you're on. */
export function waForPage(pathname: string) {
  const s = getService(pathname.match(/^\/services\/([^/]+)/)?.[1] ?? "");
  if (s) return serviceWaLink(s);
  if (pathname === "/services") return hubWaLink();
  return waLink();
}
