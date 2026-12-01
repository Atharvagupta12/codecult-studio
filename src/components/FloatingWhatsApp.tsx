"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { TIERS } from "@/data/samples";
import { openChat, useChatOpen } from "@/lib/chat/store";
import { waLink } from "@/lib/site";
import { SparkIcon, WhatsAppIcon } from "./ui/icons";

/**
 * Mobile: a sticky bottom action bar (price + "See designs" + chat guide + WhatsApp).
 * Desktop: a floating "Ask" pill + WhatsApp bubble.
 * Both appear after the hero and hide near the final call-to-action, and while the chat is open.
 */
export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const chatOpen = useChatOpen();
  useMotionValueEvent(scrollY, "change", (y) => {
    const nearBottom = y + window.innerHeight > document.documentElement.scrollHeight - 1000;
    setShow(y > window.innerHeight * 0.85 && !nearBottom);
  });

  return (
    <AnimatePresence>
      {show && !chatOpen && (
        <>
          {/* Mobile bar */}
          <motion.div
            key="bar"
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 110, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-x-3 bottom-3 z-30 sm:hidden"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div className="flex items-center gap-1.5 rounded-full border border-cream/10 bg-ink/85 p-1.5 pl-4 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="min-w-0 flex-1 leading-tight">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/45">Websites from</p>
                <p className="truncate text-[15px] font-semibold text-cream">
                  <span className="font-serif text-[19px] font-normal">{TIERS.Essential.price}</span>
                  <span className="hidden text-[12px] font-normal text-cream/50 min-[400px]:inline"> · {TIERS.Essential.days} days</span>
                </p>
              </div>
              <a href="#work" className="flex h-12 items-center rounded-full bg-cream px-4 text-[14px] font-semibold text-ink">
                See designs
              </a>
              <button
                type="button"
                onClick={openChat}
                aria-label="Open the CodeCult guide"
                className="grid size-12 shrink-0 place-items-center rounded-full border border-cream/15 bg-ink-3 text-ember"
              >
                <SparkIcon className="size-[18px]" />
              </button>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                aria-label="Chat on WhatsApp"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-wa text-ink"
              >
                <WhatsAppIcon className="size-6" />
              </a>
            </div>
          </motion.div>

          {/* Desktop: assistant pill + WhatsApp bubble */}
          <motion.div
            key="desk"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed bottom-7 right-7 z-40 hidden items-center gap-3 sm:flex"
          >
            <button
              type="button"
              onClick={openChat}
              className="group flex h-14 items-center gap-2.5 rounded-full border border-cream/10 bg-ink/85 pl-2 pr-5 text-[15px] font-semibold text-cream shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-colors hover:border-cream/25"
            >
              <span className="grid size-10 place-items-center rounded-full bg-ember text-ink">
                <SparkIcon className="size-4 transition-transform duration-700 group-hover:rotate-90" />
              </span>
              Ask CodeCult
            </button>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              aria-label="Chat with CodeCult Studio on WhatsApp"
              className="group flex h-14 items-center overflow-hidden rounded-full bg-wa px-4 text-ink shadow-[0_20px_50px_-10px_rgba(37,211,102,0.6)]"
            >
              <WhatsAppIcon className="size-6 shrink-0" />
              <span className="max-w-0 whitespace-nowrap text-[15px] font-semibold opacity-0 transition-all duration-500 group-hover:ml-2.5 group-hover:max-w-[160px] group-hover:opacity-100">
                Chat with us
              </span>
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
