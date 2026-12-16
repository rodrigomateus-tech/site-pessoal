import { Section } from "@/components/Section";
import { PROCESS_STEPS } from "@/data/site";

export function ProcessSection() {
  return (
    <Section id="processo" n="01" kicker="Metodologia" title="Como trabalhamos">
      <ol className="grid gap-0 border-2 border-edge md:grid-cols-3">
        {PROCESS_STEPS.map((step, index) => (
          <li
            key={step.title}
            className="group border-b-2 border-edge p-7 transition-colors last:border-b-0 hover:bg-primary hover:text-primary-foreground md:border-r-2 md:border-b-0 md:last:border-r-0"
          >
            <span className="font-mono text-sm">passo_0{index + 1}</span>
            <h3 className="mt-6 font-display text-3xl font-extrabold">{step.title}</h3>
            <p className="mt-3 text-muted-foreground group-hover:text-primary-foreground/90">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
