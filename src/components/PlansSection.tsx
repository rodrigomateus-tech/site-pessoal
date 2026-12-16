import { Section } from "@/components/Section";
import { buildWhatsAppUrl, PLANS } from "@/data/site";

const CONTINUOUS_SUPPORT_WA_URL = buildWhatsAppUrl(
  "Olá! Gostaria de saber mais sobre os pacotes de Suporte Contínuo para residências da RM Tech Solutions.",
);

export function PlansSection() {
  return (
    <Section id="planos" n="04" kicker="Planos e pacotes" title="Comece por aqui">
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <article
            key={plan.title}
            className={`relative flex flex-col rounded-xl border-2 border-edge p-8 transition-transform hover:-translate-y-1 ${
              plan.featured
                ? "bg-secondary text-secondary-foreground shadow-hard-lg"
                : "bg-card shadow-hard"
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3.5 right-6 rotate-3 rounded-md border-2 border-edge bg-primary px-3 py-1 font-mono text-xs font-semibold text-primary-foreground">
                mais procurado
              </span>
            )}
            <span className="font-mono text-xs tracking-wider text-primary uppercase">
              {plan.tag}
            </span>
            <h3 className="mt-2 font-display text-3xl font-extrabold">{plan.title}</h3>
            <p className={`mt-2 ${plan.featured ? "opacity-90" : "text-muted-foreground"}`}>
              {plan.description}
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm">
                  <span className="font-mono text-primary" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(plan.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 rounded-md border-2 border-edge bg-primary px-6 py-3 text-center font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              {plan.cta}
            </a>
          </article>
        ))}
      </div>

      <p className="mt-10 text-center text-muted-foreground">
        Também oferecemos pacotes de Suporte Contínuo para residências.{" "}
        <a
          href={CONTINUOUS_SUPPORT_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary underline underline-offset-4"
        >
          Consulte-nos.
        </a>
      </p>
    </Section>
  );
}
