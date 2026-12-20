import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About, Cta, Faq, Footer, Process, Services, Tools, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Tools />
        <Services />
        <About />
        <Process />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
