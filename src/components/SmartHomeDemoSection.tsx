import { Link } from "@tanstack/react-router";
import { ArrowRight, Home, Smartphone, Sparkles } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SmartHomeDemo } from "@/components/SmartHomeDemo";
import { buildWhatsAppUrl } from "@/data/site";

const DEMO_SECTION_WA_URL = buildWhatsAppUrl(
  "Olá! Vi a demonstração prática de Automação Residencial no site e gostaria de fazer um diagnóstico.",
);

const DEMO_BENEFITS = [
  {
    icon: Sparkles,
    title: "1 toque ou comando de voz",
    description: "Luz, ar-condicionado, persiana e alarme mudam juntos em segundos.",
  },
  {
    icon: Home,
    title: "Sem obra nem quebra-quebra",
    description: "Instalação limpa e reversível — ideal também para imóveis alugados.",
  },
  {
    icon: Smartphone,
    title: "Fácil para toda a família",
    description: "Entregamos tudo configurado no celular, Alexa ou Google e ensinamos a usar.",
  },
] as const;

export function SmartHomeDemoSection() {
  return (
    <section id="demonstracao" className="scroll-mt-20 px-5 py-16 md:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
          <div>
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              // Demonstração prática · Sem complicação
            </p>
            <h2 className="mt-3 font-display text-4xl leading-none font-extrabold tracking-tight md:text-5xl">
              Veja na prática como é simples controlar sua casa
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Automação residencial não precisa ser complexa nem cara. Teste o exemplo ao lado e
              veja como uma única rotina ajusta o ambiente inteiro para você.
            </p>

            <ul className="mt-6 space-y-4">
              {DEMO_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <li key={benefit.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-md border-2 border-edge bg-primary/15 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-foreground">
                        {benefit.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={DEMO_SECTION_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                Quero na minha casa <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                to="/automacao-residencial"
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-edge bg-card px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Saiba mais sobre automação <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <SmartHomeDemo />
        </div>
      </Reveal>
    </section>
  );
}
