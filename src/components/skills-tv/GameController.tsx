import styles from "./arcade.module.css";
type Props = { onGo: (direction: number)=>void; onMenu:()=>void; menu:boolean; onStart:()=>void; playing:boolean };
export function GameController({onGo,onMenu,menu,onStart,playing}:Props) {
 return <div className={styles.controller} aria-label="Controle de videogame">
   <div className={styles.dpad}>
     <button type="button" aria-label="Categoria anterior" onClick={()=>onGo(-1)}>◀</button><span aria-hidden="true" className={styles.dpadCenter}/><button type="button" aria-label="Próxima categoria" onClick={()=>onGo(1)}>▶</button>
   </div>
   <div className={styles.middle}><span>JV • 01</span><div className={styles.systemButtons}>
     <div><button type="button" aria-label="Selecionar categoria" aria-expanded={menu} onClick={onMenu}/><small>SELECT</small></div>
     <div><button type="button" aria-label={playing?"Pausar apresentação":"Iniciar apresentação automática"} aria-pressed={playing} onClick={onStart}/><small>{playing?"PAUSE":"START"}</small></div>
   </div></div>
   <div className={styles.actionButtons}><button type="button" aria-label="B: categoria anterior" onClick={()=>onGo(-1)}>B</button><button type="button" aria-label="A: próxima categoria" onClick={()=>onGo(1)}>A</button></div>
 </div>;
}
