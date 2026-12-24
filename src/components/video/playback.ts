"use client";

import { useSyncExternalStore } from "react";

/**
 * One reel plays at a time.
 * Every player reports how much of it is on screen; the most visible one
 * (at least 60%) plays muted, the rest pause. A reel the visitor tapped
 * ("pinned") keeps playing while it's still reasonably visible.
 */

type Entry = { ratio: number; play: () => void; pause: () => void; order: number; blocked: boolean };

const entries = new Map<string, Entry>();
let active: string | null = null;
let pinned: string | null = null;
let counter = 0;
let scheduled = false;

const MIN = 0.6;

function decide() {
  scheduled = false;
  let next: string | null = null;
  if (pinned && (entries.get(pinned)?.ratio ?? 0) >= 0.25) next = pinned;
  else {
    pinned = null;
    let best: Entry | undefined;
    for (const [id, e] of entries) {
      if (e.blocked || e.ratio < MIN) continue;
      // Prefer the clearly more visible one; when about equal, the one first on the page
      if (!best || e.ratio > best.ratio + 0.05 || (e.ratio >= best.ratio - 0.05 && e.order < best.order)) {
        best = e;
        next = id;
      }
    }
  }
  if (next === active) return;
  if (active) entries.get(active)?.pause();
  active = next;
  if (next) entries.get(next)?.play();
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(decide);
}

export const playback = {
  register(id: string, e: Pick<Entry, "play" | "pause">) {
    entries.set(id, { ...e, ratio: 0, order: counter++, blocked: false });
  },
  unregister(id: string) {
    entries.delete(id);
    if (active === id) active = null;
    if (pinned === id) pinned = null;
    schedule();
  },
  setRatio(id: string, ratio: number) {
    const e = entries.get(id);
    if (!e) return;
    e.ratio = ratio;
    // Leaving the screen clears a manual pause, so it can autoplay next time
    if (ratio === 0) e.blocked = false;
    schedule();
  },
  /** The visitor started this one: it wins over the others */
  pin(id: string) {
    const e = entries.get(id);
    if (e) e.blocked = false;
    pinned = id;
    if (active && active !== id) entries.get(active)?.pause();
    active = id;
  },
  /** The visitor paused this one: don't autoplay it again until it leaves the screen */
  block(id: string) {
    const e = entries.get(id);
    if (e) e.blocked = true;
    if (pinned === id) pinned = null;
    if (active === id) active = null;
    schedule();
  },
};

const noop = () => () => {};

const REDUCE = "(prefers-reduced-motion: reduce)";
const onReduceChange = (cb: () => void) => {
  const m = window.matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** Reduced motion, read in a hydration-safe way (false on the server and during hydration). */
export function useReducedMotionSafe() {
  return useSyncExternalStore(onReduceChange, () => window.matchMedia(REDUCE).matches, () => false);
}

/** True when the browser's data saver is on (then nothing autoplays). */
export function useSaveData() {
  return useSyncExternalStore(
    noop,
    () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
    () => false,
  );
}

export const THRESHOLDS = [0, 0.15, 0.25, 0.4, 0.6, 0.75, 0.9, 1];
