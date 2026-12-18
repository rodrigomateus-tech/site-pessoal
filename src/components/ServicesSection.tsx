import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

import { Section } from "@/components/Section";
import { buildWhatsAppUrl, SERVICES, type ServiceItem } from "@/data/site";

function ServiceDetailsContent({ service }: { service: ServiceItem }) {
  const Icon = service.icon;

  return (
    <>
      <span className="grid size-12 place-items-center rounded-md border-2 border-edge bg-primary text-primary-foreground lg:size-14">
        <Icon className="size-6 lg:size-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-extrabold lg:mt-6 lg:text-3xl">
        {service.title}
      </h3>
      <p className="mt-2.5 text-base text-muted-foreground lg:mt-3 lg:text-lg">
        {service.description}
      </p>
      <ul className="mt-5 space-y-3 lg:mt-6">
        {service.items.map((item) => (
          <li
            key={item}
            className="flex gap-3 border-t border-dashed border-border pt-3 text-sm sm:text-base"
          >
            <span className="font-mono text-primary" aria-hidden="true">
              →
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap items-center gap-5 lg:mt-8">
        <a
          href={buildWhatsAppUrl(service.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4 transition-opacity hover:opacity-85"
        >
          Conversar sobre {service.title} <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        {service.pagePath && (
          <Link
            to={service.pagePath}
            className="inline-flex items-center gap-1.5 rounded-md border-2 border-edge bg-background px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {service.pageLabel ?? "Mais informações"}{" "}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </>
  );
}

export function ServicesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeService = SERVICES[selectedIndex] ?? SERVICES[0]!;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % SERVICES.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + SERVICES.length) % SERVICES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = SERVICES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <Section id="servicos" n="02" kicker="Arquitetura de soluções" title="O que fazemos por você">
      {/* Mobile: accordion expansivel logo abaixo de cada servico */}
      <div className="space-y-3 lg:hidden">
        {SERVICES.map((service, index) => {
          const isOpen = selectedIndex === index;
          return (
            <div
              key={service.id}
              className={`rounded-xl border-2 transition-colors ${
                isOpen ? "border-primary bg-card shadow-hard" : "border-edge bg-card/60"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-service-panel-${service.id}`}
                onClick={() => setSelectedIndex(index)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left"
              >
                <span className="font-mono text-xs text-primary">0{index + 1}</span>
                <span className="font-display text-xl font-bold">{service.title}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`ml-auto size-5 shrink-0 text-primary transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div
                  id={`mobile-service-panel-${service.id}`}
                  className="border-t border-border px-5 pt-5 pb-6"
                >
                  <ServiceDetailsContent service={service} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop: abas laterais com WAI-ARIA + painel a direita */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-[1fr_1.2fr]">
        <div
          role="tablist"
          aria-label="Lista de serviços"
          aria-orientation="vertical"
          className="flex flex-col"
        >
          {SERVICES.map((service, index) => {
            const isSelected = selectedIndex === index;
            const tabId = `service-tab-${service.id}`;
            const panelId = `service-panel-${service.id}`;

            return (
              <button
                key={service.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`flex items-center gap-4 border-b border-border py-5 text-left transition-all ${
                  isSelected ? "pl-3 text-primary" : "hover:pl-2 hover:text-foreground"
                }`}
              >
                <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                <span className="font-display text-2xl font-bold sm:text-3xl">{service.title}</span>
                <ArrowRight
                  aria-hidden="true"
                  className={`ml-auto size-5 shrink-0 transition-opacity ${
                    isSelected ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div
          key={activeService.id}
          id={`service-panel-${activeService.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeService.id}`}
          tabIndex={0}
          className="animate-in rounded-xl border-2 border-edge bg-card p-8 shadow-hard-lg duration-300 fade-in slide-in-from-right-4"
        >
          <ServiceDetailsContent service={activeService} />
        </div>
      </div>
    </Section>
  );
}
