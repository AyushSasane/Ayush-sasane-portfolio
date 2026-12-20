"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { PhoneFrame } from "./ui";
import { TalkLink } from "./TalkLink";

const ease = [0.22, 1, 0.36, 1] as const;
const spoki = projects.find((p) => p.slug === "spoki")!;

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

function WorkCard({ className = "" }: { className?: string }) {
  return (
    <a href={`/work/${spoki.slug}/`} className={`group block rounded-3xl border border-line bg-surface p-3 shadow-soft transition-transform hover:-translate-y-1 ${className}`}>
      <PhoneFrame shot={spoki.shots[0]} sizes="(min-width: 1024px) 200px, 28vw" className="mx-auto w-full" />
      <span className="mt-3 flex items-center justify-between gap-2 px-1 text-sm">
        <span className="font-semibold">{spoki.name}</span>
        <span className="hidden text-muted sm:inline">/Mobile app</span>
      </span>
    </a>
  );
}

function TalkCard() {
  return (
    <TalkLink
      className="group w-full max-w-md items-center gap-4 rounded-3xl bg-ink p-3 pr-4 text-paper shadow-soft transition-transform hover:-translate-y-1"
    >
      <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-accent" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/ayush-cutout-640.webp" alt="" width={640} height={638} className="absolute inset-x-0 bottom-0 w-full translate-y-1 scale-[1.35]" />
      </span>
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

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16 md:pt-20">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 px-5 pb-10 md:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_minmax(0,1fr)_1fr] lg:grid-rows-[auto_1fr_auto] lg:pb-0">
        {/* Status + one-liner + CTA (left column on desktop) */}
        <div className="order-1 pt-8 lg:col-start-1 lg:row-start-1 lg:pt-14">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm font-medium">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
            </span>
            Available for new projects · {site.city}, {site.country}
          </p>
        </div>

        <h1 id="hero-title" className="order-2 mt-6 font-display text-[clamp(4.25rem,21vw,7rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.035em] lg:z-10 lg:col-span-3 lg:col-start-1 lg:row-start-3 lg:mt-0 lg:flex lg:justify-between lg:text-[clamp(5.5rem,10.4vw,11.5rem)]">
          <span className="sr-only">{site.name}, {site.role}</span>
          <RisingWord word={site.firstName} delay={0.1} reduce={reduce} />
          <RisingWord word={site.lastName} delay={0.3} reduce={reduce} />
        </h1>

        {/* Signature move 2: portrait scales in over the orange circle. */}
        <div className="relative order-3 mx-auto mt-6 w-full max-w-[520px] lg:z-20 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-end">
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-[8%] bottom-[6%] aspect-square rounded-full bg-accent"
            initial={reduce ? false : { scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.15 }}
          />
          <motion.picture
            className="relative block"
            initial={reduce ? false : { scale: 0.94, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.25 }}
          >
            <source type="image/webp" srcSet="/img/ayush-cutout-640.webp 640w, /img/ayush-cutout-800.webp 800w, /img/ayush-cutout-1100.webp 1100w" sizes="(min-width: 1024px) 32vw, (min-width: 560px) 520px, 92vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/ayush-cutout-1100.png" alt="Ayush Sasane, smiling with arms crossed" width={1100} height={1096} fetchPriority="high" className="block h-auto w-full" />
          </motion.picture>
          <div className="absolute -bottom-4 right-0 w-[34%] max-w-[170px] lg:hidden">
            <WorkCard />
          </div>
        </div>

        <div className="order-4 mt-10 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:self-start lg:pr-6">
          <p className="max-w-[34ch] font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.01em] text-balance">
            {site.oneLiner}
          </p>
          <div className="mt-8">
            <TalkCard />
          </div>
        </div>

        <div className="hidden lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:flex lg:items-center lg:justify-end lg:pt-14">
          <WorkCard className="w-[220px] rotate-[3deg]" />
        </div>
      </div>
    </section>
  );
}
