import type { Shot } from "@/content/projects";

/** WebP image with the widths built by scripts/images.mjs. */
export function Pic({ shot, sizes, className = "", priority = false }: { shot: Shot; sizes: string; className?: string; priority?: boolean }) {
  const [small, large] = shot.kind === "phone" ? [400, 800] : [800, 1600];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${shot.src}-${large}.webp`}
      srcSet={`${shot.src}-${small}.webp ${small}w, ${shot.src}-${large}.webp ${large}w`}
      sizes={sizes}
      width={shot.w}
      height={shot.h}
      alt={shot.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}

export function PhoneFrame({ shot, sizes, className = "", priority }: { shot: Shot; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`rounded-[2rem] bg-ink p-[6px] shadow-soft ${className}`}>
      <div className="overflow-hidden rounded-[1.6rem] bg-white">
        <Pic shot={shot} sizes={sizes} className="block h-auto w-full" priority={priority} />
      </div>
    </div>
  );
}

export function BrowserFrame({ shot, sizes, className = "" }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-soft ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <Pic shot={shot} sizes={sizes} className="block h-auto w-full" />
    </div>
  );
}

export function BannerFrame({ shot, sizes, className = "" }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-soft ${className}`}>
      <Pic shot={shot} sizes={sizes} className="block h-auto w-full" />
    </div>
  );
}

export function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function SectionHead({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <h2 id={id} className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-balance">
        {title}
      </h2>
      {lede && <p className="mt-4 max-w-xl text-lg text-muted text-pretty md:text-xl">{lede}</p>}
    </div>
  );
}
