import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { GreatWave } from "./ocean";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink">
      <div className="julie-margin z-10" data-julie-slot="fim" />
      <div className="relative h-[180px] sm:h-[260px]" aria-hidden>
        <div className="absolute inset-0 animate-tide motion-reduce:animate-none">
          <GreatWave id="gw-footer" className="h-full w-[115%]" />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2 animate-tide2 opacity-70 motion-reduce:animate-none">
          <GreatWave id="gw-footer2" flip className="h-full w-full" />
        </div>
      </div>
      <div className="bg-navy">
      <div className="container-site flex flex-col gap-6 pb-10 pt-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-[16px] font-semibold text-paper">
            {profile.name} <span className="font-normal text-mute">· {profile.title}</span>
          </p>
          <p className="mt-1">© {year} {profile.name}. Todos os direitos reservados.</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-line text-[17px] transition-colors hover:border-blue hover:text-white">
            <GithubIcon aria-hidden />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-line text-[17px] transition-colors hover:border-blue hover:text-white">
            <LinkedinIcon aria-hidden />
          </a>
          <a href="#inicio" className="ml-2 inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 transition-colors hover:border-blue hover:text-white">
            <ArrowUp size={16} aria-hidden /> Topo
          </a>
        </div>
      </div>
      </div>
    </footer>
  );
}
