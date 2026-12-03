import type { SunPeriod } from "../sun/sunAnimation";

export const autoGap = 60000;
export function categoryAt(roll:number) {
  if(roll<55)return "silent";
  if(roll<70)return "tech";
  if(roll<80)return "credit";
  if(roll<90)return "humor";
  if(roll<98)return "scene";
  return "surf";
}
export const art = {
  idle: "idle", talking: "talk", coding: "code", pointing: "point-body", calling: "call",
  explaining: "talk", thinking: "think", smug: "idle", clumsy: "surprise",
  annoyed: "annoyed", relaxing: "rest", celebrating: "win", surprised: "surprise",
  bored: "think", shaka: "surf-sign", sleeping: "rest", wakingUp: "win", goodbye: "talk",
} as const;
export type Pose = keyof typeof art;
export type Area = "inicio" | "tecnologias" | "mar" | "sobre" | "projetos" | "experiencia" | "certificados" | "contato" | "fim";
export interface Reaction { pose: Pose; line: string }
export const sections: Record<Area, Reaction> = {
  fim:{pose:"goodbye",line:"Até a próxima, surfista!"},
  inicio: {pose:"calling", line:"Sou a Julie. A verdadeira estrela daqui."},
  tecnologias: {pose:"coding", line:"Java, Python, React… até que o garoto manda bem."},
  mar: {pose:"pointing", line:"Bons ventos, tripulação!"},
  sobre: {pose:"talking", line:"O garoto fez o site. Eu trouxe a personalidade."},
  projetos: {pose:"pointing", line:"Quer ver os projetos? Mergulha no GitHub."},
  experiencia: {pose:"explaining", line:"Experiência não se ganha ficando parado na areia."},
  certificados: {pose:"celebrating", line:"Mais uma conquista pra coleção!"},
  contato: {pose:"calling", line:"Bora criar alguma coisa de peso?"},
};
const remarks: Partial<Record<Area,{tech:string;credit:string}>>={
  projetos:{tech:"Cada seta leva ao código do projeto no GitHub.",credit:"Júlio deixou a stack ao lado de cada projeto. Dá pra comparar de relance."},
  tecnologias:{tech:"Uma API permite que dois sistemas troquem dados.",credit:"Júlio agrupou as tecnologias por uso. Achei meu cantinho de programação."},
  mar:{tech:"A água passa na frente do casco. É assim que as camadas dão profundidade.",credit:"Reparou que as velas e o casco se movem separados? Júlio cuidou desse detalhe."},
  inicio:{tech:"O Sol muda de humor pelo relógio do navegador.",credit:"Júlio até deu um horário de descanso ao Sol. Justíssimo."},
  contato:{tech:"O botão de copiar usa a área de transferência do navegador.",credit:"Júlio deixou o e-mail à mão. Um toque e já dá pra copiar."},
};
export function spontaneousLine(category:ReturnType<typeof categoryAt>,area:Area,action:Reaction){
  if(category==="tech"||category==="credit")return remarks[area]?.[category]||"";
  if(category==="humor")return "O oceano é grande, mas meu ego é maior.";
  if(category==="surf")return "A maré tá boa por aqui.";
  if(category==="scene" && (area==="mar"||area==="fim"||action.pose==="annoyed"||action.pose==="relaxing"||action.pose==="wakingUp"))return action.line;
  return "";
}
export const greetings: Record<SunPeriod, Reaction> = {
  sleeping:{pose:"sleeping",line:"Oxe, tu também não dorme, não?"},
  morning:{pose:"wakingUp",line:"Bom dia, surfista! Bora pegar essa onda."},
  afternoon:{pose:"shaka",line:"A maré tá perfeita hoje!"},
  tired:{pose:"coding",line:"Só mais uma linha de código…"},
};
export function naturalPose(area: Area, period: SunPeriod): Pose {
  if (area !== "inicio") return sections[area].pose;
  return period === "sleeping" ? "sleeping" : period === "tired" ? "coding" : "idle";
}
export function directReaction(count: number, period: SunPeriod, area: Area): Reaction {
  if (count === 1) {
    if (period === "sleeping") return {pose:"wakingUp",line:"Oxe, tu também não dorme, não?"};
    return area === "inicio" ? {pose:"talking",line:"O oceano é grande, mas meu ego é maior."} : sections[area];
  }
  const reactions: Reaction[] = [
    {pose:"smug",line:"Gostou da minha pose, foi?"}, {pose:"shaka",line:"Eu sei que sou incrível."},
    {pose:"clumsy",line:"Oxe! Foi de propósito. Manobra avançada."},
    {pose:"annoyed",line:"Autógrafos depois."}, {pose:"annoyed",line:"Não me aperreia!"},
  ];
  return reactions[Math.min(count-2,reactions.length-1)];
}
export function reactionAllowed(now: number, busyUntil: number, direct: boolean) {
  return direct || now >= busyUntil;
}
export function idleReaction(index: number, period: SunPeriod): Reaction {
  const sequence: Reaction[] = [
    {pose:"thinking",line:"Qual vai ser a próxima manobra?"},
    {pose:"coding",line:"Código limpo é questão de respeito."},
    {pose:"surprised",line:"Oxe, um bug! Calma que a rainha resolve."},
    {pose:"smug",line:"Resolvido. Aprendeu comigo, obviamente."},
    {pose:"bored",line:"Esperando a próxima onda…"},
    {pose:"relaxing",line:"Relaxa, surfista."},
    {pose:"clumsy",line:"Ninguém viu isso, viu?"},
  ];
  if (period === "sleeping") return index%3 === 1 ? {pose:"coding",line:"Programando de madrugada? Respeito."} : greetings.sleeping;
  return sequence[index % sequence.length];
}
