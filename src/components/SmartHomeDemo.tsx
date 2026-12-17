import {
  ArrowUpRight,
  Blinds,
  Film,
  Home,
  Lightbulb,
  LogOut,
  Mic,
  Minus,
  Plus,
  Shield,
  Sun,
  Thermometer,
} from "lucide-react";
import { useState } from "react";

import { buildWhatsAppUrl } from "@/data/site";

type VoiceSceneId = "cheguei" | "filme" | "saindo" | "custom";
type LightMode = "off" | "dim" | "bright";

interface SmartHomeDemoProps {
  showCta?: boolean;
}

const DEMO_WA_URL = buildWhatsAppUrl(
  "Olá! Testei a demonstração de casa inteligente no site e quero saber como funciona na minha casa.",
);

function ToggleSwitch({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full border p-0.5 transition-colors ${
        checked ? "border-primary bg-primary" : "border-edge bg-muted/80"
      }`}
    >
      <span
        className={`size-3.5 rounded-full bg-background transition-transform ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </span>
  );
}

const ROUTINE_SCENES = [
  {
    id: "cheguei",
    title: "Cheguei",
    voice: '"Alexa, cheguei"',
    icon: Sun,
  },
  {
    id: "filme",
    title: "Modo Cinema",
    voice: '"Alexa, modo filme"',
    icon: Film,
  },
  {
    id: "saindo",
    title: "Saindo",
    voice: '"Ok Google, saindo"',
    icon: LogOut,
  },
] as const;

export function SmartHomeDemo({ showCta = true }: SmartHomeDemoProps) {
  const [scene, setScene] = useState<VoiceSceneId>("cheguei");
  const [lightMode, setLightMode] = useState<LightMode>("bright");
  const [acOn, setAcOn] = useState(true);
  const [temp, setTemp] = useState(22);
  const [blindsOpen, setBlindsOpen] = useState(true);
  const [alarmArmed, setAlarmArmed] = useState(false);
  const [interactions, setInteractions] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    "Rotina Cheguei ativa: luz acesa, ar em 22°C e persiana aberta.",
  );

  function registerInteraction(message: string) {
    setInteractions((prev) => prev + 1);
    setStatusMessage(message);
  }

  function runRoutine(routineId: Exclude<VoiceSceneId, "custom">) {
    setScene(routineId);

    if (routineId === "cheguei") {
      setLightMode("bright");
      setAcOn(true);
      setTemp(22);
      setBlindsOpen(true);
      setAlarmArmed(false);
      registerInteraction("Rotina Cheguei ativada: luz acesa, ar em 22°C e persiana aberta.");
    } else if (routineId === "filme") {
      setLightMode("dim");
      setAcOn(true);
      setTemp(20);
      setBlindsOpen(false);
      setAlarmArmed(false);
      registerInteraction(
        "Modo Cinema ativado: meia-luz aconchegante, persiana fechada e ar em 20°C.",
      );
    } else {
      setLightMode("off");
      setAcOn(false);
      setBlindsOpen(false);
      setAlarmArmed(true);
      registerInteraction("Modo Saindo ativado: tudo desligado e alarme armado automaticamente.");
    }
  }

  function toggleLights() {
    setScene("custom");
    setLightMode((prev) => {
      const next: LightMode = prev === "off" ? "bright" : "off";
      registerInteraction(next === "off" ? "Luz da sala apagada." : "Luz da sala acesa em 80%.");
      return next;
    });
  }

  function toggleAc() {
    setScene("custom");
    setAcOn((prev) => {
      const next = !prev;
      registerInteraction(
        next ? `Ar-condicionado ligado em ${temp}°C.` : "Ar-condicionado desligado.",
      );
      return next;
    });
  }

  function adjustTemp(delta: number) {
    setScene("custom");
    setAcOn(true);
    setTemp((prev) => {
      const next = Math.min(26, Math.max(18, prev + delta));
      registerInteraction(`Ar-condicionado ajustado para ${next}°C.`);
      return next;
    });
  }

  function toggleBlinds() {
    setScene("custom");
    setBlindsOpen((prev) => {
      const next = !prev;
      registerInteraction(next ? "Persiana da sala aberta." : "Persiana da sala fechada.");
      return next;
    });
  }

  function toggleAlarm() {
    setScene("custom");
    setAlarmArmed((prev) => {
      const next = !prev;
      registerInteraction(next ? "Alarme residencial armado." : "Alarme residencial desarmado.");
      return next;
    });
  }

  const lightsActive = lightMode !== "off";

  const roomStageClass =
    lightMode === "bright"
      ? "border-primary/50 bg-gradient-to-b from-primary/25 via-primary/10 to-background/80"
      : lightMode === "dim"
        ? "border-primary/30 bg-gradient-to-b from-primary/12 via-background/85 to-background"
        : "border-edge bg-background/95";

  const lightStatusLabel =
    lightMode === "bright"
      ? "Luz acesa · 80%"
      : lightMode === "dim"
        ? "Meia-luz · Cinema"
        : "Luz apagada";

  return (
    <div
      className="relative overflow-hidden rounded-xl border-2 border-edge bg-card shadow-hard-lg"
      role="region"
      aria-label="Demonstração prática de automação residencial"
    >
      {/* Cabeçalho amigável */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-edge bg-background/40 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-primary/15 text-primary">
            <Home className="size-3.5" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-foreground">
            Demonstração prática · Casa Inteligente
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/60 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
          <span
            className="animate-pulse-soft inline-flex size-2 rounded-full bg-primary"
            aria-hidden="true"
          />
          Clique e teste
        </span>
      </div>

      <div className="space-y-4 p-5">
        {/* Mini cenário visual da sala reagindo ao estado */}
        <div className={`rounded-lg border-2 p-4 transition-all duration-500 ${roomStageClass}`}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                  lightMode === "bright"
                    ? "border-primary bg-primary/25 text-primary shadow-[0_0_24px_0_var(--color-primary)]"
                    : lightMode === "dim"
                      ? "border-primary/50 bg-primary/15 text-primary/90 shadow-[0_0_12px_-2px_var(--color-primary)]"
                      : "border-edge bg-muted/40 text-muted-foreground"
                }`}
              >
                <Lightbulb className="size-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-foreground">Sala de estar</p>
                <p className="text-xs text-muted-foreground">{lightStatusLabel}</p>
              </div>
            </div>

            {/* Indicador visual animado da janela / persiana */}
            <div className="flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="relative h-9 w-12 overflow-hidden rounded border border-edge bg-background/80"
              >
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    blindsOpen
                      ? "bg-gradient-to-b from-primary/35 via-primary/15 to-transparent opacity-100"
                      : "opacity-15"
                  }`}
                />
                <div
                  className={`absolute inset-x-0 top-0 border-b border-primary/50 bg-muted transition-all duration-500 ${
                    blindsOpen ? "h-1.5" : "h-full"
                  }`}
                >
                  <span className="block h-1/3 border-b border-edge/70" />
                  <span className="block h-1/3 border-b border-edge/70" />
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-medium text-foreground">Persiana</p>
                <p className="text-[11px] text-muted-foreground">
                  {blindsOpen ? "Aberta" : "Fechada"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                acOn
                  ? "border-primary/50 bg-primary/15 text-foreground"
                  : "border-edge bg-background/60 text-muted-foreground"
              }`}
            >
              <Thermometer
                className={`size-3.5 ${acOn ? "text-primary" : "text-muted-foreground"}`}
                aria-hidden="true"
              />
              {acOn ? `Ar em ${temp}°C` : "Ar desligado"}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                alarmArmed
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-edge bg-background/60 text-muted-foreground"
              }`}
            >
              <Shield className="size-3.5" aria-hidden="true" />
              {alarmArmed ? "Alarme armado" : "Em casa · Alarme livre"}
            </span>
          </div>
        </div>

        {/* Barra única de status em linguagem natural */}
        <p
          aria-live="polite"
          className="rounded-lg border border-primary/35 bg-background/70 px-3.5 py-2.5 text-xs leading-relaxed text-foreground"
        >
          {interactions === 0 ? (
            <>
              <strong className="font-semibold text-primary">Teste em 1 clique:</strong> escolha uma
              rotina abaixo para ver luz, ar, persiana e alarme mudarem juntos.
            </>
          ) : (
            <>
              <strong className="font-semibold text-primary">Agora na sala:</strong> {statusMessage}
            </>
          )}
        </p>

        {/* Passo 1: Rotinas com 1 clique */}
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <Mic className="size-3.5 text-primary" aria-hidden="true" />
            1. Escolha uma rotina (voz ou celular)
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {ROUTINE_SCENES.map((item) => {
              const Icon = item.icon;
              const active = scene === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => runRoutine(item.id)}
                  className={`flex cursor-pointer flex-col items-start rounded-lg border-2 px-3 py-2.5 text-left transition-all active:scale-95 ${
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-[2px_2px_0_0_var(--color-edge)]"
                      : "border-edge bg-background/70 text-foreground hover:border-primary/80"
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-display text-sm font-bold">
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {item.title}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] ${
                      active ? "text-primary-foreground/85" : "text-muted-foreground"
                    }`}
                  >
                    {item.voice}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Passo 2: O que muda na sala (ajustes manuais opcionais) */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-foreground">2. O que muda na sala</p>
            <span className="text-[11px] text-muted-foreground">Clique para ajustar</span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={lightsActive}
              onClick={toggleLights}
              className={`flex cursor-pointer flex-col items-start rounded-lg border-2 p-3 text-left transition-all active:scale-[0.98] ${
                lightsActive
                  ? "border-primary bg-primary/15"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Lightbulb
                  className={`size-4 ${lightsActive ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <ToggleSwitch checked={lightsActive} />
              </div>
              <span className="mt-2.5 font-display text-sm font-bold">Luz da Sala</span>
              <span className="text-xs text-muted-foreground">
                {lightMode === "bright"
                  ? "Acesa · 80%"
                  : lightMode === "dim"
                    ? "Meia-luz · 20%"
                    : "Apagada"}
              </span>
            </button>

            <div
              className={`flex flex-col justify-between rounded-lg border-2 p-3 transition-all ${
                acOn
                  ? "border-primary bg-primary/15"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <button
                type="button"
                role="switch"
                aria-checked={acOn}
                onClick={toggleAc}
                className="flex w-full cursor-pointer flex-col items-start text-left"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <Thermometer
                    className={`size-4 ${acOn ? "text-primary" : "text-muted-foreground"}`}
                    aria-hidden="true"
                  />
                  <ToggleSwitch checked={acOn} />
                </div>
                <span className="mt-2.5 font-display text-sm font-bold">Ar-condicionado</span>
              </button>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {acOn ? `${temp}°C` : "Desligado"}
                </span>
                {acOn && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Diminuir temperatura do ar-condicionado"
                      onClick={() => adjustTemp(-1)}
                      className="grid size-6 cursor-pointer place-items-center rounded border border-edge bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Minus className="size-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Aumentar temperatura do ar-condicionado"
                      onClick={() => adjustTemp(1)}
                      className="grid size-6 cursor-pointer place-items-center rounded border border-edge bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Plus className="size-3" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={blindsOpen}
              onClick={toggleBlinds}
              className={`flex cursor-pointer flex-col items-start rounded-lg border-2 p-3 text-left transition-all active:scale-[0.98] ${
                blindsOpen
                  ? "border-primary bg-primary/15"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Blinds
                  className={`size-4 ${blindsOpen ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <ToggleSwitch checked={blindsOpen} />
              </div>
              <span className="mt-2.5 font-display text-sm font-bold">Persiana</span>
              <span className="text-xs text-muted-foreground">
                {blindsOpen ? "Aberta" : "Fechada"}
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={alarmArmed}
              onClick={toggleAlarm}
              className={`flex cursor-pointer flex-col items-start rounded-lg border-2 p-3 text-left transition-all active:scale-[0.98] ${
                alarmArmed
                  ? "border-primary bg-primary/15"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Shield
                  className={`size-4 ${alarmArmed ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <ToggleSwitch checked={alarmArmed} />
              </div>
              <span className="mt-2.5 font-display text-sm font-bold">Alarme</span>
              <span className="text-xs text-muted-foreground">
                {alarmArmed ? "Armado" : "Desarmado"}
              </span>
            </button>
          </div>
        </div>

        {/* Micro-CTA contextual após a primeira interação */}
        {showCta && interactions > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-2.5 text-xs animate-in fade-in slide-in-from-bottom-1 duration-300">
            <span className="text-foreground">
              Simples assim — instalamos <strong>sem obra nem quebra-quebra</strong>.
            </span>
            <a
              href={DEMO_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4 transition-opacity hover:opacity-85"
            >
              Quero na minha casa <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
