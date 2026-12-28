/**
 * AI om je heen (keuze Rene, 13 dec 2026): een deel van het AI-pad over AI die je elke dag tegenkomt.
 * Aanbevelingen, spraak, eerlijke voorbeelden, AI-assistenten die zelf stappen zetten, en waar AI rekent.
 * Proefjes in src/ai-verhaal.ts, rekenregels hier (zonder DOM, ook voor de tests). Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';


/* ---------- Aanbevelingen ---------- */
export const FEED_TOPICS: Words[] = [['Dieren', 'Animals'], ['Sport', 'Sport'], ['Muziek', 'Music'], ['Koken', 'Cooking']];
/** Hoeveel filmpjes de tijdlijn toont. */
export const FEED_SIZE = 4;
/**
 * De tijdlijn: de plekken worden verdeeld naar gewicht, en het gewicht van een onderwerp is (keren gekeken + 1) in het kwadraat.
 * Zo telt wat je vaak kijkt extra zwaar. Met wild = true is de laatste plek bewust het onderwerp dat je het minst keek.
 * Geeft per plek het onderwerp, grootste groep eerst.
 */
export function feed(watched: number[], wild = false): number[] {
  const weight = watched.map((n) => (n + 1) ** 2), total = weight.reduce((a, b) => a + b, 0), slots = FEED_SIZE - (wild ? 1 : 0);
  const quota = weight.map((x) => (x / total) * slots), count = quota.map(Math.floor);
  const rest = quota.map((x, i) => [x - count[i], i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; count.reduce((a, b) => a + b, 0) < slots; k++) count[rest[k][1]]++;
  const out = count.flatMap((n, i) => Array<number>(n).fill(i)).sort((a, b) => count[b] - count[a] || a - b);
  if (wild) out.push(weight.indexOf(Math.min(...weight)));
  return out;
}
/** Het deel van de tijdlijn dat over één onderwerp gaat. */
export const feedShare = (items: number[], topic: number): number => items.filter((x) => x === topic).length / items.length;

/* ---------- Spraak ---------- */
/** Drie woorden als klankplaatje: 4 rijen (hoog tot laag) bij 6 tijdstappen. 1 = veel geluid op die toonhoogte. */
export const SOUND_WORDS: { word: Words; grid: string }[] = [
  { word: ['ja', 'yes'], grid: '110000' + '111000' + '011100' + '001110' },
  { word: ['nee', 'no'], grid: '000011' + '000111' + '001110' + '011100' },
  { word: ['stop', 'stop'], grid: '100001' + '110011' + '011110' + '001100' },
];
/** Wat de microfoon hoorde: ja, met twee vakjes ruis. */
export const SOUND_HEARD = '110000' + '111010' + '011100' + '001100';
export const soundDiff = (a: string, b: string): number => [...a].filter((c, i) => c !== b[i]).length;
/** Het woord dat het minst verschilt van wat er gehoord is: de dichtstbijzijnde buur. */
export const soundGuess = (heard: string): number => { const d = SOUND_WORDS.map((s) => soundDiff(heard, s.grid)); return d.indexOf(Math.min(...d)); };

/* ---------- Eerlijke voorbeelden ---------- */
/** Aantal voorbeelden in de oefenset van het rekenvoorbeeld. */
export const FAIR_TOTAL = 60;
/** Zoveel voorbeelden van één groep zijn genoeg om die groep goed te herkennen. */
export const FAIR_ENOUGH = 25;
/** Rekenvoorbeeld: hoe vaak het model een groep goed heeft, afhankelijk van hoeveel voorbeelden van die groep erin zaten. */
export const fairScore = (n: number): number => Math.round(55 + 40 * Math.min(1, n / FAIR_ENOUGH));
/** Scores voor groep A en B als share procent van de voorbeelden uit groep B komt. */
export const fairScores = (share: number): [number, number] => { const b = Math.round(FAIR_TOTAL * share / 100); return [fairScore(FAIR_TOTAL - b), fairScore(b)]; };

/* ---------- AI-assistenten ---------- */
export const AGENT_STEPS: Words[] = [
  ['Begrijp de vraag: een trein naar Utrecht, zaterdag rond 10 uur', 'Understand the question: a train to Utrecht, Saturday around 10 o’clock'],
  ['Zoek de treintijden op met een hulpmiddel', 'Look up the train times with a tool'],
  ['Kies de trein die het best past', 'Choose the train that fits best'],
  ['Vraag jou: zal ik deze in je agenda zetten?', 'Ask you: shall I put this in your calendar?'],
  ['Zet de trein in je agenda', 'Put the train in your calendar'],
  ['Kijk na of het gelukt is, en meld het', 'Check that it worked, and report back'],
];
export const AGENT_START = [2, 0, 4, 1, 5, 3];

/* ---------- Waar AI rekent ---------- */
export const WHERE_CASES: { what: Words; yes: boolean }[] = [
  { what: ['Je telefoon gaat open met je gezicht', 'Your phone unlocks with your face'], yes: true },
  { what: ['Een grote chatbot schrijft een lang antwoord', 'A large chatbot writes a long answer'], yes: false },
  { what: ['Je fotoapp zoekt alle foto’s met een hond', 'Your photo app finds all photos with a dog'], yes: true },
  { what: ['Een nieuw taalmodel wordt weken getraind', 'A new language model is trained for weeks'], yes: false },
  { what: ['Een plaatje maken van een kat op de maan', 'Making a picture of a cat on the moon'], yes: false },
];

