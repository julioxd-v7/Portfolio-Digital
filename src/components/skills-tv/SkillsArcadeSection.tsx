"use client";
import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/data/hero";
import { useSkillCarousel } from "@/hooks/useSkillCarousel";
import { SkillScreen } from "./SkillScreen";
import { GameController } from "./GameController";
import styles from "./arcade.module.css";

export default function SkillsArcadeSection() {
 const { index, go, select } = useSkillCarousel(skillGroups.length);
 const [menu,setMenu] = useState(false);
 const [playing,setPlaying] = useState(false);
 const touch = useRef<{x:number;y:number}|null>(null);
 function navigate(direction:number){setPlaying(false);setMenu(false);go(direction);}
 function choose(i:number){setPlaying(false);setMenu(false);select(i);}
 useEffect(()=>{
   if(!playing || menu) return;
   const interval=window.setInterval(()=>{if(!document.hidden)go(1)},6500);
   return ()=>window.clearInterval(interval);
 },[playing,menu,go]);
 return <section className={styles.arcade} id="tecnologias" aria-label="Competências técnicas: TV interativa" tabIndex={0}
   onKeyDown={e=>{
     if(e.altKey||e.ctrlKey||e.metaKey) return;
     if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();navigate(e.key==="ArrowLeft"?-1:1)}
     if(e.target===e.currentTarget && (e.key==="Enter"||e.key===" ")){e.preventDefault();navigate(1)}
     if(e.key==="Escape"){setMenu(false);setPlaying(false)}
   }}>
   <div className={styles.topLabel}><span>COMPETÊNCIAS / ARCADE</span><span>JV–06</span></div>
   <div className={styles.tv}>
    <div className={styles.tvTop}><span>JVISION</span><span>COLOR MONITOR • CRT 01</span></div>
    <div className={styles.bezel} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
      onTouchEnd={e=>{const p=touch.current;touch.current=null;if(!p)return;const dx=e.changedTouches[0].clientX-p.x,dy=e.changedTouches[0].clientY-p.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)navigate(dx<0?1:-1)}}
      onTouchCancel={()=>{touch.current=null}}>
      <SkillScreen group={skillGroups[index]} index={index} total={skillGroups.length} menu={menu} groups={skillGroups} onSelect={choose}/>
    </div>
    <div className={styles.tvBottom}>
      <div className={styles.speaker} aria-hidden="true"/>
      <div className={styles.indicators} aria-label="Escolher categoria">{skillGroups.map((g,i)=><button key={g.title} type="button" title={g.title} aria-label={g.title} aria-current={i===index?"true":undefined} onClick={()=>choose(i)}/>)}</div>
      <span className={styles.power}><i/> ON</span>
    </div>
   </div>
   <div className={styles.desk}>
    <svg className={styles.cable} viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M316 0 C365 20 390 49 350 66 S194 25 192 100" fill="none" stroke="#202a31" strokeWidth="5"/><path d="M316 0 C365 20 390 49 350 66 S194 25 192 100" fill="none" stroke="#64737a" strokeWidth="1"/></svg>
    <div className={styles.console} aria-hidden="true"><div className={styles.cartridge}/><div className={styles.consoleDetail}><span>JV SYSTEM</span><i/></div></div>
    <GameController onGo={navigate} onMenu={()=>{setPlaying(false);setMenu(m=>!m)}} menu={menu} playing={playing} onStart={()=>{setMenu(false);setPlaying(p=>!p)}}/>
   </div>
   <p className={styles.hint}>Use o controle, as setas do teclado ou deslize a tela.</p>
 </section>;
}
