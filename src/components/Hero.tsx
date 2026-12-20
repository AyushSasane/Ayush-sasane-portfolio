"use client";
import { preload } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { TalkLink } from "./TalkLink";

const ease = [0.22, 1, 0.36, 1] as const;
const cutoutSrcSet = "/img/ayush-cutout-560.webp 560w, /img/ayush-cutout-900.webp 900w";
const cutoutSizes = "(min-width: 1024px) 560px, 92vw";

// Tag blocks in the reference's mix of orange, ink and grey.
const tagStyles = ["bg-accent-light text-ink", "bg-accent text-ink", "bg-ink text-paper", "bg-surface text-ink"];

/** Signature move 1: the headline lines rise in, one after another. */
function Line({ children, delay, reduce }: { children: React.ReactNode; delay: number; reduce: boolean | null }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
      <motion.span className="block" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Signature move 2: the orange band slides in along its diagonal and the portrait rises out of its round end. */
function Portrait({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="relative mx-auto aspect-square w-[var(--d)] [--d:min(82vw,400px)] lg:[--d:min(36vw,calc(100svh-15rem),540px)]">
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[calc(var(--d)*5)] w-full rounded-full bg-accent"
        style={{ transformOrigin: "50% calc(100% - var(--d) / 2)", rotate: 45 }}
        initial={reduce ? false : { y: "30%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.1 }}
      />
      <motion.div
        className="portrait-mask absolute inset-x-0 bottom-0 h-[130%]"
        initial={reduce ? false : { scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.25 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/ayush-cutout-900.webp"
          srcSet={cutoutSrcSet}
          sizes={cutoutSizes}
          alt="Ayush Sasane, smiling, in a patterned shirt"
          width={900}
          height={835}
          fetchPriority="high"
          className="absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2"
        />
      </motion.div>
    </div>
  );
}

export function Hero() {
  preload("/img/ayush-cutout-900.webp", { as: "image", imageSrcSet: cutoutSrcSet, imageSizes: cutoutSizes, fetchPriority: "high", type: "image/webp" });
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16 md:pt-20">
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 md:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:pb-12">
        <div className="relative pt-10 lg:order-2 lg:pt-0">
          <Portrait reduce={reduce} />
        </div>

        <div className="relative lg:order-1">
          <h1 id="hero-title" className="font-display text-[clamp(3.25rem,13vw,4.75rem)] font-light leading-[1.02] tracking-[0.01em] lg:text-[clamp(4rem,6.4vw,6.5rem)]">
            <span className="sr-only">My name is {site.name}, a {site.role.toLowerCase()} in {site.city}</span>
            <Line delay={0.05} reduce={reduce}>My name</Line>
            <Line delay={0.18} reduce={reduce}>
              is <span className="font-semibold">{site.firstName}</span>
            </Line>
          </h1>

          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-muted md:text-xl">{site.oneLiner}</p>

          {/* Three paths: hire, look at the work, or read the CV. */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TalkLink className="group items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper">
              Hire me <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </TalkLink>
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 font-semibold transition-colors hover:border-ink">
              Explore my work <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href={site.cvUrl} target="_blank" rel="noopener" className="px-2 py-3.5 font-medium underline underline-offset-4 hover:text-accent-deep">
              View CV
            </a>
          </div>

          <ul className="mt-10 grid w-fit grid-cols-[auto_auto] gap-2.5 lg:mt-14" aria-label="Technologies I build with">
            {site.stack.map((t, i) => (
              <li key={t} className={`w-fit rounded-md px-4 py-2 font-display text-xl tracking-[0.02em] md:text-2xl ${tagStyles[i % tagStyles.length]}`}>
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
            </span>
            Available for new projects · {site.city}, {site.country}
          </p>
        </div>
      </div>
    </section>
  );
}
