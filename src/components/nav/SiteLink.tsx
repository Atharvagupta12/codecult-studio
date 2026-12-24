"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * A link that works from any page.
 * Home-page sections ("#work" or "/#work") stay plain "#work" anchors on the home page,
 * exactly as before, and become "/#work" everywhere else. Other paths use next/link.
 */
export function SiteLink({ href, ...rest }: Omit<React.ComponentProps<"a">, "href"> & { href: string }) {
  const home = usePathname() === "/";
  const hash = href.startsWith("#") ? href : href.startsWith("/#") ? href.slice(1) : null;
  if (hash) return home ? <a href={hash} {...rest} /> : <Link href={`/${hash}`} {...rest} />;
  return <Link href={href} {...rest} />;
}
