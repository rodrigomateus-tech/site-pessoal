# RM Tech Solutions - Site Institucional

[![Netlify Status](https://api.netlify.com/api/v1/badges/56d4ddb8-3e6b-4ed3-a6d4-6e7e046be582/deploy-status?branch=main)](https://rmtechsolutionss.netlify.app/)

Aplicação web institucional da **RM Tech Solutions**, desenvolvida com foco em performance, acessibilidade, identidade visual autoral (paleta Ébano & Ouro inspirada em geometria Kente) e experiência interativa com o assistente virtual **R-TECH**.

🔗 **Acesse online:** [rmtechsolutionss.netlify.app](https://rmtechsolutionss.netlify.app/)

---

## Principais Recursos

- **Identidade Visual & UI:** Design responsivo em tema escuro (Ébano `#1C120C`, Ouro `#D97706` e Areia `#FAF5EE`) com componentes modulares e acessíveis (WAI-ARIA, navegação por teclado e suporte a `prefers-reduced-motion`).
- **Portfólio, Serviços & Diagnóstico Rápido:** Abas acessíveis de serviços e stacks, seção de cases práticos e formulário de briefing rápido com envio direto para WhatsApp ou cópia em 1 clique.
- **Assistente Interativo (R-TECH):** Widget flutuante com atalhos rápidos por assunto e direcionamento contextualizado para atendimento via WhatsApp.
- **SEO & LGPD:** Open Graph com imagem personalizada (`og-image.jpg`), dados estruturados JSON-LD (`ProfessionalService` + `FAQPage`), `sitemap.xml` e página dedicada de Política de Privacidade (`/privacidade`).

---

## Tecnologias Utilizadas

- **React 19** + **TypeScript**
- **TanStack Start / TanStack Router** (roteamento file-based e SSR)
- **Tailwind CSS v4** (estilização)
- **Vite** + **Vitest** (build, dev server e testes)

---

## Como rodar o projeto localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Scripts úteis:
   - `npm run build` — gera o build de produção
   - `npm run test` — executa a suíte de testes com Vitest
   - `npm run lint` — verifica estilo e regras com ESLint + Prettier
   - `npm run typecheck` — valida tipagem TypeScript

---

## Autor

**Rodrigo Mateus** — Fundador da RM Tech Solutions

- LinkedIn: [rodrigo-mateus-ti](https://www.linkedin.com/in/rodrigo-mateus-ti/)
- GitHub: [rodrigomateus-tech](https://github.com/rodrigomateus-tech)
- Instagram: [@rmtechsolutionss](https://www.instagram.com/rmtechsolutionss/)
