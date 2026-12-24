"use client";

import { motion, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { VideoSrc } from "@/data/services/types";
import { posterUrl, videoUrl } from "@/lib/media";
import { Todo } from "../service/Todo";
import { PlayIcon } from "../ui/service-icons";
import { THRESHOLDS, playback, useReducedMotionSafe, useSaveData } from "./playback";
import { ReelPoster } from "./ReelPoster";

type Props = { raw?: VideoSrc; edited?: VideoSrc; rawPoster?: string; editedPoster?: string; title: string };

/**
 * Raw vs edited: the same clip twice, with a draggable split (keyboard: ← →).
 * Both videos stay in sync and play muted while on screen.
 * With data saver on, it becomes a Raw / Edited toggle that loads one video at a time.
 */
export function BeforeAfter({ raw, edited, rawPoster, editedPoster, title }: Props) {
  const rawUrl = videoUrl(raw, 720);
  const editedUrl = videoUrl(edited, 720);
  const ready = !!(rawUrl && editedUrl);
  const saveData = useSaveData();
  const reduce = useReducedMotionSafe();
  const auto = !saveData && !reduce;
  const mode: "split" | "toggle" = saveData ? "toggle" : "split";

  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const rawV = useRef<HTMLVideoElement>(null);
  const editV = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [side, setSide] = useState<"raw" | "edited">("edited");
  const started = useRef(false);
  const autoRef = useRef(auto);
  useEffect(() => {
    autoRef.current = auto;
  }, [auto]);

  // Split position (% from the left)
  const pos = useMotionValue(50);
  const clip = useTransform(pos, (p) => `inset(0 ${100 - p}% 0 0)`);
  const left = useTransform(pos, (p) => `${p}%`);
  const [value, setValue] = useState(50);
  useMotionValueEvent(pos, "change", (v) => setValue(Math.round(v)));
  const dragging = useRef(false);

  useEffect(() => {
    if (near || !box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);

  // Play both while visible (one player at a time across the page)
  useEffect(() => {
    if (!ready || !near || !box.current) return;
    const both = () => [rawV.current, editV.current].filter(Boolean) as HTMLVideoElement[];
    playback.register(id, {
      play: () => {
        if (!autoRef.current && !started.current) return;
        both().forEach((v) => v.play().catch(() => {}));
      },
      pause: () => both().forEach((v) => v.pause()),
    });
    const io = new IntersectionObserver(([e]) => playback.setRatio(id, e.isIntersecting ? e.intersectionRatio : 0), { threshold: THRESHOLDS });
    io.observe(box.current);
    return () => {
      io.disconnect();
      playback.unregister(id);
    };
  }, [id, ready, near]);

  // Keep the raw clip in step with the edited one
  function sync() {
    const a = editV.current;
    const b = rawV.current;
    if (a && b && Math.abs(a.currentTime - b.currentTime) > 0.12) b.currentTime = a.currentTime;
  }

  function start() {
    started.current = true;
    playback.pin(id);
    [rawV.current, editV.current].forEach((v) => v?.play().catch(() => {}));
  }

  function setFromClient(x: number) {
    const r = box.current?.getBoundingClientRect();
    if (r) pos.set(Math.min(96, Math.max(4, ((x - r.left) / r.width) * 100)));
  }

  /** Toggle mode: swap clips, keeping the time */
  function show(next: "raw" | "edited") {
    const from = next === "raw" ? editV.current : rawV.current;
    const to = next === "raw" ? rawV.current : editV.current;
    if (from && to) {
      to.currentTime = from.currentTime;
      if (!from.paused) {
        from.pause();
        to.play().catch(() => {});
      }
    }
    setSide(next);
  }

  const videoProps = { muted: true, loop: true, playsInline: true, preload: "none" as const, disablePictureInPicture: true, className: "absolute inset-0 size-full object-cover" };

  return (
    <figure className="mx-auto w-full max-w-[400px]">
      <div
        ref={box}
        className={`relative aspect-[9/16] w-full select-none overflow-hidden rounded-[28px] border border-cream/10 bg-ink-3 shadow-[0_60px_140px_-40px_rgba(0,0,0,0.9)] ${mode === "split" ? "cursor-ew-resize touch-pan-y" : ""}`}
        onPointerDown={(e) => {
          if (mode !== "split") return;
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          setFromClient(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && setFromClient(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {ready ? (
          <>
            {/* Edited (full) */}
            <video
              ref={editV}
              {...videoProps}
              src={near && (mode === "split" || side === "edited") ? editedUrl : undefined}
              poster={near ? posterUrl(edited, 720, editedPoster) : undefined}
              aria-label={`${title}: edited`}
              onTimeUpdate={sync}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              style={mode === "toggle" && side !== "edited" ? { opacity: 0 } : undefined}
            />
            {/* Raw (clipped to the left of the handle) */}
            <motion.div className="absolute inset-0" style={mode === "split" ? { clipPath: clip } : { opacity: side === "raw" ? 1 : 0 }}>
              <video
                ref={rawV}
                {...videoProps}
                src={near && (mode === "split" || side === "raw") ? rawUrl : undefined}
                poster={near ? posterUrl(raw, 720, rawPoster) : undefined}
                aria-label={`${title}: raw footage`}
              />
            </motion.div>
          </>
        ) : (
          <>
            <ReelPoster title="Edited" type="After" tint="#ff5a1f" label="Example clip coming soon" />
            <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
              <div className="absolute inset-0 [filter:grayscale(0.85)_contrast(0.8)_brightness(0.85)]">
                <ReelPoster title="Raw" type="Before" tint="#6d6258" label="Example clip coming soon" />
              </div>
            </motion.div>
            <span className="absolute inset-x-0 top-12 z-20 flex justify-center">
              <Todo>Raw + edited video IDs</Todo>
            </span>
          </>
        )}

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/85 backdrop-blur">
          Raw
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-ember px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
          Edited
        </span>

        {/* Handle */}
        {mode === "split" && (
          <motion.div className="absolute inset-y-0 z-10 w-0" style={{ left }}>
            <span className="absolute inset-y-0 -left-px w-[2px] bg-ember shadow-[0_0_24px_rgba(255,90,31,0.8)]" />
            <button
              type="button"
              role="slider"
              aria-label="Compare raw and edited clip"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
              aria-valuetext={`${value}% raw`}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") pos.set(Math.max(4, pos.get() - 5));
                if (e.key === "ArrowRight") pos.set(Math.min(96, pos.get() + 5));
              }}
              className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ember text-ink shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </button>
          </motion.div>
        )}

        {/* Play button when nothing autoplays */}
        {ready && !playing && !auto && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play ${title}`}
            className="absolute bottom-4 left-1/2 z-20 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-cream/90 text-ink shadow-2xl"
          >
            <PlayIcon className="size-5 translate-x-0.5" />
          </button>
        )}
      </div>

      {mode === "toggle" && (
        <div role="group" aria-label="Show clip" className="mx-auto mt-4 flex w-fit gap-1 rounded-full border border-line p-1">
          {(["raw", "edited"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={side === s}
              onClick={() => show(s)}
              className={`rounded-full px-5 py-2 text-[14px] font-medium capitalize transition-colors ${side === s ? "bg-cream text-ink" : "text-cream/60"}`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <figcaption className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-cream/40">
        {mode === "split" ? "← Drag to compare →" : "Tap to compare"}
      </figcaption>
    </figure>
  );
}
