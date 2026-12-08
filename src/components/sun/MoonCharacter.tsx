"use client";
import { useEffect, useRef, useState } from "react";

export default function MoonCharacter() {
  const moon = useRef<SVGSVGElement>(null);
  const [laugh, setLaugh] = useState(false);
  useEffect(() => {
    let reset = 0;
    const react = () => {
      setLaugh(true);
      window.clearTimeout(reset);
      reset = window.setTimeout(() => setLaugh(false), 1100);
    };
    const aim = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = moon.current?.getBoundingClientRect();
      if (!r) return;
      moon.current?.style.setProperty("--eye-x", `${Math.max(-3, Math.min(3, (e.clientX - r.x - r.width / 2) / 35))}px`);
    };
    window.addEventListener("portfolio:julie", react);
    window.addEventListener("pointermove", aim, { passive:true });
    return () => {
      clearTimeout(reset);
      window.removeEventListener("portfolio:julie", react);
      window.removeEventListener("pointermove", aim);
    };
  }, []);
  return <svg ref={moon} className="theme-moon" data-laugh={laugh} viewBox="0 0 120 120" aria-hidden="true">
    <defs><linearGradient id="moon-gold" x1="0" y1=".1" x2=".8" y2=".95"><stop stopColor="#fff597"/><stop offset=".6" stopColor="#ffd43b"/><stop offset="1" stopColor="#985421"/></linearGradient></defs>
    <path d="M56 5C14 17 4 55 19 85c14 28 45 36 70 21 19-11 28-34 23-57-9 12-19 18-30 20 12-13 15-29 13-43-10 18-20 25-29 24C50 48 48 24 56 5Z" fill="url(#moon-gold)" stroke="#4e3062" strokeWidth="2"/>
    <path d="M18 67Q25 101 53 107Q82 113 99 88Q70 109 46 96Z" fill="#ac6724" opacity=".52"/><path d="M53 11Q30 25 22 50M79 54Q88 47 91 39" fill="none" stroke="#fff397" strokeWidth="2.3"/><g className="moon-eye"><path d="m42 39 3 8 8-4-4 8 10 2-8 5 7 7-11-2-1 10-5-8-8 6 2-10-11 1 8-6-7-6 10 1-3-9 8 6z" fill="#8c5623"/><circle cx="42" cy="57" r="10.8" fill="#291c1b"/><circle className="moon-pupil" cx="42" cy="57" r="4.8" fill="#fff9df"/><circle className="moon-pupil" cx="42" cy="57" r="1.6" fill="#211513"/></g>
    <path d="M67 73Q79 70 88 58Q86 70 76 76Z" fill="#c38324" stroke="#70501c"/><g className="moon-grin"><path d="M30 75Q66 88 102 65C90 104 56 113 30 75Z" fill="#fff9e6" stroke="#432536" strokeWidth="2"/>
    <path d="M38 86Q66 97 94 81M48 81l6 16m8-14 5 18m9-22 7 16m5-21 6 9" fill="none" stroke="#523944" strokeWidth="1.5"/><path d="M49 94q3 3 4 11t4 3l-1-11m10 2 2 8q2 3 3 0l-1-8" fill="#893e2c"/></g>
  </svg>;
}
