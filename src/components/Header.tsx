import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/Logo";
import { NAV_ITEMS } from "@/data/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionIds = NAV_ITEMS.map((item) => item.href.replace(/^#/, ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topEntry = visible[0];
        if (topEntry?.target.id) {
          setActiveHref(`#${topEntry.target.id}`);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-edge/80 bg-background/95 backdrop-blur-md"
    >
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:border-2 focus:border-edge focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo eager />

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-sm py-1 font-mono text-xs tracking-wider uppercase transition-colors hover:text-primary ${
                  isActive ? "font-semibold text-primary" : "text-muted-foreground"
                }`}
              >
                <span className="text-primary">0{index + 1}</span> {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-primary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <a
          href="#contato"
          className="hidden rounded-md border-2 border-edge bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none md:inline-flex"
        >
          Fazer diagnóstico
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-md border-2 border-edge p-2 md:hidden"
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="flex flex-col border-t border-edge/80 bg-background px-5 py-4 shadow-lg md:hidden"
        >
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-border py-3 font-display text-xl font-bold transition-colors hover:text-primary ${
                  isActive ? "text-primary" : ""
                }`}
              >
                <span className="mr-3 font-mono text-sm text-primary">0{index + 1}</span>
                {item.label}
              </a>
            );
          })}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="mt-4 rounded-md border-2 border-edge bg-primary px-5 py-3 text-center font-semibold text-primary-foreground"
          >
            Fazer diagnóstico
          </a>
        </nav>
      )}
    </header>
  );
}
