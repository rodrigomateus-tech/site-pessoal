import { Plus } from "lucide-react";
import { useState } from "react";

import { Section } from "@/components/Section";
import { FAQ_ITEMS } from "@/data/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" n="06" kicker="Dúvidas frequentes" title="Perguntas comuns">
      <div className="max-w-3xl border-t-2 border-edge">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const buttonId = `faq-trigger-${index}`;
          const panelId = `faq-panel-${index}`;

          return (
            <div key={item.question} className="border-b-2 border-edge py-5">
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-sm text-left font-display text-xl font-bold transition-colors hover:text-primary"
                >
                  <span>{item.question}</span>
                  <Plus
                    aria-hidden="true"
                    className={`size-6 shrink-0 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-45 text-primary" : ""
                    }`}
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 leading-relaxed text-muted-foreground">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
