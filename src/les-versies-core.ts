/**
 * Versiebeheer van de lessen (keuze Rene, 26 dec 2026): elke les heeft een eigen versienummer, een datum en per versie wat er veranderde.
 * - src/content/les-versies.json: per les alle versies, voor het scherm #versies-<les> (src/les-versies.ts).
 * - scripts/versies/stand.json: per les een vingerafdruk van elk deel, om bij de volgende publicatie mee te vergelijken.
 * De workflow Publiceren werkt beide bij (scripts/les-versies.mjs). Pas ze nooit met de hand aan.
 * Geen DOM.
 */

/** Een uitlegscherm: titel in twee talen, en vingerafdrukken van de gewone tekst, de aanvullingen en de tekening. */
export type Scherm = [kop: string, kopEn: string, tekst: string, vak: string, beeld: string];
/** De andere delen van een les, met per deel één vingerafdruk. */
export const DELEN = ['doel', 'stappen', 'bouwplan', 'proef', 'maak', 'slot', 'hulp', 'kern'] as const;
export type Deel = (typeof DELEN)[number];
export interface LesStand { naam: string; schermen: Scherm[]; delen: Partial<Record<Deel, string>>; vragen: string[]; engels: string }
export type Stand = Record<string, LesStand>;

/** Eén soort wijziging: de code, met hoeveel het er zijn, of de titels van de schermen (Nederlands, Engels). */
export type Wijziging = [soort: Soort, wat?: number | [string, string][]];
export type Soort = 'begin' | 'nieuw' | 'titel' | 'volgorde' | 'scherm-bij' | 'scherm-weg' | 'uitleg' | 'vak' | 'beeld' | 'vraag-bij' | 'vraag-weg' | 'vraag' | 'engels' | Deel;
/** Eén versie van een les: de versie van Schakel waarin hij uitkwam, de datum en wat er veranderde. De nieuwste staat vooraan. */
export type LesVersie = [schakel: string, datum: string, wat: Wijziging[]];
export type LesVersies = Record<string, LesVersie[]>;

/** Tot en met zoveel schermen staan ze met hun titel in de lijst, daarboven alleen het aantal. */
const MET_TITEL = 3;
const noem = (soort: Soort, lijst: Scherm[]): Wijziging[] => (lijst.length ? [[soort, lijst.length > MET_TITEL ? lijst.length : lijst.map((s): [string, string] => [s[0], s[1]])]] : []);

/** Wat er tussen twee standen van een les veranderde. Leeg als de les gelijk bleef. */
export function vergelijk(oud: LesStand, nu: LesStand): Wijziging[] {
  const uit: Wijziging[] = [];
  if (oud.naam !== nu.naam) uit.push(['titel']);
  /* Hetzelfde scherm: eerst op titel, dan op tekst (de titel is veranderd), en anders op dezelfde plek als er evenveel over zijn. */
  const paar = new Map<Scherm, Scherm>(), vrij = new Set(oud.schermen);
  const koppel = (gelijk: (a: Scherm, b: Scherm) => boolean): void => {
    for (const s of nu.schermen) {
      if (paar.has(s)) continue;
      const o = [...vrij].find((x) => gelijk(x, s));
      if (o) { paar.set(s, o); vrij.delete(o); }
    }
  };
  koppel((a, b) => a[0] === b[0] && a[2] === b[2]);
  koppel((a, b) => a[0] === b[0]);
  koppel((a, b) => a[2] === b[2]);
  if (oud.schermen.length === nu.schermen.length) koppel((a, b) => oud.schermen.indexOf(a) === nu.schermen.indexOf(b));
  uit.push(...noem('scherm-bij', nu.schermen.filter((s) => !paar.has(s))));
  if (vrij.size) uit.push(['scherm-weg', vrij.size]);
  const plek = nu.schermen.flatMap((s) => { const o = paar.get(s); return o ? [oud.schermen.indexOf(o)] : []; });
  if (plek.some((n, i) => i > 0 && n < plek[i - 1])) uit.push(['volgorde']);
  const anders = (test: (o: Scherm, s: Scherm) => boolean): Scherm[] => nu.schermen.filter((s) => { const o = paar.get(s); return !!o && test(o, s); });
  uit.push(...noem('uitleg', anders((o, s) => o[0] !== s[0] || o[2] !== s[2])));
  uit.push(...noem('vak', anders((o, s) => o[3] !== s[3])));
  uit.push(...noem('beeld', anders((o, s) => o[4] !== s[4])));
  for (const d of DELEN) if (oud.delen[d] !== nu.delen[d]) uit.push([d]);
  const erbij = nu.vragen.filter((v) => !oud.vragen.includes(v)).length, weg = oud.vragen.filter((v) => !nu.vragen.includes(v)).length, verschil = nu.vragen.length - oud.vragen.length;
  const herzien = Math.min(erbij, weg);
  if (verschil > 0) uit.push(['vraag-bij', verschil]);
  if (verschil < 0) uit.push(['vraag-weg', -verschil]);
  if (herzien) uit.push(['vraag', herzien]);
  if (!uit.length && oud.engels !== nu.engels) uit.push(['engels']);
  return uit;
}

/** De geschiedenis na een nieuwe versie van Schakel. Een les die gelijk bleef, krijgt geen nieuwe versie; een les die weg is, verdwijnt. */
export function werkBij(versies: LesVersies, oud: Stand | null, nu: Stand, schakel: string, datum: string): LesVersies {
  const uit: LesVersies = {};
  for (const slug of Object.keys(nu).sort()) {
    const al = versies[slug] ?? [];
    const wat: Wijziging[] = !oud ? [['begin']] : !oud[slug] || !al.length ? [['nieuw']] : vergelijk(oud[slug], nu[slug]);
    uit[slug] = wat.length ? [[schakel, datum, wat], ...al] : al;
  }
  return uit;
}

/** JSON met één les per regel, op volgorde van naam, zodat git laat zien welke lessen veranderden. */
export const perRegel = (x: object): string => '{\n' + Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n}\n';
