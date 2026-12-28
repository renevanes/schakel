/**
 * Het Modellenlab, werkbank Namen verzinnen: een klein taalmodel dat letter voor letter leert van je eigen woordenlijst.
 * Het rekent met het lettermodel uit ai-groei-core.ts. Van een getraind model bewaren we alleen het aantal stappen:
 * de training is elke keer precies hetzelfde, dus het model is daarmee zo weer uit te rekenen.
 */
import { PLAATSEN, letterFout, letterKansen, letterNet, letterStap, voorbeelden, type Lettermodel } from './ai-groei-core.ts';
import { isToets, naam, type Twee } from './modellenlab-basis.ts';

export interface Naam { bank: 'naam'; titel: string; woorden: string[]; /** Hoeveel letters het model terugkijkt. */ terug: number; m?: { n: number } }
export const MIN_WOORDEN = 20, MAX_WOORDEN = 200, MAX_LETTERS = 14, MAX_STAPPEN = 300, STAP = 10, WARMTE = [0.4, 0.7, 1.2];

/** Leest woorden uit een tekst: kleine letters zonder accenten, elk woord één keer. over telt wat te kort, te lang of dubbel is. */
export function leesWoorden(tekst: string): { woorden: string[]; over: number } {
  const alle = tekst.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const goed = [...new Set(alle.filter((w) => w.length >= 2 && w.length <= MAX_LETTERS))].slice(0, MAX_WOORDEN);
  return { woorden: goed, over: alle.length - goed.length };
}
export const oefenWoorden = (p: Naam): string[] => p.woorden.filter((_, i) => !isToets(i));
export const toetsWoorden = (p: Naam): string[] => p.woorden.filter((_, i) => isToets(i));

/** Het model tijdens het leren, met de fout bij het oefenen en bij de toets na elke paar stappen. */
export interface Leren { model: Lettermodel; n: number; oefen: number[][]; toets: number[][]; lijn: [n: number, oefen: number, toets: number][] }
const meet = (l: Leren): void => { l.lijn.push([l.n, letterFout(l.model, l.oefen), letterFout(l.model, l.toets)]); };
export function beginLeren(p: Naam): Leren {
  const l: Leren = { model: letterNet(p.terug), n: 0, oefen: voorbeelden(oefenWoorden(p), p.terug), toets: voorbeelden(toetsWoorden(p), p.terug), lijn: [] };
  meet(l);
  return l;
}
/** Eén leerstap; geeft false als het maximum bereikt is. */
export function leerVerder(l: Leren): boolean {
  if (l.n >= MAX_STAPPEN) return false;
  l.model = letterStap(l.model, l.oefen, STAP); l.n++;
  if (l.n % 5 === 0) meet(l);
  return l.n < MAX_STAPPEN;
}
let laatst: { sleutel: string; l: Leren } | null = null;
const sleutelVan = (p: Naam): string => p.terug + ':' + p.woorden.join(',');
export const onthoud = (p: Naam, l: Leren): void => { laatst = { sleutel: sleutelVan(p), l }; };
/** Het model zoals het bewaard is. Het laatste blijft in het geheugen, zodat een volgend scherm meteen klaarstaat. */
export function lerenVan(p: Naam): Leren {
  const sleutel = sleutelVan(p), n = p.m?.n ?? 0;
  if (laatst?.sleutel !== sleutel || laatst.l.n !== n) { const l = beginLeren(p); while (l.n < n) leerVerder(l); onthoud(p, l); }
  return laatst!.l;
}
/** Na welke stap de fout op nieuwe woorden het kleinst was. */
export const besteStap = (l: Leren): number => l.lijn.reduce((a, b) => (b[2] < a[2] ? b : a))[0];

/** Hoeveel kans het model gemiddeld geeft aan de goede volgende letter, als deel van 1. gok: alle letters even waarschijnlijk. */
export interface Uitslag { oefen: number; toets: number; gok: number; oordeel: 'goed' | 'gok' | 'onthouden' }
export function toets(p: Naam): Uitslag {
  const l = lerenVan(p), o = letterFout(l.model, l.oefen), t = letterFout(l.model, l.toets);
  return { oefen: Math.exp(-o), toets: Math.exp(-t), gok: 1 / 27, oordeel: t - o > 0.9 ? 'onthouden' : t > 2.9 ? 'gok' : 'goed' };
}
/** Per letter van een woord de kans die het model eraan gaf. */
export const letterKans = (m: Lettermodel, woord: string): number[] => voorbeelden([woord], m.terug).slice(0, woord.length).map((r) => letterKansen(m, r)[r[m.terug]]);

export function zuiverNaam(x: unknown): Naam | null {
  const p = x as Partial<Naam> | null;
  if (!p || p.bank !== 'naam' || !Array.isArray(p.woorden) || p.woorden.length > MAX_WOORDEN || ![1, 2, 3].includes(p.terug as number)) return null;
  if (!p.woorden.every((w) => typeof w === 'string' && w.length >= 2 && w.length <= MAX_LETTERS && /^[a-z]+$/.test(w)) || new Set(p.woorden).size !== p.woorden.length) return null;
  const n = p.m?.n;
  return { bank: 'naam', titel: naam(p.titel), woorden: [...p.woorden], terug: p.terug!, ...(Number.isInteger(n) && n! > 0 && n! <= MAX_STAPPEN && p.woorden.length >= MIN_WOORDEN ? { m: { n: n! } } : {}) };
}

/* ---------- Woordenlijsten om mee te beginnen ---------- */
const rij = (s: string): string[] => s.split(' ');
const DIEREN: readonly [string[], string[]] = [
  rij('aap adder alpaca antilope arend bever bizon buffel cavia dolfijn duif eekhoorn eend egel ekster ezel fazant flamingo fret gans geit giraf gorilla haai haan haas hagedis hamster haring havik hert hond hyena ijsbeer jaguar kameel kangoeroe karper kat kikker kip koala koe konijn krab kreeft krokodil kwal lama leeuw libel luipaard mees merel mier mol mug muis mus neushoorn nijlpaard octopus olifant otter paard pad panda papegaai pauw pelikaan pinguin poema raaf rat ree reiger rendier rob rups salamander schaap schildpad slak slang specht spin spreeuw struisvogel tijger tonijn uil valk varken vis vleermuis vlinder vos walrus walvis wesp wolf worm zalm zebra zeehond zwaan'),
  rij('adder alpaca ant antelope badger bat bear beaver bee beetle bison buffalo butterfly camel cat cheetah chicken cobra cow crab crane crocodile crow deer dog dolphin donkey dove dragonfly duck eagle eel elephant falcon ferret finch flamingo fox frog gazelle gecko giraffe goat goose gorilla hamster hare hawk hedgehog heron hippo horse hyena jackal jaguar jellyfish kangaroo koala lemur leopard lion lizard llama lobster magpie mole monkey moose moth mouse newt octopus ostrich otter owl panda panther parrot peacock pelican penguin pigeon puffin rabbit raccoon raven reindeer robin salmon scorpion seal shark sheep snail snake sparrow spider squirrel stork swan tiger toad tortoise trout turtle walrus wasp weasel whale wolf zebra'),
];
const RUIMTE = rij('mercurius venus aarde mars jupiter saturnus uranus neptunus pluto ceres eris haumea makemake sedna io europa ganymedes callisto titan rhea iapetus dione tethys enceladus mimas hyperion phoebe miranda ariel umbriel titania oberon triton nereide proteus phobos deimos charon amalthea sirius canopus arcturus wega capella rigel procyon betelgeuze altair aldebaran antares spica pollux deneb regulus castor bellatrix polaris algol mira vesta pallas juno');
const EN_RUIMTE: Record<string, string> = { mercurius: 'mercury', aarde: 'earth', saturnus: 'saturn', neptunus: 'neptune', ganymedes: 'ganymede', nereide: 'nereid', wega: 'vega' };
export interface NaamVoorbeeld { sleutel: string; titel: Twee; vraag: Twee; woorden: readonly [string[], string[]] }
export const NAAM_VOORBEELDEN: NaamVoorbeeld[] = [
  { sleutel: 'plaats', titel: ['Plaatsnamen', 'Place names'], vraag: ['Verzin een dorp dat niet bestaat', 'Invent a village that does not exist'], woorden: [PLAATSEN, PLAATSEN] },
  { sleutel: 'dier', titel: ['Dieren', 'Animals'], vraag: ['Verzin een dier dat niemand kent', 'Invent an animal nobody knows'], woorden: DIEREN },
  { sleutel: 'ruimte', titel: ['Planeten en sterren', 'Planets and stars'], vraag: ['Verzin een naam voor een nieuwe planeet', 'Invent a name for a new planet'], woorden: [RUIMTE, RUIMTE.map((x) => EN_RUIMTE[x] ?? x)] },
];
export const vanNaamVoorbeeld = (v: NaamVoorbeeld, taal: 0 | 1): Naam => ({ bank: 'naam', titel: v.titel[taal], woorden: [...v.woorden[taal]], terug: 2 });
export const leegNaam = (): Naam => ({ bank: 'naam', titel: '', woorden: [], terug: 2 });
