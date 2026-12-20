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

/**
 * The work, shown big. Every visual sits on the project's tint in the same frame style, so the rows read as a set:
 * phones for apps, a browser for web software, and the full store banner (uncropped) where no screens are in yet.
 * To swap a banner for screens, add phone shots to that project in content/projects.ts; the row picks them up.
 */
function WorkVisual({ p, featured = false }: { p: Project; featured?: boolean }) {
  const [a, b, c] = p.shots;
  if (a.kind === "phone") {
    const phones = [a, b, c].filter(Boolean) as Project["shots"];
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[3%] px-[6%]">
        {phones.map((s, k) => (
          <PhoneFrame
            key={s.src}
            shot={s}
            sizes="(min-width: 1024px) 220px, 30vw"
            className={`w-[30%] max-w-[230px] ${phones.length === 3 && k === 1 ? "-translate-y-[4%]" : "translate-y-[6%]"}`}
          />
        ))}
      </div>
    );
  }
  if (a.kind === "browser") {
    return featured && b ? (
      <div className="absolute inset-0">
        <BrowserFrame shot={b} sizes="(min-width: 1024px) 50vw, 80vw" className="absolute right-[4%] top-[12%] hidden w-[46%] opacity-90 md:block" />
        <BrowserFrame shot={a} sizes="(min-width: 1024px) 60vw, 90vw" className="absolute left-[5%] top-[9%] w-[90%] md:w-[62%]" />
      </div>
    ) : (
      <BrowserFrame shot={a} sizes="(min-width: 1024px) 50vw, 90vw" className="absolute left-[7%] top-[10%] w-[110%]" />
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center p-[7%]">
      <Pic shot={a} sizes="(min-width: 1024px) 50vw, 90vw" className="h-auto w-full rounded-2xl shadow-soft" />
    </div>
  );
}

function WorkHead({ p, i, featured = false }: { p: Project; i: number; featured?: boolean }) {
  return (
    <div>
      <p className="text-sm font-medium text-muted">
        <span className="font-semibold text-ink">{num(i)} /</span> {p.category} · {p.platform}
      </p>
      <h3 id={`p-${p.slug}`} className={`mt-3 font-display font-extrabold leading-[0.95] tracking-[-0.02em] ${featured ? "text-[clamp(2.25rem,4.5vw,4rem)]" : "text-[clamp(2rem,3.4vw,3rem)]"}`}>
        <a href={`/work/${p.slug}/`} className="hover:underline hover:decoration-2 hover:underline-offset-[6px]">{p.name}</a>
      </h3>
      <p className="mt-4 max-w-xl text-pretty text-lg text-ink/80">{p.summary}</p>
    </div>
  );
}

function WorkBody({ p, featured = false }: { p: Project; featured?: boolean }) {
  const caseStudy = `/work/${p.slug}/`;
  // Only numbers and facts that are public: the Play install count, or a live address.
  const stat = p.installs
    ? { value: p.installs, label: "installs on Google Play" }
    : p.link && !p.link.store
      ? { value: "Live", label: p.link.href.replace(/^https?:\/\//, "").replace(/\/$/, "") }
      : null;
  return (
    <div className={featured ? "" : "mt-5"}>
      <ul className="space-y-2" aria-label="What it does">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      {stat && (
        <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-3xl font-extrabold">{stat.value}</span>
          <span className="min-w-0 break-all text-sm font-medium text-muted">{stat.label}</span>
        </p>
      )}
      {p.tech?.length ? (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.map((t) => <li key={t} className="rounded-md bg-surface px-2.5 py-1 text-sm font-medium">{t}</li>)}
        </ul>
      ) : null}
      <div className="mt-7 flex flex-wrap gap-2">
        <a href={caseStudy} className="group/b inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-ink">
          Case study<span className="sr-only">: {p.name}</span> <ArrowUpRight className="size-4 transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" aria-hidden="true" />
        </a>
        {p.link && (
          <a href={p.link.href} target="_blank" rel="noopener" className="group/b inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold ring-1 ring-ink/15 transition-colors hover:ring-ink">
            {p.link.store ? <Play className="size-3 fill-current" aria-hidden="true" /> : null}
            {p.link.store ? "Google Play" : "Live site"}<span className="sr-only">: {p.name}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

function VisualPanel({ p, featured = false, className = "" }: { p: Project; featured?: boolean; className?: string }) {
  return (
    <a href={`/work/${p.slug}/`} tabIndex={-1} aria-hidden="true" className={`block ${className}`}>
      <div className="relative overflow-hidden rounded-[var(--radius-card)] transition-transform duration-500 ease-out group-hover:-translate-y-1" style={{ backgroundColor: p.tint }}>
        <div className={featured ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3] lg:aspect-[16/12]"} />
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]">
          <WorkVisual p={p} featured={featured} />
        </div>
      </div>
    </a>
  );
}

/** Featured work: the strongest project across the full width, then one project per row, image and text alternating. */
export function Work() {
  const [lead, ...rest] = projects;
  return (
    <section id="work" aria-labelledby="work-title" className={`${shell} py-20 md:py-28`}>
      <Reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <h2 id="work-title" className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-none tracking-[-0.02em]">
          Latest projects
        </h2>
        <p className="font-medium text-muted md:text-right">
          <span className="inline-block">5 apps built</span> <span className="text-accent">·</span> <span className="inline-block">3 live on Google Play</span> <span className="text-accent">·</span> <span className="inline-block">1 live web CRM</span>
        </p>
      </Reveal>
      <ul className="space-y-20 md:space-y-28">
        <li>
          <Reveal>
            <article aria-labelledby={`p-${lead.slug}`} className="group">
              <VisualPanel p={lead} featured />
              <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-6 md:mt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-1">
                <WorkHead p={lead} i={0} featured />
                <WorkBody p={lead} featured />
              </div>
            </article>
          </Reveal>
        </li>
        {rest.map((p, k) => {
          const flip = k % 2 === 1;
          return (
            <li key={p.slug}>
              <Reveal>
                <article aria-labelledby={`p-${p.slug}`} className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
                  <VisualPanel p={p} className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`} />
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <WorkHead p={p} i={k + 1} />
                    <WorkBody p={p} />
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The stack as the reference's colour blocks, grouped by what it's for. Add tools in site.stackGroups. */
export function Tools() {
  const blocks = ["bg-accent text-ink", "bg-ink text-paper", "bg-accent-light text-ink", "bg-surface text-ink"];
  const use: Record<string, string> = {
    Mobile: "One codebase for Android and iOS apps.",
    Web: "Websites, customer portals and admin dashboards.",
    Backend: "APIs, databases, accounts and notifications.",
  };
  let k = 0;
  return (
    <section id="tools" aria-labelledby="tools-title" className={`${shell} pb-20 md:pb-28`}>
      <Reveal>
        <SectionHead id="tools-title" title="The tools behind my work" />
      </Reveal>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {site.stackGroups.map((g, gi) => (
          <li key={g.group}>
            <Reveal delay={gi * 0.08} className="flex h-full flex-col rounded-[var(--radius-card)] border border-line p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold">{g.group}</h3>
              <p className="mt-1 text-muted">{use[g.group]}</p>
              <ul className="mt-8 flex flex-wrap gap-2.5" aria-label={`${g.group} tools`}>
                {g.items.map((t) => (
                  <li key={t} className={`rounded-lg px-4 py-2 font-display text-2xl font-bold md:text-3xl ${blocks[k++ % blocks.length]}`}>{t}</li>
                ))}
              </ul>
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
            <li key={s.title} className="grid grid-cols-1 gap-3 border-b border-ink/10 py-8 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8 md:py-10">
              <span className="font-display text-lg font-bold text-accent-deep" aria-hidden="true">{num(i)}</span>
              <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-bold leading-tight">{s.title}</h3>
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
      <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {process.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-[var(--radius-card)] bg-surface p-6 md:p-7">
              <span className="w-fit rounded-xl bg-ink px-3 py-1.5 font-display text-2xl font-bold text-paper" aria-hidden="true">{num(i)}</span>
              <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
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
  return (
    <section id="about" aria-labelledby="about-title" className={`${shell} grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 [&>*]:min-w-0`}>
      <Reveal className="relative mx-auto w-full max-w-[460px] lg:sticky lg:top-28 lg:self-start">
        <div className="absolute inset-0 -translate-x-[5%] translate-y-[5%] rounded-[var(--radius-card)] bg-accent" aria-hidden="true" />
        <picture>
          <source type="image/webp" srcSet="/img/ayush-square-700.webp 700w, /img/ayush-square-1100.webp 1100w" sizes="(min-width: 1024px) 460px, 90vw" />
          <img src="/img/ayush-square-1100.webp" alt="Ayush Sasane" width={1100} height={1100} loading="lazy" className="relative block aspect-square h-auto w-full rounded-[var(--radius-card)] object-cover" />
        </picture>
      </Reveal>
      <div>
        <Reveal>
          <h2 id="about-title" className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-none tracking-[-0.02em]">
            Hi, I&rsquo;m {site.name}
          </h2>
          {site.bio.map((p) => (
            <p key={p} className="mt-5 max-w-xl text-lg text-pretty md:text-xl">{p}</p>
          ))}
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="About me in short">
            {[`Based in ${site.city}, ${site.country}`, "Freelance developer", "Mobile and web apps", "Customer app, admin panel and backend"].map((t) => (
              <li key={t} className="rounded-full bg-surface px-4 py-2 font-medium">{t}</li>
            ))}
          </ul>
          <a href={site.cvUrl} target="_blank" rel="noopener" className="group mt-6 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:text-accent-deep">
            Download my CV <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal>
          <h3 className="mt-14 font-display text-2xl font-bold">Why work with me</h3>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="border-t-2 border-accent pt-4">
                <p className="font-semibold">{r.title}</p>
                <p className="mt-1 text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${shell} grid grid-cols-1 gap-10 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-28 [&>*]:min-w-0`}>
      <Reveal>
        <SectionHead id="faq-title" title="Questions clients ask" />
      </Reveal>
      <div className="border-t border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-bold md:text-2xl [&::-webkit-details-marker]:hidden">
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
      <Reveal className="relative grid grid-cols-1 gap-10 [&>*]:min-w-0 overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-ink md:px-12 md:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
        <div className="relative">
          <h2 id="contact-title" className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-balance">
            Have an app idea? Let&rsquo;s build it.
          </h2>
          <p className="mt-5 max-w-md text-lg font-medium">Tell me what your app should do and who will use it. Use the form, or message me directly.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={whatsappHref} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition-transform hover:-translate-y-0.5">
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
            </a>
            <a href={emailHref} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-paper">
              <Mail className="size-5 shrink-0" aria-hidden="true" /> <span className="min-w-0 break-all">{site.email}</span>
            </a>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            <span>{site.city}, {site.country}</span>
            {site.socials.map((x) => (
              <a key={x.label} href={x.href} target="_blank" rel="noopener" className="underline underline-offset-4 hover:no-underline">{x.label}</a>
            ))}
          </p>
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
      <div className={`${shell} grid grid-cols-1 gap-8 py-12 md:grid-cols-3 md:items-start`}>
        <div>
          <p className="font-display text-2xl font-bold">Ayush<span className="text-accent">.</span></p>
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
