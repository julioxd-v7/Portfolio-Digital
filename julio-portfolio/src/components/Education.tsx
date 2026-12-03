import { Award, GraduationCap } from "lucide-react";
import { education } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="certificados" className="section paper-texture bg-[#050b1c]">
      <div className="container-site">
        <SectionHeading jp="学び" index="Formação e certificações" title="Estudo contínuo, dentro e fora da faculdade." />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="relative overflow-hidden rounded-3xl border border-blue/25 bg-ink p-8 sm:p-10 lg:col-span-5">
            <svg className="absolute -bottom-24 -right-24 h-72 w-72" viewBox="0 0 200 200" fill="none" aria-hidden>
              <circle cx="100" cy="100" r="99" stroke="#1675D1" strokeOpacity=".35" />
              <circle cx="100" cy="100" r="66" stroke="#1675D1" strokeOpacity=".18" />
              <circle cx="100" cy="100" r="4" fill="#32B8DC" />
            </svg>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue/10 text-blue">
              <GraduationCap size={24} aria-hidden />
            </span>
            <p className="mt-8 text-sm font-medium text-mute">Formação acadêmica</p>
            <h3 className="mt-2 text-[clamp(26px,2.8vw,34px)] font-semibold leading-tight">{education.course}</h3>
            <p className="mt-3 font-display text-[18px] font-medium text-blue">{education.school}</p>
            <p className="relative mt-8 max-w-[30ch] text-paper/80">{education.status}</p>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {education.certificates.map((c, i) => (
              <Reveal
                as="li"
                key={c.name}
                delay={i * 80}
                className="group relative flex flex-col justify-between gap-8 rounded-3xl border border-line bg-ink p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blue/40"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue/10 text-blue transition-colors duration-500 group-hover:bg-blue group-hover:text-white">
                    <Award size={19} aria-hidden />
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 text-[13px] font-medium text-paper/80">{c.issuer}</span>
                </div>
                <h3 className="text-[17px] font-semibold leading-snug">{c.name}</h3>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
