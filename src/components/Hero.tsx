"use client";
import { preload } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { TalkLink } from "./TalkLink";

const ease = [0.22, 1, 0.36, 1] as const;

/** Signature move 1: the name's letters rise in, one after another. */
function RisingWord({ word, delay, reduce }: { word: string; delay: number; reduce: boolean | null }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduce ? false : { y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease, delay: delay + i * 0.045 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function TalkCard() {
  return (
    <TalkLink className="group w-full max-w-md items-center gap-4 rounded-3xl bg-ink p-3 pr-4 text-paper shadow-soft transition-transform hover:-translate-y-1">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/ayush-face-192.webp" alt="" width={192} height={192} className="size-16 shrink-0 rounded-2xl object-cover" />
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-paper/70">Let&rsquo;s talk about your app</span>
        <span className="block font-display text-xl font-bold leading-tight">{site.name}</span>
        <span className="block text-sm text-paper/70">{site.role}</span>
      </span>
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-ink transition-transform group-hover:rotate-45" aria-hidden="true">
        <ArrowUpRight className="size-5" />
      </span>
    </TalkLink>
  );
}

/** Signature move 2: the framed portrait scales in while its orange print block slides out behind it. */
function Portrait({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-[2rem] bg-accent"
        initial={reduce ? false : { x: "0%", y: "0%" }}
        animate={{ x: "-6%", y: "5%" }}
        transition={{ duration: 1, ease, delay: 0.45 }}
      />
      <motion.figure
        className="relative overflow-hidden rounded-[2rem] bg-[#d9d9d7] shadow-soft"
        initial={reduce ? false : { scale: 0.94, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.2 }}
      >
        <picture>
          <source type="image/webp" srcSet={portraitSrcSet} sizes={portraitSizes} />
          <img src="/img/ayush-portrait-800.jpg" alt="Black and white portrait of Ayush Sasane" width={800} height={1000} fetchPriority="high" className="block aspect-[4/5] h-auto w-full object-cover" />
        </picture>
        <figcaption className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm md:left-4 md:top-4 md:text-sm">
          {site.role} · {site.city}
        </figcaption>
      </motion.figure>
    </div>
  );
}

const portraitSrcSet = "/img/ayush-portrait-500.webp 500w, /img/ayush-portrait-800.webp 800w";
const portraitSizes = "(min-width: 1024px) 440px, 88vw";

export function Hero() {
  // The portrait is the largest thing on first paint: ask for it before CSS and JS are parsed.
  preload("/img/ayush-portrait-800.webp", { as: "image", imageSrcSet: portraitSrcSet, imageSizes: portraitSizes, fetchPriority: "high", type: "image/webp" });
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16 md:pt-20">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 px-5 pb-10 md:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr_auto] lg:gap-x-12 lg:pb-0">
        <p className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm font-medium lg:col-start-1 lg:row-start-2 lg:mt-10">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
          </span>
          Available for new projects · {site.city}, {site.country}
        </p>

        <h1 id="hero-title" className="mt-6 font-display text-[min(21vw,7rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.035em] lg:col-span-2 lg:row-start-5 lg:mt-2 lg:flex lg:justify-between lg:text-[clamp(5rem,11.2vw,10.75rem)]">
          <span className="sr-only">{site.name}, {site.role}</span>
          <RisingWord word={site.firstName} delay={0.1} reduce={reduce} />
          <RisingWord word={site.lastName} delay={0.3} reduce={reduce} />
        </h1>

        {/* The framed portrait fills the right-hand space beside the offer. */}
        <div className="mx-auto mt-8 w-[88%] max-w-[420px] pl-[5%] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mx-0 lg:mt-0 lg:w-[min(440px,calc((100svh-21rem)*0.8))] lg:max-w-none lg:self-center lg:justify-self-end lg:pl-0">
          <Portrait reduce={reduce} />
        </div>

        <div className="mt-10 lg:col-start-1 lg:row-start-3 lg:mt-8">
          <p className="max-w-[24ch] font-display text-[clamp(1.6rem,3.3vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.015em] text-balance">
            {site.oneLiner}
          </p>
          <div className="mt-8 lg:mt-10">
            <TalkCard />
          </div>
        </div>
      </div>
    </section>
  );
}
