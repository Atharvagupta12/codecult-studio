import { cta } from "@/lib/track";
import { ArrowIcon, WhatsAppIcon } from "../ui/icons";
import { SiteLink } from "../nav/SiteLink";

/** Main WhatsApp button: ember pill that fills with cream on hover (same as the home hero). */
export function WaButton({ href, children, where, className = "" }: { href: string; children: React.ReactNode; where: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      {...cta("whatsapp", where)}
      className={`group relative inline-flex h-14 items-center justify-between gap-3 overflow-hidden rounded-full bg-ember pl-6 pr-2 text-[16px] font-semibold text-ink sm:pl-7 ${className}`}
    >
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      <span className="relative z-10 grid size-10 place-items-center rounded-full bg-ink text-wa transition-transform duration-500 group-hover:rotate-[360deg]">
        <WhatsAppIcon className="size-5" />
      </span>
      <span className="absolute inset-0 origin-left scale-x-0 bg-cream transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
    </a>
  );
}

/** Outline button for the second action (in-page anchors or other pages). */
export function GhostButton({ href, children, name, className = "" }: { href: string; children: React.ReactNode; name: string; className?: string }) {
  const inner = (
    <>
      {children}
      <ArrowIcon className="size-4 rotate-90 text-ember transition-transform group-hover:translate-y-0.5" />
    </>
  );
  const cls = `group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-cream/20 px-6 text-[16px] font-medium text-cream transition-colors hover:border-cream/50 ${className}`;
  return href.startsWith("#") ? (
    <a href={href} {...cta(name)} className={cls}>
      {inner}
    </a>
  ) : (
    <SiteLink href={href} {...cta(name)} className={cls}>
      {inner}
    </SiteLink>
  );
}

/** "(02) — Label" eyebrow used when a section doesn't use SectionHeading */
export function Eyebrow({ index, children, tone = "dark" }: { index?: string; children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <span className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] ${tone === "dark" ? "text-cream/45" : "text-ink/55"}`}>
      {index && <span className="text-ember">({index})</span>}
      <span className={`h-px w-10 ${tone === "dark" ? "bg-cream/20" : "bg-ink/25"}`} />
      {children}
    </span>
  );
}
