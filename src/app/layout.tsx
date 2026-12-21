import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

const cabinet = localFont({
  variable: "--font-cabinet",
  display: "swap",
  src: [
    { path: "../fonts/cabinet-grotesk-500.woff2", weight: "500" },
    { path: "../fonts/cabinet-grotesk-700.woff2", weight: "700" },
    { path: "../fonts/cabinet-grotesk-800.woff2", weight: "800" },
  ],
});

const switzer = localFont({
  variable: "--font-switzer",
  display: "swap",
  src: [
    { path: "../fonts/switzer-400.woff2", weight: "400" },
    { path: "../fonts/switzer-500.woff2", weight: "500" },
    { path: "../fonts/switzer-600.woff2", weight: "600" },
  ],
});

// Runs before first paint: decides whether the home-page intro plays, so the page never flashes.
const introScript = `(function(){var d=document.documentElement;try{if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("intro-skip")}catch(e){d.classList.add("intro-skip")}})()`;

const title = `${site.name} · Freelance app developer in ${site.city}`;
const description = `${site.oneLiner} Based in ${site.city}, ${site.country}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description,
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      url: site.url,
      image: `${site.url}/img/ayush-portrait-800.jpg`,
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
      knowsAbout: site.stack,
      sameAs: site.socials.map((s) => s.href),
    },
    {
      "@type": "ProfessionalService",
      name: `${site.name}, app development`,
      url: site.url,
      founder: { "@id": `${site.url}/#person` },
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
      areaServed: { "@type": "Country", name: site.country },
      makesOffer: ["Mobile app development", "Website and web app development", "Business software and admin panels", "Backend and API development", "AI feature integration"].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    ...projects
      .filter((p) => p.link?.store)
      .map((p) => ({ "@type": "MobileApplication", name: p.name, operatingSystem: "Android", applicationCategory: p.category, url: p.link!.href, creator: { "@id": `${site.url}/#person` } })),
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cabinet.variable} ${switzer.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        {/* Without scripts: no intro, and every animated element shows in its final place. */}
        <noscript>
          <style>{`.intro{display:none}#site-logo{visibility:visible!important}[style*="opacity:0.001"],[style*="translateY(105%)"],[style*="scale(0.94)"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
