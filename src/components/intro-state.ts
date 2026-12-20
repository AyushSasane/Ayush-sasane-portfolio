"use client";
import { useSyncExternalStore } from "react";

/**
 * Intro progress. "Revealed" turns true the moment the glass starts to clear, so the hero rises in
 * together with "Ayush." travelling to the navbar; "done" turns true when it lands on the logo.
 * The inline script in layout.tsx adds `intro-skip` to <html> before first paint when the intro should not play:
 * any page other than the home page, a link to a section (#work), or reduced motion. Every fresh load of the home page plays it.
 */
const listeners = new Set<() => void>();
let done = false;
let revealed = false;
const notify = () => listeners.forEach((l) => l());

export function introSkipped() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("intro-skip");
}

export function markIntroRevealed() {
  if (revealed) return;
  revealed = true;
  notify();
}

export function markIntroDone() {
  if (done) return;
  done = revealed = true;
  document.documentElement.classList.add("intro-done");
  notify();
}

/** True once the hero should animate in: from the start of the glass clearing, or straight away when there is no intro. */
export function useIntroRevealed() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => revealed || done || introSkipped(),
    () => false,
  );
}
