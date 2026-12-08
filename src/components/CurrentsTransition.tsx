"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toggleTheme } from "./theme";

/*
  Transição dia ↔ noite inspirada em linhas psicodélicas e numa esfera cromada.
  Criação autoral em WebGL (shader GLSL), sem usar nenhuma imagem de capa.

  Só a ida (dia → noite, ~3,2 s); a volta ao dia é a AscensionTransition.
    1. A página escurece e linhas roxas paralelas surgem; a esfera aparece no topo.
    2. A esfera cai com aceleração; as linhas se afastam dela e deixam um rastro magenta.
    3. Impacto: ondas se espalham, as linhas se curvam; o tema troca por trás das linhas.
    4. As linhas afinam do centro para fora e revelam o portfólio noturno; a esfera afunda.
  Dispare com: window.dispatchEvent(new CustomEvent("portfolio:theme-transition", {detail:{to:"night", x}}))
  Eventos emitidos para os personagens: "portfolio:currents-stage" com detail "fall" | "impact" | "done".
  Sem WebGL, roda uma versão simples em Canvas 2D. Com "reduzir movimento", só troca o tema.
*/

type Dir = "night" | "day";
const NIGHT_MS = 3200;
const DAY_MS = 2000;

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uT;        // segundos desde o início
uniform vec2 uSphere;    // centro da esfera (px, origem embaixo)
uniform float uR;        // raio da esfera (px)
uniform vec2 uImpact;    // ponto de impacto (px)
uniform float uImpactT;  // segundos desde o impacto (<0 antes)
uniform float uOpen;     // 0 = linhas cobrem tudo, 1 = página revelada
uniform float uIn;       // 0..1 entrada das linhas
uniform float uTrail;    // força do rastro

const vec3 BLACK=vec3(.031,.024,.051);
const vec3 DEEP=vec3(.102,.063,.2);
const vec3 VIOLET=vec3(.486,.227,.929);
const vec3 LAVENDER=vec3(.769,.71,.992);
const vec3 MAGENTA=vec3(.925,.282,.6);
const vec3 RED=vec3(1.,.2,.31);
const vec3 GOLD=vec3(1.,.82,.4);

// Campo de linhas deformado: devolve (fase da linha, deslocamento usado para sombra)
vec2 field(vec2 q){
  vec2 d=q-uSphere;
  float r=length(d);
  // as linhas são empurradas para fora da esfera, como um líquido deslocado
  float push=uR*1.35*exp(-pow(max(r-uR*.6,0.)/(uR*1.6),2.));
  float x=q.x - sign(d.x)*push*smoothstep(0.,uR*.9,abs(d.x));
  // ondulação fluida abaixo da esfera (onde ela já passou)
  float below=smoothstep(0.,uRes.y*.6,uSphere.y+uR-q.y)*step(0.,uImpactT+10.);
  x+=sin(q.y*.035+uT*3.1+q.x*.01)*14.*below*smoothstep(-.4,.6,uImpactT);
  // ondas de impacto que se espalham
  if(uImpactT>0.){
    float ri=length(q-uImpact);
    float front=uImpactT*900.;
    float w=sin(ri*.045-uImpactT*9.)*exp(-pow((ri-front)/260.,2.))*28.;
    x+=w*(q.x-uImpact.x)/(ri+1.);
    x+=sin(ri*.02-uImpactT*5.)*10.*exp(-ri/500.)*exp(-uImpactT*.6);
  }
  float spacing=max(9.,uRes.x/110.);
  return vec2(x/spacing,push);
}

vec3 linesColor(vec2 q, out float lineMask, out float stripe){
  vec2 f=field(q);
  float fr=fract(f.x);
  // tubo: sombreado cilíndrico de cada linha
  float tube=.5+.5*cos((fr-.5)*6.2831);
  float width=mix(.5,.0,uOpen);              // as linhas afinam até sumir na revelação
  width=min(width,mix(0.,.5,uIn));
  lineMask=smoothstep(width+.04,width-.02,abs(fr-.5)) ;
  stripe=tube;
  float h=q.y/uRes.y;
  vec3 base=mix(DEEP,mix(VIOLET,LAVENDER,.55),h*.7+.15);
  vec3 lineC=mix(base*.55,LAVENDER*1.08,pow(tube,2.2));
  lineC+=vec3(1.)*pow(tube,18.)*.35;          // brilho especular de cada tubo
  return lineC;
}

void main(){
  vec2 q=gl_FragCoord.xy;
  float lineMask,stripe;
  vec3 col=linesColor(q,lineMask,stripe);
  float bgA=(1.-uOpen)*uIn;                    // fundo escuro entre as linhas
  vec3 bg=mix(BLACK,DEEP,q.y/uRes.y*.6);
  vec3 c=mix(bg,col,lineMask);
  float a=max(lineMask,bgA);

  // rastro: uma faixa vermelha → magenta acima da esfera; dourada depois do impacto
  float tx=abs(q.x-uImpact.x);
  float above=step(uSphere.y,q.y);
  float trailW=uR*.32*(1.-.5*smoothstep(uSphere.y,uRes.y,q.y));
  float trail=smoothstep(trailW,trailW*.55,tx)*above*uTrail;
  vec3 tc=mix(MAGENTA,RED,smoothstep(uSphere.y,uRes.y,q.y));
  if(uImpactT>0.){
    float wob=sin(q.y*.02+uImpactT*4.)*uR*.5*smoothstep(uImpact.y,0.,q.y);
    float gx=abs(q.x-uImpact.x-wob);
    float gold=smoothstep(trailW*1.1,trailW*.5,gx)*step(q.y,uImpact.y)*smoothstep(0.,.6,uImpactT)*uTrail;
    trail=max(trail,gold);
    tc=mix(tc,GOLD,step(q.y,uImpact.y));
  }
  c=mix(c,tc,trail*(1.-uOpen*.8));
  a=max(a,trail*(1.-uOpen));

  // sombra suave da esfera sobre as linhas
  float sh=length((q-uSphere-vec2(uR*.25,-uR*.35))/vec2(1.3,1.))/uR;
  c*=1.-.55*smoothstep(1.5,.7,sh)*step(.01,uR);

  // esfera cromada
  vec2 d=(q-uSphere)/max(uR,.001);
  float rr=dot(d,d);
  if(rr<1.&&uR>1.){
    vec3 n=vec3(d,sqrt(1.-rr));
    vec3 v=vec3(0.,0.,1.);
    vec3 refl=reflect(-v,n);
    // ambiente refletido: as próprias linhas e um céu violeta
    vec2 eq=uSphere+refl.xy*uR*3.;
    float lm,st;
    vec3 env=linesColor(eq,lm,st);
    env=mix(mix(BLACK,DEEP,.5+.5*refl.y),env,lm*.85);
    env=mix(env,mix(MAGENTA,GOLD,.5+.5*refl.x),uTrail*.25*smoothstep(.3,-.6,refl.y));
    float fres=pow(1.-n.z,2.5);
    vec3 L=normalize(vec3(-.45,.55,.7));
    float spec=pow(max(dot(refl,L),0.),60.);
    float spec2=pow(max(dot(refl,normalize(vec3(.6,.3,.75))),0.),18.)*.25;
    vec3 chrome=mix(vec3(.18,.17,.2),env,.75)*(.55+.45*n.z)+vec3(.75)*fres*.35;
    chrome=mix(chrome,vec3(.75),.12);           // prata
    chrome+=vec3(1.)*(spec*.9+spec2);
    float edge=smoothstep(1.,.96,rr);
    c=mix(c,chrome,edge);
    a=max(a,edge);
  }
  gl_FragColor=vec4(c*a,a);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
  return s;
}

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Estado da animação no instante t (segundos), em pixels com origem embaixo. */
function stateAt(dir: Dir, t: number, W: number, H: number, ox: number) {
  const R0 = Math.min(W, H) * 0.085 + 18;
  const impactY = H * 0.42;
  const top = H + R0 * 1.2;
  if (dir === "night") {
    const tIn = 0.45, tFall = 0.95, tImpact = tIn + tFall; // 1.4 s
    const fallT = clamp01((t - tIn) / tFall);
    const sy = t < tIn ? top - (top - H * 0.86) * ease(t / tIn) : H * 0.86 - (H * 0.86 - impactY) * fallT * fallT;
    const impactT = t - tImpact;
    const open = ease((t - 2.15) / 1.0);
    const r = R0 * (1 - 0.85 * ease((t - 2.1) / 1.0)) * (impactT > 0 ? 1 - 0.06 * Math.sin(impactT * 18) * Math.exp(-impactT * 5) : 1);
    return { sx: ox, sy, R: r, impactT, open, inA: ease(t / 0.45), trail: ease((t - 0.35) / 0.4) * (1 - ease((t - 2.4) / 0.8)) };
  }
  // volta: fecha linhas, esfera emerge e sobe, abre de novo
  const close = 1 - ease(t / 0.55);
  const rise = ease((t - 0.45) / 0.85);
  const sy = impactY + (top - impactY) * rise * rise;
  const open = t < 1.1 ? close : ease((t - 1.1) / 0.8);
  return { sx: ox, sy, R: R0 * (0.2 + 0.8 * ease((t - 0.35) / 0.35)), impactT: t > 0.45 ? 0.6 - (t - 0.45) * 0.5 : -1, open, inA: 1, trail: rise * (1 - ease((t - 1.3) / 0.6)) };
}

export default function CurrentsTransition() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<null | { to: Dir; x: number }>(null);
  const skipRef = useRef<() => void>(() => {});

  const start = useCallback((e: Event) => {
    const d = (e as CustomEvent<{ to: Dir; x?: number }>).detail;
    if (!d || d.to !== "night") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (document.documentElement.dataset.theme !== "night") toggleTheme();
      return;
    }
    setActive({ to: d.to, x: d.x ?? innerWidth / 2 });
  }, []);

  useEffect(() => {
    window.addEventListener("portfolio:theme-transition", start);
    return () => window.removeEventListener("portfolio:theme-transition", start);
  }, [start]);

  useEffect(() => {
    if (!active) return;
    const c = canvas.current!;
    const dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1 : 1.25);
    const W = innerWidth, H = innerHeight;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const duration = active.to === "night" ? NIGHT_MS : DAY_MS;
    const switchAt = active.to === "night" ? 1.55 : 0.6;
    let switched = false, raf = 0, t0 = performance.now();
    const stages = new Set<string>();
    const emit = (s: string) => {
      if (stages.has(s)) return;
      stages.add(s);
      window.dispatchEvent(new CustomEvent("portfolio:currents-stage", { detail: s }));
      if (s === "impact") {
        document.documentElement.classList.add("currents-impact");
        window.setTimeout(() => document.documentElement.classList.remove("currents-impact"), 1300);
      }
    };
    const doSwitch = () => {
      if (switched) return;
      switched = true;
      if (document.documentElement.dataset.theme !== "night") toggleTheme();
    };
    const finish = () => {
      cancelAnimationFrame(raf);
      doSwitch();
      emit("done");
      document.documentElement.classList.remove("currents-dim");
      setActive(null);
    };
    skipRef.current = finish;
    document.documentElement.classList.add("currents-dim");
    const ox = active.x;

    // ---- WebGL ----
    let draw: ((t: number) => void) | null = null;
    const gl = c.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (gl) {
      try {
        const prog = gl.createProgram()!;
        gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
        gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const u = (n: string) => gl.getUniformLocation(prog, n);
        const U = { res: u("uRes"), t: u("uT"), sph: u("uSphere"), r: u("uR"), imp: u("uImpact"), impT: u("uImpactT"), open: u("uOpen"), inA: u("uIn"), trail: u("uTrail") };
        gl.viewport(0, 0, c.width, c.height);
        draw = (t) => {
          const s = stateAt(active.to, t, W, H, ox);
          gl.uniform2f(U.res, c.width, c.height);
          gl.uniform1f(U.t, t);
          gl.uniform2f(U.sph, s.sx * dpr, s.sy * dpr);
          gl.uniform1f(U.r, s.R * dpr);
          gl.uniform2f(U.imp, ox * dpr, H * 0.42 * dpr);
          gl.uniform1f(U.impT, s.impactT);
          gl.uniform1f(U.open, s.open);
          gl.uniform1f(U.inA, s.inA);
          gl.uniform1f(U.trail, s.trail);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
      } catch {
        draw = null;
      }
    }

    // ---- Canvas 2D (sem WebGL) ----
    if (!draw) {
      const ctx = c.getContext("2d");
      if (!ctx) { finish(); return; }
      draw = (t) => {
        const s = stateAt(active.to, t, W, H, ox);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const cover = (1 - s.open) * s.inA;
        ctx.fillStyle = `rgba(8,6,13,${cover})`;
        ctx.fillRect(0, 0, W, H);
        const sy = H - s.sy, gap = Math.max(9, W / 110), lw = gap * 0.5 * (1 - s.open) * s.inA;
        ctx.lineWidth = lw;
        ctx.strokeStyle = "#c4b5fd";
        for (let x = gap / 2; x < W; x += gap) {
          ctx.beginPath();
          for (let y = 0; y <= H; y += 12) {
            const dx = x - s.sx, dy = y - sy, r = Math.hypot(dx, dy);
            const push = s.R * 1.3 * Math.exp(-((Math.max(r - s.R * 0.6, 0) / (s.R * 1.6)) ** 2));
            const xx = x + Math.sign(dx) * push + (s.impactT > 0 ? Math.sin(r * 0.045 - s.impactT * 9) * 12 * Math.exp(-r / 400) : 0);
            y === 0 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y);
          }
          if (lw > 0.2) ctx.stroke();
        }
        if (s.R > 1) {
          const g = ctx.createRadialGradient(s.sx - s.R * 0.35, sy - s.R * 0.35, s.R * 0.1, s.sx, sy, s.R);
          g.addColorStop(0, "#ffffff"); g.addColorStop(0.35, "#c0c0c0"); g.addColorStop(1, "#2a2433");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(s.sx, sy, s.R, 0, Math.PI * 2); ctx.fill();
        }
      };
    }

    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      if (active.to === "night") {
        if (t > 0.45) emit("fall");
        if (t > 1.4) emit("impact");
      } else if (t > 0.45) emit("fall");
      if (t > switchAt) doSwitch();
      draw!(t);
      if (t * 1000 >= duration) { finish(); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("currents-dim");
    };
  }, [active]);

  if (!active) return null;
  return (
    <div className="currents" role="presentation">
      <canvas ref={canvas} className="currents-canvas" aria-hidden />
      <button type="button" className="currents-skip" onClick={() => skipRef.current()}>
        Pular transição
      </button>
    </div>
  );
}
