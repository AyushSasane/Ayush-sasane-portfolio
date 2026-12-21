"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./ProjectStage.module.css";

export type StageProject = {
  name: string;
  /** Short name, used for the dock tooltip, e.g. "SPJM" */
  short: string;
  /** App icon image; if left out, the dock shows the project's initials */
  icon?: string;
  type: string; // "Community app"
  platform: string; // "Android"
  stat?: string; // "1K+ installs"; only public facts
  text: string; // one line
  /** Phone apps: three portrait screenshots (centre, left, right); left out, the phones show a neutral placeholder */
  screens?: [string, string, string];
  /** Web products: shown as a laptop, with a phone in front when there is a mobile screen */
  web?: { dashboard: string; mobile?: string };
  caseStudy: string; // "/work/spoki/"
  link?: { label: string; href: string }; // Google Play or live site
};

type Props = {
  projects: StageProject[];
  /** ms each project stays before the next one plays; 0 turns auto-play off */
  interval?: number;
};

const initials = (name: string) =>
  name
    .replace("Edutech ", "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

function Shot({ src, label, eager }: { src?: string; label: string; eager: boolean }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" draggable={false} decoding="async" loading={eager ? "eager" : "lazy"} />
  ) : (
    <div className={styles.ph}>{label}</div>
  );
}

function Phone({ src, label, pos, eager }: { src?: string; label: string; pos: string; eager: boolean }) {
  return (
    <div className={`${styles.phone} ${pos}`}>
      <div className={styles.scr}>
        <Shot src={src} label={label} eager={eager} />
      </div>
    </div>
  );
}

/**
 * One stage for every project. Left: the active project's details. Right: three fanned phones, or a laptop
 * (with a phone, if there is a mobile screen) for web products. Bottom: a dock with every project.
 * Every project's devices and details are in the page at once and crossfade in place, so switching never
 * waits on an image or shifts the layout. Auto-plays until the visitor taps the dock, swipes or uses the keys.
 */
export default function ProjectStage({ projects, interval = 4500 }: Props) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(interval > 0);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false); // pointer over the stage: pause, don't stop
  const stageRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const x0 = useRef<number | null>(null);
  const n = projects.length;
  const playing = auto && inView && !held;

  // no auto-play for people who prefer reduced motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  // play only while the stage is on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = useCallback(
    (i: number) => {
      setAuto(false);
      setActive(((i % n) + n) % n);
    },
    [n],
  );

  const onDockKey = (e: KeyboardEvent) => {
    // move from the focused button, which can differ from the auto-played one
    const btns = Array.from(dockRef.current?.children ?? []);
    const at = btns.indexOf((e.target as HTMLElement).closest("button") as Element);
    const from = at < 0 ? active : at;
    const to = { ArrowRight: from + 1, ArrowLeft: from - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to);
    (btns[((to % n) + n) % n] as HTMLButtonElement | undefined)?.focus();
  };

  // swipe the stage left or right
  const onDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    x0.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (x0.current === null) return;
    const dx = e.clientX - x0.current;
    x0.current = null;
    if (Math.abs(dx) > 40) pick(active + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={() => (x0.current = null)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      <div className={styles.info}>
        {projects.map((t, i) => (
          <div key={t.name} className={`${styles.slide} ${i === active ? styles.cur : ""}`} aria-hidden={i !== active} inert={i !== active}>
            <p className={styles.meta}>
              {t.type} · {t.platform}
              {t.stat ? (
                <>
                  {" "}
                  <span className={styles.stat}>
                    <span className={styles.dot}>·</span> {t.stat}
                  </span>
                </>
              ) : null}
            </p>
            <h3 className={styles.title}>{t.name}</h3>
            <p className={styles.text}>{t.text}</p>
            <div className={styles.row}>
              <a className={`${styles.btn} ${styles.dark}`} href={t.caseStudy}>
                Case study<span className="sr-only">: {t.name}</span>
                <ArrowUpRight className={styles.arrow} aria-hidden="true" />
              </a>
              {t.link && (
                <a className={styles.btn} href={t.link.href} target="_blank" rel="noopener noreferrer">
                  {t.link.label}
                  <span className="sr-only">: {t.name}</span>
                  <ArrowUpRight className={styles.arrow} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.devices} aria-hidden="true">
        {projects.map((q, i) => {
          const eager = i === 0;
          return (
            <div key={q.name} className={`${styles.scene} ${q.web ? styles.webScene : ""} ${q.web && !q.web.mobile ? styles.solo : ""} ${i === active ? styles.cur : ""}`}>
              {q.web ? (
                <>
                  <div className={styles.laptop}>
                    <div className={styles.lid}>
                      <div className={styles.scr}>
                        <Shot src={q.web.dashboard} label="Dashboard" eager={eager} />
                      </div>
                    </div>
                    <div className={styles.base} />
                  </div>
                  {q.web.mobile && <Phone src={q.web.mobile} label={q.short} pos={styles.front} eager={eager} />}
                </>
              ) : (
                <>
                  <Phone src={q.screens?.[1]} label={q.short} pos={styles.p1} eager={eager} />
                  <Phone src={q.screens?.[2]} label={q.short} pos={styles.p2} eager={eager} />
                  <Phone src={q.screens?.[0]} label={q.short} pos={styles.p0} eager={eager} />
                </>
              )}
            </div>
          );
        })}
      </div>

      <div ref={dockRef} className={styles.dock} role="group" aria-label="Projects" onKeyDown={onDockKey}>
        {projects.map((q, i) => (
          <button
            key={q.name}
            type="button"
            className={`${styles.app} ${i === active ? styles.on : ""}`}
            onClick={() => pick(i)}
            aria-label={q.name}
            aria-pressed={i === active}
          >
            <span className={styles.icon} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {q.icon ? <img src={q.icon} alt="" draggable={false} /> : initials(q.name)}
            </span>
            <span className={styles.tip} aria-hidden="true">
              {q.short}
            </span>
            <span className={styles.bar} aria-hidden="true">
              {/* key restarts the timer each time a project becomes active; it pauses rather than resets on hover */}
              <i
                key={`${active}-${auto}`}
                className={i === active && auto && inView ? styles.run : ""}
                style={{ animationDuration: `${interval}ms`, animationPlayState: playing ? "running" : "paused" }}
                onAnimationEnd={() => setActive((a) => (a + 1) % n)}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
