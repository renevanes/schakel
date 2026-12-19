/**
 * Tekeningen bij het pad Ruimtevaart (content/ruimtevaart-lessen.ts en pad-verhaal-ruimtevaart.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120): raketten, de aarde, banen,
 * satellieten en schotels.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const circle = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een raket rechtop met zijn neus bij (x, y); s is de schaal, vuur zet een vlam onderaan. */
const rocket = (x: number, y: number, s = 1, vuur = true): string => {
  const w = 10 * s, h = 36 * s;
  return (vuur ? '<path d="M' + (x - w * 0.6) + ' ' + (y + h + 8 * s) + 'q' + w * 0.6 + ' ' + 22 * s + ' ' + w * 1.2 + ' 0z" class="packet"/>' : '') +
    '<path d="M' + (x - w) + ' ' + (y + h + 8 * s) + 'l-' + 6 * s + ' ' + 8 * s + 'h' + 6 * s + 'M' + (x + w) + ' ' + (y + h + 8 * s) + 'l' + 6 * s + ' ' + 8 * s + 'h-' + 6 * s + '" class="w"/>' +
    box(x - w, y + 12 * s, 2 * w, h - 4 * s) + '<path d="M' + (x - w) + ' ' + (y + 12 * s) + 'Q' + x + ' ' + (y - 6 * s) + ' ' + (x + w) + ' ' + (y + 12 * s) + 'z" class="chip"/>' +
    circle(x, y + 22 * s, 3 * s, 'globe');
};
/** Een satelliet: een kastje met twee zonnepanelen. */
const sat = (x: number, y: number, s = 1): string => box(x - 26 * s, y - 5 * s, 18 * s, 10 * s, 'screen') + box(x + 8 * s, y - 5 * s, 18 * s, 10 * s, 'screen') +
  line('M' + (x - 8 * s) + ' ' + y + 'h' + 16 * s) + box(x - 6 * s, y - 7 * s, 12 * s, 14 * s, 'chip');
/** Een deel van de aarde als boog onderaan, of een hele aarde. */
const aardeBoog = (y = 100): string => '<path d="M-10 120Q120 ' + (y - 24) + ' 250 120z" class="globe"/>';
const aarde = (x: number, y: number, r: number): string => circle(x, y, r, 'globe') + '<path d="M' + (x - r * 0.5) + ' ' + (y - r * 0.4) + 'q' + r * 0.3 + ' ' + r * 0.2 + ' ' + r * 0.2 + ' ' + r * 0.6 + '" class="mountain"/>';
const sterren = (pts: [number, number][]): string => pts.map(([x, y]) => circle(x, y, 1.4, 'dot')).join('');
/** Een schotelantenne die naar rechtsboven kijkt. */
const schotel = (x: number, y: number, s = 1): string => '<path d="M' + (x - 14 * s) + ' ' + (y - 4 * s) + 'q' + 10 * s + ' ' + 20 * s + ' ' + 28 * s + ' ' + -6 * s + '" class="part"/>' +
  line('M' + x + ' ' + (y + 2 * s) + 'v' + 14 * s + 'M' + (x - 8 * s) + ' ' + (y + 16 * s) + 'h' + 16 * s) + line('M' + x + ' ' + (y + 2 * s) + 'l' + 6 * s + ' -' + 12 * s);
/** Een poppetje. */
const persoon = (x: number, y: number): string => circle(x, y - 14, 6) + line('M' + (x - 10) + ' ' + (y + 6) + 'a10 10 0 0 1 20 0');
/** Een telefoon. */
const telefoon = (x: number, y: number): string => box(x - 9, y - 15, 18, 30, 'screen') + circle(x, y + 10, 1.6, 'dot');
/** Een golfje van een radiosignaal tussen twee punten. */
const golf = (x1: number, y1: number, x2: number, y2: number): string => line('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'sig dash');
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');

export const RUIMTEVAART_ART: Record<string, Art[]> = {
  /* ---------- Het verhaal ---------- */
  'verhaal-ruimtevaart-omhoog': [
    [['Hoe hoger, hoe dunner de lucht. Op honderd kilometer begint de ruimte.', 'The higher you go, the thinner the air. At a hundred kilometres space begins.'],
      aardeBoog(110) + [0, 1, 2, 3].map((i) => line('M10 ' + (96 - i * 14) + 'H230', 'w dash')).join('') + line('M10 26H230', 'arrow') +
      label(200, 20, L('100 km: ruimte', '100 km: space')) + label(40, 92, L('dikke lucht', 'thick air')) + label(40, 50, L('dunne lucht', 'thin air')) + rocket(150, 30, 0.8)],
    [['Recht omhoog valt een raket weer terug. Om boven te blijven moet hij heel hard opzij.', 'Straight up, a rocket falls back again. To stay up it has to go sideways very fast.'],
      aardeBoog(110) + line('M60 96V30', 'w dash') + line('M60 30v4', 'w') + arrow(60, 40, 60, 90) + label(60, 22, L('valt terug', 'falls back')) +
      line('M150 96Q160 30 230 26', 'arrow') + label(190, 18, L('opzij: blijft boven', 'sideways: stays up')) + rocket(150, 60, 0.6)],
    [['In de ruimte is geen lucht: geen adem, geen warmte doorgeven en geen geluid.', 'In space there is no air: no breath, no passing on warmth and no sound.'],
      sterren([[20, 20], [60, 40], [110, 14], [200, 30], [220, 90], [30, 100]]) + circle(80, 64, 22, 'part') + circle(80, 64, 14, 'screen') +
      tx(160, 46, L('geen lucht', 'no air'), 'mid small') + tx(160, 66, L('geen geluid', 'no sound'), 'mid small') + tx(160, 86, L('heel koud of heet', 'very cold or hot'), 'mid small')],
  ],
  'verhaal-ruimtevaart-race': [
    [['Spoetnik was een metalen bal met vier sprieten die alleen piep, piep zei.', 'Sputnik was a metal ball with four antennas that only said beep, beep.'],
      aarde(60, 80, 34) + '<ellipse cx="60" cy="80" rx="56" ry="20" class="w dash" fill="none"/>' + circle(150, 44, 10, 'screen') +
      line('M158 50l40 30M158 48l46 14M156 52l20 40M160 46l44 -4') + tx(196, 26, L('piep', 'beep'), 'mid small hot') + label(150, 20, '1957')],
    [['Eerst Gagarin in een rondje om de aarde, acht jaar later mensen op de Maan.', 'First Gagarin in one lap around the Earth, eight years later people on the Moon.'],
      aarde(46, 70, 28) + '<ellipse cx="46" cy="70" rx="40" ry="14" class="w dash" fill="none"/>' + label(46, 112, '1961') +
      circle(196, 54, 26, 'paper') + circle(186, 46, 4, 'fog') + circle(204, 62, 6, 'fog') + persoon(196, 40) + label(196, 98, '1969') + arrow(90, 70, 160, 60)],
    [['In het ruimtestation werken landen samen, en er wonen altijd mensen.', 'In the space station countries work together, and people always live there.'],
      box(60, 52, 120, 16, 'screen') + [20, 190].map((x) => box(x, 30, 30, 60, 'chip')).join('') + line('M50 60H60M180 60H190') +
      persoon(100, 60) + persoon(140, 60) + label(120, 100, L('sinds 2000 bewoond', 'lived in since 2000'))],
  ],
  'verhaal-ruimtevaart-nut': [
    [['Een weersatelliet kijkt de hele dag naar de wolken boven ons.', 'A weather satellite watches the clouds above us all day.'],
      aardeBoog(100) + sat(120, 24, 0.9) + '<path d="M110 32L60 96H180L130 32z" class="fog"/>' + [70, 110, 150].map((x) => circle(x, 92, 9, 'paper')).join('')],
    [['Je telefoon luistert naar satellieten om te weten waar jij bent.', 'Your phone listens to satellites to know where you are.'],
      aardeBoog(110) + [50, 120, 190].map((x, i) => sat(x, 20 + (i % 2) * 8, 0.6) + golf(x, 30, 120, 82)).join('') + telefoon(120, 86)],
    [['Satellieten zien ijs smelten, bossen verdwijnen en water stijgen.', 'Satellites see ice melting, forests disappearing and water rising.'],
      sat(120, 20, 0.7) + box(20, 50, 60, 50, 'paper') + box(160, 50, 60, 50, 'paper') + '<path d="M24 96V64h52v32z" class="globe"/><path d="M164 96V80h52v16z" class="globe"/>' +
      label(50, 112, L('toen', 'then')) + label(190, 112, L('nu', 'now')) + arrow(88, 75, 152, 75)],
  ],

  /* ---------- Naar de ruimte en terug ---------- */
  'ruimte-hoe-een-raket-omhoog-komt': [
    [['Een ballon die je loslaat schiet weg: de lucht gaat de ene kant op, de ballon de andere.', 'A balloon you let go shoots away: the air goes one way, the balloon the other.'],
      '<ellipse cx="90" cy="60" rx="34" ry="22" class="packet"/>' + line('M56 60l-8 -5v10z') + [30, 20, 10].map((x, i) => arrow(40, 60 + (i - 1) * 8, x, 60 + (i - 1) * 12)).join('') + arrow(130, 60, 200, 60) +
      label(22, 92, L('lucht', 'air')) + label(170, 48, L('ballon', 'balloon'))],
    [['Een raket duwt niet tegen de lucht. Hij werkt ook in de lege ruimte.', 'A rocket does not push against the air. It also works in empty space.'],
      sterren([[20, 20], [200, 16], [220, 80], [40, 100], [150, 108]]) + '<g transform="rotate(90 120 60)">' + rocket(120, 30, 1) + '</g>' + arrow(160, 60, 220, 60) + label(60, 40, L('gas eruit', 'gas out'))],
    [['Om op te stijgen moet de duw groter zijn dan het gewicht van de hele raket.', 'To lift off, the push must be bigger than the weight of the whole rocket.'],
      line('M20 108H220') + rocket(120, 12, 1.6, true) + arrow(70, 30, 70, 6) + label(70, 46, L('duw', 'push')) + arrow(170, 60, 170, 96) + label(170, 52, L('gewicht', 'weight'))],
    [['Eerst recht omhoog uit de dikke lucht, dan steeds schuiner om snelheid te maken.', 'First straight up out of the thick air, then more and more slanted to build speed.'],
      aardeBoog(115) + line('M40 104C40 60 70 30 220 20', 'arrow') + rocket(40, 70, 0.5, false) + rocket(110, 30, 0.5, false) + label(70, 100, L('omhoog', 'up')) + label(190, 40, L('opzij', 'sideways'))],
  ],
  'ruimte-waarom-een-raket-in-stukken-gaat': [
    [['Meer brandstof maakt de raket zwaarder, dus heb je nog meer brandstof nodig.', 'More fuel makes the rocket heavier, so you need even more fuel.'],
      [0, 1, 2].map((i) => box(30 + i * 70, 100 - (i + 1) * 26, 30, (i + 1) * 26, 'packet') + label(45 + i * 70, 112, ['1×', '2×', '4×'][i])).join('') + arrow(66, 60, 92, 60) + arrow(136, 50, 162, 50)],
    [['Een lege tank is alleen nog gewicht. Weg ermee.', 'An empty tank is only weight now. Away with it.'],
      rocket(80, 10, 1, false) + box(70, 62, 20, 28, 'paper') + '<g transform="rotate(25 170 80)">' + box(160, 62, 20, 40, 'paper') + '</g>' + arrow(110, 90, 150, 100) + label(170, 30, L('leeg = los', 'empty = off'))],
    [['Van een hele raket gaat maar een klein stukje de baan in.', 'Of a whole rocket only a small part goes into orbit.'],
      box(30, 30, 40, 80, 'packet') + box(36, 16, 28, 14, 'paper') + tx(50, 74, '97%', 'mid small') + tx(50, 26, '3%', 'mid tiny') +
      sat(160, 50, 1.2) + arrow(80, 24, 120, 44) + label(160, 84, L('de lading', 'the cargo'))],
    [['De eerste trap landt weer rechtop en vliegt een volgende keer opnieuw.', 'The first stage lands upright again and flies again next time.'],
      line('M20 108H220') + box(100, 104, 40, 6, 'chip') + box(112, 40, 16, 60, 'part') + line('M112 100l-10 8M128 100l10 8') + '<path d="M114 100q6 16 12 0z" class="packet"/>' + arrow(120, 10, 120, 34) + label(190, 60, L('opnieuw', 'again'))],
  ],
  'ruimte-vallen-en-toch-missen': [
    [['Een kanon op een hoge berg: hoe harder je schiet, hoe verder de kogel komt.', 'A cannon on a high mountain: the harder you shoot, the further the ball goes.'],
      aarde(120, 120, 80) + '<path d="M112 44l8 -14 8 14z" class="mountain"/>' + [[150, 60], [190, 80], [230, 110]].map(([x, y]) => line('M120 30Q' + (x - 20) + ' 24 ' + x + ' ' + y, 'w dash')).join('') +
      line('M120 30C220 30 250 120 200 140', 'arrow')],
    [['Te langzaam valt terug, precies goed blijft in een rondje, te snel vliegt weg.', 'Too slow falls back, just right stays in a circle, too fast flies away.'],
      aarde(80, 60, 24) + '<path d="M80 30Q110 34 100 56" class="w dash"/>' + '<ellipse cx="80" cy="60" rx="44" ry="34" class="arrow" fill="none"/>' + line('M80 18Q170 10 230 40', 'w dash') +
      label(118, 54, L('te langzaam', 'too slow')) + label(80, 112, L('goed', 'right')) + label(200, 24, L('te snel', 'too fast'))],
    [['Hoe hoger de baan, hoe langzamer en hoe langer een rondje duurt.', 'The higher the orbit, the slower and the longer one lap takes.'],
      aarde(70, 60, 18) + circle(70, 60, 32, 'w dash') + circle(70, 60, 50, 'w dash') + sat(102, 60, 0.4) + sat(120, 60, 0.4) +
      label(180, 40, L('laag: 1,5 uur', 'low: 1.5 hours')) + label(180, 80, L('hoog: 24 uur', 'high: 24 hours'))],
    [['Een beetje lucht remt het ruimtestation af. Af en toe geeft het een duwtje.', 'A little air slows the space station down. Now and then it gives a push.'],
      aardeBoog(110) + '<path d="M10 70Q120 30 230 70" class="w dash"/>' + '<path d="M10 80Q120 44 230 80" class="arrow"/>' + sat(120, 54, 0.6) + [60, 90].map((x) => line('M' + x + ' 46h12', 'heat')).join('') + label(190, 30, L('duwtje', 'push'))],
  ],
  'ruimte-wat-satellieten-doen': [
    [['Een camera vliegt laag, een tv-satelliet hangt hoog boven één plek.', 'A camera flies low, a TV satellite hangs high above one spot.'],
      aarde(60, 60, 20) + circle(60, 60, 30, 'w dash') + circle(60, 60, 54, 'w dash') + sat(90, 60, 0.35) + sat(114, 60, 0.35) +
      label(170, 44, L('laag: camera', 'low: camera')) + label(170, 76, L('hoog: tv', 'high: TV'))],
    [['Zonnepanelen maken stroom. In de schaduw van de aarde draait hij op een accu.', 'Solar panels make power. In the Earth’s shadow it runs on a battery.'],
      circle(30, 30, 14, 'packet') + [0, 1, 2].map((i) => line('M50 ' + (26 + i * 8) + 'L100 ' + (50 + i * 8), 'ray')).join('') + sat(140, 60, 1.6) + box(132, 80, 16, 10, 'chip') + label(140, 104, L('accu', 'battery'))],
    [['Draaiwielen binnenin laten hem draaien, zodat de antenne naar de aarde wijst.', 'Spinning wheels inside turn it so the antenna points at the Earth.'],
      sat(90, 50, 1.4) + circle(90, 50, 5, 'packet') + '<path d="M80 30a14 14 0 0 1 20 0" class="arrow"/>' + line('M90 64v14') + golf(90, 80, 180, 104) + aardeBoog(112)],
    [['Rond de aarde draait ook veel rommel die je moet ontwijken.', 'Around the Earth there is also lots of junk you have to dodge.'],
      aarde(120, 60, 24) + [[60, 30], [180, 26], [200, 80], [50, 90], [150, 100], [90, 20], [210, 50]].map(([x, y], i) => box(x, y, 4 + (i % 3) * 3, 4, 'chip')).join('') + sat(70, 60, 0.5)],
  ],
  'ruimte-hoe-je-telefoon-weet-waar-je-bent': [
    [['Hoe langer het signaal onderweg is, hoe verder weg de satelliet.', 'The longer the signal is on its way, the further away the satellite.'],
      sat(40, 30, 0.6) + golf(46, 36, 190, 90) + telefoon(200, 90) + tx(120, 46, L('tijd × lichtsnelheid', 'time × light speed'), 'mid small') + label(120, 112, L('= afstand', '= distance'))],
    [['Drie afstanden geven je plek. De vierde satelliet zet je klok gelijk.', 'Three distances give your place. The fourth satellite sets your clock.'],
      circle(90, 60, 36, 'w dash') + circle(140, 60, 36, 'w dash') + circle(115, 90, 36, 'w dash') + circle(115, 64, 4, 'hot') + label(205, 30, L('4e: klok', '4th: clock'))],
    [['De klokken boven lopen een heel klein beetje anders dan klokken op de grond.', 'The clocks up there run a tiny bit differently from clocks on the ground.'],
      circle(70, 40, 20, 'paper') + line('M70 40V26M70 40l10 6') + circle(170, 84, 20, 'paper') + line('M170 84V70M170 84l8 8') + label(70, 74, L('boven', 'above')) + label(170, 116, L('grond', 'ground')) + tx(120, 60, '≠', 'mid big')],
    [['Tussen hoge gebouwen kaatst het signaal en klopt je plek minder goed.', 'Between tall buildings the signal bounces and your position is less accurate.'],
      box(30, 30, 40, 80, 'paper') + box(170, 20, 40, 90, 'paper') + sat(120, 14, 0.5) + line('M120 20L190 60L110 96', 'sig dash') + telefoon(110, 96)],
  ],
  'ruimte-leven-in-het-ruimtestation': [
    [['Het station valt de hele tijd om de aarde heen, en jij valt mee: je zweeft.', 'The station falls around the Earth all the time, and you fall along: you float.'],
      box(40, 24, 160, 72, 'screen') + '<g transform="rotate(30 100 60)">' + persoon(100, 60) + '</g>' + circle(160, 46, 6, 'globe') + circle(150, 76, 4, 'packet') + label(120, 112, L('alles zweeft', 'everything floats'))],
    [['Water en lucht worden steeds opnieuw schoongemaakt.', 'Water and air are cleaned again and again.'],
      '<path d="M120 20a40 40 0 1 1 -1 0" class="arrow" fill="none"/>' + arrow(118, 20, 124, 20) + circle(80, 60, 10, 'globe') + label(80, 84, L('water', 'water')) + box(150, 50, 20, 20, 'paper') + label(160, 84, L('zuiveren', 'cleaning'))],
    [['Spieren en botten worden zwakker. Elke dag twee uur sporten helpt.', 'Muscles and bones get weaker. Two hours of exercise each day helps.'],
      box(40, 70, 80, 10, 'chip') + circle(50, 88, 6, 'part') + circle(110, 88, 6, 'part') + persoon(80, 60) + tx(180, 60, '2 ' + L('uur', 'hours'), 'mid small')],
    [['Anderhalf uur per rondje: zestien keer per dag zon op en zon onder.', 'An hour and a half per lap: sixteen sunrises and sunsets a day.'],
      aarde(120, 60, 26) + '<path d="M120 34a26 26 0 0 1 0 52z" class="chip"/>' + circle(120, 60, 44, 'w dash') + circle(20, 60, 10, 'packet') + sat(164, 60, 0.3) + label(200, 104, L('16 × per dag', '16 × a day'))],
  ],
  'ruimte-praten-met-een-ruimtesonde': [
    [['Hoe verder weg, hoe langer een bericht onderweg is: minuten tot een dag.', 'The further away, the longer a message travels: minutes to a day.'],
      aarde(24, 60, 14) + circle(70, 40, 5, 'paper') + circle(150, 70, 8, 'packet') + golf(38, 60, 140, 70) +
      label(70, 26, L('1 seconde', '1 second')) + label(150, 94, L('Mars: minuten', 'Mars: minutes')) + label(204, 60, L('Voyager: 1 dag', 'Voyager: 1 day'))],
    [['Grote schotels op aarde vangen de zwakke signalen op.', 'Big dishes on Earth catch the weak signals.'],
      line('M10 108H230') + schotel(60, 70, 2) + schotel(160, 80, 1.3) + golf(200, 10, 76, 50)],
    [['Voyager 1 is zo ver dat zijn signaal zwakker is dan een fluistering.', 'Voyager 1 is so far away that its signal is weaker than a whisper.'],
      sat(200, 40, 0.6) + golf(190, 46, 40, 90) + schotel(30, 90, 0.8) + tx(110, 40, L('sinds 1977', 'since 1977'), 'mid small')],
    [['Met licht in plaats van radio kun je veel meer tegelijk sturen.', 'With light instead of radio you can send much more at once.'],
      circle(40, 40, 10, 'packet') + line('M50 40L200 40', 'ray') + label(120, 30, L('licht: veel', 'light: a lot')) + circle(40, 84, 10, 'paper') + golf(50, 84, 200, 84) + label(120, 104, L('radio: minder', 'radio: less'))],
  ],
  'ruimte-landen-op-mars': [
    [['Zeven minuten lang moet de sonde alles zelf doen: niemand kan op tijd helpen.', 'For seven minutes the probe must do everything itself: nobody can help in time.'],
      '<path d="M-10 120Q120 90 250 120z" class="sand"/>' + line('M40 10Q110 30 150 96', 'w dash') + circle(100, 36, 8, 'part') + tx(190, 40, '7 min', 'mid big')],
    [['Het hitteschild remt op de lucht en wordt gloeiend heet.', 'The heat shield brakes on the air and becomes glowing hot.'],
      '<path d="M80 60a40 40 0 0 1 80 0z" class="packet"/>' + box(96, 30, 48, 30, 'part') + [90, 120, 150].map((x) => line('M' + x + ' 70v14', 'heat')).join('') + arrow(200, 30, 140, 90)],
    [['Eerst een parachute, daarna raketjes die het laatste stuk afremmen.', 'First a parachute, then little rockets that brake the last part.'],
      '<path d="M50 30a30 18 0 0 1 60 0z" class="paper"/>' + line('M50 30L80 60M110 30L80 60') + box(72, 60, 16, 12, 'part') + label(80, 90, L('parachute', 'parachute')) +
      box(156, 50, 24, 14, 'part') + [160, 176].map((x) => '<path d="M' + x + ' 64q3 14 6 0z" class="packet"/>').join('') + label(168, 96, L('raketjes', 'rockets'))],
    [['Een kraan laat de rover aan touwen zakken en vliegt dan weg.', 'A crane lowers the rover on ropes and then flies away.'],
      '<path d="M-10 120Q120 100 250 120z" class="sand"/>' + box(96, 20, 48, 14, 'part') + line('M106 34L110 74M134 34L130 74') + box(100, 74, 40, 16, 'chip') + circle(106, 94, 5, 'part') + circle(134, 94, 5, 'part') + arrow(150, 22, 200, 8)],
  ],
};
