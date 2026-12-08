import JulieMascot from "@/components/julie/JulieMascot";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import CurrentsTransition from "@/components/CurrentsTransition";
import AscensionTransition from "@/components/AscensionTransition";
import ButtonCut from "@/components/ButtonCut";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SeaBand from "@/components/SeaBand";
import DigitalRadio from "@/components/radio/DigitalRadio";

export default function Home() {
  return (
    <>
      <Intro />
      <CurrentsTransition />
      <AscensionTransition />
      <Header />
      <ButtonCut />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
        <SeaBand />
        <Contact />
      </main>
      <JulieMascot />
      <DigitalRadio />
      <Footer />
    </>
  );
}
