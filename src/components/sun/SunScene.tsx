"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toggleTheme, useTheme } from "../theme";
import MoonCharacter from "./MoonCharacter";
import SunCharacter from "./SunCharacter";
import {
  periodAt, type SunPeriod,
  expressionDuration,
  gazeFromOffset,
  julieEvent,
  julieExpression,
  reactionWins,
  type JulieAction,
  type SunExpression,
  type SunTrigger,
} from "./sunAnimation";
import styles from "./sun.module.css";

const storageKey = "portfolio.sun.hidden";

export default function SunScene() {
  const theme = useTheme();
  const [departing, setDeparting] = useState(false);
  const themeTimer = useRef(0);
  useEffect(() => () => clearTimeout(themeTimer.current), []);
  const scene = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLSpanElement>(null);
  const current = useRef<SunExpression>("idle");
  const resetTimer = useRef<number>(0);
  const [expression, setExpression] = useState<SunExpression>("idle");
  const [replay, setReplay] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [period, setPeriod] = useState<SunPeriod>("afternoon");

  const play = useCallback((next: Exclude<SunExpression, "idle">, trigger: SunTrigger) => {
    if (!reactionWins(current.current, trigger)) return;
    window.clearTimeout(resetTimer.current);
    // Replay the same expression after a new click without remounting the button.
    setReplay((count) => count + 1);
    current.current = next;
    setExpression(next);
    resetTimer.current = window.setTimeout(() => {
      current.current = "idle";
      setExpression("idle");
      if (trigger === "julie") {
        rig.current?.style.removeProperty("--sun-x");
        rig.current?.style.removeProperty("--sun-y");
        rig.current?.style.removeProperty("--sun-tilt");
      }
    }, expressionDuration[next]);
  }, []);

  useEffect(() => {
    let previous: SunPeriod | undefined;
    let timer = 0;
    function sync() {
      window.clearTimeout(timer);
      const now = new Date();
      const next = periodAt(now.getHours());
      if (previous !== next) {
        previous = next;
        window.clearTimeout(resetTimer.current);
        current.current = "idle";
        setExpression("idle");
        setPeriod(next);
        if (next === "morning") play("wakingUp", "idle");
        window.dispatchEvent(new CustomEvent("portfolio:sun-period", { detail: { period: next } }));
      }
      timer = window.setTimeout(sync, 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
    }
    sync();
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [play]);

  useEffect(() => {
    try {
      setHidden(window.localStorage.getItem(storageKey) === "true");
    } catch {
      // Storage can be unavailable in private browsing.
    }
    setReady(true);
    return () => window.clearTimeout(resetTimer.current);
  }, []);

  useEffect(() => {
    if (!scene.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = rig.current;
    if (theme === "night" || hidden || !inView || !element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastActivity = performance.now();
    let lastScrollReaction = -Infinity;
    let lastScrollY = window.scrollY;
    let idleReactions = 0;

    function aim(x: number, y: number) {
      element?.style.setProperty("--sun-x", `${x}px`);
      element?.style.setProperty("--sun-y", `${y}px`);
      element?.style.setProperty("--sun-tilt", `${x * 0.45}deg`);
    }

    function lookAt(x: number, y: number) {
      const bounds = scene.current?.getBoundingClientRect();
      if (!bounds) return;
      const gaze = gazeFromOffset(x - bounds.left - bounds.width / 2, y - bounds.top - bounds.height / 2);
      const energy = period === "sleeping" ? 0.08 : period === "tired" ? 0.45 : 1;
      aim(gaze.x * energy, gaze.y * energy);
    }

    function onPointer(event: PointerEvent) {
      lastActivity = performance.now();
      if (motion.matches || event.pointerType === "touch" || current.current === "julie") return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (element) element.dataset.sunTracking = "true";
        lookAt(event.clientX, event.clientY);
      });
    }

    function onLeave() {
      window.cancelAnimationFrame(frame);
      if (element) delete element.dataset.sunTracking;
      aim(0, 0);
    }

    function onScroll() {
      const now = performance.now();
      lastActivity = now;
      if (motion.matches || now - lastScrollReaction < 2100 || Math.abs(window.scrollY - lastScrollY) < 95) return;
      lastScrollReaction = now;
      lastScrollY = window.scrollY;
      if (period !== "sleeping") play(period === "tired" ? "smirk" : "surprise", "scroll");
    }

    function onJulie(event: Event) {
      const { detail } = event as CustomEvent<{ action?: JulieAction }>;
      if (detail?.action !== "pose" && detail?.action !== "speak" && detail?.action !== "look") return;
      lastActivity = performance.now();
      if (period === "sleeping" || !reactionWins(current.current, "julie")) return;
      const julie = document.querySelector("[data-julie]")?.getBoundingClientRect();
      if (!motion.matches) {
        window.cancelAnimationFrame(frame);
        if (julie) lookAt(julie.left + julie.width / 2, julie.top + julie.height / 2);
        else aim(-5, 3);
      }
      play(period === "tired" ? "julie" : julieExpression(detail.action), "julie");
    }

    const morningTimer = period === "morning" ? window.setInterval(() => {
      if (motion.matches || document.hidden) return;
      play(idleReactions++ % 2 === 0 ? "wideLaugh" : "laugh", "idle");
    }, 7200) : undefined;

    const idleTimer = window.setInterval(() => {
      if (period === "morning") return;
      const now = performance.now();
      if (motion.matches || document.hidden || now - lastActivity < 14000) return;
      lastActivity = now;
      onLeave();
      if (period !== "sleeping") play(period === "tired" ? "yawning" : idleReactions++ % 2 === 0 ? "smirk" : "laugh", "idle");
    }, 1000);

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(julieEvent, onJulie);
    motion.addEventListener("change", onLeave);
    return () => {
      window.clearInterval(idleTimer);
      window.clearInterval(morningTimer);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(julieEvent, onJulie);
      motion.removeEventListener("change", onLeave);
      onLeave();
    };
  }, [hidden, inView, period, play, theme]);

  function toggleVisibility() {
    const next = !hidden;
    setHidden(next);
    if (next) {
      window.clearTimeout(resetTimer.current);
      current.current = "idle";
      setExpression("idle");
    }
    try {
      window.localStorage.setItem(storageKey, String(next));
    } catch {
      // The toggle still works without storage.
    }
  }

  return (
    <div
      ref={scene}
      className={`${styles.scene} hero-sun`}
      data-sun-expression={expression}
      data-period={period}
      data-sun-active={ready && inView}
    >
      <div id="sun-character" className={styles.stage} hidden={hidden} data-departing={departing}>
        <button
          className={styles.trigger}
          type="button"
          aria-label={theme === "day" ? "Sol: ativar tema noturno" : "Lua: ativar tema diurno"}
          disabled={!ready}
          onClick={() => {
            if (departing) return;
            if (theme === "day") play("surprise", "click");
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) { toggleTheme(); return; }
            setDeparting(true);
            themeTimer.current = window.setTimeout(() => {
              toggleTheme();
              setDeparting(false);
            }, 480);
          }}
        >
          {theme === "night" ? <MoonCharacter /> : <span className={styles.float}>
            <span ref={rig} className={styles.rig}>
              <span className={styles.miniRays} aria-hidden="true">
                {[15, 66, 110, 156, 204, 255, 307, 345].map((angle) => (
                  <span key={angle} style={{ rotate: `${angle}deg` }} className={styles.miniRay} />
                ))}
              </span>
              <SunCharacter key={replay} />
            </span>
          </span>}
        </button>
      </div>
      <button className={styles.toggle} type="button" disabled={!ready} aria-controls="sun-character" aria-expanded={!hidden} onClick={toggleVisibility}>
        {theme === "night" ? (hidden ? "Mostrar Lua" : "Ocultar Lua") : (hidden ? "Mostrar Sol" : "Ocultar Sol")}
      </button>
    </div>
  );
}
