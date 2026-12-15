/**
 * Tekeningen bij het pad Hoe apparaten werken (content/apparaten-lessen.ts en pad-verhaal-apparaten.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120). Golven, lucht, oren en luidsprekers.
 */
import { lamp, tx, wire } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, r = 3, cls = 'air'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const f1 = (n: number): string => n.toFixed(1);

/** Een sinus van x tot x+w rond hoogte y, met uitslag a en p trillingen. */
function sine(x: number, y: number, w: number, a: number, p: number, cls = 'sig'): string {
  let d = '';
  for (let i = 0; i <= 80; i++) d += (i ? 'L' : 'M') + f1(x + (i / 80) * w) + ' ' + f1(y - a * Math.sin((i / 80) * p * 2 * Math.PI));
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een blokgolf van x tot x+w, met p trillingen. */
function square(x: number, y: number, w: number, a: number, p: number, cls = 'sig'): string {
  const s = w / p / 2;
  let d = 'M' + x + ' ' + (y + a);
  for (let i = 0; i < p; i++) d += 'V' + (y - a) + 'H' + f1(x + (2 * i + 1) * s) + 'V' + (y + a) + 'H' + f1(x + (2 * i + 2) * s);
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een golf die de som is van een grondtoon en boventonen. */
function sum(x: number, y: number, w: number, a: number, parts: number[], p = 2, cls = 'sig'): string {
  const max = parts.reduce((s, v) => s + Math.abs(v), 0) || 1;
  let d = '';
  for (let i = 0; i <= 120; i++) { const t = (i / 120) * p, v = parts.reduce((s, k, n) => s + k * Math.sin(2 * Math.PI * (n + 1) * t), 0) / max; d += (i ? 'L' : 'M') + f1(x + (i / 120) * w) + ' ' + f1(y - a * v); }
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een luidspreker van opzij: magneet, spoeltje en trechter; dx schuift de trechter. */
const speaker = (x: number, y: number, dx = 0): string => box(x - 26, y - 14, 18, 28, 'mags') + '<rect x="' + (x - 6 + dx) + '" y="' + (y - 9) + '" width="10" height="18" rx="2" class="coil"/>' +
  '<path d="M' + (x + 4 + dx) + ' ' + y + 'L' + (x + 30 + dx) + ' ' + (y - 30) + 'V' + (y + 30) + 'Z" class="cone"/>';
/** Een microfoon: kopje op een steel. */
const mic = (x: number, y: number): string => '<rect x="' + (x - 9) + '" y="' + (y - 22) + '" width="18" height="28" rx="9" class="chip"/><path d="M' + (x - 14) + ' ' + (y - 2) + 'a14 14 0 0 0 28 0M' + x + ' ' + (y + 12) + 'v12M' + (x - 8) + ' ' + (y + 24) + 'h16" class="w"/>';
/** Geluidsbogen rechts van x. */
const bows = (x: number, y: number, n = 3, cls = 'sig'): string => Array.from({ length: n }, (_, i) => '<path d="M' + (x + i * 12) + ' ' + (y - 10 - i * 6) + 'q' + (8 + i * 3) + ' ' + (10 + i * 6) + ' 0 ' + (20 + i * 12) + '" class="' + cls + '"/>').join('');
/** Rijen luchtdeeltjes: dichte plekken waar de druk hoog is. */
function air(x: number, y: number, w: number, rows: number, phase = 0): string {
  let s = '';
  for (let r = 0; r < rows; r++) for (let i = 0; i < 22; i++) { const u = i / 22, px = x + u * w + 6 * Math.sin(2 * Math.PI * (u * 2 + phase)); s += dot(f1(px) as unknown as number, y + r * 12, 2.2); }
  return s;
}
/** Een oor van opzij, met gehoorgang. */
const ear = (x: number, y: number): string => '<path d="M' + x + ' ' + (y - 34) + 'c22 0 30 18 24 34-4 10-14 12-14 24 0 8-10 12-16 6" class="skin"/><path d="M' + (x + 6) + ' ' + (y - 14) + 'c8 0 12 8 8 16" class="w fine"/>';
/** Een oscilloscoop: scherm met raster en een golf. */
const scope = (x: number, y: number, w: number, h: number, inner: string): string => box(x, y, w, h, 'screen') + '<path d="M' + x + ' ' + (y + h / 2) + 'H' + (x + w) + '" class="w fine"/>' + inner;
/** Staafjes van een spectrum. */
const bars = (x: number, y: number, hs: number[], step = 18, cls = 'bar'): string => hs.map((h, i) => '<rect x="' + (x + i * step) + '" y="' + (y - h) + '" width="' + (step - 5) + '" height="' + h + '" rx="2" class="' + cls + '"/>').join('') + '<path d="M' + (x - 4) + ' ' + y + 'H' + (x + hs.length * step) + '" class="w fine"/>';
/** Een wolk met een bliksem. */
const storm = (x: number, y: number): string => '<path d="M' + x + ' ' + y + 'a14 14 0 0 1 26-8 12 12 0 0 1 22 6h2a10 10 0 0 1 0 20H' + (x + 4) + 'a10 10 0 0 1-4-18z" class="paper"/><path d="M' + (x + 32) + ' ' + (y + 16) + 'l-8 14h8l-4 12 14-18h-8l6-8z" class="hot"/>';
/** Een stroomdeurtje (transistor). */
const npn = (x: number, y: number): string => '<path d="M' + (x - 10) + ' ' + (y + 6) + 'V' + (y - 6) + 'a10 10 0 0 1 20 0V' + (y + 6) + 'Z" class="chip"/><path d="M' + (x - 6) + ' ' + (y + 6) + 'v16M' + x + ' ' + (y + 6) + 'v16M' + (x + 6) + ' ' + (y + 6) + 'v16" class="w"/>';
/** Een magneet met noord en zuid. */
const magnet = (x: number, y: number, w = 40): string => box(x, y, w / 2, 16, 'magn') + box(x + w / 2, y, w / 2, 16, 'mags') + tx(x + w / 4, y + 12, 'N', 'mid tiny') + tx(x + (3 * w) / 4, y + 12, 'Z', 'mid tiny');
/** Een spoel: lussen om een staaf. */
const coil = (x: number, y: number, n = 6): string => box(x - 4, y - 8, n * 7 + 8, 16, 'iron') + Array.from({ length: n }, (_, i) => '<ellipse cx="' + (x + 3 + i * 7) + '" cy="' + y + '" rx="3" ry="11" class="coil"/>').join('');
/** Een telefoon. */
const phone = (x: number, y: number, inner = ''): string => '<rect x="' + (x - 18) + '" y="' + (y - 32) + '" width="36" height="64" rx="6" class="part"/><rect x="' + (x - 14) + '" y="' + (y - 25) + '" width="28" height="46" rx="2" class="screen"/>' + inner;

export const APPARATEN_ART: Record<string, Art[]> = {
  /* ---------- Het verhaal ---------- */
  'verhaal-apparaten-wat-een-signaal-is': [
    [['Een signaal tekenen: van links naar rechts de tijd, omhoog en omlaag de waarde. Alleen waar het verandert, zit een boodschap.', 'Drawing a signal: from left to right the time, up and down the value. Only where it changes is there a message.'],
      '<path d="M20 100H224M20 100V14" class="arrow"/>' + '<path d="M24 70H70" class="sig dash"/>' + sine(70, 60, 150, 26, 3) + tx(46, 62, L('niets', 'nothing'), 'mid tiny') + tx(150, 114, L('tijd', 'time'), 'mid tiny')],
    [['Een microfoon zet trillende lucht om in spanning, een luidspreker zet die spanning weer om in trillende lucht.', 'A microphone turns vibrating air into voltage, a loudspeaker turns that voltage back into vibrating air.'],
      bows(8, 60, 2) + mic(50, 62) + wire('M50 86V100H150V70') + sine(70, 100, 70, 6, 3) + speaker(170, 60) + bows(206, 60, 2)],
    [['Je stem gaat door een keten: lucht, microfoon, getallen, radio, kabel, en aan de andere kant weer terug.', 'Your voice goes through a chain: air, microphone, numbers, radio, cable, and back again at the other end.'],
      ['~', '01', ')))', '01', '~'].map((s, i) => box(6 + i * 47, 44, 40, 30, i % 2 ? 'code' : 'paper') + tx(26 + i * 47, 64, s, 'mid small')).join('') + [0, 1, 2, 3].map((i) => arrow(47 + i * 47, 59, 52 + i * 47, 59)).join('') +
      tx(26, 92, L('stem', 'voice'), 'mid tiny') + tx(120, 92, L('radio', 'radio'), 'mid tiny') + tx(214, 92, L('oor', 'ear'), 'mid tiny')],
  ],
  'verhaal-apparaten-golven-om-je-heen': [
    [['De golf reist naar rechts, maar elk stukje lucht schuift alleen een beetje heen en weer.', 'The wave travels to the right, but each bit of air only shifts back and forth a little.'],
      air(20, 40, 200, 4) + arrow(80, 100, 170, 100) + tx(125, 116, L('de golf reist', 'the wave travels'), 'mid tiny')],
    [['Licht van de zon komt door de lege ruimte naar de aarde. Geluid kan dat niet: daar is geen lucht.', 'Light from the sun reaches the earth through empty space. Sound cannot do that: there is no air.'],
      '<circle cx="34" cy="60" r="22" class="lamp on"/><circle cx="210" cy="60" r="20" class="screen"/>' + sine(60, 60, 126, 10, 5, 'sig hot') + tx(120, 100, L('300 000 km per seconde', '300,000 km per second'), 'mid tiny')],
    [['Een hoge frequentie heeft toppen dicht bij elkaar, een lage frequentie toppen ver uit elkaar.', 'A high frequency has peaks close together, a low frequency has peaks far apart.'],
      sine(20, 34, 200, 16, 6) + sine(20, 86, 200, 16, 2) + tx(230, 38, L('hoog', 'high'), 'end tiny') + tx(230, 90, L('laag', 'low'), 'end tiny') + '<path d="M53 14H87" class="arrow"/>' + tx(70, 12, L('golflengte', 'wavelength'), 'mid tiny')],
  ],
  'verhaal-apparaten-van-golf-naar-getallen': [
    [['Een vloeiende golf, gemeten op vaste momenten. Elke meting wordt een getal.', 'A smooth wave, measured at fixed moments. Every measurement becomes a number.'],
      sine(20, 56, 200, 30, 1, 'sig dash') + Array.from({ length: 11 }, (_, i) => { const x = 20 + i * 20, v = Math.round(30 * Math.sin((i / 10) * 2 * Math.PI)); return '<path d="M' + x + ' 56V' + (56 - v) + '" class="w fine"/>' + dot(x, 56 - v, 3.5, 'hot'); }).join('') + tx(120, 112, '0 · 18 · 29 · 29 · 18 · 0 · −18 …', 'mid tiny')],
    [['Na veel analoge kopieën zit er ruis op de golf. Een digitale kopie is precies hetzelfde.', 'After many analogue copies there is noise on the wave. A digital copy is exactly the same.'],
      sine(14, 34, 100, 14, 2) + '<path d="M14 92' + Array.from({ length: 50 }, (_, i) => 'L' + (14 + i * 2) + ' ' + f1(92 - 14 * Math.sin((i / 50) * 4 * Math.PI) + ((i * 7) % 5) - 2)).join('') + '" class="sig"/>' + tx(64, 116, L('analoog', 'analogue'), 'mid tiny') +
      tx(176, 40, '0110 1001', 'mid small') + tx(176, 96, '0110 1001', 'mid small') + tx(176, 116, L('digitaal', 'digital'), 'mid tiny')],
    [['De omzetter terug maakt eerst trapjes, een filter strijkt ze glad tot een golf.', 'The converter back first makes steps, a filter smooths them into a wave.'],
      '<path d="M14 60' + Array.from({ length: 10 }, (_, i) => { const v = Math.round(28 * Math.sin(((i + 1) / 10) * 2 * Math.PI)); return 'H' + (14 + i * 10) + 'V' + (60 - v); }).join('') + 'H114" class="sig"/>' + arrow(122, 60, 142, 60) + sine(146, 60, 84, 28, 1) + tx(64, 112, L('trapjes', 'steps'), 'mid tiny') + tx(188, 112, L('golf', 'wave'), 'mid tiny')],
  ],

  /* ---------- Geluid ---------- */
  'app-wat-geluid-is': [
    [['Een snaar trilt heen en weer en duwt de lucht ernaast aan.', 'A string vibrates back and forth and pushes the air next to it.'],
      '<path d="M30 20Q60 60 30 100M30 20Q0 60 30 100" class="w fine"/><path d="M30 20V100" class="w"/>' + bows(54, 60, 4)],
    [['Lucht wordt om de beurt samengeduwd en uit elkaar getrokken. Zo reist het duwtje.', 'Air is pushed together and pulled apart in turns. That is how the push travels.'],
      air(20, 34, 200, 4, 0.25) + tx(52, 104, L('hoge druk', 'high pressure'), 'mid tiny') + tx(152, 104, L('lage druk', 'low pressure'), 'mid tiny')],
    [['Bij onweer zie je eerst de bliksem. Elke drie seconden tot de donder is ongeveer een kilometer.', 'In a storm you see the lightning first. Every three seconds until the thunder is about one kilometre.'],
      storm(18, 30) + '<path d="M90 84H210" class="w fine"/>' + [0, 1, 2].map((i) => '<path d="M' + (90 + i * 40) + ' 80v8" class="w"/>' + tx(110 + i * 40, 100, '3 s', 'mid tiny')).join('') + tx(150, 114, '≈ 3 km', 'mid small hot')],
    [['Een echo: het geluid gaat naar de wand en terug. De helft van de tijd is de weg heen.', 'An echo: the sound goes to the wall and back. Half the time is the way there.'],
      ear(30, 60) + bows(60, 50, 3) + '<path d="M196 10V110" class="w thick"/>' + arrow(90, 40, 186, 40) + arrow(186, 80, 90, 80) + tx(140, 30, L('heen', 'there'), 'mid tiny') + tx(140, 98, L('terug', 'back'), 'mid tiny')],
    [['Een harde muur kaatst geluid terug, een zacht gordijn slikt het op.', 'A hard wall bounces sound back, a soft curtain swallows it.'],
      box(100, 10, 14, 50, 'wood') + arrow(30, 30, 96, 30) + arrow(96, 44, 30, 44) + '<path d="M100 70q6 8 0 16t0 16t0 16M108 70q6 8 0 16t0 16t0 16" class="w"/>' + arrow(30, 90, 96, 90) + tx(170, 40, L('terug', 'back'), 'mid tiny') + tx(170, 96, L('weg', 'gone'), 'mid tiny')],
  ],
  'app-hoog-en-laag': [
    [['Een hoge toon trilt vaak per seconde, een lage toon weinig.', 'A high tone vibrates many times per second, a low tone few.'],
      sine(20, 34, 165, 14, 8) + sine(20, 88, 165, 14, 2) + tx(228, 38, '880 Hz', 'end tiny') + tx(228, 92, '220 Hz', 'end tiny')],
    [['Mensen horen van ongeveer 20 tot 20 000 hertz. Daaronder en daarboven horen dieren meer.', 'People hear from about 20 to 20,000 hertz. Below and above that animals hear more.'],
      box(20, 50, 200, 20, 'paper') + box(60, 50, 120, 20, 'lamp on') + tx(120, 64, L('jij hoort dit', 'you hear this'), 'mid tiny') + tx(40, 64, 'infra', 'mid tiny') + tx(200, 64, 'ultra', 'mid tiny') + tx(60, 90, '20', 'mid tiny') + tx(180, 90, '20 000', 'mid tiny')],
    [['Bij dezelfde toon, zacht en hard, is alleen de uitslag (amplitude) anders.', 'The same tone, soft and loud: only the amplitude is different.'],
      sine(20, 60, 96, 8, 3) + sine(126, 60, 96, 34, 3) + tx(68, 112, L('zacht', 'soft'), 'mid tiny') + tx(174, 112, L('hard', 'loud'), 'mid tiny')],
    [['Fluisteren 30, praten 60, verkeer 80, concert 105 decibel. Elke 10 erbij is tien keer de energie.', 'Whispering 30, talking 60, traffic 80, concert 105 decibels. Every 10 more is ten times the energy.'],
      bars(40, 100, [24, 48, 64, 84], 46) + ['30', '60', '80', '105'].map((s, i) => tx(60 + i * 46, 14 + (3 - i) * 5, s, 'mid tiny')).join('')],
    [['Op een oscilloscoop lees je de tijd tussen twee toppen en de uitslag van een golf af.', 'On an oscilloscope you read the time between two peaks and the amplitude of a wave.'],
      scope(20, 14, 200, 92, sine(24, 60, 192, 30, 3)) + '<path d="M56 22H120" class="arrow"/>' + tx(88, 20, L('één trilling', 'one vibration'), 'mid tiny')],
  ],
  'app-je-oor': [
    [['Het geluid gaat door de gehoorgang naar het trommelvlies, dat meetrilt.', 'The sound goes through the ear canal to the eardrum, which vibrates along.'],
      bows(10, 60, 3) + ear(60, 60) + '<path d="M84 56H150" class="w thick"/><path d="M150 40V72" class="w thick hot"/>' + tx(150, 92, L('trommelvlies', 'eardrum'), 'mid tiny')],
    [['Hamer, aambeeld en stijgbeugel duwen het grote trommelvlies op een klein venstertje.', 'Hammer, anvil and stirrup push the large eardrum onto a small window.'],
      '<path d="M40 30V90" class="w thick hot"/>' + '<path d="M44 60h30l10-14h30l8 14h30" class="w thick"/><circle cx="160" cy="60" r="6" class="paper"/>' + tx(40, 106, L('groot', 'large'), 'mid tiny') + tx(162, 86, L('klein', 'small'), 'mid tiny')],
    [['Het slakkenhuis uitgerold: aan het begin trillen de haartjes bij hoge tonen, achterin bij lage.', 'The cochlea unrolled: at the start the hairs vibrate for high tones, at the back for low ones.'],
      '<path d="M20 70L220 70" class="w thick"/>' + Array.from({ length: 20 }, (_, i) => '<path d="M' + (26 + i * 10) + ' 70v-' + (8 + (i === 4 || i === 15 ? 12 : 0)) + '" class="w ' + (i === 4 || i === 15 ? 'hot' : 'fine') + '"/>').join('') + tx(40, 94, L('hoog', 'high'), 'mid tiny') + tx(200, 94, L('laag', 'low'), 'mid tiny')],
    [['Een geluid van links komt eerder en harder in je linkeroor dan in je rechteroor.', 'A sound from the left arrives earlier and louder in your left ear than in your right ear.'],
      '<circle cx="140" cy="60" r="30" class="skin"/>' + dot(110, 60, 5, 'hot') + dot(170, 60, 5) + bows(40, 60, 3) + tx(100, 104, L('eerder', 'earlier'), 'mid tiny') + tx(180, 104, L('later', 'later'), 'mid tiny')],
    [['Bij 85 decibel mag je acht uur luisteren, bij 100 decibel nog maar een kwartier.', 'At 85 decibels you can listen for eight hours, at 100 decibels only a quarter of an hour.'],
      bars(40, 100, [80, 40, 20, 10, 5], 36, 'bar') + ['85', '88', '91', '94', '97'].map((s, i) => tx(56 + i * 36, 114, s, 'mid tiny')).join('') + tx(60, 14, L('8 uur', '8 hours'), 'mid tiny')],
  ],
  'app-luidspreker-en-microfoon': [
    [['Stroom door een spoel om een spijker maakt een magneet.', 'Current through a coil around a nail makes a magnet.'],
      coil(70, 60, 10) + wire('M70 60V100H20V60') + wire('M144 60V100H200V60') + '<rect x="14" y="50" width="12" height="20" rx="2" class="part"/>' + '<path d="M60 36C100 6 140 6 160 36M60 84C100 114 140 114 160 84" class="field"/>'],
    [['Stroom de ene kant op duwt de trechter naar voren, de andere kant op trekt hem terug.', 'Current one way pushes the cone forward, the other way pulls it back.'],
      speaker(60, 60, 10) + tx(70, 108, L('vooruit', 'forward'), 'mid tiny') + speaker(170, 60, -6) + tx(176, 108, L('achteruit', 'backward'), 'mid tiny')],
    [['Een microfoon: geluid beweegt een vliesje met een spoeltje bij een magneet, en dat maakt stroom.', 'A microphone: sound moves a membrane with a coil near a magnet, and that makes current.'],
      bows(10, 60, 3) + '<path d="M70 30V90" class="w thick hot"/>' + '<rect x="74" y="50" width="12" height="20" rx="2" class="coil"/>' + box(90, 46, 20, 28, 'mags') + wire('M86 76V96H160') + sine(160, 96, 60, 8, 3)],
    [['De chipmicrofoon in een telefoon: twee plaatjes vlak bij elkaar. Hoe dichterbij, hoe meer lading.', 'The chip microphone in a phone: two plates very close together. The closer, the more charge.'],
      phone(60, 60, dot(60, 14, 2, 'hot')) + '<path d="M140 30V90" class="w thick hot"/><path d="M160 30V90" class="w thick"/>' + bows(100, 60, 2) + tx(150, 108, L('plaatjes', 'plates'), 'mid tiny')],
    [['Rondzingen: het geluid gaat van de luidspreker de microfoon in, wordt versterkt en komt harder terug.', 'Feedback howl: the sound goes from the loudspeaker into the microphone, is amplified and comes back louder.'],
      mic(40, 60) + speaker(170, 60) + '<path d="M150 20C120 0 70 0 52 30" class="arrow"/>' + box(90, 90, 50, 22, 'chip') + tx(115, 105, '×100', 'mid tiny chiptx') + wire('M40 84V100H90M140 101H150V70')],
  ],
  'app-een-toon-maken': [
    [['Langzaam aan en uit zie je knipperen. Snel aan en uit hoor je als een toon.', 'Slowly on and off you see flashing. Quickly on and off you hear as a tone.'],
      lamp(36, 40, 'blink', 12) + square(70, 40, 150, 14, 2) + speaker(36, 92, 0) + square(80, 92, 140, 10, 10)],
    [['Een emmertje loopt vol via een stroomrem, en schakelt om als het vol is.', 'A bucket fills through a brake, and switches over when it is full.'],
      '<path d="M20 90L60 40L60 90L100 40L100 90L140 40L140 90" class="sig"/>' + tx(80, 108, L('vullen, legen', 'fill, empty'), 'mid tiny') + box(170, 40, 50, 40, 'chip') + tx(195, 64, 'NE555', 'mid tiny chiptx')],
    [['Een blokgolf en een sinus op dezelfde toonhoogte. De blokgolf klinkt scherper.', 'A square wave and a sine at the same pitch. The square wave sounds sharper.'],
      square(20, 34, 200, 16, 3) + sine(20, 88, 200, 16, 3)],
    [['Met een draaiknop als stroomrem schuift de toon van laag naar hoog.', 'With a dial as the brake the tone slides from low to high.'],
      '<circle cx="50" cy="60" r="22" class="part"/><path d="M50 60L64 44" class="w thick"/>' + arrow(82, 60, 100, 60) + sine(108, 60, 120, 16, 2) + '<path d="M108 90L228 30" class="arrow"/>'],
    [['Een kwartskristal in een horloge trilt 32 768 keer per seconde.', 'A quartz crystal in a watch vibrates 32,768 times per second.'],
      '<circle cx="70" cy="60" r="40" class="paper"/><path d="M70 60V30M70 60L90 70" class="w thick"/>' + box(150, 46, 50, 28, 'iron') + tx(175, 64, '32 768', 'mid tiny') + tx(175, 96, L('per seconde', 'per second'), 'mid tiny')],
  ],
  'app-klankkleur': [
    [['Dezelfde toon op een fluit en op een viool: dezelfde toonhoogte, een andere vorm.', 'The same note on a flute and on a violin: the same pitch, a different shape.'],
      sum(20, 34, 200, 16, [1], 3) + sum(20, 88, 200, 18, [1, 0.5, 0.33, 0.25], 3) + tx(228, 38, L('fluit', 'flute'), 'end tiny') + tx(228, 116, L('viool', 'violin'), 'end tiny')],
    [['Een snaar trilt als geheel, in twee helften en in drie stukken tegelijk.', 'A string vibrates as a whole, in two halves and in three parts at once.'],
      [1, 2, 3].map((n, k) => sine(30, 24 + k * 34, 180, 10, n / 2, 'sig') + '<path d="M30 ' + (24 + k * 34) + 'H210" class="w fine"/>').join('') + tx(220, 28, '1×', 'tiny') + tx(220, 62, '2×', 'tiny') + tx(220, 96, '3×', 'tiny')],
    [['Een spectrum: een staafje per toon. Hier de grondtoon en drie boventonen.', 'A spectrum: a bar per tone. Here the fundamental and three overtones.'],
      bars(40, 100, [80, 40, 26, 20], 40) + ['1×', '2×', '3×', '4×'].map((s, i) => tx(58 + i * 40, 114, s, 'mid tiny')).join('')],
    [['Bij aaa en ooo zijn andere boventonen sterk, ook al is de grondtoon gelijk.', 'For aaa and ooo other overtones are strong, even though the fundamental is the same.'],
      bars(24, 96, [40, 30, 70, 60, 20, 10], 14, 'bar') + tx(60, 114, 'a', 'mid small') + bars(136, 96, [40, 70, 50, 14, 10, 8], 14, 'bar') + tx(172, 114, 'o', 'mid small')],
    [['Optellen: een grondtoon plus een boventoon geeft een nieuwe vorm.', 'Adding: a fundamental plus an overtone gives a new shape.'],
      sum(10, 30, 60, 12, [1], 2) + tx(80, 34, '+', 'mid') + sum(90, 30, 60, 10, [0, 1], 2) + tx(160, 34, '=', 'mid') + sum(170, 30, 60, 14, [1, 0.6], 2) + bars(80, 106, [30, 18], 30)],
  ],
  'app-versterker': [
    [['Een klein signaal gaat erin, een groot signaal met dezelfde vorm komt eruit.', 'A small signal goes in, a big signal with the same shape comes out.'],
      sine(10, 60, 60, 6, 2) + '<path d="M84 30V90L150 60Z" class="chip"/>' + sine(160, 60, 70, 30, 2)],
    [['Een klein stroompje op het stuurpootje bepaalt hoeveel grote stroom erdoor mag.', 'A small current on the control leg decides how much large current may pass.'],
      npn(120, 54) + wire('M40 60H110') + wire('M126 76V100H200') + wire('M114 76V110') + sine(30, 40, 60, 4, 2) + sine(150, 92, 70, 12, 2) + tx(60, 24, L('klein', 'small'), 'mid tiny') + tx(186, 72, L('groot', 'large'), 'mid tiny')],
    [['Wil de golf hoger dan de voeding, dan worden de toppen afgeplat.', 'If the wave wants to go higher than the supply, the peaks are flattened.'],
      '<path d="M20 30H220M20 90H220" class="sig dash"/>' + '<path d="M20 60' + Array.from({ length: 81 }, (_, i) => 'L' + f1(20 + i * 2.5) + ' ' + f1(60 - Math.max(-30, Math.min(30, 46 * Math.sin((i / 80) * 4 * Math.PI))))).join('') + '" class="sig"/>' + tx(226, 26, '+5 V', 'end tiny')],
    [['Tegenkoppeling: een stukje van de uitgang gaat terug naar de ingang.', 'Negative feedback: part of the output goes back to the input.'],
      '<path d="M70 30V90L140 60Z" class="chip"/>' + wire('M20 46H70M140 60H220') + '<path d="M180 60V104H50V74H70" class="arrow"/>' + tx(115, 116, L('terug', 'back'), 'mid tiny')],
    [['Een schakelende versterker: hoe lang de puls aan is, volgt de golf.', 'A switching amplifier: how long the pulse is on follows the wave.'],
      sine(20, 34, 200, 16, 1, 'sig dash') + '<path d="M20 100' + Array.from({ length: 16 }, (_, i) => { const d = 0.5 + 0.45 * Math.sin(((i + 0.5) / 16) * 2 * Math.PI), x = 20 + i * 12.5; return 'H' + f1(x) + 'V76H' + f1(x + d * 12.5) + 'V100'; }).join('') + 'H220" class="sig"/>'],
  ],
};
