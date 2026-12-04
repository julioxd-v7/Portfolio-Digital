import { ArrowUpRight, Mail } from "lucide-react";
import { profile, whatsappLink } from "@/data/profile";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./brand-icons";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";

const channels = [
  { label: "E-mail", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "WhatsApp", value: profile.phoneLabel, href: whatsappLink, icon: WhatsappIcon },
  { label: "GitHub", value: profile.githubLabel, href: profile.github, icon: GithubIcon },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, icon: LinkedinIcon },
];

export default function Contact() {
  return (
    <section id="contato" className="section overflow-hidden">
      <div className="julie-margin" data-julie-slot="contato" data-julie-patrol />
      <div className="julie-margin julie-margin--left" data-julie-slot="contato" data-julie-patrol />
      <svg className="pointer-events-none absolute -left-[260px] top-10 h-[640px] w-[640px]" viewBox="0 0 640 640" fill="none" aria-hidden>
        <circle cx="320" cy="320" r="318" stroke="#1675D1" strokeOpacity=".22" />
        <circle cx="320" cy="320" r="220" stroke="#1675D1" strokeOpacity=".08" />
      </svg>
      <div className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-blue/[0.10] blur-[120px]" aria-hidden />

      <div className="container-site relative">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3 text-sm font-medium text-mute">
              <span className="h-[2px] w-10 bg-blue" aria-hidden />
              <span>Contato</span>
            </div>
            <h2 className="text-[clamp(40px,6vw,84px)] font-bold leading-[0.98] tracking-[-0.045em]">
              Vamos desenvolver algo <span className="text-blue">juntos</span>?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-mute">
              Tem uma ideia, um projeto ou uma oportunidade profissional? Estou aberto a conhecer novos desafios e conversar sobre tecnologia.
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary group mt-7 w-full !min-h-[58px] !text-[16px] sm:w-auto sm:!px-8">
              <WhatsappIcon className="text-[20px]" aria-hidden />
              Conversar no WhatsApp
              <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 70} className="relative">
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blue/50 sm:gap-10"
              >
                <span className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] text-[19px] text-paper transition-colors duration-500 group-hover:bg-blue group-hover:text-white">
                    <c.icon size={19} aria-hidden />
                  </span>
                  <ArrowUpRight size={20} className="text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-mute">{c.label}</span>
                  <span className="mt-1 block font-display text-[17px] font-medium [overflow-wrap:anywhere]">{c.value}</span>
                </span>
              </a>
              {c.label === "E-mail" && <CopyEmail email={profile.email} />}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
