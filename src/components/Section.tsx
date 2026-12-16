import type { ReactNode } from "react";

import { Reveal } from "@/components/Reveal";

interface SectionProps {
  id: string;
  n: string;
  kicker: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, n, kicker, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 px-5 py-20 md:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-4xl leading-none font-extrabold tracking-tight md:text-6xl">
            {title}
          </h2>
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span className="text-primary">{n}</span> / {kicker}
          </span>
        </div>
        {children}
      </Reveal>
    </section>
  );
}
