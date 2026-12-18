import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Bot, Code2, Home, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { buildWhatsAppUrl, HERO_WORDS, SERVICES_STRIP } from "@/data/site";

const HERO_WA_URL = buildWhatsAppUrl(
  "Olá! Gostaria de fazer um diagnóstico gratuito de consultoria com a RM Tech Solutions.",
);

const CONSULTING_PILLARS = [
  {
    icon: Bot,
    title: "IA Aplicada & Processos",
    summary: "Fluxos práticos com IA, automações e curadoria de ferramentas.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento & Dados",
    summary: "Apoio técnico em arquitetura, integrações e sistemas sob medida.",
  },
  {
    icon: Home,
    title: "Automação Residencial",
    summary: "Projetos sem quebra-quebra integrados a Alexa e Google Home.",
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
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.95fr]">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              // Consultoria em Tecnologia · RJ e Remoto Brasil
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[0.98] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
              Consultoria em tecnologia para o seu{" "}
              <span
                key={wordIndex}
                className="inline-block min-w-[7ch] animate-in text-primary duration-500 fade-in slide-in-from-bottom-2"
              >
                {currentWord}
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Diagnóstico prático e soluções em IA aplicada, desenvolvimento e automação, com cada
              etapa explicada com clareza e acompanhamento após a entrega.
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
                href="#demonstracao"
                className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-card px-6 py-3.5 font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                Ver demonstração ao vivo <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside
            aria-label="Resumo da consultoria em tecnologia"
            className="relative overflow-hidden rounded-xl border-2 border-edge bg-card shadow-hard-lg"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary/15 to-transparent"
            />

            <div className="relative flex items-center justify-between gap-2 border-b-2 border-edge px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-primary-glow" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  consultoria.rmtech
                </span>
              </div>

              <span className="rounded-full border border-primary/50 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                Atendimento direto
              </span>
            </div>

            <div className="relative space-y-5 p-6">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-primary uppercase">
                  Foco da consultoria
                </p>
                <h2 className="mt-1 font-display text-2xl leading-tight font-extrabold">
                  Orientação prática do diagnóstico à entrega
                </h2>
              </div>

              <ul className="space-y-3">
                {CONSULTING_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li
                      key={pillar.title}
                      className="flex items-start gap-3.5 rounded-lg border border-border bg-background/60 p-3.5"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-md border border-edge bg-primary/15 text-primary">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold">{pillar.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {pillar.summary}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <Link
                  to="/consultoria-ia"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 transition-opacity hover:opacity-85"
                >
                  Mais sobre consultoria <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/automacao-residencial"
                  className="inline-flex items-center gap-1.5 rounded-md border border-edge bg-background px-3 py-1.5 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Simulador de automação <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div
        aria-label="Especialidades"
        className="border-y-2 border-edge bg-secondary px-6 py-3 text-secondary-foreground md:px-10"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 overflow-x-auto font-display text-lg font-bold whitespace-nowrap">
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
