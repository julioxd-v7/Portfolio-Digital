import type { ComponentType } from "react";
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiAlpinedotjs,
  SiOpenjdk, SiSpringboot, SiPython, SiNodedotjs, SiExpress,
  SiPostgresql, SiSupabase, SiFirebase, SiExpo, SiAngular, SiIonic,
  SiPandas, SiSelenium, SiGoogleappsscript, SiGit, SiGithub, SiVercel, SiNetlify,
} from "react-icons/si";
import { AppWindow, Braces, Cloud, Cpu, Database, Globe, Headset, Network, Plug, Table } from "lucide-react";

// Logos das tecnologias vêm do Simple Icons (react-icons/si); conceitos gerais, do Lucide.
type Icon = ComponentType<{ className?: string; size?: number }>;

export const hero = {
  // Foto de perfil: salve a imagem em public/ (ex.: public/julio.jpg) e preencha abaixo.
  // Enquanto estiver vazio, o site mostra um círculo com as iniciais.
  photo: "/julio.jpg" as string,
  // Capri, a mascote: salve a ilustração em public/ (ex.: public/capri.webp) e preencha abaixo.
  // Ela aparece flutuando sobre as ondas da primeira tela. Vazio = não aparece.
  capri: "" as string,
  initials: "JV",
  roles: ["Estudante de Análise e Desenvolvimento de Sistemas", "Estagiário de Tecnologia da Informação"],
  // Indicador de status. Com openToWork: false o site mostra apenas o status atual,
  // sem dizer que você está disponível para contratação. Troque para true quando quiser.
  status: {
    openToWork: false,
    current: "Estagiando na FY Soluções",
    open: "Disponível para oportunidades",
  },
  positioning: ["Desenvolvimento de software", "Suporte de TI", "Dados"],
  // Trechos entre ** ** aparecem em azul.
  headline: "Software que transforma **ideias** em **soluções reais**.",
  intro:
    "Sou estudante de Análise e Desenvolvimento de Sistemas, desenvolvedor web e estagiário de TI. Atuo no desenvolvimento de aplicações, automações e sistemas, buscando transformar necessidades reais em soluções tecnológicas eficientes.",
};

export type Skill = { name: string; icon: Icon };
export type SkillGroup = { title: string; jp: string; items: Skill[] };

// Sem níveis ou porcentagens: só o que você usa, agrupado por área.
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    jp: "表",
    items: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Alpine.js", icon: SiAlpinedotjs },
    ],
  },
  {
    title: "Backend",
    jp: "裏",
    items: [
      { name: "Java", icon: SiOpenjdk },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Python", icon: SiPython },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
    ],
  },
  {
    title: "Banco de dados e integrações",
    jp: "蔵",
    items: [
      { name: "SQL", icon: Database },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Supabase", icon: SiSupabase },
      { name: "Firebase", icon: SiFirebase },
      { name: "REST API", icon: Plug },
      { name: "JSON", icon: Braces },
    ],
  },
  {
    title: "Mobile",
    jp: "携",
    items: [
      { name: "React Native", icon: SiReact },
      { name: "Expo", icon: SiExpo },
      { name: "Angular", icon: SiAngular },
      { name: "Ionic", icon: SiIonic },
    ],
  },
  {
    title: "Automação e dados",
    jp: "流",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Pandas", icon: SiPandas },
      { name: "OpenPyXL", icon: Table },
      { name: "Selenium", icon: SiSelenium },
      { name: "Tkinter", icon: AppWindow },
      { name: "Google Apps Script", icon: SiGoogleappsscript },
    ],
  },
  {
    title: "Cloud e infraestrutura",
    jp: "雲",
    items: [
      { name: "AWS Glue", icon: Cloud },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "Netlify", icon: SiNetlify },
      { name: "Hardware", icon: Cpu },
      { name: "TCP/IP", icon: Network },
      { name: "DNS", icon: Globe },
      { name: "DHCP", icon: Globe },
      { name: "Suporte técnico N1", icon: Headset },
    ],
  },
];
