"use client";
import { useSyncExternalStore } from "react";

/**
 * Whether the home-page intro has finished (or was skipped).
 * The inline script in layout.tsx adds `intro-skip` to <html> before first paint when the intro should not play:
 * any page other than the home page, a repeat visit in this tab, or reduced motion.
 */
const listeners = new Set<() => void>();
let done = false;

export const INTRO_SEEN_KEY = "intro-seen";

export function introSkipped() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("intro-skip");
}

export function markIntroDone() {
  if (done) return;
  done = true;
  document.documentElement.classList.add("intro-done");
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {}
  listeners.forEach((l) => l());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => done || introSkipped(),
    () => false,
  );
}
