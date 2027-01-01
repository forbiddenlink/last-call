let ctx: AudioContext | null = null;

function tone(freq: number, at: number, length: number, gain: number, type: OscillatorType): void {
  if (!ctx) return;
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(g).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}

export function setSound(on: boolean): void {
  if (on) ctx ??= new AudioContext();
  void (on ? ctx?.resume() : ctx?.suspend());
}
export const stamp = (): void => tone(110, 0, 0.14, 0.25, 'triangle');
export const bell = (): void => {
  [0, 0.45].forEach((t) => {
    tone(1568, t, 1.4, 0.12, 'sine');
    tone(3951, t, 0.7, 0.04, 'sine');
  });
};
export const pour = (): void => {
  if (!ctx) return;
  const t = ctx.currentTime;
  const noise = ctx.createBufferSource();
  noise.buffer = ctx.createBuffer(1, ctx.sampleRate * 1.3, ctx.sampleRate);
  const samples = noise.buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = 5;
  band.frequency.setValueAtTime(500, t);
  band.frequency.exponentialRampToValueAtTime(1500, t + 1.3);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.1, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
  noise.connect(band).connect(g).connect(ctx.destination);
  noise.start(t);
};
export const door = (): void => [1318, 1760, 2093].forEach((f, i) => tone(f, i * 0.09, 0.5, 0.05, 'sine'));
/** One quarter of a glass: the pitch climbs as the bottle empties. */
export const drop = (n: number): void => tone(330 * 2 ** (n / 8), 0, 0.28, 0.12, 'sine');
/** The countdown climbs toward midnight. */
export const tick = (second: number): void => tone(220 * 2 ** ((10 - second) / 12), 0, 0.2, 0.14, 'triangle');
/** Two glasses, then the printer. */
export const cheers = (): void => {
  [2637, 3520, 5274].forEach((f, i) => tone(f, 0.7 + i * 0.015, 0.9, 0.06, 'sine'));
  for (let i = 0; i < 14; i++) tone(i % 3 ? 190 : 240, 1.5 + i * 0.09, 0.04, 0.03, 'square');
};
/** A mumble under each line. Every regular has their own pitch. */
export const voice = (id: string, length: number): void => {
  if (ctx?.state !== 'running') return;
  const seed = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);
  const base = 120 + (seed % 12) * 22;
  const blips = Math.min(26, Math.round(length / 5));
  for (let i = 0; i < blips; i++) tone(base * (1 + ((seed + i * i * 7) % 9) / 22), i * 0.105, 0.07, 0.06, seed % 2 ? 'triangle' : 'sine');
};
