export const profile = {
  name: "Carlos Eduardo",
  role: "Analista de Dados & BI | Desenvolvedor Full Stack",
  tagline:
    "Transformo dados em decisões e ideias em produtos digitais — do dashboard ao sistema completo.",
  location: "São Paulo, SP",
  email: "carloseduardo.moura.contato@gmail.com",
  avatar: "/avatar.webp",
  social: {
    github: "https://github.com/Carlosomr",
    linkedin: "https://www.linkedin.com/in/carlos-eduardo-moura-538767178/",
    whatsapp: "https://wa.me/5511986431806",
  },
};

export const skillGroups = [
  {
    title: "BI & Dados",
    items: ["Power BI", "SQL", "Oracle", "PostgreSQL", "Python", "ETL"],
  },
  {
    title: "Full Stack",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    items: ["Java", "Spring Boot", "Python", "FastAPI", "API REST"],
  },
  {
    title: "IA & Machine Learning",
    items: [
      "Inteligência Artificial",
      "Machine Learning",
      "Redes Neurais Artificiais",
    ],
  },
];

export type ProjectCategory = "Dashboard BI" | "Sistema Web" | "Site";

export type Project = {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  href?: string;
  repo?: string;
};

// Adicione aqui seus projetos reais (dashboards, sistemas e sites).
// Cada item precisa de uma imagem em /public/projects/.
export const projects: Project[] = [];

export const projectCategories: ProjectCategory[] = [
  "Dashboard BI",
  "Sistema Web",
  "Site",
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Analista de Dados",
    company: "Hospital Edmundo Vasconcelos (Grupo Bradesco)",
    period: "Abril de 2025 — Atual",
    description:
      "Atuo na área de Inovação com foco em Análise de Dados e BI, desenvolvendo dashboards e indicadores estratégicos com Power BI, Python, SQL e Oracle. Participo de projetos de melhoria contínua, automação de processos e aumento de eficiência operacional.",
  },
  {
    role: "Analista de Dados (terceirizado via WTime BI)",
    company: "Hospital Edmundo Vasconcelos",
    period: "Setembro de 2024 — Abril de 2025",
    description:
      "Desenvolvimento de dashboards interativos e relatórios analíticos em SQL Oracle e Power BI para gestão hospitalar, incluindo indicadores de faturamento e estoque para acompanhamento de contas e consumo de produtos.",
  },
  {
    role: "Analista de Sistema Jr. MV",
    company: "Hospital Edmundo Vasconcelos",
    period: "Março de 2024 — Setembro de 2024",
    description:
      "Suporte e sustentação aos sistemas hospitalares MVsoul, MVPEP e Cockpit, atendimento a equipes assistenciais, criação de relatórios com MVReport e gestão de chamados via GLPI.",
  },
  {
    role: "Analista de Suporte TI Pleno",
    company: "Hospital Santa Joana / Hospital São Cristóvão / Pronep",
    period: "Novembro de 2023 — Março de 2024",
    description:
      "Suporte técnico e sustentação de infraestrutura em ambientes hospitalares: gestão de chamados (Topdesk/Service Desk), configuração de equipamentos e suporte aos sistemas MV.",
  },
  {
    role: "Analista de Suporte TI Júnior",
    company: "NUSA — Empresa de Software",
    period: "Outubro de 2022 — Outubro de 2023",
    description:
      "Suporte a clientes em sistema de prontuário eletrônico, análise de processos e consultas em SQL (PostgreSQL) para investigação e diagnóstico de problemas reportados.",
  },
  {
    role: "Auxiliar de Suporte TI",
    company: "Dunelli",
    period: "Abril de 2022 — Setembro de 2022",
    description:
      "Suporte técnico geral, gerenciamento de e-mail corporativo, manutenção de equipamentos e infraestrutura de rede.",
  },
];
