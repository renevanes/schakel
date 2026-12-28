/** Tekeningen bij Hoe apparaten werken, deel Trein en spoor (29-19). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, kader, lijn, mens, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een trein van opzij met de neus rechts; (x, y) is linksonder op de rails, w is de lengte. Een korte trein heeft één raam en twee wielen. */
const trein = (x: number, y: number, w = 80): string => {
  const ramen = (w - 24) / 3 - 5 >= 2 ? 3 : 1, stap = (w - 24) / ramen, wielen = ramen === 3 ? 4 : 2;
  return pad('M' + x + ' ' + (y - 6) + 'v-26q0 -4 4 -4h' + (w - 18) + 'q10 0 14 22v8Z', 'part') + rij(ramen, (i) => vak(x + 8 + i * stap, y - 28, stap - 5, 9, 'chip')) + rij(wielen, (i) => rond(x + 10 + i * ((w - 22) / (wielen - 1)), y - 4, 4, 'chip'));
};
/** Een stuk rails met dwarsliggers; (x, y) is de bovenkant. */
const rails = (x: number, y: number, w: number): string => lijn(x, y, x + w, y, 'w thick') + rij(Math.floor(w / 16), (i) => lijn(x + 8 + i * 16, y + 2, x + 8 + i * 16, y + 7));
/** Een lichtsein met drie lampen; brandt is 0 (groen), 1 (geel) of 2 (rood). */
const sein = (x: number, y: number, brandt: number): string => vak(x - 9, y - 58, 18, 40, 'chip') + rij(3, (i) => rond(x, y - 51 + i * 13, 4.5, i === brandt ? 'hot' : 'part')) + lijn(x, y - 18, x, y, 'w thick');

export const TREIN_ART: Record<string, Art[]> = {
  'app-stroom-van-de-bovenleiding': [
    [["De beugel op het dak glijdt langs de draad.", "The arm on the roof slides along the wire."],
      lijn(12, 22, 228, 22, 'hot thin') + trein(60, 98, 120) + pad('M108 62L124 42L112 24M104 24H122', 'w thick') + rails(12, 98, 216) + bij(176, 40, 'beugel', 'arm') + bij(38, 14, 'draad', 'wire')],
    [["De stroom gaat rond: draad, trein, rails.", "The current goes round: wire, train, rails."],
      kader(8, 44, 46, 34, 'voeding', 'supply', 'chip') + pad('M30 42V22H142', 'arrow') + pad('M142 22V60', 'hot thin') + trein(100, 98, 90) + rails(60, 98, 166) + pad('M96 110H30V82', 'arrow') + bij(88, 14, 'heen', 'out') + bij(66, 118, 'terug', 'back')],
    [["Van boven gezien gaat de draad heen en weer.", "Seen from above, the wire goes back and forth."],
      rij(2, (i) => lijn(14, 40 + i * 40, 226, 40 + i * 40, 'w thick')) + rij(12, (i) => lijn(22 + i * 18, 34, 22 + i * 18, 86, 'w fine')) + pad('M14 50L70 70L126 50L182 70L226 54', 'sig') + vak(120, 42, 8, 36, 'chip') + bij(124, 104, 'strip op het dak', 'strip on the roof')],
    [["De ene trein remt en de andere trekt op.", "One train brakes and the other pulls away."],
      lijn(10, 22, 230, 22, 'hot thin') + trein(14, 98, 78) + trein(146, 98, 78) + pad('M52 60V28', 'arrow') + pad('M186 28V58', 'arrow') + pijl(84, 34, 152, 34) + rails(10, 98, 220) + bij(52, 118, 'remt', 'brakes') + bij(186, 118, 'trekt op', 'pulls away')],
    [["Op een wagon klimmen is levensgevaarlijk.", "Climbing on a wagon is deadly dangerous."],
      lijn(12, 18, 228, 18, 'hot thin') + vak(30, 60, 100, 34, 'part') + rond(50, 97, 5, 'chip') + rond(110, 97, 5, 'chip') + mens(80, 32) + pad('M80 22l-4 -2l6 -1', 'hot thin') + fout(112, 44) + rails(12, 102, 216) + ovaal(188, 13, 9, 5, 'chip') + goed(208, 36)],
  ],
  'app-is-het-spoor-vrij': [
    [["Vanaf dezelfde snelheid stopt een auto veel eerder.", "From the same speed a car stops much sooner."],
      rails(12, 46, 216) + trein(12, 46, 46) + pijl(62, 28, 222, 28) + lijn(12, 100, 228, 100, 'w thick') + pad('M14 94v-10h8l5 -8h14l6 8h6v10Z', 'chip') + pijl(58, 88, 78, 88) + bij(146, 18, 'bijna 1 kilometer', 'almost 1 kilometre') + bij(110, 91, '95 meter', '95 metres')],
    [["In elk stuk spoor zit hooguit één trein.", "Each section of track holds one train at most."],
      rails(8, 80, 224) + rij(3, (i) => lijn(64 + i * 56, 34, 64 + i * 56, 96, 'w fine')) + trein(124, 80, 42) + trein(12, 80, 42) + bij(36, 28, '1') + bij(92, 28, '2') + bij(148, 28, '3') + bij(204, 28, '4') + bij(92, 112, 'leeg houden', 'keep empty') + pijl(92, 104, 92, 94)],
    [["Links brandt het lampje, rechts maakt de trein kortsluiting.", "On the left the light is on, on the right the train makes a short circuit."],
      rij(2, (k) => lijn(14 + k * 116, 36, 110 + k * 116, 36, 'w thick') + lijn(14 + k * 116, 84, 110 + k * 116, 84, 'w thick') + vak(8 + k * 116, 50, 14, 20, 'chip') + lijn(15 + k * 116, 36, 15 + k * 116, 50) + lijn(15 + k * 116, 70, 15 + k * 116, 84) + lijn(102 + k * 116, 36, 102 + k * 116, 84) + rond(102 + k * 116, 60, 8, k ? 'part' : 'hot')) + lijn(176, 32, 176, 88, 'w thick') + vak(170, 30, 12, 10, 'chip') + vak(170, 80, 12, 10, 'chip') + bij(60, 106, 'vrij', 'clear') + bij(176, 106, 'bezet', 'occupied')],
    [["Erin geteld, eruit geteld: gelijk is leeg.", "Counted in, counted out: equal means empty."],
      rails(10, 72, 220) + trein(76, 72, 80) + vak(44, 78, 14, 10, 'hot') + vak(186, 78, 14, 10, 'hot') + kader(28, 96, 46, 20, '16 in', '16 in') + kader(168, 96, 50, 20, '0 uit', '0 out') + pijl(162, 46, 196, 46)],
    [["Een laagje blad zit tussen wiel en rail.", "A layer of leaf sits between wheel and rail."],
      rond(120, 48, 34, 'part') + rond(120, 48, 6, 'chip') + vak(20, 90, 200, 12, 'part') + vak(86, 83, 68, 7, 'hot') + pijl(60, 30, 78, 40) + pad('M190 60q-14 -18 6 -30q14 16 -6 30Z', 'hot') + bij(188, 76, 'blad', 'leaf') + bij(38, 112, 'rail', 'rail')],
  ],
  'app-seinen-en-wissels': [
    [["Geel waarschuwt één sein van tevoren.", "Yellow warns one signal beforehand."],
      rails(8, 98, 224) + sein(56, 96, 0) + sein(128, 96, 1) + sein(200, 96, 2) + trein(4, 98, 34) + bij(56, 28, 'groen', 'green') + bij(128, 28, 'geel', 'yellow') + bij(200, 28, 'rood', 'red')],
    [["Twee puntige rails kiezen de weg.", "Two pointed rails choose the way."],
      lijn(10, 50, 230, 50, 'w thick') + lijn(10, 80, 100, 80, 'w thick') + lijn(136, 80, 230, 80, 'w thick') + pad('M58 53Q120 56 220 112', 'w thick') + pad('M44 78Q110 82 172 114', 'w thick') + pad('M60 54L112 60', 'hot thin') + pijl(20, 65, 44, 65) + bij(196, 40, 'rechtdoor', 'straight on') + bij(74, 104, 'afslaan', 'turn off')],
    [["Alles moet kloppen, anders blijft het rood.", "Everything must be right, otherwise it stays red."],
      kader(10, 12, 92, 22, 'wissel vast', 'points locked') + kader(10, 48, 92, 22, 'spoor leeg', 'track empty') + kader(10, 84, 92, 22, 'niemand kruist', 'none crossing') + pijl(106, 23, 136, 48) + pijl(106, 59, 132, 59) + pijl(106, 95, 136, 70) + kader(136, 44, 36, 30, 'EN', 'AND', 'chip') + pijl(176, 59, 196, 59) + sein(212, 104, 0)],
    [["Een klontje ijs houdt de wissel open.", "A lump of ice keeps the points open."],
      lijn(14, 40, 226, 40, 'w thick') + pad('M30 74Q120 74 204 54', 'w thick') + rond(176, 48, 5, 'hot') + rond(162, 52, 5, 'hot') + sein(214, 112, 2) + bij(150, 80, 'ijs', 'ice') + pijl(152, 70, 164, 60) + rij(3, (i) => pad('M' + (40 + i * 22) + ' 100q5 -6 0 -12t0 -12', 'hot thin')) + bij(100, 112, 'verwarming', 'heating')],
    [["De mens vraagt, de beveiliging beslist.", "The person asks, the protection decides."],
      mens(34, 44) + kader(62, 40, 50, 34, 'plan', 'plan') + pijl(116, 57, 134, 57) + kader(136, 36, 60, 42, 'mag dit?', 'allowed?', 'chip') + pijl(200, 48, 222, 34) + pijl(200, 68, 222, 84) + goed(228, 26) + fout(228, 98)],
  ],
  'app-een-trein-die-zelf-remt': [
    [["Eén gemist sein mag nooit een ramp worden.", "One missed signal must never become a disaster."],
      rails(10, 98, 220) + trein(14, 98, 70) + rij(4, (i) => pad('M' + (92 + (i % 2) * 14) + ' ' + (30 + i * 16) + 'q12 -8 24 0t24 0t24 0', 'w fine')) + sein(206, 96, 1) + bij(128, 20, 'mist', 'fog')],
    [["Een ritme in de rails wordt een snelheid in de cabine.", "A rhythm in the rails becomes a speed in the cab."],
      rails(8, 90, 224) + trein(112, 90, 100) + pad('M12 80h8v-10h8v10h8v-10h8v10h8v-10h8v10h8v-10h8v10h12', 'sig') + vak(100, 78, 9, 10, 'hot') + kader(142, 12, 46, 24, '80', '80', 'chip') + pad('M106 74Q108 24 138 24', 'arrow') + bij(50, 56, 'ritme', 'rhythm')],
    [["Hoe dichter bij rood, hoe langzamer je moet gaan.", "The closer to red, the slower you must go."],
      rails(8, 96, 224) + rij(3, (i) => vak([44, 134, 190][i], 88, 14, 7, 'hot')) + pad('M30 26Q150 34 206 84', 'arrow') + sein(218, 94, 2) + bij(51, 80, '120 m') + bij(141, 80, '30 m') + bij(186, 80, '3 m')],
    [["Zolang je onder de lijn blijft, grijpt hij niet in.", "As long as you stay below the line, it does not step in."],
      pad('M24 14V98H222', 'w') + pad('M24 30H100Q176 34 208 98', 'sig') + pad('M24 44H84Q150 52 196 98', 'arrow') + bij(178, 40, 'grens', 'limit') + bij(78, 66, 'de trein', 'the train') + bij(200, 112, 'stop', 'stop') + bij(52, 112, 'afstand', 'distance')],
    [["In een dichte tunnel kan het zonder machinist.", "In a closed tunnel it works without a driver."],
      vak(10, 28, 100, 68, 'chip') + trein(22, 88, 72) + vak(130, 28, 100, 68, 'part') + rails(134, 86, 92) + pad('M188 84L214 62M200 74L196 60M206 68L216 74', 'w thick') + mens(156, 44) + goed(60, 112) + fout(180, 112)],
  ],
};
