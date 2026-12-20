"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FocusEvent, type KeyboardEvent } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import styles from "./PhoneDeck.module.css";

export type DeckProject = {
  name: string;
  type: string; // e.g. "Community app"
  platform: string; // e.g. "Android"
  stat?: string; // e.g. "1K+ installs"
  text: string; // one or two sentences
  screen: string; // image path
  screenSet?: string; // srcset for the screen
  screenAlt: string;
  bg: string; // pastel background for the details panel
  caseStudy: string; // e.g. "/work/spoki/"
  link?: { label: string; href: string; store?: boolean }; // Google Play or live site
};

const DESKTOP = "(min-width: 760px)";

function useMedia(query: string) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

function Phone({ q }: { q: DeckProject }) {
  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={q.screen} srcSet={q.screenSet} sizes="(min-width: 760px) 240px, 200px" alt={q.screenAlt} loading="lazy" decoding="async" draggable={false} />
      </div>
    </div>
  );
}

type Props = {
  projects: DeckProject[];
  /** ms between automatic switches on desktop; 0 turns it off */
  interval?: number;
};

/**
 * Desktop: phones fanned like a hand of cards. The active one lifts to the front and a coloured panel below
 * shows its details. It cycles on its own while on screen, pauses while the pointer or focus is inside,
 * and stops for good once the visitor hovers, taps, focuses or uses the arrow keys.
 * Mobile (< 760px): a swipeable row of phones; the one in the middle is active.
 * Both layouts are in the markup and CSS picks one, so the static page never jumps between them.
 */
export default function PhoneDeck({ projects, interval = 2800 }: Props) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(interval > 0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const desktop = useMedia(DESKTOP);
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  const wrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const cycling = auto && desktop && !calm;

  // only cycle while the deck is on screen
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!cycling || paused || !inView) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), interval);
    return () => window.clearInterval(id);
  }, [cycling, paused, inView, interval, n]);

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
    cards.current[i]?.focus();
  };

  const onBlur = (e: FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
  };

  // mobile: the phone closest to the middle of the row is active
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = rail.scrollLeft + rail.clientWidth / 2;
        let best = 0;
        let bestD = Infinity;
        Array.from(rail.children).forEach((c, i) => {
          const el = c as HTMLElement;
          const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollTo = (i: number) => {
    const rail = railRef.current;
    const el = rail?.children[i] as HTMLElement | undefined;
    if (!rail || !el) return;
    rail.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - rail.clientWidth / 2, behavior: calm ? "auto" : "smooth" });
  };

  const p = projects[active];

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={onBlur}
    >
      <div className={styles.deck} role="group" aria-label="Projects, use the arrow keys to switch" onKeyDown={onKey}>
        {projects.map((q, i) => {
          const off = i - (n - 1) / 2;
          const isActive = i === active;
          return (
            <button
              key={q.name}
              ref={(el) => {
                cards.current[i] = el;
              }}
              type="button"
              className={styles.card}
              style={{ "--off": off, "--abs": Math.abs(off), zIndex: isActive ? 10 : 5 - Math.abs(off) } as CSSProperties}
              data-active={isActive}
              onMouseEnter={() => choose(i)}
              onFocus={() => choose(i)}
              onClick={() => choose(i)}
              aria-label={q.name}
              aria-pressed={isActive}
              tabIndex={isActive ? 0 : -1}
            >
              <Phone q={q} />
            </button>
          );
        })}
      </div>

      <div ref={railRef} className={styles.rail} role="group" aria-label="Projects">
        {projects.map((q, i) => (
          <button key={q.name} type="button" className={styles.railItem} data-active={i === active} onClick={() => scrollTo(i)} aria-label={q.name} aria-pressed={i === active}>
            <Phone q={q} />
          </button>
        ))}
      </div>

      <p className={styles.hint}>
        <span className={styles.hintDesk}>Hover a phone, or use the arrow keys</span>
        <span className={styles.hintMob}>Swipe to see each app</span>
      </p>

      <div className={styles.info} style={{ background: p.bg }} aria-live={cycling ? "off" : "polite"}>
        <div key={p.name} className={styles.fade}>
          <p className={styles.meta}>
            {p.type} · {p.platform}
            {p.stat ? (
              <>
                {" "}
                <span className={styles.dot} aria-hidden="true">·</span> <span className={styles.stat}>{p.stat}</span>
              </>
            ) : null}
          </p>
          <h3 className={styles.title}>
            <a href={p.caseStudy}>{p.name}</a>
          </h3>
          <p className={styles.text}>{p.text}</p>
        </div>
        <div key={`${p.name}-cta`} className={`${styles.cta} ${styles.fade}`}>
          <a className={`${styles.btn} ${styles.dark}`} href={p.caseStudy}>
            Case study<span className="sr-only">: {p.name}</span>
            <ArrowUpRight className={styles.arrow} aria-hidden="true" />
          </a>
          {p.link && (
            <a className={styles.btn} href={p.link.href} target="_blank" rel="noopener noreferrer">
              {p.link.store ? <Play className={styles.play} aria-hidden="true" /> : null}
              {p.link.label}
              <span className="sr-only">: {p.name}</span>
              <ArrowUpRight className={styles.arrow} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className={styles.dots} aria-hidden="true">
        {projects.map((q, i) => (
          <i key={q.name} data-on={i === active} />
        ))}
      </div>
    </div>
  );
}
