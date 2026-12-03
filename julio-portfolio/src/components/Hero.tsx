import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { hero, skillGroups } from "@/data/hero";
import { GithubIcon } from "./brand-icons";
import { CardWave, Droplets, GreatWave } from "./ocean";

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
    <div className="relative shrink-0">
      <div className="absolute -inset-6 rounded-full bg-ocean/30 blur-2xl" aria-hidden />
      <svg className="absolute -inset-[14px] h-[calc(100%+28px)] w-[calc(100%+28px)]" viewBox="0 0 100 100" fill="none" aria-hidden>
        <circle cx="50" cy="50" r="49" stroke="#32B8DC" strokeOpacity=".25" strokeWidth=".5" />
        <circle cx="50" cy="50" r="45" stroke="#E8F4FF" strokeOpacity=".12" strokeWidth=".5" />
      </svg>
      <div className="relative h-[108px] w-[108px] overflow-hidden rounded-full border-2 border-blue/80 bg-surface ring-4 ring-ink sm:h-[128px] sm:w-[128px]">
        {hero.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hero.photo} alt={`Foto de ${profile.name}`} width={128} height={128} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center" role="img" aria-label={`Iniciais de ${profile.name}`}>
            <span className="font-display text-[40px] font-bold text-paper">{hero.initials}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function SkillCard({ group, index }: { group: (typeof skillGroups)[number]; index: number }) {
  // Cada card recebe outro recorte de onda, ora à direita, ora à esquerda.
  const right = index % 2 === 0;
  return (
    <div
      className="grain group relative animate-rise overflow-visible rounded-2xl border border-white/[0.08] bg-[linear-gradient(165deg,#0B1A44,#061640_45%,#050810)] p-5 pb-12 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/30"
      style={{ animationDelay: `${300 + index * 90}ms` }}
    >
      <CardWave
        variant={index}
        className={`pointer-events-none absolute -bottom-2 h-[72px] w-[128px] opacity-90 transition-transform duration-700 group-hover:translate-y-[-2px] ${right ? "-right-3" : "-left-3"}`}
      />
      <div className="relative flex items-start justify-between gap-3">
        <h3 className="text-[15.5px] font-semibold leading-snug text-paper">{group.title}</h3>
        <span className="font-jp text-[15px] leading-none text-cyan/70" aria-hidden>
          {group.jp}
        </span>
      </div>
      <ul className="relative mt-4 flex flex-wrap gap-x-3.5 gap-y-2">
        {group.items.map((t) => (
          <li key={t.name} className="inline-flex items-center gap-1.5 text-[13px] text-paper/80">
            <t.icon size={14} className="shrink-0 text-cyan/90" aria-hidden />
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  const statusLabel = hero.status.openToWork ? hero.status.open : hero.status.current;
  return (
    <section id="inicio" className="relative isolate overflow-hidden pb-[190px] pt-[100px] sm:pb-[250px] sm:pt-[116px]">
      {/* Céu e mar: gradiente profundo, textura de papel e ondas nas extremidades */}
      <div className="paper-texture absolute inset-0 -z-20 bg-[radial-gradient(ellipse_90%_60%_at_70%_10%,#0B1F55,transparent_60%),linear-gradient(180deg,#050810,#061640_80%,#061640)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[200px] sm:h-[270px]" aria-hidden>
        <div className="absolute -left-10 bottom-0 h-full w-[70%] animate-tide opacity-90 motion-reduce:animate-none sm:w-[62%]">
          <GreatWave id="gw-left" className="h-full w-full" />
        </div>
        <div className="absolute -right-10 bottom-0 h-[78%] w-[60%] animate-tide2 opacity-80 motion-reduce:animate-none sm:w-[50%]">
          <GreatWave id="gw-right" flip className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#061640]/10" />
      </div>
      <Droplets />

      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Esquerda: identidade e apresentação */}
        <div className="lg:col-span-7">
          <div className="flex animate-rise items-center gap-6 sm:gap-8">
            <Avatar />
            <div className="min-w-0">
              <span className="mb-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-blue/30 bg-blue/[0.08] px-3 py-1 text-[12px] font-medium text-paper sm:text-[13px]">
                <span className="relative flex h-2 w-2" aria-hidden>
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

          <p className="mt-9 flex animate-rise flex-wrap items-center gap-x-4 gap-y-1.5 border-l-2 border-blue py-1 pl-4 font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-paper/90 [animation-delay:120ms] sm:text-[14px]">
            {hero.positioning.map((p, i) => (
              <span key={p} className="inline-flex items-center gap-4">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-blue" aria-hidden />}
                {p}
              </span>
            ))}
          </p>

          <h2 className="mt-7 animate-rise text-[clamp(38px,4.6vw,64px)] font-bold leading-[1.02] tracking-[-0.045em] [animation-delay:200ms]">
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
          </div>
        </div>

        {/* Direita: competências técnicas em cards com ondas */}
        <div className="relative lg:col-span-5">
          <h2 className="sr-only">Competências técnicas</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <SkillCard key={g.title} group={g} index={i} />
            ))}
          </div>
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
