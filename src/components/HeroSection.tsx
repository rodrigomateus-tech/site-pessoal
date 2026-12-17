import { ArrowDown, ArrowRight, Bot, Code2, Home, Plus, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { buildWhatsAppUrl, GOOGLE_REVIEWS, HERO_WORDS, SERVICES_STRIP } from "@/data/site";

const HERO_WA_URL = buildWhatsAppUrl(
  "Olá! Gostaria de fazer um diagnóstico gratuito com a RM Tech Solutions.",
);

const HERO_PILLARS = [
  {
    icon: Home,
    title: "Automação Residencial",
    description: "Alexa, Google Home, iluminação e rotinas sem quebra-quebra.",
    href: "#demonstracao",
  },
  {
    icon: Bot,
    title: "IA Aplicada & Fluxos",
    description: "Consultoria prática, agentes, RAG e automações com n8n.",
    href: "#servicos",
  },
  {
    icon: Code2,
    title: "Sistemas, LGPD & TI",
    description: "Apoio em desenvolvimento, segurança digital e manutenção de PC.",
    href: "#servicos",
  },
] as const;

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const id = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2400);

    return () => window.clearInterval(id);
  }, []);

  const currentWord = HERO_WORDS[wordIndex] ?? HERO_WORDS[0];

  return (
    <>
      <section className="relative pt-28 pb-16 md:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              // Rio de Janeiro · Remoto Brasil
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[0.98] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
              Tecnologia que trabalha pelo seu{" "}
              <span
                key={wordIndex}
                className="inline-block min-w-[7ch] animate-in text-primary duration-500 fade-in slide-in-from-bottom-2"
              >
                {currentWord}
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Automação residencial, IA aplicada e desenvolvimento de sistemas, feitos por quem
              explica cada etapa com clareza e acompanha depois da entrega.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={HERO_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                Fazer diagnóstico grátis <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-card px-6 py-3.5 font-semibold transition-colors hover:bg-foreground hover:text-background"
              >
                Ver projetos <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside
            aria-label="Resumo das soluções RM Tech"
            className="rounded-xl border-2 border-edge bg-card p-6 shadow-hard-lg"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <p className="font-mono text-xs tracking-wider text-primary uppercase">
                Frentes de atuação
              </p>
              <a
                href="#avaliacoes"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-primary/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary transition-opacity hover:opacity-85"
              >
                <Star className="size-3 fill-primary" aria-hidden="true" />
                5.0 no Google ({GOOGLE_REVIEWS.length})
              </a>
            </div>

            <ul className="mt-4 space-y-3">
              {HERO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.title}>
                    <a
                      href={pillar.href}
                      className="group flex items-start gap-3.5 rounded-lg border-2 border-edge bg-background/60 p-3.5 transition-colors hover:border-primary"
                    >
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-md border border-edge bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                          {pillar.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {pillar.description}
                        </p>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#demonstracao"
              className="mt-4 flex w-full items-center justify-between gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span>Testar demonstração prática de Casa Inteligente</span>
              <ArrowDown className="size-4 shrink-0 text-primary" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <div
        aria-label="Especialidades"
        className="border-y-2 border-edge bg-secondary px-6 py-3 text-secondary-foreground md:px-10"
      >
        <div className="flex w-full items-center justify-between gap-6 overflow-x-auto font-display text-lg font-bold whitespace-nowrap">
          {SERVICES_STRIP.map((label, index, arr) => (
            <span key={label} className="contents">
              <span>{label}</span>
              {index < arr.length - 1 && (
                <Plus className="size-4 shrink-0 text-primary" aria-hidden="true" />
              )}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
