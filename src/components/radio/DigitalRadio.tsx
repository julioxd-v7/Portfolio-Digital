"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, GripVertical, Pause, Play, Radio, ExternalLink } from "lucide-react";
import { useTheme } from "../theme";
import { tracks, type RadioTheme } from "./tracks";
import { loadSpotify, type SpotifyController } from "./spotify";

/*
  JULIO FM — TUNE INTO MY WORLD
  Toca-discos virtual que acompanha o tema: Ascension Radio (dia) e Currents Radio (noite).
  - Música desligada até o visitante clicar em "Ouvir agora".
  - Áudio pelo player oficial do Spotify (iFrame API), carregado só quando alguém mexe na rádio.
  - Minimizada: vinil girando, faixa, play/pausa e nível. Clique para expandir. Arraste para qualquer canto.
  - Na troca de tema: a agulha levanta, a música pausa, o disco desacelera e sai, o novo entra,
    a agulha volta e a nova faixa começa (se o visitante já tinha autorizado).
  Eventos: escuta "portfolio:theme-transition"; emite "portfolio:radio" para a Soph.
*/

type Phase = "play" | "lift" | "out" | "in";
type Prefs = { expanded: boolean; x: number; y: number; wanted: boolean };
const KEY = "portfolio.radio";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const trackLink = (uri: string) => `https://open.spotify.com/track/${uri.split(":").pop()}`;

function readPrefs(): Partial<Prefs> {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function savePrefs(p: Partial<Prefs>) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...readPrefs(), ...p })); } catch { /* sem armazenamento: segue sem salvar */ }
}

export default function DigitalRadio() {
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState<RadioTheme>("day");
  const [phase, setPhase] = useState<Phase>("play");
  const [expanded, setExpanded] = useState(false);
  const [pos, setPos] = useState({ x: 16, y: 9999 });
  const [wanted, setWanted] = useState(false);       // autorizou nesta visita
  const [returning, setReturning] = useState(false); // já tinha ouvido antes
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [reduced, setReduced] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const miniDiscRef = useRef<HTMLDivElement>(null);
  const embedSlot = useRef<HTMLDivElement>(null);
  const controller = useRef<SpotifyController | null>(null);
  const live = useRef({ wanted, playing, shown, phase });
  live.current = { wanted, playing, shown, phase };
  const swapToken = useRef(0);
  const track = tracks[shown];

  // ---- montagem: preferências, posição e tema inicial ----
  useEffect(() => {
    const p = readPrefs();
    const t = (document.documentElement.dataset.theme === "night" ? "night" : "day") as RadioTheme;
    setShown(t);
    setExpanded(!!p.expanded);
    setReturning(!!p.wanted);
    setPos({ x: typeof p.x === "number" ? p.x : 16, y: typeof p.y === "number" ? p.y : innerHeight - 92 });
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(m.matches);
    sync(); m.addEventListener("change", sync);
    setMounted(true);
    return () => m.removeEventListener("change", sync);
  }, []);

  // ---- mantém o aparelho inteiro dentro da tela ----
  const clamp = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos((p) => {
      const x = Math.max(8, Math.min(p.x, innerWidth - r.width - 8));
      const y = Math.max(72, Math.min(p.y, innerHeight - r.height - 8));
      return x === p.x && y === p.y ? p : { x, y };
    });
  }, []);
  useLayoutEffect(() => {
    if (!mounted || !root.current) return;
    clamp();
    const ro = new ResizeObserver(clamp);
    ro.observe(root.current);
    addEventListener("resize", clamp);
    return () => { ro.disconnect(); removeEventListener("resize", clamp); };
  }, [mounted, clamp]);

  // ---- giro do vinil: velocidade com inércia (acelera, desacelera) ----
  useEffect(() => {
    let angle = 0, speed = 0, raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const { playing: pl, phase: ph } = live.current;
      // 33⅓ rpm tocando; giro mínimo parado; zero ao trocar e com movimento reduzido
      const target = reduced ? 0 : ph === "out" ? 0 : pl && ph === "play" ? 200 : 14;
      speed += (target - speed) * Math.min(1, dt * (target < speed ? 1.6 : 2.4));
      angle = (angle + speed * dt) % 360;
      const tf = `rotate(${angle.toFixed(2)}deg)`;
      if (discRef.current) discRef.current.style.transform = tf;
      if (miniDiscRef.current) miniDiscRef.current.style.transform = tf;
      raf = requestAnimationFrame(loop);
    };
    const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop); };
    const vis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    start();
    document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", vis); };
  }, [reduced]);

  // ---- player oficial do Spotify ----
  const ensurePlayer = useCallback(async () => {
    if (controller.current) return controller.current;
    if (!embedSlot.current) return null;
    setStatus("loading");
    try {
      const api = await loadSpotify();
      const target = document.createElement("div");
      embedSlot.current.replaceChildren(target);
      const c = await new Promise<SpotifyController>((resolve) =>
        api.createController(target, { uri: tracks[live.current.shown].uri, width: "100%", height: 80 }, resolve));
      c.addListener("playback_update", (e) => setPlaying(!e.data.isPaused && !e.data.isBuffering));
      controller.current = c;
      setStatus("ready");
      return c;
    } catch {
      setStatus("error");
      return null;
    }
  }, []);

  const listen = useCallback(async () => {
    setWanted(true);
    savePrefs({ wanted: true });
    const c = await ensurePlayer();
    c?.play();
  }, [ensurePlayer]);

  const toggle = useCallback(async () => {
    if (!live.current.wanted) return listen();
    const c = await ensurePlayer();
    if (!c) return;
    if (live.current.playing) c.pause(); else c.resume();
  }, [ensurePlayer, listen]);

  // ---- troca de discos sincronizada com as transições do Sol/Lua ----
  const liftAndRemove = useCallback(async (token: number) => {
    const resume = live.current.wanted && live.current.playing;
    setPhase("lift");
    await sleep(reduced ? 0 : 420);
    controller.current?.pause();
    if (token !== swapToken.current) return resume;
    setPhase("out");
    await sleep(reduced ? 0 : 700);
    return resume;
  }, [reduced]);
  const resumeAfter = useRef(false);

  useEffect(() => {
    const onTransition = async () => {
      const token = ++swapToken.current;
      if (live.current.phase === "play") resumeAfter.current = await liftAndRemove(token);
    };
    addEventListener("portfolio:theme-transition", onTransition);
    return () => removeEventListener("portfolio:theme-transition", onTransition);
  }, [liftAndRemove]);

  useEffect(() => {
    if (!mounted || theme === live.current.shown) return;
    const token = ++swapToken.current;
    (async () => {
      if (live.current.phase === "play") resumeAfter.current = await liftAndRemove(token);
      else await sleep(reduced ? 0 : 200);
      if (token !== swapToken.current) return;
      setShown(theme);
      setPhase("in");
      controller.current?.loadUri(tracks[theme].uri);
      await sleep(reduced ? 0 : 750);
      if (token !== swapToken.current) return;
      setPhase("play");
      if (resumeAfter.current && live.current.wanted) {
        await sleep(reduced ? 0 : 450);
        controller.current?.play();
      }
      resumeAfter.current = false;
    })();
  }, [theme, mounted, liftAndRemove, reduced]);

  // ---- Soph: avisos e comportamentos ocasionais enquanto toca ----
  useEffect(() => {
    if (!mounted) return;
    dispatchEvent(new CustomEvent("portfolio:radio", { detail: { state: playing ? "play" : "pause", title: track.title, artist: track.artist, theme: shown } }));
    if (!playing) return;
    const kinds = ["nod", "comment", "dance", "visit", "rest", "comment"];
    let i = 0;
    const id = setInterval(() => {
      dispatchEvent(new CustomEvent("portfolio:radio", { detail: { state: "play", kind: kinds[i++ % kinds.length], title: track.title, artist: track.artist, theme: shown } }));
    }, 21000);
    return () => clearInterval(id);
  }, [playing, mounted, track.title, track.artist, shown]);

  // ---- arrastar para qualquer lugar ----
  const drag = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    const t = e.target as HTMLElement;
    if (e.button !== 0 || t.closest("button:not([data-handle]),a,iframe,input,[data-julie]")) return;
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false };
    root.current?.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true;
    const r = root.current!.getBoundingClientRect();
    setPos({
      x: Math.max(8, Math.min(d.ox + dx, innerWidth - r.width - 8)),
      y: Math.max(72, Math.min(d.oy + dy, innerHeight - r.height - 8)),
    });
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved) savePrefs({ x: pos.x, y: pos.y });
    else if (!expanded) setOpen(true); // clique no aparelho minimizado expande
  };
  const onHandleKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 60 : 20;
    const m: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (!m[e.key]) return;
    e.preventDefault();
    setPos((p) => { const n = { x: p.x + m[e.key][0], y: p.y + m[e.key][1] }; savePrefs(n); return n; });
    requestAnimationFrame(clamp);
  };
  const setOpen = (v: boolean) => { setExpanded(v); savePrefs({ expanded: v }); };

  // trocar de disco pela caixa de discos = trocar o tema com a transição cinematográfica
  const otherTheme: RadioTheme = shown === "day" ? "night" : "day";
  const swapDisc = () => {
    if (live.current.phase !== "play") return;
    const r = root.current?.getBoundingClientRect();
    dispatchEvent(new CustomEvent("portfolio:theme-transition", { detail: { to: otherTheme, x: r ? r.left + r.width / 2 : innerWidth / 2 } }));
  };

  if (!mounted) return null;
  const onAir = playing && phase === "play";
  const arm = phase === "lift" || phase === "out" ? "lift" : phase === "in" ? "lift" : onAir ? "play" : "rest";

  return (
    <div
      ref={root}
      className="fm"
      data-theme-disc={shown}
      data-expanded={expanded || undefined}
      data-playing={onAir || undefined}
      data-phase={phase}
      data-reduced={reduced || undefined}
      style={{ left: pos.x, top: pos.y }}
      role="region"
      aria-label="Rádio JULIO FM"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (drag.current = null)}
    >
      {/* lugar onde a Soph pode vir ouvir de perto */}
      <div className="fm-julie-spot" data-julie-radio-spot aria-hidden />
      <div className="fm-aura" aria-hidden />

      {/* ---------- minimizada ---------- */}
      <div className="fm-mini" hidden={expanded}>
        <div className="fm-mini-disc" aria-hidden>
          <div ref={miniDiscRef} className="fm-disc-img" style={{ backgroundImage: `url(${track.disc})` }} />
          <span className="fm-sheen" />
        </div>
        <div className="fm-mini-text">
          <span className="fm-brand">JULIO FM <i>{track.freq}</i></span>
          <span className="fm-marquee"><span>{track.title} · {track.artist}</span></span>
        </div>
        <button type="button" className="fm-round" onClick={toggle} aria-label={onAir ? "Pausar música" : wanted ? "Tocar música" : "Ouvir agora"}>
          {onAir ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <span className="fm-level" aria-hidden><i /><i /><i /><i /></span>
      </div>

      {/* ---------- expandida ---------- */}
      <div className="fm-deck" hidden={!expanded}>
        <div className="fm-head">
          <button type="button" data-handle className="fm-handle" aria-label="Mover rádio (use as setas)" onKeyDown={onHandleKey}>
            <GripVertical size={14} />
          </button>
          <p className="fm-title"><b>JULIO FM</b> <span>TUNE INTO MY WORLD</span></p>
          <button type="button" className="fm-min" onClick={() => setOpen(false)} aria-label="Minimizar rádio">
            <ChevronDown size={16} />
          </button>
        </div>

        <div className="fm-body">
          <div className="fm-speaker" aria-hidden><span /></div>

          <div className="fm-platter" aria-hidden>
            <div className="fm-mat" />
            <div className="fm-disc" data-out={phase === "out" || undefined} data-in={phase === "in" || undefined}>
              <div ref={discRef} className="fm-disc-img" style={{ backgroundImage: `url(${track.disc})` }} />
              <span className="fm-sheen" />
            </div>
            <svg className="fm-arm" data-arm={arm} viewBox="0 0 60 120">
              <circle cx="44" cy="14" r="10" className="fm-arm-base" />
              <circle cx="44" cy="14" r="4" className="fm-arm-pin" />
              <path d="M44 14 L44 78 Q44 92 32 100" className="fm-arm-tube" />
              <rect x="22" y="96" width="14" height="10" rx="2" transform="rotate(-38 29 101)" className="fm-arm-head" />
            </svg>
          </div>

          <div className="fm-panel">
            <div className="fm-lcd" aria-live="polite">
              <div className="fm-lcd-top">
                <span>{track.station} {track.freq}</span>
                <span className="fm-onair" data-on={onAir || undefined}>ON AIR</span>
              </div>
              <span className="fm-marquee fm-lcd-song"><span>{track.title}</span></span>
              <span className="fm-lcd-artist">{track.artist}</span>
              <span className="fm-eq" aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ animationDelay: `${-i * 0.13}s` }} />)}</span>
            </div>

            <div className="fm-controls">
              {!wanted ? (
                <button type="button" className="fm-listen" onClick={listen}>
                  <Radio size={15} /> {returning ? "Continuar ouvindo" : "Ouvir agora"}
                </button>
              ) : (
                <button type="button" className="fm-round fm-big" onClick={toggle} aria-label={onAir ? "Pausar" : "Tocar"}>
                  {onAir ? <Pause size={18} /> : <Play size={18} />}
                </button>
              )}
              <button type="button" className="fm-crate" onClick={swapDisc} aria-label={`Trocar para o disco ${tracks[otherTheme].station} (muda o tema)`} title={`Trocar para ${tracks[otherTheme].station}`}>
                <span style={{ backgroundImage: `url(${tracks[otherTheme].disc})` }} />
              </button>
            </div>
          </div>

          <div className="fm-speaker" aria-hidden><span /></div>
        </div>

        <div className="fm-source">
          {status === "error" ? (
            <p>
              O player do Spotify não carregou aqui.{" "}
              <a href={trackLink(track.uri)} target="_blank" rel="noopener noreferrer">Ouvir no Spotify <ExternalLink size={11} /></a>
            </p>
          ) : !wanted ? (
            <p>Toca pelo player oficial do Spotify. Nada começa sem o seu clique.</p>
          ) : null}
        </div>
      </div>

      {/* player oficial: fica montado mesmo minimizado para a música continuar */}
      <div className="fm-embed" data-open={(expanded && wanted && status !== "error") || undefined}>
        <div ref={embedSlot} />
      </div>
    </div>
  );
}
