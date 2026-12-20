"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./ui";
import { TalkLink } from "./TalkLink";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#tools", label: "Tools" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

const socialIcon = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Underline the link for the section in view.
  useEffect(() => {
    const ids = links.map((l) => l.href.split("#")[1]);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-md" : "bg-transparent"}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr] px-4 min-[360px]:px-5 sm:gap-4 md:h-20 md:px-10">
        <ul className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          {links.map((l) => {
            const on = active === l.href.split("#")[1];
            return (
              <li key={l.href}>
                <a href={l.href} aria-current={on ? "true" : undefined} className={`relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 ${on ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}>
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="lg:hidden">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-paper ring-1 ring-ink/10"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        <Link href="/" id="site-logo" className="justify-self-center font-display text-2xl font-extrabold tracking-tight">
          Ayush<span className="text-accent">.</span>
        </Link>

        <div className="flex items-center justify-end gap-2 md:gap-3">
          <div className="hidden items-center gap-1 md:flex">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.label as keyof typeof socialIcon];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-paper/80 transition-colors hover:bg-ink hover:text-paper">
                  <Icon className="size-[18px]" />
                </a>
              );
            })}
          </div>
          <TalkLink className="group items-center gap-1.5 whitespace-nowrap rounded-full max-[359px]:!hidden bg-paper px-4 py-2.5 text-[15px] font-semibold text-ink ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-paper md:px-5">
            Contact me <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </TalkLink>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-paper px-5 pb-10 pt-6 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-display text-4xl font-bold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <TalkLink className="mt-8 items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-lg font-semibold text-ink">
            Contact me <ArrowUpRight className="size-5" aria-hidden="true" />
          </TalkLink>
          <div className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" className="rounded-full border border-line px-4 py-2.5 font-medium">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
