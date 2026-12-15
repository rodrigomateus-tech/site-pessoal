import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Bot, Code2, Cpu, Home, Laptop, Menu, Plus, ShieldCheck, X,
} from "lucide-react";


const WA = "https://wa.me/5521969376246";
const wa = (msg: string) => `${WA}?text=${encodeURIComponent(msg)}`;
const IG = "https://www.instagram.com/rmtechsolutionss/";
const LOGO = "/images/logo-rm.png";
const MASCOT = "/images/r-tech.gif";
const HERO_IMG = "/images/hero.jpg";
const RODRIGO_IMG = "/images/rodrigo-mateus.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RM Tech Solutions | Automação, IA e Desenvolvimento no RJ" },
      { name: "description", content: "Automação residencial, consultoria em IA, cibersegurança, manutenção de PC e suporte em desenvolvimento de sistemas. Rio de Janeiro e remoto em todo o Brasil." },
      { property: "og:title", content: "RM Tech Solutions | Eleve o nível da sua tecnologia" },
      { property: "og:description", content: "Automação, IA e desenvolvimento para sua casa ou empresa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Processo", "#processo"], ["Serviços", "#servicos"], ["Planos", "#planos"],
  ["Equipe", "#equipe"], ["Dúvidas", "#faq"],
] as const;

const steps = [
  { t: "Diagnóstico", d: "A gente conversa, entende sua rotina e mapeia o que realmente precisa ser resolvido, em casa ou na empresa." },
  { t: "Proposta", d: "Você recebe uma solução sob medida, com custo claro e sem empurrar o que você não precisa." },
  { t: "Execução", d: "Implementação cuidadosa, testada na sua frente, com garantia e suporte depois da entrega." },
];

const services = [
  { icon: Home, t: "Automação Residencial", d: "Iluminação, segurança e climatização controladas pela voz ou pelo celular.", items: ["Alexa e Google Home", "Rotinas e cenas automáticas", "Projetos IoT sem quebra-quebra"] },
  { icon: Bot, t: "Consultoria em IA", d: "IA de verdade aplicada ao seu dia, sem modismo.", items: ["Metodologia de uso de IA em desenvolvimento", "IA aplicada aos estudos", "Utilização de IA no dia a dia", "Sugestão de IAs generativas"] },
  { icon: Code2, t: "Suporte em Desenvolvimento", d: "Coloco à disposição minha experiência técnica para auxiliar no desenvolvimento do seu software, da arquitetura à entrega, com base nas tecnologias que domino.", items: ["Front-end e back-end (React, Node.js, Python)", "Banco de dados e políticas de acesso", "Automações com n8n e Supabase", "Aplicações com RAG e agentes de IA"] },
  { icon: ShieldCheck, t: "Cibersegurança", d: "Proteja seus dados e entenda seus direitos.", items: ["Clareza sobre a LGPD", "Cuidados com seus dados na máquina pessoal"] },
  { icon: Laptop, t: "Manutenção de PC", d: "Seu computador rápido de novo.", items: ["Formatação e backup", "Drivers atualizados", "Otimização do sistema"] },
];

const plans = [
  { tag: "TI Essencial", t: "Formatação Base", d: "Para computadores lentos que precisam de uma limpeza geral.", items: ["Instalação do Windows", "Drivers atualizados", "Otimização leve do sistema"], cta: "Contratar plano", msg: "Olá! Tenho interesse na Formatação Básica" },
  { tag: "Casa Inteligente", t: "Automação Start", d: "O primeiro passo: transforme um cômodo inteiro.", items: ["Configuração de assistente (Alexa/Google)", "Automação de iluminação (1 zona)", "Criação de rotinas básicas", "Treinamento de uso"], cta: "Quero automatizar", msg: "Olá! Tenho interesse no plano Automação Start", featured: true },
  { tag: "Empresarial", t: "Consultoria e IA", d: "Estratégia para modernizar os processos do seu negócio.", items: ["Mapeamento de gargalos manuais", "Sugestão de IAs generativas", "Planejamento de infraestrutura TI"], cta: "Agendar reunião", msg: "Olá! Tenho interesse na Consultoria Empresarial" },
];

const stacks: Record<string, string[]> = {
  Linguagens: ["JavaScript", "Python", "C", "CSS", "Batch Script", "Gherkin/BDD"],
  "Web & Dados": ["React", "Node.js", "MySQL", "Supabase", "Edge Functions", "Políticas de acesso"],
  "IA & Automação": ["RAG (pesquisa semântica, embeddings, bancos vetoriais)", "Agentes de IA com orquestração via MCP", "Lovable", "Cursor", "n8n", "OCR e extração de dados"],
  Outros: ["Linux básico", "Scrum", "Kanban"],
};

const faq = [
  ["Atendem presencialmente na minha região?", "Atendemos presencialmente no Rio de Janeiro (Capital), Baixada Fluminense e Niterói. Para as demais regiões do Brasil, consultoria, IA e desenvolvimento são 100% remotos."],
  ["Automação funciona em apartamento alugado?", "Totalmente! Usamos protocolos modernos (Wi-Fi, Zigbee, Bluetooth Mesh) sem quebra-quebra nem novos cabos. E os equipamentos vão com você se mudar."],
  ["Existe garantia pós-serviço?", "Sim. Oferecemos garantia na execução, documentação clara do que foi feito e acompanhamento para manutenção preventiva."],
  ["Vocês ajudam em um projeto de software que já comecei?", "Sim. Posso entrar no meio do caminho, revisar o que existe e ajudar a destravar a arquitetura, o banco de dados, as integrações ou a parte de IA."],
] as const;

const words = ["negócio.", "código.", "projeto.", "sistema."];

function Img({ src, alt, className, fallback }: { src: string; alt: string; className?: string; fallback: ReactNode }) {
  const [err, setErr] = useState(false);
  return err ? <>{fallback}</> : <img src={src} alt={alt} className={className} onError={() => setErr(true)} loading="lazy" />;
}

function Logo() {
  return (
    <a href="#topo" className="flex items-center gap-2 font-display text-lg font-extrabold">
      <Img src={LOGO} alt="RM Tech Solutions" className="h-9 w-auto rounded-md" fallback={<span className="grid size-9 place-items-center rounded-md bg-foreground text-background"><Cpu className="size-4" /></span>} />
      RM TECH
    </a>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [w, setW] = useState(0);
  const [svc, setSvc] = useState(0);
  const [cat, setCat] = useState("IA & Automação");
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setW((x) => (x + 1) % words.length), 2200);
    const b = setTimeout(() => setBubble(true), 4000);
    return () => { clearInterval(id); clearTimeout(b); };
  }, []);

  const S = services[svc] ?? services[0]!;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-edge/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map(([l, h], i) => <a key={h} href={h} className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"><span className="text-primary">0{i + 1}</span> {l}</a>)}
          </nav>
          <a href={WA} target="_blank" rel="noopener" className="hidden rounded-md border-2 border-edge bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none md:inline-flex">Fazer diagnóstico</a>
          <button aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)} className="rounded-md border-2 border-edge p-2 md:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav className="flex flex-col border-t border-edge/80 px-5 py-3 md:hidden">
            {nav.map(([l, h], i) => <a key={h} href={h} onClick={() => setOpen(false)} className="border-b border-border py-3 font-display text-xl font-bold"><span className="mr-3 font-mono text-sm text-primary">0{i + 1}</span>{l}</a>)}
            <a href={WA} target="_blank" rel="noopener" className="mt-4 rounded-md border-2 border-edge bg-primary px-5 py-3 text-center font-semibold text-primary-foreground">Fazer diagnóstico</a>
          </nav>
        )}
      </header>

      <main id="topo">
        <section className="relative pt-28 pb-16 md:pt-36">
          <div className="pointer-events-none absolute inset-0 bg-grid" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">// Rio de Janeiro · Remoto Brasil</p>
              <h1 className="mt-5 font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
                Tecnologia que trabalha pelo seu{" "}
                <span key={w} className="inline-block animate-in fade-in slide-in-from-bottom-3 text-primary duration-500">{words[w]}</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                Automação residencial, IA aplicada e desenvolvimento de sistemas, feitos por gente que explica o que está fazendo e acompanha depois da entrega.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={WA} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                  Fazer diagnóstico grátis <ArrowRight className="size-4" />
                </a>
                <a href={IG} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-md border-2 border-edge bg-card px-6 py-3.5 font-semibold transition-colors hover:bg-foreground hover:text-background">
                  Ver portfólio <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-xl border-2 border-edge bg-card shadow-hard-lg">
                <div className="flex items-center gap-1.5 border-b-2 border-edge px-4 py-2.5">
                  <span className="size-2.5 rounded-full bg-primary" /><span className="size-2.5 rounded-full bg-primary-glow" /><span className="size-2.5 rounded-full bg-accent" />
                  <span className="ml-3 font-mono text-xs text-muted-foreground">casa-inteligente.live</span>
                </div>
                <img src={HERO_IMG} alt="Sala com automação residencial controlada pelo celular" width={600} height={600} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-3 rotate-[-3deg] rounded-md border-2 border-edge bg-accent px-4 py-2 font-mono text-xs text-accent-foreground sm:-left-6">luzes.sala → ON</div>
            </div>
          </div>
        </section>

        <div className="border-y-2 border-edge bg-secondary px-5 py-3 text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-x-auto font-display text-base font-bold whitespace-nowrap lg:text-lg">
            {["Automação", "IA aplicada", "Desenvolvimento", "LGPD", "Manutenção de PC", "Alexa & Google", "n8n", "Supabase"].map((t, i, arr) => (
              <span key={t} className="contents">
                <span>{t}</span>
                {i < arr.length - 1 && <Plus className="size-4 shrink-0 text-primary" />}
              </span>
            ))}
          </div>
        </div>

        <Section id="processo" n="01" kicker="Metodologia" title="Como a gente trabalha">
          <ol className="grid gap-0 border-2 border-edge md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="group border-b-2 border-edge p-7 transition-colors last:border-b-0 hover:bg-primary hover:text-primary-foreground md:border-r-2 md:border-b-0 md:last:border-r-0">
                <span className="font-mono text-sm">passo_0{i + 1}</span>
                <h3 className="mt-6 font-display text-3xl font-extrabold">{s.t}</h3>
                <p className="mt-3 text-muted-foreground group-hover:text-primary-foreground/90">{s.d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="servicos" n="02" kicker="Arquitetura de soluções" title="O que posso fazer por você">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div role="tablist" aria-label="Serviços" className="flex flex-col">
              {services.map((s, i) => (
                <button key={s.t} role="tab" aria-selected={svc === i} onClick={() => setSvc(i)} onMouseEnter={() => setSvc(i)}
                  className={`flex items-center gap-4 border-b border-border py-5 text-left transition-all ${svc === i ? "pl-3 text-primary" : "hover:pl-2"}`}>
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <span className="font-display text-2xl font-bold sm:text-3xl">{s.t}</span>
                  <ArrowRight className={`ml-auto size-5 shrink-0 transition-opacity ${svc === i ? "opacity-100" : "opacity-0"}`} />
                </button>
              ))}
            </div>
            <div key={svc} className="animate-in fade-in slide-in-from-right-4 rounded-xl border-2 border-edge bg-card p-8 shadow-hard-lg duration-300">
              <span className="grid size-14 place-items-center rounded-md border-2 border-edge bg-primary text-primary-foreground"><S.icon className="size-7" /></span>
              <h3 className="mt-6 font-display text-3xl font-extrabold">{S.t}</h3>
              <p className="mt-3 text-lg text-muted-foreground">{S.d}</p>
              <ul className="mt-6 space-y-3">
                {S.items.map((it) => <li key={it} className="flex gap-3 border-t border-dashed border-border pt-3"><span className="font-mono text-primary">→</span>{it}</li>)}
              </ul>
              <a href={wa(`Olá! Quero saber mais sobre ${S.t}`)} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">Conversar sobre isso <ArrowUpRight className="size-4" /></a>
            </div>
          </div>
        </Section>

        <Section id="planos" n="03" kicker="Planos e pacotes" title="Comece por aqui">
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.t} className={`relative flex flex-col rounded-xl border-2 border-edge p-8 transition-transform hover:-translate-y-1 ${p.featured ? "bg-secondary text-secondary-foreground shadow-hard-lg" : "bg-card shadow-hard"}`}>
                {p.featured && <span className="absolute -top-3.5 right-6 rotate-3 rounded-md border-2 border-edge bg-primary px-3 py-1 font-mono text-xs text-primary-foreground">mais procurado</span>}
                <span className="font-mono text-xs uppercase tracking-wider text-primary">{p.tag}</span>
                <h3 className="mt-2 font-display text-3xl font-extrabold">{p.t}</h3>
                <p className={`mt-2 ${p.featured ? "opacity-80" : "text-muted-foreground"}`}>{p.d}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.items.map((i) => <li key={i} className="flex gap-3 text-sm"><span className="font-mono text-primary">✓</span>{i}</li>)}
                </ul>
                <a href={wa(p.msg)} target="_blank" rel="noopener" className="mt-8 rounded-md border-2 border-edge bg-primary px-6 py-3 text-center font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">{p.cta}</a>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-muted-foreground">
            Também temos pacotes de Suporte Contínuo. <a href={WA} target="_blank" rel="noopener" className="font-semibold text-primary underline underline-offset-4">Consulte-nos.</a>
          </p>
        </Section>

        <Section id="equipe" n="04" kicker="A mente por trás" title="Quem está do outro lado">
          <p className="-mt-4 mb-12 max-w-3xl text-lg text-muted-foreground">
            A RM Tech nasceu com o propósito de aplicar princípios de engenharia, automação e inovação ao atendimento real de clientes: automação, software, suporte técnico e consultoria em TI e IA.
          </p>
          <div className="mx-auto max-w-3xl">
            <article className="rounded-xl border-2 border-edge bg-card p-7 shadow-hard-lg sm:p-8">
              <Person img={RODRIGO_IMG} name="Rodrigo Mateus" role="Fundador & Eng. de Tecnologia" />
              <p className="mt-6 text-muted-foreground">
                Estudante de Sistemas de Informação (UVA). Atuou como Assistente de Tecnologia e Processos em um escritório de contabilidade, liderando a reestruturação da infraestrutura a custo zero. Além disso, tem participação ativa em eventos de tecnologia e atua como voluntário em diversos projetos de educação, inovação e tecnologia. Atualmente é estagiário do ME (Mercado Eletrônico) como IA Intern.
              </p>
              <div className="mt-7 border-t-2 border-edge pt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">Minhas stacks</p>
                <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Categorias de stack">
                  {Object.keys(stacks).map((c) => (
                    <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-md border-2 border-edge px-3 py-1.5 text-sm font-semibold transition-colors ${cat === c ? "bg-foreground text-background" : "hover:bg-muted"}`}>{c}</button>
                  ))}
                </div>
                <ul key={cat} className="mt-5 flex flex-wrap gap-2">
                  {(stacks[cat] ?? []).map((t, i) => (
                    <li key={t} style={{ animationDelay: `${i * 40}ms` }} className="animate-in fade-in zoom-in-95 fill-mode-both rounded-md bg-muted px-3 py-1.5 font-mono text-xs duration-300">{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </Section>

        <Section id="faq" n="05" kicker="Dúvidas frequentes" title="Perguntas comuns">
          <div className="max-w-3xl border-t-2 border-edge">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b-2 border-edge py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold transition-colors hover:text-primary">
                  {q}<Plus className="size-6 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section className="px-5 pb-24">
          <div className="mx-auto max-w-6xl rounded-xl border-2 border-edge bg-primary p-10 text-primary-foreground shadow-hard-lg md:p-16">
            <h2 className="max-w-2xl font-display text-4xl leading-tight font-extrabold md:text-6xl">Bora tirar sua ideia do papel?</h2>
            <p className="mt-4 max-w-xl text-lg opacity-90">Chega de brigar com tecnologia que não funciona. Me conta o que você precisa e a gente monta o caminho juntos.</p>
            <a href={WA} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-md border-2 border-edge bg-background px-7 py-4 font-semibold text-foreground transition-transform hover:scale-105">
              Iniciar projeto <ArrowRight className="size-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-edge px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <Logo />
          <span>© {new Date().getFullYear()} RM Tech Solutions · Rio de Janeiro, Brasil · <a href={IG} target="_blank" rel="noopener" className="hover:text-primary">Instagram</a></span>
        </div>
      </footer>

      <div className="fixed right-4 bottom-4 z-50 flex items-end gap-2">
        {bubble && (
          <div className="mb-10 hidden animate-in fade-in slide-in-from-bottom-2 rounded-lg border-2 border-primary bg-secondary px-4 py-3 text-sm text-foreground shadow-hard sm:block">
            <button onClick={() => setBubble(false)} aria-label="Fechar" className="float-right ml-2 text-muted-foreground"><X className="size-3.5" /></button>
            Oi! Sou o <b>R-TECH</b>.<br />Posso te ajudar?
          </div>
        )}
        <a href={WA} target="_blank" rel="noopener" aria-label="Fale com o R-TECH no WhatsApp" className="group relative block">
          <Img src={MASCOT} alt="R-TECH, mascote da RM Tech" className="size-24 animate-bob object-contain drop-shadow-lg transition-transform group-hover:scale-110"
            fallback={<span className="grid size-16 animate-bob place-items-center rounded-full border-2 border-edge bg-whatsapp text-primary-foreground shadow-hard"><Bot className="size-8" /></span>} />
          <span className="absolute -top-1 right-1 size-3.5 rounded-full border-2 border-background bg-whatsapp" />
        </a>
      </div>
    </div>
  );
}

function Person({ img, name, role }: { img: string; name: string; role: string }) {
  const initials = name.split(" ").map((n) => n[0]).join("");
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
      <Img src={img} alt={name} className="size-20 rounded-md border-2 border-edge object-cover"
        fallback={<span className="grid size-20 place-items-center rounded-md border-2 border-edge bg-primary font-display text-2xl font-extrabold text-primary-foreground">{initials}</span>} />
      <div className="min-w-0">
        <h3 className="font-display text-2xl font-extrabold">{name}</h3>
        <p className="font-mono text-xs text-primary uppercase">{role}</p>
      </div>
    </div>
  );
}

function Section({ id, n, kicker, title, children }: { id: string; n: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-4xl leading-none font-extrabold tracking-tight md:text-6xl">{title}</h2>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground"><span className="text-primary">{n}</span> / {kicker}</span>
        </div>
        {children}
      </div>
    </section>
  );
}
