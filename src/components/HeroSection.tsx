import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  Home,
  Laptop,
  Lightbulb,
  Mic,
  Plus,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";

import { buildWhatsAppUrl, GOOGLE_REVIEWS, HERO_WORDS, SERVICES_STRIP } from "@/data/site";

const HERO_WA_URL = buildWhatsAppUrl(
  "Olá! Gostaria de fazer um diagnóstico gratuito com a RM Tech Solutions.",
);

const HERO_PILLARS = [
  {
    icon: Home,
    badge: "Luz · Ar · TV · Voz",
    title: "Casa Inteligente sem obra",
    description: "Controle sua casa pela voz ou celular, do jeito mais simples para toda a família.",
    href: "#demonstracao",
  },
  {
    icon: Bot,
    badge: "Trabalho · Estudos",
    title: "Inteligência Artificial na prática",
    description: "Mostramos passo a passo como usar IA para economizar tempo nas suas tarefas.",
    href: "#servicos",
  },
  {
    icon: Laptop,
    badge: "PC · Sites · Segurança",
    title: "Computador e sistemas sem dor de cabeça",
    description: "Deixamos seu computador rápido, seus dados protegidos e seu projeto funcionando.",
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
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              // Rio de Janeiro · Presencial e Remoto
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
              Casa inteligente, inteligência artificial e suporte em tecnologia, tudo explicado em
              linguagem simples e com acompanhamento depois da entrega.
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
            aria-label="Resumo visual das soluções RM Tech"
            className="rounded-xl border-2 border-edge bg-card p-5 shadow-hard-lg sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <p className="font-display text-sm font-bold text-foreground">
                Na prática, o que muda para você
              </p>
              <a
                href="#avaliacoes"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-primary/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary transition-opacity hover:opacity-85"
              >
                <Star className="size-3 fill-primary" aria-hidden="true" />
                5.0 no Google ({GOOGLE_REVIEWS.length})
              </a>
            </div>

            {/* Fluxo visual ultra-simples em 3 passos */}
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-primary/35 bg-background/70 p-3 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <span className="grid size-8 place-items-center rounded-full bg-primary/15 text-primary">
                  <Mic className="size-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] leading-tight font-medium text-foreground">
                  Você fala ou toca
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_16px_-2px_var(--color-primary)]">
                  <Lightbulb className="size-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] leading-tight font-medium text-foreground">
                  Tudo funciona junto
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="grid size-8 place-items-center rounded-full bg-primary/15 text-primary">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] leading-tight font-medium text-foreground">
                  Sem complicação
                </span>
              </div>
            </div>

            <ul className="mt-4 space-y-2.5">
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
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <p className="font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                            {pillar.title}
                          </p>
                          <span className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                            {pillar.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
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
              className="group mt-4 flex w-full items-center justify-between gap-2 rounded-lg border-2 border-primary/60 bg-primary/15 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles
                  className="size-4 shrink-0 text-primary transition-colors group-hover:text-primary-foreground"
                  aria-hidden="true"
                />
                Testar demonstração prática de Casa Inteligente
              </span>
              <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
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
