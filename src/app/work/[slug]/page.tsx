import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { Nav } from "@/components/Nav";
import { Cta, Footer, StoreLink } from "@/components/Sections";
import { BannerFrame, BrowserFrame, PhoneFrame } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.name}: ${p.category}`, description: p.summary, alternates: { canonical: `/work/${p.slug}/` } };
}

const shell = "mx-auto max-w-[1440px] px-5 md:px-10";

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const phones = p.shots.filter((s) => s.kind === "phone");
  const others = p.shots.filter((s) => s.kind !== "phone");

  return (
    <>
      <Nav />
      <main id="main" className="pt-16 md:pt-20">
        <header className={`${shell} pt-10 md:pt-16`}>
          <Link href="/#work" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" /> All projects
          </Link>
          <p className="mt-10 text-sm font-medium text-muted">{p.category} · {p.platform}</p>
          <h1 className="mt-2 max-w-5xl font-display text-[clamp(3rem,9vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.02em] text-balance">{p.name}</h1>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
            <p className="max-w-2xl text-xl text-pretty md:text-2xl">{p.summary}</p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              {p.link?.store && <StoreLink href={p.link.href} label={p.installs ? `Google Play · ${p.installs} installs` : "Get it on Google Play"} />}
              {p.link && !p.link.store && (
                <a href={p.link.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper">
                  {p.link.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {[
              { k: "Category", v: p.category },
              { k: "Platform", v: p.platform },
              { k: "Built for", v: p.forWhom.replace(/^For /, "").replace(/\.$/, "") },
              ...(p.tech?.length ? [{ k: "Technologies", v: p.tech.join(", ") }] : []),
              ...(p.installs ? [{ k: "Google Play", v: `${p.installs} installs` }] : []),
            ].map((f) => (
              <div key={f.k} className="bg-surface p-5 md:p-6">
                <dt className="text-sm font-medium text-muted">{f.k}</dt>
                <dd className="mt-1 font-medium first-letter:uppercase">{f.v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section aria-label="Screens" className={`${shell} mt-12 md:mt-16`}>
          <div className="rounded-[var(--radius-card)] border border-line p-5 md:p-12" style={{ backgroundColor: p.tint }}>
            {phones.length > 0 && (
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
                {phones.map((s) => (
                  <li key={s.src}>
                    <PhoneFrame shot={s} sizes="(min-width: 768px) 22vw, 44vw" />
                    {s.caption && <p className="mt-3 text-center text-sm text-muted">{s.caption}</p>}
                  </li>
                ))}
              </ul>
            )}
            {others.length > 0 && (
              <ul className={`grid grid-cols-1 gap-6 md:gap-10 ${others.length > 1 ? "md:grid-cols-2" : ""}`}>
                {others.map((s) => (
                  <li key={s.src}>
                    {s.kind === "browser" ? <BrowserFrame shot={s} sizes="(min-width: 768px) 45vw, 90vw" /> : <BannerFrame shot={s} sizes="(min-width: 768px) 90vw, 90vw" />}
                    {s.caption && <p className="mt-3 text-sm text-muted">{s.caption}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section aria-labelledby="features-title" className={`${shell} py-20 md:py-28`}>
          <h2 id="features-title" className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">What I built</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">The main parts of {p.name}, and what each one lets people do.</p>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {p.features.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 0.06} className="h-full rounded-[var(--radius-card)] bg-surface p-6 md:p-8">
                  <span className="font-display text-lg font-bold text-accent-deep" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-lg text-muted">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Next project" className={`${shell} pb-20`}>
          <a href={`/work/${next.slug}/`} className="group flex items-end justify-between gap-6 border-y border-line py-10">
            <span className="min-w-0">
              <span className="block text-sm font-medium text-muted">Next project</span>
              <span className="mt-1 block font-display text-[clamp(2rem,6vw,5rem)] font-extrabold leading-none tracking-[-0.02em]">{next.name}</span>
            </span>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-45" aria-hidden="true">
              <ArrowUpRight className="size-6" />
            </span>
          </a>
        </nav>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
