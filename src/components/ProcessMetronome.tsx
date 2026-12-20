"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type Step = { title: string; text: string; get?: string };

type Props = {
  steps: readonly Step[];
  /** Text on the swinging tag */
  tag?: ReactNode;
  /** Seconds for one full swing */
  period?: number;
  /** Colours: the panel alternates between these two (CSS colours or variables) */
  dark?: string;
  accent?: string;
  className?: string;
};

/**
 * A tag on a string swings like a metronome. The string splits the panel in two:
 * right of it is one step (dark), left of it is the next step (accent).
 * Each swing wipes in the next step. A step is only swapped while its half is
 * completely hidden, so the text never pops. The tag can be dragged and flung.
 */
export default function ProcessMetronome({
  steps,
  tag = (
    <>
      A<i style={{ fontStyle: "normal", color: "var(--color-accent)" }}>.</i>
    </>
  ),
  period = 3.6,
  dark = "var(--color-ink)",
  accent = "var(--color-accent)",
  className,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rRef = useRef<HTMLDivElement>(null);
  const lRef = useRef<HTMLDivElement>(null);
  const rBoxRef = useRef<HTMLDivElement>(null);
  const lBoxRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);

  // Which step each half shows (counters keep growing; use % steps.length)
  const [rIdx, setRIdx] = useState(0);
  const [lIdx, setLIdx] = useState(1);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = rootRef.current, R = rRef.current, Lf = lRef.current;
    const rBox = rBoxRef.current, lBox = lBoxRef.current;
    const line = lineRef.current, tagEl = tagRef.current;
    if (!el || !R || !Lf || !rBox || !lBox || !line || !tagEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w0 = (2 * Math.PI) / period;
    const BIG = 6000;
    let W = 0, H = 0, px = 0, py = 0, Ls = 0, A = 0.3;
    let th = 0, om = 0, drag = false, running = true, raf = 0;
    let lastT = 0, lastDragT = 0, lastDragTh = 0;
    // local copies so the animation loop does not wait for React
    let r = 0, l = 1, act = 0;

    const rect = (b: HTMLElement) => {
      const a = b.getBoundingClientRect(), o = el.getBoundingClientRect();
      return { x0: a.left - o.left, x1: a.right - o.left, y0: a.top - o.top, y1: a.bottom - o.top };
    };

    const measure = () => {
      W = el.clientWidth; H = el.clientHeight;
      px = W / 2; py = -0.9 * H; // pivot above the panel
      const b = rect(rBox);
      const half = (b.x1 - b.x0) / 2 + 0.03 * W;
      A = Math.atan(half / (b.y0 - py)); // wide enough that the string clears the text box
      // Keep the whole tag inside the panel at full swing, whatever its size on this screen.
      // The tag hangs from its top centre and tilts with the string, so its outer corner reaches half its width plus width × sin(A).
      const tw = tagEl.offsetWidth;
      const reach = Math.min(0.44 * W, W / 2 - tw / 2 - tw * Math.sin(A) - 8);
      const yb = Math.min(0.7 * H, py + reach / Math.tan(A));
      Ls = (yb - py) / Math.cos(A);
    };

    const side = (x: number, y: number, s: number, c: number) => (x - px) * c - (y - py) * s; // > 0: right of string
    const allSide = (b: ReturnType<typeof rect>, s: number, c: number, sign: number) =>
      [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]].every(([x, y]) => sign * side(x, y, s, c) > 2);

    const poly = (pts: number[][]) => "polygon(" + pts.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(",") + ")";

    const render = () => {
      const s = Math.sin(th), c = Math.cos(th);
      const bx = px + s * Ls, by = py + c * Ls;
      line.setAttribute("x1", String(px)); line.setAttribute("y1", String(py));
      line.setAttribute("x2", String(bx)); line.setAttribute("y2", String(by - 8));
      tagEl.style.transform = `translate(${bx}px, ${by}px) rotate(${-th}rad)`;
      const p0 = [px - s * BIG, py - c * BIG], p1 = [px + s * BIG, py + c * BIG], n = [c * BIG, -s * BIG];
      R.style.clipPath = poly([p0, p1, [p1[0] + n[0], p1[1] + n[1]], [p0[0] + n[0], p0[1] + n[1]]]);
      Lf.style.clipPath = poly([p0, p1, [p1[0] - n[0], p1[1] - n[1]], [p0[0] - n[0], p0[1] - n[1]]]);

      if (r <= l && allSide(rect(rBox), s, c, -1)) { r = l + 1; setRIdx(r); }
      if (l <= r && allSide(rect(lBox), s, c, 1)) { l = r + 1; setLIdx(l); }
      const now = (th > 0 ? l : r) % steps.length;
      if (now !== act) { act = now; setActive(now); }
    };

    const step = (dt: number) => {
      if (drag || reduce) return;
      const E = 0.5 * om * om + w0 * w0 * (1 - Math.cos(th));
      const Et = w0 * w0 * (1 - Math.cos(A));
      if (E < 0.01 * Et && Math.abs(om) < 0.01) om = 0.15;
      const pump = Math.max(-2, Math.min(1.5, 1.5 * (1 - E / Et))); // holds a steady swing
      om += (-w0 * w0 * Math.sin(th) + pump * om) * dt;
      th += om * dt;
    };

    const loop = (t: number) => {
      const dt = Math.min((t - lastT) / 1000 || 0, 1 / 30);
      lastT = t;
      step(dt);
      render();
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame((t) => { lastT = t; loop(t); });
    };

    const angleAt = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      return Math.max(-1.2, Math.min(1.2, Math.atan2(e.clientX - b.left - px, e.clientY - b.top - py)));
    };
    const onDown = (e: PointerEvent) => {
      drag = true;
      setTouched(true);
      try { tagEl.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      lastDragT = performance.now();
      th = lastDragTh = angleAt(e);
      om = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const now = performance.now(), nt = angleAt(e);
      const dt = Math.max((now - lastDragT) / 1000, 1 / 240);
      om = 0.6 * om + 0.4 * ((nt - lastDragTh) / dt);
      th = lastDragTh = nt;
      lastDragT = now;
    };
    const onUp = () => { drag = false; };
    tagEl.addEventListener("pointerdown", onDown);
    tagEl.addEventListener("pointermove", onMove);
    tagEl.addEventListener("pointerup", onUp);
    tagEl.addEventListener("pointercancel", onUp);

    measure();
    th = -A;
    // First paint happens inside the loop, not synchronously in the effect.
    const timer = reduce ? window.setInterval(() => { if (!drag) th = th > 0 ? -A : A; }, 4000) : 0;
    const ro = new ResizeObserver(() => { measure(); render(); });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      const was = running;
      running = entry.isIntersecting;
      if (running && !was) start();
      if (!running) cancelAnimationFrame(raf);
    });
    io.observe(el);
    start();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
      ro.disconnect();
      io.disconnect();
      tagEl.removeEventListener("pointerdown", onDown);
      tagEl.removeEventListener("pointermove", onMove);
      tagEl.removeEventListener("pointerup", onUp);
      tagEl.removeEventListener("pointercancel", onUp);
    };
  }, [period, steps.length]);

  const count = steps.length;
  const layer = (bg: string, fg: string): CSSProperties => ({
    position: "absolute", inset: 0, display: "grid", placeItems: "center",
    background: bg, color: fg, willChange: "clip-path",
  });
  const box: CSSProperties = {
    width: "min(68%, 880px, 100% - 120px)", // a little narrower on phones, so the swing clears it with room for the tag minHeight: "44%", display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", textAlign: "center", gap: 14,
  };
  // Long titles ("Launch and support") get a smaller size so they stay inside the swing on a phone.
  const word = (title: string): CSSProperties => ({
    margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase",
    letterSpacing: "-0.04em", lineHeight: 0.86, textWrap: "balance",
    fontSize: title.length > 10 ? "clamp(34px, 7.4vw, 116px)" : "clamp(44px, 11.5vw, 176px)",
  });
  const desc: CSSProperties = {
    margin: 0, fontSize: "clamp(16px, 1.6vw, 20px)", lineHeight: 1.4, maxWidth: "32ch", fontWeight: 500, textWrap: "pretty",
  };
  const panel = (i: number, numColor: string, line: string) => {
    const s = steps[i % count];
    return (
      <>
        <p style={{ margin: 0, fontWeight: 600, fontSize: 15, color: numColor }}>
          Step {(i % count) + 1} of {count}
        </p>
        <h3 style={word(s.title)}>{s.title}</h3>
        <p style={desc}>{s.text}</p>
        {s.get && (
          <p style={{ margin: "6px 0 0", fontSize: 14, fontWeight: 500, padding: "8px 14px", borderRadius: 999, border: `1px solid ${line}` }}>
            <span style={{ fontWeight: 700 }}>You get:</span> {s.get}
          </p>
        )}
      </>
    );
  };
  const tagSize = "clamp(60px, 7vw, 88px)";

  return (
    <div className={className}>
      {/* Screen readers get the plain list below; the animated panel is decorative */}
      <div
        ref={rootRef}
        aria-hidden="true"
        style={{
          position: "relative", height: "min(84svh, 800px)", minHeight: 540, borderRadius: "var(--radius-card)",
          overflow: "hidden", touchAction: "pan-y", userSelect: "none", background: dark,
        }}
      >
        <div ref={rRef} style={layer(dark, "var(--color-paper)")}>
          <div ref={rBoxRef} style={box}>{panel(rIdx, accent, "rgb(255 255 255 / 0.22)")}</div>
        </div>
        {/* Starts hidden so the server-rendered page shows step 1 until the swing takes over. */}
        <div ref={lRef} style={{ ...layer(accent, dark), clipPath: "inset(0 100% 0 0)" }}>
          <div ref={lBoxRef} style={box}>{panel(lIdx, "rgb(17 17 17 / 0.7)", "rgb(17 17 17 / 0.25)")}</div>
        </div>

        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <line ref={lineRef} stroke="var(--color-paper)" strokeWidth={2} strokeLinecap="round" />
        </svg>

        <div
          ref={tagRef}
          style={{
            position: "absolute", left: 0, top: 0, width: tagSize, height: tagSize,
            marginLeft: `calc(${tagSize} / -2)`, transformOrigin: "50% 0", borderRadius: "24%",
            background: "var(--color-paper)", color: dark, display: "grid", placeItems: "center",
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: `calc(${tagSize} * 0.42)`, letterSpacing: "-0.04em", cursor: "grab",
            boxShadow: "0 18px 30px -10px rgba(0,0,0,.5)", touchAction: "none",
          }}
        >
          <span
            style={{
              position: "absolute", top: -9, left: "50%", width: 12, height: 12, marginLeft: -6,
              border: "2px solid var(--color-paper)", borderRadius: "50%", background: dark,
            }}
          />
          <span>{tag}</span>
        </div>

        {/* A one-time hint; it goes once the tag has been grabbed. */}
        <p
          style={{
            position: "absolute", left: "50%", bottom: 18, transform: "translateX(-50%)", margin: 0,
            padding: "7px 14px", borderRadius: 999, background: "rgb(255 255 255 / 0.92)", color: "var(--color-ink)",
            fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", pointerEvents: "none",
            opacity: touched ? 0 : 1, transition: "opacity .4s",
          }}
        >
          Grab the tag and swing it
        </p>
      </div>

      <ol
        style={{
          listStyle: "none", padding: 0, margin: "18px 0 0", display: "grid",
          // Four across normally; fewer, wider columns when the reader's text size is very large.
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 4rem), 1fr))", gap: 8,
        }}
      >
        {steps.map((s, i) => (
          <li
            key={s.title}
            style={{
              position: "relative", paddingTop: 12, minWidth: 0, overflowWrap: "anywhere",
              borderTop: `3px solid ${i === active ? accent : "var(--color-line)"}`,
              fontWeight: 600, color: i === active ? "var(--color-ink)" : "var(--color-muted)",
              transition: "color .3s, border-color .3s",
            }}
          >
            {s.title}
            <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>
              : {s.text}
              {s.get ? ` You get: ${s.get}.` : ""}
            </span>
            <small style={{ display: "block", fontWeight: 500, fontSize: 13 }}>Step {i + 1}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}
