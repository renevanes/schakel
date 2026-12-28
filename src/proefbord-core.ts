/**
 * De rekenkant van het proefbord, zonder scherm. Draait ook in de tests.
 * Hier staat hoe je een onderdeel verschuift en draait, wat er mis is aan een schakeling (en waarom),
 * en hoe ver je bent met het nabouwen van een les.
 */
import { CHIPS, PWR, W, allParts, buildNets, flowPaths, hidden, onBoard, parseHole, settle, terminals, type Circuit, type Hole, type Leds, type Mem, type Part, type State } from './core.ts';
import { lang, t } from './i18n.ts';
import { chipShortOf } from './content/chips.ts';

/** De voeding zit er al op, en plus en min zijn links en rechts onderaan verbonden. */
export const BASE: Part[] = [PWR('L'), W('L+:30', 'R+:30'), W('L-:29', 'R-:29')];

/** Kan deze les op het proefbord? Lessen met een schakeling die de simulatie kan narekenen. */
export const onProefbord = (L: Circuit): boolean => !!L.simulate && !L.tour && L.steps.length > 0;

export function proefbordCircuit(list: Part[]): Circuit {
  return { steps: [{ add: [...BASE, ...list] }], inputs: [], logic: () => ({}), checks: [], simulate: true };
}

/* ---------- Gaatjes en verschuiven ---------- */

/** Alle kolommen van links naar rechts, ook de plus- en min-rijen aan de rand. */
export const COLS = ['L+', 'L-', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'R+', 'R-'];
/** De naam van een gaatje in de schrijfwijze van de kern: rails krijgen hun rij erbij. */
export const holeName = (col: string, row: number): string => (col.length === 2 ? col + ':' + row : col + row);
const name = (h: Hole): string => h.key;

/** Een gaatje een paar kolommen en rijen verderop. null als dat buiten het bord valt. */
export function shiftHole(h: string, dc: number, dr: number, rows = 30, db = 0): string | null {
  const p = parseHole(h), c = COLS.indexOf(p.col) + dc, r = p.row + dr;
  if (p.board + db < 1 || c < 0 || c >= COLS.length || r < 1 || r > rows) return null;
  return onBoard(p.board + db, holeName(COLS[c], r));
}

/** Schrijft de gaatjes voluit, zodat een onderdeel los van zijn buren te verschuiven is. */
export function pinned(p: Part): Part {
  switch (p.t) {
    case 'wire': { if (p.toggle) return { ...p, from: name(parseHole(p.from)) }; const [a, b] = terminals(p); return { ...p, from: name(a), to: name(b) }; }
    case 'res': { const [a, b] = terminals(p); return { ...p, from: name(a), to: name(b) }; }
    case 'ldr': { const [a, b] = terminals(p); return { ...p, from: name(a), to: name(b) }; }
    case 'led': { const [a, k] = terminals(p); return { ...p, a: name(a), k: name(k) }; }
    case 'cap': case 'buzzer': { const [a, k] = terminals(p); return { ...p, plus: name(a), min: name(k) }; }
    default: return p;
  }
}

/** Twee pootjes, met hun velden. Onderdelen met meer pootjes hebben een vaste vorm. */
const ENDS: Partial<Record<Part['t'], [string, string]>> = { wire: ['from', 'to'], res: ['from', 'to'], ldr: ['from', 'to'], led: ['a', 'k'], cap: ['plus', 'min'], buzzer: ['plus', 'min'] };
export const twoLegged = (p: Part): boolean => !!ENDS[p.t] && !(p.t === 'wire' && p.toggle);

/** Verschuift een onderdeel dc kolommen en dr rijen. null als het niet kan. */
export function movePart(part: Part, dc: number, dr: number, rows = 30, db = 0): Part | null {
  const p = pinned(part), ends = ENDS[p.t];
  if (p.t === 'power') return null;
  if (p.t === 'wire' && p.toggle) { const from = shiftHole(p.from, dc, dr, rows, db);
    const rail = (at: string) => { const h = parseHole(at); return onBoard(h.board + db, h.col + (/:\d+$/.test(at.replace(/^\d+:/, '')) ? ':' + h.row : '')); };
    if (!from || (db && [p.hi!, p.lo!].some(at => parseHole(at).board + db < 1))) return null;
    return db ? { ...p, from, hi: rail(p.hi!), lo: rail(p.lo!) } : { ...p, from }; }
  if (ends) {
    const rec = p as unknown as Record<string, string>, a = shiftHole(rec[ends[0]], dc, dr, rows, db), b = shiftHole(rec[ends[1]], dc, dr, rows, db);
    return a && b ? ({ ...p, [ends[0]]: a, [ends[1]]: b } as Part) : null;
  }
  if (p.t !== 'npn' && p.t !== 'pot' && p.t !== 'btn' && p.t !== 'chip' && p.t !== 'seg') return null;
  const board = p.board === undefined && !db ? undefined : (p.board ?? 1) + db;
  if (board !== undefined && board < 1) return null;
  if (p.t === 'npn' || p.t === 'pot') {
    const c = COLS.indexOf(p.col) + dc;
    if (c < 2 || c > 11) return null;
    return { ...p, col: COLS[c], row: p.row + dr, board };
  }
  return { ...p, row: p.row + dr, board };
}

/** Zet één pootje van een onderdeel met twee pootjes in een ander gaatje. */
export function moveEnd(part: Part, end: 0 | 1, to: string): Part | null {
  const p = pinned(part), ends = ENDS[p.t];
  if (!ends || !twoLegged(p)) return null;
  const rec = p as unknown as Record<string, string>, other = rec[ends[1 - end]];
  if (parseHole(other).key === parseHole(to).key) return null;
  return { ...p, [ends[end]]: to } as Part;
}

/** Draait een onderdeel met twee pootjes een kwartslag om zijn eerste pootje. */
export function rotatePart(part: Part, rows = 30): Part | null {
  if (!twoLegged(part)) return null;
  const p = pinned(part), [a, b] = terminals(p), dc = COLS.indexOf(b.col) - COLS.indexOf(a.col), dr = b.row - a.row;
  if (a.board !== b.board) return null;
  const to = shiftHole(name(a), -dr, dc, rows);
  return to ? moveEnd(p, 1, to) : null;
}

/** Draait een onderdeel om: het lange en het korte pootje wisselen van plek. */
export function flipPart(part: Part): Part | null {
  const p = pinned(part), ends = ENDS[p.t];
  if (!ends || !twoLegged(p)) return null;
  const rec = p as unknown as Record<string, string>;
  return { ...p, [ends[0]]: rec[ends[1]], [ends[1]]: rec[ends[0]] } as Part;
}

/** Waarom een onderdeel niet op deze plek kan, of null als het past. others zijn de onderdelen die er al zitten. */
export function placeProblem(others: Part[], part: Part, rows = 30, boards = 1): 'buiten' | 'bezet' | null {
  let holes: Hole[];
  try { holes = terminals(part); } catch { return 'buiten'; }
  if (holes.some((h) => h.row < 1 || h.row > rows || h.board > boards)) return 'buiten';
  const taken = new Set(others.filter((o) => o !== part).flatMap((o) => terminals(o).map((h) => h.key)));
  return holes.some((h) => taken.has(h.key)) ? 'bezet' : null;
}

/* ---------- Namen in gewone woorden ---------- */

export function partName(p: Part): string {
  switch (p.t) {
    case 'wire': return p.toggle ? t('ingangsdraadje ') + p.toggle : t('draadje');
    case 'res': return t('stroomrem ') + (p.ohm >= 1000 ? p.ohm / 1000 + 'k' : p.ohm);
    case 'led': return t('lampje ') + (p.label ?? p.id);
    case 'btn': return t('knop ') + p.id;
    case 'npn': return t('stroomdeurtje');
    case 'chip': return t('blokje ') + p.type + (chipShortOf(p.type, lang) ? ' (' + chipShortOf(p.type, lang) + ')' : '');
    case 'power': return t('voeding');
    case 'cap': return t('emmertje');
    case 'ldr': return t('lichtsensor');
    case 'seg': return t('cijferschermpje');
    case 'pot': return t('draaiknop');
    case 'buzzer': return t('zoemer');
  }
}
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Wat er mis is, wat er dan gebeurt en waarom ---------- */

/** fout: zo werkt het niet of gaat er iets stuk. let: het werkt, maar in het echt gaat het mis. tip: kijk hier eens naar. */
/** Soort probleem, voor het gelaagd nakijken: plaatsing, verbinding of werking. */
export type ProblemKind = 'voeding' | 'kort' | 'chip' | 'zweeft' | 'uitgang' | 'onrust' | 'rem' | 'andersom' | 'cap' | 'basis' | 'vast' | 'los';
export interface Problem { kind: ProblemKind; level: 'fout' | 'let' | 'tip'; what: string; why: string; fix: string; parts: Part[] }

const lit = (leds: Leds, id: string) => !!leds[id];

/**
 * Kijkt een schakeling na in de stand van nu. Elk probleem zegt wat er gebeurt, waarom, en hoe je het oplost.
 * parts zijn de onderdelen die erbij horen, zodat het scherm ze kan aanwijzen.
 */
export function diagnose(c: Circuit, state: State = {}, mem: Mem = {}): { leds: Leds; problems: Problem[] } {
  const parts = allParts(c), out: Problem[] = [], N = buildNets(c, state);
  const supply = parts.find((p) => p.t === 'power');
  if (!supply) return { leds: {}, problems: [{ kind: 'voeding', level: 'fout', what: t('Er zit geen voeding op het bord.'), why: t('Zonder voeding duwt niets de stroom rond, dus er gebeurt niets.'), fix: t('Zet de voeding terug.'), parts: [] }] };
  const shorted = (list: Part[]) => { const M = buildNets({ ...c, steps: [{ add: list }] }, state); return M.net('L+') === M.net('L-') || M.net('R+') === M.net('R-') || M.net('L+') === M.net('R-') || M.net('R+') === M.net('L-'); };
  if (shorted(parts)) {
    const guilty = parts.filter((p) => (p.t === 'wire' || p.t === 'btn') && !shorted(parts.filter((x) => x !== p)));
    out.push({
      kind: 'kort', level: 'fout', what: t('Kortsluiting: plus zit rechtstreeks aan min, met niets ertussen.'),
      why: t('Stroom neemt altijd de makkelijkste weg. Zonder lampje of stroomrem ertussen loopt er ineens heel veel stroom. In het echt worden de draadjes en de voeding heet, en een batterij is zo leeg.'),
      fix: guilty.length ? t('Haal het rood gekleurde onderdeel weg of zet het in een andere rij.') : t('Zoek het draadje dat van plus naar min loopt en haal het weg.'),
      parts: guilty,
    });
    return { leds: {}, problems: out };
  }
  let leds: Leds = {};
  try { leds = settle(c, state, mem).leds; } catch (e) {
    const m = (e as Error).message, id = /^(\S+)/.exec(m)?.[1] ?? '', chip = parts.find((p) => p.t === 'chip' && p.id === id), pin = /pin (\d+)/.exec(m)?.[1];
    const which = chip ? partName(chip) : t('een blokje');
    if (m.includes('heeft geen voeding') && chip?.t === 'chip') {
      const def = CHIPS[chip.type];
      out.push({ kind: 'chip', level: 'fout', what: cap(which) + t(' heeft geen stroom.'), why: t('Een blokje werkt alleen als het zelf ook stroom krijgt. Zonder stroom doen de poortjes binnenin niets, en de uitgangen geven geen signaal.'), fix: t('Verbind pootje ') + def.vcc + t(' met plus en pootje ') + def.gnd + t(' met min. Pootje 1 zit bij het kuiltje.'), parts: [chip] });
    } else if (m.includes('zweeft')) out.push({ kind: 'zweeft', level: 'fout', what: t('Pootje ') + pin + t(' van ') + which + t(' hangt los.'), why: t('Een blokje kijkt bij elke ingang of daar plus of min op staat. Hangt een ingang los, dan weet het niet wat het moet doen. In het echt gaat een lampje dan soms aan en soms uit, bijvoorbeeld als je je hand in de buurt houdt.'), fix: t('Verbind pootje ') + pin + t(' met plus, met min, met een knop of met een andere uitgang.'), parts: chip ? [chip] : [] });
    else if (m.includes('Twee uitgangen')) out.push({ kind: 'uitgang', level: 'fout', what: t('Twee uitgangen zitten aan elkaar vast.'), why: t('Een uitgang duwt plus of min naar buiten. Zegt de ene plus en de andere min, dan vechten ze tegen elkaar. In het echt worden de blokjes daar warm van.'), fix: t('Haal het draadje weg tussen de twee uitgangen. Een uitgang mag naar een ingang, niet naar een andere uitgang.'), parts: parts.filter((p) => p.t === 'chip') });
    else out.push({ kind: 'onrust', level: 'fout', what: t('Deze schakeling komt niet tot rust.'), why: t('Een uitgang loopt in een rondje terug naar zijn eigen ingang en zet zichzelf steeds om. Dan knippert alles heel snel en weet je niet wat je ziet.'), fix: t('Kijk of er een draadje van een uitgang terug naar de ingang van hetzelfde poortje loopt.'), parts: [] });
    return { leds: {}, problems: out };
  }
  const side = (supply as Extract<Part, { t: 'power' }>).side, plus = N.net(side + '+'), min = N.net(side + '-');
  /* Een lampje dat brandt zonder stroomrem gaat stuk. */
  for (const p of flowPaths(c, state, leds)) {
    if (p.steps.some((s) => s.part?.t === 'res' || s.part?.t === 'chip' || s.part?.t === 'ldr')) continue;
    const led = parts.find((x) => (x.t === 'led' || x.t === 'seg') && (x.id === p.led || p.led.startsWith(x.id + '.')));
    if (out.some((o) => led && o.parts.includes(led))) continue;
    out.push({ kind: 'rem', level: 'let', what: cap(led ? partName(led) : t('lampje')) + t(' brandt zonder stroomrem (weerstand).'), why: t('Een lampje remt zelf bijna niets. Zonder stroomrem loopt er te veel stroom door. Op het scherm brandt het, maar in het echt is het heel fel en gaat het binnen een paar tellen stuk.'), fix: t('Zet een stroomrem van 220 tussen plus en het lampje, of tussen het lampje en min.'), parts: led ? [led] : [] });
  }
  const count = new Map<string, number>();
  for (const p of parts) for (const h of terminals(p, state)) count.set(N.find(h.net), (count.get(N.find(h.net)) ?? 0) + 1);
  for (const p of parts) {
    if (p.t === 'led' && !lit(leds, p.id)) {
      const flipped = flipPart(p)!;
      let other: Leds = {};
      try { other = settle({ ...c, steps: [{ add: parts.map((x) => (x === p ? flipped : x)) }] }, state, mem).leds; } catch { /* andersom werkt het ook niet */ }
      if (other[p.id]) { out.push({ kind: 'andersom', level: 'fout', what: cap(partName(p)) + t(' zit andersom.'), why: t('Een lampje laat stroom maar één kant op door: van het lange pootje naar het korte. Andersom houdt het de stroom tegen, zoals een deurtje dat maar één kant op opengaat.'), fix: t('Kies het lampje en tik op Omdraaien. Het lange pootje hoort aan de kant van plus.'), parts: [p] }); continue; }
    }
    if (p.t === 'cap' && p.uf >= 1) {
      const [a, k] = terminals(p).map((h) => N.find(h.net));
      if (a === min || k === plus) out.push({ kind: 'cap', level: 'fout', what: t('Het emmertje (condensator) zit andersom.'), why: t('Een groot emmertje heeft een plus-poot en een min-poot. Andersom aangesloten kan het in het echt opzwellen of zelfs knappen.'), fix: t('Draai het om: het lange pootje naar plus, de kant met de streep naar min.'), parts: [p] });
    }
    if (p.t === 'npn') {
      const [, base] = terminals(p).map((h) => N.find(h.net));
      if (base === plus) out.push({ kind: 'basis', level: 'let', what: t('De stuurpoot (basis) van het stroomdeurtje zit rechtstreeks aan plus.'), why: t('Door de middelste poot hoort maar een klein stroompje te lopen. Zonder stroomrem loopt daar veel te veel stroom en wordt het stroomdeurtje in het echt heet.'), fix: t('Zet een stroomrem van 10k tussen plus en de middelste poot.'), parts: [p] });
    }
    if (twoLegged(p) && p.t !== 'wire') {
      const [a, b] = terminals(p);
      if (N.find(a.net) === N.find(b.net)) { out.push({ kind: 'vast', level: 'fout', what: cap(partName(p)) + t(' doet niets: beide pootjes zitten aan elkaar vast.'), why: a.net === b.net ? t('Gaatjes in dezelfde rij zitten onder het bord aan elkaar vast. De stroom gaat dan om het onderdeel heen, alsof het er niet zit.') : t('Een draadje verbindt de twee pootjes. De stroom neemt die makkelijke weg en gaat om het onderdeel heen.'), fix: t('Zet de pootjes in twee verschillende rijen.'), parts: [p] }); continue; }
      const loose = [a, b].find((h) => !h.rail && (count.get(N.find(h.net)) ?? 0) < 2 && N.find(h.net) !== plus && N.find(h.net) !== min);
      if (loose) out.push({ kind: 'los', level: 'tip', what: t('Een pootje van ') + partName(p) + t(' zit in rij ') + loose.row + t(', maar daar zit verder niets aan vast.'), why: t('Stroom loopt alleen in een rondje: van plus, door je onderdelen, terug naar min. Een pootje dat nergens aan vastzit is een doodlopende weg.'), fix: t('Verbind rij ') + loose.row + t(' met een draadje of een ander onderdeel.'), parts: [p] });
    }
  }
  return { leds, problems: out };
}

/** Wat er nu gebeurt, per lampje: welke weg de stroom neemt, of waarom het uit is. */
export function explain(c: Circuit, state: State, leds: Leds, problems: Problem[]): { id: string; on: boolean; text: string }[] {
  const parts = allParts(c), paths = flowPaths(c, state, leds);
  return parts.filter((p): p is Extract<Part, { t: 'led' }> => p.t === 'led').map((p) => {
    const path = paths.find((x) => x.led === p.id);
    if (lit(leds, p.id) && path) {
      const seen: string[] = [];
      for (const s of path.steps) if (s.part && s.part !== p && s.part.t !== 'power' && s.part.t !== 'wire') { const n = partName(s.part); if (seen[seen.length - 1] !== n) seen.push(n); }
      return { id: p.id, on: true, text: cap(partName(p)) + t(' brandt. De stroom loopt van plus') + seen.map((n) => t(' via ') + n).join('') + t(' naar min.') };
    }
    if (lit(leds, p.id)) return { id: p.id, on: true, text: cap(partName(p)) + t(' brandt: een blokje zet er stroom op.') };
    const own = problems.find((x) => x.parts.includes(p));
    if (own) return { id: p.id, on: false, text: cap(partName(p)) + t(' is uit. ') + own.what };
    return { id: p.id, on: false, text: cap(partName(p)) + t(' is uit: er is nu geen rondje van plus, door het lampje, naar min.') + (parts.some((x) => x.t === 'btn') ? t(' Misschien moet je een knop indrukken.') : '') };
  });
}

/* ---------- Een les nabouwen ---------- */

/** Wat een onderdeel elektrisch is: soort, waarde en de strips waar de pootjes in zitten. Zo telt b5 net zo goed als a5. */
export function signature(p: Part): string {
  const nets = (q: Part) => terminals(q).map((h) => h.net);
  switch (p.t) {
    case 'wire': return p.toggle ? 'tg:' + p.toggle + ':' + parseHole(p.from).net : 'w:' + nets(p).sort().join('|');
    case 'res': return 'r' + p.ohm + ':' + nets(p).sort().join('|');
    case 'ldr': return 'ldr:' + nets(p).sort().join('|');
    case 'led': return 'led:' + nets(p).join('|');
    case 'cap': return 'cap' + p.uf + ':' + nets(p).join('|');
    case 'btn': return 'btn:' + (p.board ?? 1) + ':' + p.row;
    case 'chip': return 'chip:' + p.type + ':' + (p.board ?? 1) + ':' + p.row;
    case 'seg': return 'seg:' + (p.board ?? 1) + ':' + p.row;
    case 'npn': return 'npn:' + nets(p).join('|');
    case 'power': return 'power:' + p.side;
    case 'pot': return 'pot:' + nets(p).join('|');
    case 'buzzer': return 'buzzer:' + nets(p).join('|');
  }
}

/** Welke onderdelen uit de les nog ontbreken. extra zijn de geplaatste onderdelen die nergens in de les passen. */
export function buildProgress(steps: { add: Part[] }[], placed: Part[]): { missing: Part[][]; extra: Part[] } {
  const free = new Map<string, Part[]>();
  for (const p of placed) { const k = signature(p); free.set(k, [...(free.get(k) ?? []), p]); }
  const missing = steps.map((s) => s.add.filter((p) => { const list = free.get(signature(p)); if (list?.length) { list.shift(); return false; } return true; }));
  return { missing, extra: [...free.values()].flat() };
}

/** De eerdere schakeling voor lessen die beginnen met onderdelen weghalen. */
export function inheritedParts(steps: { add: Part[]; kept?: boolean; remove?: Part[] }[]): Part[] {
  return steps[0]?.kept ? [...steps[0].add, ...(steps[0].remove ?? [])].map(pinned) : [];
}

/** Verwijderen gaat over de oorspronkelijke onderdelen, niet over een nieuw onderdeel elders op dezelfde rij. */
export function partsStillToRemove(step: { remove?: Part[] }, placed: Part[]): Part[] {
  const keys = new Set((step.remove ?? []).map(p => JSON.stringify(pinned(p))));
  return placed.filter(p => keys.has(JSON.stringify(pinned(p))));
}

/** Zet alleen ontbrekende onderdelen uit voorafgaande stappen op hun voorbeeldplek. */
export function addPreviousSteps(lesson: Circuit, placed: Part[], step: number): Part[] | null {
  const next = [...placed];
  for (const want of buildProgress(lesson.steps, placed).missing.slice(0, step).flat()) {
    const part = pinned(want);
    if (placeProblem(next, part, lesson.rows, lesson.boards)) return null;
    next.push(part);
  }
  return next;
}

/** Hoe een onderdeel afwijkt van de plek in de les, in gewone woorden. null als er niets op lijkt. */
export function offBy(p: Part, want: Part): string | null {
  if (p.t !== want.t) return null;
  if ((p.t === 'res' && want.t === 'res' && p.ohm !== want.ohm) || (p.t === 'chip' && want.t === 'chip' && p.type !== want.type)) return null;
  if (p.t === 'led' || p.t === 'cap' || p.t === 'buzzer') { const f = flipPart(p); if (f && signature(f) === signature(want)) return t('zit andersom'); }
  const a = terminals(pinned(p)), b = terminals(pinned(want));
  const dr = b[0].row - a[0].row;
  if (dr && a.every((h, i) => b[i] && b[i].board === h.board && b[i].row - h.row === dr)) return dr > 0 ? (dr === 1 ? t('zit één rij te hoog') : t('zit ') + dr + t(' rijen te hoog')) : dr === -1 ? t('zit één rij te laag') : t('zit ') + -dr + t(' rijen te laag');
  return null;
}

/** Alle standen waarin een les wordt nagekeken, zoals checkCircuit dat ook doet. */
export function lessonRuns(c: Circuit): State[] {
  if (c.sequence) return c.sequence;
  if (c.cases) return c.cases;
  const ids = c.inputs.map((i) => i.id);
  if (ids.length > 12) return [{}];
  return Array.from({ length: 1 << ids.length }, (_, m) => Object.fromEntries(ids.map((id, i) => [id, !!(m & (1 << i))])));
}

/**
 * Doet jouw versie nog wat de les vraagt? Rekent elke stand na en vergelijkt de lampjes met de les.
 * Geeft per lampje de eerste stand waarin het anders is, in gewone woorden.
 */
export function compareLesson(lesson: Omit<Circuit, 'inputs'> & { inputs: { id: string; label?: string }[] }, parts: Part[]): string[] {
  const mine: Circuit = { ...lesson, steps: [{ add: parts }] } as Circuit, out: string[] = [], seen = new Set<string>();
  let mem: Mem = {}, prev: Leds = {}, was: State = {};
  const runs = lessonRuns(lesson);
  runs.forEach((st, n) => {
    const want = lesson.sequence ? lesson.logic(st, prev, was) : lesson.logic(st);
    let got: Leds | null = null;
    try { const r = settle(mine, st, lesson.sequence ? mem : {}); mem = r.mem; got = r.leds; } catch { got = null; }
    prev = want; was = st;
    if (!got) { if (!seen.has('*')) { seen.add('*'); out.push(t('In sommige standen rekent de schakeling niet uit. Kijk bij de problemen hierboven.')); } return; }
    for (const k of Object.keys(want).filter((x) => !hidden(x))) {
      if (seen.has(k) || !!want[k] === !!got[k]) continue;
      seen.add(k);
      const on = lesson.inputs.filter((i) => st[i.id]).map((i) => i.label || i.id);
      const pressed = lesson.inputs.filter((i) => st[i.id]).every((i) => (i as { kind?: string }).kind === 'press');
      const when = lesson.sequence ? t('Bij stap ') + (n + 1) : on.length ? t('Als ') + on.join(t(' en ')) + (pressed ? t(' is ingedrukt') : t(' aan staat')) : t('Als niets is ingedrukt');
      const led = allParts(lesson).find((p) => p.t === 'led' && p.id === k) as Extract<Part, { t: 'led' }> | undefined, nm = led ? partName(led) : t('lampje ') + k;
      out.push(when + t(', hoort ') + nm + (want[k] ? t(' te branden, maar bij jou is het uit.') : t(' uit te zijn, maar bij jou brandt het.')));
    }
  });
  return out;
}

/* ---------- Gelaagd nakijken in een les ---------- */
/**
 * Elke soort probleem hoort bij een laag. 1 plaatsing: geldt altijd (kortsluiting, beide pootjes in één rij).
 * 2 verbinding: pas als alle onderdelen erop staan (een los pootje is tijdens het bouwen normaal).
 * 3 werking: pas vanaf de stap waarin de voeding erbij komt (stroom, lampjes, blokjes).
 */
export const LAYER: Record<ProblemKind, 1 | 2 | 3> = { kort: 1, vast: 1, los: 2, voeding: 3, chip: 3, zweeft: 3, uitgang: 3, onrust: 3, rem: 3, andersom: 3, cap: 3, basis: 3 };
type LessonStep = { add: Part[]; check?: { add?: string[]; skip?: string[] } };
/** De stap waarin de voeding erbij komt. Zonder zo'n stap staat de stroom er vanaf het begin op. */
export function powerStep(steps: LessonStep[]): number {
  const i = steps.findIndex((s) => s.add.some((p) => p.t === 'power'));
  return i < 0 ? 0 : i;
}
/** Staat de stroom al aan bij deze stap? Ook als alles erop staat. */
export function powered(steps: LessonStep[], step: number, done: boolean): boolean {
  return done || step >= powerStep(steps);
}
/** Alleen de problemen die bij deze stap aan de beurt zijn. Een stap kan met check een controle eerder aan of juist uit zetten. */
export function layered(problems: Problem[], steps: LessonStep[], step: number, done: boolean): Problem[] {
  const on = powered(steps, step, done), extra = steps[step]?.check;
  return problems.filter((p) => {
    if (extra?.skip?.includes(p.kind)) return false;
    if (extra?.add?.includes(p.kind)) return true;
    const l = LAYER[p.kind];
    return l === 1 || (l === 2 && done) || (l === 3 && on);
  });
}

/** Hoeveel van elk soort onderdeel de les nodig heeft, met dezelfde sleutels als de lijst met onderdelen. */
export function toolKey(p: Part): string {
  return p.t === 'res' ? 'res:' + p.ohm : p.t === 'chip' ? 'chip:' + p.type : p.t;
}
export function stock(lessonParts: Part[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const p of lessonParts) if (p.t !== 'power') m.set(toolKey(p), (m.get(toolKey(p)) ?? 0) + 1);
  return m;
}
