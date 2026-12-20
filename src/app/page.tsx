import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About, Cta, Faq, Footer, Process, Proof, Services, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Proof />
        <Work />
        <Services />
        <Process />
        <About />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
