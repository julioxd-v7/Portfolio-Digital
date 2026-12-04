"use client";

import { useEffect, useRef } from "react";

/*
  Glitch de teletransporte inspirado em "pixel sorting" / datamosh:
  estrias verticais coloridas, borrões horizontais e fatias da própria Julie
  esticadas e deslocadas, que se desfazem em ~650 ms.
  Desenhado em canvas sobre a personagem; não roda com "reduzir movimento".
*/
const COLORS = ["#ff2fa8", "#32e6ff", "#ffd23f", "#f5f5ff", "#8a5cff", "#ff6a3d", "#0b0b14", "#3d7bff"];
const DURATION = 800;

export default function GlitchBurst({ trigger }: { trigger: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!trigger) return;
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fonte das fatias: o canvas ou a imagem da Julie dentro do mesmo ator.
    const host = canvas.parentElement;
    const source = host?.querySelector<HTMLCanvasElement | HTMLImageElement>("canvas:not([data-glitch-canvas]), img");
    const inner = { x: w * 0.22, y: h * 0.12, w: w * 0.56, h: h * 0.76 };
    const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      ctx.clearRect(0, 0, w, h);
      const power = 1 - t; // forte no começo, some no fim
      ctx.globalAlpha = 0.35 + power * 0.65;

      // 1) Fatias da Julie esticadas para baixo (pixel sorting) e deslocadas para os lados
      if (source && (source as HTMLImageElement).complete !== false) {
        const sw = (source as HTMLCanvasElement).width || (source as HTMLImageElement).naturalWidth;
        const sh = (source as HTMLCanvasElement).height || (source as HTMLImageElement).naturalHeight;
        if (sw && sh) {
          const slices = 14;
          for (let i = 0; i < slices; i++) {
            if (Math.random() > 0.55 + t * 0.3) continue;
            const sx = (i / slices) * sw, sWidth = sw / slices;
            const dx = inner.x + (i / slices) * inner.w + (Math.random() - 0.5) * 26 * power;
            const stretch = 1 + Math.random() * 1.6 * power;
            try {
              ctx.drawImage(source, sx, sh * 0.15, sWidth, sh * 0.5, dx, inner.y + Math.random() * 20 * power, inner.w / slices, inner.h * 0.6 * stretch);
            } catch { /* fonte ainda não pronta */ }
          }
        }
      }

      // 2) Estrias verticais coloridas (cachoeira de pixels)
      const streaks = Math.round(44 * power) + 6;
      for (let i = 0; i < streaks; i++) {
        const x = inner.x - 8 + Math.random() * (inner.w + 16);
        const sw = 1.5 + Math.random() * 7;
        const y = inner.y - 10 + Math.random() * inner.h * 0.5;
        const len = 20 + Math.random() * inner.h * (0.4 + power * 0.6);
        const g = ctx.createLinearGradient(0, y, 0, y + len);
        const c = pick();
        g.addColorStop(0, c);
        g.addColorStop(1, c + "00");
        ctx.fillStyle = g;
        ctx.fillRect(x, y, sw, len);
      }

      // 3) Borrões horizontais, mais densos na metade de baixo
      const smears = Math.round(24 * power) + 3;
      for (let i = 0; i < smears; i++) {
        const y = inner.y + inner.h * (0.35 + Math.random() * 0.7);
        const hh = 1 + Math.random() * 4;
        const x = Math.random() * w * 0.4;
        const len = w * (0.3 + Math.random() * 0.6) * (0.5 + power);
        ctx.fillStyle = pick();
        ctx.globalAlpha = (0.25 + Math.random() * 0.6) * (0.3 + power * 0.7);
        ctx.fillRect(x, y, len, hh);
      }

      // 4) Blocos que "saltam" da imagem
      ctx.globalAlpha = 0.85 * power;
      for (let i = 0; i < 6 * power; i++) {
        ctx.fillStyle = pick();
        ctx.fillRect(inner.x + Math.random() * inner.w, inner.y + Math.random() * inner.h, 4 + Math.random() * 18, 2 + Math.random() * 8);
      }

      ctx.globalAlpha = 1;
      if (t < 1) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [trigger]);

  return (
    <canvas
      ref={ref}
      data-glitch-canvas
      aria-hidden
      style={{ position: "absolute", inset: "-18% -45%", width: "190%", height: "136%", pointerEvents: "none", zIndex: 3 }}
    />
  );
}
