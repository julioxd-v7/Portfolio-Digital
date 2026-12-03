"use client";

import { useEffect } from "react";

/** Ao clicar num botão, aplica o "corte no meio" por um instante, mesmo que a página role. */
export default function ButtonCut() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (!btn) return;
      btn.classList.remove("is-cut");
      void btn.offsetWidth;
      btn.classList.add("is-cut");
      window.setTimeout(() => btn.classList.remove("is-cut"), 650);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
