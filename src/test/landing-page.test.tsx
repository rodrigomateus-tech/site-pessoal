import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { ContactSection } from "@/components/ContactSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PlansSection } from "@/components/PlansSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { RTechWidget } from "@/components/RTechWidget";
import { ServicesSection } from "@/components/ServicesSection";
import { SmartHomeDemo } from "@/components/SmartHomeDemo";
import { SmartHomeDemoSection } from "@/components/SmartHomeDemoSection";
import { TeamSection } from "@/components/TeamSection";

function renderWithRouter(ui: ReactNode) {
  const rootRoute = createRootRoute({ component: () => <>{ui}</> });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => null,
  });
  const autoRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/automacao-residencial",
    component: () => null,
  });
  const aiRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/consultoria-ia",
    component: () => null,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, autoRoute, aiRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  return render(<RouterProvider router={router} />);
}

describe("RM Tech Solutions interactive components", () => {
  it("controls smart home routines, switches, temperature, and post-interaction CTA", () => {
    render(<SmartHomeDemo />);

    expect(screen.getByText(/Demonstração prática · Casa Inteligente/i)).toBeInTheDocument();
    expect(screen.getByText(/Teste em 1 clique:/i)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Quero na minha casa/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Modo Cinema/i }));
    expect(screen.getByText(/Modo Cinema ativado:/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Quero na minha casa/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Aumentar temperatura/i }));
    expect(screen.getByText(/Ar-condicionado ajustado para 21°C\./i)).toBeInTheDocument();

    const alarmSwitch = screen.getByRole("switch", { name: /Alarme/i });
    expect(alarmSwitch).toHaveAttribute("aria-checked", "false");
    fireEvent.click(alarmSwitch);
    expect(alarmSwitch).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText(/Alarme residencial armado\./i)).toBeInTheDocument();
  });

  it("focuses the Hero on consulting and renders dedicated home demo section", async () => {
    renderWithRouter(<HeroSection />);

    expect(
      await screen.findByRole("heading", { name: /Consultoria em tecnologia para o seu/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("complementary", { name: /Resumo da consultoria/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Mais sobre consultoria/i })).toHaveAttribute(
      "href",
      "/consultoria-ia",
    );
    expect(screen.getByRole("link", { name: /Simulador de automação/i })).toHaveAttribute(
      "href",
      "/automacao-residencial",
    );
    expect(screen.getByRole("link", { name: /Ver demonstração ao vivo/i })).toHaveAttribute(
      "href",
      "#demonstracao",
    );
    expect(
      screen.queryByRole("region", { name: /Demonstração prática de automação residencial/i }),
    ).not.toBeInTheDocument();

    renderWithRouter(<SmartHomeDemoSection />);
    expect(
      await screen.findByRole("heading", {
        name: /Veja na prática como sua casa obedece você/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Saiba mais sobre automação/i })).toBeInTheDocument();
  });

  it("switches services via click and keyboard navigation with proper ARIA linkage", async () => {
    renderWithRouter(<ServicesSection />);

    const firstTab = await screen.findByRole("tab", { name: /Consultoria em IA/i });
    const secondTab = screen.getByRole("tab", { name: /Automação Residencial/i });

    expect(firstTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("IAs generativas");

    fireEvent.keyDown(firstTab, { key: "ArrowDown" });
    expect(secondTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Alexa e Google Home");
  });

  it("renders practical project cases without sales CTA buttons on cards", () => {
    render(<ProjectsSection />);

    expect(
      screen.getByRole("heading", { name: /Reestruturação de Infraestrutura a Custo Zero/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Quero algo parecido/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/rodrigomateus-tech",
    );
  });

  it("renders 3 verified Google reviews without repetition and links to Google", () => {
    render(<ReviewsSection />);

    expect(screen.getByText(/5\.0 no Google/i)).toBeInTheDocument();
    expect(screen.getByText(/Josiane Cristina/i)).toBeInTheDocument();
    expect(screen.getByText(/Heloisa Santos/i)).toBeInTheDocument();
    expect(screen.getByText(/Willian Manarin/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver no Google/i })).toHaveAttribute(
      "href",
      "https://share.google/71VN2YK2VcrcK9xAb",
    );
  });

  it("keeps plan WhatsApp messages consistent, highlights Consultoria e IA, and restricts continuous support copy to residencias", () => {
    render(<PlansSection />);

    const formatacaoLink = screen.getByRole("link", { name: /Solicitar Formatação Base/i });
    expect(formatacaoLink.getAttribute("href")).toContain(encodeURIComponent("Formatação Base"));

    const consultingCard = screen
      .getByRole("heading", { name: /Consultoria e IA/i })
      .closest("article");
    expect(consultingCard).toHaveTextContent(/mais procurado/i);

    expect(
      screen.getByText(/Também oferecemos pacotes de Suporte Contínuo para residências\./i),
    ).toBeInTheDocument();
  });

  it("switches founder tech stacks tabs", () => {
    render(<TeamSection />);

    const webTab = screen.getByRole("tab", { name: "Web & Dados" });
    fireEvent.click(webTab);

    expect(webTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Supabase");
  });

  it("toggles mobile header menu with aria-expanded and closes on Escape", () => {
    render(<Header />);

    const menuButton = screen.getByRole("button", { name: /Abrir menu de navegação/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: /Navegação mobile/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("renders animated R-TECH GIF and toggles quick-action panel", () => {
    render(<RTechWidget />);

    expect(screen.getByAltText(/R-TECH, mascote da RM Tech Solutions/i)).toHaveAttribute(
      "src",
      "/images/r-tech.gif",
    );

    const trigger = screen.getByRole("button", { name: /Abrir assistente R-TECH/i });
    fireEvent.click(trigger);

    expect(screen.getByRole("dialog", { name: /Atendimento rápido R-TECH/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Automatizar minha casa/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("submits structured brief to WhatsApp from the contact form", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText(/Seu nome/i), { target: { value: "Maria" } });
    fireEvent.change(screen.getByLabelText(/Resumo do projeto ou dúvida/i), {
      target: { value: "Quero automatizar minha sala." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Enviar no WhatsApp/i }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    const url = String(openSpy.mock.calls[0]?.[0] ?? "");
    expect(url).toContain("https://wa.me/5521969376246");
    expect(url).toContain(encodeURIComponent("Maria"));
    expect(url).toContain(encodeURIComponent("Quero automatizar minha sala."));

    openSpy.mockRestore();
  });
});
