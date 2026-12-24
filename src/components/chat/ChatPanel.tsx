"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { choose, closeChat, MAX_CHARS, resetChat, sendText, useChat } from "@/lib/chat/store";
import type { Ask, Flow, Option } from "@/lib/chat/types";
import { BotMessage, TypingDots } from "./parts";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Phones get a full-screen sheet that follows the keyboard ── */

const PHONE = "(max-width: 639px)";
function usePhone() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(PHONE);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}

/** Visible area of the screen (shrinks when the on-screen keyboard opens) */
function useVisualViewport(active: boolean) {
  const [box, setBox] = useState<{ height: number; top: number } | null>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    const update = () => setBox({ height: vv.height, top: vv.offsetTop });
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [active]);
  return active ? box : null;
}

export function ChatPanel() {
  const { open, messages, options, ask, flow, typing } = useChat();
  const phone = usePhone();
  const viewport = useVisualViewport(open && phone);
  const lenis = useLenis();

  // Freeze the page behind the full-screen sheet on phones
  useEffect(() => {
    if (!open || !phone) return;
    const html = document.documentElement;
    lenis?.stop();
    html.style.overflow = "hidden";
    return () => {
      lenis?.start();
      html.style.overflow = "";
    };
  }, [open, phone, lenis]);

  // Close with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* Bring each new reply into view: scroll so the newest bot message starts near the top */
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    const last = lastRef.current;
    const top = last && messages[messages.length - 1]?.from === "bot" ? last.offsetTop - 16 : box.scrollHeight;
    box.scrollTo({ top, behavior: messages.length > 1 ? "smooth" : "auto" });
  }, [messages, typing, open]);

  /** "#work" links close the chat and scroll the page; others open in a new tab */
  function follow(o: Option) {
    if (!o.href?.startsWith("#")) return;
    closeChat();
    setTimeout(() => {
      const el = document.querySelector(o.href!);
      if (lenis && el) lenis.scrollTo(el as HTMLElement, { offset: -80 });
      else el?.scrollIntoView({ behavior: "smooth" });
    }, 350);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          key="chat"
          role="dialog"
          aria-modal={phone}
          aria-label="Chat with the CodeCult guide"
          initial={phone ? { y: "100%" } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={phone ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
          exit={phone ? { y: "100%" } : { opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: phone ? 0.55 : 0.45, ease: EASE }}
          style={phone && viewport ? { height: viewport.height, top: viewport.top } : undefined}
          className="fixed z-[90] flex origin-bottom-right flex-col overflow-hidden bg-ink-2 text-cream max-sm:inset-x-0 max-sm:top-0 max-sm:h-[100dvh] sm:bottom-6 sm:right-6 sm:h-[min(720px,calc(100svh-3rem))] sm:w-[410px] sm:rounded-[28px] sm:border sm:border-line sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
        >
          {/* ── Header ── */}
          <header className="flex items-center gap-3 border-b border-line px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))] sm:pt-3">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-[12px] bg-ember text-ink">
              <span className="-translate-y-[1px] font-serif text-[25px] italic leading-none">c</span>
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink-2 bg-wa" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[15px] font-semibold tracking-[-0.01em]">CodeCult guide</p>
              <p className="truncate text-[12px] text-cream/45">Instant answers · team on WhatsApp</p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={resetChat}
                aria-label="Start over"
                title="Start over"
                className="grid size-10 place-items-center rounded-full text-cream/50 transition-colors hover:bg-cream/[0.06] hover:text-cream"
              >
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
            )}
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="grid size-10 place-items-center rounded-full border border-line text-cream/70 transition-colors hover:border-cream/30 hover:text-cream"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          {/* ── Conversation ── */}
          <div ref={scrollRef} data-lenis-prevent className="relative flex-1 overflow-y-auto overscroll-contain px-4 pb-6 pt-5 [scrollbar-width:thin]">
            <Intro compact={messages.length > 0} />

            <div className="mt-6 flex flex-col gap-5">
              {messages.map((m, i) => {
                const isLast = i === messages.length - 1;
                return m.from === "user" ? (
                  <UserBubble key={i} text={m.text} />
                ) : (
                  <motion.div
                    key={i}
                    ref={isLast ? lastRef : undefined}
                    data-msg="bot"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <BotMessage blocks={m.blocks} tag={m.tag} />
                  </motion.div>
                );
              })}

              {typing ? (
                <div aria-live="polite">
                  <TypingDots />
                </div>
              ) : (
                options.length > 0 && <Options options={options} flow={flow} onLink={follow} />
              )}
            </div>
          </div>

          <Composer ask={ask} busy={typing} />
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function Intro({ compact }: { compact: boolean }) {
  if (compact)
    return <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-cream/30">CodeCult guide · tap an option or type</p>;
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember">Skip the scroll</p>
      <h2 className="mt-2 text-[34px] font-medium leading-[0.95] tracking-[-0.045em]">
        Hi, what are you <span className="font-serif font-normal italic text-cream/75">building?</span>
      </h2>
      <p className="mt-3 text-[14.5px] leading-relaxed text-cream/60">
        Tap an option below. I&apos;ll help you pick a design, explain prices, or send your idea straight to the team on WhatsApp.
      </p>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="ml-auto max-w-[85%] whitespace-pre-wrap break-words rounded-[20px] rounded-br-[6px] bg-cream px-4 py-2.5 text-[15px] leading-snug text-ink"
    >
      {text}
    </motion.div>
  );
}

/* ── The buttons under the latest message ── */

function Options({ options, flow, onLink }: { options: Option[]; flow: Flow | null; onLink: (o: Option) => void }) {
  const picked = flow?.multi ?? [];
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.035 } } }}
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Options"
    >
      {options.map((o) => {
        const on = o.kind === "toggle" && picked.includes(o.value!);
        const cls =
          o.kind === "primary"
            ? "border-transparent bg-ember font-semibold text-ink hover:bg-ember-soft"
            : o.kind === "ghost"
              ? "border-transparent px-2.5 text-cream/50 hover:text-cream"
              : on
                ? "border-transparent bg-cream font-medium text-ink"
                : "border-line bg-ink/60 text-cream/85 hover:border-ember/60 hover:text-cream";
        const base = `inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-[13.5px] leading-snug transition-colors ${cls}`;
        const anim = { variants: { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } } };
        if (o.href) {
          // "#…" scrolls this page, "/…" opens a page of this site, http(s) opens a new tab
          const external = /^https?:/.test(o.href);
          return (
            <motion.a
              key={o.label}
              {...anim}
              href={o.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener" : undefined}
              onClick={(e) => {
                if (!o.href!.startsWith("#")) return;
                e.preventDefault();
                onLink(o);
              }}
              className={base}
            >
              {o.label}
              {external && <span aria-hidden>↗</span>}
            </motion.a>
          );
        }
        return (
          <motion.button key={o.label} {...anim} type="button" aria-pressed={o.kind === "toggle" ? on : undefined} onClick={() => choose(o)} className={base}>
            {o.kind === "toggle" && (
              <span className={`grid size-4 place-items-center rounded-full ${on ? "bg-ink text-cream" : "border border-cream/30"}`}>{on && <CheckIcon className="size-2.5" />}</span>
            )}
            {o.label}
          </motion.button>
        );
      })}
    </motion.div>
  );
}

/* ── Typing box ── */

function Composer({ ask, busy }: { ask: Ask | null; busy: boolean }) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  const phone = usePhone();

  // When the guide asks for a typed answer, put the cursor there (desktop only: on phones the keyboard would hide the options)
  useEffect(() => {
    if (ask && !phone) ref.current?.focus({ preventScroll: true });
  }, [ask, phone]);

  // Grow with the text, up to ~4 lines
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [value]);

  function submit() {
    if (!value.trim() || busy) return;
    sendText(value);
    setValue("");
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="border-t border-line bg-ink-2 px-3 pt-3 pb-[max(10px,env(safe-area-inset-bottom))]"
    >
      <div
        className={`flex items-end gap-2 rounded-[24px] border bg-ink py-1.5 pl-2 pr-1.5 transition-colors focus-within:border-cream/30 ${
          ask ? "border-ember/60 shadow-[0_0_0_4px_rgba(255,90,31,0.12)]" : "border-line"
        }`}
      >
        <textarea
          ref={ref}
          rows={1}
          value={value}
          maxLength={MAX_CHARS}
          enterKeyHint="send"
          aria-label={ask ? ask.placeholder : "Type a question"}
          placeholder={ask?.placeholder ?? "Or type your question…"}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
          // The box around it shows focus; skip the site-wide focus ring here
          style={{ outline: "none" }}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-[16px] leading-snug text-cream placeholder:text-cream/35"
        />
        <button
          type="submit"
          disabled={!value.trim() || busy}
          aria-label="Send"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-ember text-ink transition-all disabled:bg-cream/10 disabled:text-cream/30"
        >
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      </div>
      <p className="mt-2 text-center text-[11px] text-cream/35">
        {ask ? "Type your answer above, or tap an option" : "Questions I can't answer go straight to the team on WhatsApp"}
      </p>
    </form>
  );
}
