"use client";

/**
 * Sons de teclado mecânico gerados com a Web Audio API, sem arquivos
 * de áudio. Cada toque tem um "clique" (ruído filtrado) e, ao descer,
 * um "thock" grave. Pequenas variações deixam cada toque diferente.
 */

export type KeyKind = "key" | "space" | "enter";

const STORAGE_KEY = "portfolio-sound";

let context: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let muted: boolean | null = null;

const listeners = new Set<() => void>();

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  if (!context) {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return null;

    context = new AudioCtor();
    master = context.createGain();
    master.gain.value = 0.55;
    master.connect(context.destination);
  }

  if (context.state === "suspended") void context.resume();
  return context;
}

function getNoise(ctx: AudioContext): AudioBuffer {
  if (!noiseBuffer) {
    const length = Math.floor(ctx.sampleRate * 0.09);
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 4);
    }
  }
  return noiseBuffer;
}

export function isMuted(): boolean {
  if (muted === null) {
    muted =
      typeof window !== "undefined" &&
      window.localStorage.getItem(STORAGE_KEY) === "off";
  }
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  window.localStorage.setItem(STORAGE_KEY, value ? "off" : "on");
  listeners.forEach((listener) => listener());
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Toca o som de uma tecla descendo ("down") ou voltando ("up"). */
export function playKey(
  phase: "down" | "up",
  kind: KeyKind = "key",
  volume = 1
) {
  if (isMuted()) return;

  const ctx = getContext();
  if (!ctx || !master) return;

  const now = ctx.currentTime;
  const vary = 0.9 + Math.random() * 0.2;
  const big = kind !== "key";

  // Clique: ruído curto passando por um filtro.
  const click = ctx.createBufferSource();
  click.buffer = getNoise(ctx);
  click.playbackRate.value = vary * (phase === "down" ? 1 : 1.3);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value =
    (phase === "down" ? (big ? 1700 : 2500) : big ? 2600 : 3600) * vary;
  filter.Q.value = 1.1;

  const clickGain = ctx.createGain();
  const clickLevel = (phase === "down" ? 0.55 : 0.22) * volume;
  clickGain.gain.setValueAtTime(clickLevel, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

  click.connect(filter).connect(clickGain).connect(master);
  click.start(now);
  click.stop(now + 0.09);

  if (phase === "up") return;

  // Thock: corpo grave da tecla batendo no fundo.
  const body = ctx.createOscillator();
  body.type = "sine";
  body.frequency.setValueAtTime((big ? 105 : 165) * vary, now);
  body.frequency.exponentialRampToValueAtTime(big ? 52 : 78, now + 0.08);

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime((big ? 0.5 : 0.34) * volume, now);
  bodyGain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + (big ? 0.14 : 0.09)
  );

  body.connect(bodyGain).connect(master);
  body.start(now);
  body.stop(now + 0.16);
}

/** Clique curto e baixo, para botões comuns (abas, voltar). */
export function playTick() {
  playKey("down", "key", 0.35);
}
