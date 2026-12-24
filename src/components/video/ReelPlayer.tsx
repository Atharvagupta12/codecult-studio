"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { VideoSrc } from "@/data/services/types";
import { posterUrl, videoUrl } from "@/lib/media";
import { Todo } from "../service/Todo";
import { PauseIcon, PlayIcon, SoundIcon } from "../ui/service-icons";
import { THRESHOLDS, playback, useReducedMotionSafe, useSaveData } from "./playback";
import { ReelPoster } from "./ReelPoster";

type Props = {
  src?: VideoSrc;
  poster?: string;
  title: string;
  type?: string;
  /** Placeholder colour while there's no video */
  tint: string;
  /** Video width to request (720 for cards, 1080 for the hero) */
  width?: number;
  /** Load straight away (hero) instead of when it gets near the screen */
  eager?: boolean;
  compact?: boolean;
  /** 16:9 video: shown whole, on a blurred copy of its poster */
  landscape?: boolean;
  /** Second of the video used as the poster */
  posterAt?: number;
  className?: string;
};

/**
 * A vertical 9:16 reel.
 * - The 9:16 box is fixed, so nothing shifts while it loads.
 * - Poster and video load only when the reel gets near the screen.
 * - Plays muted when it's the most visible reel (one at a time); pauses off screen.
 * - Tap for sound. No autoplay with reduced motion or data saver: a play button instead.
 */
export function ReelPlayer({ src, poster, title, type, tint, width = 720, eager = false, compact = false, landscape = false, posterAt, className = "" }: Props) {
  const url = videoUrl(src, width);
  const posterSrc = posterUrl(src, width, poster, posterAt);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const reduce = useReducedMotionSafe();
  const saveData = useSaveData();
  const auto = !reduce && !saveData;
  const autoRef = useRef(auto);
  const [near, setNear] = useState(eager);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    autoRef.current = auto;
  }, [auto]);

  // Load only when close to the screen
  useEffect(() => {
    if (near || !url || !box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "500px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near, url]);

  // Take part in "one reel at a time"
  useEffect(() => {
    const v = video.current;
    if (!url || !near || !v || !box.current) return;
    playback.register(id, {
      play: () => {
        if (!autoRef.current && !started.current) return;
        v.play().catch(() => {});
      },
      pause: () => {
        v.pause();
        v.muted = true;
        setMuted(true);
      },
    });
    const io = new IntersectionObserver(([e]) => playback.setRatio(id, e.isIntersecting ? e.intersectionRatio : 0), { threshold: THRESHOLDS });
    io.observe(box.current);
    return () => {
      io.disconnect();
      playback.unregister(id);
    };
  }, [id, url, near]);

  /** Tapping the reel: start it with sound, or toggle the sound */
  function tap() {
    const v = video.current;
    if (!v) return;
    started.current = true;
    if (v.paused) {
      v.muted = false;
      setMuted(false);
      playback.pin(id);
      v.play().catch(() => {});
      return;
    }
    const m = !v.muted;
    v.muted = m;
    setMuted(m);
    if (!m) playback.pin(id);
  }

  function togglePause() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      started.current = true;
      playback.pin(id);
      v.play().catch(() => {});
    } else {
      v.pause();
      playback.block(id);
    }
  }

  const ready = url && !failed;

  return (
    <div ref={box} className={`relative aspect-[9/16] w-full overflow-hidden bg-ink-3 ${className}`}>
      {!ready || !posterSrc ? <ReelPoster title={title} type={type} tint={tint} compact={compact} label={ready ? "Tap to play" : "Preview soon"} /> : null}

      {ready && (
        <>
          {landscape && near && posterSrc && (
            <div aria-hidden className="absolute inset-0 scale-125 bg-cover bg-center opacity-50 blur-2xl" style={{ backgroundImage: `url("${posterSrc}")` }} />
          )}
          <video
            ref={video}
            src={near ? url : undefined}
            poster={near ? posterSrc : undefined}
            muted
            loop
            playsInline
            preload={eager ? "metadata" : "none"}
            disablePictureInPicture
            controlsList="nodownload noplaybackrate"
            aria-label={`${title}${type ? `, ${type}` : ""}`}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
            }}
            className={`absolute inset-0 size-full ${landscape ? "object-contain" : "object-cover"}`}
          />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />

          {/* Whole reel = sound / play button */}
          <button
            type="button"
            onClick={tap}
            aria-label={!playing ? `Play ${title} with sound` : muted ? `Turn on sound for ${title}` : `Mute ${title}`}
            className="absolute inset-0 z-10 grid place-items-center"
          >
            {!playing && !auto && (
              <span className="grid size-16 place-items-center rounded-full bg-cream/90 text-ink shadow-2xl">
                <PlayIcon className="size-6 translate-x-0.5" />
              </span>
            )}
          </button>

          {/* Controls */}
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between ${compact ? "p-2.5" : "p-3.5"}`}>
            <button
              type="button"
              onClick={togglePause}
              aria-label={playing ? `Pause ${title}` : `Play ${title}`}
              className="pointer-events-auto grid size-11 place-items-center rounded-full bg-black/45 text-cream backdrop-blur-md transition-colors hover:bg-black/65"
            >
              {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4 translate-x-px" />}
            </button>
            <span aria-hidden className="flex h-9 items-center gap-1.5 rounded-full bg-black/45 px-3 text-[12px] font-medium text-cream backdrop-blur-md">
              <SoundIcon muted={muted} className="size-4" />
              {muted && !compact && <span>Tap for sound</span>}
            </span>
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-cream/15">
            <div ref={bar} className="h-full origin-left bg-ember" style={{ transform: "scaleX(0)" }} />
          </div>
        </>
      )}

      {!url && (
        <span className="absolute left-3 top-9 z-20">
          <Todo>Video ID for “{title}”</Todo>
        </span>
      )}
    </div>
  );
}
