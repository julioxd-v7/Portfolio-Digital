import JulieMascot from "@/components/julie/JulieMascot";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import ButtonCut from "@/components/ButtonCut";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { WaveDivider } from "@/components/ocean";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <ButtonCut />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <WaveDivider from="#050810" to="#061232" />
        <Experience />
        <WaveDivider from="#061232" to="#050b1c" />
        <Education />
        <WaveDivider from="#050b1c" to="#050810" />
        <Contact />
      </main>
      <JulieMascot />
      <Footer />
    </>
  );
}
