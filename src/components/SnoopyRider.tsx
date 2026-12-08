"use client";
import { useEffect, useRef } from "react";

/*
  Snoopy surfando DENTRO da onda: anda pela face côncava da GreatWave (coordenadas do viewBox 600×300),
  desce até a base, faz a curva e sobe de novo até perto do lábio, inclinando a prancha conforme a parede.
  SMIL acompanha a onda (que também se move com o "tide"). Com movimento reduzido, fica parado.
*/
const RIDE = "M284 148 C 258 165, 246 200, 255 238 C 261 258, 284 262, 298 252 C 278 236, 262 196, 284 148";

export default function SnoopyRider({ href }: { href: string }) {
  const g = useRef<SVGGElement>(null);
  useEffect(() => {
    const svg = g.current?.ownerSVGElement;
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { if (!svg) return; if (m.matches) { svg.pauseAnimations(); svg.setCurrentTime(1.6); } else svg.unpauseAnimations(); };
    sync(); m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, []);
  return (
    <g ref={g} className="snoopy-rider">
      <g>
        <animateMotion dur="5.2s" repeatCount="indefinite" path={RIDE} calcMode="spline"
          keyPoints="0;0.55;0.72;1" keyTimes="0;0.45;0.62;1" keySplines=".45 0 .55 1;.3 0 .7 1;.45 0 .55 1" />
        {/* rastro de espuma saindo da rabeta */}
        <g className="snoopy-spray">
          <ellipse cx="6" cy="6" rx="12" ry="4" fill="#E8F4FF" opacity=".55">
            <animate attributeName="rx" values="9;15;9" dur=".7s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="16" cy="-2" r="2.2" fill="#E8F4FF" opacity=".8"><animate attributeName="cy" values="0;-8;0" dur=".9s" repeatCount="indefinite" /></circle>
          <circle cx="22" cy="2" r="1.6" fill="#E8F4FF" opacity=".7"><animate attributeName="cy" values="2;-6;2" dur=".8s" begin=".3s" repeatCount="indefinite" /></circle>
        </g>
        <g>
          {/* inclinação da prancha acompanhando a parede da onda */}
          <animateTransform attributeName="transform" type="rotate" dur="5.2s" repeatCount="indefinite"
            values="-38;-58;-20;8;-10;-38" keyTimes="0;0.22;0.45;0.58;0.75;1" calcMode="spline"
            keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" />
          <image href={href} x="-26" y="-52" width="52" height="67" />
        </g>
      </g>
    </g>
  );
}
