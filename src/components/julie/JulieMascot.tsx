"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projects } from "@/data/projects";
import { profile, whatsappLink } from "@/data/profile";
import { Settings2, X } from "lucide-react";
import { periodAt, type SunPeriod } from "../sun/sunAnimation";
import { type Pose, autoGap, categoryAt, spontaneousLine, directReaction, idleReaction, naturalPose, reactionAllowed, sections, type Area, type Reaction } from "./behavior";
import { useTheme } from "../theme";
import JulieRig from "./JulieRig";
import GlitchBurst from "./GlitchBurst";
import styles from "./julie.module.css";

type Prefs={mode:"full"|"mini"|"hidden"; animation:boolean; dialogue:boolean};
const defaults:Prefs={mode:"full",animation:true,dialogue:true};
const key="portfolio.julie.preferences";
const targets:Partial<Record<Area,string>>={inicio:"#inicio .btn-primary",tecnologias:"#inicio h3",mar:".sunny-ship",projetos:"#projetos li a",contato:"#contato a"};

export default function JulieMascot(){
  const theme=useTheme();
  const [prefs,setPrefs]=useState<Prefs>(defaults);
  const [slot,setSlot]=useState<HTMLElement|null>(null);
  const [visible,setVisible]=useState(false);
  const [reduced,setReduced]=useState(true);
  const [period,setPeriod]=useState<SunPeriod>("afternoon");
  const [act,setAct]=useState<Reaction|null>(null);
  const [open,setOpen]=useState(false);
  // Teletransporte: lado para onde ela olha, pose de chegada e efeito glitch.
  const [facing,setFacing]=useState<"left"|"right">("right");
  const [arrival,setArrival]=useState<Pose|null>(null);
  const [glitch,setGlitch]=useState(0);
  const arrivalTimer=useRef(0), arrivalIndex=useRef(0);
  const welcomed=useRef(false);
  const [copyStatus,setCopyStatus]=useState("");
  const introduction="Sou Júlio Vinícius, estudante de Análise e Desenvolvimento de Sistemas e estagiário de TI na FY Soluções. Desenvolvo aplicações web, crio automações e dou suporte aos usuários.";
  // Caminhada entre cards: posição de onde ela saiu, para animar até o novo lugar.
  const sceneRef=useRef<HTMLDivElement>(null), walkFrom=useRef<DOMRect|null>(null);
  const reading=useRef(false), directAct=useRef(false), nextSpeech=useRef(autoGap);
  const recent=useRef({category:"",line:""});
  const dialog=useRef<HTMLDialogElement>(null);
  const settings=useRef<HTMLButtonElement>(null);
  const busy=useRef(0), lastInput=useRef(0), lock=useRef(0);
  const clicks=useRef({time:0,count:0}), idleIndex=useRef(0), reset=useRef(0);
  const area=(slot?.dataset.julieSlot || "inicio") as Area;
  const live=useRef({area,visible,prefs,period,open});
  live.current={area,visible,prefs,period,open};
  const react=useCallback((action:Reaction,direct=false,notify=true,nearPortrait=false, welcome=false)=>{
    const now=performance.now(),ctx=live.current;
    if((!ctx.visible&&!nearPortrait)||ctx.open||ctx.prefs.mode==="hidden"||!reactionAllowed(now,busy.current,direct))return;
    if(!direct&&reading.current)return;
    directAct.current=direct;
    const category=categoryAt(Math.random()*100);
    const candidate=spontaneousLine(category,ctx.area,action);
    const canSpeak=ctx.prefs.dialogue && now>=nextSpeech.current && category!==recent.current.category && candidate!==recent.current.line;
    const line=direct||welcome&&ctx.prefs.dialogue?action.line:canSpeak?candidate:"";
    if(line){nextSpeech.current=now+autoGap*(1+Math.random());recent.current={category,line};}
    const duration=line?Math.max(3200,Math.min(7600,1200+line.length*76)):2900;
    busy.current=now+duration;
    setAct({...action,line});
    if(notify&&(direct||category==="scene"))window.dispatchEvent(new CustomEvent("portfolio:julie",{detail:{action:line?"speak":"pose",pose:action.pose}}));
    clearTimeout(reset.current);
    reset.current=window.setTimeout(()=>{busy.current=0;setAct(null);},duration);
  },[]);
  useEffect(()=>{
    try {
      const saved=JSON.parse(localStorage.getItem(key)||"null");
      const mode=["mini","full","hidden"].includes(saved?.mode)?saved.mode:window.matchMedia("(max-width:600px)").matches?"mini":"full";
      setPrefs({mode,animation:saved?.animation!==false,dialogue:saved?.dialogue!==false});
    }catch{/* defaults work without storage */}
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion=()=>setReduced(media.matches);
    syncMotion();media.addEventListener("change",syncMotion);
    let previous:SunPeriod|undefined;
    function clock(){
      const d=new Date();const next=periodAt(d.getHours(),d.getMinutes());
      if(previous===next)return;
      setPeriod(next);
      if(next==="morning" && previous==="sleeping")react({pose:"wakingUp",line:"Olha quem resolveu aparecer!"},false,false);
      previous=next;
    }
    clock();
    const nodes=Array.from(document.querySelectorAll<HTMLElement>("[data-julie-slot]"));
    let frame=0, current:HTMLElement|null=null, quietUntil=0, visitUntil=0;
    // Motivo para teletransportar: a pessoa navegou (menu, link interno ou rolagem para outra seção).
    let navTarget="";
    const arrivals:Pose[]=["surprised","pointing","shaka","explaining","calling","celebrating"];
    function teleport(to:HTMLElement,walk=false){
      const from=current;
      const sceneEl=document.querySelector<HTMLElement>("[data-julie]");
      const fromRect=sceneEl?.getBoundingClientRect()||null;
      walkFrom.current=walk&&from&&fromRect?fromRect:null;
      current=to;setSlot(to);
      const fixed=to.dataset.julieFace;
      if(!from){
        if(fixed==="left"||fixed==="right")setFacing(fixed);
        if(!media.matches&&live.current.prefs.animation)setGlitch(g=>g+1);
        return;
      }
      const r=to.getBoundingClientRect();
      if(walk&&fromRect){
        // Andando: olha para a direção em que caminha.
        setFacing((r.left+r.right)/2<(fromRect.left+fromRect.right)/2?"left":"right");
        return;
      }
      // Teletransporte: olha para o centro da página.
      setFacing(fixed==="left"||fixed==="right"?fixed:(r.left+r.right)/2>innerWidth/2?"left":"right");
      setArrival(arrivals[arrivalIndex.current++%arrivals.length]);
      clearTimeout(arrivalTimer.current);
      arrivalTimer.current=window.setTimeout(()=>setArrival(null),2600);
      if(!media.matches&&live.current.prefs.animation)setGlitch(g=>g+1);
    }
    function navClick(e:MouseEvent){
      const a=(e.target as Element|null)?.closest?.("a[href^='#']");
      if(!a||a.closest("[data-julie]"))return;
      navTarget=(a.getAttribute("href")||"").slice(1);
      window.setTimeout(schedule,500);window.setTimeout(schedule,1100);
    }
    document.addEventListener("click",navClick);
    const protectedSelector="header,main h1,main h2,main h3,main p,main a,main button,main form,main img[alt]:not([alt='']),#inicio .grain,#tecnologias";
    const attentionSelector="p,h1,h2,h3,a,button,input,textarea,select,form,[contenteditable=true]";
    function outsideJulie(el:Element|null){return el&&!el.closest("[data-julie]");}
    function attention(){
      const focus=document.activeElement;
      const selected=window.getSelection();
      return performance.now()<quietUntil || !!(selected&&!selected.isCollapsed) ||
        !!(outsideJulie(focus)&&focus?.matches(attentionSelector)) ||
        !!document.querySelector("main p:hover,main h2:hover,main h3:hover,main a:hover,main form:hover");
    }
    function locate(nearPortrait=false){
      frame=0;
      if(!nodes.length || document.hidden || live.current.prefs.mode==="hidden")return;
      const now=performance.now(), silent=attention();
      reading.current=silent;
      if(silent&&!directAct.current&&busy.current){clearTimeout(reset.current);busy.current=0;setAct(null);}
      const obstacles=Array.from(document.querySelectorAll(protectedSelector)).filter(outsideJulie).map(el=>({el,r:el.getBoundingClientRect()})).filter(({r})=>r.width>2&&r.height>2);
      function safe(node:HTMLElement){
        const r=node.getBoundingClientRect();
        // O card em que ela está sentada não conta como obstáculo.
        return r.left>=0&&r.right<=innerWidth+1&&r.top>=66&&r.top+Math.min(r.height,96)<=innerHeight+1&&
          !obstacles.some(({el,r:o})=>!el.contains(node)&&!(node.hasAttribute("data-julie-patrol")&&el.classList.contains("grain"))&&o.left<r.right-1&&o.right>r.left+1&&o.top<r.bottom-1&&o.bottom>r.top+1);
      }
      // Visita à rádio JULIO FM: chega perto do toca-discos por alguns segundos.
      const spot=document.querySelector<HTMLElement>("[data-julie-radio-spot]");
      if(now<visitUntil&&spot&&!live.current.open){
        const sr=spot.getBoundingClientRect();
        if(sr.top>=66&&sr.left>=0&&sr.right<=innerWidth+1){
          if(current!==spot)teleport(spot,!!current&&!media.matches&&live.current.prefs.animation);
          setVisible(!document.hidden);return;
        }
      }
      const visiting=!!current?.hasAttribute("data-julie-radio-spot");
      const portraitSlot=nearPortrait?nodes.find(node=>node.hasAttribute("data-julie-profile")&&safe(node)):undefined;
      if(portraitSlot&&!live.current.open){
        if(current!==portraitSlot)teleport(portraitSlot);setVisible(true);
        react({pose:"surprised",line:"Oi! Tô aqui pertinho. Deixa eu te contar dele."},true,false,true);
        return;
      }
      // Sem passeios aleatórios: só muda de lugar quando há navegação.
      const inTarget=(n:HTMLElement)=>!!navTarget&&!!n.closest(`#${CSS.escape(navTarget)}`);
      const roaming=!!navTarget&&!!current&&!inTarget(current);
      let best=current||nodes[0],distance=Infinity;
      for(const node of nodes){
        const r=node.getBoundingClientRect();
        if(!r.height||!safe(node)||(roaming&&node===current))continue;
        const score=!current&&node.id==="julie" ? -1 : Math.abs((r.top+r.bottom)/2-innerHeight*.53)-(inTarget(node)?10000:0);
        if(score<distance){distance=score;best=node;}
      }
      if(!live.current.open && (!current || visiting || !safe(current) || roaming&&!silent) && best!==current && distance<Infinity){
        teleport(best,!!current&&safe(current)&&!silent&&!media.matches&&live.current.prefs.animation);
        if(inTarget(best))navTarget="";
      }
      const r=current?.getBoundingClientRect();
      setVisible(!document.hidden && (live.current.open||!!(r&&current&&safe(current))));
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>locate());};
    function activity(){lastInput.current=performance.now();}
    let lastScrollCheck = -Infinity;
    function scroll(){
      quietUntil=performance.now()+1800;
      activity();
      const now = performance.now();
      if (now - lastScrollCheck >= 80) { lastScrollCheck = now; schedule(); }
    }
    function signal(e:Event){
      const el=e.target instanceof Element?e.target:null;
      if(el?.closest("[data-julie]"))return;
      if(e.type==="keydown"||el?.closest(attentionSelector))quietUntil=performance.now()+5500;
      schedule();
    }
    const portrait=document.querySelector("[data-profile-portrait]");
    const onPortrait=()=>locate(true);
    portrait?.addEventListener("click",onPortrait);
    const signals=["focusin","focusout","selectionchange","pointerover","pointerout","keydown","input"];
    signals.forEach(name=>document.addEventListener(name,signal));
    const refresh=()=>{clock();schedule();};
    const sun=(e:Event)=>{
      const expr=(e as CustomEvent).detail?.expression;
      if(expr==="laugh"||expr==="wideLaugh")react({pose:"annoyed",line:"Lá vem ele de novo…"},false,false);
      if(expr==="grumble"&&document.querySelector('[data-period="sleeping"]'))react({pose:"relaxing",line:"Shhh… finalmente ele ficou quieto."},false,false);
    };
    function tick(){
      locate();
      const now=performance.now(),ctx=live.current;
      if(!ctx.visible||ctx.open||ctx.prefs.mode==="hidden"||reading.current||now<busy.current)return;
      if(ctx.area==="inicio"&&!welcomed.current&&ctx.prefs.dialogue){
        welcomed.current=true;
        let seen=false;
        try{seen=localStorage.getItem("portfolio.julie.welcomed")==="true";}catch{}
        if(!seen&&clicks.current.count===0){
          react(sections.inicio,false,false,false,true);
          try{localStorage.setItem("portfolio.julie.welcomed","true");}catch{}
          return;
        }
      }
      if(now-lastInput.current<17000)return;
      lastInput.current=now;
      const index=idleIndex.current++;
      const night=document.documentElement.dataset.theme==="night";
      react(night ? {pose:index%2?"coding":"relaxing",line:index%2?"Programar de madrugada é meu habitat natural.":"Essa Lua tem um sorriso suspeito…"} : idleReaction(index,ctx.period));
    }
    locate();activity();
    const clockTimer=setInterval(clock,15000),idleTimer=setInterval(tick,1200);
    window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",schedule);
    window.addEventListener("pointermove",activity,{passive:true});window.addEventListener("keydown",activity);
    window.addEventListener("portfolio:sun",sun);
    // Reações às transições de tema
    const stage=(e:Event)=>{
      const st=(e as CustomEvent<string>).detail;
      if(st==="fall")react({pose:"surprised",line:"Uau! De onde veio essa esfera?!"},true,false);
      if(st==="impact")react({pose:"pointing",line:"Olha as ondas roxas se espalhando!"},true,false);
      if(st==="ascend")react({pose:"thinking",line:"Uma escada no meio das nuvens…"},true,false);
      if(st==="dawn")react({pose:"celebrating",line:"Bom dia! O Sol voltou."},true,false);
    };
    // Rádio JULIO FM: fones, dança, comentários, descanso e visita ao toca-discos
    const html=document.documentElement;
    let moveTimer=0;
    const moveFor=(cls:string,ms:number)=>{html.classList.remove("radio-nod","radio-groove");html.classList.add(cls);clearTimeout(moveTimer);moveTimer=window.setTimeout(()=>html.classList.remove(cls),ms);};
    const radio=(e:Event)=>{
      const d=(e as CustomEvent<{state:string;kind?:string;title:string;artist:string;theme:string}>).detail;
      if(!d)return;
      if(d.state==="pause"){html.classList.remove("radio-headphones","radio-nod","radio-groove");visitUntil=0;schedule();return;}
      const night=d.theme==="night";
      if(!d.kind){
        html.classList.add("radio-headphones");
        react({pose:"shaka",line:night?`Currents Radio no ar! ${d.title} de madrugada é outra coisa.`:`Ascension Radio no ar! Bora subir essa escada com ${d.artist}.`},true,false);
        moveFor("radio-nod",6000);
        return;
      }
      if(d.kind==="nod")moveFor("radio-nod",7000);
      if(d.kind==="dance"){moveFor("radio-groove",6500);react({pose:"celebrating",line:"Ninguém tá vendo… né?"},false,false);}
      if(d.kind==="comment")react(night?{pose:"talking",line:"Esse baixo do Tame Impala é hipnótico, visse?"}:{pose:"pointing",line:"Essa batida combina com as nuvens lá fora."},false,false);
      if(d.kind==="rest")react({pose:"relaxing",line:"Vou só descansar um pouquinho ouvindo…"},false,false);
      if(d.kind==="visit"&&live.current.prefs.mode!=="hidden"){
        visitUntil=performance.now()+8000;schedule();
        window.setTimeout(()=>react({pose:"pointing",line:"Deixa eu ver esse vinil de perto!"},true,false),500);
        window.setTimeout(schedule,8200);
      }
    };
    window.addEventListener("portfolio:radio",radio);
    window.addEventListener("portfolio:currents-stage",stage);document.addEventListener("visibilitychange",refresh);
    return ()=>{
      window.removeEventListener("portfolio:currents-stage",stage);window.removeEventListener("portfolio:radio",radio);clearTimeout(moveTimer);
      document.removeEventListener("click",navClick);clearTimeout(arrivalTimer.current);
      portrait?.removeEventListener("click",onPortrait);
      signals.forEach(name=>document.removeEventListener(name,signal));
      cancelAnimationFrame(frame);clearInterval(clockTimer);clearInterval(idleTimer);clearTimeout(reset.current);
      media.removeEventListener("change",syncMotion);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",schedule);
      window.removeEventListener("pointermove",activity);window.removeEventListener("keydown",activity);
      window.removeEventListener("portfolio:sun",sun);document.removeEventListener("visibilitychange",refresh);
    };
  },[react]);
  useLayoutEffect(()=>{
    const from=walkFrom.current, el=sceneRef.current;
    walkFrom.current=null;
    if(!from||!el||!el.animate)return;
    const to=el.getBoundingClientRect();
    const dx=from.left-to.left, dy=from.top-to.top, dist=Math.hypot(dx,dy);
    if(dist<4)return;
    const duration=460;
    const steps=6;
    // Passinhos: avança com pequenos pulos até o destino.
    const frames=Array.from({length:steps+1},(_,i)=>{
      const k=i/steps, e=k<.5?2*k*k:1-((-2*k+2)**2)/2;
      const hop=i===0||i===steps?0:-Math.abs(Math.sin(i*Math.PI/2))*8;
      return {transform:`translate(${Math.sign(dx)*Math.min(Math.abs(dx),9)*(1-e)}px,${hop}px)`};
    });
    el.animate(frames,{duration,easing:"linear"});
  },[slot]);
  const visited=useRef("");
  useEffect(()=>{
    if(!visible||!slot||prefs.mode==="hidden"||visited.current===area)return;
    const timer=window.setTimeout(()=>{
      if(performance.now()<busy.current||reading.current)return;
      visited.current=area;
      if(area!=="inicio")react(sections[area],false,false);
    },650);
    return ()=>clearTimeout(timer);
  },[area,visible,slot,prefs.mode,period,act,react]);
  function save(next:Prefs){setPrefs(next);try{localStorage.setItem(key,JSON.stringify(next));}catch{/* session only */}}
  function click(){
    const now=performance.now();lastInput.current=now;
    if(now<lock.current)return;
    const count=now-clicks.current.time<3600?clicks.current.count+1:1;
    clicks.current={time:now,count};
    const firstProject=projects[0];
    const reaction=count===1&&area==="projetos"&&firstProject
      ? {pose:"pointing" as const,line:`${firstProject.name} · ${firstProject.summary} A seta abre o código, visse?`}
      : count===1&&area==="projetos" ? {pose:"thinking" as const,line:"Oxe, esse eu ainda não descobri."}
      : directReaction(count,period,area);
    react(reaction,true);
    if(count>=6)lock.current=now+4400;
  }
  useEffect(()=>{
    if(open&&!dialog.current?.open)dialog.current?.showModal();
  },[open]);
  if(prefs.mode==="hidden" && !open && typeof document!=="undefined"){
    const home=document.getElementById("julie");
    return home?createPortal(<button data-julie className={styles.restore} onClick={()=>save({...prefs,mode:"mini"})}>Mostrar Soph</button>,home):null;
  }
  if(!slot)return null;
  const pose=act?.pose||arrival||(theme==="night"&&area==="inicio"?"relaxing":naturalPose(area,period));
  return createPortal(<div ref={sceneRef} key={glitch} className={styles.scene} style={{visibility:visible||open?"visible":"hidden"}} data-julie data-mode={prefs.mode} data-area={area} data-facing={facing} data-tired={slot.hasAttribute("data-julie-sun")||undefined} data-glitch={glitch>0||undefined}>
    {prefs.mode==="hidden"?<button className={styles.restore} onClick={()=>save({...prefs,mode:"mini"})}>Mostrar Soph</button>:<>
      <button type="button" className={styles.actor} onClick={click} aria-label="Interagir com Soph">
        <JulieRig pose={pose} moving={visible&&prefs.animation&&!reduced&&!open} speaking={!!act?.line} target={targets[area]||"#inicio .btn-primary"}/>
        <GlitchBurst trigger={glitch}/>
      </button>
      <div className={styles.bubbleSpace}>
        <div className={styles.bubble} data-speaking={!!act?.line} aria-live="polite" aria-atomic="true">
          {act?.line&&<><b>Soph</b><span>{act.line}</span></>}
        </div>
        <button ref={settings} className={styles.settings} aria-label="Preferências da Soph" onClick={()=>setOpen(true)}><Settings2 size={14}/> Soph</button>
      </div>
    </>}
    {open&&<dialog ref={dialog} className={styles.dialog} aria-label="Preferências da Soph" onClose={()=>{setOpen(false);settings.current?.focus();}}>
      <div className={styles.dialogTitle}><strong>Soph</strong><button aria-label="Fechar preferências" onClick={()=>dialog.current?.close()}><X size={18}/></button></div>
      <label><input type="checkbox" checked={prefs.animation} onChange={e=>save({...prefs,animation:e.target.checked})}/> Animar personagem</label>
      <label><input type="checkbox" checked={prefs.dialogue} onChange={e=>{save({...prefs,dialogue:e.target.checked});if(!e.target.checked)setAct(null);}}/> Falas automáticas</label>
      <nav className="mb-3 flex flex-wrap gap-3 text-sm underline" aria-label="Atalhos da Soph">
        <a href="#projetos" onClick={()=>dialog.current?.close()}>Projetos</a>
        <a href="#experiencia" onClick={()=>dialog.current?.close()}>Currículo</a>
        <a href={whatsappLink}>WhatsApp</a>
        <a href={`mailto:${profile.email}`}>E-mail</a>
      </nav>
      <details className="text-sm">
        <summary>Apresentação do Júlio</summary>
        <p className="my-2">{introduction}</p>
        <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(introduction);setCopyStatus("Copiado!");}catch{setCopyStatus("Oxe, selecione o texto para copiar.");}}}>Copiar apresentação</button>
        <span role="status" className="ml-2">{copyStatus}</span>
      </details>
      <div className={styles.actions}>
        <button onClick={()=>{save({...prefs,mode:prefs.mode==="full"?"mini":"full"});dialog.current?.close();}}>{prefs.mode==="full"?"Minimizar":"Ampliar"}</button>
        <button onClick={()=>{save({...prefs,mode:"hidden"});dialog.current?.close();}}>Ocultar</button>
      </div>
    </dialog>}
  </div>,slot);
}
