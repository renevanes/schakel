/** Tekeningen bij Hoe AI werkt, deel Maak zelf een model (10-12). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, huis, kader, lijn, mens, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een grafiek met kilometers naar rechts en minuten omhoog. */
const assen = (): string => pad('M30 8V100H226', 'w') + bij(206, 113, 'kilometers', 'kilometres') + bij(52, 14, 'minuten', 'minutes');
const X = (km: number): number => 30 + km * 26, Y = (min: number): number => 100 - min * 3;
/** Een rit als punt. */
const rit = (km: number, min: number, cls = 'part'): string => rond(X(km), Y(min), 4.5, cls);
const ritten = (): string => rit(1, 6) + rit(2, 10) + rit(3, 13) + rit(5, 22) + rit(6, 25);
/** De lijn van het model met twee getallen, van 0 tot km. */
const model = (perKm: number, vast: number, km = 7, cls = 'sig'): string => lijn(X(0), Y(vast), X(km), Y(perKm * km + vast), cls);
/** Een fiets; (x, y) is de as van het achterwiel. */
const fiets = (x: number, y: number): string => rond(x, y, 14) + rond(x + 44, y, 14) + pad('M' + x + ' ' + y + 'l14 -24h22l8 24M' + (x + 14) + ' ' + (y - 24) + 'l8 24h-22m22 0l14 -24m-22 0l-2 -6m-5 0h10m17 6l-2 -9h8', 'w thick');

export const AI_ZELF_MAKEN_ART: Record<string, Art[]> = {
  'ai-fiets-meten': [
    [["De afstand gaat erin en de tijd komt eruit.", "The distance goes in and the time comes out."],
      fiets(24, 78) + pijl(92, 60, 112, 60) + kader(116, 42, 56, 36, 'model', 'model', 'chip') + pijl(176, 60, 194, 60) + rond(212, 60, 13) + lijn(212, 60, 212, 51) + lijn(212, 60, 218, 63) + bij(46, 108, '5 kilometer', '5 kilometres') + bij(212, 90, 'minuten', 'minutes')],
    [["Elk punt is één rit.", "Each dot is one ride."],
      assen() + ritten()],
    [["Eén punt ligt ver boven de andere.", "One dot lies far above the others."],
      assen() + rit(1, 6) + rit(2, 10) + rit(5, 22) + rit(6, 25) + rit(3, 28, 'hot') + pijl(92, 34, 103, 22) + bij(82, 45, 'klok liep door', 'clock ran on')],
    [["Vijf ritten om te oefenen, twee achter slot.", "Five rides to practise with, two locked away."],
      rij(5, (i) => vak(18 + i * 22, 44, 17, 26) + rond(26.5 + i * 22, 57, 4, 'hot')) + vak(158, 30, 64, 52, 'chip') + rij(2, (i) => vak(168 + i * 24, 44, 17, 26) + rond(176.5 + i * 24, 57, 4, 'hot')) + bij(72, 94, 'oefenen', 'practise') + bij(190, 98, 'toets', 'test')],
    [["De klok loopt van de deur tot het slot.", "The clock runs from the door to the lock."],
      huis(14, 88, 44) + fiets(94, 80) + vak(192, 62, 22, 20, 'chip') + pad('M197 62v-6a6 6 0 0 1 12 0v6', 'w thick') + pijl(36, 106, 200, 106) + bij(36, 28, 'start', 'start') + bij(203, 40, 'stop', 'stop')],
  ],
  'ai-fiets-raden': [
    [["Een liniaal past bijna langs de punten.", "A ruler almost fits along the dots."],
      assen() + model(3.87, 2.03) + ritten()],
    [["Het ene getal maakt de lijn steiler, het andere schuift hem omhoog.", "One number makes the line steeper, the other shifts it up."],
      lijn(20, 96, 108, 96) + lijn(20, 96, 20, 14) + lijn(20, 92, 104, 62, 'w fine') + lijn(20, 92, 104, 26, 'sig') + pijl(92, 60, 92, 42) + bij(64, 112, 'per kilometer', 'per kilometre') + lijn(136, 96, 224, 96) + lijn(136, 96, 136, 14) + lijn(136, 92, 220, 56, 'w fine') + lijn(136, 66, 220, 30, 'sig') + pijl(178, 70, 178, 54) + bij(180, 112, 'vaste minuten', 'fixed minutes')],
    [["Het verschil tussen de lijn en het punt is 1 minuut.", "The gap between the line and the dot is 1 minute."],
      kader(14, 20, 92, 30, '4 × 5 + 1 = 21', '4 × 5 + 1 = 21', 'chip') + bij(60, 66, 'het model', 'the model') + kader(134, 20, 92, 30, '22', '22') + bij(180, 66, 'echt gemeten', 'really measured') + pijl(60, 74, 106, 92) + pijl(180, 74, 134, 92) + groot(120, 106, '1 minuut', '1 minute')],
    [["Alle verschillen samen worden één fout.", "All differences together become one error."],
      rij(5, (i) => lijn(26 + i * 26, 84, 26 + i * 26, [56, 56, 80, 56, 80][i], 'hot thick') + lijn(18 + i * 26, 84, 34 + i * 26, 84)) + pijl(160, 60, 180, 60) + kader(184, 44, 42, 32, '0,6', '0.6', 'chip') + bij(78, 104, 'verschil per rit', 'difference per ride') + bij(205, 92, 'fout', 'error')],
    [["Draai zolang de fout kleiner wordt.", "Keep turning as long as the error gets smaller."],
      rond(52, 52, 24) + lijn(52, 52, 66, 36, 'hot thick') + rond(116, 52, 24) + lijn(116, 52, 104, 34, 'hot thick') + bij(52, 92, 'per kilometer', 'per kilometre') + bij(116, 92, 'vast', 'fixed') + pad('M164 22L186 50L204 62L226 66', 'sig') + lijn(162, 78, 228, 78) + bij(195, 92, 'fout', 'error')],
  ],
  'ai-fiets-trainen': [
    [["De lijn ligt plat, ver onder alle punten.", "The line lies flat, far below all the dots."],
      assen() + ritten() + lijn(30, 98, 212, 98, 'sig') + rij(5, (i) => lijn(X([1, 2, 3, 5, 6][i]), Y([6, 10, 13, 22, 25][i]) + 6, X([1, 2, 3, 5, 6][i]), 95, 'hot thin'))],
    [["Voel welke kant omlaag gaat en zet een stap.", "Feel which way goes down and take a step."],
      pad('M16 22Q70 104 124 100T226 34', 'w thick') + mens(56, 36) + pijl(76, 58, 100, 82) + bij(122, 116, 'kleinste fout', 'smallest error')],
    [["Elke stap tilt de lijn een stukje op.", "Each step lifts the line a little."],
      assen() + model(0, 0.7, 7, 'w fine') + model(1.3, 0.3, 7, 'w fine') + model(2.19, 0.51, 7, 'w fine') + model(2.8, 0.66) + ritten() + pijl(214, 88, 214, 50)],
    [["Eerst zakt de fout snel, daarna bijna niet meer.", "At first the error drops fast, then hardly at all."],
      pad('M30 10V98H226', 'w') + pad('M34 14C44 80 60 90 100 93S180 95 222 95', 'sig') + bij(58, 14, 'fout', 'error') + bij(196, 113, 'stappen', 'steps')],
    [["Met te grote sprongen kom je steeds hoger uit.", "With jumps that are too big you end up higher and higher."],
      pad('M24 10Q120 190 216 10', 'w thick') + rond(100, 97, 4, 'hot') + pijl(104, 92, 156, 74) + pijl(156, 70, 60, 56) + pijl(62, 50, 192, 40)],
  ],
  'ai-fiets-toetsen': [
    [["De nieuwe ritten liggen vlak bij de lijn.", "The new rides lie close to the line."],
      assen() + model(3.87, 2.03) + ritten() + rit(4, 18, 'hot') + bij(108, 34, 'nieuw', 'new') + pijl(116, 37, 130, 43)],
    [["Voorbij de laatste rit wordt de lijn een gok.", "Beyond the last ride the line becomes a guess."],
      pad('M20 8V100H226', 'w') + rij(5, (i) => rond(28 + i * 9, 92 - i * 4, 3.5)) + lijn(20, 96, 70, 74, 'sig') + pad('M70 74L212 12', 'hot thin') + pad('M70 74Q150 34 176 8', 'w fine') + bij(48, 114, 'gemeten', 'measured') + bij(160, 114, 'nooit gezien', 'never seen')],
    [["De wind staat naast het model, niet erin.", "The wind is beside the model, not inside it."],
      kader(94, 40, 60, 40, 'model', 'model', 'chip') + kader(14, 48, 52, 24, 'afstand', 'distance') + pijl(68, 60, 90, 60) + pijl(158, 60, 180, 60) + kader(184, 48, 44, 24, 'tijd', 'time') + pad('M20 98h42q8 0 8 -7t-7 -6M20 106h56', 'w thick') + bij(98, 110, 'wind', 'wind') + fout(98, 95)],
    [["Een kaartje bij het model zegt waar het voor is.", "A card with the model says what it is for."],
      kader(18, 36, 70, 46, 'model', 'model', 'chip') + pad('M88 58h20', 'w') + vak(108, 18, 116, 84) + goed(122, 42) + bij(172, 40, 'tot 8 kilometer', 'up to 8 kilometres') + goed(122, 64) + bij(172, 62, 'gewone dag', 'ordinary day') + fout(122, 86) + bij(172, 84, 'harde wind', 'strong wind')],
    [["Dezelfde stappen, met veel meer getallen.", "The same steps, with far more numbers."],
      kader(20, 46, 50, 30, '2 getallen', '2 numbers', 'chip') + pijl(76, 61, 102, 61) + rij(6, (r) => rij(9, (k) => rond(114 + k * 13, 20 + r * 15, 4, (r + k) % 4 ? 'part' : 'hot'))) + bij(166, 112, 'miljarden getallen', 'billions of numbers')],
  ],
};
