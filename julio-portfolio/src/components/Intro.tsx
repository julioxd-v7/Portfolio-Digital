"use client";

import { useEffect, useState } from "react";
import { GreatWave } from "./ocean";

const KEY = "julio-intro-vista";

/*
  Abertura do site: um sol pálido nasce, uma onda atravessa a tela, o nome aparece
  e a cortina sobe como água revelando o portfólio. Dura cerca de 3 segundos.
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
    const t = window.setTimeout(end, 3300);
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
        <div className="intro-text">
          <span className="intro-sun" aria-hidden>
            <span className="intro-kanji font-jp">波</span>
          </span>
          <p className="intro-name font-display">Júlio Vinícius</p>
          <p className="intro-sub">Software · Suporte de TI · Dados</p>
        </div>

        <div className="intro-wave intro-wave-back" aria-hidden>
          <GreatWave id="intro-gw-back" flip className="h-full w-full" />
        </div>
        <div className="intro-wave intro-wave-front" aria-hidden>
          <GreatWave id="intro-gw-front" className="h-full w-full" />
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
