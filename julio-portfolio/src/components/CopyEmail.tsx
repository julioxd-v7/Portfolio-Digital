"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Botão para copiar o e-mail (útil quando o visitante não usa um app de e-mail). */
export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          /* sem permissão de área de transferência: o e-mail continua visível no card */
        }
      }}
      className="absolute right-14 top-6 grid h-11 min-w-11 place-items-center rounded-2xl px-3 text-sm text-mute transition-colors hover:bg-white/[0.05] hover:text-white"
      aria-label={done ? "E-mail copiado" : "Copiar e-mail"}
    >
      <span className="flex items-center gap-1.5">
        {done ? <Check size={18} className="text-cyan" aria-hidden /> : <Copy size={17} aria-hidden />}
        <span aria-live="polite">{done ? "Copiado" : ""}</span>
      </span>
    </button>
  );
}
