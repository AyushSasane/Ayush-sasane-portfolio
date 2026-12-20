import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="font-display text-[clamp(5rem,20vw,12rem)] font-extrabold leading-none tracking-[-0.02em]">404</p>
        <p className="mt-4 text-lg text-muted">This page doesn&rsquo;t exist.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-paper">Back to the homepage</Link>
      </div>
    </main>
  );
}
