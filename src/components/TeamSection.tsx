import { ArrowUpRight, FolderGit2, Linkedin } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

import { SafeImage } from "@/components/SafeImage";
import { Section } from "@/components/Section";
import { FOUNDER, SITE, STACKS } from "@/data/site";

const STACK_CATEGORIES = Object.keys(STACKS);

export function TeamSection() {
  const [selectedCategory, setSelectedCategory] = useState(STACK_CATEGORIES[0] ?? "IA & Automação");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const initials = FOUNDER.name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("");

  const activeItems = STACKS[selectedCategory] ?? [];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % STACK_CATEGORIES.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + STACK_CATEGORIES.length) % STACK_CATEGORIES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = STACK_CATEGORIES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = STACK_CATEGORIES[nextIndex];
      if (nextCategory) {
        setSelectedCategory(nextCategory);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  }

  return (
    <Section id="equipe" n="05" kicker="A mente por trás" title="Quem está do outro lado">
      <p className="-mt-4 mb-12 max-w-3xl text-lg text-muted-foreground">
        A RM Tech Solutions nasceu como uma iniciativa sem fins lucrativos para ensinar informática
        básica, montagem e manutenção a quem dava os primeiros passos no computador. Hoje,
        transformamos essa base prática em serviços de qualidade, levando engenharia, automação e
        inovação para soluções em casa inteligente, software, suporte técnico e consultoria em TI e
        IA.
      </p>

      <div className="mx-auto max-w-3xl">
        <article className="rounded-xl border-2 border-edge bg-card p-7 shadow-hard-lg sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
              <SafeImage
                src={SITE.assets.founder}
                alt={FOUNDER.name}
                width={80}
                height={80}
                className="size-20 rounded-md border-2 border-edge object-cover"
                fallback={
                  <span className="grid size-20 place-items-center rounded-md border-2 border-edge bg-primary font-display text-2xl font-extrabold text-primary-foreground">
                    {initials}
                  </span>
                }
              />
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-extrabold">{FOUNDER.name}</h3>
                <p className="font-mono text-xs text-primary uppercase">{FOUNDER.role}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-edge bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Linkedin className="size-3.5" aria-hidden="true" /> LinkedIn{" "}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-edge bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <FolderGit2 className="size-3.5" aria-hidden="true" /> GitHub{" "}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Destaques profissionais">
            {FOUNDER.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-md border border-border bg-background/70 px-3 py-1 font-mono text-xs text-foreground"
              >
                {highlight}
              </li>
            ))}
          </ul>

          <p className="mt-5 leading-relaxed text-muted-foreground">{FOUNDER.bio}</p>

          <div className="mt-7 border-t-2 border-edge pt-6">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">
              Stacks & Tecnologias
            </p>
            <div
              className="mt-4 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Categorias de tecnologias"
            >
              {STACK_CATEGORIES.map((category, index) => {
                const isSelected = selectedCategory === category;
                const slug = `stack-${index}`;

                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`tab-${slug}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${slug}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedCategory(category)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`rounded-md border-2 border-edge px-3 py-1.5 text-sm font-semibold transition-colors ${
                      isSelected ? "bg-foreground text-background" : "hover:bg-muted"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <ul
              key={selectedCategory}
              id={`panel-stack-${STACK_CATEGORIES.indexOf(selectedCategory)}`}
              role="tabpanel"
              aria-labelledby={`tab-stack-${STACK_CATEGORIES.indexOf(selectedCategory)}`}
              tabIndex={0}
              className="mt-5 flex flex-wrap gap-2"
            >
              {activeItems.map((tech, index) => (
                <li
                  key={tech}
                  style={{ animationDelay: `${index * 40}ms` }}
                  className="animate-in rounded-md bg-muted px-3 py-1.5 font-mono text-xs duration-300 fade-in zoom-in-95 fill-mode-both"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </Section>
  );
}
