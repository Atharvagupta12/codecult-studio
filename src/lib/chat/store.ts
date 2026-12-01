"use client";

import { useSyncExternalStore } from "react";
import { HOME_OPTIONS, respond } from "./bot";
import type { Ask, Flow, Msg, Option, Reply } from "./types";

/**
 * Chat state for the landing page, outside React so the hero bar, the floating
 * buttons and the panel all share it. Everything is saved in sessionStorage, so
 * the conversation survives opening a sample demo (a full page load) and coming back.
 */

export type ChatState = { open: boolean; messages: Msg[]; options: Option[]; ask: Ask | null; flow: Flow | null; typing: boolean };

const KEY = "cc:chat:v2";
const REOPEN = "cc:chat:reopen";
/** Longest message a visitor can type */
export const MAX_CHARS = 400;

const FRESH: ChatState = { open: false, messages: [], options: HOME_OPTIONS, ask: null, flow: null, typing: false };

let state: ChatState = FRESH;
let loaded = false;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<ChatState> | null;
    const reopen = sessionStorage.getItem(REOPEN) === "1";
    sessionStorage.removeItem(REOPEN);
    if (saved && Array.isArray(saved.messages) && Array.isArray(saved.options)) {
      state = { ...state, messages: saved.messages, options: saved.options, ask: saved.ask ?? null, flow: saved.flow ?? null };
    }
    state = { ...state, open: reopen || location.hash === "#ask" };
  } catch {
    /* private mode: start fresh */
  }
}

function save() {
  try {
    const { messages, options, ask, flow } = state;
    sessionStorage.setItem(KEY, JSON.stringify({ messages, options, ask, flow }));
  } catch {
    /* storage blocked: keep going in memory */
  }
}

function set(patch: Partial<ChatState>) {
  state = { ...state, ...patch };
  save();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

function snapshot() {
  load();
  return state;
}

/** Whole chat state (for the panel) */
export function useChat() {
  return useSyncExternalStore(subscribe, snapshot, () => FRESH);
}

/** Just whether the panel is open (for launch buttons) */
export function useChatOpen() {
  return useSyncExternalStore(subscribe, () => snapshot().open, () => false);
}

/* ───────────────────────── Actions ───────────────────────── */

export const openChat = () => set({ open: true });
export const closeChat = () => set({ open: false });

/** Call before leaving for a sample demo: the chat reopens when they come back. */
export function reopenChatOnReturn() {
  try {
    sessionStorage.setItem(REOPEN, "1");
  } catch {
    /* ignore */
  }
}

export function resetChat() {
  clearTimeout(timer);
  set({ ...FRESH, open: true });
}

/** Show the visitor's message, a short "typing…", then the bot's reply. */
function exchange(userText: string, r: Reply) {
  clearTimeout(timer);
  set({ messages: [...state.messages, { from: "user", text: userText }], options: [], ask: null, typing: true });
  const delay = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 550;
  timer = setTimeout(() => {
    set({
      typing: false,
      messages: [...state.messages, { from: "bot", blocks: r.blocks, tag: r.tag }],
      options: r.options,
      ask: r.ask,
      flow: r.flow,
    });
  }, delay);
}

/** A tapped button */
export function choose(o: Option) {
  if (state.typing) return;
  if (o.kind === "toggle" && state.flow) {
    const picked = state.flow.multi ?? [];
    const multi = picked.includes(o.value!) ? picked.filter((x) => x !== o.value) : [...picked, o.value!];
    return set({ flow: { ...state.flow, multi } });
  }
  const label = o.action === "multi" ? (state.flow?.multi?.length ? state.flow.multi.join(", ") : "Not sure yet") : o.label.replace(/^[✦↩✕←]\s*/, "");
  exchange(label, respond({ option: o }, state.flow));
}

/** A typed message */
export function sendText(raw: string) {
  const t = raw.trim().slice(0, MAX_CHARS);
  if (!t || state.typing) return;
  exchange(t, respond({ text: t }, state.flow));
}
