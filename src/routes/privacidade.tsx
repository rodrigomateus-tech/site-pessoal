import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Logo } from "@/components/Logo";
import { buildWhatsAppUrl, SITE } from "@/data/site";

const PRIVACY_TITLE = "Política de Privacidade (LGPD) | RM Tech Solutions";
const PRIVACY_DESCRIPTION =
  "Saiba como a RM Tech Solutions trata dados pessoais com transparência e em conformidade com a Lei Geral de Proteção de Dados (LGPD).";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: PRIVACY_TITLE },
      { name: "description", content: PRIVACY_DESCRIPTION },
      { property: "og:title", content: PRIVACY_TITLE },
      { property: "og:description", content: PRIVACY_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/privacidade` },
      { property: "og:image", content: SITE.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SITE.ogImage },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/privacidade` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-edge/80 bg-background/95">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Logo href="/" eager />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Voltar ao início
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-16">
        <p className="font-mono text-xs tracking-widest text-primary uppercase">
          // Transparência & LGPD
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-muted-foreground">
          A {SITE.name} respeita a sua privacidade e atua em conformidade com a Lei Geral de
          Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).
        </p>

        <div className="mt-10 space-y-8 rounded-xl border-2 border-edge bg-card p-7 shadow-hard sm:p-10">
          <section>
            <h2 className="font-display text-2xl font-bold">1. Coleta mínima de dados</h2>
            <p className="mt-2 text-muted-foreground">
              Este site institucional não utiliza cookies de publicidade, pixels de rastreamento de
              terceiros ou bancos de dados ocultos para armazenar suas informações de navegação.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              2. Informações enviadas voluntariamente
            </h2>
            <p className="mt-2 text-muted-foreground">
              Ao preencher o formulário de contato rápido ou clicar nos botões de WhatsApp, os dados
              informados (como seu nome, serviço de interesse e resumo do projeto) são usados apenas
              para compor a mensagem que você escolhe enviar diretamente pelo WhatsApp ou copiar
              para sua área de transferência.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">3. Finalidade e compartilhamento</h2>
            <p className="mt-2 text-muted-foreground">
              As informações compartilhadas durante o atendimento são utilizadas exclusivamente para
              elaboração de diagnóstico, orçamento e execução dos serviços contratados. Não vendemos
              nem cedemos dados pessoais a terceiros.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">4. Seus direitos (Art. 18 da LGPD)</h2>
            <p className="mt-2 text-muted-foreground">
              Você pode solicitar, a qualquer momento, confirmação da existência de tratamento,
              acesso, correção ou eliminação dos dados pessoais compartilhados em atendimentos
              anteriores.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">5. Contato</h2>
            <p className="mt-2 text-muted-foreground">
              Para exercer seus direitos ou tirar dúvidas sobre esta política, fale diretamente com
              a {SITE.name} pelo{" "}
              <a
                href={buildWhatsAppUrl(
                  "Olá! Gostaria de tratar sobre privacidade e dados pessoais (LGPD).",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                WhatsApp oficial
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
