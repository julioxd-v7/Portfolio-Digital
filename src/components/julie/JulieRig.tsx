"use client";
import { useEffect, useRef, useState } from "react";
import { art, type Pose } from "./behavior";
import { useTheme } from "../theme";
import { createRig } from "./rig";
import styles from "./julie.module.css";

const dims: Record<string,[number,number]> = {
  idle:[294,530], annoyed:[294,530], talk:[295,531], code:[333,459],
  "point-body":[334,533], call:[278,527], rest:[331,465], surprise:[274,472],
  "surf-sign":[295,531], think:[307,466], win:[310,494],
};

export default function JulieRig({pose, moving, speaking, target}:{pose:Pose;moving:boolean;speaking:boolean;target:string}) {
  const theme=useTheme();
  const url=(key:string)=>`/assets/julie/${theme==="day"?"day/":""}${key}.webp?v=3`;
  const canvas=useRef<HTMLCanvasElement>(null);
  const image=useRef<HTMLImageElement>(null);
  const arm=useRef<HTMLImageElement>(null);
  const body=useRef<HTMLSpanElement>(null);
  const engine=useRef<ReturnType<typeof createRig>>(null);
  const [loaded,setLoaded]=useState("");
  const [old,setOld]=useState<Pose|null>(null);
  const previous=useRef(pose);
  const voice=useRef(speaking);
  voice.current=speaking;
  useEffect(()=>{
    if(previous.current===pose) return;
    setOld(previous.current);previous.current=pose;
    const timer=window.setTimeout(()=>setOld(null),280);
    return ()=>clearTimeout(timer);
  },[pose]);
  useEffect(()=>()=>{engine.current?.dispose();engine.current=null;},[]);
  useEffect(()=>{
    const el=image.current, surface=canvas.current;
    if(!el||!surface||!moving) return;
    engine.current ??= createRig(surface);
    const rig=engine.current;
    if(!rig) return;
    let frame=0, last=-100, start=performance.now(), blinkAt=2+Math.random()*2;
    let x=0,y=0,tx=0,ty=0;
    const look=(e:PointerEvent)=>{
      if(e.pointerType==="touch")return;
      const r=surface.getBoundingClientRect();
      tx=Math.tanh((e.clientX-r.left-r.width/2)/230);ty=Math.tanh((e.clientY-r.top-r.height/4)/180);
    };
    function draw(now:number){
      frame=requestAnimationFrame(draw);
      if(now-last<40)return;
      last=now;
      const t=(now-start)/1000;
      if(t>blinkAt+.19)blinkAt=t+2.8+Math.random()*3.6;
      const blink=Math.max(0,1-Math.abs(t-blinkAt)/.13);
      x+=(tx-x)*.16;y+=(ty-y)*.16;
      rig!.draw(t,x,y,blink,voice.current || pose==="talking" || pose==="explaining");
    }
    function begin(){
      cancelAnimationFrame(frame);
      rig!.load(el!,pose);draw(performance.now());setLoaded(pose);
    }
    if(el.complete&&el.naturalWidth)begin();
    el.addEventListener("load",begin);window.addEventListener("pointermove",look,{passive:true});
    return ()=>{cancelAnimationFrame(frame);el.removeEventListener("load",begin);window.removeEventListener("pointermove",look);setLoaded("");};
  },[pose,moving,theme]);
  useEffect(()=>{
    if(pose!=="pointing")return;
    function aim(){
      const dest=document.querySelector(target)?.getBoundingClientRect();
      const r=body.current?.getBoundingClientRect();
      if(!dest||!r||!arm.current||!body.current)return;
      const dx=dest.left+dest.width/2-r.left-r.width/2, dy=dest.top+dest.height/2-r.top-r.height*.31;
      body.current.style.scale=dx<0?"-1 1":"1 1";
      arm.current.style.rotate=`${Math.atan2(dy,Math.abs(dx))*180/Math.PI+20}deg`;
    }
    aim();window.addEventListener("resize",aim);window.addEventListener("scroll",aim,{passive:true});
    return ()=>{window.removeEventListener("resize",aim);window.removeEventListener("scroll",aim);if(body.current)body.current.style.scale="";};
  },[pose,target]);
  function size(p:Pose){ const [w,h]=dims[art[p]];return {height:`${h/520*100}%`,aspectRatio:`${w}/${h}`}; }
  return <span className={styles.rig} data-pose={pose} data-moving={moving}>
    {old&&moving&&old!==pose&&<span className={styles.ghost} style={size(old)}><img alt="" src={url(old==="pointing"?"point":art[old])}/></span>}
    <span ref={body} className={styles.body} data-enter={!!old&&moving} style={size(pose)}>
      <img ref={image} alt="" src={url(art[pose])} style={{opacity:moving&&loaded===pose?0:1}}/>
      <canvas aria-hidden ref={canvas} style={{opacity:moving&&loaded===pose?1:0}}/>
      {pose==="pointing"&&<img ref={arm} className={styles.arm} src={url("point-arm")} alt=""/>}
    </span>
  </span>;
}
