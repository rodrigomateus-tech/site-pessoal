import { ArrowRight, Check, Copy } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Reveal } from "@/components/Reveal";
import { buildWhatsAppUrl, SERVICES, SITE } from "@/data/site";

const SERVICE_OPTIONS = [...SERVICES.map((service) => service.title), "Outro assunto"] as const;

export function ContactSection() {
  const [name, setName] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  function composeMessage(): string {
    const cleanName = name.trim();
    const cleanDetails = details.trim();
    const lines = [
      `Olá, RM Tech Solutions!${cleanName ? ` Meu nome é ${cleanName}.` : ""}`,
      `Tenho interesse em: ${service}.`,
      ...(cleanDetails ? [`Detalhes: ${cleanDetails}`] : []),
    ];
    return lines.join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(buildWhatsAppUrl(composeMessage()), "_blank", "noopener,noreferrer");
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(composeMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contato" className="scroll-mt-20 px-5 pb-24">
      <Reveal className="mx-auto grid max-w-6xl gap-10 rounded-xl border-2 border-edge bg-primary p-8 text-primary-foreground shadow-hard-lg md:p-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase opacity-80">
            // 07 · Contato rápido
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight font-extrabold md:text-5xl">
            Bora tirar sua ideia do papel?
          </h2>
          <p className="mt-4 max-w-xl text-lg opacity-90">
            Chega de brigar com tecnologia que não funciona. Conte o que você precisa e montamos o
            caminho juntos, sem compromisso.
          </p>
          <p className="mt-5 font-mono text-xs opacity-80">{SITE.serviceArea}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border-2 border-edge bg-background p-6 text-foreground shadow-hard"
          aria-label="Formulário rápido de diagnóstico"
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="block font-mono text-xs uppercase">
                Seu nome
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ex.: Ana Silva"
                autoComplete="name"
                className="mt-1.5 w-full rounded-md border-2 border-edge bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60"
              />
            </div>

            <div>
              <label htmlFor="contact-service" className="block font-mono text-xs uppercase">
                Como podemos ajudar?
              </label>
              <select
                id="contact-service"
                value={service}
                onChange={(event) => setService(event.target.value)}
                className="mt-1.5 w-full rounded-md border-2 border-edge bg-card px-3.5 py-2.5 text-sm text-foreground"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-details" className="block font-mono text-xs uppercase">
                Resumo do projeto ou dúvida
              </label>
              <textarea
                id="contact-details"
                rows={3}
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                placeholder="Conte brevemente o cenário, objetivo ou prazo..."
                className="mt-1.5 w-full resize-none rounded-md border-2 border-edge bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border-2 border-edge bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01]"
            >
              Enviar no WhatsApp <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border-2 border-edge bg-card px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-primary" aria-hidden="true" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="size-4" aria-hidden="true" /> Copiar resumo
                </>
              )}
            </button>
          </div>
        </form>
      </Reveal>
    </section>
  );
}
