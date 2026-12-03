"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Settings2, X } from "lucide-react";
import { periodAt, type SunPeriod } from "../sun/sunAnimation";
import { type Pose, autoGap, categoryAt, spontaneousLine, directReaction, greetings, idleReaction, naturalPose, reactionAllowed, sections, type Area, type Reaction } from "./behavior";
import JulieRig from "./JulieRig";
import styles from "./julie.module.css";

type Prefs={mode:"full"|"mini"|"hidden"; animation:boolean; dialogue:boolean};
const defaults:Prefs={mode:"full",animation:true,dialogue:true};
const key="portfolio.julie.preferences";
const targets:Partial<Record<Area,string>>={inicio:"#inicio .btn-primary",tecnologias:"#inicio h3",mar:".sunny-ship",projetos:"#projetos li a",contato:"#contato a"};

export default function JulieMascot(){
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
  const reading=useRef(false), directAct=useRef(false), nextSpeech=useRef(autoGap);
  const recent=useRef({category:"",line:""});
  const dialog=useRef<HTMLDialogElement>(null);
  const settings=useRef<HTMLButtonElement>(null);
  const busy=useRef(0), lastSpeech=useRef(-Infinity), lastInput=useRef(0), lock=useRef(0);
  const clicks=useRef({time:0,count:0}), idleIndex=useRef(0), reset=useRef(0);
  const area=(slot?.dataset.julieSlot || "inicio") as Area;
  const live=useRef({area,visible,prefs,period,open});
  live.current={area,visible,prefs,period,open};
  const react=useCallback((action:Reaction,direct=false,notify=true,nearPortrait=false)=>{
    const now=performance.now(),ctx=live.current;
    if((!ctx.visible&&!nearPortrait)||ctx.open||ctx.prefs.mode==="hidden"||!reactionAllowed(now,busy.current,direct))return;
    if(!direct&&reading.current)return;
    directAct.current=direct;
    const category=categoryAt(Math.random()*100);
    const candidate=spontaneousLine(category,ctx.area,action);
    const canSpeak=ctx.prefs.dialogue && now>=nextSpeech.current && category!==recent.current.category && candidate!==recent.current.line;
    const line=direct?action.line:canSpeak?candidate:"";
    if(line){nextSpeech.current=now+autoGap*(1+Math.random());recent.current={category,line};}
    if(line)lastSpeech.current=now;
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
      const next=periodAt(new Date().getHours());
      if(previous===next)return;
      setPeriod(next);
      if(next==="morning" && previous==="sleeping")react({pose:"wakingUp",line:"Olha quem resolveu aparecer!"},false,false);
      previous=next;
    }
    clock();
    const nodes=Array.from(document.querySelectorAll<HTMLElement>("[data-julie-slot]"));
    let frame=0, current:HTMLElement|null=null, nextMove=0, quietUntil=0, lastY=scrollY, lastScrollAt=0;
    // Motivo para teletransportar: a pessoa navegou (menu, link interno ou rolagem para outra seção).
    let navTarget="";
    const arrivals:Pose[]=["surprised","pointing","shaka","explaining","calling","celebrating"];
    function teleport(to:HTMLElement){
      const from=current;
      current=to;setSlot(to);
      if(!from)return;
      const r=to.getBoundingClientRect();
      // Olha para o centro da página: do lado direito vira para a esquerda, e vice-versa.
      setFacing((r.left+r.right)/2>innerWidth/2?"left":"right");
      setArrival(arrivals[arrivalIndex.current++%arrivals.length]);
      clearTimeout(arrivalTimer.current);
      arrivalTimer.current=window.setTimeout(()=>setArrival(null),2600);
      if(!media.matches)setGlitch(g=>g+1);
    }
    function navClick(e:MouseEvent){
      const a=(e.target as Element|null)?.closest?.("a[href^='#']");
      if(!a||a.closest("[data-julie]"))return;
      navTarget=(a.getAttribute("href")||"").slice(1);
      window.setTimeout(schedule,500);window.setTimeout(schedule,1100);
    }
    document.addEventListener("click",navClick);
    const protectedSelector="header,main h1,main h2,main h3,main p,main a,main button,main form,main img[alt]:not([alt='']),#inicio .grain";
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
      if(!nodes.length)return;
      const now=performance.now(), silent=attention();
      reading.current=silent;
      if(silent&&!directAct.current&&busy.current){clearTimeout(reset.current);busy.current=0;setAct(null);}
      const obstacles=Array.from(document.querySelectorAll(protectedSelector)).filter(outsideJulie).map(el=>el.getBoundingClientRect()).filter(r=>r.width>2&&r.height>2);
      function safe(node:HTMLElement){
        const r=node.getBoundingClientRect();
        return r.left>=0&&r.right<=innerWidth+1&&r.top>=66&&r.top+Math.min(r.height,96)<=innerHeight+1&&
          !obstacles.some(o=>o.left<r.right-1&&o.right>r.left+1&&o.top<r.bottom-1&&o.bottom>r.top+1);
      }
      const portraitSlot=nearPortrait?nodes.find(node=>node.hasAttribute("data-julie-profile")&&safe(node)):undefined;
      if(portraitSlot&&!live.current.open&&live.current.prefs.mode!=="hidden"){
        if(current!==portraitSlot)teleport(portraitSlot);setVisible(true);
        nextMove=now+6500;
        react({pose:"surprised",line:"Oi! Tô aqui pertinho."},true,false,true);
        return;
      }
      // Sem passeios aleatórios: só muda de lugar quando há navegação.
      const inTarget=(n:HTMLElement)=>!!navTarget&&!!n.closest(`#${CSS.escape(navTarget)}`);
      const roaming=!!navTarget&&!!current&&!inTarget(current)&&!media.matches&&live.current.prefs.animation;
      let best=current||nodes[0],distance=Infinity;
      for(const node of nodes){
        const r=node.getBoundingClientRect();
        if(!r.height||!safe(node)||(roaming&&node===current))continue;
        const score=!current&&node.id==="julie" ? -1 : Math.abs((r.top+r.bottom)/2-innerHeight*.53)-(inTarget(node)?10000:0);
        if(score<distance){distance=score;best=node;}
      }
      if(!live.current.open && (!current || !safe(current) || roaming) && best!==current && distance<Infinity){
        teleport(best);nextMove=now+4500;
        if(inTarget(best))navTarget="";
      }
      const r=current?.getBoundingClientRect();
      setVisible(!document.hidden && (live.current.open||!!(r&&current&&safe(current))));
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>locate());};
    function activity(){lastInput.current=performance.now();}
    function scroll(){
      const now=performance.now(),delta=Math.abs(scrollY-lastY);
      if(delta>0 && delta<65 && now-lastScrollAt<350)quietUntil=now+4500;
      lastY=scrollY;lastScrollAt=now;activity();schedule();
    }
    function signal(e:Event){
      const el=e.target instanceof Element?e.target:null;
      if(el?.closest("[data-julie]"))return;
      if(e.type==="keydown"||el?.closest(attentionSelector))quietUntil=performance.now()+5500;
      schedule();
    }
    const portrait=document.querySelector("[data-profile-portrait]");
    const onPortrait=()=>locate(true);
    portrait?.addEventListener("pointerenter",onPortrait);
    portrait?.addEventListener("click",onPortrait);
    const signals=["focusin","focusout","selectionchange","pointerover","pointerout","keydown","input"];
    signals.forEach(name=>document.addEventListener(name,signal));
    const refresh=()=>{clock();schedule();};
    const sun=(e:Event)=>{
      const expr=(e as CustomEvent).detail?.expression;
      if(expr==="laugh"||expr==="wideLaugh")react({pose:"annoyed",line:"Lá vem ele de novo…"},false,false);
      if(expr==="grumble"&&document.querySelector('[data-period="sleeping"]'))react({pose:"relaxing",line:"Shhh… finalmente ele ficou quieto."},false,false);
    };
    const spider=()=>{
      if(live.current.area==="certificados")react({pose:"surprised",line:"Você viu aquela teia?"},false,false);
    };
    window.addEventListener("portfolio:certificate-spider",spider);
    function tick(){
      locate();
      const now=performance.now(),ctx=live.current;
      if(!ctx.visible||ctx.open||reading.current||now-lastInput.current<17000||now<busy.current)return;
      lastInput.current=now;
      react(idleReaction(idleIndex.current++,ctx.period));
    }
    locate();activity();
    const clockTimer=setInterval(clock,15000),idleTimer=setInterval(tick,1200);
    window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",schedule);
    window.addEventListener("pointermove",activity,{passive:true});window.addEventListener("keydown",activity);
    window.addEventListener("portfolio:sun",sun);document.addEventListener("visibilitychange",refresh);
    return ()=>{
      window.removeEventListener("portfolio:certificate-spider",spider);
      document.removeEventListener("click",navClick);clearTimeout(arrivalTimer.current);
      portrait?.removeEventListener("pointerenter",onPortrait);
      portrait?.removeEventListener("click",onPortrait);
      signals.forEach(name=>document.removeEventListener(name,signal));
      cancelAnimationFrame(frame);clearInterval(clockTimer);clearInterval(idleTimer);clearTimeout(reset.current);
      media.removeEventListener("change",syncMotion);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",schedule);
      window.removeEventListener("pointermove",activity);window.removeEventListener("keydown",activity);
      window.removeEventListener("portfolio:sun",sun);document.removeEventListener("visibilitychange",refresh);
    };
  },[react]);
  const visited=useRef("");
  useEffect(()=>{
    if(!visible||!slot||prefs.mode==="hidden"||visited.current===area)return;
    const timer=window.setTimeout(()=>{
      if(performance.now()<busy.current)return;
      visited.current=area;
      react(area==="inicio"?greetings[period]:sections[area]);
    },650);
    return ()=>clearTimeout(timer);
  },[area,visible,slot,prefs.mode,period,act,react]);
  function save(next:Prefs){setPrefs(next);try{localStorage.setItem(key,JSON.stringify(next));}catch{/* session only */}}
  function click(){
    const now=performance.now();lastInput.current=now;
    if(now<lock.current)return;
    const count=now-clicks.current.time<3600?clicks.current.count+1:1;
    clicks.current={time:now,count};
    react(directReaction(count,period,area),true);
    if(count>=6)lock.current=now+4400;
  }
  useEffect(()=>{
    if(open&&!dialog.current?.open)dialog.current?.showModal();
  },[open]);
  if(prefs.mode==="hidden" && !open && typeof document!=="undefined"){
    const home=document.getElementById("julie");
    return home?createPortal(<button data-julie className={styles.restore} onClick={()=>save({...prefs,mode:"mini"})}>Mostrar Julie</button>,home):null;
  }
  if(!slot)return null;
  const pose=act?.pose||arrival||naturalPose(area,period);
  return createPortal(<div key={glitch} className={styles.scene} style={{visibility:visible||open?"visible":"hidden"}} data-julie data-mode={prefs.mode} data-area={area} data-facing={facing} data-glitch={glitch>0||undefined}>
    {prefs.mode==="hidden"?<button className={styles.restore} onClick={()=>save({...prefs,mode:"mini"})}>Mostrar Julie</button>:<>
      <button type="button" className={styles.actor} onClick={click} aria-label="Interagir com Julie">
        <JulieRig pose={pose} moving={visible&&prefs.animation&&!reduced&&!open} speaking={!!act?.line} target={targets[area]||"#inicio .btn-primary"}/>
      </button>
      <div className={styles.bubbleSpace}>
        <div className={styles.bubble} data-speaking={!!act?.line} aria-live="polite" aria-atomic="true">
          {act?.line&&<><b>Julie</b><span>{act.line}</span></>}
        </div>
        <button ref={settings} className={styles.settings} aria-label="Preferências da Julie" onClick={()=>setOpen(true)}><Settings2 size={14}/> Julie</button>
      </div>
    </>}
    {open&&<dialog ref={dialog} className={styles.dialog} aria-label="Preferências da Julie" onClose={()=>{setOpen(false);settings.current?.focus();}}>
      <div className={styles.dialogTitle}><strong>Julie</strong><button aria-label="Fechar preferências" onClick={()=>dialog.current?.close()}><X size={18}/></button></div>
      <label><input type="checkbox" checked={prefs.animation} onChange={e=>save({...prefs,animation:e.target.checked})}/> Animar personagem</label>
      <label><input type="checkbox" checked={prefs.dialogue} onChange={e=>{save({...prefs,dialogue:e.target.checked});if(!e.target.checked)setAct(null);}}/> Falas automáticas</label>
      <div className={styles.actions}>
        <button onClick={()=>{save({...prefs,mode:prefs.mode==="full"?"mini":"full"});dialog.current?.close();}}>{prefs.mode==="full"?"Minimizar":"Ampliar"}</button>
        <button onClick={()=>{save({...prefs,mode:"hidden"});dialog.current?.close();}}>Ocultar</button>
      </div>
    </dialog>}
  </div>,slot);
}
