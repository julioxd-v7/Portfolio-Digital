"use client";

import { useEffect, useState } from "react";

const KEY = "julio-intro-vista";

/*
  Abertura do site: o nome é desenhado a traço e preenchido, um fio de água corre por baixo,
  e então a maré sobe em três camadas, cobre a tela e desce revelando o portfólio.
  Dura cerca de 3,2 segundos.
  - Aparece uma vez por sessão (some na hora nas visitas seguintes da mesma aba).
  - Funciona sem JavaScript: a animação em CSS se encerra sozinha.
  - Com "reduzir movimento", vira um fade curto.
  - O botão "Pular" ou a tecla Esc encerram na hora.
*/
export default function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-vista")) {
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* navegação privada: tudo bem, a abertura só roda de novo */
    }
    document.body.style.overflow = "hidden";
    const end = () => {
      document.body.style.overflow = "";
      setGone(true);
    };
    const t = window.setTimeout(end, 3400);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && end();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <>
      {/* Antes de pintar: se a abertura já foi vista nesta sessão, esconde na hora. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${KEY}"))document.documentElement.classList.add("intro-vista")}catch(e){}`,
        }}
      />
      <div className="intro" role="presentation">
        <div className="intro-sky" aria-hidden />

        {/* Nome desenhado a traço, como tinta sobre papel, e depois preenchido */}
        <div className="intro-text">
          <svg className="intro-sign" viewBox="0 0 900 140" role="img" aria-label="Júlio Vinícius">
            <text x="450" y="104" textAnchor="middle" className="font-display">
              Júlio Vinícius
            </text>
          </svg>
          <span className="intro-line" aria-hidden />
          <p className="intro-sub">Software · Suporte de TI · Dados</p>
        </div>

        {/* Maré: ondas em camadas que sobem do fundo e cobrem a tela antes de abrir o site */}
        <div className="intro-tide" aria-hidden>
          <svg className="intro-tide-layer intro-tide-1" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0 120c120-50 240-50 360 0s240 50 360 0 240-50 360 0 240 50 360 0v200H0z" fill="#1246A0" />
          </svg>
          <svg className="intro-tide-layer intro-tide-2" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0 140c160-60 320-60 480 0s320 60 480 0 320-60 480 0v180H0z" fill="#1675D1" />
            <path d="M0 140c160-60 320-60 480 0s320 60 480 0 320-60 480 0" stroke="#E8F4FF" strokeOpacity=".55" strokeWidth="3" fill="none" />
          </svg>
          <svg className="intro-tide-layer intro-tide-3" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0 160c90-40 180-40 270 0s180 40 270 0 180-40 270 0 180 40 270 0 180-40 270 0 90 20 90 20v160H0z" fill="#061640" />
          </svg>
        </div>

        <button
          type="button"
          className="intro-skip"
          onClick={() => {
            document.body.style.overflow = "";
            setGone(true);
          }}
        >
          Pular abertura
        </button>
      </div>
    </>
  );
}
