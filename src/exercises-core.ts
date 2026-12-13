/**
 * Oefen meer: eindeloos nieuwe opgaven per theoriemodule, net anders dan de vorige.
 * Niveau 1 is de makkelijkste vorm. Fout? Dan wordt het niveau lager. Twee keer goed? Dan hoger.
 * Geen DOM; de tests controleren dat elke opgave klopt.
 *
 * Soorten opgaven:
 * - mc: kies het goede antwoord;
 * - table: vul de waarheidstabel van een poort in;
 * - tobits: tik lampjes aan tot je het getal hebt;
 * - number: lees de lampjes en kies het getal;
 * - plan: zoek de fout in een bouwplan.
 */
import { BTN, LED, PWR, R, W, settle, type Circuit, type Part, type State } from './core';
import { lang, t } from './i18n';
import { addColumns, alu, gate, inputsOf, latch, rng, subtract, toBits, truthTable, type AluOp, type GateName } from './theory-core';

export type Fig = { tableOf: GateName } | { gate: GateName; a: boolean; b: boolean } | { bits: boolean[] } | { gates: [GateName, GateName]; a: boolean; b: boolean; c: boolean };
export type Exercise =
  | { kind: 'mc'; q: string; opts: string[]; a: number; why: string; fig?: Fig; cases?: readonly [{ q: string; fig?: Fig }, { q: string; fig?: Fig }] }
  | { kind: 'table'; q: string; gate: GateName; why: string }
  | { kind: 'tobits'; q: string; n: number; width: number; why: string }
  | { kind: 'number'; q: string; bits: boolean[]; answer: number; opts: number[]; why: string }
  | { kind: 'plan'; q: string; steps: string[]; wrong: number; why: string };

const f = (s: string, v: Record<string, string | number>): string => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k]));
const b2 = (bits: boolean[]): string => bits.map(Number).join('');
const shuffle = <T>(r: () => number, list: T[]): T[] => list.map((x) => [r(), x] as const).sort((p, q) => p[0] - q[0]).map(([, x]) => x);
/** Meerkeuze met het goede antwoord ergens tussen de andere; dubbele antwoorden vallen weg. */
function mc(r: () => number, q: string, right: string, wrong: string[], why: string, fig?: Fig): Exercise {
  const opts = shuffle(r, [...new Set([right, ...wrong.filter((w) => w !== right)])].slice(0, 4));
  return { kind: 'mc', q, opts, a: opts.indexOf(right), why, fig };
}
/** Getallen in de buurt van het goede antwoord, als foute antwoorden. */
const near = (r: () => number, n: number, max: number): number[] => {
  const out = new Set<number>();
  for (const d of shuffle(r, [1, -1, 2, -2, 4, -4, 8, -8])) { const x = n + d; if (x >= 0 && x <= max && x !== n) out.add(x); if (out.size === 3) break; }
  return [...out];
};
const onOff = (v: boolean): string => (v ? t('aan') : t('uit'));
export const gateNameNl = (g: GateName): string => ({ NOT: 'NIET', AND: 'EN', OR: 'OF', NAND: 'NEN', NOR: 'NOF', XOR: 'ANDERS', XNOR: 'XNOR' })[g];
const gname = (g: GateName): string => (lang === 'en' ? g : gateNameNl(g));

type Gen = (level: number, r: () => number) => Exercise;

/* ---------- Poorten ---------- */
const gateOut = (pool: GateName[]): Gen => (level, r) => {
  const g = pool[Math.floor(r() * pool.length)], a = r() < 0.5, b = r() < 0.5, out = gate(g, a, b);
  if (level >= 3 && pool.length > 1) {
    /* Twee poorten achter elkaar: eerst G1 met A en B, dan G2 met dat antwoord en C. */
    const g2 = pool[Math.floor(r() * pool.length)], c = r() < 0.5, mid = gate(g, a, b), end = gate(g2, mid, c);
    return mc(r, f(t('Eerst {g1} met A = {a} en B = {b}. Dat antwoord gaat met C = {c} in {g2}. Wat komt eruit?'), { g1: gname(g), g2: gname(g2), a: +a, b: +b, c: +c }), String(+end), [String(+!end)],
      f(t('{g1} geeft {m}. Daarna geeft {g2} met {m} en {c}: {e}.'), { g1: gname(g), g2: gname(g2), m: +mid, c: +c, e: +end }), { gates: [g, g2], a, b, c });
  }
  if (level === 2) return { kind: 'table', q: f(t('Vul de waarheidstabel van {g} in. Tik op het antwoord om het om te zetten.'), { g: gname(g) }), gate: g, why: f(t('Zo werkt {g}.'), { g: gname(g) }) };
  return mc(r, inputsOf(g) === 1 ? f(t('Er gaat {a} in {g}. Wat komt eruit?'), { a: +a, g: gname(g) }) : f(t('A = {a} en B = {b}. Wat geeft {g}?'), { a: +a, b: +b, g: gname(g) }),
    String(+out), [String(+!out)], f(t('{g} geeft hier {o}.'), { g: gname(g), o: +out }), { gate: g, a, b });
};
const notChain: Gen = (level, r) => {
  const n = level + Math.floor(r() * (level + 1)), a = r() < 0.5, out = n % 2 === 0 ? a : !a;
  return mc(r, f(t('Je zet {n} NIET-poorten achter elkaar en stopt er {a} in. Wat komt eruit?'), { n, a: +a }), String(+out), [String(+!out)],
    f(t('Elke NIET draait om. {n} keer omdraaien: {why}.'), { n, why: n % 2 === 0 ? t('even vaak, dus terug bij het begin') : t('oneven vaak, dus andersom') }));
};
const whichGate = (pool: GateName[]): Gen => (_l, r) => {
  const g = pool.filter((x) => x !== 'NOT')[Math.floor(r() * pool.filter((x) => x !== 'NOT').length)];
  return mc(r, t('Welke poort hoort bij deze tabel?'), gname(g), shuffle(r, pool.filter((x) => x !== g && x !== 'NOT')).map(gname), f(t('Dat is precies de tabel van {g}.'), { g: gname(g) }), { tableOf: g });
};
const switches: Gen = (level, r) => {
  if (level === 1) { const on = r() < 0.5; return mc(r, f(t('De schakelaar staat {s}. Brandt het lampje?'), { s: on ? t('dicht') : t('open') }), on ? t('Ja') : t('Nee'), [on ? t('Nee') : t('Ja')], on ? t('Dicht: de stroom loopt.') : t('Open: de stroom stopt.')); }
  const n = level + 1 + Math.floor(r() * 2), right = 2 ** n;
  return mc(r, f(t('Hoeveel verschillende standen hebben {n} schakelaars samen?'), { n }), String(right), [String(n * 2), String(n), String(right * 2)], f(t('Elke schakelaar verdubbelt het aantal: 2 × 2 … = {r}.'), { r: right }));
};
const series: Gen = (level, r) => {
  const n = level + 1, sw = Array.from({ length: n }, () => r() < 0.6), par = r() < 0.5, on = par ? sw.some(Boolean) : sw.every(Boolean);
  return mc(r, f(par ? t('{n} knoppen naast elkaar. Ingedrukt: {s}. Brandt het lampje?') : t('{n} knoppen achter elkaar. Ingedrukt: {s}. Brandt het lampje?'), { n, s: sw.map((x, i) => String.fromCharCode(65 + i) + ' ' + (x ? t('ja') : t('nee'))).join(', ') }),
    on ? t('Ja') : t('Nee'), [on ? t('Nee') : t('Ja')], par ? t('Naast elkaar is OF: één dichte knop is genoeg.') : t('Achter elkaar is EN: alle knoppen moeten dicht zijn.'));
};

/* ---------- Binair ---------- */
const width = (level: number) => (level === 1 ? 3 : level === 2 ? 4 : 6);
const readBits: Gen = (level, r) => {
  const w = width(level), n = 1 + Math.floor(r() * (2 ** w - 1)), bits = toBits(n, w);
  return { kind: 'number', q: t('Welk getal laten deze lampjes zien?'), bits, answer: n, opts: shuffle(r, [n, ...near(r, n, 2 ** w - 1)]), why: f(t('Tel de waarden op van de lampjes die aan zijn: {sum}.'), { sum: bits.map((b, i) => (b ? 2 ** (w - 1 - i) : 0)).filter(Boolean).join(' + ') + ' = ' + n }) };
};
const makeBits: Gen = (level, r) => {
  const w = width(level), n = 1 + Math.floor(r() * (2 ** w - 1));
  return { kind: 'tobits', q: f(t('Maak het getal {n} met de lampjes.'), { n }), n, width: w, why: f(t('{n} is {b} in lampjestaal.'), { n, b: b2(toBits(n, w)) }) };
};
const bitsMc: Gen = (level, r) => {
  const w = width(level), n = 1 + Math.floor(r() * (2 ** w - 1)), right = b2(toBits(n, w));
  return mc(r, f(t('Hoe schrijf je {n} met {w} lampjes?'), { n, w }), right, near(r, n, 2 ** w - 1).map((x) => b2(toBits(x, w))), f(t('{n} = {sum}.'), { n, sum: toBits(n, w).map((b, i) => (b ? 2 ** (w - 1 - i) : 0)).filter(Boolean).join(' + ') }));
};
const maxNumber: Gen = (level, r) => {
  const w = level + 2 + Math.floor(r() * 3), right = 2 ** w - 1;
  return mc(r, f(t('Wat is het grootste getal dat je met {w} lampjes kunt maken?'), { w }), String(right), [String(2 ** w), String(w), String(2 ** (w - 1))], f(t('Alle {w} lampjes aan: {r}.'), { w, r: right }));
};

/* ---------- Emmertje ---------- */
const bucket: Gen = (level, r) => {
  const base = 1 + Math.floor(r() * 3), times = level === 1 ? 2 : 2 + Math.floor(r() * 3), bigger = r() < 0.5;
  const right = base * times;
  return mc(r, bigger ? f(t('Met een stroomrem van 10k is het emmertje na {s} seconden vol. Hoe lang duurt het met {k}k?'), { s: base, k: 10 * times })
    : f(t('Een emmertje is na {s} seconden vol. Je neemt een emmertje dat {x} keer zo groot is. Hoe lang duurt het nu?'), { s: base, x: times }),
  f(t('{n} seconden'), { n: right }), [f(t('{n} seconden'), { n: base }), f(t('{n} seconden'), { n: right + base }), f(t('{n} seconden'), { n: Math.max(1, Math.round(base / times)) })],
  bigger ? t('Een grotere stroomrem laat minder stroom door, dus het vollopen duurt evenredig langer.') : t('Er moet meer in, dus het duurt evenredig langer.'));
};

/* ---------- Optellen en aftrekken ---------- */
const addMc: Gen = (level, r) => {
  const w = level === 1 ? 2 : level === 2 ? 3 : 4, a = Math.floor(r() * 2 ** w), b = Math.floor(r() * 2 ** w), s = a + b;
  return mc(r, f(t('Wat is {a} + {b}?'), { a: b2(toBits(a, w)), b: b2(toBits(b, w)) }), b2(toBits(s, w + 1)), near(r, s, 2 ** (w + 1) - 1).map((x) => b2(toBits(x, w + 1))),
    f(t('{a} + {b} = {s}. Onthouden in {c} kolom(men).'), { a, b, s, c: addColumns(a, b, w).carries.filter(Boolean).length + +addColumns(a, b, w).overflow }));
};
const carries: Gen = (level, r) => {
  const w = Math.max(3, level + 1), a = Math.floor(r() * 2 ** w), b = Math.floor(r() * 2 ** w), res = addColumns(a, b, w), n = res.carries.filter(Boolean).length + +res.overflow;
  return mc(r, f(t('Bij {a} + {b}: in hoeveel kolommen onthoud je een 1?'), { a: b2(toBits(a, w)), b: b2(toBits(b, w)) }), String(n), near(r, n, w).map(String), f(t('{a} + {b} = {s}.'), { a, b, s: a + b }));
};
const flipB: Gen = (level, r) => {
  const w = 4, bv = Math.floor(r() * 16);
  if (level === 1) return mc(r, f(t('B is {b}. Wat is B omgekeerd?'), { b: b2(toBits(bv, w)) }), b2(toBits(~bv & 15, w)), [bv, (bv + 1) & 15, 15, 0, bv ^ 8, bv ^ 1].map(n => b2(toBits(n, w))), t('Elke 1 wordt 0 en elke 0 wordt 1.'));
  const a = Math.floor(r() * 16), b = level === 2 ? Math.floor(r() * (a + 1)) : Math.floor(r() * 16), s = subtract(a, b, w);
  return mc(r, f(t('Reken met 4 bits: {a} − {b}. Wat geeft het rekenblok?'), { a, b }), b2(toBits(s.result, w)), near(r, s.result, 15).map((x) => b2(toBits(x, w))),
    f(t('B omgekeerd is {f}, plus 1, plus A: {r} = {d}.'), { f: b2(toBits(s.flipped, w)), r: b2(toBits(s.result, w)), d: s.result }));
};

/* ---------- Geheugen ---------- */
const latchSeq: Gen = (level, r) => {
  const n = level + 2, steps: ('S' | 'R' | '-')[] = Array.from({ length: n }, () => (['S', 'R', '-'] as const)[Math.floor(r() * 3)]);
  let q = false;
  for (const s of steps) q = latch(latch(q, s === 'S', s === 'R'), false, false);
  const word = (s: string) => (s === 'S' ? t('druk S') : s === 'R' ? t('druk R') : t('niets'));
  return mc(r, f(t('Het lampje is uit. Dan: {s}. Brandt het lampje nu?'), { s: steps.map(word).join(', ') }), q ? t('Ja') : t('Nee'), [q ? t('Nee') : t('Ja')], t('S zet aan, R zet uit, niets drukken houdt vast.'));
};
/** Lekkend geheugen: blijft een 1 bewaard als je om de zoveel tikken ververst? */
const leakGen: Gen = (level, r) => {
  const empty = 2 + Math.floor(r() * (level + 2)), every = 1 + Math.floor(r() * (empty + 1)), kept = every < empty;
  return mc(r, f(t('Een vol emmertje zakt in {n} tikken onder de helft. Je ververst om de {k} tikken. Blijft de 1 bewaard?'), { n: empty, k: every }), kept ? t('Ja') : t('Nee'), [kept ? t('Nee') : t('Ja')],
    kept ? f(t('Je ververst na {k} tikken, voordat hij na {n} tikken onder de helft zakt.'), { k: every, n: empty }) : f(t('Na {n} tikken lees je al een 0. Verversen na {k} tikken is te laat.'), { k: every, n: empty }));
};
/** Geheugen zonder stroom: wat staat er nog na stroom eraf, in werkgeheugen of in een EEPROM? */
const keepGen: Gen = (level, r) => {
  const value = 1 + Math.floor(r() * 255), place = Math.floor(r() * 16), lasting = r() < 0.5;
  const kind = lasting ? t('geheugen dat blijft (EEPROM)') : t('werkgeheugen (RAM)'), answer = lasting ? String(value) : t('Niets meer: het is weg');
  return mc(r, f(t('Op plek {p} van het {k} staat {v}. Je haalt de stroom eraf en zet hem weer aan. Wat staat er op plek {p}?'), { p: place, k: kind, v: value }), answer, [lasting ? t('Niets meer: het is weg') : String(value), String(255 - value === value ? 0 : 255 - value)],
    lasting ? t('Een EEPROM houdt zijn lading vast, ook zonder stroom.') : t('Werkgeheugen houdt zijn bits alleen vast zolang er stroom is.'));
};
/** Het toetsenbord: twee toetsen maken samen één getal. */
const keysGen: Gen = (level, r) => {
  const a = Math.floor(r() * (level >= 2 ? 16 : 8)), b = Math.floor(r() * 16), v = a * 16 + b;
  return mc(r, f(t('Je typt {a} en daarna {b}. Welk getal laten de groene lampjes zien?'), { a, b }), String(v), [...new Set([String(b * 16 + a), String(a + b), String(a * 10 + b), String((v + 16) % 256), String(a * 16), String((v + 1) % 256)])].filter((x) => x !== String(v)),
    f(t('De eerste toets schuift op: {a} × 16 = {x}. Daar komt {b} bij: {v}.'), { a, b, x: a * 16, v }));
};
/** Spring als nul: welke plek is daarna aan de beurt? */
const zeroGen: Gen = (level, r) => {
  const a = r() < 0.4 ? 0 : 1 + Math.floor(r() * (level >= 2 ? 255 : 9)), here = Math.floor(r() * 14), to = (here + 2 + Math.floor(r() * 12)) % 16;
  const right = a === 0 ? to : here + 1, wrong = [a === 0 ? here + 1 : to, 0, here, (here + 2) % 16, (here + 3) % 16].filter((x) => x !== right).map(String);
  return mc(r, f(t('Op plek {h} staat Spring als nul naar plek {p}. Het werkgetal is {a}. Welke plek is daarna aan de beurt?'), { h: here, p: to, a }), String(right), wrong,
    a === 0 ? f(t('Het werkgetal is 0, dus de computer springt naar plek {p}.'), { p: to }) : f(t('Het werkgetal is niet 0, dus de computer gaat door met plek {n}.'), { n: here + 1 }));
};
/** Letters zijn getallen: welke letter hoort bij een code, of andersom. */
const asciiGen: Gen = (level, r) => {
  const n = Math.floor(r() * 26), code = 65 + n, letter = String.fromCharCode(code), toLetter = level < 2 || r() < 0.5;
  const near = [n + 1, n - 1, n + 2, n - 2, n + 3, n - 3].filter((x) => x >= 0 && x < 26).slice(0, 3);
  return toLetter
    ? mc(r, f(t('Welke letter zet het scherm neer bij het getal {c}?'), { c: code }), letter, near.map((x) => String.fromCharCode(65 + x)), f(t('A is 65. {c} is {k} verder: {l}.'), { c: code, k: n, l: letter }))
    : mc(r, f(t('Welk getal stuur je naar het scherm voor de letter {l}?'), { l: letter }), String(code), near.map((x) => String(65 + x)), f(t('A is 65. {l} is {k} letters verder: {c}.'), { c: code, k: n, l: letter }));
};
/** Een schuifregister: wat staat er na een paar tikken in de vakjes? */
const shiftGen: Gen = (level, r) => {
  const n = 2 + Math.min(3, level), sent = Array.from({ length: n }, () => (r() < 0.5 ? 0 : 1)), boxes = [0, 0, 0, 0];
  for (const b of sent) { boxes.pop(); boxes.unshift(b); }
  const right = boxes.join(''), flip = (k: number) => boxes.map((b, i) => (i === k ? 1 - b : b)).join(''), wrong = [...new Set([[...boxes].reverse().join(''), flip(0), flip(3), flip(1)])].filter((x) => x !== right);
  return mc(r, f(t('Een leeg schuifregister van vier vakjes. Je stuurt {s}, met elke keer een tik. Wat staat er in vakje 1 tot 4?'), { s: sent.join(', ') }), right, wrong,
    t('Bij elke tik schuift alles een vakje op en komt de nieuwe bit in vakje 1.'));
};
/** Een neuron: ingangen keer gewichten opgeteld, ja vanaf de drempel. */
const neuronGen: Gen = (level, r) => {
  const n = 2 + Math.min(2, level), x: number[] = Array.from({ length: n }, () => (r() < 0.5 ? 0 : 1)), wt = Array.from({ length: n }, () => Math.floor(r() * (level + 2)));
  const sum = x.reduce((s: number, v, i) => s + v * wt[i], 0), th = Math.max(1, sum + Math.floor(r() * 3) - 1), yes = sum >= th;
  return mc(r, f(t('Ingangen {x}, gewichten {w}, drempel {d}. Zegt het neuron ja?'), { x: x.join(', '), w: wt.join(', '), d: th }), yes ? t('Ja') : t('Nee'), [yes ? t('Nee') : t('Ja')],
    f(t('De som is {s}. Ja als de som minstens {d} is.'), { s: sum, d: th }));
};
/** ANDERS (XOR) uit vier NEN-poorten (NAND): wat zegt poort k bij A en B? */
const nandXor: Gen = (level, r) => {
  const a = r() < 0.5, b = r() < 0.5, n1 = !(a && b), n2 = !(a && n1), n3 = !(b && n1), y = !(n2 && n3);
  const k = level >= 3 ? 1 + Math.floor(r() * 4) : level === 2 ? 1 + Math.floor(r() * 2) : 4, out = [n1, n2, n3, y][k - 1];
  return mc(r, f(t('ANDERS (XOR) uit vier NEN-poorten (NAND). A = {a} en B = {b}. Wat zegt poort {k}?'), { a: +a, b: +b, k }), String(+out), [String(+!out)],
    f(t('Poort 1 zegt {p1}, poort 2 zegt {p2}, poort 3 zegt {p3} en poort 4 zegt {p4}.'), { p1: +n1, p2: +n2, p3: +n3, p4: +y }));
};
const counterAfter: Gen = (level, r) => {
  const start = Math.floor(r() * 16), ticks = 1 + Math.floor(r() * (level * 3)), end = (start + ticks) % 16;
  return mc(r, f(t('Een teller met 4 lampjes staat op {s}. Wat staat er na {n} tikken?'), { s: b2(toBits(start, 4)), n: ticks }), b2(toBits(end, 4)), near(r, end, 15).map((x) => b2(toBits(x, 4))),
    f(t('{s} + {n} = {e}{wrap}.'), { s: start, n: ticks, e: end, wrap: start + ticks > 15 ? t(' (na 15 begint hij weer bij 0)') : '' }));
};
const dSeq: Gen = (level, r) => {
  const n = level + 2, ds = Array.from({ length: n }, () => r() < 0.5), ticks = ds.map(() => r() < 0.5);
  let q = false;
  ds.forEach((d, i) => { if (ticks[i]) q = d; });
  return mc(r, f(t('Een vakje begint op 0. Achter elkaar: {s}. Wat bewaart het vakje?'), { s: ds.map((d, i) => 'D=' + +d + (ticks[i] ? t(' + tik') : '')).join(', ') }), String(+q), [String(+!q)], t('Het vakje neemt D alleen over op een tik.'));
};

/* ---------- Rekenblok en processor ---------- */
const aluMc: Gen = (level, r) => {
  const ops: AluOp[] = level === 1 ? ['and', 'or'] : level === 2 ? ['and', 'or', 'xor'] : ['add', 'sub', 'and', 'or', 'xor'];
  const op = ops[Math.floor(r() * ops.length)], a = Math.floor(r() * 16), b = Math.floor(r() * 16), out = alu(op, a, b);
  const name = { add: '+', sub: '−', and: gname('AND'), or: gname('OR'), xor: gname('XOR') }[op];
  return mc(r, f(t('Wat is {a} {op} {b}?'), { a: b2(toBits(a, 4)), op: name, b: b2(toBits(b, 4)) }), b2(toBits(out, 4)), near(r, out, 15).map((x) => b2(toBits(x, 4))), f(t('Kolom voor kolom: {o} ({d}).'), { o: b2(toBits(out, 4)), d: out }));
};
const program: Gen = (level, r) => {
  const step = 1 + Math.floor(r() * (level + 2)), back = level >= 2 && r() < 0.6, ticks = 2 + Math.floor(r() * (level + 2));
  /* Programma: 1 tel X op, 2 tel X op (of: ga terug naar 1). De computer begint op 0. */
  let acc = 0, pc = 0;
  const prog = back ? [{ op: 'add', n: step }, { op: 'jump', n: 1 }] : [{ op: 'add', n: step }, { op: 'add', n: step }, { op: 'stop', n: 0 }];
  for (let i = 0; i < ticks; i++) {
    const ins = prog[pc];
    if (!ins || ins.op === 'stop') break;
    if (ins.op === 'add') { acc += ins.n; pc++; } else pc = ins.n - 1;
  }
  const text = prog.map((p, i) => (i + 1) + ': ' + (p.op === 'add' ? f(t('tel {n} op'), { n: p.n }) : p.op === 'jump' ? t('ga terug naar 1') : t('stop'))).join(' · ');
  return mc(r, f(t('Programma: {p}. Het getal begint op 0. Wat staat er na {n} tikken?'), { p: text, n: ticks }), String(acc), near(r, acc, 99).map(String), t('Volg de teller stap voor stap: bij elke tik één opdracht.'));
};

/* ---------- Zoek de fout in een bouwplan ---------- */
const hole = (h: string): string => (h.startsWith('L+') || h.startsWith('R+') ? t('de plus-rij') : h.startsWith('L-') || h.startsWith('R-') ? t('de min-rij') : h);
function describe(p: Part): string {
  switch (p.t) {
    case 'wire': return f(t('Draadje van {a} naar {b}.'), { a: hole(p.from), b: hole(p.to ?? '') });
    case 'res': return f(t('Stroomrem van {a} naar {b}.'), { a: hole(p.from), b: hole(p.to) });
    case 'led': return f(t('Lampje: lange poot in {a}, korte poot in {k}.'), { a: hole(p.a), k: hole(p.k) });
    case 'btn': return f(t('Knop over de gleuf, in rij {r} tot {e}.'), { r: p.row, e: p.row + 2 });
    case 'power': return t('Voeding: rood op plus, zwart op min.');
    default: return '';
  }
}
/** Een eenvoudige stroomkring met één fout erin. De simulatie controleert dat het lampje dan echt niet brandt. */
const planFault: Gen = (level, r) => {
  const withButton = level >= 2, row = 3 + Math.floor(r() * 4);
  const parts: Part[] = withButton
    ? [W('L+:' + row, 'a' + row), BTN(row, 'S'), R('b' + (row + 2), 'b' + (row + 6), 220), LED('a' + (row + 6), 'L-:' + (row + 6), 'red', 'D1'), PWR('L')]
    : [R('L+:' + row, 'a' + row, 220), LED('b' + row, 'b' + (row + 4), 'red', 'D1'), W('a' + (row + 4), 'L-:' + (row + 4)), PWR('L')];
  const state: State = withButton ? { S: true } : {};
  const lights = (list: Part[]): boolean => { try { return !!settle({ steps: [{ add: list }], inputs: [], logic: () => ({}), checks: [], simulate: true } as Circuit, state).leds.D1; } catch { return false; } };
  const options: { i: number; part: Part; why: string }[] = [];
  parts.forEach((p, i) => {
    if (p.t === 'led') options.push({ i, part: { ...p, a: p.k, k: p.a }, why: t('Het lampje zit andersom: de lange poot moet naar de kant van plus.') });
    if (p.t === 'res' && !p.from.includes(':')) options.push({ i, part: { ...p, from: p.from[0] + (+p.from.slice(1) + 1) }, why: t('De stroomrem zit een rij te laag. Zo is hij niet verbonden met de rest.') });
    if (p.t === 'wire' && !p.from.startsWith('L+')) options.push({ i, part: { ...p, to: (p.to ?? '').replace('L-', 'L+') }, why: t('Het draadje gaat naar plus in plaats van naar min. Zo is er geen rondje.') });
    if (p.t === 'wire' && p.from.startsWith('L+')) options.push({ i, part: { ...p, from: p.from.replace('L+', 'L-') }, why: t('Het draadje komt uit de min-rij in plaats van uit de plus-rij.') });
  });
  const pick = shuffle(r, options).find((o) => lights(parts) && !lights(parts.map((p, i) => (i === o.i ? o.part : p))));
  if (!pick) return notChain(level, r);
  const broken = parts.map((p, i) => (i === pick.i ? pick.part : p));
  return { kind: 'plan', q: t('In dit bouwplan zit één fout: het lampje gaat niet branden. Tik op de stap die fout is.'), steps: broken.map(describe), wrong: pick.i, why: pick.why };
};

/* ---------- Hoe onderdelen werken ---------- */
const ohmGen: Gen = (level, r) => {
  if (level === 1) {
    const bigger = r() < 0.5;
    return mc(r, bigger ? t('Je kiest een grotere stroomrem. Wat doet de stroom?') : t('Je kiest een kleinere stroomrem. Wat doet de stroom?'), bigger ? t('Minder stroom') : t('Meer stroom'), [bigger ? t('Meer stroom') : t('Minder stroom'), t('Blijft gelijk')], t('Meer remmen geeft minder stroom, minder remmen meer.'));
  }
  const v = [3, 5, 9, 12][Math.floor(r() * 4)], rr = [100, 220, 470, 1000, 10000][Math.floor(r() * 5)], ma = (v / rr) * 1000;
  const fmt = (x: number) => (x >= 10 ? String(Math.round(x)) : (Math.round(x * 10) / 10).toString().replace('.', lang === 'en' ? '.' : ',')) + ' mA';
  return mc(r, f(t('{v} volt en een stroomrem van {r} ohm. Hoeveel stroom loopt er, ongeveer?'), { v, r: rr }), fmt(ma), [fmt(ma * 10), fmt(ma / 10), fmt(ma * 2)], f(t('Stroom = spanning / weerstand: {v} / {r} = {a} ampère, dat is {m}.'), { v, r: rr, a: (v / rr).toFixed(4).replace('.', lang === 'en' ? '.' : ','), m: fmt(ma) }));
};
const MATERIALS: [string, 0 | 1 | 2][] = [[t('koper'), 0], [t('zilver'), 0], [t('aluminium'), 0], [t('ijzer'), 0], [t('plastic'), 1], [t('rubber'), 1], [t('glas'), 1], [t('hout'), 1], [t('silicium'), 2]];
const matGen: Gen = (_l, r) => {
  const [m, kind] = MATERIALS[Math.floor(r() * MATERIALS.length)], names = [t('Geleider'), t('Isolator'), t('Halfgeleider')];
  return mc(r, f(t('Wat is {m}?'), { m }), names[kind], names.filter((_, i) => i !== kind), [t('Metalen hebben losse elektronen: geleiders.'), t('Hier zitten de elektronen vast: een isolator.'), t('Silicium geleidt alleen als jij dat regelt: een halfgeleider.')][kind]);
};
const NP: [string, 'N' | 'P'][] = [[t('Er zitten losse elektronen extra in.'), 'N'], [t('Er ontbreken elektronen: er zijn gaten.'), 'P'], [t('Genoemd naar de negatieve lading van elektronen.'), 'N'], [t('Genoemd naar positief, omdat er elektronen ontbreken.'), 'P'], [t('Aan deze kant zit de anode van een diode.'), 'P'], [t('Aan deze kant zit de kathode van een diode.'), 'N'], [t('Het dunne middelste laagje van een NPN-transistor.'), 'P']];
const npGen: Gen = (_l, r) => {
  const [text, k] = NP[Math.floor(r() * NP.length)];
  return mc(r, f(t('N of P? {s}'), { s: text }), k, [k === 'N' ? 'P' : 'N'], k === 'N' ? t('N: extra elektronen, negatief.') : t('P: gaten, positief.'));
};
const diodeGen: Gen = (level, r) => {
  if (level === 1) {
    const kat = r() < 0.5;
    return mc(r, kat ? t('Welke poot van een lampje is de kathode?') : t('Welke poot van een lampje is de anode?'), kat ? t('De korte poot') : t('De lange poot'), [kat ? t('De lange poot') : t('De korte poot'), t('Dat maakt niet uit')], t('Lang is anode (plus), kort is kathode (min).'));
  }
  const longPlus = r() < 0.5, two = level === 3 && r() < 0.5;
  if (two) {
    const second = r() < 0.5, lit = longPlus && second;
    return mc(r, f(t('Twee lampjes achter elkaar. Bij het eerste gaat de lange poot naar {a}, bij het tweede {b}. Branden ze?'), { a: longPlus ? t('plus') : t('min'), b: second ? t('ook naar plus') : t('naar min') }), lit ? t('Ja') : t('Nee'), [lit ? t('Nee') : t('Ja')], t('Achter elkaar moeten ze allebei goed om staan, anders houdt één muurtje alles tegen.'));
  }
  return mc(r, f(t('De lange poot van het lampje zit aan de kant van {s}. Brandt het?'), { s: longPlus ? t('plus') : t('min') }), longPlus ? t('Ja') : t('Nee'), [longPlus ? t('Nee') : t('Ja')], longPlus ? t('Plus aan de anode: het muurtje wordt dun.') : t('Plus aan de kathode: het muurtje houdt de stroom tegen.'));
};
const transGen: Gen = (level, r) => {
  if (level === 1) {
    const on = r() < 0.5;
    return mc(r, on ? t('Er gaat een klein stroompje in de basis. Wat doet het lampje aan de collector?') : t('Er gaat geen stroompje in de basis. Wat doet het lampje aan de collector?'), on ? t('Het brandt') : t('Het is uit'), [on ? t('Het is uit') : t('Het brandt')], on ? t('Een stroompje in de basis opent het deurtje.') : t('Zonder stroompje blijft het deurtje dicht.'));
  }
  const Q: [string, string][] = [[t('Welk pootje zit aan het dunne P-laagje?'), 'basis'], [t('Via welk pootje komt de grote stroom binnen, van het lampje?'), 'collector'], [t('Via welk pootje gaat de stroom naar min?'), 'emitter'], [t('Welk pootje zit in het midden bij de BC547?'), 'basis']];
  const [q, a] = Q[Math.floor(r() * Q.length)], names: Record<string, string> = { basis: t('De basis'), collector: t('De collector'), emitter: t('De emitter') };
  return mc(r, q, names[a], Object.keys(names).filter((k) => k !== a).map((k) => names[k]), t('Collector en emitter zitten aan de N-kanten, de basis aan het dunne P-laagje.'));
};

/** Welke opgaven bij welke module horen. Ze worden om de beurt gekozen, met toeval. */
export const GENERATORS: Record<string, Gen[]> = {
  'stroom-en-spanning': [ohmGen],
  geleiders: [matGen],
  'n-en-p': [npGen],
  'diode-en-led': [diodeGen],
  'de-transistor': [transGen],
  'aan-en-uit': [switches, readBits],
  niet: [notChain, gateOut(['NOT'])],
  en: [gateOut(['AND']), series, planFault],
  of: [gateOut(['OR']), series],
  nen: [gateOut(['NAND'])],
  'meer-poorten': [gateOut(['NAND', 'NOR', 'XOR', 'AND', 'OR']), whichGate(['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'])],
  'binair-tellen': [readBits, makeBits, bitsMc, maxNumber],
  'het-emmertje': [bucket],
  'binair-optellen': [addMc, carries],
  aftrekken: [flipB],
  flipflop: [latchSeq],
  'lekkend-geheugen': [leakGen],
  'poorten-uit-poorten': [nandXor, gateOut(['NAND', 'NOR', 'AND', 'OR'])],
  'een-neuron': [neuronGen],
  schuifregister: [shiftGen],
  'register-en-teller': [counterAfter, dSeq],
  rekenblok: [aluMc],
  'de-processor': [program, counterAfter],
  'de-lichtsensor': [transGen],
  anders: [gateOut(['XOR']), whichGate(['XOR', 'AND', 'OR', 'XNOR'])],
  'halve-opteller': [gateOut(['XOR', 'AND']), addMc],
  'hele-opteller': [addMc, carries],
  cijferschermpje: [readBits, makeBits],
  'tot-255': [maxNumber, readBits, makeBits],
  'kijken-op-de-tik': [dSeq],
  'de-accumulator': [addMc, counterAfter],
  'keer-is-vaak-optellen': [addMc, counterAfter],
  'delen-is-vaak-aftrekken': [aluMc, flipB],
  'van-bits-naar-cijfers': [readBits, bitsMc],
  'een-opdracht-onthouden': [aluMc, program],
  'laatjes-met-nummers': [readBits, makeBits, maxNumber],
  'de-vinger-die-aanwijst': [counterAfter, readBits],
  'opdracht-voor-opdracht': [program, readBits],
  'een-getal-als-opdracht': [program, readBits, makeBits],
  'het-rekenhart-van-de-computer': [addMc, aluMc, flipB],
  'herhalen-en-beslissen': [program, counterAfter],
  'keer-zonder-keer': [addMc, program],
  'geheugen-zonder-stroom': [keepGen],
  'toetsen-worden-getallen': [keysGen],
  'letters-zijn-getallen': [asciiGen],
  'beslissen-op-nul': [zeroGen, program],
};

type Choice = Extract<Exercise, { kind: 'mc' }>;
/** Twee echte situaties maken vier combinaties als een afzonderlijke situatie maar twee of drie
 * mogelijke uitkomsten heeft. Geen verzonnen toestanden, getallen of opvulantwoorden. */
function pairCases(first: Choice, second: Choice, r: () => number): Exercise {
  const a = first.opts[first.a], b = second.opts[second.a];
  const format = (x: string, y: string) => '1: ' + x + ' · 2: ' + y;
  const options = first.opts.flatMap(x => second.opts.map(y => format(x, y)));
  const right = format(a, b);
  const instruction = lang === 'en' ? 'Choose the answer to both situations.' : 'Kies het antwoord voor beide situaties.';
  const result = mc(r, instruction, right, shuffle(r, options.filter(x => x !== right)), format(first.why, second.why)) as Choice;
  return { ...result, cases: [{ q: first.q, fig: first.fig }, { q: second.q, fig: second.fig }] };
}

export function makeExercise(slug: string, level: number, seed: number): Exercise {
  const list = GENERATORS[slug] ?? GENERATORS['aan-en-uit'], r = rng(seed * 7 + level * 101 + slug.length);
  const at = Math.max(1, Math.min(3, level)), generate = list[Math.floor(r() * list.length)], exercise = generate(at, r);
  if (exercise.kind !== 'mc' || exercise.opts.length >= 4) return exercise;
  for (let i = 0; i < 64; i++) {
    const second = generate(at, r);
    if (second.kind === 'mc' && second.q !== exercise.q && exercise.opts.length * second.opts.length >= 4) return pairCases(exercise, second, r);
  }
  // Bij een toekomstige generator met maar één situatie houden we wel vier geldige antwoorden.
  return readBits(at, r);
}

/** Het juiste antwoord van een opgave, voor de tests en om na te kijken. */
export function rightAnswer(e: Exercise): string {
  switch (e.kind) {
    case 'mc': return e.opts[e.a];
    case 'table': return truthTable(e.gate).map((x) => +x.out).join('');
    case 'tobits': return b2(toBits(e.n, e.width));
    case 'number': return String(e.answer);
    case 'plan': return String(e.wrong);
  }
}
