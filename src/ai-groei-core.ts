/**
 * Modellen die meer kunnen (AI van binnen, deel 17-19): vier kleine modellen die echt op het scherm van de lezer trainen.
 * Een model met meer invoer, een model dat een kans geeft, een netwerk met een verborgen laag en een taalmodel op letters.
 * Alle ritten, vruchten en planten zijn verzonnen; de plaatsnamen bestaan echt. De proefjes staan in ai-groei.ts.
 */
import { makeNet, predict, rng, sigmoid, trainStep, type Net, type Sample } from './ai-nn.ts';

/* ---------- 1. Meer invoer: afstand, wind en de kleur van je jas ---------- */
export interface WindRit { km: number; wind: 0 | 1; jas: 0 | 1; min: number }
const rit = (km: number, wind: 0 | 1, jas: 0 | 1, min: number): WindRit => ({ km, wind, jas, min });
export const WIND_OEFEN: WindRit[] = [rit(1, 0, 0, 6), rit(2, 0, 1, 10), rit(3, 0, 0, 13), rit(5, 0, 1, 22), rit(6, 0, 0, 25), rit(2, 1, 1, 15), rit(4, 1, 0, 26), rit(5, 1, 1, 33)];
export const WIND_TOETS: WindRit[] = [rit(4, 0, 1, 17), rit(7, 0, 0, 29), rit(3, 1, 0, 21), rit(6, 1, 1, 38)];
export type Invoer = 'wind' | 'jas';
/** De rij getallen die het model van een rit ziet: kilometers, kilometers tegen de wind in, en 1 voor een rode jas. */
export const invoerVan = (r: WindRit, aan: readonly Invoer[]): number[] => [r.km, ...(aan.includes('wind') ? [r.km * r.wind] : []), ...(aan.includes('jas') ? [r.jas] : [])];
export interface Lineair { w: number[]; b: number }
export const lineair = (m: Lineair, x: readonly number[]): number => m.w.reduce((s, v, i) => s + v * x[i], m.b);
/** Bergaf leren, zoals bij de fietstocht: elk getal een stapje tegen de fout in. */
export function trainWind(aan: readonly Invoer[], stappen = 20000, stap = 0.03): Lineair {
  const X = WIND_OEFEN.map((r) => invoerVan(r, aan)), n = X.length;
  const m: Lineair = { w: X[0].map(() => 0), b: 0 };
  for (let s = 0; s < stappen; s++) {
    const gw = m.w.map(() => 0); let gb = 0;
    X.forEach((x, k) => { const e = (2 * (lineair(m, x) - WIND_OEFEN[k].min)) / n; x.forEach((v, i) => { gw[i] += e * v; }); gb += e; });
    m.w = m.w.map((v, i) => v - stap * gw[i]); m.b -= stap * gb;
  }
  return m;
}
export const windFout = (m: Lineair, d: readonly WindRit[], aan: readonly Invoer[]): number => d.reduce((s, r) => s + (lineair(m, invoerVan(r, aan)) - r.min) ** 2, 0) / d.length;

/* ---------- 2. Een kans: appel of citroen ---------- */
/** lang: hoeveel keer zo lang als breed; geel: van 0 (rood of groen) tot 10 (helemaal geel). */
export interface Vrucht { lang: number; geel: number; citroen: 0 | 1 }
const vrucht = (lang: number, geel: number, citroen: 0 | 1): Vrucht => ({ lang, geel, citroen });
export const VRUCHTEN: Vrucht[] = [
  vrucht(0.95, 1, 0), vrucht(1, 3, 0), vrucht(1.05, 2, 0), vrucht(0.9, 5, 0), vrucht(1.1, 4, 0), vrucht(1, 7, 0), vrucht(1.15, 6, 0), vrucht(1.05, 8, 0),
  vrucht(1.3, 9, 1), vrucht(1.4, 8, 1), vrucht(1.25, 10, 1), vrucht(1.35, 6, 1), vrucht(1.2, 8, 1), vrucht(1.45, 9, 1), vrucht(1.15, 9, 1), vrucht(1.3, 5, 1),
];
/** Beide kenmerken op ongeveer dezelfde schaal, van −1 tot 1. */
export const schaal = (lang: number, geel: number): [number, number] => [(lang - 1.2) / 0.3, (geel - 5) / 5];
export const kansCitroen = (m: Lineair, lang: number, geel: number): number => sigmoid(lineair(m, schaal(lang, geel)));
export const KANS_START: Lineair = { w: [0, 0], b: 0 };
export function kansStap(m: Lineair, stap = 1): Lineair {
  let a = 0, b = 0, c = 0;
  for (const v of VRUCHTEN) { const x = schaal(v.lang, v.geel), e = (kansCitroen(m, v.lang, v.geel) - v.citroen) / VRUCHTEN.length; a += e * x[0]; b += e * x[1]; c += e; }
  return { w: [m.w[0] - stap * a, m.w[1] - stap * b], b: m.b - stap * c };
}
/** Het verlies: min de logaritme van de kans die het goede antwoord kreeg, gemiddeld. */
export const kansFout = (m: Lineair): number => VRUCHTEN.reduce((s, v) => { const p = kansCitroen(m, v.lang, v.geel); return s - Math.log(v.citroen ? p : 1 - p); }, 0) / VRUCHTEN.length;
export const kansGoed = (m: Lineair): number => VRUCHTEN.filter((v) => (kansCitroen(m, v.lang, v.geel) >= 0.5 ? 1 : 0) === v.citroen).length;
export const twijfelt = (p: number): boolean => p >= 0.4 && p <= 0.6;

/* ---------- 3. Een netwerk met een bocht: groeit deze plant goed? ---------- */
/** Water en licht van 0 tot 10. Een plant groeit goed als hij van allebei genoeg krijgt, maar niet te veel. */
export interface Plant { water: number; licht: number; goed: 0 | 1 }
const groeit = (water: number, licht: number): number => Math.hypot(water - 5, licht - 5);
export const PLANTEN: Plant[] = (() => {
  const r = rng(11), uit: Plant[] = [];
  while (uit.length < 60) {
    const water = Math.round(r() * 100) / 10, licht = Math.round(r() * 100) / 10, d = groeit(water, licht);
    if (d > 2.6 && d < 3.4) continue;
    const goed = d <= 2.6 ? 1 : 0;
    if (uit.filter((p) => p.goed === goed).length < 30) uit.push({ water, licht, goed });
  }
  return uit;
})();
const plantInvoer = (water: number, licht: number): number[] => [(water - 5) / 5, (licht - 5) / 5];
const PLANT_SAMPLES: Sample[] = PLANTEN.map((p) => ({ x: plantInvoer(p.water, p.licht), t: [p.goed] }));
export const NEURONEN = [1, 2, 3, 6];
export const plantNet = (neuronen: number, start = 1): Net => makeNet([2, neuronen, 1], ['sigmoid', 'sigmoid'], start);
export const plantKans = (n: Net, water: number, licht: number): number => predict(n, plantInvoer(water, licht))[0];
export const plantStap = (n: Net, stap = 6): Net => trainStep(n, PLANT_SAMPLES, stap);
export const plantGoed = (n: Net): number => PLANTEN.filter((p) => (plantKans(n, p.water, p.licht) >= 0.5 ? 1 : 0) === p.goed).length;

/* ---------- 4. Een taalmodel op letters: verzin een plaatsnaam ---------- */
/** Echte plaatsnamen in Nederland, met gewone letters. Elke vijfde blijft achter voor de toets. */
export const PLAATSEN = ('almelo almere alphen amersfoort amstelveen apeldoorn arnhem assen barneveld bergen beverwijk bilthoven bolsward boxtel breda brielle bussum culemborg delden delft deventer diemen doetinchem dokkum dordrecht drachten dronten ede eindhoven elburg emmeloord emmen enschede epe ermelo geldrop geleen gorinchem gouda groningen haarlem harderwijk hardenberg haren harlingen hattem heemstede heerenveen heerlen helmond hengelo heusden hilversum hoorn houten huizen kampen katwijk kerkrade laren leerdam leeuwarden leiden lelystad lisse lochem losser maarssen maastricht medemblik meppel middelburg monnickendam muiden naarden nijkerk nijmegen nijverdal ommen oosterhout oss purmerend putten raalte reuver rijssen roermond roosendaal rotterdam schagen schiedam sittard sliedrecht sneek soest staphorst steenwijk tegelen terneuzen tiel tilburg uden utrecht vaals valkenburg veendam veenendaal veghel venlo vlaardingen vlissingen volendam waalwijk wageningen weert weesp wierden winschoten winterswijk woerden zaandam zaltbommel zandvoort zeist zevenaar zierikzee zutphen zwolle').split(' ');
export const PLAATS_TOETS = PLAATSEN.filter((_, i) => i % 5 === 4), PLAATS_OEFEN = PLAATSEN.filter((_, i) => i % 5 !== 4);
/** 0 is het teken voor begin of eind van een naam, 1 tot en met 26 zijn de letters. */
export const TEKENS = 27;
const code = (c: string): number => c.charCodeAt(0) - 96;
/** Voor elke plek terug een tabel van 27 × 27: hoeveel punten elke volgende letter krijgt van de letter die daar staat. */
export interface Lettermodel { terug: number; w: Float64Array }
export const letterNet = (terug: number): Lettermodel => ({ terug, w: new Float64Array(terug * TEKENS * TEKENS) });
export const letterGetallen = (m: Lettermodel): number => m.w.length;
/** Elk voorbeeld: de letters ervoor en de letter die erop volgt. */
export function voorbeelden(namen: readonly string[], terug: number): number[][] {
  const uit: number[][] = [];
  for (const naam of namen) { const r = [...Array(terug).fill(0) as number[], ...[...naam].map(code), 0]; for (let i = terug; i < r.length; i++) uit.push(r.slice(i - terug, i + 1)); }
  return uit;
}
/** De kans op elke volgende letter na de letters in ctx. */
export function letterKansen(m: Lettermodel, ctx: readonly number[]): number[] {
  const s = Array(TEKENS).fill(0) as number[];
  for (let p = 0; p < m.terug; p++) { const van = (p * TEKENS + ctx[p]) * TEKENS; for (let k = 0; k < TEKENS; k++) s[k] += m.w[van + k]; }
  const top = Math.max(...s), e = s.map((x) => Math.exp(x - top)), som = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / som);
}
export function letterStap(m: Lettermodel, d: readonly number[][], stap: number): Lettermodel {
  const g = new Float64Array(m.w.length);
  for (const r of d) {
    const p = letterKansen(m, r), goed = r[m.terug];
    for (let q = 0; q < m.terug; q++) { const van = (q * TEKENS + r[q]) * TEKENS; for (let k = 0; k < TEKENS; k++) g[van + k] += p[k] - (k === goed ? 1 : 0); }
  }
  return { terug: m.terug, w: m.w.map((v, i) => v - (stap * g[i]) / d.length) };
}
/** Het verlies: hoe verrast het model gemiddeld is door de echte volgende letter. */
export const letterFout = (m: Lettermodel, d: readonly number[][]): number => d.reduce((s, r) => s - Math.log(letterKansen(m, r)[r[m.terug]]), 0) / d.length;
/** Iets minder toeval dan de kansen zelf: dat geeft gewonere namen. */
export const TEMPERATUUR = 0.7;
/** Verzin een naam, letter voor letter, tot het model het eindteken kiest. Met begin staan de eerste letters al vast. */
export function verzin(m: Lettermodel, toeval: () => number, max = 14, warmte = TEMPERATUUR, begin = ''): string {
  const r = [...Array(m.terug).fill(0) as number[], ...[...begin].map(code)]; let naam = begin;
  while (naam.length < max) {
    const q = letterKansen(m, r.slice(-m.terug)).map((x) => x ** (1 / warmte)), som = q.reduce((a, b) => a + b, 0), p = q.map((x) => x / som);
    let t = toeval(), k = 0;
    while (k < TEKENS - 1 && (t -= p[k]) > 0) k++;
    if (!k) { if (naam) break; continue; }
    naam += String.fromCharCode(96 + k); r.push(k);
  }
  return naam;
}
/** Woorden die een verzonnen naam niet mag bevatten. */
const NIET = /kut|lul|kak|pis|poep|hoer|neuk|tiet|homo|nazi|nige|nege|sex|fuck|shit|slet|kanker|jood|flik/;
/** Vijf nette verzonnen namen van minstens drie letters, met een hoofdletter. */
export function verzinVijf(m: Lettermodel, toeval: () => number, warmte = TEMPERATUUR, begin = ''): string[] {
  const uit: string[] = [];
  for (let i = 0; i < 400 && uit.length < 5; i++) { const n = verzin(m, toeval, 14, warmte, begin); if (n.length >= 3 && !NIET.test(n) && !uit.includes(n)) uit.push(n); }
  return uit.map((n) => n[0].toUpperCase() + n.slice(1));
}
/** De fout op nieuwe namen die het proefje vraagt: met één letter terug is die niet te halen. */
export const NAMEN_DOEL = 2.25;
