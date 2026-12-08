"use client";
import { useEffect } from "react";

export default function Intro() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = requestAnimationFrame(() => {
      const to = document.documentElement.dataset.theme;
      window.dispatchEvent(new CustomEvent("portfolio:theme-transition", { detail: { to } }));
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}
