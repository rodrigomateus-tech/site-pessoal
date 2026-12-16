import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Bot, BookOpen, Check, Code2, Workflow } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { RTechWidget } from "@/components/RTechWidget";
import { buildWhatsAppUrl, SITE } from "@/data/site";

const PAGE_TITLE = "Consultoria em IA Aplicada | RM Tech Solutions";
const PAGE_DESCRIPTION =
  "Consultoria prática em Inteligência Artificial no Rio de Janeiro e remoto em todo o Brasil. Metodologia de IA para desenvolvimento, estudos, produtividade, automação com n8n, RAG e agentes MCP.";

const WA_URL = buildWhatsAppUrl(
  "Olá! Vi a página de Consultoria em IA no site e gostaria de agendar uma conversa.",
);

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Consultoria em Inteligência Artificial Aplicada",
  serviceType: "Consultoria em IA",
  provider: {
    "@type": "ProfessionalService",
    name: SITE.name,
    url: SITE.url,
  },
  areaServed: [
    { "@type": "City", name: "Rio de Janeiro" },
    { "@type": "Country", name: "Brasil" },
  ],
  description: PAGE_DESCRIPTION,
};

const PILLARS = [
  {
    icon: Code2,
    title: "IA no desenvolvimento de software",
    description:
      "Fluxo prático com Cursor, revisão de arquitetura, prompts estruturados e boas práticas para acelerar entregas mantendo qualidade no código.",
  },
  {
    icon: BookOpen,
    title: "IA aplicada aos estudos e rotina",
    description:
      "Organize anotações, revise conteúdos complexos e ganhe consistência nos estudos ou no trabalho sem depender de fórmulas prontas.",
  },
  {
    icon: Workflow,
    title: "Mapeamento de processos e automação",
    description:
      "Identificamos tarefas repetitivas e mostramos onde faz sentido usar ferramentas como n8n, OCR, RAG e integrações com bancos de dados.",
  },
  {
    icon: Bot,
    title: "Curadoria de IAs generativas",
    description:
      "Indicação objetiva das ferramentas certas para o seu objetivo e orçamento, evitando assinaturas desnecessárias.",
  },
] as const;

const SESSION_STEPS = [
  "Entendimento da sua rotina, nível técnico e principais gargalos",
  "Demonstração prática das ferramentas mais adequadas ao seu cenário",
  "Criação de um roteiro claro de uso para aplicar imediatamente no dia a dia",
  "Orientação de cuidados com privacidade e dados sensíveis (LGPD)",
] as const;

export const Route = createFileRoute("/consultoria-ia")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/consultoria-ia` },
      { property: "og:image", content: SITE.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SITE.ogImage },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/consultoria-ia` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SERVICE_SCHEMA) }],
  }),
  component: AiConsultingPage,
});

function AiConsultingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-edge/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo href="/" eager />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Voltar ao início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            // Presencial no RJ · 100% Remoto em todo o Brasil
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Consultoria em IA aplicada ao seu trabalho, estudos e código
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Sem promessas exageradas nem jargão vazio. Mostramos na prática como usar inteligência
            artificial com método, segurança e foco no que traz resultado real na sua rotina.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              Agendar conversa inicial <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <Link
              to="/"
              hash="equipe"
              className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-card px-6 py-3.5 font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              Conhecer as stacks
            </Link>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">
            Frentes atendidas na consultoria
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-xl border-2 border-edge bg-card p-6 shadow-hard"
                >
                  <span className="grid size-11 place-items-center rounded-md border-2 border-edge bg-primary text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-20 rounded-xl border-2 border-edge bg-card p-8 shadow-hard-lg md:p-10">
          <h2 className="font-display text-3xl font-extrabold">Como funciona o acompanhamento</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {SESSION_STEPS.map((step) => (
              <li key={step} className="flex items-start gap-3 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              Falar no WhatsApp sobre Consultoria em IA{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <RTechWidget />
    </div>
  );
}
