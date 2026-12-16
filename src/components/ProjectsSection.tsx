import { FolderGit2, Instagram } from "lucide-react";

import { Section } from "@/components/Section";
import { PROJECTS, SITE } from "@/data/site";

export function ProjectsSection() {
  return (
    <Section id="projetos" n="03" kicker="Portfólio & Cases" title="Soluções na prática">
      <div className="grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-xl border-2 border-edge bg-card p-7 shadow-hard transition-transform hover:-translate-y-1"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs tracking-wider text-primary uppercase">
                {project.tag}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">{project.context}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl leading-tight font-extrabold">
              {project.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <p className="mt-4 rounded-md border border-border bg-background/60 px-3.5 py-2.5 text-xs text-foreground">
              <span className="font-mono text-primary uppercase">Resultado: </span>
              {project.outcome}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias e abordagens">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-muted px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
        <span>Quer acompanhar bastidores e repositórios técnicos?</span>
        <div className="flex flex-wrap gap-3">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border-2 border-edge bg-card px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <FolderGit2 className="size-3.5" aria-hidden="true" /> GitHub
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border-2 border-edge bg-card px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Instagram className="size-3.5" aria-hidden="true" /> Instagram
          </a>
        </div>
      </div>
    </Section>
  );
}
