/**
 * Tekeningen bij Hoe apparaten werken, deel De auto van binnen (29-16): de verbrandingsmotor, remmen en ABS, gordel en airbag,
 * radar en camera’s, en het netwerk in je auto. Eén tekening per uitlegkaart, viewBox 240 × 120.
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
/** Een auto van opzij met de voorkant rechts; (x, y) is linksonder. */
const auto = (x: number, y: number, s = 1): string => '<path d="M' + x + ' ' + (y - 8 * s) + 'v' + -14 * s + 'l' + 14 * s + ' ' + -4 * s + 'l' + 14 * s + ' ' + -14 * s + 'h' + 30 * s + 'l' + 16 * s + ' ' + 16 * s + 'l' + 18 * s + ' ' + 4 * s + 'v' + 12 * s + 'z" class="part"/>' +
  circle(x + 20 * s, y - 6 * s, 7 * s, 'chip') + circle(x + 74 * s, y - 6 * s, 7 * s, 'chip');
/** Een cilinder met zuiger op hoogte h (0 = boven, 1 = onder); (x, y) is linksboven. */
const cilinder = (x: number, y: number, h: number): string => line('M' + x + ' ' + y + 'v60M' + (x + 40) + ' ' + y + 'v60', 'w thick') + line('M' + x + ' ' + y + 'h40', 'w') +
  box(x + 3, y + 10 + h * 30, 34, 14, 'paper') + line('M' + (x + 20) + ' ' + (y + 24 + h * 30) + 'L' + (x + 20) + ' ' + (y + 74), 'w');
/** Een poppetje van opzij, zittend; (x, y) is de heup. */
const zittend = (x: number, y: number): string => circle(x + 6, y - 34, 7) + line('M' + x + ' ' + y + 'L' + (x + 4) + ' ' + (y - 26) + 'M' + x + ' ' + y + 'h20v18', 'w thick');
/** Een rekenkastje met een label eronder. */
const kastje = (x: number, y: number, s: string): string => box(x - 14, y - 9, 28, 18, 'chip') + label(x, y + 20, s);

export const AUTO_ART: Record<string, Art[]> = {
  'app-de-verbrandingsmotor': [
    [['Het hete gas duwt de zuiger omlaag; de krukas maakt daar draaien van.', 'The hot gas pushes the piston down; the crankshaft turns that into rotation.'],
      cilinder(60, 14, 0.6) + '<path d="M66 18h28v18h-28z" class="hot"/>' + circle(80, 96, 14, 'w') + line('M80 96L92 90', 'w thick') + line('M80 66L92 90', 'w') +
      label(170, 30, L('heet gas', 'hot gas')) + label(170, 56, L('zuiger', 'piston')) + label(170, 98, L('krukas', 'crankshaft')) + arrow(130, 30, 100, 28)],
    [['Vier stappen: aanzuigen, samenpersen, ontbranden en uitblazen.', 'Four steps: drawing in, squeezing, igniting and blowing out.'],
      [0, 1, 2, 3].map((i) => cilinder(14 + i * 58, 20, i % 2 === 0 ? 0.9 : 0.1)).join('') + '<path d="M132 34l4 -6l4 6z" class="hot"/>' +
      label(34, 112, L('aanzuigen', 'draw in')) + label(92, 112, L('persen', 'squeeze')) + label(150, 112, L('ontbranden', 'ignite')) + label(208, 112, L('uitblazen', 'blow out'))],
    [['Maar een kwart van de energie wordt beweging; de rest wordt warmte.', 'Only a quarter of the energy becomes movement; the rest becomes heat.'],
      box(20, 30, 50, 60, 'paper') + label(45, 104, L('benzine', 'petrol')) + arrow(76, 60, 104, 60) +
      '<rect x="110" y="70" width="110" height="20" class="bar strong"/>' + '<rect x="110" y="30" width="110" height="36" class="bar hot"/>' +
      label(165, 52, L('warmte: driekwart', 'heat: three quarters')) + label(165, 104, L('beweging: een kwart', 'movement: a quarter'))],
    [['De versnellingsbak houdt de motor in zijn toerental, net als de versnellingen op een fiets.', 'The gearbox keeps the engine at its speed, just like the gears on a bicycle.'],
      circle(60, 60, 30, 'part') + circle(60, 60, 4, 'chip') + circle(130, 60, 14, 'part') + circle(130, 60, 3, 'chip') + circle(190, 60, 40, 'w') +
      label(60, 108, L('motor', 'engine')) + label(130, 96, L('versnelling', 'gear')) + label(190, 112, L('wiel', 'wheel'))],
    [['Een katalysator zet schadelijke gassen om in minder schadelijke.', 'A catalytic converter turns harmful gases into less harmful ones.'],
      line('M10 60H70', 'w thick') + box(70, 40, 90, 40, 'part') + [0, 1, 2, 3, 4].map((i) => line('M74 ' + (46 + i * 7) + 'H156', 'w fine')).join('') + line('M160 60H230', 'w thick') +
      label(40, 46, L('vies gas', 'dirty gas')) + label(196, 46, L('schoner', 'cleaner')) + label(115, 96, L('boven 300°', 'above 300°'))],
  ],
  'app-remmen-en-abs': [
    [['Remvloeistof brengt de duw van het pedaal naar de grotere zuigers bij de wielen.', 'Brake fluid carries the push from the pedal to the bigger pistons at the wheels.'],
      box(20, 50, 30, 16, 'paper') + line('M10 30L30 58', 'w thick') + line('M50 58H170', 'copper') + box(170, 36, 40, 44, 'paper') +
      label(35, 84, L('pedaal', 'pedal')) + label(190, 96, L('grote zuiger', 'big piston')) + label(110, 48, L('vloeistof', 'fluid'))],
    [['Remblokken knijpen in de schijf, en de vaart wordt warmte.', 'Brake pads squeeze the disc, and the speed becomes heat.'],
      circle(100, 60, 44, 'part') + circle(100, 60, 10, 'chip') + box(136, 36, 14, 48, 'chip') + box(152, 36, 14, 48, 'chip') +
      [0, 8, 16].map((d) => line('M' + (176 + d) + ' 70q-4 -6 0 -12q4 -6 0 -12', 'heat')).join('') + label(200, 96, L('warmte', 'heat'))],
    [['Twee keer zo snel is vier keer zo’n lange remweg.', 'Twice as fast is a braking distance four times as long.'],
      line('M10 40H230M10 90H230', 'w fine') + '<rect x="20" y="28" width="48" height="12" class="bar strong"/>' + '<rect x="20" y="78" width="192" height="12" class="bar hot"/>' +
      label(44, 22, L('50 km/u: 12 m', '50 km/h: 12 m')) + label(116, 106, L('100 km/u: 48 m', '100 km/h: 48 m'))],
    [['Een sensor bij elk wiel telt de tanden van een ring; ABS ziet zo een wiel stilvallen.', 'A sensor at each wheel counts the teeth of a ring; that is how ABS sees a wheel stopping.'],
      circle(80, 60, 36, 'part') + Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return line('M' + (80 + Math.cos(a) * 36).toFixed(1) + ' ' + (60 + Math.sin(a) * 36).toFixed(1) + 'L' + (80 + Math.cos(a) * 42).toFixed(1) + ' ' + (60 + Math.sin(a) * 42).toFixed(1), 'w thick'); }).join('') +
      box(128, 50, 16, 20, 'chip') + line('M144 60H170', 'w') + kastje(190, 60, 'ABS')],
    [['Bij een slip remt de auto één wiel af en duwt zo de neus terug.', 'In a skid the car brakes one wheel and so pushes the nose back.'],
      '<path d="M20 110Q60 20 220 20" class="w dash" fill="none"/>' + '<g transform="rotate(-30 120 64)">' + box(90, 50, 60, 28, 'part') + box(140, 72, 10, 8, 'hot') + '</g>' +
      line('M156 40q16 10 10 30', 'arrow') + label(196, 96, L('één wiel remt', 'one wheel brakes'))],
  ],
  'app-gordel-en-airbag': [
    [['De auto staat stil, maar jouw lichaam gaat nog even door.', 'The car has stopped, but your body carries on for a moment.'],
      line('M200 20V110', 'w thick') + auto(110, 100) + zittend(140, 82) + arrow(160, 46, 186, 46) + label(70, 30, L('50 km/u', '50 km/h'))],
    [['De voorkant kreukt expres, zodat de auto minder plotseling stopt.', 'The front crumples on purpose, so the car stops less suddenly.'],
      line('M210 20V110', 'w thick') + auto(60, 100) + '<path d="M168 76l12 -6l-8 12l14 -4l-10 14" class="hot"/>' + label(110, 112, L('stevig', 'sturdy')) + label(190, 40, L('kreukt', 'crumples'))],
    [['Een versnellingsmeter meet hoe hard de auto afremt, duizenden keren per seconde.', 'An accelerometer measures how hard the car slows down, thousands of times per second.'],
      line('M20 100H220M20 100V20', 'w fine') + '<path d="M20 90L60 88L80 80L90 30L104 26L120 88L220 90" class="sig"/>' + line('M20 60H220', 'w dash') +
      label(170, 54, L('grens', 'threshold')) + label(98, 18, L('botsing', 'crash')) + label(46, 80, L('remmen', 'braking'))],
    [['Binnen drie honderdste seconde is de airbag vol, en hij loopt meteen weer leeg.', 'Within three hundredths of a second the airbag is full, and it empties straight away.'],
      box(150, 50, 16, 30, 'chip') + '<ellipse cx="128" cy="60" rx="26" ry="30" class="paper"/>' + zittend(70, 92) + [0, 1, 2].map((i) => circle(110 + i * 12, 92, 1.6, 'dot')).join('') + label(196, 40, L('30 ms', '30 ms')) + label(196, 96, L('gaatjes', 'holes'))],
    [['Na een botsing belt de auto zelf 112 en geeft hij zijn plek door.', 'After a crash the car calls 112 itself and passes on its location.'],
      auto(20, 100, 0.8) + line('M100 60L150 40', 'sig dash') + box(160, 20, 30, 44, 'screen') + tx(175, 46, '112', 'mid small') + label(175, 80, L('meldkamer', 'control room'))],
  ],
  'app-radar-en-cameras-in-de-auto': [
    [['De radar meet de afstand tot de auto voor je, ook in mist.', 'The radar measures the distance to the car in front, even in fog.'],
      auto(10, 100, 0.8) + auto(150, 100, 0.8) + line('M96 76Q122 70 148 76', 'sig dash') + line('M148 82Q122 88 96 82', 'sig dash') + label(122, 108, L('afstand', 'distance')) + label(122, 30, L('ook in mist', 'even in fog'))],
    [['De camera zoekt de lijnen op de weg, borden en fietsers.', 'The camera looks for the lines on the road, signs and cyclists.'],
      '<path d="M40 110L110 20M200 110L130 20" class="w"/>' + line('M120 110V96M120 84V70M120 58V44', 'w thick') + circle(196, 40, 14, 'paper') + tx(196, 44, '50', 'mid small') + box(14, 20, 40, 26, 'screen') + label(34, 58, 'camera')],
    [['Geluid uit de bumper kaatst tegen een paaltje terug.', 'Sound from the bumper bounces back off a post.'],
      auto(110, 100, 0.8) + box(40, 50, 10, 50, 'part') + [0, 1, 2].map((i) => '<path d="M' + (100 - i * 12) + ' 64q-6 10 0 20" class="sig"/>').join('') + label(60, 112, L('paaltje', 'post'))],
    [['Radar en camera samen: pas als ze het eens zijn, remt de auto zelf.', 'Radar and camera together: only when they agree does the car brake by itself.'],
      kastje(40, 40, 'radar') + kastje(40, 86, 'camera') + line('M54 40L100 60M54 86L100 66', 'w') + kastje(116, 62, L('samen', 'together')) + arrow(132, 62, 170, 62) + box(176, 50, 50, 24, 'hot') + label(201, 88, L('remmen', 'brake'))],
    [['Bij niveau 2 helpt de auto, maar houd jij je handen aan het stuur.', 'At level 2 the car helps, but you keep your hands on the wheel.'],
      [0, 1, 2, 3, 4, 5].map((i) => box(12 + i * 38, 90 - i * 12, 30, 12 + i * 12, i === 2 ? 'hot' : 'paper')).join('') + [0, 1, 2, 3, 4, 5].map((i) => label(27 + i * 38, 114, String(i))).join('') + label(103, 50, L('de meeste', 'most cars'))],
  ],
  'app-een-netwerk-in-je-auto': [
    [['Tientallen kleine computers in één auto, elk met een eigen taak.', 'Dozens of small computers in one car, each with its own task.'],
      auto(20, 100, 2.2).replace('class="part"', 'class="paper"') + [[60, 70], [100, 60], [140, 70], [180, 80], [80, 86]].map(([x, y]) => box(x - 8, y - 6, 16, 12, 'chip')).join('')],
    [['Alle kastjes hangen samen aan twee gedraaide draden.', 'All the boxes hang together on two twisted wires.'],
      '<path d="M10 70q10 -8 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" class="copper"/>' + '<path d="M10 70q10 8 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" class="w"/>' +
      kastje(40, 34, L('motor', 'engine')) + kastje(120, 34, L('remmen', 'brakes')) + kastje(200, 34, 'airbag') + line('M40 43V66M120 43V66M200 43V66', 'w fine')],
    [['Zenden twee kastjes tegelijk, dan gaat het laagste nummer voor.', 'If two boxes send at once, the lowest number goes first.'],
      kastje(40, 30, '160') + kastje(40, 86, '704') + line('M54 30L120 56M54 86L96 72', 'w') + tx(100, 76, '✕', 'mid small bad') + arrow(124, 58, 200, 58) + label(200, 80, L('160 gaat voor', '160 goes first'))],
    [['Via de stekker onder het dashboard leest de garage de foutmeldingen.', 'Through the plug under the dashboard the garage reads the fault messages.'],
      box(20, 30, 120, 50, 'paper') + box(60, 80, 30, 14, 'chip') + line('M75 94V108H170', 'w') + box(170, 80, 50, 36, 'screen') + label(195, 72, L('foutcode', 'fault code')) + label(80, 54, 'dashboard')],
    [['Een portier laat alleen berichten door die bij remmen en sturen horen.', 'A doorkeeper only lets through messages that belong with brakes and steering.'],
      box(14, 40, 50, 40, 'screen') + label(39, 96, 'internet') + line('M64 60H100', 'w') + box(100, 40, 40, 40, 'chip') + line('M140 60H176', 'w') + kastje(196, 44, L('remmen', 'brakes')) + kastje(196, 84, L('sturen', 'steering')) + label(120, 96, L('portier', 'doorkeeper'))],
  ],
};
