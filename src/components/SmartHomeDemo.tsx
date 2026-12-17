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

interface LivingRoomSceneProps {
  scene: VoiceSceneId;
  lightMode: LightMode;
  acOn: boolean;
  temp: number;
  blindsOpen: boolean;
  alarmArmed: boolean;
}

function LivingRoomScene({
  scene,
  lightMode,
  acOn,
  temp,
  blindsOpen,
  alarmArmed,
}: LivingRoomSceneProps) {
  const isMovieMode = scene === "filme";
  const tvActive = isMovieMode || (lightMode !== "off" && !alarmArmed);

  const wallFill =
    lightMode === "bright" ? "#302218" : lightMode === "dim" ? "#1e150f" : "#130d09";
  const floorFill =
    lightMode === "bright" ? "#231810" : lightMode === "dim" ? "#17100b" : "#0e0906";
  const lampConeOpacity = lightMode === "bright" ? 0.9 : lightMode === "dim" ? 0.38 : 0;
  const bulbFill =
    lightMode === "bright" ? "#fcd34d" : lightMode === "dim" ? "#f59e0b" : "#4b3b2f";

  const activeSceneLabel =
    scene === "cheguei"
      ? '"Alexa, cheguei"'
      : scene === "filme"
        ? '"Alexa, modo filme"'
        : scene === "saindo"
          ? '"Ok Google, saindo"'
          : "Ajuste manual";

  return (
    <div className="relative overflow-hidden rounded-lg border-2 border-edge bg-background">
      {/* Selo superior sobre a cena mostrando a ação ativa */}
      <div className="pointer-events-none absolute inset-x-3 top-2.5 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-background/85 px-2.5 py-0.5 text-[11px] font-semibold text-foreground backdrop-blur-xs">
          <Mic className="size-3 text-primary" aria-hidden="true" />
          {activeSceneLabel}
        </span>

        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs transition-colors ${
            alarmArmed
              ? "border-primary bg-primary text-primary-foreground"
              : "border-edge bg-background/85 text-muted-foreground"
          }`}
        >
          <Shield className="size-3" aria-hidden="true" />
          {alarmArmed ? "Casa protegida" : "Em casa"}
        </span>
      </div>

      {/* Ilustração vetorial interativa da sala de estar */}
      <svg
        viewBox="0 0 440 205"
        className="block h-auto w-full select-none"
        aria-hidden="true"
        role="presentation"
      >
        <defs>
          <linearGradient id="rm-lamp-cone" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#d97706" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rm-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c3e5e" />
            <stop offset="60%" stopColor="#584338" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="rm-tv-movie" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#1e3a5f" />
          </linearGradient>
          <linearGradient id="rm-tv-ambient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2b211a" />
            <stop offset="100%" stopColor="#433022" />
          </linearGradient>
          <clipPath id="rm-window-clip">
            <rect x="28" y="42" width="94" height="72" rx="3" />
          </clipPath>
        </defs>

        {/* Parede e piso da sala */}
        <rect
          x="0"
          y="0"
          width="440"
          height="156"
          fill={wallFill}
          className="transition-colors duration-500"
        />
        <rect
          x="0"
          y="156"
          width="440"
          height="49"
          fill={floorFill}
          className="transition-colors duration-500"
        />
        <line x1="0" y1="156" x2="440" y2="156" stroke="#3c2b1f" strokeWidth="2" />

        {/* Janela com vista e persiana que sobe e desce */}
        <rect x="24" y="38" width="102" height="80" rx="5" fill="#1b130e" stroke="#4b3628" strokeWidth="2" />
        <g clipPath="url(#rm-window-clip)">
          {/* Céu ao entardecer */}
          <rect x="28" y="42" width="94" height="72" fill="url(#rm-sky)" />
          {/* Silhueta da cidade pela janela */}
          <rect x="34" y="84" width="14" height="30" fill="#1a1412" opacity="0.85" />
          <rect x="52" y="72" width="18" height="42" fill="#140f0d" opacity="0.9" />
          <rect x="74" y="80" width="16" height="34" fill="#1a1412" opacity="0.85" />
          <rect x="94" y="76" width="20" height="38" fill="#140f0d" opacity="0.9" />
          {/* Estrelinhas */}
          <circle cx="44" cy="54" r="1.3" fill="#fef3c7" opacity="0.9" />
          <circle cx="88" cy="50" r="1.2" fill="#fef3c7" opacity="0.8" />
          <circle cx="106" cy="60" r="1" fill="#fef3c7" opacity="0.7" />
          {/* Grade da janela */}
          <line x1="75" y1="42" x2="75" y2="114" stroke="#2c1f16" strokeWidth="2" />
          <line x1="28" y1="78" x2="122" y2="78" stroke="#2c1f16" strokeWidth="2" />

          {/* Persiana animada */}
          <g
            style={{
              transform: blindsOpen ? "translateY(-62px)" : "translateY(0px)",
              transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <rect x="28" y="42" width="94" height="72" fill="#3a2a1e" />
            <line x1="28" y1="54" x2="122" y2="54" stroke="#261a12" strokeWidth="1.5" />
            <line x1="28" y1="66" x2="122" y2="66" stroke="#261a12" strokeWidth="1.5" />
            <line x1="28" y1="78" x2="122" y2="78" stroke="#261a12" strokeWidth="1.5" />
            <line x1="28" y1="90" x2="122" y2="90" stroke="#261a12" strokeWidth="1.5" />
            <line x1="28" y1="102" x2="122" y2="102" stroke="#261a12" strokeWidth="1.5" />
            <rect x="28" y="110" width="94" height="4" fill="#d97706" opacity="0.85" />
          </g>
        </g>
        {/* Reflexo de luz da janela quando aberta */}
        <polygon
          points="28,118 122,118 140,156 16,156"
          fill="#f59e0b"
          style={{
            opacity: blindsOpen ? 0.09 : 0,
            transition: "opacity 500ms ease",
          }}
        />

        {/* Halo da TV no Modo Cinema */}
        <rect
          x="152"
          y="60"
          width="136"
          height="78"
          rx="12"
          fill="#d97706"
          style={{
            opacity: isMovieMode ? 0.2 : 0,
            transition: "opacity 500ms ease",
          }}
        />

        {/* TV na parede */}
        <rect x="162" y="68" width="116" height="64" rx="5" fill="#120c09" stroke="#4b3628" strokeWidth="2" />
        <rect
          x="167"
          y="73"
          width="106"
          height="54"
          rx="3"
          fill={isMovieMode ? "url(#rm-tv-movie)" : tvActive ? "url(#rm-tv-ambient)" : "#0b0806"}
          className="transition-all duration-500"
        />
        {isMovieMode && (
          <g>
            <circle cx="220" cy="100" r="13" fill="#1c120c" opacity="0.65" />
            <polygon points="216,94 216,106 227,100" fill="#fef3c7" />
          </g>
        )}
        {!isMovieMode && tvActive && (
          <g opacity="0.55">
            <rect x="182" y="96" width="44" height="4" rx="2" fill="#f59e0b" />
            <rect x="182" y="104" width="28" height="3" rx="1.5" fill="#d6c5b3" />
          </g>
        )}
        {/* Rack abaixo da TV */}
        <rect x="150" y="140" width="140" height="16" rx="3" fill="#2a1d15" stroke="#473325" strokeWidth="1.5" />
        <line x1="196" y1="140" x2="196" y2="156" stroke="#3c2b1f" strokeWidth="1.5" />
        <line x1="244" y1="140" x2="244" y2="156" stroke="#3c2b1f" strokeWidth="1.5" />

        {/* Ar-condicionado split na parede direita */}
        <rect x="312" y="40" width="104" height="30" rx="6" fill="#2b211a" stroke="#533d2e" strokeWidth="2" />
        <line x1="322" y1="62" x2="406" y2="62" stroke={acOn ? "#7dd3fc" : "#4b3628"} strokeWidth="2" strokeLinecap="round" />
        {/* Visor de temperatura no ar-condicionado */}
        <rect x="378" y="46" width="28" height="11" rx="2" fill="#140e0a" />
        <text
          x="392"
          y="54.5"
          textAnchor="middle"
          fontSize="7.5"
          fontFamily="ui-monospace, monospace"
          fontWeight="700"
          fill={acOn ? "#7dd3fc" : "#5c4a3e"}
        >
          {acOn ? `${temp}°C` : "OFF"}
        </text>

        {/* Ondas suaves de ar gelado quando o ar está ligado */}
        <g
          style={{
            opacity: acOn ? 0.85 : 0,
            transition: "opacity 450ms ease",
          }}
        >
          <path
            d="M332 74 Q326 84 332 94"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-pulse-soft"
          />
          <path
            d="M358 76 Q352 88 358 100"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-pulse-soft"
          />
          <path
            d="M384 74 Q378 84 384 94"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-pulse-soft"
          />
        </g>

        {/* Sensor / painel de alarme na parede direita */}
        <g>
          <rect
            x="362"
            y="112"
            width="42"
            height="28"
            rx="5"
            fill={alarmArmed ? "#3b240b" : "#1c140f"}
            stroke={alarmArmed ? "#f59e0b" : "#473325"}
            strokeWidth="2"
            className="transition-all duration-300"
          />
          <circle
            cx="374"
            cy="126"
            r="4"
            fill={alarmArmed ? "#f59e0b" : "#5c4a3e"}
            className={alarmArmed ? "animate-pulse-soft" : ""}
          />
          <rect
            x="383"
            y="122"
            width="14"
            height="3"
            rx="1.5"
            fill={alarmArmed ? "#fef3c7" : "#5c4a3e"}
          />
          <rect
            x="383"
            y="128"
            width="10"
            height="2.5"
            rx="1.2"
            fill={alarmArmed ? "#f59e0b" : "#473325"}
          />
        </g>

        {/* Cone de iluminação da luminária de teto */}
        <polygon
          points="204,40 236,40 356,205 84,205"
          fill="url(#rm-lamp-cone)"
          style={{
            opacity: lampConeOpacity,
            transition: "opacity 500ms ease",
          }}
        />

        {/* Luminária pendente no centro do teto */}
        <line x1="220" y1="0" x2="220" y2="26" stroke="#5c4636" strokeWidth="2" />
        <path d="M204 40 Q220 22 236 40 Z" fill="#2a1d15" stroke="#6b503d" strokeWidth="1.5" />
        <circle
          cx="220"
          cy="41"
          r="5.5"
          fill={bulbFill}
          className="transition-colors duration-500"
        />

        {/* Sofá aconchegante no canto esquerdo */}
        <g>
          <rect x="26" y="144" width="96" height="32" rx="7" fill="#3a281d" stroke="#563c2b" strokeWidth="1.5" />
          <rect x="20" y="154" width="14" height="28" rx="4" fill="#2d1e15" stroke="#563c2b" strokeWidth="1.5" />
          <rect x="114" y="154" width="14" height="28" rx="4" fill="#2d1e15" stroke="#563c2b" strokeWidth="1.5" />
          <rect x="34" y="162" width="80" height="20" rx="5" fill="#463123" />
          {/* Almofada dourada */}
          <rect x="42" y="150" width="18" height="14" rx="4" fill="#d97706" opacity={lightMode === "off" ? 0.35 : 0.85} />
        </g>

        {/* Mesa de centro com caixinha de voz (Alexa / Google) */}
        <g>
          <rect x="174" y="176" width="92" height="10" rx="3" fill="#3b281c" stroke="#5c4230" strokeWidth="1.5" />
          <line x1="186" y1="186" x2="186" y2="196" stroke="#5c4230" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="254" y1="186" x2="254" y2="196" stroke="#5c4230" strokeWidth="2.5" strokeLinecap="round" />
          {/* Caixinha inteligente */}
          <rect x="207" y="166" width="26" height="10" rx="5" fill="#1a1412" stroke="#5c4636" strokeWidth="1.2" />
          <line
            x1="212"
            y1="168"
            x2="228"
            y2="168"
            stroke={scene !== "custom" ? "#38bdf8" : "#f59e0b"}
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-pulse-soft"
          />
        </g>

        {/* Plantinha decorativa à direita */}
        <g>
          <rect x="328" y="164" width="22" height="20" rx="3" fill="#4a3121" stroke="#634532" strokeWidth="1.5" />
          <path d="M339 164 C334 150 326 148 325 140 C334 142 338 150 339 164 Z" fill="#4d7c52" opacity={lightMode === "off" ? 0.4 : 0.9} />
          <path d="M339 164 C344 148 353 146 355 138 C345 140 341 149 339 164 Z" fill="#3f6a45" opacity={lightMode === "off" ? 0.4 : 0.9} />
          <path d="M339 164 C338 148 338 140 341 132 C345 142 343 152 339 164 Z" fill="#5b8e60" opacity={lightMode === "off" ? 0.4 : 0.9} />
        </g>
      </svg>

      {/* Legenda visual rápida na base da cena */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 bg-card/80 px-3.5 py-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <Lightbulb
            className={`size-3.5 ${lightMode !== "off" ? "text-primary" : "text-muted-foreground"}`}
            aria-hidden="true"
          />
          {lightMode === "bright"
            ? "Luz acesa"
            : lightMode === "dim"
              ? "Meia-luz"
              : "Luz apagada"}
        </span>
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <Blinds
            className={`size-3.5 ${blindsOpen ? "text-primary" : "text-muted-foreground"}`}
            aria-hidden="true"
          />
          {blindsOpen ? "Persiana aberta" : "Persiana fechada"}
        </span>
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <Thermometer
            className={`size-3.5 ${acOn ? "text-sky-300" : "text-muted-foreground"}`}
            aria-hidden="true"
          />
          {acOn ? `Ar em ${temp}°C` : "Ar desligado"}
        </span>
      </div>
    </div>
  );
}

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
        "Modo Cinema ativado: meia-luz aconchegante, TV ligada, persiana fechada e ar em 20°C.",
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

      <div className="space-y-4 p-4 sm:p-5">
        {/* Sala ilustrada que reage ao vivo diante dos olhos */}
        <LivingRoomScene
          scene={scene}
          lightMode={lightMode}
          acOn={acOn}
          temp={temp}
          blindsOpen={blindsOpen}
          alarmArmed={alarmArmed}
        />

        {/* Barra única de status em linguagem simples */}
        <p
          aria-live="polite"
          className="rounded-lg border border-primary/35 bg-background/70 px-3.5 py-2.5 text-xs leading-relaxed text-foreground"
        >
          {interactions === 0 ? (
            <>
              <strong className="font-semibold text-primary">Teste em 1 clique:</strong> escolha uma
              rotina abaixo e veja a sala acima se transformar sozinha.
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

        {/* Passo 2: Ajustes manuais opcionais */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-foreground">
              2. Ou controle cada item separado
            </p>
            <span className="text-[11px] text-muted-foreground">Clique para testar</span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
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
              <span className="mt-2 font-display text-sm font-bold">Luz da Sala</span>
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
                <span className="mt-2 font-display text-sm font-bold">Ar-condicionado</span>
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
              <span className="mt-2 font-display text-sm font-bold">Persiana</span>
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
              <span className="mt-2 font-display text-sm font-bold">Alarme</span>
              <span className="text-xs text-muted-foreground">
                {alarmArmed ? "Armado" : "Desarmado"}
              </span>
            </button>
          </div>
        </div>

        {/* Convite contextual após a primeira interação */}
        {showCta && interactions > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/40 bg-primary/10 px-3.5 py-2.5 text-xs animate-in fade-in slide-in-from-bottom-1 duration-300">
            <span className="text-foreground">
              Simples assim: instalamos <strong>sem obra nem quebra-quebra</strong>.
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
