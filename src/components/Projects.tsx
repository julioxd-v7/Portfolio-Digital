"use client";
import { useState } from "react";
import { ArrowUpRight, BookMarked } from "lucide-react";
import { projects, allReposUrl } from "@/data/projects";
import { GithubIcon } from "./brand-icons";

import SectionHeading from "./SectionHeading";
import Waves from "./Waves";

/** Catálogo compacto: quatro repositórios em lista, cada linha leva ao GitHub. */
export default function Projects() {
  const [stroke, setStroke] = useState({ key: "", sequence: 0 });
  function press(key: string) { setStroke(last => ({ key: key.toUpperCase(), sequence: last.sequence + 1 })); }
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("");
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const terms = normalize(query).trim().split(/\s+/);
  const matches = projects.filter(project => {
    const content = normalize([project.name, project.summary, ...project.stack].join(" "));
    return terms.every(term => content.includes(term)) && (!technology || project.stack.includes(technology));
  });
  return (
    <section id="projetos" className="relative overflow-hidden projects-surface py-24 sm:py-28">
      <div className="julie-margin" data-julie-slot="projetos" data-julie-patrol />
      <div className="julie-margin julie-margin--left" data-julie-slot="projetos" data-julie-patrol />
      {/* Ondas japonesas nas extremidades da seção */}
      <Waves id="seigaiha-top" className="pointer-events-none absolute left-0 top-0 h-24 w-[240px] opacity-70 [mask-image:linear-gradient(135deg,#000_20%,transparent_75%)]" />
      <Waves id="seigaiha-bottom" className="pointer-events-none absolute bottom-0 right-0 h-24 w-[240px] opacity-70 [mask-image:linear-gradient(315deg,#000_20%,transparent_75%)]" />

      <div className="container-site relative max-w-[960px]">
        <SectionHeading
          index="Projetos"
          title="Uma seleção do meu GitHub."
          intro="Um resumo de projetos práticos. Cada item abre o repositório com o código e os detalhes."
          accent="ocean"
        />

        <div className="project-monitor"><div className="project-display">
          <div className="project-path">julio.dev / projetos</div>
          <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto]">
            <label className="grid gap-1 text-sm">Pesquisar projetos
              <input type="search" className="rounded-lg border border-line bg-ink p-3" placeholder="Nome, tecnologia ou descrição" value={query} onKeyDown={event => press(event.key)} onChange={event => { const value = event.target.value; const inserted = (event.nativeEvent as InputEvent).data; press(inserted?.slice(-1) || (value.length < query.length ? "Backspace" : value.slice(-1))); setQuery(value); }} />
            </label>
            <label className="grid gap-1 text-sm">Tecnologia
              <select className="rounded-lg border border-line bg-ink p-3" value={technology} onChange={event => setTechnology(event.target.value)}>
                <option value="">Todas</option>
                {Array.from(new Set(projects.flatMap(project => project.stack))).sort().map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <p className="px-4 pb-3 text-sm text-mute" role="status">{matches.length} de {projects.length} projetos</p>
          {!matches.length && <button className="m-4 underline" onClick={() => { setQuery(""); setTechnology(""); }}>Limpar busca e filtros</button>}
          <ul className="border-t border-line">
          {matches.map((p) => (
            <li key={p.repo} className="border-b border-line">
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-lg px-3 py-5 transition-colors duration-300 hover:bg-raised/60 sm:gap-x-5 sm:px-4"
              >
                <span className="grid h-9 w-9 place-items-center rounded-md border border-line text-cyan" aria-hidden>
                  <BookMarked size={16} />
                </span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-[17px] font-semibold text-paper">{p.name}</span>
                    <span className="text-[12.5px] text-cyan">{p.stack.join(" · ")}</span>
                  </span>
                  <span className="mt-1 line-clamp-2 text-[14.5px] sm:line-clamp-1 text-mute">{p.summary}</span>
                </span>

                <span className="project-arrow grid h-9 w-9 place-items-center rounded-full">
                  <ArrowUpRight size={18} aria-hidden />
                  <span className="sr-only">Abrir {p.name} no GitHub (nova aba)</span>
                </span>
              </a>
            </li>
          ))}
        </ul></div></div><div className="monitor-base" aria-hidden="true" />
        <div className="desk-keys" aria-hidden="true">{["1234567890", "QWERTYUIOP", "ASDFGHJKLÇ", "ZXCVBNM"].map(row => <div key={row}>{[...row].map(letter => <kbd key={letter === stroke.key ? letter + stroke.sequence : letter} className={letter === stroke.key ? "key-hit" : ""}>{letter}</kbd>)}</div>)}<div>{["BACKSPACE"," ","ENTER"].map(key => <kbd key={key === stroke.key ? key + stroke.sequence : key} className={key === stroke.key ? "key-hit" : ""}>{key === " " ? "ESPAÇO" : key === "BACKSPACE" ? "⌫" : "↵"}</kbd>)}</div></div>

        <div className="mt-8 flex justify-end">
          <a
            href={allReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-5 text-[14px] text-paper/90 transition-colors duration-300 hover:bg-raised"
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
