import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Home, Shield, Smartphone, Sparkles } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { RTechWidget } from "@/components/RTechWidget";
import { SmartHomeDemo } from "@/components/SmartHomeDemo";
import { buildWhatsAppUrl, SITE } from "@/data/site";

const PAGE_TITLE = "Automação Residencial no Rio de Janeiro | RM Tech Solutions";
const PAGE_DESCRIPTION =
  "Automação residencial sem quebra-quebra no Rio de Janeiro, Baixada Fluminense e Niterói. Alexa, Google Home, iluminação, climatização e rotinas inteligentes para casas e apartamentos alugados.";

const WA_URL = buildWhatsAppUrl(
  "Olá! Vi a página de Automação Residencial no site e gostaria de fazer um diagnóstico para minha casa.",
);

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Automação Residencial sem Quebra-Quebra",
  serviceType: "Automação Residencial",
  provider: {
    "@type": "ProfessionalService",
    name: SITE.name,
    url: SITE.url,
  },
  areaServed: [
    { "@type": "City", name: "Rio de Janeiro" },
    { "@type": "City", name: "Niterói" },
    { "@type": "AdministrativeArea", name: "Baixada Fluminense" },
  ],
  description: PAGE_DESCRIPTION,
};

const HIGHLIGHTS = [
  {
    icon: Home,
    title: "Sem quebra-quebra nem obra",
    description:
      "Trabalhamos com dispositivos Wi-Fi, Zigbee e Bluetooth Mesh. Você não precisa abrir parede nem passar cabeamento novo.",
  },
  {
    icon: Smartphone,
    title: "Voz e celular integrados",
    description:
      "Controle iluminação, ar-condicionado, TV e tomadas direto pelo celular, Alexa ou Google Assistente, mesmo fora de casa.",
  },
  {
    icon: Sparkles,
    title: "Cenas sob medida para sua rotina",
    description:
      "Crie modos como Cinema, Trabalho, Boa Noite e Sair de Casa para acionar vários dispositivos com um único comando.",
  },
  {
    icon: Shield,
    title: "Perfeito para imóvel alugado",
    description:
      "A instalação é reversível. Se você mudar de endereço no futuro, desconecta os equipamentos e leva tudo com você.",
  },
] as const;

const DELIVERABLES = [
  "Diagnóstico do imóvel e indicação dos equipamentos certos sem desperdício",
  "Configuração completa de assistentes de voz (Alexa e Google Home)",
  "Automação de iluminação, climatização, persianas e sensores",
  "Criação de rotinas automáticas por horário, presença ou voz",
  "Treinamento prático na entrega para toda a família usar com facilidade",
  "Opção de pacote de Suporte Contínuo para residências",
] as const;

export const Route = createFileRoute("/automacao-residencial")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/automacao-residencial` },
      { property: "og:image", content: SITE.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SITE.ogImage },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/automacao-residencial` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SERVICE_SCHEMA) }],
  }),
  component: HomeAutomationPage,
});

function HomeAutomationPage() {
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
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              // Rio de Janeiro · Capital, Baixada e Niterói
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Automação residencial sem quebra-quebra no Rio de Janeiro
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Transforme sua casa ou apartamento com iluminação inteligente, controle de clima,
              rotinas automáticas e integração com Alexa ou Google Home, tudo explicado de forma
              simples na entrega.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              >
                Solicitar diagnóstico gratuito <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                to="/"
                hash="planos"
                className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-card px-6 py-3.5 font-semibold transition-colors hover:bg-foreground hover:text-background"
              >
                Ver planos
              </Link>
            </div>
          </div>

          <SmartHomeDemo />
        </div>

        <section className="mt-24">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">
            Por que automatizar com a RM Tech?
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border-2 border-edge bg-card p-6 shadow-hard"
                >
                  <span className="grid size-11 place-items-center rounded-md border-2 border-edge bg-primary text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-20 rounded-xl border-2 border-edge bg-card p-8 shadow-hard-lg md:p-10">
          <h2 className="font-display text-3xl font-extrabold">O que está incluído no projeto</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {DELIVERABLES.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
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
              Falar no WhatsApp sobre minha casa{" "}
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
