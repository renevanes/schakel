/**
 * Zo ziet het eruit: bij Uitleg van een programmeerles laten we het voorbeeldprogramma een paar seconden lopen
 * en tekenen we wat er gebeurt. Bij het lichtscherm de beelden om de beurt, bij een bordje met onderdelen
 * de lampjes, motoren en metingen, bij Zet in grafiek de lijn, en bij de robotauto het spoor dat hij rijdt.
 */
import { AARDVELD, magneetVeld, Runner, type Kit, type KitPart, type Program, type World } from './code-core.ts';
import { seen, type CodeInput, type CodeLessonDef } from './content/code-lessen.ts';
import { artFigure, turns } from './term-art.ts';
import { symbol } from './icons.ts';
import { t } from './i18n.ts';
import './lesson-art.css';
import './code-preview.css';

const CAPTION = (): string => t('Zo ziet het eruit als het werkt.');
const run = (L: CodeLessonDef): Runner => new Runner(JSON.parse(JSON.stringify(L.solution)) as Program, 1, L.world, L.kit, L.omgeving);

/* ---------- Het lichtscherm van de micro:bit ---------- */
const grid = (f: string, x0 = 90, y0 = 30, d = 15, r = 5): string => f.split(':').map((row, y) => [...row].map((v, x) => '<circle cx="' + (x0 + x * d) + '" cy="' + (y0 + y * d) + '" r="' + r + '" class="' + (v === '0' ? 'led-off' : 'led-on') + '"/>').join('')).join('');
function matrixPreview(L: CodeLessonDef): string {
  const frames: string[] = [];
  const r = run(L);
  frames.push(...seen(r, 3000, 50));
  /* Daarna doen we wat de les vraagt: op de knoppen drukken, schudden, of een meting laag en hoog zetten. */
  const range: Partial<Record<CodeInput, [number, number]>> = { temperatuur: [5, 30], licht: [10, 240], kompas: [0, 180], kantel: [-60, 60], geluid: [10, 200], magneet: [AARDVELD, magneetVeld(3)] };
  for (const inp of L.inputs) {
    if (inp === 'A' || inp === 'B') for (let i = 0; i < 2; i++) { r.press(inp); frames.push(...seen(r, 600, 50)); }
    else if (inp === 'schud') { r.shake(); frames.push(...seen(r, 900, 50)); }
    else for (const v of range[inp] ?? []) { r.set(inp, v); frames.push(...seen(r, 900, 50)); }
  }
  const shown = [...new Set(frames.filter((f) => f.includes('9')))].slice(0, 7);
  if (!shown.length) return '';
  return artFigure(CAPTION(), '<rect x="70" y="10" width="100" height="100" rx="10" class="mb"/>' + (shown.length > 1 ? turns(shown.map((f) => grid(f))) : grid(shown[0])), true);
}

/* ---------- Een bordje met onderdelen aan de aansluitingen ---------- */
interface Snap { leds: string; out: number[]; servo: (number | null)[]; shell: string; ins: Record<number, number>; held: { A: boolean; B: boolean } }
const COLOR: Record<string, string> = { rood: '#ff4d3d', geel: '#f5c400', groen: '#3fbf6b' };
function partSvg(p: KitPart, s: Snap, x: number, y: number): string {
  const on = (s.out[p.pin] ?? 0) > 0, v = s.ins[p.pin] ?? 0;
  switch (p.kind) {
    case 'lampje': case 'lamp': return (on ? '<circle cx="' + x + '" cy="' + y + '" r="17" class="halo"/>' : '') + '<circle cx="' + x + '" cy="' + y + '" r="' + (p.kind === 'lamp' ? 12 : 9) + '" class="led-part" style="fill:' + (on ? COLOR[p.color ?? 'geel'] ?? '#f5c400' : '#d5dce3') + '"/>';
    case 'ventilator': return '<circle cx="' + x + '" cy="' + y + '" r="15" class="part"/><g class="' + (on ? 'spin' : '') + '" style="transform-origin:' + x + 'px ' + y + 'px">' + [0, 120, 240].map((a) => '<path d="M' + x + ' ' + y + 'q6-3 8-11q-6 1-8 11z" class="blade" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>').join('') + '</g>';
    case 'pomp': return '<rect x="' + (x - 12) + '" y="' + (y - 10) + '" width="24" height="20" rx="4" class="part"/>' + (on ? '<path d="M' + x + ' ' + (y + 12) + 'v10" class="flow"/>' : '');
    case 'zoemer': return '<circle cx="' + x + '" cy="' + y + '" r="10" class="chip"/>' + (on ? '<path d="M' + (x + 14) + ' ' + (y - 8) + 'q6 8 0 16M' + (x + 19) + ' ' + (y - 12) + 'q9 12 0 24" class="sound"/>' : '');
    case 'servo': { const a = s.servo[p.pin] ?? 0; return '<rect x="' + (x - 12) + '" y="' + (y - 4) + '" width="24" height="16" rx="3" class="part"/><path d="M' + x + ' ' + y + 'l' + Math.round(-20 * Math.cos((a * Math.PI) / 180)) + ' ' + Math.round(-20 * Math.sin((a * Math.PI) / 180)) + '" class="servo-arm"/>'; }
    case 'knop': { const down = s.held[p.key ?? 'A']; return '<rect x="' + (x - 11) + '" y="' + (y - 11) + '" width="22" height="22" rx="4" class="part"/><circle cx="' + x + '" cy="' + y + '" r="6" class="' + (down ? 'btn-down' : 'btn-up') + '"/>'; }
    case 'ldr': return symbol(v >= 500 ? 'sun' : 'moon', x, y, 24);
    case 'vocht': return '<path d="M' + x + ' ' + (y - 13) + 'q11 14 0 24q-11-10 0-24z" class="' + (v >= 500 ? 'drop-wet' : 'drop-dry') + '"/>';
    case 'draaiknop': return '<circle cx="' + x + '" cy="' + y + '" r="12" class="part"/><path d="M' + x + ' ' + y + 'l' + Math.round(10 * Math.cos(Math.PI * (1 - v / 1023))) + ' ' + Math.round(-10 * Math.sin(Math.PI * (1 - v / 1023))) + '" class="w"/>';
    case 'schakelaar': return '<rect x="' + (x - 13) + '" y="' + (y - 14) + '" width="18" height="28" class="door"/><path d="M' + (x + 5) + ' ' + (y - 14) + 'v28" class="' + (v > 0 ? 'w' : 'w dash') + '"/>';
  }
  return '';
}
const pinName = (p: KitPart, kit: Kit): string => (kit.board ? 'GP' + (p.gp ?? p.pin) : 'P' + p.pin);
function kitFrame(L: CodeLessonDef, s: Snap): string {
  const kit = L.kit!, b = kit.board, parts = kit.parts.slice(0, 4);
  const board = '<rect x="8" y="18" width="64" height="84" rx="6" class="' + (b === 'pico' ? 'pico' : b === 'esp32' ? 'esp' : 'mb') + '"/>' +
    '<text x="40" y="34" class="tx mid tiny chiptx">' + (b === 'pico' ? 'Pico' : b === 'esp32' ? 'ESP32' : 'micro:bit') + '</text>' + (!b ? grid(s.leds, 22, 46, 9, 3) : '');
  const xs = parts.map((_, i) => 100 + i * (130 / Math.max(1, parts.length - 1 || 1)) + (parts.length === 1 ? 50 : 0));
  return board + parts.map((p, i) => '<path d="M72 ' + (26 + i * 5) + 'H' + xs[i] + 'V' + 46 + '" class="w fine"/>' + partSvg(p, s, xs[i], 60) + '<text x="' + xs[i] + '" y="92" class="tx mid tiny">' + pinName(p, kit) + '</text>').join('') +
    (s.shell ? '<rect x="84" y="98" width="150" height="18" rx="3" class="code"/><text x="90" y="111" class="tx tiny codetx">&gt; ' + s.shell.replace(/[<&]/g, '') + '</text>' : '');
}
function kitPreview(L: CodeLessonDef): string {
  const r = run(L), snaps: Snap[] = [];
  const snap = (): void => { const bd = r.board; snaps.push({ leds: seen(r, 50, 50).pop() ?? '00000:00000:00000:00000:00000', out: [...bd.out], servo: [...bd.servo], shell: bd.shell[bd.shell.length - 1] ?? '', ins: { 0: bd.pin0, 1: bd.pin1, 2: bd.pin2 }, held: { ...bd.held } }); };
  r.advance(1500); snap(); r.advance(1500); snap();
  for (const p of L.kit!.parts) {
    if (p.kind === 'knop') { r.hold(p.key ?? 'A', true); r.advance(500); snap(); r.hold(p.key ?? 'A', false); r.advance(500); snap(); }
    else if (p.kind === 'schakelaar') for (const v of [0, 1023]) { r.set(('pin' + p.pin) as 'pin0', v); r.advance(1200); snap(); }
    else if (p.kind === 'ldr' || p.kind === 'vocht' || p.kind === 'draaiknop') for (const v of [100, 800]) { r.set(('pin' + p.pin) as 'pin0', v); r.advance(1200); snap(); }
  }
  for (const inp of L.inputs) {
    if (inp === 'A' || inp === 'B') { r.press(inp); r.advance(800); snap(); }
    else if (inp === 'temperatuur') for (const v of [18, 30]) { r.set('temperatuur', v); r.advance(1200); snap(); }
  }
  if (L.kit!.web) for (const k of ['A', 'B'] as const) { r.press(k); r.advance(800); snap(); }
  /* Een bericht van het andere bordje, zoals een druk op zijn knop. */
  if (L.kit!.radio) { r.receive(1); r.advance(300); snap(); r.advance(1200); snap(); }
  const seenKey = new Set<string>(), uniq = snaps.filter((s) => { const k = JSON.stringify(s); if (seenKey.has(k)) return false; seenKey.add(k); return true; }).slice(0, 6);
  return artFigure(CAPTION(), uniq.length > 1 ? turns(uniq.map((s) => kitFrame(L, s))) : kitFrame(L, uniq[0]), true);
}

/* ---------- De grafiek van Zet in grafiek ---------- */
function plotPreview(L: CodeLessonDef): string {
  const r = run(L), sensor = L.kit?.parts.find((p) => p.kind === 'vocht' || p.kind === 'ldr' || p.kind === 'draaiknop');
  const steps: (() => void)[] = sensor ? [500, 800].map((v) => () => r.set(('pin' + sensor.pin) as 'pin0', v))
    : L.inputs.includes('temperatuur') ? [14, 17, 21, 24, 22, 18].map((v) => () => r.set('temperatuur', v)) : [() => undefined];
  /* Met een temperatuurverloop laten we de tijd lopen tot het grootste deel van de kromme voorbij is. */
  const course = L.omgeving?.temperatuur, span0 = course ? Math.min(7200000, course.halftijd * 4000) : 12000;
  for (const step of course ? [() => undefined] : steps) { step(); r.advance(span0 / (course ? 1 : steps.length)); }
  const v = r.board.plot;
  if (v.length < 2 || Math.max(...v) === Math.min(...v)) return '';
  const lo = Math.min(...v), hi = Math.max(...v), span = hi - lo || 1;
  const x = (i: number): number => 40 + (i * 190) / (v.length - 1), y = (n: number): number => 95 - ((n - lo) * 75) / span;
  return artFigure(CAPTION(), '<path d="M36 12V98H236" class="w fine"/><text x="32" y="22" class="tx tiny" text-anchor="end">' + hi + '</text><text x="32" y="98" class="tx tiny" text-anchor="end">' + lo + '</text>' +
    '<polyline points="' + v.map((n, i) => x(i).toFixed(1) + ',' + y(n).toFixed(1)).join(' ') + '" class="plot-line"/>', true);
}

/* ---------- De robotauto ---------- */
function robotPreview(L: CodeLessonDef, w: World): string {
  const r = run(L);
  for (let i = 0; i < 300 && r.robot; i++) { if (i === 2) r.press('A'); r.advance(100); }
  const trail = r.robot?.trail ?? [];
  if (trail.length < 2) return '';
  const samples = trail.filter((_, i) => i % 3 === 0 || i === trail.length - 1);
  const [ex, ey] = trail[trail.length - 1], h = ((r.robot?.h ?? 0) * 180) / Math.PI;
  const path = 'M' + samples.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join(' L');
  const car = '<rect x="-6" y="-4.5" width="12" height="9" rx="2.5" class="t-car"/>';
  const svg = '<rect width="' + w.w + '" height="' + w.h + '" class="t-floor"/>' +
    (w.line ? '<polyline points="' + w.line.map((p) => p.join(',')).join(' ') + '" class="t-trackline"/>' : '') +
    (w.flag ? '<circle cx="' + w.flag.x + '" cy="' + w.flag.y + '" r="' + w.flag.r + '" class="t-flag"/>' : '') +
    w.walls.map((s) => '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" class="t-wallline"/>').join('') +
    '<path d="' + path + '" class="t-trail" pathLength="100"/>' +
    '<g class="t-car-static" transform="translate(' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ') rotate(' + h.toFixed(0) + ')">' + car + '</g>' +
    '<g class="t-car-moving" style="offset-path:path(&apos;' + path + '&apos;);offset-anchor:0 0">' + car + '</g>';
  return '<figure class="term-art small robot-art"><svg class="ta" viewBox="0 0 ' + w.w + ' ' + w.h + '" role="img" aria-label="' + t('Het spoor dat de robotauto rijdt als je programma klopt.') + '">' + svg + '</svg><figcaption>' + t('Het spoor dat de robotauto rijdt als je programma klopt.') + '</figcaption></figure>';
}

/** De tekening bij Uitleg: lichtscherm, bordje met onderdelen of robotauto. Leeg als er niets te zien is. */
export function previewArt(L: CodeLessonDef): string {
  try {
    if (L.world) return robotPreview(L, L.world);
    if (JSON.stringify(L.solution).includes('"grafiek"')) return plotPreview(L) || (L.kit ? kitPreview(L) : matrixPreview(L));
    if (L.kit) return kitPreview(L);
    return matrixPreview(L);
  } catch { return ''; }
}
