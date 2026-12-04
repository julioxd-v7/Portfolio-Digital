import { Building2, Code2, Database, Headset, Workflow } from "lucide-react";
import { about } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = [Code2, Workflow, Headset, Database, Building2];

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="julie-margin" data-julie-slot="sobre" data-julie-patrol />
      <div className="julie-margin julie-margin--left" data-julie-slot="sobre" data-julie-patrol />
      <div className="container-site">
        <SectionHeading index="Sobre mim" title={about.title} intro={about.text} />

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {about.points.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal
                as="li"
                key={p}
                delay={i * 70}
                className="group relative min-w-0 rounded-2xl border border-line bg-surface p-3 transition-all duration-500 hover:-translate-y-1 hover:border-blue/40 sm:p-6"
              >
                <div className={`julie-patrol ${i % 2 === 0 ? "julie-patrol--left" : ""}`} data-julie-slot="sobre" data-julie-patrol />
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue/10 text-blue transition-colors duration-500 group-hover:bg-blue group-hover:text-white sm:h-11 sm:w-11">
                  <Icon size={20} aria-hidden />
                </span>
                <p className="mt-4 font-display text-[15px] font-medium leading-snug [overflow-wrap:anywhere] sm:mt-10 sm:text-[18px]">{p.replace(/\.$/, "")}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
