"use client";

import { useEffect, useRef, useState } from "react";
import { toggleTheme } from "./theme";

/*
  Transição noite → dia: escada de madeira em chamas sobre um mar de nuvens.
  Céu, estrelas e mar de nuvens são um shader WebGL (nuvens em perspectiva real, com volume,
  sombras azuladas e névoa no horizonte). A escada é desenhada em Canvas 2D e enviada ao shader
  como textura, para que as nuvens possam "engolir" a base e o véu final cubra tudo junto.

  0,0–0,5 s  dentro das nuvens: névoa branca passando para baixo (estamos subindo)
  0,5–1,6 s  a câmera atravessa a camada e sai acima do mar de nuvens; a escada surge das nuvens
  0,4–2,2 s  o céu vai da noite violeta ao azul profundo com horizonte ciano; o tema troca em 1,5 s
  1,9–2,5 s  brilho quente de amanhecer no horizonte
  2,35–3,2 s um véu de nuvens sobe e se abre em buracos, revelando o portfólio no modo claro

  Disparo: "portfolio:theme-transition" com detail {to:"day"}.
  Avisa os personagens com "portfolio:currents-stage": "ascend" | "dawn" | "done".
*/

const DURATION = 3.2;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uT,uCh,uNight,uDawn,uVeil,uReveal,uFade,uBase;
uniform sampler2D uLad;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}
void main(){
  vec2 fc=gl_FragCoord.xy, uv=fc/uRes, p=(fc-.5*uRes)/uRes.y;
  vec3 d=normalize(vec3(p.x,p.y-.03,1.35));
  float e=d.y;

  // ---- céu ----
  vec3 sky=mix(vec3(.50,.80,.87),vec3(.20,.43,.78),smoothstep(0.,.13,e));
  sky=mix(sky,vec3(.10,.23,.50),smoothstep(.13,.5,e));
  vec3 nsky=mix(vec3(.24,.17,.40),vec3(.10,.08,.24),smoothstep(0.,.15,e));
  nsky=mix(nsky,vec3(.03,.03,.10),smoothstep(.15,.5,e));
  sky=mix(sky,nsky,uNight);
  sky+=vec3(1.,.70,.36)*uDawn*.38*exp(-max(e,0.)*16.)*(.55+.45*smoothstep(-.8,.8,p.x));
  // estrelas amareladas, como na referência
  vec2 g=p*75.; vec2 ci=floor(g); float r=h21(ci);
  if(r>.975){
    vec2 o=vec2(h21(ci+7.),h21(ci+13.))-.5;
    float s=smoothstep(.16,0.,length(fract(g)-.5-o*.6));
    float tw=.6+.4*sin(uT*3.+r*60.);
    sky+=vec3(1.,.9,.55)*s*tw*smoothstep(.02,.12,e)*(.45+.55*uNight)*(r>.993?1.6:1.);
  }

  // ---- mar de nuvens visto de cima ----
  vec3 col=sky;
  if(e<0.){
    float ch=max(uCh,.03);
    float tt=ch/(-e);
    vec2 q=d.xz*tt; q.y+=uT*.22; q.x+=uT*.04;
    vec2 w=vec2(fbm(q*.55),fbm(q*.55+5.2));
    float n=fbm(q*2.1+w*1.3);
    float n2=fbm(q*2.1+w*1.3+vec2(.03,.07));
    float dens=smoothstep(.40,.64,n);
    float shade=clamp(.55+(n-n2)*7.,0.,1.2);
    vec3 cl=mix(vec3(.47,.56,.82),vec3(1.,.97,.90),shade);
    vec3 cs=mix(vec3(.27,.40,.74),cl,dens);
    float far=1.-exp(-tt*.15);
    cs=mix(cs,vec3(.98,.94,.84),far*.85);
    cs=mix(cs,cs*vec3(.34,.32,.58),uNight*.82);
    cs+=vec3(.22,.13,0.)*uDawn*far;
    col=mix(cs,col,smoothstep(-.02,.004,e));
  }

  // ---- escada (textura 2D), engolida pelas nuvens na base ----
  vec4 L=texture2D(uLad,uv);
  float cut=uBase+(fbm(vec2(uv.x*9.,uT*.3))-.5)*.07;
  L.a*=smoothstep(cut-.015,cut+.05,uv.y);
  col=mix(col,L.rgb,L.a);

  // ---- dentro das nuvens (subida) ----
  float fogA=smoothstep(.14,-.06,uCh);
  if(fogA>0.){
    float f=fbm(p*2.3+vec2(0.,uT*1.6));
    vec3 fog=mix(vec3(.52,.58,.80),vec3(.98,.97,.95),smoothstep(.3,.8,f));
    fog=mix(fog,fog*vec3(.42,.38,.66),uNight*.7);
    col=mix(col,fog,fogA);
  }

  // ---- véu final: nuvens sobem e se abrem em buracos ----
  float v=fbm(p*2.1+vec2(uT*.08,-uT*.35));
  vec3 vc=mix(vec3(.74,.80,.93),vec3(1.,.98,.93),smoothstep(.35,.75,v));
  col=mix(col,vc,uVeil*smoothstep(.15,.55,v+uVeil*.45));
  float a=uFade*(1.-smoothstep(v-.12,v+.12,uReveal*1.4-.22));
  gl_FragColor=vec4(col*a,a);
}`;

export default function AscensionTransition() {
  const glRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const start = (e: Event) => {
      const d = (e as CustomEvent<{ to: string }>).detail;
      if (!d || d.to !== "day") return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { if (document.documentElement.dataset.theme !== "day") toggleTheme(); return; }
      setActive(true);
    };
    window.addEventListener("portfolio:theme-transition", start);
    return () => window.removeEventListener("portfolio:theme-transition", start);
  }, []);

  useEffect(() => {
    if (!active) return;
    const cv = glRef.current!;
    const W = innerWidth, H = innerHeight;
    const small = W < 700;
    const dpr = Math.min(devicePixelRatio || 1, small ? 1 : 1.25);
    const PW = Math.round(W * dpr), PH = Math.round(H * dpr);
    cv.width = PW; cv.height = PH;

    // camada da escada (offscreen), mesma resolução do shader
    const lad = document.createElement("canvas");
    lad.width = PW; lad.height = PH;
    const lc = lad.getContext("2d")!;

    let s = 29;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const sparks = Array.from({ length: small ? 34 : 70 }, () => ({ x: rnd(), y: rnd(), r: 0.6 + rnd() * 1.6, v: 0.05 + rnd() * 0.12, ph: rnd() * 6 }));
    const embers = Array.from({ length: 14 }, () => ({ ph: rnd(), dx: rnd() * 2 - 1, sp: 0.6 + rnd() * 0.8 }));
    
    // ---- geometria da escada (em pixels CSS) ----
    const L = Math.min(H * 0.58, W * (small ? 1.25 : 0.9));
    const ladderImg = new Image();
    ladderImg.src = "/assets/ladder.webp";
    const baseX = W * (small ? 0.6 : 0.56), baseY = H * 0.8;

    function drawLadder(t: number, lift: number) {
      lc.setTransform(dpr, 0, 0, dpr, 0, 0);
      lc.clearRect(0, 0, W, H);
      if (lift <= 0 || !ladderImg.complete || !ladderImg.naturalWidth) return;
      const oy = (1 - lift) * H * 0.6;
      const sway = Math.sin(t * 0.9) * 0.012;
      const lw = L * (585 / 1104);
      // ponto da base da escada dentro da imagem (entre os dois pés)
      const bx = lw * (420 / 585), by = L * (1090 / 1104);
      lc.save();
      lc.translate(baseX, baseY + oy);
      lc.rotate(sway);
      lc.drawImage(ladderImg, -bx, -by, lw, L);
      // ponta em chamas (posição dentro da imagem) convertida para a tela
      const fx = -bx + lw * (72 / 585), fy = -by + L * (70 / 1104);
      const m = lc.getTransform();
      const wx = (m.a * fx + m.c * fy + m.e) / dpr, wy = (m.b * fx + m.d * fy + m.f) / dpr;
      lc.restore();

      // chama viva por cima da chama desenhada: tremula, brilha e solta fagulhas
      lc.save();
      lc.translate(wx, wy);
      const fs = L * 0.05;
      const halo = lc.createRadialGradient(0, -fs * 0.2, 0, 0, -fs * 0.2, fs * 2.2);
      halo.addColorStop(0, `rgba(255,190,90,${0.45 + Math.sin(t * 9) * 0.08})`); halo.addColorStop(1, "rgba(255,140,40,0)");
      lc.fillStyle = halo; lc.beginPath(); lc.arc(0, -fs * 0.2, fs * 2.2, 0, Math.PI * 2); lc.fill();
      lc.globalCompositeOperation = "lighter";
      const layers: [string, number, number][] = [["rgba(240,110,30,.22)", 1, 0], ["rgba(255,170,50,.24)", 0.75, 1.7], ["rgba(255,230,150,.22)", 0.45, 3.1]];
      for (const [color, sc, ph] of layers) {
        const f1 = Math.sin(t * 11 + ph) * 0.14 + Math.sin(t * 17.3 + ph * 2) * 0.09;
        const h = fs * 1.9 * sc * (1 + f1), w = fs * 0.6 * sc;
        const lean = Math.sin(t * 6.1 + ph) * w * 0.4;
        lc.fillStyle = color;
        lc.beginPath();
        lc.moveTo(-w, fs * 0.4);
        lc.bezierCurveTo(-w * 1.1, -h * 0.45, -w * 0.2 + lean, -h * 0.6, lean * 1.6, -h);
        lc.bezierCurveTo(w * 0.35 + lean, -h * 0.55, w * 1.15, -h * 0.4, w, fs * 0.4);
        lc.quadraticCurveTo(0, w * 0.8, -w, fs * 0.4);
        lc.fill();
      }
      for (const em of embers) {
        const k = (t * em.sp + em.ph) % 1;
        lc.fillStyle = `rgba(255,${180 + 60 * (1 - k)},90,${(1 - k) * 0.9})`;
        lc.beginPath(); lc.arc(em.dx * fs * 0.7 + Math.sin(t * 4 + em.ph * 9) * fs * 0.3 * k, -fs * 0.8 - k * fs * 3, 1.3 * (1 - k * 0.6), 0, Math.PI * 2); lc.fill();
      }
      lc.restore();
    }

    function drawSparks(t: number, alpha: number) {
      if (alpha <= 0) return;
      lc.save();
      lc.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const p of sparks) {
        const y = (((p.y - t * p.v) % 1) + 1) % 1;
        lc.globalAlpha = alpha * (0.35 + 0.35 * Math.sin(t * 3 + p.ph));
        lc.fillStyle = "#FFC66D";
        lc.beginPath(); lc.arc(p.x * W + Math.sin(t + p.ph) * 6, y * H, p.r, 0, Math.PI * 2); lc.fill();
      }
      lc.restore();
    }

    // ---- WebGL ----
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    let draw: ((t: number) => void) | null = null;
    if (gl) {
      const sh = (type: number, src: string) => { const o = gl.createShader(type)!; gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
      const vs = sh(gl.VERTEX_SHADER, VERT), fsh = sh(gl.FRAGMENT_SHADER, FRAG);
      const prog = gl.createProgram()!;
      if (vs && fsh) { gl.attachShader(prog, vs); gl.attachShader(prog, fsh); gl.linkProgram(prog); }
      if (vs && fsh && gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "a");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        const U = (n: string) => gl.getUniformLocation(prog, n);
        const u = { res: U("uRes"), t: U("uT"), ch: U("uCh"), night: U("uNight"), dawn: U("uDawn"), veil: U("uVeil"), reveal: U("uReveal"), fade: U("uFade"), base: U("uBase"), lad: U("uLad") };
        gl.uniform1i(u.lad, 0);
        gl.viewport(0, 0, PW, PH);
        draw = (t) => {
          const lift = ease((t - 0.55) / 1.0);
          drawLadder(t, lift);
          drawSparks(t, ease(t / 0.5));
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, lad);
          gl.uniform2f(u.res, PW, PH);
          gl.uniform1f(u.t, t);
          gl.uniform1f(u.ch, -0.25 + 1.0 * ease((t - 0.45) / 1.15) + 0.15 * ease((t - 1.6) / 1.2));
          gl.uniform1f(u.night, 1 - ease((t - 0.4) / 1.8));
          gl.uniform1f(u.dawn, ease((t - 1.9) / 0.6));
          gl.uniform1f(u.veil, ease((t - 2.35) / 0.35));
          gl.uniform1f(u.reveal, ease((t - 2.55) / 0.65));
          gl.uniform1f(u.fade, ease(t / 0.35));
          gl.uniform1f(u.base, 1 - (baseY + (1 - lift) * H * 0.6 - L * 0.06) / H);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
      }
    }

    // ---- reserva em Canvas 2D (sem WebGL) ----
    if (!draw) {
      const ctx = cv.getContext("2d")!;
      draw = (t) => {
        const lift = ease((t - 0.55) / 1.0);
        drawLadder(t, lift);
        drawSparks(t, ease(t / 0.5));
        const a = ease(t / 0.35) * (1 - ease((t - 2.5) / 0.7));
        const night = 1 - ease((t - 0.4) / 1.8);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, PW, PH);
        ctx.globalAlpha = a;
        const g = ctx.createLinearGradient(0, 0, 0, PH);
        g.addColorStop(0, night > 0.5 ? "#0b0a22" : "#1a3b80");
        g.addColorStop(0.46, night > 0.5 ? "#3d2a66" : "#80cfe0");
        g.addColorStop(0.5, "#f5efe0"); g.addColorStop(1, "#8aa0d0");
        ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
        ctx.drawImage(lad, 0, 0);
        ctx.globalAlpha = 1;
      };
    }

    let raf = 0, switched = false;
    const t0 = performance.now();
    const stages = new Set<string>();
    const emit = (st: string) => {
      if (stages.has(st)) return;
      stages.add(st);
      window.dispatchEvent(new CustomEvent("portfolio:currents-stage", { detail: st }));
    };
    const doSwitch = () => { if (!switched) { switched = true; if (document.documentElement.dataset.theme !== "day") toggleTheme(); } };
    const finish = () => { cancelAnimationFrame(raf); doSwitch(); emit("done"); setActive(false); };
    skipRef.current = finish;

    const loop = () => {
      const t = (performance.now() - t0) / 1000;
      if (t > 0.3) emit("ascend");
      if (t > 1.5) doSwitch();
      if (t > 2.2) emit("dawn");
      draw!(Math.min(t, DURATION));
      if (t >= DURATION) { finish(); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", onKey); };
  }, [active]);

  if (!active) return null;
  return (
    <div className="currents" role="presentation">
      <canvas ref={glRef} className="currents-canvas" aria-hidden />
      <button type="button" className="currents-skip" onClick={() => skipRef.current()}>
        Pular transição
      </button>
    </div>
  );
}
