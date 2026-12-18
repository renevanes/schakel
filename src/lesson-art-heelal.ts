/**
 * Tekeningen bij het pad Ruimtevaart, deel Kijken naar het heelal (content/ruimtevaart-heelal.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const sterren = (pts: [number, number][]): string => pts.map(([x, y]) => circ(x, y, 1.6, 'dot')).join('');
/** Een kleurenstrook van violet naar rood, met donkere streepjes op de plekken in xs (0..1). */
const strook = (x: number, y: number, w: number, h: number, xs: number[], id: string): string =>
  '<defs><linearGradient id="' + id + '"><stop offset="0" stop-color="#7b4fd6"/><stop offset=".3" stop-color="#3b7de2"/><stop offset=".5" stop-color="#3aa760"/><stop offset=".7" stop-color="#e8c20c"/><stop offset="1" stop-color="#d9452b"/></linearGradient></defs>' +
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="url(#' + id + ')"/>' +
  xs.map((f) => '<rect x="' + (x + f * w - 1.2).toFixed(1) + '" y="' + y + '" width="2.4" height="' + h + '" fill="#20252b"/>').join('');
/** Een telescoopbuis die schuin omhoog wijst. */
const kijker = (x: number, y: number, len = 70, br = 16): string =>
  '<g transform="rotate(-30 ' + x + ' ' + y + ')">' + box(x, y - br / 2, len, br, 'part') + box(x + len - 4, y - br / 2 - 3, 8, br + 6, 'chip') + '</g>' + line('M' + (x + 10) + ' ' + y + 'l-10 40M' + (x + 10) + ' ' + y + 'l10 40');
/** Een schotel van een radiotelescoop. */
const schotel = (x: number, y: number, s = 1): string =>
  '<path d="M' + (x - 22 * s) + ' ' + (y - 10 * s) + 'Q' + x + ' ' + (y + 16 * s) + ' ' + (x + 22 * s) + ' ' + (y - 10 * s) + 'z" class="paper"/>' + line('M' + x + ' ' + (y + 3 * s) + 'v' + 22 * s + 'M' + (x - 8 * s) + ' ' + (y + 25 * s) + 'h' + 16 * s) + line('M' + x + ' ' + (y + 3 * s) + 'L' + x + ' ' + (y - 16 * s), 'w fine');

export const HEELAL_ART: Record<string, Art[]> = {
  'ruimte-hoe-een-telescoop-werkt': [
    [['Een brede opening vangt veel meer licht dan je pupil.', 'A wide opening catches much more light than your pupil.'],
      sterren([[20, 16], [44, 30], [70, 12], [100, 24], [150, 14], [190, 28], [220, 12]]) +
      circ(50, 82, 4, 'chip') + label(50, 108, L('pupil', 'pupil')) + line('M50 40V76', 'arrow') +
      box(120, 62, 90, 30, 'part') + [130, 150, 170, 190, 200].map((x) => line('M' + x + ' 36V60', 'arrow')).join('') + label(165, 108, L('telescoop', 'telescope'))],
    [['Een lens buigt het licht, een holle spiegel kaatst het terug.', 'A lens bends the light, a curved mirror reflects it.'],
      '<path d="M40 30Q52 60 40 90Q28 60 40 30z" class="screen"/>' + line('M6 44H40L82 60M6 76H40L82 60', 'arrow') + label(44, 108, L('lens', 'lens')) +
      '<path d="M214 28Q200 60 214 92" class="w thick" fill="none"/>' + line('M130 40H208L160 60M130 80H208L160 60', 'arrow') + label(196, 108, L('spiegel', 'mirror'))],
    [['Met een kleine opening zijn twee sterren één vlek, met een grote twee puntjes.', 'With a small opening two stars are one blob, with a large one two dots.'],
      circ(64, 56, 26, 'screen') + circ(60, 56, 12, 'hot') + circ(68, 56, 12, 'hot') + label(64, 104, L('klein', 'small')) +
      circ(176, 56, 26, 'screen') + circ(168, 56, 4, 'hot') + circ(184, 56, 4, 'hot') + label(176, 104, L('groot', 'large'))],
    [['Een camera achter de telescoop spaart uren licht op.', 'A camera behind the telescope saves up light for hours.'],
      box(20, 30, 70, 60, 'chip') + Array.from({ length: 24 }, (_, i) => box(26 + (i % 6) * 10, 36 + Math.floor(i / 6) * 12, 8, 10, i === 9 || i === 15 ? 'hot' : 'screen')).join('') + label(55, 108, L('beeldchip', 'image chip')) +
      arrow(100, 60, 128, 60) + [0, 1, 2].map((i) => box(138 + i * 8, 34 + i * 6, 54, 40, 'paper')).join('') + circ(180, 64, 3, 'hot') + label(180, 108, L('opnames op elkaar', 'shots stacked'))],
    [['Met een verrekijker zie je de manen van Jupiter.', 'With binoculars you see the moons of Jupiter.'],
      circ(46, 60, 26, 'part') + circ(104, 60, 26, 'part') + box(66, 50, 20, 20, 'chip') + label(75, 104, '7 × 50') +
      circ(186, 60, 12, 'hot') + [150, 164, 210, 222].map((x) => circ(x, 60, 2.4, 'dot')).join('') + label(186, 104, 'Jupiter')],
  ],
  'ruimte-terugkijken-in-de-tijd': [
    [['Het licht van de zon is 8 minuten onderweg naar de aarde.', 'The light of the Sun is 8 minutes on its way to the Earth.'],
      circ(36, 60, 26, 'hot') + circ(206, 60, 10, 'globe') + line('M68 60H190', 'arrow') + label(128, 50, L('8 minuten', '8 minutes')) + label(36, 106, L('zon', 'Sun')) + label(206, 106, L('aarde', 'Earth'))],
    [['Een lichtjaar is de afstand die licht in een jaar aflegt.', 'A light year is the distance light travels in a year.'],
      circ(24, 60, 8, 'hot') + line('M36 60H214', 'dash') + Array.from({ length: 4 }, (_, i) => line('M' + (36 + i * 44.5) + ' 54v12')).join('') +
      label(58, 46, L('1 jaar', '1 year')) + circ(216, 60, 5, 'hot') + label(125, 94, L('4,2 lichtjaar tot de buurster', '4.2 light years to the nearest star'))],
    [['Andromeda zie je zoals hij 2,5 miljoen jaar geleden was.', 'You see Andromeda as it was 2.5 million years ago.'],
      sterren([[14, 14], [40, 100], [70, 20], [110, 14], [226, 100], [200, 16]]) +
      '<ellipse cx="150" cy="58" rx="62" ry="20" class="screen" transform="rotate(-18 150 58)"/>' + '<ellipse cx="150" cy="58" rx="22" ry="8" class="hot" transform="rotate(-18 150 58)"/>' +
      circ(28, 62, 8, 'globe') + line('M84 60H40', 'arrow') + label(150, 104, L('2,5 miljoen jaar oud licht', 'light 2.5 million years old'))],
    [['Onderweg rekt het licht op en wordt het roder.', 'On the way the light stretches and gets redder.'],
      line('M10 60' + Array.from({ length: 8 }, (_, i) => 'q4 ' + (i % 2 ? 16 : -16) + ' 8 0').join(''), 'w') + label(40, 96, L('blauw', 'blue')) +
      arrow(84, 60, 108, 60) +
      line('M116 60' + Array.from({ length: 4 }, (_, i) => 'q14 ' + (i % 2 ? 16 : -16) + ' 28 0').join(''), 'w') + label(172, 96, L('rood, infrarood', 'red, infrared'))],
    [['Het oudste licht komt van alle kanten als zwakke radiogolven.', 'The oldest light comes from all directions as weak radio waves.'],
      '<ellipse cx="120" cy="58" rx="100" ry="44" class="screen"/>' + Array.from({ length: 30 }, (_, i) => circ(30 + ((i * 37) % 180), 26 + ((i * 23) % 64), 3 + (i % 3), i % 2 ? 'hot' : 'paper')).join('') + label(120, 116, L('380.000 jaar na het begin', '380,000 years after the start'))],
  ],
  'ruimte-wat-sterlicht-vertelt': [
    [['Een prisma haalt wit licht uit elkaar in alle kleuren.', 'A prism splits white light into all colours.'],
      line('M8 54H80', 'arrow') + '<path d="M80 86L104 30L128 86z" class="screen"/>' + strook(150, 44, 80, 22, [], 'hl-a') + line('M116 56L150 46M116 62L150 64', 'w fine') + label(190, 90, L('kleurenstrook', 'colour strip'))],
    [['Rode sterren zijn koeler, blauwwitte heter.', 'Red stars are cooler, bluish white ones hotter.'],
      '<circle cx="44" cy="54" r="22" fill="#d9452b"/>' + '<circle cx="120" cy="54" r="22" fill="#e8c20c"/>' + '<circle cx="196" cy="54" r="22" fill="#cfe2ff" stroke="#3b7de2" stroke-width="2"/>' +
      label(44, 98, '3.000°') + label(120, 98, '5.500°') + label(196, 98, '10.000°+')],
    [['Elke stof laat zijn eigen donkere streepjes achter.', 'Each substance leaves its own dark lines.'],
      strook(16, 30, 208, 26, [0.08, 0.2, 0.56, 0.58, 0.82], 'hl-b') + label(128, 76, L('natrium', 'sodium')) + line('M128 66V58', 'w fine') + label(186, 76, L('waterstof', 'hydrogen')) + line('M186 66V58', 'w fine') +
      label(120, 104, L('een streepjescode van stoffen', 'a barcode of substances'))],
    [['Gaat de ster van ons af, dan schuiven de streepjes naar rood.', 'If the star moves away, the lines shift to red.'],
      strook(16, 22, 208, 22, [0.2, 0.5, 0.7], 'hl-c') + strook(16, 66, 208, 22, [0.26, 0.56, 0.76], 'hl-d') + arrow(120, 96, 160, 96) +
      label(120, 116, L('naar rood: van ons af', 'to red: moving away'))],
    [['Heet dun gas geeft alleen licht in een paar vaste kleuren.', 'Hot thin gas only gives off light in a few fixed colours.'],
      '<rect x="16" y="40" width="208" height="26" rx="2" fill="#20252b"/>' + [[0.25, '#3b7de2'], [0.45, '#3aa760'], [0.86, '#d9452b']].map(([f, c]) => '<rect x="' + (16 + Number(f) * 208 - 2) + '" y="40" width="4" height="26" fill="' + c + '"/>').join('') +
      label(196, 84, L('waterstof', 'hydrogen')) + label(120, 104, L('heldere streepjes van een nevel', 'bright lines of a nebula'))],
  ],
  'ruimte-telescopen-boven-de-lucht': [
    [['Bewegende lucht laat sterren twinkelen.', 'Moving air makes stars twinkle.'],
      circ(120, 14, 3, 'hot') + '<path d="M0 44q30 -10 60 0t60 0t60 0t60 0M0 60q30 10 60 0t60 0t60 0t60 0" class="w fine" fill="none"/>' + line('M120 18l-6 22l10 18l-6 20', 'arrow') +
      '<path d="M-10 120L60 84L130 120z" class="mountain"/>' + kijker(54, 92, 36, 10) + label(196, 104, L('hoog en droog', 'high and dry'))],
    [['De lucht laat gewoon licht en radio door, andere straling niet.', 'The air lets ordinary light and radio through, other radiation not.'],
      box(0, 60, 240, 28, 'screen') + label(220, 80, L('lucht', 'air')) +
      [[24, false, 'UV'], [64, false, L('röntgen', 'X-ray')], [104, true, L('licht', 'light')], [144, false, L('warmte', 'heat')], [184, true, 'radio']].map(([x, door, n]) =>
        line('M' + x + ' 22V' + (door ? 100 : 60), 'arrow') + label(+x, door ? 114 : 14, String(n))).join('')],
    [['James Webb staat ver weg en blijft in de schaduw van zijn zonnescherm.', 'James Webb is far away and stays in the shade of its sunshield.'],
      circ(20, 60, 14, 'hot') + circ(96, 60, 8, 'globe') + line('M108 60H168', 'dash') + label(138, 52, L('1,5 mln km', '1.5 mln km')) +
      '<path d="M176 38L184 86L190 86L182 38z" class="paper"/>' + [0, 1, 2].map((i) => '<path d="M' + (200 + i * 7) + ' 48l6 -4l6 4l0 8l-6 4l-6 -4z" class="chip"/>').join('') + label(200, 104, 'Webb')],
    [['Schotels ver uit elkaar werken samen als één grote schotel.', 'Dishes far apart work together as one big dish.'],
      schotel(40, 50, 0.9) + schotel(200, 50, 0.9) + line('M40 92H200', 'dash') + label(120, 86, L('samen één schotel', 'together one dish'))],
    [['Drie zwart-witopnames door filters worden samen één kleurenfoto.', 'Three black-and-white shots through filters together become one colour photo.'],
      [0, 1, 2].map((i) => box(14 + i * 50, 30, 42, 42, 'paper') + circ(35 + i * 50, 51, 8 + i * 3, 'dot')).join('') + arrow(166, 51, 186, 51) +
      '<circle cx="210" cy="51" r="20" fill="#d9452b" opacity=".8"/><circle cx="210" cy="51" r="13" fill="#3aa760" opacity=".8"/><circle cx="210" cy="51" r="7" fill="#3b7de2"/>' + label(120, 104, L('elk filter krijgt een kleur', 'each filter gets a colour'))],
  ],
  'ruimte-planeten-bij-andere-sterren': [
    [['Naast zijn ster is een planeet miljarden keren zwakker.', 'Next to its star a planet is billions of times fainter.'],
      circ(90, 60, 30, 'hot') + circ(90, 60, 44, 'screen') + circ(90, 60, 30, 'hot') + circ(180, 54, 3, 'dot') + line('M176 66L160 76', 'w fine') + label(186, 88, L('planeet', 'planet'))],
    [['Gaat de planeet voor de ster langs, dan is er een klein dipje.', 'When the planet passes in front of the star, there is a small dip.'],
      circ(60, 50, 32, 'hot') + circ(60, 50, 7, 'chip') + line('M14 50H106', 'dash') +
      line('M128 40H160L166 54H184L190 40H230', 'w') + label(176, 72, L('dipje', 'dip')) + label(178, 100, L('licht van de ster', 'light of the star'))],
    [['Ster en planeet draaien samen; de ster wiebelt een beetje.', 'Star and planet turn together; the star wobbles a little.'],
      '<ellipse cx="90" cy="60" rx="70" ry="24" class="w fine" fill="none"/>' + circ(98, 60, 18, 'hot') + circ(160, 60, 6, 'chip') + line('M84 92H112', 'arrow') + line('M112 92H84', 'arrow') +
      strook(176, 30, 56, 14, [0.4], 'hl-e') + strook(176, 54, 56, 14, [0.5], 'hl-f') + label(204, 86, L('heen en weer', 'back and forth'))],
    [['In de bewoonbare zone kan water vloeibaar zijn.', 'In the habitable zone water can be liquid.'],
      circ(20, 60, 18, 'hot') + '<path d="M90 10A90 90 0 0 1 90 110" class="w fine" fill="none"/><path d="M150 10A150 150 0 0 1 150 110" class="w fine" fill="none"/>' +
      circ(64, 60, 5, 'chip') + circ(120, 56, 6, 'globe') + circ(196, 64, 6, 'paper') + label(56, 110, L('te heet', 'too hot')) + label(120, 110, L('precies', 'just right')) + label(196, 110, L('te koud', 'too cold'))],
    [['Een amateurtelescoop meet het dipje van een grote planeet.', 'An amateur telescope measures the dip of a large planet.'],
      '<path d="M-10 120L250 120L250 96Q120 86 -10 96z" class="globe"/>' + kijker(60, 86, 56, 14) + circ(200, 22, 5, 'hot') + line('M140 70H170L174 78H186L190 70H226', 'w') + label(184, 58, L('1 procent', '1 percent'))],
  ],
};
