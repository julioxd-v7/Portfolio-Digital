import { Building2, Code2, Database, Headset, Workflow } from "lucide-react";
import { about } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = [Code2, Workflow, Headset, Database, Building2];

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-site">
        <SectionHeading jp="私について" index="Sobre mim" title={about.title} intro={about.text} />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {about.points.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal
                as="li"
                key={p}
                delay={i * 70}
                className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blue/40"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue/10 text-blue transition-colors duration-500 group-hover:bg-blue group-hover:text-white">
                  <Icon size={20} aria-hidden />
                </span>
                <p className="mt-10 font-display text-[18px] font-medium leading-snug">{p.replace(/\.$/, "")}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
