"use client";
import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { introSkipped, markIntroDone, markIntroRevealed } from "./intro-state";

const ease = [0.22, 1, 0.36, 1] as const;
const travel = [0.76, 0, 0.24, 1] as const;

const name = ["A", "y", "u", "s", "h", "."];

/**
 * Home-page intro: "build with" fades in over frosted glass, then "Ayush." types itself out and the
 * cursor blinks twice and goes. The tagline fades, the glass clears,
 * and "Ayush." travels into the navbar (a FLIP: measure both boxes, then translate and scale the
 * same text until it sits exactly on the real logo, which then takes over).
 */
export function Intro() {
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const tagline = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const chars = useRef<(HTMLSpanElement | null)[]>([]);
  const cursor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Plays on every fresh load of the home page; not again when you come back to it inside the same load.
    const playedThisLoad = document.documentElement.classList.contains("intro-done");
    if (introSkipped() || playedThisLoad) {
      markIntroDone();
      setGone(true);
      return;
    }

    const el = root.current!;
    el.style.animation = "none"; // scripts are running, so the CSS failsafe is not needed
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let cancelled = false;
    const running: { stop: () => void }[] = [];
    const run = (...args: Parameters<typeof animate>) => {
      const a = animate(...args);
      running.push(a);
      return a;
    };
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      running.forEach((a) => a.stop());
      document.body.style.overflow = prevOverflow;
      markIntroDone();
      setGone(true);
    };

    (async () => {
      await document.fonts?.ready;
      if (cancelled) return;

      // 1. The tagline, then the cursor arrives where the name will start.
      run(tagline.current!, { opacity: [0, 1], y: [12, 0] }, { duration: 0.7, ease });
      const caret = cursor.current!;
      const placeCaret = (i: number) => {
        const c = chars.current[i]!;
        caret.style.left = `${i < 0 ? 0 : c.offsetLeft + c.offsetWidth}px`;
      };
      caret.style.left = `${chars.current[0]!.offsetLeft}px`;
      await wait(350);
      if (cancelled) return;
      caret.style.opacity = "1";
      await wait(220);

      // 2. Type "Ayush." one character at a time, each one easing in, with a human, uneven rhythm.
      const rhythm = [0, 115, 95, 120, 105, 170];
      for (let i = 0; i < name.length; i++) {
        await wait(rhythm[i]);
        if (cancelled) return;
        run(chars.current[i]!, { opacity: [0, 1] }, { duration: 0.12, ease: "easeOut" });
        placeCaret(i);
      }

      // 3. The cursor blinks twice, then disappears.
      for (const o of ["0", "1", "0", "1"]) {
        await wait(260);
        if (cancelled) return;
        caret.style.opacity = o;
      }
      await wait(240);
      if (cancelled) return;
      run(caret, { opacity: 0 }, { duration: 0.15 });

      // 4. The tagline goes with it; "Ayush." stays as the only thing on screen.
      await run(tagline.current!, { opacity: 0, y: -8 }, { duration: 0.4, ease });
      if (cancelled) return;

      // 5. FLIP into the navbar logo while the glass clears.
      const logo = document.getElementById("site-logo");
      const from = word.current!.getBoundingClientRect();
      const to = logo?.getBoundingClientRect();
      // The page rises in under the clearing glass, in the same beat as the name's journey.
      markIntroRevealed();
      run(glass.current!, { opacity: 0 }, { duration: 1, ease: "easeInOut" });
      if (to && to.width > 0) {
        await run(
          word.current!,
          { x: to.left - from.left, y: to.top - from.top, scale: to.width / from.width },
          { duration: 1, ease: travel },
        );
      } else {
        await run(word.current!, { opacity: 0 }, { duration: 0.4 });
      }
      finish();
    })();

    // Any click or key skips straight to the site.
    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });
    return () => {
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      if (!cancelled) {
        cancelled = true;
        running.forEach((a) => a.stop());
        document.body.style.overflow = prevOverflow;
      }
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="intro fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      <div ref={glass} className="absolute inset-0 bg-paper/70 backdrop-blur-2xl" />
      <div className="relative flex h-full flex-col items-center justify-center px-5">
        <span ref={tagline} className="font-display text-[clamp(1.1rem,2.4vw,1.75rem)] font-medium tracking-[0.02em] text-muted" style={{ opacity: 0 }}>
          build with
        </span>
        {/* Same classes as the navbar logo, only bigger, so the text that lands is identical.
            Every character takes its space from the start (hidden, not absent), so the word never shifts while it types. */}
        <span ref={word} className="relative mt-1 inline-block origin-top-left font-display text-[clamp(4.5rem,17vw,13rem)] font-extrabold leading-[1.3333] tracking-tight">
          {name.map((ch, i) => (
            <span key={i} ref={(el) => { chars.current[i] = el; }} className={ch === "." ? "text-accent" : undefined} style={{ opacity: 0 }}>
              {ch}
            </span>
          ))}
          <span ref={cursor} className="absolute top-[0.25em] ml-[0.04em] h-[0.86em] w-[0.055em] rounded-full bg-accent" style={{ opacity: 0 }} />
        </span>
      </div>
    </div>
  );
}
