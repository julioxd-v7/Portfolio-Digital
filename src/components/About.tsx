import Notebook from "./Notebook";
import { about } from "@/data/profile";

import SectionHeading from "./SectionHeading";



export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="julie-margin" data-julie-slot="sobre" data-julie-patrol />
      <div className="julie-margin julie-margin--left" data-julie-slot="sobre" data-julie-patrol />
      <div className="container-site">
        <SectionHeading index="Sobre mim" title={about.title} intro={about.text} />

        <Notebook points={about.points} />
      </div>
    </section>
  );
}
