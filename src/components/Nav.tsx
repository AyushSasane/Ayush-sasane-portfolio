"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./ui";
import { TalkLink } from "./TalkLink";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

const socialIcon = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-20 md:px-10">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          Ayush<span className="text-accent-deep">.</span>
        </Link>

        <ul className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="underline-offset-4 hover:underline">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden items-center gap-1 md:flex">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.label as keyof typeof socialIcon];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-10 place-items-center rounded-full hover:bg-ink/5">
                  <Icon className="size-[18px]" />
                </a>
              );
            })}
          </div>
          <TalkLink
            className="items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5 md:px-5"
          >
            Let&rsquo;s talk <ArrowUpRight className="size-4" aria-hidden="true" />
          </TalkLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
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
          <div className="mt-8 flex gap-3">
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
