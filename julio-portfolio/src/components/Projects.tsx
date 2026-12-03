import { ArrowUpRight, BookMarked } from "lucide-react";
import { projects, allReposUrl } from "@/data/projects";
import { GithubIcon } from "./brand-icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Waves from "./Waves";

/** Catálogo compacto: quatro repositórios em lista, cada linha leva ao GitHub. */
export default function Projects() {
  return (
    <section id="projetos" className="relative overflow-hidden bg-[linear-gradient(180deg,#050810,#061640_55%,#050810)] py-24 sm:py-28">
      {/* Ondas japonesas nas extremidades da seção */}
      <Waves id="seigaiha-top" className="pointer-events-none absolute left-0 top-0 h-24 w-[240px] opacity-70 [mask-image:linear-gradient(135deg,#000_20%,transparent_75%)]" />
      <Waves id="seigaiha-bottom" className="pointer-events-none absolute bottom-0 right-0 h-24 w-[240px] opacity-70 [mask-image:linear-gradient(315deg,#000_20%,transparent_75%)]" />

      <div className="container-site relative max-w-[960px]">
        <SectionHeading jp="作品"
          index="Projetos"
          title="Uma seleção do meu GitHub."
          intro="Um resumo de projetos práticos. Cada item abre o repositório com o código e os detalhes."
          accent="ocean"
        />

        <Reveal as="ul" className="border-t border-[#1675D1]/20">
          {projects.map((p) => (
            <li key={p.repo} className="border-b border-[#1675D1]/20">
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-lg px-3 py-5 transition-colors duration-300 hover:bg-[#0A1D4A]/60 sm:gap-x-5 sm:px-4"
              >
                <span className="grid h-9 w-9 place-items-center rounded-md border border-[#1675D1]/25 text-[#32B8DC]" aria-hidden>
                  <BookMarked size={16} />
                </span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-[17px] font-semibold text-[#E8F4FF]">{p.name}</span>
                    <span className="text-[12.5px] text-[#32B8DC]">{p.stack.join(" · ")}</span>
                  </span>
                  <span className="mt-1 line-clamp-2 text-[14.5px] sm:line-clamp-1 text-mute">{p.summary}</span>
                </span>

                <span className="grid h-9 w-9 place-items-center rounded-full text-mute transition-colors duration-300 group-hover:bg-[#1675D1]/15 group-hover:text-[#E8F4FF]">
                  <ArrowUpRight size={18} aria-hidden />
                  <span className="sr-only">Abrir {p.name} no GitHub (nova aba)</span>
                </span>
              </a>
            </li>
          ))}
        </Reveal>

        <div className="mt-8 flex justify-end">
          <a
            href={allReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1675D1]/30 px-5 text-[14px] text-[#E8F4FF]/90 transition-colors duration-300 hover:bg-[#0A1D4A]"
          >
            <GithubIcon className="text-[15px]" aria-hidden />
            Ver todos os projetos
            <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
