import { ArrowRight, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { SmartHomeDemo } from "@/components/SmartHomeDemo";
import { buildWhatsAppUrl, HERO_WORDS, SERVICES_STRIP } from "@/data/site";

const HERO_WA_URL = buildWhatsAppUrl(
  "Olá! Gostaria de fazer um diagnóstico gratuito com a RM Tech Solutions.",
);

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
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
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

          <SmartHomeDemo />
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
