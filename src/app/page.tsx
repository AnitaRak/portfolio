import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { ContactBar } from "@/components/sections/ContactBar";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Training } from "@/components/sections/Training";
import { cvPath } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header cvPath={cvPath} />
      <main>
        <Hero />
        <ContactBar />
        <About />
        <Projects />
        <Experience />
        <Training />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
