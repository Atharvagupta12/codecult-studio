"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { SAMPLES, TIERS, buildThisMessage } from "@/data/samples";
import { TIER_STYLE } from "@/components/sections/Work";
import { ArrowUpRightIcon, SparkIcon, WhatsAppIcon } from "@/components/ui/icons";
import { reopenChatOnReturn } from "@/lib/chat/store";
import type { Block, HandoffInput } from "@/lib/chat/types";
import { handoffMessage, handoffTitle } from "@/lib/chat/whatsapp";
import { waLink } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ───────────────────────── Bot message ───────────────────────── */

export function BotMessage({ blocks, tag }: { blocks: Block[]; tag?: string }) {
  return (
    <div className="flex flex-col gap-3">
      {tag && <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ember">{tag}</p>}
      {blocks.map((b, i) =>
        b.kind === "text" ? <RichText key={i} text={b.text} /> : b.kind === "samples" ? <SampleCards key={i} items={b.items} /> : <HandoffCard key={i} input={b.input} />,
      )}
    </div>
  );
}

/* ───────────────────────── Text: paragraphs, bullets, **bold** ───────────────────────── */

function inline(s: string) {
  return s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i} className="font-semibold text-cream">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let para: string[] = [];
  let list: { mark: string; text: string }[] = [];

  const flushPara = () => {
    if (!para.length) return;
    const lines = para;
    out.push(
      <p key={out.length}>
        {lines.map((l, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inline(l)}
          </Fragment>
        ))}
      </p>,
    );
    para = [];
  };
  const flushList = () => {
    if (!list.length) return;
    const items = list;
    out.push(
      <ul key={out.length} className="flex flex-col gap-1.5">
        {items.map((it, j) => (
          <li key={j} className="flex gap-2.5">
            {/^\d/.test(it.mark) ? (
              <span className="mt-[3px] shrink-0 font-mono text-[11px] text-ember">{it.mark.replace(/[.)]/, "")}</span>
            ) : (
              <span className="mt-[9px] size-[5px] shrink-0 rounded-full bg-ember" />
            )}
            <span>{inline(it.text)}</span>
          </li>
        ))}
      </ul>,
    );
    list = [];
  };

  for (const raw of text.split("\n")) {
    const l = raw.trimEnd();
    const m = l.match(/^\s*([-•*]|\d+[.)])\s+(.*)$/);
    if (!l.trim()) {
      flushPara();
      flushList();
    } else if (m) {
      flushPara();
      list.push({ mark: m[1], text: m[2] });
    } else {
      flushList();
      para.push(l);
    }
  }
  flushPara();
  flushList();

  return (
    <div className="flex flex-col gap-2.5 text-[15px] leading-[1.55] text-cream/85">{out}</div>
  );
}

/* ───────────────────────── Sample recommendation cards ───────────────────────── */

function SampleCards({ items }: { items: { slug: string; reason: string }[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      {items.map(({ slug, reason }, i) => {
        const s = SAMPLES.find((x) => x.slug === slug);
        if (!s) return null;
        const t = TIERS[s.tier];
        const demo = `/samples/${s.slug}`;
        return (
          <motion.article
            key={slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: i * 0.08 }}
            className="overflow-hidden rounded-[20px] border border-line bg-ink"
          >
            <a href={demo} onClick={reopenChatOnReturn} className="group relative block aspect-[2/1] overflow-hidden" aria-label={`Open the ${s.name} live demo`}>
              <Image
                src={s.image}
                alt=""
                fill
                sizes="(min-width: 640px) 380px, 92vw"
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                style={{ objectPosition: s.imagePosition ?? "50% 50%" }}
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <span className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] shadow ${TIER_STYLE[s.tier].pill}`}>
                {s.tier}
              </span>
              <span className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-3">
                <span className="min-w-0">
                  <span className="block truncate text-[18px] font-medium tracking-[-0.02em] text-white">{s.name}</span>
                  <span className="block truncate text-[12px] text-white/65">
                    {s.kind} · {s.style}
                  </span>
                </span>
                <span className="shrink-0 font-serif text-[28px] leading-none text-white">{t.price}</span>
              </span>
            </a>
            <div className="p-3">
              {reason && (
                <p className="flex gap-2 text-[13.5px] leading-snug text-cream/75">
                  <SparkIcon className="mt-[3px] size-3 shrink-0 text-ember" />
                  {reason}
                </p>
              )}
              <p className="mt-1.5 pl-5 text-[12px] text-cream/40">
                {t.pages} · live in {t.days} days · free hosting
              </p>
              <div className="mt-3 flex gap-2">
                <a
                  href={demo}
                  onClick={reopenChatOnReturn}
                  className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-cream text-[13.5px] font-semibold text-ink transition-colors hover:bg-ember"
                >
                  Open live demo <ArrowUpRightIcon className="size-3.5" />
                </a>
                <a
                  href={waLink(buildThisMessage(s))}
                  target="_blank"
                  rel="noopener"
                  className="flex h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-[13.5px] font-semibold text-cream transition-colors hover:border-wa/60"
                >
                  <WhatsAppIcon className="size-4 text-wa" /> Build this
                </a>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Ready-to-send WhatsApp message ───────────────────────── */

/** WhatsApp-style *bold* and _italic_ */
function waInline(s: string) {
  return s.split(/(\*[^*\n]+\*|_[^_\n]+_)/g).map((part, i) => {
    if (/^\*[^*]+\*$/.test(part)) return <strong key={i}>{part.slice(1, -1)}</strong>;
    if (/^_[^_]+_$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function HandoffCard({ input }: { input: HandoffInput }) {
  const msg = handoffMessage(input);
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="overflow-hidden rounded-[20px] border border-wa/20 bg-[#0B141A]"
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-3.5 py-2.5 text-[12px] text-[#8696A0]">
        <WhatsAppIcon className="size-4 shrink-0 text-wa" />
        <span className="shrink-0">To: CodeCult Studio</span>
        <span className="ml-auto truncate font-mono text-[10px] uppercase tracking-[0.12em] text-wa/80">{handoffTitle(input)}</span>
      </div>
      <div className="max-h-[260px] overflow-y-auto px-3 py-3" data-lenis-prevent>
        <div className="ml-auto w-fit max-w-[94%] whitespace-pre-line rounded-[12px] rounded-tr-[4px] bg-[#005C4B] px-3 py-2 text-[13px] leading-snug text-[#E9EDEF]">
          {waInline(msg)}
          <span className="ml-2 inline-block translate-y-0.5 text-[10px] text-[#8696A0]">ready ✓</span>
        </div>
      </div>
      <div className="px-3 pb-3">
        <a
          href={waLink(msg)}
          target="_blank"
          rel="noopener"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-wa text-[15px] font-semibold text-ink transition-transform hover:scale-[1.02]"
        >
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </a>
        <p className="mt-2 text-center text-[11.5px] text-[#8696A0]">Opens WhatsApp with this message typed. Just tap send.</p>
      </div>
    </motion.div>
  );
}

/* ───────────────────────── Small pieces ───────────────────────── */

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-2" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-cream/50"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

