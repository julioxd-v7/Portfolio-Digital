// Projetos tirados dos repositórios públicos e READMEs de github.com/julioxd-v7.
// A seção mostra só estes quatro. Para trocar, edite a lista (mantenha links reais).

export type Project = {
  name: string;
  summary: string; // uma linha
  stack: string[]; // principais tecnologias
  repo: string;
};

const gh = (repo: string) => `https://github.com/julioxd-v7/${repo}`;

export const allReposUrl = "https://github.com/julioxd-v7?tab=repositories";

export const projects: Project[] = [
  {
    name: "Tattoin Line",
    summary: "Site para tatuadores com portfólio, simulador na pele e agendamento com sinal online.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    repo: gh("Tattoin-Line"),
  },
  {
    name: "Sá+ Odontologia",
    summary: "Site de clínica odontológica com agendamento pelo WhatsApp, ficha de saúde e prontuário.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: gh("Sa-mais-odontologia"),
  },
  {
    name: "Mercadinho Confiança",
    summary: "Ofertas e lista de compras que vira pedido pronto no WhatsApp da loja.",
    stack: ["HTML", "CSS", "Alpine.js"],
    repo: gh("Mercadinho-Confianca"),
  },
  {
    name: "Painel de Atendimento",
    summary: "Chamados, cronômetro e chat em tempo real para a equipe de TI da FY Soluções.",
    stack: ["JavaScript", "Firebase"],
    repo: gh("Painel-de-Atendimento-Cronometro"),
  },
];
