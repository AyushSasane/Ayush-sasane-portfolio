import { ArrowUpRight, Mail, MessageCircle, Plus, Play } from "lucide-react";
import { faqs, process, reasons, services, site, emailHref, whatsappHref } from "@/content/site";
import { getProject, projects, type Project } from "@/content/projects";
import { BrowserFrame, GitHubIcon, LinkedInIcon, Pic, PhoneFrame, SectionHead } from "./ui";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

const shell = "mx-auto max-w-[1440px] px-5 md:px-10";
const num = (i: number) => String(i + 1).padStart(2, "0");

export function StoreLink({ href, label = "Google Play", className = "" }: { href: string; label?: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={`inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-ink ${className}`}>
      <Play className="size-3.5 fill-current" aria-hidden="true" />
      {label}
    </a>
  );
}

/** Each card shows the work its own way: a dashboard, a pair of phones, or a full-bleed banner. */
function CardVisual({ p }: { p: Project }) {
  const [a, b] = p.shots;
  if (a.kind === "phone") {
    return (
      <div className="absolute inset-x-0 top-8 flex justify-center gap-3 px-6 md:gap-4">
        <PhoneFrame shot={a} sizes="(min-width: 1024px) 160px, 38vw" className="w-[42%] max-w-[190px]" />
        {b && <PhoneFrame shot={b} sizes="(min-width: 1024px) 160px, 38vw" className="mt-10 w-[42%] max-w-[190px]" />}
      </div>
    );
  }
  if (a.kind === "browser") {
    return <BrowserFrame shot={a} sizes="(min-width: 1024px) 34vw, 90vw" className="absolute left-7 top-8 w-[135%] md:left-9 md:top-10" />;
  }
  return <Pic shot={a} sizes="(min-width: 1024px) 34vw, 90vw" className="absolute inset-0 size-full object-cover" />;
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <a href={`/work/${p.slug}/`} className="group block">
      <div className="relative">
        <div className="relative aspect-[4/3.6] overflow-hidden rounded-[var(--radius-card)]" style={{ backgroundColor: p.tint }}>
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <CardVisual p={p} />
          </div>
        </div>
        <span className="absolute -bottom-5 -right-3 grid min-w-[4.5rem] place-items-center rounded-2xl bg-ink px-4 py-2.5 font-display text-4xl font-medium text-paper transition-colors group-hover:bg-accent group-hover:text-ink md:-right-5" aria-hidden="true">
          {num(i)}
        </span>
      </div>
      <h3 className="mt-6 pr-20 font-display text-2xl font-semibold md:text-[1.7rem]">{p.name}</h3>
      <p className="mt-1 text-sm font-medium text-muted">
        {p.category} · {p.platform}
        {p.installs && <> · {p.installs} installs</>}
      </p>
      <p className="mt-3 max-w-md text-pretty">{p.forWhom}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-semibold underline-offset-4 group-hover:underline">
        Read the case study <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </a>
  );
}

/** Signature move 3: on wide screens the numbered cards sit on a staircase, like the reference. */
export function Work() {
  const stagger = ["lg:mt-0", "lg:mt-16", "lg:mt-32"];
  return (
    <section id="work" aria-labelledby="work-title" className={`${shell} py-20 md:py-28`}>
      <Reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <h2 id="work-title" className="font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[0.01em]">
          Latest projects
        </h2>
        <p className="font-medium text-muted md:text-right">
          5 apps built <span className="text-accent">·</span> 3 live on Google Play <span className="text-accent">·</span> 1 live web CRM
        </p>
      </Reveal>
      <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
        {projects.map((p, i) => (
          <li key={p.slug} className={`${stagger[i % 3]} ${i % 2 ? "md:mt-16" : ""}`}>
            <Reveal delay={(i % 3) * 0.08}>
              <ProjectCard p={p} i={i} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface py-20 md:py-28">
      <div className={shell}>
        <Reveal>
          <SectionHead id="services-title" title="What you can hire me for" lede="Pick what you need, or all of it. Each one is something I've already built." />
        </Reveal>
        <ul className="border-t border-ink/10">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-3 border-b border-ink/10 py-8 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8 md:py-10">
              <span className="font-display text-lg font-medium text-accent-deep" aria-hidden="true">{num(i)}</span>
              <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-tight">{s.title}</h3>
              <div>
                <p className="text-lg text-pretty">{s.text}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-muted">Built with {s.tech}. See:</span>
                  {s.examples.map((slug) => {
                    const p = getProject(slug)!;
                    return (
                      <a key={slug} href={`/work/${slug}/`} className="rounded-full bg-paper px-3 py-1.5 font-semibold ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-paper">
                        {p.name}
                      </a>
                    );
                  })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className={`${shell} py-20 md:py-28`}>
      <Reveal>
        <SectionHead id="process-title" title="How we'll work together" lede="Four steps, and you know what you get at each one." />
      </Reveal>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {process.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-[var(--radius-card)] bg-surface p-6 md:p-7">
              <span className="w-fit rounded-xl bg-ink px-3 py-1.5 font-display text-2xl font-medium text-paper" aria-hidden="true">{num(i)}</span>
              <h3 className="mt-6 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
              <p className="mt-auto border-t border-ink/10 pt-4 text-sm">
                <span className="font-semibold">You get:</span> {s.get}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function About() {
  const tagStyles = ["bg-accent text-ink", "bg-ink text-paper", "bg-accent-light text-ink", "bg-surface text-ink"];
  return (
    <section id="about" aria-labelledby="about-title" className={`${shell} grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 [&>*]:min-w-0`}>
      <Reveal className="relative mx-auto w-full max-w-[460px] lg:sticky lg:top-28 lg:self-start">
        <div className="absolute inset-0 -translate-x-[5%] translate-y-[5%] rounded-[var(--radius-card)] bg-accent" aria-hidden="true" />
        <picture>
          <source type="image/webp" srcSet="/img/ayush-square-700.webp 700w, /img/ayush-square-1100.webp 1100w" sizes="(min-width: 1024px) 460px, 90vw" />
          <img src="/img/ayush-square-1100.webp" alt="Ayush Sasane" width={1100} height={1100} loading="lazy" className="relative block aspect-square h-auto w-full rounded-[var(--radius-card)] object-cover" />
        </picture>
      </Reveal>
      <div>
        <Reveal>
          <h2 id="about-title" className="font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[0.01em]">
            About me
          </h2>
          {site.bio.map((p) => (
            <p key={p} className="mt-5 max-w-xl text-lg text-pretty md:text-xl">{p}</p>
          ))}
          <p className="mt-5 text-muted">
            Based in {site.city}, {site.country}.{" "}
            <a href={site.cvUrl} target="_blank" rel="noopener" className="font-medium text-ink underline underline-offset-4 hover:text-accent-deep">View my CV</a>
          </p>
        </Reveal>

        <Reveal>
          <h3 className="mt-14 font-display text-2xl font-semibold">Why work with me</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="border-t-2 border-accent pt-4">
                <p className="font-semibold">{r.title}</p>
                <p className="mt-1 text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h3 className="mt-14 font-display text-2xl font-semibold">The tools behind my work</h3>
          <dl className="mt-6 grid gap-5 sm:grid-cols-3">
            {site.stackGroups.map((g, gi) => (
              <div key={g.group}>
                <dt className="text-sm font-medium text-muted">{g.group}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className={`rounded-md px-3 py-1.5 font-display text-lg ${tagStyles[gi % tagStyles.length]}`}>{t}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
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
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
              <span className="min-w-0">{f.q}</span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface transition-[transform,background-color] group-open:rotate-45 group-open:bg-accent" aria-hidden="true">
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
      <Reveal className="relative grid gap-10 overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-ink md:px-12 md:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
        <div className="relative">
          <h2 id="contact-title" className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[0.005em] text-balance">
            Have an app idea? Let&rsquo;s build it.
          </h2>
          <p className="mt-5 max-w-md text-lg font-medium">Tell me what your app should do and who will use it. Use the form, or message me directly.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={whatsappHref} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition-transform hover:-translate-y-0.5">
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
            </a>
            <a href={emailHref} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-paper">
              <Mail className="size-5" aria-hidden="true" /> {site.email}
            </a>
          </div>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const icons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className={`${shell} grid gap-8 py-12 md:grid-cols-3 md:items-start`}>
        <div>
          <p className="font-display text-2xl font-semibold">Ayush<span className="text-accent">.</span></p>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
            <span className="size-2 rounded-full bg-[#16a34a]" aria-hidden="true" /> Available for new projects
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
            {["Work", "Services", "Process", "About", "FAQ", "Contact"].map((l) => (
              <li key={l}><a href={`/#${l.toLowerCase()}`} className="underline-offset-4 hover:underline">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 md:items-end">
          <a href={emailHref} className="font-medium underline underline-offset-4 hover:text-accent-deep">{site.email}</a>
          <div className="flex items-center gap-2">
            {site.socials.map((s) => {
              const Icon = icons[s.label as keyof typeof icons];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-11 place-items-center rounded-full bg-surface transition-colors hover:bg-ink hover:text-paper">
                  <Icon className="size-[18px]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className={shell}>
        <p className="select-none font-display text-[min(26vw,25rem)] font-semibold uppercase leading-[0.74] tracking-[-0.02em] text-ink" aria-hidden="true">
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
