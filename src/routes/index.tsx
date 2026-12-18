import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PlansSection } from "@/components/PlansSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { RTechWidget } from "@/components/RTechWidget";
import { ServicesSection } from "@/components/ServicesSection";
import { SmartHomeDemoSection } from "@/components/SmartHomeDemoSection";
import { TeamSection } from "@/components/TeamSection";
import { FAQ_ITEMS, GOOGLE_REVIEWS, SERVICES, SITE } from "@/data/site";

const PAGE_TITLE = "RM Tech Solutions | Consultoria em Tecnologia, IA e Automação no RJ";
const PAGE_DESCRIPTION =
  "Consultoria em IA aplicada, suporte em desenvolvimento de sistemas, automação residencial, cibersegurança (LGPD) e manutenção de PC. Rio de Janeiro e remoto em todo o Brasil.";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: SITE.name,
      url: SITE.url,
      image: SITE.ogImage,
      logo: `${SITE.url}${SITE.assets.logo}`,
      description: PAGE_DESCRIPTION,
      telephone: "+55-21-96937-6246",
      areaServed: [
        { "@type": "City", name: "Rio de Janeiro" },
        { "@type": "City", name: "Niterói" },
        { "@type": "AdministrativeArea", name: "Baixada Fluminense" },
        { "@type": "Country", name: "Brasil" },
      ],
      sameAs: [SITE.instagram, SITE.linkedin, SITE.github],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: String(GOOGLE_REVIEWS.length),
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços de Tecnologia",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: "RM Tech Solutions | Eleve o nível da sua tecnologia" },
      {
        property: "og:description",
        content:
          "Automação residencial, IA aplicada e desenvolvimento de sistemas para sua casa ou empresa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/` },
      { property: "og:image", content: SITE.ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "RM Tech Solutions: Automação, IA aplicada e Desenvolvimento",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SITE.ogImage },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  component: IndexPage,
});

export function IndexPage() {
  return (
    <div
      id="topo"
      className="relative min-h-screen overflow-x-hidden bg-background text-foreground"
    >
      <Header />
      <main id="conteudo-principal" tabIndex={-1}>
        <HeroSection />
        <ProcessSection />
        <ServicesSection />
        <SmartHomeDemoSection />
        <ProjectsSection />
        <ReviewsSection />
        <PlansSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <RTechWidget />
    </div>
  );
}
