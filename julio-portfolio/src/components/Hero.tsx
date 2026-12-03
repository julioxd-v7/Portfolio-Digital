import "@fontsource-variable/sora";
import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { hero, skillGroups } from "@/data/hero";
import { GithubIcon } from "./brand-icons";
import { Droplets } from "./ocean";
import HeroSurf from './HeroSurf';
import SunScene from "./sun/SunScene";

/** Converte **trecho** em destaque azul. */
function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <span key={i} className="text-blue">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Avatar() {
  return (
    <button type="button" aria-label="Foto de Júlio Vinícius, chamar Julie" className="profile-orbit relative shrink-0" data-profile-portrait>
      <span className="absolute -inset-6 rounded-full bg-ocean/30 blur-2xl" aria-hidden />
      <svg className="absolute -inset-[14px] h-[calc(100%+28px)] w-[calc(100%+28px)]" viewBox="0 0 100 100" fill="none" aria-hidden>
        <circle cx="50" cy="50" r="49" stroke="#32B8DC" strokeOpacity=".25" strokeWidth=".5" />
        <circle cx="50" cy="50" r="45" stroke="#E8F4FF" strokeOpacity=".12" strokeWidth=".5" />
      </svg>
      <span className="relative block h-[108px] w-[108px] overflow-hidden rounded-full border-2 border-blue/80 bg-surface ring-4 ring-ink sm:h-[128px] sm:w-[128px]">
        {hero.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hero.photo} alt={`Foto de ${profile.name}`} width={128} height={128} className="h-full w-full object-cover" />
        ) : (
          <span className="grid h-full w-full place-items-center" role="img" aria-label={`Iniciais de ${profile.name}`}>
            <span className="font-display text-[40px] font-bold text-paper">{hero.initials}</span>
          </span>
        )}
      </span>
    </button>
  );
}

function SkillCard({ group, index }: { group: (typeof skillGroups)[number]; index: number }) {
  return (
    <div
      className="grain relative min-w-0 animate-rise rounded-2xl border border-white/[0.08] bg-[linear-gradient(165deg,#0B1A44,#061640_45%,#050810)] p-3 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/30 sm:p-5"
      style={{ animationDelay: `${300 + index * 90}ms` }}
    >
      <div className="relative flex items-start justify-between gap-1.5 sm:gap-3">
        <h3 className="min-w-0 text-sm font-semibold leading-snug text-paper [overflow-wrap:anywhere] sm:text-[15.5px]">{group.title}</h3>
      </div>
      <ul className="relative mt-3 flex flex-wrap gap-x-2 gap-y-2 sm:mt-4 sm:gap-x-3.5">
        {group.items.map((t) => (
          <li key={t.name} className="inline-flex max-w-full items-center gap-1.5 text-[13px] text-paper/80">
            <t.icon size={14} className="shrink-0 text-cyan/90" aria-hidden />
            <span className="min-w-0 [overflow-wrap:anywhere]">{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  const statusLabel = hero.status.openToWork ? hero.status.open : hero.status.current;
  return (
    <section id="inicio" className="relative isolate overflow-hidden pb-[clamp(100px,26vw,238px)] pt-[88px] sm:pt-[96px]">
      {/* Céu e mar: gradiente profundo, textura de papel e ondas nas extremidades */}
      <div className="paper-texture absolute inset-0 -z-20 bg-[radial-gradient(ellipse_90%_60%_at_70%_10%,#0B1F55,transparent_60%),linear-gradient(180deg,#050810,#061640_80%,#061640)]" aria-hidden />
      <HeroSurf />
      <div data-julie-slot="mar" />
      <Droplets />

      <div className="container-site grid grid-cols-1 items-center gap-y-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-4">
        {/* Esquerda: identidade e apresentação */}
        <div className="lg:col-span-7">
          <div className="hero-identity animate-rise">
            <Avatar />
            <SunScene />
            <div className="min-w-0">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue/30 bg-blue/[0.08] px-3 py-1 text-[12px] font-medium leading-snug text-paper sm:text-[13px]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
                  <span className="absolute h-full w-full animate-ping rounded-full bg-cyan/60 motion-reduce:hidden" />
                  <span className="relative h-2 w-2 rounded-full bg-cyan" />
                </span>
                {statusLabel}
              </span>
              <h1 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-none tracking-[-0.035em]">{profile.name}</h1>
              <ul className="mt-3 space-y-1 text-[14px] leading-snug text-mute sm:text-[15px]">
                {hero.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="profile-julie-slot" data-julie-slot="inicio" data-julie-profile />

          <p className="mt-3 flex animate-rise flex-wrap items-center gap-x-4 gap-y-1.5 border-l-2 border-blue py-1 pl-4 font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-paper/90 [animation-delay:120ms] sm:text-[14px]">
            {hero.positioning.map((p, i) => (
              <span key={p} className="inline-flex items-center gap-4">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-blue" aria-hidden />}
                {p}
              </span>
            ))}
          </p>

          <h2 className="hero-headline mt-7 animate-rise text-[clamp(38px,4.6vw,64px)] font-bold leading-[1.02] tracking-[-0.045em] [animation-delay:200ms]">
            <Highlight text={hero.headline} />
          </h2>

          <p className="mt-6 max-w-[60ch] animate-rise text-[17px] leading-relaxed text-mute [animation-delay:280ms]">{hero.intro}</p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-3 [animation-delay:360ms]">
            <a href="#projetos" className="btn-primary group">
              Ver projetos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <GithubIcon className="text-[17px]" aria-hidden />
              GitHub
            </a>
            <div id="julie" data-julie-slot="inicio" />
          </div>
        </div>



        {/* Direita: competências técnicas em cards */}
        <div className="relative order-3 mt-6 lg:col-span-5 lg:mt-0">
          <h2 className="sr-only">Competências técnicas</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {skillGroups.map((g, i) => (
              <SkillCard key={g.title} group={g} index={i} />
            ))}
          </div>
          <div data-julie-slot="tecnologias" />
          {hero.capri && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={hero.capri}
              alt="Capri, mascote do portfólio"
              className="pointer-events-none absolute -bottom-24 -right-6 hidden w-36 animate-drift motion-reduce:animate-none lg:block"
            />
          )}
        </div>
      </div>
    </section>
  );
}
