import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/Logo";
import { buildWhatsAppUrl, NAV_ITEMS, SITE } from "@/data/site";

const FOOTER_WA_URL = buildWhatsAppUrl("Olá! Vim pelo site da RM Tech Solutions.");

export function Footer() {
  return (
    <footer className="border-t-2 border-edge bg-card/40 px-5 pt-14 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo href="/#topo" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Automação residencial, consultoria em IA, cibersegurança e suporte técnico com clareza
              do diagnóstico à entrega.
            </p>
            <p className="font-mono text-xs text-primary">{SITE.location}</p>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">Navegação</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className="transition-colors hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">Soluções</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/automacao-residencial" className="transition-colors hover:text-primary">
                  Automação Residencial (RJ)
                </Link>
              </li>
              <li>
                <Link to="/consultoria-ia" className="transition-colors hover:text-primary">
                  Consultoria em IA Aplicada
                </Link>
              </li>
              <li>
                <a href="/#servicos" className="transition-colors hover:text-primary">
                  Suporte em Desenvolvimento
                </a>
              </li>
              <li>
                <a href="/#servicos" className="transition-colors hover:text-primary">
                  Cibersegurança & LGPD
                </a>
              </li>
              <li>
                <a href="/#servicos" className="transition-colors hover:text-primary">
                  Manutenção de PC
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-widest text-primary uppercase">
              Contato & Redes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={FOOTER_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  WhatsApp Oficial
                </a>
              </li>
              <li>
                <a
                  href={SITE.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  Avaliações no Google
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Atendimento presencial no RJ e remoto no Brasil</span>
            <Link to="/privacidade" className="underline underline-offset-4 hover:text-primary">
              Política de Privacidade (LGPD)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
