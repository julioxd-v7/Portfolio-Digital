import type { SkillGroup } from "@/data/hero";
import styles from "./arcade.module.css";

type Props = { group: SkillGroup; index: number; total: number; menu: boolean; groups: SkillGroup[]; onSelect: (i: number) => void };
export function SkillScreen({ group, index, total, menu, groups, onSelect }: Props) {
  return <div className={styles.screen}>
    <div className={styles.hud}><span><i /> jv@arcade:~</span><span>CH {String(index+1).padStart(2,"0")}/{String(total).padStart(2,"0")}</span></div>
    {menu ? <div className={styles.menu}><h3>Selecionar canal</h3><div className="grid grid-cols-1 gap-1">{groups.map((g,i)=><button key={g.title} type="button" aria-current={i===index?"true":undefined} onClick={()=>onSelect(i)}><span>{String(i+1).padStart(2,"0")}</span>{g.title}</button>)}</div></div> :
      <div key={index} className={styles.slide} aria-live="polite" aria-atomic="true">
        <p className={styles.module}>$ skills --channel {index+1} --list</p>
        <h3>{group.title}</h3>
        <ul className={styles.skills}>{group.items.map(({name,icon:Icon})=><li key={name}><Icon size={19} aria-hidden="true"/><span>{name}</span></li>)}</ul>
      </div>}
    <div className={styles.screenFoot}><span>exit 0</span><span>INPUT: CONTROLLER 01</span></div>
  </div>;
}
