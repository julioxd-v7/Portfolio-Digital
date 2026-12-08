import { Award, GraduationCap } from "lucide-react";
import { education } from "@/data/profile";
import Reveal from "./Reveal";
import styles from "./education.module.css";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="certificados" className="section">
      <div className="julie-margin" data-julie-slot="certificados" data-julie-patrol />
      <div className="julie-margin julie-margin--left" data-julie-slot="certificados" data-julie-patrol />
      <div className="container-site relative">
        {/* Gengar dançando (decorativo; parado para quem prefere menos movimento) */}
        <picture className="gengar-dance" aria-hidden>
          <source srcSet="/assets/gengar-dance-still.webp" media="(prefers-reduced-motion: reduce)" />
          <img src="/assets/gengar-dance.webp" alt="" width={320} height={280} loading="lazy" decoding="async" />
        </picture>
        <SectionHeading index="Formação e certificações" title="Estudo contínuo, dentro e fora da faculdade." />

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
                className={`${styles.card} relative flex flex-col gap-4 rounded-3xl border bg-ink p-6 transition-colors duration-300`}
              >
                <div className={`julie-patrol ${i % 2 === 0 ? "julie-patrol--left" : ""}`} data-julie-slot="certificados" data-julie-patrol />
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fc60821a] text-[#ff91a8]">
                    <Award size={19} aria-hidden />
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 text-[13px] font-medium text-paper/80">{c.issuer}</span>
                </div>
                <h3 className="text-[17px] font-semibold leading-snug">{c.name}</h3>
                {c.issuedOn && <time dateTime={c.issuedOn} className="text-sm text-mute">
                  {new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(c.issuedOn))}
                </time>}
                <ul aria-label="Competências" className="flex flex-wrap gap-2">
                  {c.skills.map(skill => <li key={skill} className="rounded-md bg-raised px-2 py-1 text-xs text-paper">{skill}</li>)}
                </ul>
                {c.verificationUrl && <a className="mt-auto text-sm font-medium text-[#ff9eb1] underline" href={c.verificationUrl} aria-label={`Validar certificado de ${c.name}`}>Validar certificado</a>}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
