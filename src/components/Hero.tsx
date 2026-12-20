"use client";
import { preload } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { TalkLink } from "./TalkLink";
import { useIntroRevealed } from "./intro-state";

const ease = [0.22, 1, 0.36, 1] as const;
const cutoutSrcSet = "/img/ayush-cutout-560.webp 560w, /img/ayush-cutout-720.webp 720w, /img/ayush-cutout-900.webp 900w";
const cutoutSizes = "(min-width: 1024px) 560px, 90vw";

/** The dark card from the first version: your face, your full name, one tap to talk. */
// The card is its own container: when it is narrower than 14rem inside (very large text on a small phone),
// the photo and arrow step aside so the words fit.
function TalkCard() {
  return (
    <TalkLink className="group @container w-full max-w-md items-center gap-4 rounded-3xl bg-ink p-3 pr-4 text-paper shadow-soft transition-transform hover:-translate-y-1">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/ayush-face-192.webp" alt="" width={192} height={192} className="size-16 shrink-0 rounded-2xl object-cover @max-[14rem]:hidden" />
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <span className="block text-sm text-paper/70">Let&rsquo;s talk about your app</span>
        <span className="block font-display text-xl font-bold leading-tight">{site.name}</span>
        <span className="block text-sm text-paper/70">{site.role}</span>
      </span>
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent @max-[14rem]:hidden text-ink transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
        <ArrowUpRight className="size-5" />
      </span>
    </TalkLink>
  );
}

/** Signature move 1: the headline lines rise in, one after another. */
function Line({ children, delay, reduce, go }: { children: React.ReactNode; delay: number; reduce: boolean | null; go: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
      <motion.span className="block" initial={reduce ? false : { y: "105%" }} animate={go || reduce ? { y: 0 } : undefined} transition={{ duration: 0.9, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Signature move 2: the orange band slides in along its diagonal and the portrait rises out of its round end. */
function Portrait({ reduce, go }: { reduce: boolean | null; go: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-[var(--d)] [--d:min(82vw,400px)] lg:[--d:min(36vw,calc(100svh-15rem),540px)]">
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[calc(var(--d)*5)] w-full rounded-full bg-accent"
        style={{ transformOrigin: "50% calc(100% - var(--d) / 2)", rotate: 45 }}
        initial={reduce ? false : { y: "30%" }}
        animate={go || reduce ? { y: 0 } : undefined}
        transition={{ duration: 1.1, ease }}
      />
      <motion.div
        className="portrait-mask absolute inset-x-0 bottom-0 h-[130%]"
        initial={reduce ? false : { scale: 0.94, y: 20 }}
        animate={go || reduce ? { scale: 1, y: 0 } : undefined}
        transition={{ duration: 1.1, ease, delay: 0.05 }}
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
      <p className="absolute bottom-[6%] -left-4 hidden rounded-full bg-paper px-4 py-2 text-sm font-semibold shadow-soft ring-1 ring-ink/5 lg:block">
        {site.role} · {site.city}
      </p>
    </div>
  );
}

export function Hero() {
  preload("/img/ayush-cutout-900.webp", { as: "image", imageSrcSet: cutoutSrcSet, imageSizes: cutoutSizes, fetchPriority: "high", type: "image/webp" });
  const reduce = useReducedMotion();
  // Hero motion waits for the intro: "Ayush." lands in the navbar, then the page rises in.
  const go = useIntroRevealed();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16 md:pt-20">
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 pb-16 md:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:pb-12">
        <div className="relative pt-10 lg:order-2 lg:pt-0">
          <Portrait reduce={reduce} go={go} />
        </div>

        <motion.div
          className="relative lg:order-1"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={go || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-medium">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
            </span>
            Available for new projects · {site.city}, {site.country}
          </p>

          <h1 id="hero-title" className="mt-6 max-w-[13ch] font-display text-[clamp(2.75rem,11vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.025em] text-balance lg:text-[clamp(3.25rem,5.2vw,5.25rem)]">
            <Line delay={0.25} reduce={reduce} go={go}>{site.headline}</Line>
            <span className="sr-only">{site.headline}</span>
          </h1>

          <p className="mt-6 max-w-[30ch] font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-bold leading-[1.15] text-balance text-ink/75">
            {site.subline}
          </p>

          <div className="mt-8">
            <TalkCard />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
            <a href="#work" className="group inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
              Explore my work <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href={site.cvUrl} target="_blank" rel="noopener" className="group inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
              View CV <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
