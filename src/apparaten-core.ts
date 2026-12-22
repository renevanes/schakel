/**
 * Hoe apparaten werken: de rekenregels van de proefjes, zonder scherm (ook in de tests).
 * De teksten staan per deel in content/apparaten/, de gegevens in content/apparaten-lessen.ts, het scherm in apparaten.ts.
 */

/** Snelheid van geluid in lucht van 20 °C, in meter per seconde. */
export const GELUID = 343;

/** Hoe ver het onweer is, in hele kilometers, uit de seconden tussen bliksem en donder. */
export const onweerKm = (sec: number): number => Math.round((sec * GELUID) / 1000);

/** Een golf als SVG-pad: frequentie in hertz, uitslag 0 tot 5, getekend over 10 milliseconde. */
export function golfPad(f: number, a: number, w = 300, h = 100): string {
  const pts: string[] = [];
  for (let i = 0; i <= 150; i++) { const x = (i / 150) * w, t = (i / 150) * 0.01; pts.push((i ? 'L' : 'M') + x.toFixed(1) + ' ' + (h / 2 - (a / 5) * (h / 2 - 4) * Math.sin(2 * Math.PI * f * t)).toFixed(1)); }
  return pts.join('');
}
/** Valt jouw golf over het doel? Frequentie binnen 10 hertz en dezelfde uitslag. */
export const zelfdeToon = (f: number, a: number, doel: [number, number]): boolean => Math.abs(f - doel[0]) <= 10 && a === doel[1];

/** Is dit veilig voor je oren? Grens 85 dB voor acht uur, elke 3 dB meer de helft van de tijd. */
export const veiligeUren = (db: number): number => 8 / 2 ** ((db - 85) / 3);
export const oorVeilig = (db: number, uur: number): boolean => uur <= veiligeUren(db);

/** De trechter van een luidspreker: stroom vooruit duwt naar voren (1), achteruit trekt terug (-1), geen stroom is het midden. */
export const trechter = (stroom: -1 | 0 | 1): -1 | 0 | 1 => stroom;
/** Hoe vaak de trechter van richting wisselde: van voren naar achteren telt als één keer heen en weer, en andersom ook. */
export function heenEnWeer(standen: number[]): number {
  const s = standen.filter((x) => x !== 0);
  let n = 0;
  for (let i = 1; i < s.length; i++) if (s[i] !== s[i - 1]) n++;
  return n;
}

/** Van knipperen naar toon: vanaf 20 keer per seconde smelten de tikken samen. */
export const isToon = (f: number): boolean => f >= 20;
/** De schuif loopt van 1 tot 1000 keer per seconde, in gelijke stappen voor je oor (logaritmisch). */
export const schuifNaarHz = (v: number): number => Math.round(10 ** ((v / 100) * 3));

/** Een klank uit grondtoon en boventonen: de waarde op tijd x (0 tot 1 is één trilling van de grondtoon). */
export const klank = (sterktes: number[], x: number): number => sterktes.reduce((s, a, i) => s + a * Math.sin(2 * Math.PI * (i + 1) * x), 0);
export function klankPad(sterktes: number[], w = 300, h = 100, keer = 2): string {
  const max = 7, pts: string[] = [];
  for (let i = 0; i <= 200; i++) { const x = (i / 200) * keer; pts.push((i ? 'L' : 'M') + ((i / 200) * w).toFixed(1) + ' ' + (h / 2 - (klank(sterktes, x) / max) * (h / 2 - 4)).toFixed(1)); }
  return pts.join('');
}
export const zelfdeKlank = (a: number[], b: number[]): boolean => a.length === b.length && a.every((x, i) => x === b[i]);

/** Versterker: de top van de uitgang, en of hij wordt afgeplat. */
export const uitTop = (inV: number, versterking: number, voeding: number): number => Math.min(inV * versterking, voeding);
export const afgeplat = (inV: number, versterking: number, voeding: number): boolean => inV * versterking > voeding + 1e-9;
/** De grootste versterking (in hele stappen) die nog niet afplat. */
export const besteVersterking = (inV: number, voeding: number): number => Math.floor(voeding / inV + 1e-9);
export function versterkerPad(inV: number, versterking: number, voeding: number, w = 300, h = 120): string {
  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) { const v = Math.max(-voeding, Math.min(voeding, inV * versterking * Math.sin((2 * Math.PI * 2 * i) / 200))); pts.push((i ? 'L' : 'M') + ((i / 200) * w).toFixed(1) + ' ' + (h / 2 - (v / (voeding * 1.2)) * (h / 2)).toFixed(1)); }
  return pts.join('');
}

/* ---------------------------------------------------------------- Deel 2: Geluid als getallen */
/** Meten op vaste tijden: een toon wordt goed bewaard als je meer dan twee keer per trilling meet. */
export const vangtToon = (metingenPerSec: number, f: number): boolean => metingenPerSec > 2 * f;
/** De laagste meetsnelheid uit de keuzes die de toon nog vangt. */
export const laagsteMeetsnelheid = (f: number, keuzes: number[]): number => Math.min(...keuzes.filter((m) => vangtToon(m, f)));
/** Afronden op een vast aantal stapjes: een waarde tussen -1 en 1 met b bits. */
export function afronden(x: number, bits: number): number {
  const n = 2 ** bits - 1;
  return (Math.round(((x + 1) / 2) * n) / n) * 2 - 1;
}
/** De grootste fout door afronden met b bits, als deel van de hele hoogte (van -1 tot 1 is 2). */
export const grootsteFout = (bits: number): number => 1 / (2 ** bits - 1);
/** Het kleinste aantal bits waarbij de fout onder de grens blijft. */
export function kleinsteBits(grens: number): number {
  let b = 1;
  while (grootsteFout(b) >= grens) b++;
  return b;
}
/** Een golf met afgeronde stapjes, als pad voor een tekening. */
export function stapjesPad(bits: number, w = 300, h = 100, keer = 2): string {
  const n = 48;
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = h / 2 - afronden(Math.sin((i / n) * keer * 2 * Math.PI), bits) * (h / 2 - 8), x0 = (i / n) * w, x1 = ((i + 1) / n) * w;
    d += (i ? 'L' : 'M') + x0.toFixed(1) + ' ' + y.toFixed(1) + 'H' + x1.toFixed(1);
  }
  return d;
}
/** Getallen terug naar geluid: vier schakelaars met de waarden 8, 4, 2 en 1. */
export const DAC_WAARDEN = [8, 4, 2, 1];
export const dacGetal = (aan: boolean[]): number => aan.reduce((s, a, i) => s + (a ? DAC_WAARDEN[i] : 0), 0);
export const dacVolt = (getal: number, voeding = 5): number => (getal / 15) * voeding;
/** Muziek streamen: elke seconde komt er zoveel seconden muziek binnen; je speelt er één af. Hoe vaak valt het stil? */
export function haperingen(aanvoer: number[], voorraad: number): number {
  let v = voorraad, stil = 0;
  for (const a of aanvoer) { v += a; if (v >= 1) v -= 1; else stil++; }
  return stil;
}
/** De kleinste voorraad waarmee het nooit stilvalt. */
export function kleinsteVoorraad(aanvoer: number[]): number {
  let v = 0;
  while (haperingen(aanvoer, v) > 0) v++;
  return v;
}

/* ---------------------------------------------------------------- Deel 3: Radio */
/** Lichtsnelheid in meter per seconde. */
export const LICHT = 3e8;
export const golflengte = (f: number): number => LICHT / f;
/** Een antenne werkt het best als hij een halve golf lang is. */
export const antenneLengte = (f: number): number => golflengte(f) / 2;
/** De frequentie (MHz) van een afstemkring met een spoel in microhenry en een condensator in picofarad. */
export const afstemFreq = (spoelUH: number, condPF: number): number => 1 / (2 * Math.PI * Math.sqrt(spoelUH * 1e-6 * condPF * 1e-12)) / 1e6;
/** Hoe sterk je een zender ontvangt (0 tot 1) als de kring op f MHz staat. */
export const ontvangst = (f: number, zender: number): number => 1 / (1 + ((f - zender) / 0.1) ** 2);
export const gevonden = (f: number, zender: number): boolean => Math.abs(f - zender) <= 0.15;
/** AM: de grootte volgt het geluid. FM: de snelheid volgt het geluid. Pad voor een tekening, x van 0 tot w. */
export function modulatiePad(soort: 'AM' | 'FM', w = 300, h = 100, draag = 24, geluid = 2): string {
  let d = '', fase = 0;
  for (let i = 0; i <= 600; i++) {
    const u = i / 600, g = Math.sin(2 * Math.PI * geluid * u);
    const f = soort === 'FM' ? draag * (1 + 0.45 * g) : draag;
    fase += (2 * Math.PI * f) / 600;
    const a = soort === 'AM' ? 0.55 + 0.4 * g : 0.9;
    d += (i ? 'L' : 'M') + (u * w).toFixed(1) + ' ' + (h / 2 - a * (h / 2 - 6) * Math.sin(fase)).toFixed(1);
  }
  return d;
}
/** Digitale radio tegen FM: hoe goed klinkt het (0 tot 1) op km kilometer van de zender. */
export const fmKwaliteit = (km: number): number => Math.max(0, 1 - km / 60);
export const digitaalKwaliteit = (km: number, klif: number): number => (km < klif ? 1 : 0);

/* ---------------------------------------------------------------- Deel 4: Beeld */
/** Het kleinste puntje (mm) dat je oog op een afstand (mm) nog los ziet: één boogminuut. */
export const oogPuntje = (afstand: number): number => afstand * Math.tan(Math.PI / 180 / 60);
/** Hoeveel pixels er in de breedte nodig zijn voordat je oog de puntjes niet meer los ziet. */
export const nodigePixels = (breedte: number, afstand: number): number => Math.ceil(breedte / oogPuntje(afstand));
/** Het kleinste aantal uit de keuzes dat scherp genoeg is. */
export const scherpKeuze = (breedte: number, afstand: number, keuzes: number[]): number => Math.min(...keuzes.filter((n) => n >= nodigePixels(breedte, afstand)));
export const zelfdeKleur = (a: number[], b: number[]): boolean => a.every((x, i) => x === b[i]);
/** Een beeldje van 8 bij 8: elk vakje is 'bal' of achtergrond, en alles is lichter als de lamp aan is. */
export function beeldje(bal: [number, number, boolean]): string[] {
  const [k, r, lamp] = bal, uit: string[] = [];
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) uit.push((x >= k && x < k + 2 && y >= r && y < r + 2 ? 'bal' : 'grond') + (lamp ? '-licht' : ''));
  return uit;
}
/** Hoeveel vakjes verschillen tussen twee beeldjes: die moeten opnieuw verstuurd worden. */
export const verschil = (a: string[], b: string[]): number => a.filter((v, i) => v !== b[i]).length;

/* ---------------------------------------------------------------- Deel 5: Televisie en schermen */
/** Hoeveel licht (0 tot 1) door twee dwarse filters komt als de kristallen het licht hoek graden draaien. */
export const lcdDoor = (hoek: number): number => Math.round(Math.sin((hoek * Math.PI) / 180) ** 2 * 1000) / 1000;
/** Gigabit per seconde voor een beeld zonder inpakken, met 24 bits per pixel. */
export const kabelGbit = (b: number, h: number, fps: number): number => (b * h * 24 * fps) / 1e9;
/** Het beeld met de meeste bits dat nog door de kabel past: [plek in beelden, plek in fps]. */
export function kabelBeste(beelden: { b: number; h: number }[], fps: number[], grens: number): [number, number] {
  let beste: [number, number] = [0, 0], max = -1;
  beelden.forEach((r, i) => fps.forEach((f, j) => { const g = kabelGbit(r.b, r.h, f); if (g <= grens && g > max) { max = g; beste = [i, j]; } }));
  return beste;
}
/** Hoe een signaal van één lijn loopt: eerst de tik onder zwart, dan per stukje de helderheid (0, 1 of 2). Hoogte 0 = tik, 1 = zwart, 3 = wit. */
export const signaalNiveaus = (lijn: string): number[] => [0, 1, ...[...lijn].map((c) => 1 + +c)];

/* ---------------------------------------------------------------- Deel 6: Energie */
/** Spanning van n cellen achter elkaar. */
export const serieVolt = (n: number, cel = 1.5): number => Math.round(n * cel * 10) / 10;
/** Hoeveel uur een accu het volhoudt bij een vaste stroom. */
export const accuUren = (mah: number, ma: number): number => mah / ma;
/** Wattuur in een accu of powerbank: milliampère-uur maal de spanning, gedeeld door duizend. */
export const wattuur = (mah: number, volt: number): number => Math.round((mah * volt) / 100) / 10;
/** Kilowattuur die een huis 's avonds nog van het net haalt, als de thuisbatterij (accu kWh) overdag vult met wat over is. */
export const vanHetNet = (over: number, avond: number, accu: number): number => Math.max(0, avond - Math.min(over, accu));
/** Kilowattuur uit watt en uren. */
export const kwh = (w: number, uur: number): number => Math.round((w * uur) / 10) / 100;
/** Spanning van het stopcontact op een moment in milliseconde (50 hertz). */
export const netSpanning = (ms: number, top = 325): number => Math.round(top * Math.sin((2 * Math.PI * ms) / 20));
/** Spanning uit de tweede spoel. */
export const trafoVolt = (n: number, inW: number, inV: number): number => Math.round((inV * n) / inW * 10) / 10;
/** Hoeveel van het zonlicht (0 tot 1) een paneel vangt bij een kanteling en een zonnehoogte, in graden. */
export const zonDeel = (kanteling: number, hoogte: number): number => Math.round(Math.max(0, Math.cos(((kanteling - (90 - hoogte)) * Math.PI) / 180)) * 100) / 100;
/** Deel van het volle vermogen van een windmolen bij een windsnelheid (m/s). */
export function windDeel(v: number, w: { start: number; vol: number; storm: number }): number {
  if (v < w.start || v >= w.storm) return 0;
  return v >= w.vol ? 1 : Math.round((v / w.vol) ** 3 * 1000) / 1000;
}
/** Netfrequentie bij een aanbod en een vraag in gigawatt. */
export const netFreq = (aanbod: number, vraag: number): number => Math.round((50 + (aanbod - vraag) * 0.02) * 100) / 100;

/* ---------------------------------------------------------------- Deel 7: Magneten en motoren */
/** Hoeveel paperclips een elektromagneet tilt bij een aantal wikkelingen en een stroom in ampère. */
export const paperclips = (wikkelingen: number, ampere: number): number => Math.floor((wikkelingen * ampere) / 10 + 1e-9);
/** Welke stroomrichting de spoel na een aantal halve slagen nodig heeft om door te draaien. */
export const motorRichting = (halveSlagen: number): '+' | '-' => (halveSlagen % 2 === 0 ? '+' : '-');
/** Hoeveel stappen een stappenmotor zet voor een hoek in graden. */
export const stappenVoor = (hoek: number, perRondje: number): number => Math.round((hoek / 360) * perRondje);

/* Deel Apparaten in huis */
/** Seconden om ml water 80 graden warmer te maken op een vermogen in watt (4186 joule per liter per graad), op 5 seconden. */
export const magnetronSec = (ml: number, watt: number): number => Math.round(((ml / 1000) * 4186 * 80) / watt / 5) * 5;
/** De volgende stand van een toestandsmachine, of undefined als de gebeurtenis in deze stand niets doet. */
export const volgendeStand = (overgangen: { van: number; naar: number }[], stand: number, i: number): number | undefined => (overgangen[i] && overgangen[i].van === stand ? overgangen[i].naar : undefined);
/** Pauzes tussen flitsjes (in microseconden) als bits: langer dan de drempel is 1. */
export const pauzesNaarBits = (pauzes: number[], drempel = 1000): string => pauzes.map((p) => (p > drempel ? '1' : '0')).join('');
/** Pauzes voor een code in microseconden: 560 is kort (0), 1690 is lang (1). */
export const bitsNaarPauzes = (code: string): number[] => [...code].map((b) => (b === '1' ? 1690 : 560));

/* Delen Waar ben je? en Je telefoon van binnen */
/** Afstand in kilometer die een radiosignaal in een aantal seconden aflegt (300 000 km/s). */
export const gpsKm = (sec: number): number => Math.round(sec * 300000);
/** Afstand tot iets dat een echo geeft: snelheid maal tijd, gedeeld door twee (heen en terug). */
export const echoAfstand = (v: number, t: number): number => Math.round(((v * t) / 2) * 10) / 10;

/* Vakroute: signalen uitgerekend */
/** Hoeveel decibel erbij komt als het vermogen zoveel keer zo groot wordt. */
export const dbErbij = (keer: number): number => Math.round(10 * Math.log10(keer));
/** De sterkte van boventoon n van een blokgolf: 1/n voor oneven n, 0 voor even n (op twee cijfers). */
export const blokSterkte = (n: number): number => (n % 2 ? Math.round(100 / n) / 100 : 0);
/** De kantelfrequentie van een filter met een stroomrem R (ohm) en een emmertje C (farad), in trillingen per seconde. */
export const kantelHz = (r: number, c: number): number => Math.round(1 / (2 * Math.PI * r * c));
/** De breedte van het strookje: twee keer zwaai plus hoogste toon (bij AM is de zwaai 0). */
export const bandbreedte = (zwaai: number, toon: number): number => 2 * (zwaai + toon);
/** Hooguit zoveel bits per seconde door een strookje (Shannon): breedte maal log2(1 + signaal-ruisverhouding). */
export const shannonMax = (breedte: number, sr: number): number => breedte * Math.log2(1 + sr);

/* ---------- Energie uitgerekend (Technisch, 18 dec 2026) ---------- */
/** Een accu doorrekenen: wattuur (volt × mAh ÷ 1000), uren (wattuur ÷ watt) of laaduren (mAh ÷ 1000 ÷ ampère). */
export function accuVak(r: { soort: 'wh' | 'uur' | 'laad'; a: number; b: number }): number {
  if (r.soort === 'wh') return Math.round((r.a * r.b) / 1000);
  if (r.soort === 'uur') return r.a / r.b;
  return r.a / 1000 / r.b;
}
/** Stroom in ampère bij een vermogen (watt) en spanning (volt). */
export const stroomBij = (watt: number, volt: number): number => watt / volt;
/** Verlies in een draad: stroom in het kwadraat maal weerstand, in watt. */
export const draadVerlies = (ampere: number, ohm: number): number => ampere * ampere * ohm;
/** Een motor: gemiddelde spanning bij PWM (procent aan), of stroom bij een tegenspanning. */
export const pwmVolt = (volt: number, procent: number): number => (volt * procent) / 100;
export const motorStroom = (volt: number, tegen: number, ohm: number): number => (volt - tegen) / ohm;
/** Vermogen op een punt van een zonnepaneel; het beste punt is het punt met het grootste vermogen. */
export const paneelWatt = ([u, i]: [number, number]): number => u * i;
export const bestePunt = (punten: [number, number][]): [number, number] => punten.reduce((a, b) => (paneelWatt(b) > paneelWatt(a) ? b : a));

/** Het schijnbare vermogen in voltampère: werkelijk vermogen en blindvermogen zijn de zijden van een rechthoekige driehoek. */
export const schijnbaarVermogen = (watt: number, blind: number): number => Math.round(Math.hypot(watt, blind));
