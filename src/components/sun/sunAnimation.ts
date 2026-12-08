export type SunExpression = "idle" | "laugh" | "wideLaugh" | "smirk" | "surprise" | "julie" | "grumble" | "yawning" | "wakingUp";
export type SunPeriod = "sleeping" | "morning" | "afternoon" | "tired";

/** O Sol dorme das 21h às 4h30 (horário local do visitante). */
export function periodAt(hour: number, minute = 0): SunPeriod {
  const t = hour * 60 + minute;
  if (t >= 21 * 60 || t < 4 * 60 + 30) return "sleeping";
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "tired";
}

export function timedClick(period: SunPeriod, count: number) {
  if (period === "sleeping") return "grumble";
  if (period === "tired") return count % 2 ? "yawning" : "smirk";
  return clickExpression(count);
}
export type SunTrigger = "click" | "scroll" | "idle" | "julie";

const clickExpressions = ["laugh", "wideLaugh", "smirk"] as const;

export const expressionDuration: Record<Exclude<SunExpression, "idle">, number> = {
  laugh: 1150,
  wideLaugh: 1450,
  smirk: 1700,
  surprise: 740,
  julie: 1500,
  grumble: 2200,
  yawning: 2600,
  wakingUp: 2400,
};

export const julieEvent = "portfolio:julie";
export type JulieAction = "pose" | "speak" | "look";

export function clickExpression(click: number) {
  return clickExpressions[click % clickExpressions.length];
}

export function reactionWins(current: SunExpression, trigger: SunTrigger) {
  return trigger === "click" || (current !== "laugh" && current !== "wideLaugh");
}

export function julieExpression(action: JulieAction) {
  return action === "pose" ? "wideLaugh" : "julie";
}

export function gazeFromOffset(dx: number, dy: number) {
  return {
    x: Math.max(-7, Math.min(7, dx / 20)),
    y: Math.max(-4, Math.min(4, dy / 22)),
  };
}
