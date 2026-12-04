import { Briefcase } from "lucide-react";
import { experience } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experiencia" className="section paper-texture bg-navy">
      <div className="julie-margin" data-julie-slot="experiencia" data-julie-patrol />
      <div className="julie-margin julie-margin--left" data-julie-slot="experiencia" data-julie-patrol />
      <div className="container-site">
        <SectionHeading
          index="Experiência profissional"
          title="Onde estou construindo agora."
          intro="Duas frentes que se completam: a rotina de TI de uma empresa e projetos sob medida para pequenos negócios."
          accent="blue"
        />

        <ol className="relative">
          {/* Linha do tempo */}
          <span className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-paper/50 via-line to-blue md:left-[calc(25%+29.5px)]" aria-hidden />
          {experience.map((job, i) => {
            const isRed = job.accent === "blue";
            return (
              <Reveal as="li" key={job.company} delay={i * 100} className="relative grid gap-4 pb-12 last:pb-0 md:grid-cols-4 md:gap-10">
                <div className="hidden pt-3 text-right md:block">
                  <span className="font-display text-[22px] font-semibold leading-tight text-paper">{job.period}</span>
                  {i === 0 && <img src="/assets/gengar.webp" alt="" width={128} height={116} className="experience-gengar ml-auto mt-4 w-32" />}
                </div>
                <div className="relative pl-16 md:col-span-3">
                  <span
                    className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-4 border-ink text-lg ${
                      isRed ? "bg-blue text-paper" : "bg-paper text-ink"
                    }`}
                    aria-hidden
                  >
                    <Briefcase size={17} />
                  </span>
                  <article
                    className={`grain relative rounded-3xl border border-white/[0.08] bg-ink/70 p-7 transition-colors duration-500 sm:p-9 ${
                      isRed ? "hover:border-blue/40" : "hover:border-paper/40"
                    }`}
                  >
                    <div className={`julie-patrol ${i % 2 === 0 ? "julie-patrol--left" : ""}`} data-julie-slot="experiencia" data-julie-patrol />
                    <p className="mb-2 text-[15px] font-medium text-mute md:hidden">{job.period}</p>
                    {i === 0 && <img src="/assets/gengar.webp" alt="" width={82} height={74} className="experience-gengar mb-3 w-20 md:hidden" />}
                    <h3 className="text-[clamp(24px,2.6vw,30px)] font-semibold leading-tight">{job.company}</h3>
                    <p className={`mt-1.5 font-medium ${isRed ? "text-blue" : "text-paper"}`}>{job.role}</p>
                    {job.summary && <p className="mt-5 max-w-[62ch] leading-relaxed text-paper/80">{job.summary}</p>}
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {job.tasks.map((t) => (
                        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-paper/85">
                          <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-[2px] ${isRed ? "bg-blue text-paper" : "bg-paper text-ink"}`} aria-hidden />
                          {t}
                        </li>
                      ))}
                    </ul>
                    {job.stack && (
                      <ul className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
                        {job.stack.map((s) => (
                          <li key={s} className="chip">
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
