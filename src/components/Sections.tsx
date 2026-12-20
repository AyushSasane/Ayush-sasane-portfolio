import { ArrowUpRight, Mail, MessageCircle, Plus, Play } from "lucide-react";
import { faqs, process, services, site, emailHref, whatsappHref } from "@/content/site";
import { projects, type Project } from "@/content/projects";
import { BannerFrame, BrowserFrame, GitHubIcon, LinkedInIcon, PhoneFrame, SectionHead } from "./ui";
import { Reveal } from "./Reveal";

const shell = "mx-auto max-w-[1440px] px-5 md:px-10";

export function StoreLink({ href, label = "Google Play", className = "" }: { href: string; label?: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={`inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 ${className}`}>
      <Play className="size-3.5 fill-current" aria-hidden="true" />
      {label}
    </a>
  );
}

/** Plain proof line: real, checkable facts instead of animated counters. */
export function Proof() {
  const store = projects.filter((p) => p.link?.store);
  return (
    <section aria-label="Proof" className="border-y border-line bg-surface">
      <div className={`${shell} flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between`}>
        <p className="font-display text-xl font-bold md:text-2xl">
          <span className="sm:whitespace-nowrap">5 apps built</span> <span className="text-accent-deep">·</span> <span className="sm:whitespace-nowrap">3 live on Google Play</span> <span className="text-accent-deep">·</span> <span className="sm:whitespace-nowrap">1 live web CRM</span>
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Apps on Google Play">
          {store.map((p) => (
            <li key={p.slug}>
              <a href={p.link!.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm font-medium hover:bg-ink/5">
                <Play className="size-3 fill-current" aria-hidden="true" />
                {p.name}
                {p.installs && <span className="text-muted">· {p.installs} installs</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${shell} border-t border-line py-4 text-sm text-muted`}>
        Built with <span className="font-medium text-ink">{site.stack.join(" · ")}</span>
      </div>
    </section>
  );
}

function ProjectVisual({ p }: { p: Project }) {
  const [a, b] = p.shots;
  if (a.kind === "phone") {
    return (
      <div className="flex items-start justify-center gap-4 md:gap-6">
        <PhoneFrame shot={a} sizes="(min-width: 768px) 220px, 42vw" className="w-[44%] max-w-[240px]" />
        {b && <PhoneFrame shot={b} sizes="(min-width: 768px) 220px, 42vw" className="mt-10 w-[44%] max-w-[240px]" />}
      </div>
    );
  }
  if (a.kind === "browser") {
    return (
      <div className="relative pb-8 pr-6 md:pb-10 md:pr-10">
        {b && <BrowserFrame shot={b} sizes="(min-width: 768px) 40vw, 80vw" className="absolute right-0 bottom-0 w-[82%] opacity-95" />}
        <BrowserFrame shot={a} sizes="(min-width: 768px) 45vw, 90vw" className="relative w-[92%]" />
      </div>
    );
  }
  return <BannerFrame shot={a} sizes="(min-width: 768px) 45vw, 90vw" />;
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <article
      aria-labelledby={`p-${p.slug}`}
      className="rounded-[var(--radius-card)] border border-line p-6 shadow-soft md:sticky md:grid md:min-h-[72vh] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:gap-12 md:p-12"
      style={{ backgroundColor: p.tint, top: `calc(6rem + ${i * 1.25}rem)` }}
    >
      <div>
        <p className="text-sm font-medium text-muted">
          {p.category} · {p.platform}
        </p>
        <h3 id={`p-${p.slug}`} className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em] [overflow-wrap:anywhere]">
          {p.name}
        </h3>
        <p className="mt-4 max-w-md text-lg text-pretty">{p.forWhom}</p>
        <ul className="mt-6 space-y-2.5">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-deep" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {p.link?.store && <StoreLink href={p.link.href} label={p.installs ? `Google Play · ${p.installs} installs` : "Google Play"} />}
          {p.link && !p.link.store && (
            <a href={p.link.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5">
              {p.link.label} <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          <a href={`/work/${p.slug}/`} className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2.5 text-sm font-semibold hover:bg-ink/5">
            Case study<span className="sr-only">: {p.name}</span> <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="mt-10 md:mt-0">
        <ProjectVisual p={p} />
      </div>
    </article>
  );
}

/** Signature move 3: on desktop the project cards stick and stack as you scroll. Phones get a plain list. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className={`${shell} py-20 md:py-28`}>
      <Reveal>
        <SectionHead id="work-title" title="Apps I’ve built" lede="Five apps, each with the customer app, the admin panel and the backend behind it." />
      </Reveal>
      <div className="flex flex-col gap-6 md:gap-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={`${shell} py-20 md:py-28`}>
      <Reveal>
        <SectionHead id="services-title" title="What I can build for you" lede="From the first screen to the server behind it." />
      </Reveal>
      <ul className="border-t border-line">
        {services.map((s) => (
          <li key={s.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-10 md:py-9">
            <h3 className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-tight">{s.title}</h3>
            <p className="max-w-lg text-lg text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-surface py-20 md:py-28">
      <div className={shell}>
        <Reveal>
          <SectionHead id="process-title" title="How we’ll work together" />
        </Reveal>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full rounded-[var(--radius-card)] border border-line bg-paper p-6 md:p-7">
                <span className="grid size-10 place-items-center rounded-full bg-accent font-display text-lg font-extrabold text-ink" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={`${shell} grid items-center gap-10 py-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:py-28 [&>*]:min-w-0`}>
      <Reveal className="relative mx-auto w-full max-w-[460px]">
        <div className="absolute inset-0 translate-x-[5%] translate-y-[5%] rounded-[var(--radius-card)] bg-accent" aria-hidden="true" />
        <picture>
          <source type="image/webp" srcSet="/img/ayush-square-700.webp 700w, /img/ayush-square-1100.webp 1100w" sizes="(min-width: 768px) 460px, 90vw" />
          <img src="/img/ayush-square-1100.webp" alt="Ayush Sasane" width={1100} height={1100} loading="lazy" className="relative block aspect-square h-auto w-full rounded-[var(--radius-card)] object-cover shadow-soft" />
        </picture>
      </Reveal>
      <Reveal>
        <h2 id="about-title" className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-balance">
          One developer for your whole app
        </h2>
        {site.bio.map((p) => (
          <p key={p} className="mt-5 max-w-xl text-lg text-pretty md:text-xl">{p}</p>
        ))}
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="What I build on each project">
          {["Customer app", "Admin panel", "Backend"].map((t) => (
            <li key={t} className="rounded-full border border-line bg-surface px-4 py-2 font-medium">{t}</li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Based in {site.city}, {site.country}.{" "}
          <a href={site.cvUrl} target="_blank" rel="noopener" className="font-medium text-ink underline underline-offset-4">Portfolio PDF</a>
        </p>
      </Reveal>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${shell} grid gap-10 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-28 [&>*]:min-w-0`}>
      <Reveal>
        <SectionHead id="faq-title" title="Questions clients ask" />
      </Reveal>
      <div className="border-t border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-bold md:text-2xl [&::-webkit-details-marker]:hidden">
              <span className="min-w-0">{f.q}</span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform group-open:rotate-45" aria-hidden="true">
                <Plus className="size-4" />
              </span>
            </summary>
            <p className="max-w-2xl pb-6 text-lg text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`${shell} pb-20 md:pb-28`}>
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-14 text-ink md:px-14 md:py-20">
        <div className="absolute -right-24 -top-24 size-72 rounded-full border-[40px] border-ink/10 md:size-[28rem]" aria-hidden="true" />
        <h2 id="contact-title" className="relative max-w-4xl font-display text-[clamp(2.6rem,7vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-balance">
          Have an app idea? Let&rsquo;s build it.
        </h2>
        <p className="relative mt-5 max-w-xl text-lg font-medium md:text-xl">Tell me what your app should do and who will use it. WhatsApp or email, whichever is easier for you.</p>
        <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappHref} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper transition-transform hover:-translate-y-0.5">
            <MessageCircle className="size-5" aria-hidden="true" /> Message on WhatsApp
          </a>
          <a href={emailHref} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-7 py-4 text-lg font-semibold transition-colors hover:bg-ink hover:text-paper">
            <Mail className="size-5" aria-hidden="true" /> {site.email}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const icons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className={`${shell} flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between`}>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
            {["Work", "Services", "Process", "About", "FAQ"].map((l) => (
              <li key={l}><a href={`/#${l.toLowerCase()}`} className="hover:underline underline-offset-4">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {site.socials.map((s) => {
            const Icon = icons[s.label as keyof typeof icons];
            return (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-line hover:bg-ink/5">
                <Icon className="size-[18px]" />
              </a>
            );
          })}
        </div>
      </div>
      <div className={shell}>
        <p className="select-none font-display text-[min(27vw,26rem)] font-extrabold uppercase leading-[0.72] tracking-[-0.05em] text-ink" aria-hidden="true">
          {site.firstName}
        </p>
      </div>
      <div className={`${shell} flex flex-col gap-1 py-6 text-sm text-muted md:flex-row md:justify-between`}>
        <p>© {year} {site.name} · {site.city}, {site.country}</p>
        <p>Project names and logos belong to their owners.</p>
      </div>
    </footer>
  );
}
