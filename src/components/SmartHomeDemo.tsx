import {
  Blinds,
  Lightbulb,
  Mic,
  Minus,
  MousePointerClick,
  Plus,
  Shield,
  Thermometer,
} from "lucide-react";
import { useState } from "react";

type VoiceSceneId = "cheguei" | "filme" | "saindo" | "custom";
type LightMode = "off" | "dim" | "bright";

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

const VOICE_COMMANDS = [
  { id: "cheguei", label: '"Alexa, cheguei"' },
  { id: "filme", label: '"Alexa, modo filme"' },
  { id: "saindo", label: '"Ok Google, saindo"' },
] as const;

export function SmartHomeDemo() {
  const [scene, setScene] = useState<VoiceSceneId>("cheguei");
  const [lightMode, setLightMode] = useState<LightMode>("bright");
  const [acOn, setAcOn] = useState(true);
  const [temp, setTemp] = useState(22);
  const [blindsOpen, setBlindsOpen] = useState(true);
  const [alarmArmed, setAlarmArmed] = useState(false);
  const [interactions, setInteractions] = useState(0);
  const [lastCommand, setLastCommand] = useState("alexa.cheguei → OK");

  function registerInteraction(command: string) {
    setInteractions((prev) => prev + 1);
    setLastCommand(command);
  }

  function runVoiceCommand(commandId: Exclude<VoiceSceneId, "custom">) {
    setScene(commandId);

    if (commandId === "cheguei") {
      setLightMode("bright");
      setAcOn(true);
      setTemp(22);
      setBlindsOpen(true);
      setAlarmArmed(false);
      registerInteraction("alexa.cheguei → OK");
    } else if (commandId === "filme") {
      setLightMode("dim");
      setAcOn(true);
      setTemp(20);
      setBlindsOpen(false);
      setAlarmArmed(false);
      registerInteraction("alexa.filme → MEIA-LUZ");
    } else {
      setLightMode("off");
      setAcOn(false);
      setBlindsOpen(false);
      setAlarmArmed(true);
      registerInteraction("google.saindo → ALARME ON");
    }
  }

  function toggleLights() {
    setScene("custom");
    setLightMode((prev) => {
      const next: LightMode = prev === "off" ? "bright" : "off";
      registerInteraction(`luz.sala → ${next === "off" ? "OFF" : "ON"}`);
      return next;
    });
  }

  function toggleAc() {
    setScene("custom");
    setAcOn((prev) => {
      const next = !prev;
      registerInteraction(`ar.sala → ${next ? `${temp}°C` : "OFF"}`);
      return next;
    });
  }

  function adjustTemp(delta: number) {
    setScene("custom");
    setAcOn(true);
    setTemp((prev) => {
      const next = Math.min(26, Math.max(18, prev + delta));
      registerInteraction(`ar.sala → ${next}°C`);
      return next;
    });
  }

  function toggleBlinds() {
    setScene("custom");
    setBlindsOpen((prev) => {
      const next = !prev;
      registerInteraction(`persiana.sala → ${next ? "ABERTA" : "FECHADA"}`);
      return next;
    });
  }

  function toggleAlarm() {
    setScene("custom");
    setAlarmArmed((prev) => {
      const next = !prev;
      registerInteraction(`alarme.casa → ${next ? "ARMADO" : "DESARMADO"}`);
      return next;
    });
  }

  const lightsActive = lightMode !== "off";
  const roomSummary = [
    lightMode === "bright" ? "Luz acesa" : lightMode === "dim" ? "Meia-luz" : "Luz apagada",
    acOn ? `Ar em ${temp}°C` : "Ar desligado",
    blindsOpen ? "Persiana aberta" : "Persiana fechada",
    alarmArmed ? "Alarme armado" : "Em casa",
  ].join(" · ");

  return (
    <div className="relative">
      <div
        className="relative overflow-hidden rounded-xl border-2 border-edge bg-card shadow-hard-lg"
        role="region"
        aria-label="Simulador interativo de automação residencial"
      >
        {/* Brilho ambiente reagindo ao estado real da iluminacao */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-32 transition-opacity duration-500 ${
            lightMode === "bright"
              ? "bg-gradient-to-b from-primary/20 to-transparent opacity-100"
              : lightMode === "dim"
                ? "bg-gradient-to-b from-primary/10 to-transparent opacity-100"
                : "opacity-0"
          }`}
        />

        <div className="relative flex items-center justify-between gap-2 border-b-2 border-edge px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-primary-glow" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">
              painel-residencial.rj
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/60 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
            <span
              className="animate-pulse-soft inline-flex size-2 rounded-full bg-primary"
              aria-hidden="true"
            />
            Interativo
          </span>
        </div>

        <div className="relative space-y-4 p-5">
          <div className="flex items-start gap-2.5 rounded-lg border border-primary/40 bg-background/80 px-3.5 py-2.5">
            <MousePointerClick className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-xs leading-snug text-foreground">
              {interactions === 0 ? (
                <>
                  <strong className="font-semibold text-primary">Teste agora:</strong> clique em um
                  comando de voz ou acione os interruptores abaixo para ver a casa responder.
                </>
              ) : (
                <>
                  <strong className="font-semibold text-primary">Sala atualizada:</strong>{" "}
                  {roomSummary}.
                </>
              )}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              <Mic className="size-3 text-primary" aria-hidden="true" />
              Simule um comando de voz
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {VOICE_COMMANDS.map((cmd) => {
                const active = scene === cmd.id;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => runVoiceCommand(cmd.id)}
                    className={`cursor-pointer rounded-md border-2 px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-[2px_2px_0_0_var(--color-edge)]"
                        : "border-edge bg-background/70 text-foreground hover:border-primary/80 hover:text-primary"
                    }`}
                  >
                    {cmd.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={lightsActive}
              onClick={toggleLights}
              className={`flex cursor-pointer flex-col items-start rounded-lg border-2 p-3.5 text-left transition-all active:scale-[0.98] ${
                lightsActive
                  ? "border-primary bg-primary/15 shadow-[0_0_24px_-8px_var(--color-primary)]"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Lightbulb
                  className={`size-5 ${lightsActive ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <ToggleSwitch checked={lightsActive} />
              </div>
              <span className="mt-3 font-display text-sm font-bold">Luz da Sala</span>
              <span className="text-xs text-muted-foreground">
                {lightMode === "bright"
                  ? "Acesa · 80%"
                  : lightMode === "dim"
                    ? "Meia-luz · 20%"
                    : "Apagada"}
              </span>
            </button>

            <div
              className={`flex flex-col justify-between rounded-lg border-2 p-3.5 transition-all ${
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
                    className={`size-5 ${acOn ? "text-primary" : "text-muted-foreground"}`}
                    aria-hidden="true"
                  />
                  <ToggleSwitch checked={acOn} />
                </div>
                <span className="mt-3 font-display text-sm font-bold">Ar-condicionado</span>
              </button>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {acOn ? `${temp}°C` : "Desligado"}
                </span>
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
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={blindsOpen}
              onClick={toggleBlinds}
              className={`flex cursor-pointer flex-col items-start rounded-lg border-2 p-3.5 text-left transition-all active:scale-[0.98] ${
                blindsOpen
                  ? "border-primary bg-primary/15"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Blinds
                  className={`size-5 ${blindsOpen ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <ToggleSwitch checked={blindsOpen} />
              </div>
              <span className="mt-3 font-display text-sm font-bold">Persiana</span>
              <span className="text-xs text-muted-foreground">
                {blindsOpen ? "Aberta" : "Fechada"}
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={alarmArmed}
              onClick={toggleAlarm}
              className={`flex cursor-pointer flex-col items-start rounded-lg border-2 p-3.5 text-left transition-all active:scale-[0.98] ${
                alarmArmed
                  ? "border-primary bg-primary/15"
                  : "border-edge bg-background/60 hover:border-primary/60"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Shield
                  className={`size-5 ${alarmArmed ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
                <ToggleSwitch checked={alarmArmed} />
              </div>
              <span className="mt-3 font-display text-sm font-bold">Alarme</span>
              <span className="text-xs text-muted-foreground">
                {alarmArmed ? "Armado" : "Desarmado"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        aria-live="polite"
        className="absolute -bottom-6 -left-3 rotate-[-3deg] rounded-md border-2 border-edge bg-accent px-4 py-2 font-mono text-xs font-medium text-accent-foreground shadow-hard sm:-left-6"
      >
        {lastCommand}
      </div>
    </div>
  );
}
