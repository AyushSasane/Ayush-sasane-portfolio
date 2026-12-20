"use client";

import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/content/projects";

const STEP = 5200; // ms each screen stays up while the tour plays on its own (the tab's progress bar runs this long)

/**
 * A web project shown as a product tour: one large browser window and a row of module tabs under it.
 * The tour plays while on screen, pauses while the pointer or focus is inside, and stops once someone picks a tab.
 * The window tips back and settles flat as it scrolls in. Reduced motion: no tilt, no autoplay, instant swaps.
 */
export default function WebTour({ p }: { p: Project }) {
  const stops = p.tour ?? [];
  const n = stops.length;
  const calm = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const playing = auto && !calm && inView && !paused;

  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "start 0.25"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = useCallback((i: number) => {
    setAuto(false);
    setActive(i);
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = (to + n) % n;
    choose(i);
    tabs.current[i]?.focus();
    tabs.current[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onBlur = (e: FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
  };

  if (!n) return null;
  const caseStudy = `/work/${p.slug}/`;
  const host = p.link && !p.link.store ? p.link.href.replace(/^https?:\/\//, "").replace(/\/$/, "") : null;
  const id = `tour-${p.slug}`;

  return (
    <article aria-labelledby={`p-${p.slug}`} ref={rootRef}>
      <div className="grid grid-cols-1 items-end gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="text-sm font-medium text-muted">{p.category} · {p.platform}</p>
          <h3 id={`p-${p.slug}`} className="mt-3 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
            <a href={caseStudy} className="hover:underline hover:decoration-2 hover:underline-offset-[6px]">{p.name}</a>
          </h3>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-ink/80">{p.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <a href={caseStudy} className="group/b inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-ink">
            Case study<span className="sr-only">: {p.name}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" aria-hidden="true" />
          </a>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener" className="group/b inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold ring-1 ring-ink/15 transition-colors hover:ring-ink">
              {p.link.store ? "Google Play" : "Live site"}<span className="sr-only">: {p.name}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={onBlur}
      >
        <div
          ref={stageRef}
          className="relative mt-8 overflow-hidden rounded-[var(--radius-card)] px-[4%] pt-[5%] md:mt-10 md:px-[6%] md:pt-[4.5%]"
          style={{ backgroundColor: p.pastel ?? p.tint, perspective: "1800px" }}
        >
          <motion.div
            style={calm ? undefined : { rotateX, scale, y }}
            className="relative -mb-[9%] origin-bottom overflow-hidden rounded-t-xl bg-paper shadow-[0_2px_0_rgb(17_17_17/0.04),0_40px_80px_-30px_rgb(17_17_17/0.35)] ring-1 ring-ink/10 md:rounded-t-2xl"
          >
            {/* browser bar */}
            <div className="flex items-center gap-3 border-b border-line bg-surface/70 px-3 py-2 md:px-4 md:py-2.5" aria-hidden="true">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="size-2.5 rounded-full bg-ink/15" />
                <span className="size-2.5 rounded-full bg-ink/15" />
              </span>
              <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-paper px-3 py-1 text-xs font-medium text-muted ring-1 ring-ink/5 md:px-6 md:text-[13px]">
                <Lock className="size-3 shrink-0" />
                <span className="truncate">{host ?? p.name}</span>
              </span>
              <span className="w-[42px]" />
            </div>
            {/* screens */}
            <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="relative aspect-[4/3] bg-paper md:aspect-[2000/1093]">
              {stops.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.shot.src}
                  src={`${s.shot.src}-1600.webp`}
                  srcSet={`${s.shot.src}-800.webp 800w, ${s.shot.src}-1600.webp 1600w, ${s.shot.src}-2000.webp 2000w`}
                  sizes="(min-width: 1440px) 1180px, (min-width: 768px) 82vw, 92vw"
                  width={s.shot.w}
                  height={s.shot.h}
                  alt={i === active ? s.shot.alt : ""}
                  aria-hidden={i === active ? undefined : true}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={`absolute inset-0 size-full object-cover [object-position:var(--focus)] md:object-top ${calm ? "" : "transition-[opacity,scale] duration-700 ease-out"} ${i === active ? "scale-100 opacity-100" : "scale-[1.015] opacity-0"}`}
                  style={{ ["--focus" as string]: s.focus }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* module tabs */}
        <div
          role="tablist"
          aria-label={`${p.name} screens`}
          onKeyDown={onKey}
          className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mt-8 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
        >
          {stops.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.label}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`${id}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`${id}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                className="group/t w-[72%] shrink-0 snap-start text-left outline-offset-4 md:w-auto"
              >
                <span className="relative block h-0.5 overflow-hidden rounded-full bg-ink/10">
                  {/* while the tour plays, this bar's animation is the timer: when it ends, the next screen comes up */}
                  <span
                    key={on ? `${active}-${auto}` : "off"}
                    className={`absolute inset-y-0 left-0 rounded-full bg-accent ${on ? (auto && !calm ? `tour-progress ${playing ? "" : "tour-paused"}` : "w-full") : "w-0"}`}
                    style={{ animationDuration: `${STEP}ms` }}
                    onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                  />
                </span>
                <span className={`mt-4 block font-semibold transition-colors ${on ? "text-ink" : "text-muted group-hover/t:text-ink"}`}>{s.label}</span>
                <span className={`mt-1 block text-sm leading-snug transition-colors ${on ? "text-ink/75" : "text-muted/80"}`}>{s.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
