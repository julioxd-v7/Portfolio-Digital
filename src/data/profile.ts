// Todos os textos e links do site ficam aqui. Edite este arquivo para atualizar o portfólio.

export const site = {
  // Troque pelo domínio final quando publicar (usado no SEO e nas prévias de link).
  url: "https://julio-vinicius.vercel.app",
  title: "Júlio Vinícius | Desenvolvedor de Software",
  description:
    "Portfólio de Júlio Vinícius, desenvolvedor de software e estudante de Análise e Desenvolvimento de Sistemas em Paulista, PE. Desenvolvimento web, sistemas e automação.",
};

export const profile = {
  name: "Júlio Vinícius",
  fullName: "Júlio Vinícius de Almeida Uchôa Correia",
  roles: ["Desenvolvedor de Software", "Desenvolvimento Web", "Tecnologia da Informação"],
  intro:
    "Desenvolvo soluções digitais que conectam tecnologia, funcionalidade e experiência. Atuo com desenvolvimento web, sistemas e automação, buscando transformar necessidades reais em aplicações eficientes.",
  location: "Paulista, Pernambuco, Brasil",
  email: "julyoviny@gmail.com",
  phoneLabel: "(81) 99992-7862",
  whatsapp: "https://wa.me/5581999927862",
  whatsappMessage: "Olá, Júlio! Vi seu portfólio e gostaria de conversar.",
  title: "Desenvolvedor de Software",
  github: "https://github.com/julioxd-v7",
  githubLabel: "github.com/julioxd-v7",
  linkedin: "https://linkedin.com/in/julio-vinicius-uchoa",
  linkedinLabel: "linkedin.com/in/julio-vinicius-uchoa",
};

export const whatsappLink = `${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export const about = {
  title: "Tecnologia, aprendizado e desenvolvimento constante.",
  text: "Minha trajetória na tecnologia é construída através de experiências práticas, desenvolvimento de projetos e aprendizado contínuo. Tenho interesse em desenvolver sistemas, automatizar processos e criar soluções que realmente facilitem o dia a dia das pessoas e empresas.",
  points: [
    "Desenvolvimento de aplicações web.",
    "Criação de sistemas e automações.",
    "Suporte técnico e infraestrutura.",
    "Integração com bancos de dados e APIs.",
    "Desenvolvimento de soluções para pequenos negócios.",
  ],
};

export type Job = {
  company: string;
  role: string;
  period: string;
  summary?: string;
  tasks: string[];
  stack?: string[];
  accent: "blue" | "white";
};

export const experience: Job[] = [
  {
    company: "FY Soluções LTDA",
    role: "Estagiário de Tecnologia da Informação",
    period: "Abr 2026 – atual",
    tasks: [
      "Desenvolvimento e manutenção de aplicações web.",
      "Implementação de automações para otimização de processos internos.",
      "Suporte técnico e atendimento aos usuários.",
      "Utilização de sistemas corporativos e organização de dados.",
      "Apoio às rotinas administrativas e operacionais de TI.",
    ],
    accent: "white",
  },
  {
    company: "MangueX (M2X)",
    role: "Cofundador e Desenvolvedor Web · Freelancer",
    period: "Atual",
    summary:
      "Estúdio de desenvolvimento focado na criação de sites, páginas de agendamento, lojas virtuais e sistemas sob medida para pequenos negócios.",
    tasks: [
      "Desenvolvimento de soluções web.",
      "Atendimento direto ao cliente.",
      "Planejamento e execução de projetos.",
      "Desenvolvimento e publicação de aplicações.",
    ],
    stack: ["HTML/CSS", "JavaScript", "TypeScript", "Next.js", "Alpine.js", "Supabase", "Netlify", "Vercel"],
    accent: "blue",
  },
];

type Certificate = {
  name: string;
  issuer: string;
  skills: string[];
  issuedOn?: string;
  verificationUrl?: string;
};

export const education = {
  course: "Análise e Desenvolvimento de Sistemas",
  school: "UNINASSAU",
  status: "Em andamento · previsão de conclusão em dezembro de 2026",
  certificates: [
    { name: "AWS Data Lake: processando dados com AWS Glue", issuer: "Alura", skills: ["Data lakes","AWS Glue"] },
    { name: "Git e GitHub: compartilhando e colaborando em projetos", issuer: "Alura", skills: ["Controle de versão","Colaboração com GitHub"] },
    { name: "Governança de TI: gerencie serviços e fortaleça a segurança", issuer: "Alura", skills: ["Gestão de serviços de TI","Segurança da informação"] },
    { name: "Governança de dados: privacidade e proteção de dados", issuer: "Alura", skills: ["Privacidade","Proteção de dados"] },
  ] as Certificate[],
};
