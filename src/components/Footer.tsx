import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { GreatWave } from "./ocean";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink">
      <div className="julie-margin z-10" data-julie-slot="fim" />
      {/* Ondas inteiras: cada uma na proporção 2:1 do desenho, para a crista não ser cortada;
          as bordas laterais somem em degradê, sem emenda reta no meio. */}
      <div className="footer-sea relative h-[max(150px,27vw)] max-h-[360px]" aria-hidden>
        {/* Mar ao fundo, de ponta a ponta, preenchendo o espaço entre as ondas */}
        <svg className="absolute inset-x-0 bottom-0 h-[46%] w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 52c160-30 320-30 480 0s320 30 480 0 320-30 480 0v68H0z" fill="#0B2D74" />
          <path d="M0 52c160-30 320-30 480 0s320 30 480 0 320-30 480 0" stroke="#32B8DC" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
          <path d="M0 80c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0v40H0z" fill="#081F5C" />
        </svg>
        <div className="absolute bottom-0 right-0 aspect-[2/1] w-[max(300px,50%)] max-w-[620px] animate-tide2 opacity-75 [mask-image:linear-gradient(to_left,#000_75%,transparent)] motion-reduce:animate-none">
          <GreatWave id="gw-footer2" flip className="h-full w-full" />
        </div>
        <div className="absolute bottom-0 left-0 aspect-[2/1] w-[max(320px,54%)] max-w-[720px] animate-tide [mask-image:linear-gradient(to_right,#000_78%,transparent)] motion-reduce:animate-none">
          <GreatWave id="gw-footer" className="h-full w-full" />
        </div>
        {/* Faixa de mar contínua por baixo, ligando as duas ondas ao rodapé */}
        <svg className="absolute inset-x-0 bottom-0 h-8 w-full" viewBox="0 0 1440 32" preserveAspectRatio="none">
          <path d="M0 14c120-10 240-10 360 0s240 10 360 0 240-10 360 0 240 10 360 0v18H0z" fill="#061640" />
        </svg>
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
