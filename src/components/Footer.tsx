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
        <div className="absolute bottom-0 left-0 aspect-[2/1] w-[max(320px,54%)] max-w-[720px] animate-tide [mask-image:linear-gradient(to_right,#000_78%,transparent)] motion-reduce:animate-none">
          {/* Snoopy surfando dentro da onda */}
          <GreatWave id="gw-footer" className="h-full w-full" rider="/assets/snoopy-surf.webp" />
        </div>
        {/* Faixa de mar contínua por baixo, ligando as duas ondas ao rodapé */}
        <svg className="absolute inset-x-0 bottom-0 h-8 w-full" viewBox="0 0 1440 32" preserveAspectRatio="none">
          <path d="M0 14c120-10 240-10 360 0s240 10 360 0 240-10 360 0 240 10 360 0v18H0z" fill="#061640" />
        </svg>
        {/* Praia à direita, com pedras */}
        <div className="footer-beach absolute bottom-0 right-0 aspect-[2/1] w-[max(300px,48%)] max-w-[640px] [mask-image:linear-gradient(to_left,#000_80%,transparent)]">
          <svg className="h-full w-full" viewBox="0 0 600 300" preserveAspectRatio="xMaxYMax slice" fill="none">
            <defs>
              <linearGradient id="beach-sand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F6E2B4" /><stop offset=".6" stopColor="#E8C88A" /><stop offset="1" stopColor="#D2A86A" />
              </linearGradient>
              <linearGradient id="beach-rock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8D97A3" /><stop offset=".55" stopColor="#5E6773" /><stop offset="1" stopColor="#3C434D" />
              </linearGradient>
            </defs>
            {/* areia molhada e areia seca */}
            <path d="M90 300C190 270 300 238 420 218c70-12 130-18 180-20v102z" fill="#CFA56A" />
            <path d="M90 300C190 270 300 238 420 218c70-12 130-18 180-20" stroke="#7FB8D9" strokeWidth="10" opacity=".55" />
            <path d="M150 300C250 272 350 246 460 228c56-9 104-14 140-15v87z" fill="url(#beach-sand)" />
            {/* espuma chegando na areia */}
            <path className="beach-foam" d="M90 300C190 270 300 238 420 218c70-12 130-18 180-20" stroke="#F4FBFF" strokeWidth="5" strokeLinecap="round" strokeDasharray="70 10 30 8 50 12" opacity=".95" />
            <path className="beach-foam beach-foam--2" d="M70 300C175 266 290 232 410 210c70-12 132-18 190-20" stroke="#E8F4FF" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="40 22 18 30" opacity=".75" />
            {/* pedras */}
            <path d="M438 236c4-22 26-34 48-30 20 3 34 16 34 34 0 12-8 20-22 22-24 4-64 2-60-26z" fill="url(#beach-rock)" />
            <path d="M452 220c10-8 24-10 36-6" stroke="#B9C2CC" strokeWidth="3" strokeLinecap="round" opacity=".7" />
            <path d="M508 246c2-16 18-26 34-24 16 2 26 12 26 26 0 10-8 16-20 17-20 2-42-1-40-19z" fill="url(#beach-rock)" />
            <path d="M520 232c8-6 18-7 26-4" stroke="#B9C2CC" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
            <path d="M560 210c3-12 16-20 28-18 8 1 12 6 12 6v34c-14 2-42 0-40-22z" fill="url(#beach-rock)" />
            <path d="M336 262c2-10 12-16 22-15 10 1 17 8 16 17-1 7-7 10-15 10-13 1-25-2-23-12z" fill="url(#beach-rock)" />
            <path d="M330 270c14 6 34 6 48 0" stroke="#F4FBFF" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
            {/* conchinhas e brilho da areia */}
            <circle cx="480" cy="272" r="3" fill="#F9D1C4" /><circle cx="548" cy="282" r="2.4" fill="#FFF3DA" /><circle cx="410" cy="286" r="2" fill="#FFF3DA" />
          </svg>
        </div>
      </div>
      <div>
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
