/**
 * Bouwopdrachten voor het vrije proefbord: de uitdagingen van het pad Computer bouwen.
 * Er is geen stappenplan. Je bouwt zelf, en Schakel rekent na of de schakeling doet wat de opdracht vraagt.
 * Knoppen en lampjes tellen in de volgorde waarin je ze neerzet: de eerste knop is A, het eerste lampje is lampje 1.
 * Geen scherm hier, zodat de tests elke opdracht kunnen narekenen met een voorbeeldoplossing.
 */
import { flowPaths, settle, type Leds, type Mem, type Part, type State } from './core.ts';
import { t } from './i18n.ts';
import { BASE, proefbordCircuit } from './proefbord-core.ts';

export interface Sim {
  parts: Part[]; buttons: string[]; leds: string[];
  run: (st: State, mem?: Mem) => { leds: Leds; mem: Mem } | null;
  /** Gaat de stroom naar elk brandend lampje door een stroomrem of een blokje? */
  braked: (st: State, leds: Leds) => boolean;
}
export interface BoardGoal {
  key: string; title: string; hint: string;
  /** computer: een opdracht met blokjes, uit de hoofdstukken over rekenen en onthouden. */
  level: 'basis' | 'computer';
  check: (s: Sim) => boolean;
}

/** De rekenkant van het vrije bord voor een rij onderdelen (zonder de vaste voeding onderaan). */
export function boardSim(parts: Part[]): Sim {
  const own = parts.filter((p) => p.t !== 'power' && !BASE.includes(p));
  const circuit = proefbordCircuit(own);
  const ids = (kind: 'btn' | 'led') => own.filter((p) => p.t === kind).map((p) => (p as { id: string }).id);
  return {
    parts: own, buttons: ids('btn'), leds: ids('led'),
    run: (st, mem = {}) => { try { return settle(circuit, st, mem); } catch { return null; } },
    braked: (st, leds) => flowPaths(circuit, st, leds).every((p) => p.steps.some((x) => x.part?.t === 'res' || x.part?.t === 'chip')),
  };
}

const combos = (buttons: string[]): State[] => Array.from({ length: 1 << buttons.length }, (_, m) => Object.fromEntries(buttons.map((b, i) => [b, !!(m & (1 << i))])));

/** Een opdracht als tabel: voor elke stand van de eerste knoppen moeten de eerste lampjes precies dit doen. */
const spec = (nb: number, nl: number, want: (b: boolean[]) => boolean[]) => (s: Sim): boolean =>
  s.buttons.length >= nb && s.leds.length >= nl && combos(s.buttons.slice(0, nb)).every((st) => {
    const o = s.run(st)?.leds;
    if (!o) return false;
    const w = want(s.buttons.slice(0, nb).map((k) => !!st[k]));
    return w.every((v, i) => !!o[s.leds[i]] === v) && s.braked(st, o);
  });

/**
 * Een opdracht met geheugen: een reeks drukken, na elke stap hoort lampje 1 aan (true), uit (false) of maakt het niet uit (null).
 * Elke stap noemt de knoppen (0 is A) die dan ingedrukt zijn.
 */
const sequence = (nb: number, steps: [number[], boolean | null][]) => (s: Sim): boolean => {
  if (s.buttons.length < nb || !s.leds.length) return false;
  let mem: Mem = {};
  for (const [down, want] of steps) {
    const st = Object.fromEntries(s.buttons.slice(0, nb).map((b, i) => [b, down.includes(i)]));
    const r = s.run(st, mem);
    if (!r) return false;
    mem = r.mem;
    if (want !== null && (!!r.leds[s.leds[0]] !== want || !s.braked(st, r.leds))) return false;
  }
  return true;
};

/** De opdrachten in vaste volgorde: de route #proefbord-<n> wijst naar de n-de. Zet nieuwe opdrachten daarom achteraan. */
export function boardGoals(): BoardGoal[] {
  return [
    { key: 'lampje', level: 'basis', title: t('Laat een lampje branden'), hint: t('Plus, een stroomrem, een lampje met de lange poot naar plus, en terug naar min.'), check: (s) => { const o = s.run({})?.leds; return !!o && s.leds.some((l) => o[l]) && s.braked({}, o); } },
    { key: 'knop', level: 'basis', title: t('Een lampje met een knop'), hint: t('Het lampje brandt alleen zolang je de knop indrukt.'), check: spec(1, 1, (b) => [b[0]]) },
    { key: 'omkeerder', level: 'basis', title: t('De omkeerder'), hint: t('Het lampje brandt, en gaat uit als je drukt. Gebruik een stroomdeurtje.'), check: spec(1, 1, (b) => [!b[0]]) },
    { key: 'slot', level: 'basis', title: t('Het geheime slot'), hint: t('Twee knoppen. Het lampje brandt alleen als je ze allebei indrukt.'), check: spec(2, 1, (b) => [b[0] && b[1]]) },
    { key: 'slot-drie', level: 'basis', title: t('Slot met drie knoppen'), hint: t('Het lampje brandt alleen als alle drie de knoppen zijn ingedrukt. Tip: drie knoppen achter elkaar, of twee EN-poorten.'), check: spec(3, 1, (b) => [b[0] && b[1] && b[2]]) },
    { key: 'deurbel', level: 'basis', title: t('Deurbel met twee knoppen'), hint: t('Welke knop je ook indrukt, het lampje brandt. Tip: twee knoppen naast elkaar.'), check: spec(2, 1, (b) => [b[0] || b[1]]) },
    { key: 'alarm', level: 'computer', title: t('Alarm met drie ramen'), hint: t('Het lampje brandt, behalve als alle drie de knoppen zijn ingedrukt. Tip: een 74HC00, of drie stroomdeurtjes.'), check: spec(3, 1, (b) => [!(b[0] && b[1] && b[2])]) },
    { key: 'traplamp', level: 'computer', title: t('Traplamp met drie knoppen'), hint: t('Elke knop zet het lampje om. Tip: twee ANDERS-poorten (XOR) van de 74HC86 achter elkaar.'), check: spec(3, 1, (b) => [b[0] !== b[1] !== b[2]]) },
    { key: 'twee-lampjes', level: 'basis', title: t('Twee lampjes, één knop'), hint: t('Lampje 1 brandt als de knop los is, lampje 2 als je drukt. Tip: een omkeerder voor lampje 1.'), check: spec(1, 2, (b) => [!b[0], b[0]]) },
    { key: 'a-niet-b', level: 'computer', title: t('Alleen A, niet B'), hint: t('Het lampje brandt als je A indrukt, maar niet als B ook is ingedrukt.'), check: spec(2, 1, (b) => [b[0] && !b[1]]) },
    { key: 'optellen', level: 'computer', title: t('Tel twee knoppen op'), hint: t('Twee knoppen, twee lampjes. Lampje 1 is één waard, lampje 2 is twee. Druk je één knop, dan brandt lampje 1; druk je beide, dan alleen lampje 2. Tip: een 74HC86 en een 74HC08.'), check: spec(2, 2, (b) => [b[0] !== b[1], b[0] && b[1]]) },
    { key: 'gelijk', level: 'computer', title: t('Zijn ze gelijk?'), hint: t('Het lampje brandt als beide knoppen hetzelfde doen: allebei los of allebei ingedrukt. Tip: een ANDERS-poort (XOR) zegt het omgekeerde, en een ANDERS-poort met één ingang op plus keert om.'), check: spec(2, 1, (b) => [b[0] === b[1]]) },
    { key: 'kiezer', level: 'computer', title: t('De kiezer'), hint: t('Drie knoppen. Knop C kiest: los laat het lampje knop A volgen, ingedrukt volgt het knop B. Zo kiest een computer welk getal op de bus komt. Tip: de 74HC157.'), check: spec(3, 1, (b) => [b[2] ? b[1] : b[0]]) },
    { key: 'onthoud', level: 'computer', title: t('Onthoud één bit'), hint: t('Knop A zet het lampje aan, knop B zet het uit. Na het loslaten blijft het lampje zoals het was. Tip: twee NEN-poorten (NAND) die naar elkaar luisteren.'),
      check: sequence(2, [[[1], false], [[], false], [[0], true], [[], true], [[], true], [[1], false], [[], false], [[0], true], [[], true]]) },
  ];
}

export const goalSlug = (g: Pick<BoardGoal, 'key'>): string => 'bouwopdracht-' + g.key;
