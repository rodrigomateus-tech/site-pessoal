import { Cpu } from "lucide-react";

import { SafeImage } from "@/components/SafeImage";
import { SITE } from "@/data/site";

interface LogoProps {
  href?: string;
  eager?: boolean;
}

export function Logo({ href = "#topo", eager = false }: LogoProps) {
  return (
    <a
      href={href}
      className="flex items-center gap-2.5 rounded-md font-display text-lg font-extrabold tracking-tight transition-opacity hover:opacity-90"
    >
      <SafeImage
        src={SITE.assets.logo}
        alt={SITE.name}
        width={36}
        height={36}
        loading={eager ? "eager" : "lazy"}
        className="size-9 rounded-md object-cover"
        fallback={
          <span className="grid size-9 place-items-center rounded-md bg-foreground text-background">
            <Cpu className="size-4" aria-hidden="true" />
          </span>
        }
      />
      <span>{SITE.shortName}</span>
    </a>
  );
}
