/**
 * Geluid maken met de geluidskaart van de browser zelf (Web Audio): niets van buiten, werkt ook zonder internet.
 */
let audio: AudioContext | undefined;

/** De geluidskaart van de browser, of niets als de browser geen Web Audio heeft. Alle geluid deelt er één. */
export function geluidskaart(): AudioContext | undefined {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  return Ctx ? (audio ??= new Ctx()) : undefined;
}

/** Speel een korte toon af. sterktes zijn de grondtoon en de boventonen; vorm 'square' geeft een blokgolf. */
export function speel(f: number, opts: { sterktes?: number[]; vorm?: OscillatorType; tijd?: number; volume?: number } = {}): void {
  const ctx = geluidskaart();
  if (!ctx) return;
  const now = ctx.currentTime, tijd = opts.tijd ?? 0.8, gain = ctx.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(opts.volume ?? 0.15, now + 0.02);
  gain.gain.setValueAtTime(opts.volume ?? 0.15, now + tijd - 0.05);
  gain.gain.linearRampToValueAtTime(0, now + tijd);
  gain.connect(ctx.destination);
  const osc = ctx.createOscillator();
  if (opts.sterktes) {
    const re = new Float32Array(opts.sterktes.length + 1), im = new Float32Array(opts.sterktes.length + 1);
    opts.sterktes.forEach((a, i) => { im[i + 1] = a; });
    osc.setPeriodicWave(ctx.createPeriodicWave(re, im));
  } else osc.type = opts.vorm ?? 'sine';
  osc.frequency.value = f;
  osc.connect(gain); osc.start(now); osc.stop(now + tijd + 0.02);
}
