"use client";

import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/content/projects";

const STEP = 5200; // ms each screen stays up while the tour plays on its own (the tab's progress bar runs this long)

/**
 * A web project as a product tour that fits one screen: on a dark panel, the project and its modules on the left,
 * the browser window on the right. On phones the modules become a row of chips above the screen, so switching never
 * needs a scroll. The tour plays while on screen, pauses while the pointer or focus is inside, and stops once someone
 * picks a module. Reduced motion: no tilt, no autoplay, instant swaps.
 */
export default function WebTour({ p }: { p: Project }) {
  const stops = p.tour ?? [];
  const n = stops.length;
  const calm = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const playing = auto && !calm && inView && !paused;

  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start end", "start 0.3"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // phones: keep the active chip in view inside its row (only the row scrolls, never the page)
  useEffect(() => {
    const list = listRef.current;
    const tab = tabs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const left = tab.offsetLeft - list.offsetLeft - parseFloat(getComputedStyle(list).paddingLeft);
    list.scrollTo({ left, behavior: calm ? "auto" : "smooth" });
  }, [active, calm]);

  const choose = useCallback((i: number) => {
    setAuto(false);
    setActive(i);
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = (to + n) % n;
    choose(i);
    tabs.current[i]?.focus({ preventScroll: true });
  };

  const onBlur = (e: FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
  };

  if (!n) return null;
  const caseStudy = `/work/${p.slug}/`;
  const host = p.link && !p.link.store ? p.link.href.replace(/^https?:\/\//, "").replace(/\/$/, "") : null;
  const id = `tour-${p.slug}`;
  const now = stops[active];

  const buttons = (
    <div className="flex flex-wrap gap-2">
      <a href={caseStudy} className="group/b inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent">
        Case study<span className="sr-only">: {p.name}</span>
        <ArrowUpRight className="size-4 transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" aria-hidden="true" />
      </a>
      {p.link && (
        <a href={p.link.href} target="_blank" rel="noopener" className="group/b inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-paper ring-1 ring-white/25 transition-colors hover:ring-white">
          {p.link.store ? "Google Play" : "Live site"}<span className="sr-only">: {p.name}</span>
          <ArrowUpRight className="size-4 transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );

  return (
    <article
      ref={rootRef}
      aria-labelledby={`p-${p.slug}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={onBlur}
      className="relative overflow-hidden rounded-[var(--radius-card)] bg-ink text-paper lg:grid lg:min-h-[clamp(34rem,calc(100svh-10rem),42rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      {/* project and modules */}
      <div className="flex min-h-0 flex-col p-6 pb-0 md:p-10 md:pb-0 lg:px-12 lg:pr-4 lg:pt-10">
        <p className="text-sm font-medium text-white/60">{p.category} · {p.platform}</p>
        <h3 id={`p-${p.slug}`} className="mt-3 font-display text-[clamp(2rem,3.2vw,2.875rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
          <a href={caseStudy} className="hover:underline hover:decoration-2 hover:underline-offset-[6px]">{p.name}</a>
        </h3>
        <p className="mt-4 max-w-xl text-pretty text-white/70 [@media(min-width:64rem)_and_(max-height:46rem)]:hidden">{p.summary}</p>
        <div className="mt-6 lg:hidden">{buttons}</div>

        <div
          ref={listRef}
          role="tablist"
          aria-label={`${p.name} screens`}
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="-mx-6 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:mt-7 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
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
                className={`group/t relative shrink-0 snap-start overflow-hidden rounded-full px-4 py-2.5 text-left text-sm font-semibold outline-offset-2 transition-colors lg:rounded-none lg:py-2.5 lg:pl-5 lg:pr-0 lg:text-base ${
                  on ? "bg-white/10 text-paper lg:bg-transparent" : "text-white/55 hover:text-paper"
                }`}
              >
                {/* track: under the chip on phones, down the left edge on desktop */}
                <span aria-hidden="true" className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full lg:bottom-0 lg:left-0 lg:right-auto lg:top-0 lg:h-auto lg:w-0.5 bg-transparent lg:bg-white/15" />
                {/* while the tour plays, this bar's animation is the timer: when it ends, the next screen comes up */}
                <span
                  aria-hidden="true"
                  key={on ? `${active}-${auto}` : "off"}
                  className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full lg:bottom-0 lg:left-0 lg:right-auto lg:top-0 lg:h-auto lg:w-0.5 bg-accent ${
                    on ? (auto && !calm ? `tour-progress ${playing ? "" : "tour-paused"}` : "") : "opacity-0"
                  }`}
                  style={{ animationDuration: `${STEP}ms` }}
                  onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                />
                <span className="block whitespace-nowrap">{s.label}</span>
                <span className={`hidden overflow-hidden transition-[grid-template-rows] duration-500 ease-out lg:grid ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <span className="min-h-0 pt-1 text-sm font-normal leading-snug text-white/65">{s.text}</span>
                </span>
              </button>
            );
          })}
        </div>
        {/* the active module's line, on phones */}
        <p key={active} className="tour-fade mt-3 min-h-[2.75rem] text-sm leading-snug text-white/65 lg:hidden" aria-hidden="true">{now.text}</p>

        <div className="mt-auto hidden pb-10 pt-6 lg:block">{buttons}</div>
      </div>

      {/* the browser window */}
      <div className="relative mt-6 flex min-h-0 items-center px-6 md:px-10 lg:mt-0 lg:py-10 lg:pl-4 lg:pr-12" style={{ perspective: "1800px" }}>
        <motion.div
          style={calm ? undefined : { rotateX, scale }}
          className="relative -mb-12 w-full origin-bottom overflow-hidden rounded-t-xl bg-paper shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/15 md:-mb-16 md:rounded-t-2xl lg:mb-0 lg:rounded-2xl"
        >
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
          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="relative aspect-[4/5] bg-paper sm:aspect-[4/3] md:aspect-[2000/1093]">
            {stops.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.shot.src}
                src={`${s.shot.src}-1600.webp`}
                srcSet={`${s.shot.src}-800.webp 800w, ${s.shot.src}-1600.webp 1600w, ${s.shot.src}-2000.webp 2000w`}
                sizes="(min-width: 1440px) 860px, (min-width: 1024px) 60vw, 92vw"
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
    </article>
  );
}
