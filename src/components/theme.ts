"use client";
import { useEffect, useState } from "react";

const key = "portfolio.theme";
const media = "(prefers-color-scheme: dark)";
type Theme = "day" | "night";


export function useTheme() {
  const [theme, setTheme] = useState<Theme>("day");
  useEffect(() => {
    const query = matchMedia(media);
    const sync = () => {
      let choice: string | null = null;
      try { choice = localStorage.getItem(key); } catch {}
      apply(choice === "day" || choice === "night" ? choice : query.matches ? "night" : "day");
    };
    const apply = (next: Theme) => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    const manual = (event: Event) => apply((event as CustomEvent<Theme>).detail);
    sync();
    query.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    window.addEventListener("portfolio:theme", manual);
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("portfolio:theme", manual);
    };
  }, []);
  return theme;
}

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === "night" ? "day" : "night";
  try { localStorage.setItem(key, next); } catch {}
  window.dispatchEvent(new CustomEvent("portfolio:theme", { detail: next }));
}
