let enabled = true;
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (!enabled) return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx ??= new Ctor();
  return ctx;
}

function beep(freq: number, duration: number, type: OscillatorType, gainValue = 0.05): void {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = gainValue;
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);
  osc.stop(ac.currentTime + duration);
}

export function setSoundEnabled(value: boolean): void {
  enabled = value;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function playCorrect(): void {
  beep(523, 0.12, "triangle");
  setTimeout(() => beep(659, 0.12, "triangle"), 90);
  setTimeout(() => beep(784, 0.18, "triangle"), 180);
}

export function playWrong(): void {
  beep(220, 0.18, "sine", 0.04);
}

export function playStreak(): void {
  beep(880, 0.1, "square", 0.03);
  setTimeout(() => beep(1174, 0.16, "square", 0.03), 80);
}

export function playTap(): void {
  beep(440, 0.05, "triangle", 0.03);
}
