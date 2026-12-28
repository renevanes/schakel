/** Tekeningen bij Hoe apparaten werken, deel Vliegen (29-17). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, kader, lijn, mens, ovaal, pad, pijl, rij, rond, vak, type Art } from './teken-hulp.ts';

/** Een vliegtuig van opzij met de neus rechts; (x, y) is het midden. */
const toestel = (x: number, y: number, s = 1): string => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + pad('M-46 0q-4 -4 -8 -20h10l12 14h56q18 0 24 8q-6 8 -24 8h-62q-8 0 -8 -10Z', 'part') + pad('M-4 4l-22 18h10l30 -18Z', 'chip') + '</g>';
/** Een vliegtuig van boven met de neus omhoog; (x, y) is het midden. */
const boven = (x: number, y: number, s = 1): string => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + pad('M0 -40q6 6 6 20l44 22v8l-44 -10l-2 22l14 10v6l-18 -5l-18 5v-6l14 -10l-2 -22l-44 10v-8l44 -22q0 -14 6 -20Z', 'part') + '</g>';
/** Een vleugel in doorsnede, schuin in de wind; (x, y) is de voorkant. */
const vleugel = (x: number, y: number, graden = 8): string => '<g transform="rotate(' + graden + ' ' + x + ' ' + y + ')">' + pad('M' + x + ' ' + y + 'q6 -14 34 -14q36 2 66 16q-50 2 -84 4q-16 0 -16 -6Z', 'part') + '</g>';
/** Een drone van boven met vier propellers; (x, y) is het midden. */
const drone = (x: number, y: number, r = 15): string => lijn(x - 28, y - 28, x + 28, y + 28, 'w thick') + lijn(x - 28, y + 28, x + 28, y - 28, 'w thick') + vak(x - 12, y - 12, 24, 24, 'chip') + [[-28, -28], [28, -28], [-28, 28], [28, 28]].map(([a, b]) => rond(x + a, y + b, r)).join('');

export const VLIEGEN_ART: Record<string, Art[]> = {
  'app-waarom-een-vliegtuig-vliegt': [
    [["Wie een zware bal weggooit, rolt zelf achteruit.", "Throw a heavy ball and you roll backwards yourself."],
      mens(90, 40) + vak(66, 72, 48, 5, 'chip') + rond(76, 84, 5) + rond(104, 84, 5) + rond(150, 48, 9, 'hot') + pijl(164, 48, 204, 48) + pijl(60, 60, 24, 60)],
    [["De lucht gaat schuin omlaag, de vleugel wordt omhoog geduwd.", "The air goes slanting down, the wing is pushed up."],
      vleugel(70, 60) + pad('M10 50Q90 24 176 74L214 92', 'arrow') + pad('M10 72Q90 70 160 88L200 106', 'arrow') + pijl(110, 40, 110, 12) + bij(146, 18, 'draagkracht', 'lift')],
    [["Twee keer zo snel is vier keer zoveel draagkracht.", "Twice as fast is four times as much lift."],
      lijn(20, 100, 220, 100, 'w fine') + vak(56, 80, 34, 20) + vak(146, 20, 34, 80, 'hot') + bij(73, 113, '150 km/u', '150 km/h') + bij(163, 113, '300 km/u', '300 km/h') + bij(73, 74, '1 ×') + bij(163, 14, '4 ×')],
    [["Links volgt de lucht de vleugel, rechts laat ze los en wervelt ze.", "On the left the air follows the wing, on the right it lets go and swirls."],
      '<g transform="scale(0.8)">' + vleugel(20, 74, 6) + pad('M8 60Q70 40 136 84', 'arrow') + vleugel(170, 56, 24) + pad('M160 42Q186 18 214 26', 'arrow') + rond(238, 52, 8, 'w') + rond(258, 66, 8, 'w') + rond(270, 88, 8, 'w') + '</g>' + goed(50, 106) + fout(180, 106)],
    [["Omhoog en omlaag even groot, naar voren en naar achteren even groot.", "Up and down equal, forwards and backwards equal."],
      toestel(120, 60) + pijl(120, 44, 120, 12) + pijl(120, 80, 120, 112) + pijl(170, 60, 214, 60) + pijl(62, 60, 22, 60) + bij(158, 20, 'draagkracht', 'lift') + bij(150, 110, 'gewicht', 'weight') + bij(206, 76, 'stuwkracht', 'thrust') + bij(34, 76, 'weerstand', 'drag')],
  ],
  'app-sturen-in-de-lucht': [
    [["Stampen, rollen en gieren.", "Pitch, roll and yaw."],
      toestel(46, 54, 0.6) + pad('M84 40q10 14 0 28', 'arrow') + boven(124, 58, 0.62) + pad('M150 40a30 30 0 0 1 4 30', 'arrow') + rond(200, 56, 8) + lijn(172, 64, 228, 48, 'w thick') + pad('M174 40q10 -14 24 -14', 'arrow') + bij(46, 104, 'stampen', 'pitch') + bij(124, 104, 'gieren', 'yaw') + bij(200, 104, 'rollen', 'roll')],
    [["Rolroeren aan de vleugels, hoogteroer en richtingsroer aan de staart.", "Ailerons on the wings, elevator and rudder on the tail."],
      boven(120, 60, 1.1) + vak(68, 68, 22, 6, 'hot') + vak(150, 68, 22, 6, 'hot') + bij(40, 66, 'rolroer', 'aileron') + bij(202, 66, 'rolroer', 'aileron') + bij(186, 107, 'hoogteroer', 'elevator') + lijn(140, 100, 152, 104, 'w fine')],
    [["De draagkracht wijst schuin en trekt het toestel de bocht in.", "The lift points at an angle and pulls the aircraft into the turn."],
      lijn(60, 90, 180, 40, 'w thick') + rond(120, 64, 11) + pijl(120, 64, 94, 12) + pad('M120 64V12M120 64H94', 'w dash') + pijl(120, 78, 120, 114) + bij(58, 22, 'draagkracht', 'lift') + bij(152, 112, 'gewicht', 'weight')],
    [["Een computer zit tussen de stuurknuppel en het roer.", "A computer sits between the stick and the control surface."],
      lijn(34, 84, 42, 44, 'w thick') + rond(43, 40, 7, 'hot') + vak(18, 84, 34, 10, 'chip') + pijl(60, 64, 88, 64) + kader(92, 50, 58, 28, 'computer', 'computer', 'chip') + pijl(154, 64, 180, 64) + vak(184, 50, 20, 28) + lijn(204, 64, 228, 78, 'w thick') + bij(34, 108, 'piloot', 'pilot') + bij(206, 100, 'roer', 'surface')],
    [["De staart werkt als de veren van een pijl.", "The tail works like the feathers of an arrow."],
      lijn(30, 34, 170, 34, 'w thick') + pad('M170 26l18 8l-18 8Z', 'chip') + pad('M30 34l-12 -10h16l10 10l-10 10h-16Z', 'hot') + toestel(110, 84, 0.9)],
  ],
  'app-de-straalmotor': [
    [["Lucht gaat naar links, de ballon schiet naar rechts.", "Air goes left, the balloon shoots right."],
      ovaal(140, 56, 42, 30, 'hot') + pad('M98 50l-14 -6v24l14 -6Z', 'part') + pijl(76, 50, 30, 42) + pijl(76, 62, 30, 72) + pijl(190, 56, 226, 56) + bij(44, 98, 'lucht', 'air')],
    [["Van links naar rechts: aanzuigen, samenpersen, verbranden, uitblazen.", "From left to right: suck, squeeze, burn, blow."],
      pad('M20 20L90 36H150L220 26V94L150 84H90L20 100Z', 'part') + rij(4, (i) => lijn(34 + i * 16, 30 + i * 4, 34 + i * 16, 90 - i * 4)) + vak(100, 46, 40, 28, 'hot') + lijn(160, 40, 160, 80) + pijl(176, 60, 214, 60) + bij(58, 112, 'persen', 'squeeze') + bij(120, 112, 'branden', 'burn') + bij(190, 112, 'blazen', 'blow')],
    [["Het hete gas draait de turbine, en die draait via de as de voorkant.", "The hot gas turns the turbine, which turns the front through the shaft."],
      lijn(40, 60, 190, 60, 'w thick') + ovaal(46, 60, 8, 40) + ovaal(74, 60, 6, 30) + ovaal(180, 60, 8, 32, 'hot') + pijl(130, 36, 168, 36) + pijl(130, 84, 168, 84) + pad('M60 14a18 10 0 0 1 24 2', 'arrow') + bij(180, 112, 'turbine') + bij(60, 112, 'schoepen', 'blades') + bij(112, 30, 'heet gas', 'hot gas')],
    [["De meeste lucht gaat om de hete kern heen.", "Most of the air goes around the hot core."],
      rond(70, 60, 46) + rij(12, (i) => { const a = (i * Math.PI) / 6; return lijn(70 + Math.cos(a) * 12, 60 + Math.sin(a) * 12, 70 + Math.cos(a + 0.3) * 42, 60 + Math.sin(a + 0.3) * 42); }) + rond(70, 60, 11, 'chip') + pijl(136, 26, 214, 26) + pijl(136, 94, 214, 94) + pad('M136 60H200', 'sig') + bij(176, 16, 'koel, veel', 'cool, a lot') + bij(176, 54, 'heet, weinig', 'hot, a little')],
    [["Met één motor kan een groot vliegtuig veilig verder.", "With one engine a big aeroplane can safely fly on."],
      boven(120, 60, 1.15) + vak(88, 50, 10, 20, 'chip') + vak(142, 50, 10, 20, 'hot') + fout(58, 40) + goed(182, 40)],
  ],
  'app-hoe-een-drone-stil-hangt': [
    [["Lucht omlaag, drone omhoog, en samen precies het gewicht.", "Air down, drone up, and together exactly the weight."],
      lijn(60, 50, 180, 50, 'w thick') + vak(100, 42, 40, 18, 'chip') + ovaal(60, 42, 30, 4, 'hot') + ovaal(180, 42, 30, 4, 'hot') + pijl(46, 60, 46, 100) + pijl(74, 60, 74, 100) + pijl(166, 60, 166, 100) + pijl(194, 60, 194, 100) + pijl(120, 34, 120, 8)],
    [["Propellers schuin tegenover elkaar draaien dezelfde kant op.", "Propellers diagonally opposite turn the same way."],
      drone(120, 60, 18) + pad('M80 26a13 13 0 1 1 8 18', 'arrow') + pad('M140 94a13 13 0 1 0 16 -14', 'arrow') + pad('M160 26a13 13 0 1 0 -8 18', 'arrow') + pad('M100 94a13 13 0 1 1 -16 -14', 'arrow')],
    [["Achter sneller, dan kantelt de drone en vliegt hij vooruit.", "Faster at the back, then the drone tilts and flies forwards."],
      '<g transform="rotate(16 110 56)">' + lijn(50, 56, 170, 56, 'w thick') + vak(92, 48, 36, 16, 'chip') + ovaal(50, 48, 28, 4, 'hot') + ovaal(170, 48, 28, 4) + '</g>' + pijl(180, 40, 224, 40) + pijl(60, 60, 40, 104) + bij(40, 18, 'sneller', 'faster')],
    [["Meten, vergelijken, bijsturen, en meteen weer opnieuw.", "Measure, compare, adjust, and straight away again."],
      kader(14, 46, 58, 26, 'meten', 'measure') + pijl(74, 59, 90, 59) + kader(92, 46, 58, 26, 'rekenen', 'compute', 'chip') + pijl(152, 59, 168, 59) + kader(170, 46, 58, 26, 'motoren', 'motors') + pad('M199 76V98H43V80', 'arrow') + pad('M38 86L43 78L48 86', 'arrow')],
    [["Onder 120 meter, in het zicht, en niet bij een vliegveld.", "Below 120 metres, in sight, and not near an airport."],
      lijn(20, 104, 220, 104) + mens(50, 70) + pad('M20 26H220', 'w dash') + bij(196, 20, '120 m') + vak(120, 56, 20, 8, 'chip') + ovaal(114, 54, 9, 2.5) + ovaal(146, 54, 9, 2.5) + pad('M62 66L112 60', 'w dash') + toestel(196, 90, 0.4) + fout(196, 74)],
  ],
  'app-de-automatische-piloot': [
    [["De piloot kiest de hoogte, de computer houdt hem vast.", "The pilot chooses the height, the computer holds it."],
      pad('M10 60H230', 'w dash') + pad('M10 60C40 44 60 76 90 62S140 54 160 60', 'sig') + toestel(196, 60, 0.6) + kader(14, 88, 84, 20, 'hoogte: 11 km', 'height: 11 km', 'chip')],
    [["Een rij punten, en bij elk punt een hoogte.", "A row of points, with a height at each."],
      pad('M20 96L60 40H160L220 96', 'sig') + rond(20, 96, 5, 'hot') + rond(60, 40, 5, 'hot') + rond(110, 40, 5, 'hot') + rond(160, 40, 5, 'hot') + rond(220, 96, 5, 'hot') + bij(110, 28, '11 km') + bij(34, 114, 'vertrek', 'departure') + bij(204, 114, 'landing')],
    [["Een radiobundel wijst schuin omhoog vanaf de baan.", "A radio beam points up at an angle from the runway."],
      vak(170, 98, 60, 6, 'chip') + pad('M176 96L20 26L20 52Z', 'part') + toestel(84, 58, 0.5) + bij(200, 116, 'landingsbaan', 'runway') + bij(60, 84, 'radiobundel', 'radio beam')],
    [["Twee zeggen hetzelfde, dus die tellen.", "Two say the same, so those count."],
      kader(30, 20, 60, 22, '11000 m', '11000 m', 'chip') + kader(30, 50, 60, 22, '11000 m', '11000 m', 'chip') + kader(30, 80, 60, 22, '9200 m', '9200 m', 'chip') + pijl(94, 31, 146, 54) + pijl(94, 61, 146, 60) + fout(112, 96) + kader(150, 48, 70, 24, '11000 m')],
    [["De een vliegt, de ander controleert.", "One flies, the other checks."],
      mens(70, 44) + mens(170, 44) + vak(30, 84, 180, 22, 'chip') + rij(5, (i) => rond(56 + i * 32, 95, 6)) + pijl(154, 40, 90, 40) + bij(120, 30, 'klopt het?', 'is it right?')],
  ],
};
