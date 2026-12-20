/**
 * Tekeningen bij het pad Energie en elektriciteit: het verhaal Waar energie vandaan komt en de hoofdstukken Wat energie is en Warmte.
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen (lesson-art-energie-vak.ts).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const path = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const dot = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** De zon met acht stralen. */
const zon = (x: number, y: number, r = 10): string => dot(x, y, r, 'sun') +
  [0, 45, 90, 135, 180, 225, 270, 315].map((d) => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return line(+(x + c * (r + 3)).toFixed(1), +(y + s * (r + 3)).toFixed(1), +(x + c * (r + 8)).toFixed(1), +(y + s * (r + 8)).toFixed(1), 'sig hot'); }).join('');
/** Drie golvende warmtestreepjes die opstijgen vanaf (x, y). */
const warmte = (x: number, y: number): string => [0, 8, 16].map((d) => path('M' + (x + d) + ' ' + y + 'q-4 -6 0 -12q4 -6 0 -12', 'heat')).join('');
/** Een vlammetje met de voet op (x, y). */
const vlam = (x: number, y: number, s = 1): string => path('M' + x + ' ' + y + 'c' + -10 * s + ' 0 ' + -12 * s + ' ' + -12 * s + ' ' + -4 * s + ' ' + -22 * s + 'c0 ' + 8 * s + ' ' + 6 * s + ' ' + 8 * s + ' ' + 6 * s + ' ' + 2 * s + 'c' + 4 * s + ' ' + 6 * s + ' ' + 10 * s + ' ' + 10 * s + ' ' + 6 * s + ' ' + 18 * s + 'c' + -2 * s + ' ' + 2 * s + ' ' + -4 * s + ' ' + 2 * s + ' ' + -8 * s + ' ' + 2 * s + 'z', 'hot');
/** Een lampje: bol met voetje; aan of uit. */
const lamp = (x: number, y: number, aan = true): string => dot(x, y, 10, 'lamp' + (aan ? ' on' : '')) + box(x - 5, y + 9, 10, 8, 'part');
/** Een huisje met de onderkant links op (x, y). */
const huis = (x: number, y: number, w = 40, h = 30): string => path('M' + x + ' ' + y + 'v' + -h + 'l' + w / 2 + ' ' + -w / 2.5 + 'l' + w / 2 + ' ' + w / 2.5 + 'v' + h + 'z', 'house');
/** Een batterij liggend, plus rechts. */
const batterij = (x: number, y: number, w = 40, h = 20, vol = 1): string => box(x, y, w, h, 'part') + box(x + w, y + h / 2 - 4, 4, 8, 'chip') + (vol > 0 ? '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + ((w - 6) * vol).toFixed(1) + '" height="' + (h - 6) + '" class="bar strong"/>' : '');
/** Een poppetje met de voeten op (x, y). */
const mens = (x: number, y: number): string => dot(x, y - 36, 6) + line(x, y - 30, x, y - 12) + line(x, y - 12, x - 7, y) + line(x, y - 12, x + 7, y) + line(x - 9, y - 24, x + 9, y - 24);
/** Een thermometer met de bol op (x, y); vul van 0 tot 1. */
const thermo = (x: number, y: number, vul: number, h = 60): string => box(x - 5, y - h, 10, h, 'paper') + dot(x, y + 4, 8, 'sun') +
  '<rect x="' + (x - 2) + '" y="' + (y - (h - 6) * vul).toFixed(1) + '" width="4" height="' + ((h - 6) * vul).toFixed(1) + '" class="bar hot"/>';
/** Een windmolen met de mast op (x, y) en de naaf op hoogte h. */
const molen = (x: number, y: number, h = 50): string => path('M' + (x - 3) + ' ' + y + 'l2 ' + -h + 'h2l2 ' + h + 'z', 'part') +
  [0, 120, 240].map((d) => '<path transform="rotate(' + d + ' ' + x + ' ' + (y - h) + ')" d="M' + x + ' ' + (y - h) + 'q5 -10 0 -22q-5 12 0 22z" class="blade"/>').join('') + dot(x, y - h, 3, 'chip');
/** Een rij kleine deeltjes met trillende streepjes: snel (veel streepjes) of langzaam. */
const deeltjes = (x: number, y: number, n: number, snel: boolean): string => Array.from({ length: n }, (_, i) => {
  const cx = x + (i % 4) * 16, cy = y + Math.floor(i / 4) * 26;
  return dot(cx, cy, 4, 'electron') + (snel ? path('M' + (cx - 3) + ' ' + (cy - 8) + 'l3 -3l3 3M' + (cx - 3) + ' ' + (cy + 8) + 'l3 3l3 -3', 'w fine') : '');
}).join('');
/** Een pijl met een kop naar rechts. */
const pijl = (x1: number, y: number, x2: number): string => arrow(x1, y, x2, y) + path('M' + (x2 - 6) + ' ' + (y - 5) + 'L' + x2 + ' ' + y + 'L' + (x2 - 6) + ' ' + (y + 5), 'arrow');
/** Een staaf in een staafdiagram, onderkant op y. */
const staaf = (x: number, y: number, w: number, h: number, cls = 'bar'): string => '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" class="' + cls + '"/>';

export const ENERGIE_ART: Record<string, Art[]> = {
  /* ---------------------------------------------------------------- Het verhaal: Waar energie vandaan komt */
  'verhaal-energie-van-de-zon': [
    [['Energie zie je niet, maar je ziet wel wat ze doet: iets beweegt, wordt warm of geeft licht.', 'You cannot see energy, but you can see what it does: something moves, gets warm or gives light.'],
      dot(46, 74, 16, 'part') + dot(46, 74, 4, 'chip') + path('M20 96h52', 'w') + path('M74 74h14M70 66h10', 'w fine') + tx(46, 112, L('beweging', 'movement'), 'mid tiny') +
      box(100, 60, 40, 36, 'part') + warmte(108, 56) + tx(120, 112, L('warmte', 'heat'), 'mid tiny') + lamp(196, 66) + tx(196, 112, L('licht', 'light'), 'mid tiny')],
    [['Een plant maakt van zonlicht suiker en zetmeel; jouw spieren werken daarop.', 'A plant turns sunlight into sugar and starch; your muscles run on that.'],
      zon(30, 28) + path('M44 40l20 18', 'ray') + path('M76 100V56M76 74l-12 -10M76 66l12 -10', 'copper') + tx(76, 114, L('graan', 'grain'), 'mid tiny') +
      pijl(98, 76, 126) + box(132, 60, 34, 26, 'wood') + tx(149, 100, L('brood', 'bread'), 'mid tiny') + pijl(172, 76, 192) + mens(212, 100)],
    [['De zon verwarmt lucht en zee: zo ontstaan wind en regen.', 'The Sun heats air and sea: that is how wind and rain come about.'],
      zon(30, 26) + path('M10 104q20 -6 40 0t40 0t40 0', 'sig') + tx(50, 116, L('zee', 'sea'), 'mid tiny') + path('M60 90v-20M70 86v-24M80 90v-20', 'sig dash') +
      path('M120 40q10 -14 26 -6q14 -8 24 6q10 2 6 12h-56q-8 -6 0 -12z', 'paper') + path('M134 58l-4 10M150 58l-4 10M166 58l-4 10', 'sig') + tx(150, 30, L('regen', 'rain'), 'mid tiny') +
      molen(212, 104, 46) + tx(212, 116, L('wind', 'wind'), 'mid tiny')],
    [['Oude bossen en plankton werden onder de grond in miljoenen jaren kolen, olie en gas.', 'Ancient forests and plankton became coal, oil and gas underground over millions of years.'],
      path('M10 44h220', 'w') + path('M30 44v-20l-8 6M30 30l8 -6M60 44v-24l-8 6M60 30l8 -6', 'copper') + tx(46, 14, L('bos', 'forest'), 'mid tiny') +
      box(14, 56, 212, 18, 'paper') + box(14, 78, 212, 18, 'paper') + box(30, 100, 60, 12, 'chip') + tx(60, 109, L('kolen', 'coal'), 'mid tiny chiptx') +
      box(110, 100, 50, 12, 'chip') + tx(135, 109, L('olie', 'oil'), 'mid tiny chiptx') + box(170, 100, 50, 12, 'chip') + tx(195, 109, 'gas', 'mid tiny chiptx') + tx(160, 68, L('miljoenen jaren', 'millions of years'), 'mid tiny')],
    [['Eb en vloed komen van de maan, aardwarmte uit de diepte en kernenergie uit zware atomen.', 'Tides come from the Moon, geothermal heat from deep down and nuclear energy from heavy atoms.'],
      dot(28, 30, 12, 'paper') + path('M10 70q10 -8 20 0t20 0t20 0', 'sig') + tx(40, 96, L('eb en vloed', 'tides'), 'mid tiny') +
      path('M96 40h52v60h-52z', 'paper') + path('M122 100V56', 'copper') + path('M104 92q18 -10 36 0', 'heat') + tx(122, 112, L('aardwarmte', 'geothermal'), 'mid tiny') +
      dot(196, 60, 6, 'chip') + dot(186, 54, 6, 'chip') + dot(206, 54, 6, 'chip') + dot(190, 68, 6, 'chip') + dot(204, 68, 6, 'chip') + tx(196, 96, L('kern', 'nucleus'), 'mid tiny')],
  ],
  'verhaal-energie-van-vuur-tot-stopcontact': [
    [['Vuur gaf mensen warmte, licht en gaar eten.', 'Fire gave people warmth, light and cooked food.'],
      path('M80 100l40 -14M80 86l40 14', 'copper') + vlam(100, 88, 2) + warmte(140, 74) + mens(196, 104) + tx(100, 116, L('vuur', 'fire'), 'mid tiny')],
    [['Een waterrad en een windmolen lieten de natuur het zware werk doen.', 'A water wheel and a windmill let nature do the heavy work.'],
      dot(60, 64, 28, 'part') + [0, 45, 90, 135].map((d) => '<path transform="rotate(' + d + ' 60 64)" d="M32 64H88" class="w"/>').join('') + path('M14 96q16 -6 30 0t30 0t30 0', 'sig') + tx(60, 114, L('waterrad', 'water wheel'), 'mid tiny') +
      molen(176, 104, 54) + tx(176, 116, L('windmolen', 'windmill'), 'mid tiny')],
    [['In een stoommachine duwt stoom van brandende kolen een zuiger heen en weer.', 'In a steam engine, steam from burning coal pushes a piston back and forth.'],
      box(14, 50, 56, 44, 'part') + vlam(42, 92, 0.9) + path('M70 60h30', 'w thick') + warmte(76, 56) + box(100, 46, 80, 32, 'paper') + box(130, 50, 12, 24, 'chip') + line(142, 62, 200, 62, 'w thick') +
      dot(212, 62, 14, 'part') + tx(42, 108, L('kolen', 'coal'), 'mid tiny') + tx(140, 96, L('zuiger', 'piston'), 'mid tiny')],
    [['Een centrale stuurt energie door een draad; thuis wordt het licht, warmte of beweging.', 'A power station sends energy through a wire; at home it becomes light, heat or movement.'],
      box(14, 50, 46, 46, 'part') + box(24, 26, 10, 24, 'part') + tx(37, 110, L('centrale', 'station'), 'mid tiny') + path('M60 60h44', 'copper') + path('M62 60h40', 'flow') +
      huis(104, 100, 50, 40) + lamp(178, 30) + warmte(170, 74) + dot(214, 66, 10, 'part') + dot(214, 66, 3, 'chip') + path('M154 70l12 -30M154 78h10M154 86l52 -18', 'w fine')],
    [['De hele dag zet iets energie om, van de douche ’s ochtends tot de lamp ’s avonds.', 'All day long something converts energy, from the shower in the morning to the lamp in the evening.'],
      ['06', '08', '12', '17', '22'].map((u, i) => box(10 + i * 46, 40, 40, 40, 'paper') + tx(30 + i * 46, 96, u + ':00', 'mid tiny')).join('') +
      path('M24 52v10M30 52v14M36 52v10', 'sig') + box(64, 58, 24, 14, 'part') + warmte(66, 56) + box(104, 52, 32, 18, 'part') + dot(110, 72, 3, 'chip') + dot(130, 72, 3, 'chip') +
      box(160, 46, 14, 26, 'chip') + lamp(214, 56)],
  ],
  'verhaal-energie-bronnen-die-opraken': [
    [['Kolen, olie en gas raken op; zon, wind en water komen elke dag terug.', 'Coal, oil and gas run out; sun, wind and water come back every day.'],
      box(20, 30, 80, 70, 'paper') + staaf(36, 92, 16, 50, 'bar weak') + staaf(58, 92, 16, 30, 'bar weak') + staaf(80, 92, 10, 10, 'bar weak') + tx(60, 112, L('raakt op', 'runs out'), 'mid tiny') +
      zon(150, 50) + molen(206, 100, 44) + path('M140 92q14 -10 30 0', 'arrow') + tx(176, 112, L('komt terug', 'comes back'), 'mid tiny')],
    [['Bij verbranden komt kooldioxide vrij; dat houdt warmte bij de aarde vast.', 'Burning releases carbon dioxide, which holds warmth near the Earth.'],
      vlam(40, 96, 1.4) + path('M44 66q-6 -14 4 -26', 'w dash') + tx(56, 30, 'CO₂', 'small') + path('M90 20q60 -10 140 0', 'sig dash') +
      dot(160, 92, 22, 'part') + path('M160 70v-30', 'ray') + path('M176 74l20 -40', 'ray') + path('M196 34l-14 -14', 'heat') + tx(160, 118, L('aarde', 'Earth'), 'mid tiny')],
    [['Zonnestroom komt overdag; ’s avonds moet je hem bewaard hebben.', 'Solar power comes in the day; in the evening you need to have stored it.'],
      line(20, 96, 220, 96, 'w fine') + path('M40 96q60 -110 120 0', 'w thick') + tx(100, 112, L('overdag', 'daytime'), 'mid tiny') + zon(100, 26, 7) +
      dot(200, 40, 8, 'paper') + batterij(178, 64, 36, 18, 0.7) + tx(196, 112, L('avond', 'evening'), 'mid tiny')],
    [['Een ledlamp geeft hetzelfde licht met veel minder stroom.', 'An LED lamp gives the same light with much less electricity.'],
      lamp(60, 50) + warmte(48, 32) + staaf(44, 108, 32, 30, 'bar weak') + tx(60, 74 - 2, '60 W', 'mid tiny') +
      lamp(176, 50) + staaf(168, 108, 16, 4, 'bar strong') + tx(176, 72, '8 W', 'mid tiny')],
    [['Nederland ging van Gronings gas naar windmolens op zee en zonnepanelen op daken.', 'The Netherlands went from Groningen gas to offshore wind turbines and solar panels on roofs.'],
      vlam(40, 80, 1.2) + tx(40, 100, L('gas', 'gas'), 'mid tiny') + tx(40, 112, '1960', 'mid tiny') + pijl(70, 70, 110) +
      molen(140, 92, 46) + path('M120 96q10 -6 20 0t20 0', 'sig') + huis(176, 92, 44, 26) + path('M180 66l20 -16l20 16', 'w thick') + tx(170, 112, '2024', 'mid tiny')],
  ],

  /* ---------------------------------------------------------------- Wat energie is */
  'energie-vormen-van-energie': [
    [['Hoe zwaarder en sneller iets gaat, hoe meer bewegingsenergie het heeft.', 'The heavier and faster something goes, the more movement energy it has.'],
      dot(40, 84, 8, 'part') + path('M20 84h8', 'w fine') + tx(40, 108, L('langzaam', 'slow'), 'mid tiny') + dot(140, 76, 16, 'part') + path('M100 72h20M96 80h24', 'w') + tx(140, 108, L('snel en zwaar', 'fast and heavy'), 'mid tiny') + line(10, 92, 230, 92, 'w fine')],
    [['Water hoog in een stuwmeer heeft energie omdat het naar beneden kan.', 'Water high up in a reservoir has energy because it can fall down.'],
      path('M10 40h60v20h-60z', 'paper') + path('M12 44q14 -4 28 0t28 0', 'sig') + path('M70 52q30 4 40 50', 'sig thick') + path('M102 104h40', 'w') + dot(120, 96, 10, 'part') +
      line(190, 40, 190, 100, 'w fine') + path('M184 46l6 -6l6 6', 'w fine') + tx(204, 70, L('hoogte', 'height'), 'tiny')],
    [['In eten, hout, benzine en een batterij zit opgeslagen energie.', 'Food, wood, petrol and a battery hold stored energy.'],
      box(14, 50, 40, 30, 'wood') + tx(34, 96, L('brood', 'bread'), 'mid tiny') + box(70, 60, 44, 16, 'wood') + tx(92, 96, L('hout', 'wood'), 'mid tiny') +
      box(130, 44, 30, 40, 'part') + tx(145, 96, L('benzine', 'petrol'), 'mid tiny') + batterij(176, 54, 44, 20) + tx(198, 96, L('batterij', 'battery'), 'mid tiny')],
    [['Warmte, licht en stroom zijn ook energie.', 'Heat, light and electricity are energy too.'],
      box(14, 66, 50, 24, 'part') + warmte(26, 62) + tx(39, 108, L('warmte', 'heat'), 'mid tiny') + zon(120, 60) + tx(120, 108, L('licht', 'light'), 'mid tiny') +
      path('M166 72h60', 'copper') + path('M168 72h56', 'flow') + tx(196, 108, L('stroom', 'current'), 'mid tiny')],
    [['Van zon via graan, brood en spieren naar dynamo en lampje.', 'From the Sun via grain, bread and muscles to dynamo and light.'],
      zon(20, 40, 8) + pijl(34, 40, 50) + path('M62 60V30M62 42l-8 -6', 'copper') + pijl(72, 40, 88) + box(94, 30, 20, 16, 'wood') + pijl(118, 40, 132) + mens(146, 64) +
      pijl(160, 40, 174) + dot(188, 40, 9, 'part') + pijl(200, 40, 210) + dot(224, 40, 7, 'lamp on') +
      dot(60, 96, 14, 'part') + dot(120, 96, 14, 'part') + line(60, 96, 120, 96) + line(84, 96, 98, 74) + tx(170, 104, L('fietslamp', 'bike light'), 'mid tiny')],
  ],
  'energie-de-joule': [
    [['Eén joule: een appel van 100 gram een meter optillen.', 'One joule: lifting a 100 gram apple one metre.'],
      line(40, 104, 200, 104, 'w fine') + dot(90, 96, 8, 'warn') + dot(150, 38, 8, 'warn') + path('M96 88l48 -42', 'arrow') + line(190, 34, 190, 104, 'w fine') + tx(204, 72, '1 m', 'tiny') +
      tx(90, 114, '100 g', 'mid tiny') + box(20, 14, 60, 20, 'paper') + tx(50, 28, '1 J', 'mid small')],
    [['Duizend joule is een kilojoule, een miljoen is een megajoule.', 'A thousand joules is a kilojoule, a million is a megajoule.'],
      box(14, 40, 60, 40, 'paper') + tx(44, 64, '1 J', 'mid small') + pijl(78, 60, 92) + box(96, 40, 60, 40, 'paper') + tx(126, 58, '1 kJ', 'mid small') + tx(126, 72, '1000 J', 'mid tiny') +
      pijl(160, 60, 172) + box(176, 40, 56, 40, 'paper') + tx(204, 58, '1 MJ', 'mid small') + tx(204, 72, '10⁶ J', 'mid tiny')],
    [['Optillen kost massa maal 10 maal hoogte, in joule.', 'Lifting costs mass times 10 times height, in joules.'],
      path('M20 104h40v-20h40v-20h40v-20h40', 'w') + box(30, 72, 16, 12, 'part') + box(160, 30, 16, 12, 'part') + path('M50 76l104 -40', 'arrow') +
      tx(120, 112, '2 kg × 10 × 2 m = 40 J', 'mid tiny')],
    [['Er zit veel meer energie in stoffen dan je denkt.', 'There is far more energy in materials than you think.'],
      line(20, 100, 220, 100, 'w fine') + staaf(30, 100, 30, 2) + tx(45, 112, L('appel', 'apple'), 'mid tiny') + staaf(80, 100, 30, 14) + tx(95, 112, L('accu', 'battery'), 'mid tiny') +
      staaf(130, 100, 30, 34) + tx(145, 112, L('boterham', 'sandwich'), 'mid tiny') + staaf(180, 100, 30, 80, 'bar hot') + tx(195, 112, L('benzine', 'petrol'), 'mid tiny') + tx(120, 14, L('energie (schaal per 10×)', 'energy (scale per 10×)'), 'mid tiny')],
    [['Thee zetten kost 84 000 joule, de waterkoker optillen maar 15.', 'Making tea takes 84,000 joules, lifting the kettle only 15.'],
      box(30, 46, 44, 50, 'part') + path('M74 56q14 0 14 14t-14 14', 'w') + warmte(42, 42) + tx(52, 112, '84 000 J', 'mid tiny') +
      box(150, 70, 44, 26, 'part') + path('M172 66v-30', 'arrow') + tx(172, 112, '15 J', 'mid tiny')],
  ],
  'energie-vermogen': [
    [['Lopen of rennen: dezelfde energie, maar rennen gaat sneller.', 'Walking or running: the same energy, but running is faster.'],
      path('M20 104h30v-16h30v-16h30v-16h30', 'w') + mens(60, 88) + tx(60, 116, '15 s', 'mid tiny') + path('M130 104h30v-16h30v-16h30v-16h0', 'w') + mens(190, 72) + path('M172 52h-10M172 60h-14', 'w fine') + tx(180, 116, '3 s', 'mid tiny')],
    [['Een ledlamp gebruikt 10 joule per seconde, een waterkoker 2000.', 'An LED lamp uses 10 joules per second, a kettle 2000.'],
      lamp(50, 46) + tx(50, 84, '10 W', 'mid small') + tx(50, 100, '10 J/s', 'mid tiny') + box(140, 30, 50, 50, 'part') + path('M190 40q14 0 14 14t-14 14', 'w') + warmte(152, 26) +
      tx(165, 98, '2000 W', 'mid small') + tx(165, 112, '2000 J/s', 'mid tiny')],
    [['Watt is als de snelheid van de kraan, joule als het water in de emmer.', 'Watts are like the speed of the tap, joules like the water in the bucket.'],
      path('M40 20h40v10h-20v10', 'part') + path('M60 44v20', 'sig thick') + path('M36 66h48l-6 40h-36z', 'part') + '<rect x="43" y="84" width="34" height="20" class="bar"/>' +
      tx(140, 40, L('watt = per seconde', 'watts = per second'), 'tiny') + tx(140, 92, L('joule = totaal', 'joules = total'), 'tiny')],
    [['Een kilowattuur is 1000 watt een uur lang: 3,6 miljoen joule.', 'A kilowatt-hour is 1000 watts for an hour: 3.6 million joules.'],
      box(20, 40, 60, 40, 'paper') + tx(50, 64, '1000 W', 'mid small') + tx(94, 64, '×', 'mid small') + box(106, 40, 50, 40, 'paper') + tx(131, 64, '1 h', 'mid small') +
      tx(170, 64, '=', 'mid small') + box(182, 40, 50, 40, 'chip') + tx(207, 64, '1 kWh', 'mid small chiptx') + tx(120, 104, '= 3 600 000 J', 'mid tiny')],
    [['Waterkoker 3 minuten of ledlamp 10 uur: allebei 0,1 kilowattuur.', 'Kettle for 3 minutes or LED lamp for 10 hours: both 0.1 kilowatt-hours.'],
      box(20, 40, 40, 40, 'part') + warmte(28, 36) + staaf(80, 90, 20, 70, 'bar hot') + line(80, 90, 100, 90) + tx(60, 104, '2000 W × 3 min', 'mid tiny') +
      lamp(150, 50) + '<rect x="170" y="84" width="60" height="6" class="bar"/>' + tx(190, 104, '10 W × 10 h', 'mid tiny') + tx(120, 18, '= 0,1 kWh', 'mid small')],
  ],
  'energie-energie-raakt-niet-op': [
    [['Na afloop is er precies evenveel energie als ervoor, alleen in andere vormen.', 'Afterwards there is exactly as much energy as before, only in other forms.'],
      staaf(40, 100, 40, 70) + tx(60, 112, L('ervoor', 'before'), 'mid tiny') + tx(120, 66, '=', 'mid big') +
      staaf(160, 100, 40, 30) + '<rect x="160" y="40" width="40" height="30" class="bar hot"/>' + '<rect x="160" y="30" width="40" height="10" class="bar strong"/>' + tx(180, 112, L('erna', 'after'), 'mid tiny')],
    [['Een lege accu: de energie is verspreide warmte geworden.', 'A flat battery: the energy has become spread-out heat.'],
      batterij(20, 50, 60, 26, 1) + tx(50, 96, L('vol', 'full'), 'mid tiny') + pijl(92, 63, 124) +
      batterij(136, 50, 60, 26, 0) + tx(166, 96, L('leeg', 'flat'), 'mid tiny') + [[146, 34], [176, 26], [206, 40], [214, 80], [130, 88]].map(([x, y]) => dot(x, y, 2, 'warn')).join('')],
    [['Rendement: welk deel van wat erin gaat, nuttig weer uitkomt.', 'Efficiency: what part of what goes in comes out as useful.'],
      box(14, 46, 50, 30, 'paper') + tx(39, 65, '100 J', 'mid small') + pijl(68, 61, 92) + box(96, 40, 44, 42, 'part') +
      pijl(144, 52, 172) + tx(204, 56, L('40 licht', '40 light'), 'mid tiny') + path('M144 70q20 0 28 20', 'heat') + tx(196, 100, L('60 warmte', '60 heat'), 'mid tiny')],
    [['Een gloeilamp maakt 5 procent licht, een ledlamp zo’n 40 procent.', 'An incandescent bulb makes 5 percent light, an LED lamp about 40 percent.'],
      lamp(50, 40) + staaf(30, 100, 40, 3, 'bar strong') + staaf(30, 97, 40, 50, 'bar hot') + tx(50, 112, '5 %', 'mid tiny') +
      lamp(170, 40) + staaf(150, 100, 40, 21, 'bar strong') + staaf(150, 79, 40, 32, 'bar hot') + tx(170, 112, '40 %', 'mid tiny')],
    [['Een benzinemotor zet 25 procent om in beweging, een elektromotor 90 procent.', 'A petrol engine turns 25 percent into movement, an electric motor 90 percent.'],
      box(20, 36, 70, 44, 'part') + warmte(36, 32) + staaf(30, 104, 12, 14, 'bar strong') + staaf(46, 104, 36, 14, 'bar hot') + tx(55, 116, L('benzine 25 %', 'petrol 25%'), 'mid tiny') +
      box(140, 36, 70, 44, 'part') + dot(175, 58, 12, 'part') + dot(175, 58, 3, 'chip') + staaf(150, 104, 46, 14, 'bar strong') + staaf(196, 104, 4, 14, 'bar hot') + tx(175, 116, L('elektrisch 90 %', 'electric 90%'), 'mid tiny')],
  ],
  'energie-waar-het-verlies-heen-gaat': [
    [['Na een fietstocht is alle beweging warmte geworden in lucht, weg en lijf.', 'After a bike ride all movement has become heat in the air, road and body.'],
      dot(60, 90, 14, 'part') + dot(120, 90, 14, 'part') + line(60, 90, 120, 90) + mens(90, 72) + line(20, 104, 220, 104) +
      path('M140 60h30M140 70h40', 'w fine') + warmte(186, 96) + warmte(20, 98) + tx(200, 40, L('warmte', 'heat'), 'mid tiny')],
    [['Wrijving zet beweging om in warmte, zoals bij remmen.', 'Friction turns movement into heat, as when braking.'],
      dot(80, 64, 34, 'part') + dot(80, 64, 6, 'chip') + box(110, 54, 14, 20, 'chip') + warmte(118, 50) + path('M40 30q40 -20 80 0', 'arrow') + tx(80, 116, L('remblok', 'brake pad'), 'mid tiny') +
      path('M160 60q10 -10 20 0t20 0', 'w') + path('M160 74q10 -10 20 0t20 0', 'w') + tx(190, 100, L('handen', 'hands'), 'mid tiny')],
    [['Stroom maakt warmte in draden en chips; daarom zit er een koeler op.', 'Current makes heat in wires and chips; that is why there is a cooler on top.'],
      box(70, 64, 100, 30, 'chip') + tx(120, 84, 'CPU', 'mid small chiptx') + Array.from({ length: 9 }, (_, i) => box(76 + i * 10, 34, 6, 28, 'part')).join('') + warmte(100, 30) + tx(120, 112, '> 100 W', 'mid tiny')],
    [['In een waterkoker of kachel is de warmte precies het doel.', 'In a kettle or heater the heat is exactly the goal.'],
      box(30, 40, 50, 56, 'part') + path('M80 50q14 0 14 14t-14 14', 'w') + warmte(42, 36) + tx(56, 112, L('waterkoker', 'kettle'), 'mid tiny') +
      box(140, 44, 80, 50, 'part') + path('M150 54v30M162 54v30M174 54v30M186 54v30M198 54v30M210 54v30', 'w hot') + warmte(166, 40) + tx(180, 112, L('kachel', 'heater'), 'mid tiny')],
    [['Elk mens geeft zo’n 100 watt; dertig mensen samen zijn een flinke kachel.', 'Each person gives about 100 watts; thirty people together are a large heater.'],
      Array.from({ length: 10 }, (_, i) => mens(18 + i * 16, 96)).join('') + tx(90, 112, '30 × 100 W', 'mid tiny') + pijl(176, 70, 192) + tx(214, 74, '3 kW', 'mid small')],
  ],

  /* ---------------------------------------------------------------- Warmte */
  'energie-warmte-en-temperatuur': [
    [['In iets warms trillen de deeltjes snel, in iets kouds langzaam.', 'In something warm the particles jiggle fast, in something cold slowly.'],
      box(14, 26, 92, 70, 'paper') + deeltjes(32, 44, 8, false) + tx(60, 112, L('koud', 'cold'), 'mid tiny') +
      box(134, 26, 92, 70, 'paper') + deeltjes(152, 44, 8, true) + tx(180, 112, L('warm', 'warm'), 'mid tiny')],
    [['Een vonk is heet maar klein; een bad is lauw maar bevat veel meer warmte.', 'A spark is hot but small; a bath is lukewarm but holds much more heat.'],
      dot(50, 50, 3, 'warn') + path('M44 44l-6 -6M56 44l6 -6M50 40v-8', 'sig hot') + tx(50, 80, '1000 °C', 'mid tiny') + tx(50, 94, L('weinig warmte', 'little heat'), 'mid tiny') +
      path('M130 60h96v30q0 12 -12 12h-72q-12 0 -12 -12z', 'part') + path('M134 66h88', 'sig') + tx(178, 50, '40 °C', 'mid tiny') + tx(178, 116, L('veel warmte', 'lots of heat'), 'mid tiny')],
    [['Kelvin telt vanaf het absolute nulpunt, min 273 graden Celsius.', 'Kelvin counts from absolute zero, minus 273 degrees Celsius.'],
      line(60, 16, 60, 108, 'w') + line(170, 16, 170, 108, 'w') + tx(60, 12, '°C', 'mid tiny') + tx(170, 12, 'K', 'mid tiny') +
      [[24, '100', '373'], [56, '20', '293'], [70, '0', '273'], [104, '−273', '0']].map(([y, c, k]) => line(54, +y, 176, +y, 'w fine') + tx(48, +y + 3, String(c), 'end tiny') + tx(182, +y + 3, String(k), 'tiny')).join('') +
      tx(115, 100, L('nulpunt', 'zero'), 'mid tiny')],
    [['Een liter water een graad warmer maken kost 4,2 kilojoule; een kilo ijzer maar 0,45.', 'Making a litre of water one degree warmer takes 4.2 kilojoules; a kilo of iron only 0.45.'],
      path('M30 40h50v54h-50z', 'part') + '<rect x="32" y="56" width="46" height="36" class="bar"/>' + tx(55, 108, L('water', 'water'), 'mid tiny') + staaf(100, 96, 24, 70, 'bar hot') + tx(112, 108, '4,2', 'mid tiny') +
      box(150, 62, 40, 32, 'iron') + tx(170, 108, L('ijzer', 'iron'), 'mid tiny') + staaf(204, 96, 24, 8, 'bar hot') + tx(216, 108, '0,45', 'mid tiny') + tx(120, 14, 'kJ / kg / °C', 'mid tiny')],
    [['Acht minuten douchen: 64 liter 28 graden warmer, ruim 2 kilowattuur.', 'Eight minutes of showering: 64 litres 28 degrees warmer, just over 2 kilowatt-hours.'],
      path('M40 20h30v10', 'w') + dot(70, 36, 8, 'part') + path('M62 50l-6 30M70 50v34M78 50l6 30', 'sig') + tx(60, 108, '64 L', 'mid tiny') +
      thermo(130, 90, 0.2) + tx(144, 70, '10°', 'tiny') + pijl(150, 54, 170) + thermo(190, 90, 0.7) + tx(204, 40, '38°', 'tiny') + tx(170, 116, '≈ 2,1 kWh', 'mid tiny')],
  ],
  'energie-geleiding': [
    [['Snelle deeltjes stoten hun buren aan; zo kruipt warmte door een lepel.', 'Fast particles bump their neighbours; that is how heat creeps through a spoon.'],
      path('M20 70h50v30h-50z', 'part') + path('M24 76h42', 'sig') + vlam(45, 118, 0.6) + line(50, 74, 200, 30, 'w thick') +
      Array.from({ length: 6 }, (_, i) => dot(70 + i * 24, 68 - i * 7, 4, i < 3 ? 'warn' : 'electron')).join('') + tx(190, 60, L('handvat', 'handle'), 'mid tiny')],
    [['Koper geleidt warmte ongeveer acht keer zo goed als staal.', 'Copper conducts heat about eight times as well as steel.'],
      line(20, 100, 220, 100, 'w fine') + staaf(40, 100, 30, 80, 'bar hot') + tx(55, 112, L('koper', 'copper'), 'mid tiny') + staaf(90, 100, 30, 48, 'bar hot') + tx(105, 112, 'alu', 'mid tiny') +
      staaf(140, 100, 30, 10, 'bar hot') + tx(155, 112, L('staal', 'steel'), 'mid tiny') + staaf(190, 100, 30, 2, 'bar hot') + tx(205, 112, L('glas', 'glass'), 'mid tiny')],
    [['Metaal en hout zijn even koud, maar metaal voert je warmte sneller weg.', 'Metal and wood are equally cold, but metal carries your heat away faster.'],
      box(20, 60, 80, 30, 'iron') + path('M40 54q20 -14 40 0', 'skin') + path('M44 60v-6M60 60v-8M76 60v-6', 'arrow') + tx(60, 108, L('metaal', 'metal'), 'mid tiny') +
      box(140, 60, 80, 30, 'wood') + path('M160 54q20 -14 40 0', 'skin') + path('M180 60v-4', 'arrow') + tx(180, 108, L('hout', 'wood'), 'mid tiny') + tx(120, 20, '10 °C', 'mid tiny')],
    [['Een trui houdt je warm met duizenden stille luchtzakjes.', 'A jumper keeps you warm with thousands of still air pockets.'],
      path('M60 30l30 -10h60l30 10l20 30l-20 10v40h-120v-40l-20 -10z', 'part') + Array.from({ length: 12 }, (_, i) => dot(96 + (i % 4) * 16, 50 + Math.floor(i / 4) * 18, 4, 'paper')).join('') + tx(120, 116, L('stille lucht', 'still air'), 'mid tiny')],
    [['Een pan: metalen bodem voor de warmte, houten handvat voor je hand.', 'A pan: a metal base for the heat, a wooden handle for your hand.'],
      path('M30 60h100v30q0 10 -10 10h-80q-10 0 -10 -10z', 'iron') + box(130, 66, 90, 12, 'wood') + vlam(80, 118, 0.6) + warmte(64, 56) + tx(80, 40, L('metaal', 'metal'), 'mid tiny') + tx(176, 96, L('hout', 'wood'), 'mid tiny')],
  ],
  'energie-stroming-en-straling': [
    [['Warme lucht is lichter en stijgt op; koude lucht zakt.', 'Warm air is lighter and rises; cold air sinks.'],
      box(20, 14, 200, 92, 'paper') + path('M70 90V30q0 -10 10 -10h80q10 0 10 10v60', 'arrow') + path('M64 36l6 -8l6 8', 'arrow') + path('M164 84l6 8l6 -8', 'arrow') +
      tx(56, 62, L('warm', 'warm'), 'end tiny hot') + tx(184, 62, L('koud', 'cold'), 'tiny')],
    [['Een radiator laat lucht rondgaan door de kamer.', 'A radiator makes air go round the room.'],
      box(16, 14, 208, 92, 'paper') + box(24, 70, 14, 30, 'part') + path('M28 72v26M34 72v26', 'w hot') + path('M44 70q0 -46 40 -46h80q40 0 40 40q0 30 -40 30h-110', 'arrow') + tx(120, 60, L('rondgang', 'loop'), 'mid tiny')],
    [['Straling gaat als onzichtbaar licht door de lege ruimte.', 'Radiation travels as invisible light through empty space.'],
      zon(30, 60, 14) + path('M56 50l120 0M56 60h120M56 70h120', 'ray') + dot(206, 60, 18, 'part') + tx(116, 94, L('lege ruimte', 'empty space'), 'mid tiny') + tx(206, 100, L('aarde', 'Earth'), 'mid tiny')],
    [['Een thermosfles: leegte tegen geleiding en stroming, spiegelwand tegen straling.', 'A thermos flask: a vacuum against conduction and convection, a mirror wall against radiation.'],
      path('M80 30h80v80h-80z', 'part') + path('M92 40h56v62h-56z', 'paper') + path('M100 48h40v46h-40z', 'part') + box(96, 16, 48, 14, 'chip') +
      path('M120 70l12 -10', 'ray') + path('M132 60l-10 -8', 'ray') + tx(196, 50, L('leegte', 'vacuum'), 'mid tiny') + line(148, 48, 176, 48, 'w fine') + tx(40, 80, L('spiegel', 'mirror'), 'mid tiny') + line(60, 76, 92, 70, 'w fine')],
    [['Bij een kampvuur zie je straling, stroming en geleiding tegelijk.', 'At a campfire you see radiation, convection and conduction at once.'],
      vlam(80, 100, 1.6) + path('M60 104l40 -8M60 96l40 8', 'copper') + path('M80 50v-30', 'arrow') + path('M74 26l6 -8l6 8', 'arrow') + tx(96, 20, L('stroming', 'convection'), 'tiny') +
      path('M104 74h60', 'ray') + mens(196, 104) + tx(134, 66, L('straling', 'radiation'), 'mid tiny') + line(96, 100, 160, 80, 'w thick') + tx(150, 104, L('geleiding', 'conduction'), 'mid tiny')],
  ],
  'energie-isoleren': [
    [['Een huis lekt warmte door dak, muren, vloer, ramen en kieren.', 'A house leaks heat through roof, walls, floor, windows and gaps.'],
      huis(60, 104, 120, 60) + box(84, 68, 24, 20, 'paper') + box(132, 68, 24, 20, 'paper') + path('M120 30v-16M48 80h-16M192 80h16M120 108v8', 'arrow') + tx(214, 40, L('kou', 'cold'), 'mid tiny')],
    [['Isolatie in de spouw remt de warmte die naar buiten wil.', 'Insulation in the cavity slows the heat that wants to get out.'],
      box(60, 14, 30, 96, 'part') + box(90, 14, 40, 96, 'paper') + Array.from({ length: 6 }, (_, i) => path('M94 ' + (22 + i * 15) + 'q8 -6 16 0t16 0', 'w fine')).join('') + box(130, 14, 30, 96, 'part') +
      tx(30, 60, L('binnen', 'inside'), 'mid tiny') + tx(200, 60, L('buiten', 'outside'), 'mid tiny') + path('M20 76h36', 'arrow') + path('M164 76h10', 'arrow')],
    [['Hoe lager de U-waarde van het glas, hoe minder warmte erdoor lekt.', 'The lower the U-value of the glass, the less heat leaks through.'],
      line(20, 100, 220, 100, 'w fine') + [[L('enkel', 'single'), 6], [L('dubbel', 'double'), 3], [L('isolatie', 'insul.'), 1.2], [L('driedubbel', 'triple'), 0.6]].map(([n, u], i) =>
        staaf(30 + i * 50, 100, 32, +u * 13, 'bar hot') + tx(46 + i * 50, 112, String(n), 'mid tiny') + tx(46 + i * 50, 94 - +u * 13, String(u).replace('.', L(',', '.')), 'mid tiny')).join('')],
    [['Warmteterugwinning: de uitgaande lucht warmt de verse lucht op.', 'Heat recovery: the outgoing air warms the fresh air.'],
      box(80, 30, 80, 60, 'part') + path('M84 34l72 52M84 86l72 -52', 'w fine') + path('M20 46h56', 'arrow') + path('M164 46h56', 'arrow') + path('M220 74h-56', 'arrow') + path('M76 74h-56', 'arrow') +
      tx(48, 40, L('vers', 'fresh'), 'mid tiny') + tx(192, 40, '20°', 'mid tiny hot') + tx(192, 90, L('uit', 'out'), 'mid tiny') + tx(48, 90, '5°', 'mid tiny')],
    [['Enkel glas vervangen door isolatieglas scheelt 144 watt bij één raam.', 'Replacing single glazing with insulating glass saves 144 watts for one window.'],
      box(24, 24, 70, 70, 'paper') + line(59, 24, 59, 94, 'w') + tx(59, 108, '180 W', 'mid tiny') + pijl(104, 59, 136) +
      box(146, 24, 70, 70, 'paper') + line(178, 24, 178, 94, 'w') + line(184, 24, 184, 94, 'w') + tx(181, 108, '36 W', 'mid tiny')],
  ],
  'energie-de-warmtepomp': [
    [['Een warmtepomp haalt warmte van buiten en pompt die naar binnen.', 'A heat pump takes heat from outside and pumps it inside.'],
      huis(120, 104, 100, 56) + box(40, 70, 40, 34, 'part') + dot(60, 87, 10, 'part') + path('M80 82h50', 'copper') + path('M82 82h46', 'flow') + tx(60, 116, L('buiten', 'outside'), 'mid tiny') + warmte(160, 70)],
    [['Voor 1 kWh stroom krijg je 4 kWh warmte: 3 komt uit de buitenlucht.', 'For 1 kWh of electricity you get 4 kWh of heat: 3 comes from the outside air.'],
      staaf(40, 100, 36, 20, 'bar strong') + tx(58, 112, L('stroom', 'power'), 'mid tiny') + tx(96, 70, '+', 'mid big') + staaf(116, 100, 36, 60, 'bar') + tx(134, 112, L('lucht', 'air'), 'mid tiny') +
      tx(172, 70, '=', 'mid big') + staaf(192, 100, 36, 80, 'bar hot') + tx(210, 112, L('warmte', 'heat'), 'mid tiny')],
    [['Hoe kleiner het verschil tussen buiten en het water, hoe zuiniger.', 'The smaller the difference between outside and the water, the more efficient.'],
      line(20, 100, 220, 100, 'w fine') + thermo(40, 90, 0.35) + tx(54, 70, '10°', 'tiny') + path('M70 64h30', 'arrow') + thermo(120, 90, 0.6) + tx(134, 50, '35°', 'tiny') + tx(88, 112, 'COP 5', 'mid tiny') +
      thermo(190, 90, 0.95) + tx(204, 26, '55°', 'tiny') + tx(190, 112, 'COP 3', 'mid tiny')],
    [['Lucht of grond: de grond is het hele jaar zo’n 10 graden.', 'Air or ground: the ground is about 10 degrees all year round.'],
      line(10, 50, 230, 50, 'w') + box(30, 20, 40, 30, 'part') + dot(50, 35, 9, 'part') + tx(50, 14, L('lucht', 'air'), 'mid tiny') +
      huis(140, 50, 60, 24) + path('M170 50v60M178 50v60', 'copper') + tx(200, 90, '10°', 'tiny') + Array.from({ length: 5 }, (_, i) => line(20 + i * 22, 64 + (i % 2) * 20, 30 + i * 22, 64 + (i % 2) * 20, 'w fine')).join('')],
    [['Een jaar verwarmen: 12 000 kWh warmte met 3000 kWh stroom.', 'A year of heating: 12,000 kWh of heat with 3,000 kWh of electricity.'],
      vlam(40, 70, 1.2) + tx(40, 88, L('1300 m³ gas', '1300 m³ gas'), 'mid tiny') + staaf(20, 116, 40, 20, 'bar hot') +
      box(150, 40, 40, 30, 'part') + dot(170, 55, 9, 'part') + tx(170, 88, '3000 kWh', 'mid tiny') + staaf(150, 116, 40, 20, 'bar hot') + tx(110, 56, '12 000 kWh', 'mid tiny')],
  ],
};
