"use client";
import { useEffect, useRef, useState } from "react";

const directions = [
  {key:"ArrowLeft", label:"Esquerda", glyph:"←", dx:-1, dy:0, angle:180},
  {key:"ArrowUp", label:"Cima", glyph:"↑", dx:0, dy:-1, angle:270},
  {key:"ArrowDown", label:"Baixo", glyph:"↓", dx:0, dy:1, angle:90},
  {key:"ArrowRight", label:"Direita", glyph:"→", dx:1, dy:0, angle:0}
];
const historyKey = "portfolio.soph.crystals.v1";
const crystals = [23, 118, 49, 140, 76];
const cols = 16, rows = 10;
const center = (cell:number) => ({x:(cell%cols)*20+10,y:Math.floor(cell/cols)*20+10});
const start = () => ({body:[85,84,83,82,66,65], found:0, heading:3, status:"ready"});
type Game = ReturnType<typeof start>;

function advance(game:Game, heading:number):Game {
  const {dx,dy} = directions[heading];
  const x = game.body[0]%cols+dx, y=Math.floor(game.body[0]/cols)+dy;
  const next=y*cols+x;
  const eats=next===crystals[game.found];
  const occupied=eats?game.body:game.body.slice(0,-1);
  if(x<0||x>=cols||y<0||y>=rows||occupied.includes(next)) return {...game,status:"lost"};
  const found=game.found+Number(eats);
  return {body:[next,...occupied],heading,found,status:found===crystals.length?"won":"playing"};
}

export default function Notebook({points}:{points:string[]}) {
  const [game,setGame]=useState(start);
  const [history, setHistory] = useState<number[]>([]);
  const [historyReady, setHistoryReady] = useState(false);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(historyKey) || "[]");
      if (Array.isArray(saved)) {
        setHistory([...new Set(saved.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < points.length))]);
      }
    } catch {}
    setHistoryReady(true);
  }, [points.length]);
  useEffect(() => {
    if (!game.found) return;
    setHistory(previous => {
      const next = [...new Set([...previous, ...Array.from({ length: game.found }, (_, i) => i)])];
      return next.length === previous.length ? previous : next;
    });
  }, [game.found]);
  useEffect(() => {
    if (!historyReady) return;
    try { localStorage.setItem(historyKey, JSON.stringify(history)); } catch {}
  }, [history, historyReady]);
  const turn=useRef(3);
  const screen=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(game.status!=="playing") return;
    const timer=setInterval(()=>setGame(old=>old.status==="playing"?advance(old,turn.current):old),650);
    const pause=()=>setGame(old=>old.status==="playing"?{...old,status:"paused"}:old);
    const visibility=()=>{if(document.hidden)pause()};
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()});
    if(screen.current)observer.observe(screen.current);
    document.addEventListener("visibilitychange",visibility);
    return ()=>{clearInterval(timer);observer.disconnect();document.removeEventListener("visibilitychange",visibility)};
  },[game.status]);
  function steer(index:number){
    const a=directions[index], b=directions[game.heading];
    if(a.dx+b.dx===0&&a.dy+b.dy===0)return;
    turn.current=index;
    if(game.status==="ready")setGame(old=>({...old,status:"playing"}));
  }
  function toggle(){
    if(game.status==="lost"||game.status==="won"){turn.current=3;setGame({...start(),status:"playing"})}
    else setGame(old=>({...old,status:old.status==="playing"?"paused":"playing"}));
    screen.current?.focus({preventScroll:true});
  }
  const head=center(game.body[0]), tail=center(game.body[game.body.length-1]);
  const nearTail=center(game.body[game.body.length-2]);
  const gem=center(crystals[Math.min(game.found,crystals.length-1)]);
  const path=game.body.slice(0,-1).map((cell,i)=>{const p=center(cell);return (i?"L":"M")+p.x+" "+p.y}).join(" ");
  const tailAngle=Math.atan2(tail.y-nearTail.y,tail.x-nearTail.x)*180/Math.PI;
  return <div className="notebook-shell"><div className="notebook-glass serpent-shell" ref={screen} tabIndex={0} aria-label="Jogo da cobrinha" onKeyDown={e=>{
    const index=directions.findIndex(d=>d.key===e.key);
    if(index>=0){e.preventDefault();steer(index)}
    if(e.key===" "&&e.target===e.currentTarget){e.preventDefault();toggle()}
  }}>
    <div><h3>Trilha da Soph</h3><p>Guie a cobra até os cristais. Cada um revela uma parte da minha trajetória.</p>
    <svg className="serpent-field" viewBox="0 0 320 200" role="img" aria-label={`Tabuleiro da cobrinha, ${game.found} de cinco cristais`}>
      <defs><pattern id="trail-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#486269"/></pattern></defs>
      <rect width="320" height="200" fill="#0b2029"/><rect width="320" height="200" fill="url(#trail-grid)"/>
      {game.status!=="won"&&<g transform={`translate(${gem.x} ${gem.y})`}><circle r="9" fill="#ffc464" opacity=".13"/><path d="M0 -8 6 -1 0 8 -6 -1Z" fill="#ffba55"/><path d="M0 -8 0 8 -6 -1Z" fill="#ffe2a1"/></g>}
      <g transform={`translate(${nearTail.x} ${nearTail.y}) rotate(${tailAngle})`}><path d="M-1 -6 Q9 -6 21 1 Q9 5 -1 6Z" fill="#51c99c"/></g>
      <path d={path} fill="none" stroke="#112e33" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round"/>
      <path d={path} fill="none" stroke="#62dfa4" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round"/>
      <path d={path} fill="none" stroke="#24896c" strokeWidth="5" strokeDasharray="2 8" strokeLinejoin="round"/>
      <g transform={`translate(${head.x} ${head.y}) rotate(${directions[game.heading].angle})`}>
        <path d="M6 0h5l3 -2m-3 2 3 2" fill="none" stroke="#ff8197" strokeWidth="1.5"/>
        <path d="M-8 -5Q-3 -10 5 -7Q11 -4 10 1Q9 7 2 8Q-6 8 -8 4Z" fill="#a3f5bb"/>
        {[-4,4].map(y=><g key={y}><circle cx="3" cy={y} r="2.4" fill="#efffe7"/><circle cx="4" cy={y} r="1.4" fill="#102e33"/></g>)}
      </g>
    </svg>
    <div className="snake-pad">{directions.map((d,i)=><button key={d.key} aria-label={d.label} onClick={()=>steer(i)}>{d.glyph}</button>)}</div></div>
    <div><strong aria-live="polite">Descobertas {game.found}/{points.length}</strong>
      <p role="status">{({ready:"Use as setas ou os botões para dirigir.",paused:"Jogo pausado.",lost:"Fim da rodada. A cobra bateu!",won:"Você encontrou todos os cristais!"} as Record<string,string>)[game.status]}</p>
      <button className="serpent-start" onClick={toggle}>{game.status==="playing"?"Pausar":game.status==="paused"?"Continuar":game.status==="ready"?"Jogar":"Jogar de novo"}</button>
      <div className="mt-4">
        <strong>Histórico de descobertas · {history.length}/{points.length}</strong>
        {history.length === 0 && <p>Os tópicos coletados ficam guardados aqui.</p>}
        <ul aria-live="polite">{history.map(i => <li key={i}>✓ {points[i]}</li>)}</ul>
      </div>
      <details><summary>Ler todos os tópicos</summary><ul>{points.map(point=><li key={point}>{point}</li>)}</ul></details>
    </div></div><div className="notebook-base" aria-hidden="true"/></div>;
}
