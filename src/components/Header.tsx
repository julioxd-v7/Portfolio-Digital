"use client";


import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre mim" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#certificados", label: "Certificados" },
  { href: "#contato", label: "Contato" },
];

/** Cabeçalho fixo e minimalista, com a seção atual destacada e menu próprio no celular. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((s): s is Element => Boolean(s));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (open && !(e.target as Element).closest?.("#menu-movel, [aria-controls='menu-movel']")) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled ? "border-white/[0.07] bg-ink/85 backdrop-blur-xl" : "border-white/[0.04] bg-ink/40 backdrop-blur-sm"
      }`}
    >
      <nav aria-label="Principal" className="container-site flex h-[68px] items-center justify-between gap-6">
        <a href="#inicio" className="brand-scan group font-display text-[20px] font-bold tracking-[-0.03em]" aria-label="julio.dev, voltar ao início">
          julio<span className="text-blue transition-colors group-hover:text-cyan">.</span>dev
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const on = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={on ? "true" : undefined}
                  className={`relative block rounded-lg px-3.5 py-2.5 text-[14.5px] transition-colors hover:text-paper ${on ? "text-paper" : "text-mute"}`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-3.5 bottom-1 h-px origin-left bg-blue transition-transform duration-300 ${
                      on ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movel"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Menu do celular: compacto, no canto superior direito */}
      <div
        id="menu-movel"
        className={`lg:hidden ${open ? "block" : "hidden"} absolute right-4 top-[64px] w-[min(220px,calc(100vw-32px))] origin-top-right animate-rise rounded-2xl border border-white/10 bg-navy/95 p-1.5 shadow-[0_18px_40px_-12px_#000] backdrop-blur-xl`}
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-[15px] font-medium text-paper/90 transition-colors hover:bg-white/[0.06] hover:text-paper"
              >
                {l.label}
                <ArrowRight size={15} className="text-blue" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
