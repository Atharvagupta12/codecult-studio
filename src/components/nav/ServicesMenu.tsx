"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ALL_SERVICES } from "@/data/services";
import { priceText as price, shortPrice } from "@/data/services/price-text";
import { ArrowIcon } from "../ui/icons";
import { ChevronIcon, ServiceIcon } from "../ui/service-icons";
import { SiteLink } from "./SiteLink";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Desktop: "Services ▾" disclosure menu (hover or click, Esc / outside click / tab-away closes it). */
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector("button")?.focus();
    };
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 160);
  };

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 rounded-full px-4 py-2 text-[14px] transition-colors hover:bg-cream/[0.06] hover:text-cream ${open ? "bg-cream/[0.06] text-cream" : "text-cream/65"}`}
      >
        Services
        <ChevronIcon className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute left-1/2 top-full w-[600px] -translate-x-1/2 pt-3"
          >
            <div className="rounded-[26px] border border-line bg-ink-2/95 p-2 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              <ul className="grid grid-cols-2 gap-1">
                {ALL_SERVICES.map((c) => (
                  <li key={c.key}>
                    <SiteLink
                      href={c.href}
                      onClick={() => setOpen(false)}
                      className="group flex h-full gap-3.5 rounded-[18px] p-3.5 transition-colors hover:bg-cream/[0.05] focus-visible:bg-cream/[0.05]"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-ink text-ember transition-colors group-hover:border-ember/50">
                        <ServiceIcon name={c.visual} className="size-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium text-cream">{c.name}</span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-cream/50">{c.line}</span>
                        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-ember/90">{price(c)}</span>
                      </span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <SiteLink
                href="/services"
                onClick={() => setOpen(false)}
                className="group mt-1 flex items-center justify-between rounded-[18px] border-t border-line px-4 py-3.5 text-[14px] font-medium text-cream/80 transition-colors hover:text-cream"
              >
                All services &amp; prices
                <ArrowIcon className="size-4 text-ember transition-transform group-hover:translate-x-1" />
              </SiteLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** Mobile menu: "Services +" row that expands into the list of services. */
export function MobileServices({ index, onNavigate }: { index: number; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-services"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-baseline gap-4 py-1 text-left font-serif text-[56px] leading-[1.05]"
      >
        <span className="font-mono text-xs text-mute">0{index + 1}</span>
        Services
        <span aria-hidden className={`ml-auto self-center font-sans text-[28px] font-light text-ember transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id="mobile-services"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden pl-8"
          >
            {ALL_SERVICES.map((c) => (
              <li key={c.key} className="border-b border-line last:border-0">
                <SiteLink href={c.href} onClick={onNavigate} className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[18px] font-medium">{c.short}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-ember/90">{shortPrice(c)}</span>
                </SiteLink>
              </li>
            ))}
            <li>
              <SiteLink href="/services" onClick={onNavigate} className="flex items-center gap-2 py-3 text-[15px] text-cream/60">
                All services <ArrowIcon className="size-4 text-ember" />
              </SiteLink>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}
