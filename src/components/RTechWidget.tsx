import { ArrowUpRight, Bot, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SafeImage } from "@/components/SafeImage";
import { buildWhatsAppUrl, RTECH_QUICK_ACTIONS, SITE } from "@/data/site";

const RTECH_DIRECT_WA_URL = buildWhatsAppUrl(
  "Oi R-TECH! Vim pelo site da RM Tech Solutions e preciso de ajuda.",
);

export function RTechWidget() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const greetingTimer = window.setTimeout(() => setShowGreeting(true), 4000);
    return () => window.clearTimeout(greetingTimer);
  }, []);

  useEffect(() => {
    if (!panelOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanelOpen(false);
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setPanelOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [panelOpen]);

  return (
    <div ref={containerRef} className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2">
      {panelOpen && (
        <div
          id="rtech-panel"
          role="dialog"
          aria-label="Atendimento rápido R-TECH"
          className="w-72 animate-in rounded-xl border-2 border-primary bg-secondary p-4 text-sm text-foreground shadow-hard-lg duration-200 fade-in slide-in-from-bottom-2 sm:w-80"
        >
          <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
            <div>
              <p className="font-display text-base font-extrabold">Oi! Sou o R-TECH</p>
              <p className="text-xs text-muted-foreground">
                Escolha um assunto para agilizar seu atendimento:
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Fechar painel do R-TECH"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-3 space-y-2">
            {RTECH_QUICK_ACTIONS.map((action) => (
              <li key={action.label}>
                <a
                  href={buildWhatsAppUrl(action.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setPanelOpen(false)}
                  className="flex items-center justify-between gap-2 rounded-md border border-border bg-background/80 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <span>{action.label}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={RTECH_DIRECT_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setPanelOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md border-2 border-edge bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-95"
          >
            Falar direto no WhatsApp <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="flex items-end gap-2">
        {showGreeting && !panelOpen && (
          <div className="mb-8 flex items-start gap-2 rounded-lg border-2 border-primary bg-secondary px-3.5 py-2.5 text-xs text-foreground shadow-hard sm:text-sm">
            <button
              type="button"
              onClick={() => {
                setShowGreeting(false);
                setPanelOpen(true);
              }}
              className="text-left"
            >
              Oi! Sou o <b>R-TECH</b>.
              <br />
              Posso te ajudar?
            </button>
            <button
              type="button"
              onClick={() => setShowGreeting(false)}
              aria-label="Dispensar saudação do R-TECH"
              className="mt-0.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          type="button"
          aria-label={panelOpen ? "Fechar assistente R-TECH" : "Abrir assistente R-TECH"}
          aria-expanded={panelOpen}
          aria-controls="rtech-panel"
          onClick={() => {
            setShowGreeting(false);
            setPanelOpen((prev) => !prev);
          }}
          className="group relative block rounded-full"
        >
          <SafeImage
            src={SITE.assets.mascot}
            alt="R-TECH, mascote da RM Tech Solutions"
            width={96}
            height={96}
            loading="lazy"
            className="size-20 animate-bob object-contain drop-shadow-lg transition-transform group-hover:scale-110 sm:size-24"
            fallback={
              <span className="grid size-16 animate-bob place-items-center rounded-full border-2 border-edge bg-whatsapp text-primary-foreground shadow-hard">
                <Bot className="size-8" aria-hidden="true" />
              </span>
            }
          />
          <span
            aria-hidden="true"
            className="absolute -top-1 right-1 size-3.5 rounded-full border-2 border-background bg-whatsapp"
          />
        </button>
      </div>
    </div>
  );
}
