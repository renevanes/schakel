/**
 * Tekeningen bij Ruimtevaart, deel De aarde van boven (38-4): weersatellieten, de aarde opmeten, ruimtepuin en terug door de dampkring.
 * Eén tekening per uitlegkaart, viewBox 240 × 120, in de stijl van lesson-art-ruimtevaart.ts.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const circle = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => line('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'arrow');
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
/** Een satelliet: een kastje met twee zonnepanelen. */
const sat = (x: number, y: number, s = 1): string => box(x - 26 * s, y - 5 * s, 18 * s, 10 * s, 'screen') + box(x + 8 * s, y - 5 * s, 18 * s, 10 * s, 'screen') +
  line('M' + (x - 8 * s) + ' ' + y + 'h' + 16 * s) + box(x - 6 * s, y - 7 * s, 12 * s, 14 * s, 'chip');
const aardeBoog = (y = 100): string => '<path d="M-10 120Q120 ' + (y - 24) + ' 250 120z" class="globe"/>';
const aarde = (x: number, y: number, r: number): string => circle(x, y, r, 'globe') + '<path d="M' + (x - r * 0.5) + ' ' + (y - r * 0.4) + 'q' + r * 0.3 + ' ' + r * 0.2 + ' ' + r * 0.2 + ' ' + r * 0.6 + '" class="mountain"/>';
const sterren = (pts: [number, number][]): string => pts.map(([x, y]) => circle(x, y, 1.4, 'dot')).join('');
/** Een wolk met zijn midden-onder op (x, y). */
const wolk = (x: number, y: number, s = 1, cls = 'paper'): string => '<path d="M' + (x - 20 * s) + ' ' + y + 'q' + -8 * s + ' ' + -12 * s + ' ' + 6 * s + ' ' + -14 * s + 'q' + 6 * s + ' ' + -12 * s + ' ' + 20 * s + ' ' + -6 * s + 'q' + 14 * s + ' ' + -4 * s + ' ' + 14 * s + ' ' + 10 * s + 'q' + 10 * s + ' ' + 4 * s + ' 0 ' + 10 * s + 'z" class="' + cls + '"/>';
/** Een capsule met het hitteschild naar links-onder, punt rechtsboven. */
const capsule = (x: number, y: number, s = 1): string => '<path d="M' + (x - 14 * s) + ' ' + (y + 10 * s) + 'L' + (x + 4 * s) + ' ' + (y - 14 * s) + 'L' + (x + 16 * s) + ' ' + (y - 4 * s) + 'L' + (x - 2 * s) + ' ' + (y + 20 * s) + 'z" class="part"/>' +
  line('M' + (x - 16 * s) + ' ' + (y + 12 * s) + 'L' + (x - 2 * s) + ' ' + (y + 22 * s), 'w thick');
/** Een parachute boven (x, y) met de last op (x, y). */
const parachute = (x: number, y: number, s = 1): string => '<path d="M' + (x - 24 * s) + ' ' + (y - 30 * s) + 'q' + 24 * s + ' ' + -26 * s + ' ' + 48 * s + ' 0z" class="paper"/>' +
  line('M' + (x - 24 * s) + ' ' + (y - 30 * s) + 'L' + x + ' ' + y + 'M' + (x + 24 * s) + ' ' + (y - 30 * s) + 'L' + x + ' ' + y, 'w fine');

export const AARDE_ART: Record<string, Art[]> = {
  'ruimte-het-weer-van-boven': [
    [['Op 36.000 kilometer draait een satelliet even snel rond als de aarde en ziet hij steeds dezelfde helft.', 'At 36,000 kilometres a satellite goes round as fast as the Earth turns and always sees the same half.'],
      aarde(70, 62, 34) + '<ellipse cx="70" cy="62" rx="64" ry="20" class="w dash" fill="none"/>' + sat(178, 40, 0.8) +
      line('M160 46L96 40M160 50L96 86', 'sig dash') + label(186, 70, L('36.000 km', '36,000 km')) + label(186, 82, L('staat stil', 'stands still'))],
    [['Laag over de polen vliegt een satelliet in 100 minuten rond, terwijl de aarde eronder draait.', 'Low over the poles a satellite flies round in 100 minutes, while the Earth turns beneath it.'],
      aarde(120, 64, 36) + '<ellipse cx="120" cy="64" rx="14" ry="48" class="w dash" fill="none"/>' + sat(120, 14, 0.6) +
      line('M68 96q-10 -10 -4 -24', 'arrow') + label(52, 112, L('aarde draait', 'Earth turns')) + label(196, 60, L('100 minuten', '100 minutes')) + label(196, 72, L('per rondje', 'per lap'))],
    [['Hoge wolken zijn koud en lichten op een warmtebeeld fel op; de warme grond blijft donker.', 'High clouds are cold and show up bright on a heat picture; the warm ground stays dark.'],
      box(14, 20, 100, 84, 'chip') + wolk(64, 60, 1.2, 'paper') + label(64, 114, L('warmtebeeld', 'heat picture')) +
      line('M140 100V22', 'w fine') + line('M136 30h8M136 66h8M136 96h8', 'w fine') + label(170, 32, L('min 50°', 'minus 50°')) + label(170, 70, L('wolk', 'cloud')) + label(170, 98, L('grond 15°', 'ground 15°')) + wolk(214, 34, 0.6)],
    [['Een weermodel deelt de lucht op in blokjes en rekent uit hoe die veranderen.', 'A weather model divides the air into blocks and works out how they change.'],
      aardeBoog(104) + [0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2].map((j) => box(30 + i * 30, 30 + j * 20, 26, 16, j === 1 && i === 2 ? 'screen' : 'paper')).join('')).join('') +
      arrow(116, 58, 150, 58) + sat(210, 18, 0.5) + line('M196 24L160 34', 'sig dash')],
    [['De buienradar staat op de grond en vangt de echo van regendruppels; een satelliet ziet de wolk van boven.', 'The rain radar stands on the ground and catches the echo from raindrops; a satellite sees the cloud from above.'],
      line('M0 106H240', 'w') + box(30, 76, 20, 30, 'part') + circle(40, 70, 10, 'screen') + label(40, 116, 'radar') +
      wolk(130, 52, 1.4) + line('M118 58l-4 12M132 58l-4 12M146 58l-4 12', 'sig') + line('M50 66L104 50', 'sig dash') + line('M104 56L50 72', 'sig dash') +
      sat(200, 14, 0.6) + line('M190 22L150 34', 'sig dash')],
  ],
  'ruimte-de-aarde-opmeten': [
    [['Een lage satelliet scant een brede strook terwijl de aarde onder hem draait.', 'A low satellite scans a wide strip while the Earth turns beneath it.'],
      aardeBoog(100) + sat(120, 20, 0.7) + '<path d="M110 28L70 96H170L130 28z" class="ray"/>' + label(120, 112, L('strook van 290 km', 'strip of 290 km')) + sterren([[20, 20], [60, 14], [200, 24], [222, 50]])],
    [['Een gezonde plant kaatst veel infrarood terug, een droge plant veel minder.', 'A healthy plant reflects a lot of infrared, a dry plant much less.'],
      line('M0 104H240', 'w') + line('M60 104V60M60 76l-14 -10M60 70l14 -12', 'copper') + line('M180 104V74M180 86l-10 4M180 80l10 2', 'copper') +
      line('M60 50V14', 'ray') + line('M66 50V14', 'ray') + line('M180 66V40', 'ray') + label(60, 116, L('gezond', 'healthy')) + label(180, 116, L('droog', 'dry')) + label(120, 20, L('infrarood terug', 'infrared back'))],
    [['Een radar zendt zelf radiogolven en kijkt zo door wolken heen, ook ’s nachts.', 'A radar sends its own radio waves and so looks through clouds, at night too.'],
      sat(50, 18, 0.6) + wolk(110, 62, 1.6) + line('M58 26L170 96', 'sig dash') + line('M176 92L66 24', 'sig dash') + line('M0 104H240', 'w') +
      box(160, 92, 36, 12, 'part') + label(200, 50, L('door de wolk', 'through cloud'))],
    [['De satelliet meet hoe lang een puls naar het water en terug onderweg is.', 'The satellite measures how long a pulse takes to the water and back.'],
      sat(120, 16, 0.7) + line('M114 26V96', 'sig dash') + line('M126 96V26', 'sig dash') + '<path d="M0 100q20 -6 40 0t40 0t40 0t40 0t40 0t40 0V120H0z" class="globe"/>' +
      label(170, 60, L('heen en terug', 'there and back')) + label(54, 60, L('1.336 km', '1,336 km'))],
    [['Een warmtecamera ziet de vuurhaarden van een bosbrand dwars door de rook heen.', 'A heat camera sees the hot spots of a forest fire right through the smoke.'],
      line('M0 106H240', 'w') + [30, 60, 90, 150, 180, 210].map((x) => line('M' + x + ' 106V86l-8 0l8 -16l8 16h-8', 'copper')).join('') +
      '<path d="M114 106c-10 0 -12 -12 -4 -22c0 8 6 8 6 2c4 6 10 10 6 18z" class="hot"/>' + wolk(118, 60, 1.2, 'fog') + sat(120, 14, 0.5) + line('M120 22V86', 'ray')],
  ],
  'ruimte-ruimtepuin': [
    [['Om de aarde vliegen satellieten, oude rakettrappen en duizenden scherven.', 'Around the Earth fly satellites, old rocket stages and thousands of fragments.'],
      aarde(120, 62, 30) + '<ellipse cx="120" cy="62" rx="92" ry="40" class="w dash" fill="none"/>' + sat(40, 40, 0.5) + box(190, 84, 24, 10, 'part') +
      [[60, 98], [80, 20], [150, 18], [206, 40], [44, 80], [170, 104], [100, 104], [220, 70]].map(([x, y]) => circle(x, y, 2, 'dot')).join('') + label(202, 108, L('rakettrap', 'rocket stage'))],
    [['Bij 10 kilometer per seconde heeft een bolletje van 1,4 gram meer energie dan een rijdende auto.', 'At 10 kilometres per second a ball of 1.4 grams has more energy than a moving car.'],
      circle(40, 50, 5, 'hot') + line('M10 50H30', 'arrow') + label(40, 70, L('1,4 gram', '1.4 grams')) + label(40, 82, '10 km/s') +
      tx(116, 56, '=', 'mid big') + box(150, 40, 64, 24, 'part') + circle(164, 68, 7, 'chip') + circle(200, 68, 7, 'chip') + line('M210 52H226', 'arrow') + label(182, 92, L('40 km/u', '40 km/h'))],
    [['Lager is de lucht dikker en remt het puin sneller af.', 'Lower down the air is thicker and slows the debris faster.'],
      aardeBoog(110) + [0, 1, 2, 3].map((i) => line('M10 ' + (90 - i * 20) + 'H230', 'w dash')).join('') +
      label(40, 84, L('300 km: maanden', '300 km: months')) + label(52, 44, L('1000 km: eeuwen', '1000 km: centuries')) + line('M160 30q30 20 40 54', 'arrow') + circle(160, 30, 3, 'dot')],
    [['Eén botsing maakt duizenden scherven, die weer andere satellieten kunnen raken.', 'One collision makes thousands of fragments, which can hit other satellites in turn.'],
      sat(60, 60, 0.6) + '<path d="M100 60l10 -6l-2 12z" class="hot"/>' + [[130, 40], [140, 56], [134, 74], [150, 46], [156, 66], [146, 84], [166, 54], [170, 76]].map(([x, y]) => circle(x, y, 2, 'dot')).join('') +
      line('M174 60L200 60', 'arrow') + sat(214, 60, 0.4) + label(120, 108, L('kettingreactie', 'chain reaction'))],
    [['Lage satellieten verbranden aan het eind; hoge gaan naar een kerkhofbaan.', 'Low satellites burn up at the end; high ones go to a graveyard orbit.'],
      aarde(70, 70, 26) + sat(70, 22, 0.4) + line('M70 30q10 14 -2 26', 'arrow') + '<path d="M66 60l4 -8l4 8z" class="hot"/>' +
      '<path d="M140 100a60 60 0 0 1 90 -60" class="w dash" fill="none"/>' + '<path d="M150 110a70 70 0 0 1 86 -84" class="w dash" fill="none"/>' + sat(210, 18, 0.4) + label(170, 112, L('kerkhofbaan', 'graveyard orbit'))],
  ],
  'ruimte-terug-door-de-dampkring': [
    [['Een korte remstoot maakt de baan zo laag dat de capsule de dampkring raakt.', 'A short braking burn makes the orbit so low that the capsule hits the atmosphere.'],
      aarde(80, 72, 32) + '<ellipse cx="80" cy="72" rx="74" ry="34" class="w dash" fill="none"/>' + '<path d="M154 72Q150 110 100 104" class="arrow"/>' + capsule(170, 56, 0.6) +
      '<path d="M182 42l14 -8l-2 12z" class="hot"/>' + label(204, 80, L('remstoot', 'braking burn'))],
    [['Voor de capsule wordt de lucht in elkaar geduwd en gloeiend heet.', 'In front of the capsule the air is squeezed together and becomes glowing hot.'],
      '<path d="M60 96Q40 50 90 20" class="hot"/>' + capsule(100, 60) + line('M180 20L120 50', 'arrow') + label(184, 70, L('gloeiende lucht', 'glowing air')) + label(184, 82, L('plasma', 'plasma'))],
    [['Het hitteschild verkoolt langzaam en neemt de warmte mee als het wegbrandt.', 'The heat shield slowly chars and takes the heat away as it burns off.'],
      box(40, 30, 120, 50, 'part') + box(40, 80, 120, 16, 'chip') + [60, 90, 120, 150].map((x) => line('M' + x + ' 104q-4 6 0 12', 'heat')).join('') +
      label(196, 50, L('binnen 20°', 'inside 20°')) + label(196, 92, L('buiten 1500°', 'outside 1500°'))],
    [['Te steil wordt het te heet, te vlak ketst de capsule terug de ruimte in.', 'Too steep gets too hot, too shallow and the capsule skips back into space.'],
      aardeBoog(110) + '<path d="M20 20L90 96" class="arrow"/>' + label(70, 40, L('te steil', 'too steep')) + '<path d="M100 30Q160 84 230 30" class="arrow"/>' + label(200, 70, L('te vlak', 'too shallow')) +
      '<path d="M60 20Q110 60 130 96" class="w dash" fill="none"/>' + label(146, 104, L('goed', 'right'))],
    [['Op het eind gaan de parachutes open en landt de capsule zacht.', 'At the end the parachutes open and the capsule lands gently.'],
      parachute(120, 70) + circle(120, 76, 8, 'part') + '<path d="M0 104q20 -6 40 0t40 0t40 0t40 0t40 0t40 0V120H0z" class="globe"/>' + label(200, 40, L('10 km hoog', '10 km up'))],
  ],
};
