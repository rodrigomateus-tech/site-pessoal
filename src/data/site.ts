import { Bot, Code2, Home, Laptop, ShieldCheck, type LucideIcon } from "lucide-react";

export const SITE = {
  name: "RM Tech Solutions",
  shortName: "RM TECH",
  url: "https://rmtechsolutionss.netlify.app",
  locale: "pt_BR",
  location: "Rio de Janeiro, Brasil",
  serviceArea: "Rio de Janeiro (Capital), Baixada Fluminense, Niterói e remoto em todo o Brasil",
  whatsappNumber: "5521969376246",
  whatsappBase: "https://wa.me/5521969376246",
  instagram: "https://www.instagram.com/rmtechsolutionss/",
  linkedin: "https://www.linkedin.com/in/rodrigo-mateus-ti/",
  github: "https://github.com/rodrigomateus-tech",
  googleReviews: "https://share.google/71VN2YK2VcrcK9xAb",
  ogImage: "https://rmtechsolutionss.netlify.app/images/og-image.jpg",
  assets: {
    logo: "/images/logo-rm.png",
    mascot: "/images/r-tech.gif",
    hero: "/images/hero.jpg",
    founder: "/images/rodrigo-mateus.jpg",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "Processo", href: "#processo" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Planos", href: "#planos" },
  { label: "Equipe", href: "#equipe" },
  { label: "Dúvidas", href: "#faq" },
] as const;

export const HERO_WORDS = ["dia a dia.", "conforto.", "negócio.", "projeto."] as const;

export const SERVICES_STRIP = [
  "Consultoria em IA",
  "Automação Residencial",
  "Desenvolvimento",
  "Cibersegurança & LGPD",
  "Manutenção de PC",
] as const;

export const PROCESS_STEPS = [
  {
    title: "Diagnóstico",
    description:
      "Conversamos para entender sua rotina e mapear o que realmente precisa ser resolvido, em casa ou na empresa.",
  },
  {
    title: "Proposta",
    description:
      "Você recebe uma solução sob medida, com escopo e custo claros, sem empurrar o que você não precisa.",
  },
  {
    title: "Execução",
    description:
      "Implementação cuidadosa, testada na sua frente, com documentação, garantia e acompanhamento pós-entrega.",
  },
] as const;

export interface ServiceItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  items: readonly string[];
  whatsappMessage: string;
  pagePath?: "/automacao-residencial" | "/consultoria-ia";
  pageLabel?: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "consultoria-ia",
    icon: Bot,
    title: "Consultoria em IA",
    description: "Inteligência artificial aplicada de verdade ao seu dia a dia, sem modismo.",
    items: [
      "Metodologia de uso de IA em desenvolvimento de software",
      "IA aplicada aos estudos e produtividade pessoal",
      "Mapeamento de processos e uso prático de IA no trabalho",
      "Curadoria e recomendação de IAs generativas para o seu contexto",
    ],
    whatsappMessage: "Olá! Quero saber mais sobre Consultoria em IA.",
    pagePath: "/consultoria-ia",
    pageLabel: "Mais informações",
  },
  {
    id: "automacao-residencial",
    icon: Home,
    title: "Automação Residencial",
    description: "Iluminação, segurança e climatização controladas pela voz ou pelo celular.",
    items: [
      "Integração com Alexa e Google Home",
      "Rotinas e cenas automáticas personalizadas",
      "Projetos IoT sem quebra-quebra, ideais inclusive para imóveis alugados",
    ],
    whatsappMessage: "Olá! Quero saber mais sobre Automação Residencial.",
    pagePath: "/automacao-residencial",
    pageLabel: "Mais informações e simulador",
  },
  {
    id: "suporte-desenvolvimento",
    icon: Code2,
    title: "Suporte em Desenvolvimento",
    description:
      "Apoio técnico da arquitetura à entrega do seu software, combinando engenharia pragmática e automação.",
    items: [
      "Front-end e back-end (React, Node.js, Python)",
      "Modelagem de banco de dados e políticas de acesso (RLS)",
      "Automações de fluxo com n8n e Supabase",
      "Aplicações com RAG, busca semântica e agentes de IA via MCP",
    ],
    whatsappMessage: "Olá! Quero saber mais sobre Suporte em Desenvolvimento.",
  },
  {
    id: "ciberseguranca",
    icon: ShieldCheck,
    title: "Cibersegurança & LGPD",
    description: "Proteja seus dados, reduza riscos digitais e entenda seus direitos na prática.",
    items: [
      "Orientação prática sobre conformidade com a LGPD",
      "Boas práticas de proteção e backup em máquinas pessoais e corporativas",
      "Revisão de acessos, senhas e superfície de exposição",
    ],
    whatsappMessage: "Olá! Quero saber mais sobre Cibersegurança e LGPD.",
  },
  {
    id: "manutencao-pc",
    icon: Laptop,
    title: "Manutenção de PC",
    description: "Seu computador estável, seguro e rápido de novo para trabalhar ou estudar.",
    items: [
      "Formatação limpa com backup orientado",
      "Drivers atualizados e programas essenciais",
      "Otimização de desempenho e saúde do sistema",
    ],
    whatsappMessage: "Olá! Quero saber mais sobre Manutenção de PC.",
  },
];

export interface ProjectCase {
  tag: string;
  context: string;
  title: string;
  description: string;
  outcome: string;
  stack: readonly string[];
}

export const PROJECTS: readonly ProjectCase[] = [
  {
    tag: "Portfólio · Escritório",
    context: "Em operação · Contabilidade (RJ)",
    title: "Reestruturação de Infraestrutura a Custo Zero",
    description:
      "Diagnóstico completo das estações, organização de rede, padronização de rotinas operacionais e otimização de máquinas lentas sem precisar investir em novas licenças ou hardware.",
    outcome: "Ambiente padronizado, menos paradas no dia a dia e processos internos documentados.",
    stack: ["Infraestrutura TI", "Processos", "Otimização", "Custo Zero"],
  },
  {
    tag: "Portfólio · Escritório",
    context: "Em operação · IA & Automação",
    title: "Fluxos de IA com RAG, MCP e n8n",
    description:
      "Pipelines de extração de dados (OCR), busca semântica sobre documentos internos com bancos vetoriais e agentes orquestrados para eliminar trabalho manual repetitivo.",
    outcome: "Respostas contextualizadas sobre a base do escritório e mais velocidade operacional.",
    stack: ["RAG", "MCP", "n8n", "Python", "Supabase"],
  },
  {
    tag: "Casa Inteligente",
    context: "IoT Residencial · Sem obra",
    title: "Automação Modular com Alexa e Google Home",
    description:
      "Planejamento e configuração de iluminação, climatização e cenas automáticas usando dispositivos Wi-Fi, Zigbee e Bluetooth Mesh. É uma solução 100% reversível, ideal também para apartamentos alugados.",
    outcome: "Rotinas por voz e celular prontas para uso, com treinamento completo na entrega.",
    stack: ["Alexa & Google", "Zigbee / Wi-Fi", "Cenas IoT", "Sem Quebra-Quebra"],
  },
];

export interface PlanItem {
  tag: string;
  title: string;
  description: string;
  items: readonly string[];
  cta: string;
  whatsappMessage: string;
  featured?: boolean;
}

export const PLANS: readonly PlanItem[] = [
  {
    tag: "TI Essencial",
    title: "Formatação Base",
    description: "Para computadores lentos que precisam de uma limpeza geral e estabilidade.",
    items: [
      "Instalação limpa do Windows",
      "Drivers atualizados e verificados",
      "Otimização leve do sistema",
    ],
    cta: "Solicitar Formatação Base",
    whatsappMessage: "Olá! Tenho interesse no plano Formatação Base.",
  },
  {
    tag: "Empresarial & Tech",
    title: "Consultoria e IA",
    description: "Estratégia prática para modernizar processos e destravar projetos.",
    items: [
      "Mapeamento de gargalos manuais",
      "Sugestão de IAs generativas e automações",
      "Planejamento de infraestrutura TI ou arquitetura",
    ],
    cta: "Agendar reunião",
    whatsappMessage: "Olá! Tenho interesse no plano Consultoria e IA.",
    featured: true,
  },
  {
    tag: "Casa Inteligente",
    title: "Automação Start",
    description: "O primeiro passo para transformar um cômodo inteiro sem obra.",
    items: [
      "Configuração de assistente (Alexa ou Google)",
      "Automação de iluminação (1 zona)",
      "Criação de rotinas e cenas básicas",
      "Treinamento prático de uso",
    ],
    cta: "Quero automatizar",
    whatsappMessage: "Olá! Tenho interesse no plano Automação Start.",
  },
];

export const FOUNDER = {
  name: "Rodrigo Mateus",
  role: "Fundador & Engenheiro de Tecnologia",
  bio: "Estudante de Sistemas de Informação (UVA). Atuou como Assistente de Tecnologia e Processos em um escritório de contabilidade, liderando a reestruturação da infraestrutura a custo zero. Participa ativamente de eventos de tecnologia e atua como voluntário em projetos de educação e inovação. Atualmente é estagiário no ME (Mercado Eletrônico) como IA Intern.",
  highlights: [
    "IA Intern no Mercado Eletrônico (ME)",
    "Sistemas de Informação · UVA",
    "Voluntário em Educação & Tech",
  ],
} as const;

export const STACKS: Record<string, readonly string[]> = {
  "IA & Automação": [
    "RAG (pesquisa semântica, embeddings, bancos vetoriais)",
    "Agentes de IA com orquestração via MCP",
    "n8n",
    "OCR e extração de dados",
    "Cursor",
    "Lovable",
  ],
  "Web & Dados": [
    "React",
    "Node.js",
    "MySQL",
    "Supabase",
    "Edge Functions",
    "Políticas de acesso (RLS)",
  ],
  Linguagens: ["JavaScript", "Python", "C", "CSS", "Batch Script", "Gherkin/BDD"],
  Outros: ["Linux básico", "Scrum", "Kanban"],
};

export const FAQ_ITEMS = [
  {
    question: "Atendem presencialmente na minha região?",
    answer:
      "Atendemos presencialmente no Rio de Janeiro (Capital), Baixada Fluminense e Niterói. Para as demais regiões do Brasil, consultoria em IA, cibersegurança e suporte em desenvolvimento são 100% remotos.",
  },
  {
    question: "Automação funciona em apartamento alugado?",
    answer:
      "Totalmente! Usamos protocolos modernos (Wi-Fi, Zigbee, Bluetooth Mesh) sem quebra-quebra nem passagem de novos cabos. Se você mudar de endereço, leva os equipamentos com você.",
  },
  {
    question: "Existe garantia pós-serviço?",
    answer:
      "Sim. Oferecemos garantia na execução, documentação clara do que foi implementado e opção de acompanhamento para manutenção preventiva.",
  },
  {
    question: "Vocês ajudam em um projeto de software que já começou?",
    answer:
      "Sim. Entramos no meio do caminho, revisamos o que já existe e ajudamos a destravar arquitetura, banco de dados, integrações, automações ou a camada de IA.",
  },
  {
    question: "Como funciona o diagnóstico inicial?",
    answer:
      "Você envia uma breve descrição do que precisa pelo WhatsApp ou pelo formulário do site. Fazemos uma conversa objetiva para entender o cenário e enviar uma proposta clara, sem compromisso.",
  },
] as const;

export const RTECH_QUICK_ACTIONS = [
  {
    label: "Consultoria em IA",
    message: "Oi R-TECH! Tenho interesse em Consultoria em IA.",
  },
  {
    label: "Apoio em desenvolvimento / RAG",
    message: "Oi R-TECH! Preciso de suporte em desenvolvimento de software ou IA.",
  },
  {
    label: "Automatizar minha casa",
    message: "Oi R-TECH! Quero fazer um diagnóstico para Automação Residencial.",
  },
  {
    label: "Manutenção de PC ou TI",
    message: "Oi R-TECH! Preciso de ajuda com manutenção de PC ou suporte de TI.",
  },
] as const;

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  meta: string;
  text: string;
}

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    id: "josiane-cristina",
    author: "Josiane Cristina",
    rating: 5,
    meta: "Avaliação no Google",
    text: 'Sempre assistia a vídeos daquelas pessoas com "casas inteligentes" e pensava em ter uma um dia, mas achei que fosse mais fácil ter acesso a algo assim morando fora! Quando encontrei essa empresa, e eles atenderam perfeitamente ao que eu esperava, recomendo demais!!!',
  },
  {
    id: "heloisa-santos",
    author: "Heloisa Santos",
    rating: 5,
    meta: "Avaliação no Google",
    text: "Atendimento incrível, desde a cotação até a aplicação do serviço solicitado. O Rodrigo tirou todas as minhas dúvidas, respondeu prontamente e forneceu um serviço impecável!!! Espero poder contar com sua prestação mais vezes.",
  },
  {
    id: "willian-manarin",
    author: "Willian Manarin",
    rating: 5,
    meta: "Avaliação no Google",
    text: "Ótimo profissional, me ajudou na escolha de um monitor com ótima qualidade e um preço bem acessível e me ajudou a configurar meu PC por completo. Agora sou um cliente permanente.",
  },
];
