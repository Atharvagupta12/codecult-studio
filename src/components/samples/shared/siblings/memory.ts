"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * Remembers (for this browser tab only) which samples the visitor has opened
 * and whether the "peek" was already shown for a niche. Nothing leaves the device.
 */

const SEEN = "cc:seen";
const listeners = new Set<() => void>();

function get(key: string) {
  try {
    return sessionStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function set(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* private mode: just don't remember */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function markSeen(slug: string) {
  const list = get(SEEN).split(",").filter(Boolean);
  if (!list.includes(slug)) set(SEEN, [...list, slug].join(","));
}

/** Slugs of every sample opened in this tab */
export function useSeen(): string[] {
  const raw = useSyncExternalStore(subscribe, () => get(SEEN), () => "");
  return useMemo(() => raw.split(",").filter(Boolean), [raw]);
}

export const peekDone = (niche: string) => get(`cc:peek:${niche}`) === "1";
export const markPeekDone = (niche: string) => set(`cc:peek:${niche}`, "1");
