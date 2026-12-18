/**
 * Tekeningen bij Hoe apparaten werken, deel Kijken in je lichaam (content/apparaten/kijken-in-je-lichaam.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een bot: staafje met knobbels. */
const bot = (x: number, y: number, len: number, cls = 'paper'): string => circ(x, y - 4, 6, cls) + circ(x, y + 4, 6, cls) + circ(x + len, y - 4, 6, cls) + circ(x + len, y + 4, 6, cls) + box(x, y - 5, len, 10, cls);
/** Een röntgenbuis. */
const buis = (x: number, y: number): string => box(x - 18, y - 12, 36, 24, 'chip') + tx(x, y + 4, 'X', 'mid tiny chiptx');
/** Een golflijn (radio of geluid). */
const golf = (x: number, y: number, n: number, h = 6, step = 8): string => line('M' + x + ' ' + y + Array.from({ length: n }, (_, i) => 'q' + step / 2 + ' ' + (i % 2 ? h : -h) * 2 + ' ' + step + ' 0').join(''));
/** Een hartslaglijn met pieken. */
const ecg = (x: number, y: number, n: number, gap = 50): string => line('M' + x + ' ' + y + Array.from({ length: n }, () => 'h' + (gap - 26) + 'l4 -4l4 4h4l3 10l4 -36l4 30l3 -4h4').join('') + 'h10');
/** Een oor. */
const oor = (x: number, y: number): string => '<path d="M' + x + ' ' + (y + 24) + 'c-14 0 -16 -18 -10 -30c6 -14 30 -14 32 4c2 12 -10 14 -10 24c0 8 -6 10 -12 2" class="w" fill="none"/>';

export const LICHAAM_ART: Record<string, Art[]> = {
  'app-een-rontgenfoto': [
    [['Straling gaat door huid en spier, bot houdt veel tegen.', 'Radiation passes skin and muscle, bone stops a lot.'],
      buis(30, 60) + [40, 60, 80].map((y) => arrow(50, 60, 200, y)).join('') + '<ellipse cx="120" cy="60" rx="34" ry="28" class="part"/>' + bot(104, 60, 32)],
    [['Een röntgenfoto is een schaduw: achter bot blijft het licht.', 'An X-ray is a shadow: behind bone it stays light.'],
      box(60, 14, 120, 92, 'chip') + bot(84, 40, 70) + bot(84, 80, 70) + tx(120, 116, L('plaat', 'plate'), 'mid tiny')],
    [['Een armfoto is minder dan een dag straling uit de natuur.', 'An arm X-ray is less than one day of natural radiation.'],
      box(30, 50, 4, 40, 'packet') + tx(32, 104, L('arm', 'arm'), 'mid tiny') + box(90, 40, 16, 50, 'paper') + tx(98, 104, L('1 dag', '1 day'), 'mid tiny') + box(170, 14, 30, 76, 'packet') + tx(185, 104, 'CT', 'mid tiny') + line('M20 90H220')],
    [['Bij een CT-scan draait de buis rond en rekent een computer plakjes uit.', 'In a CT scan the tube turns round and a computer works out slices.'],
      circ(80, 60, 44, 'paper') + circ(80, 60, 18, 'part') + buis(80, 16) + arrow(80, 30, 80, 44) + [0, 1, 2, 3].map((i) => box(160 + i * 14, 30, 10, 60, i === 1 ? 'packet' : 'paper')).join('')],
    [['Een donker lijntje dwars door het bot: daar is het gebroken.', 'A dark line across the bone: that is where it broke.'],
      box(40, 14, 160, 92, 'chip') + bot(64, 50, 110) + bot(64, 76, 110) + line('M128 40l-6 20', 'w hot')],
  ],
  'app-een-echo': [
    [['Ultrageluid trilt miljoenen keren per seconde, veel hoger dan je hoort.', 'Ultrasound vibrates millions of times per second, far higher than you hear.'],
      golf(20, 40, 6, 6, 14) + tx(60, 70, L('wat je hoort', 'what you hear'), 'mid tiny') + golf(130, 40, 24, 6, 4) + tx(180, 70, L('ultrageluid', 'ultrasound'), 'mid tiny')],
    [['Een kop met kristalletjes zendt en luistert; gel houdt de lucht weg.', 'A probe with crystals sends and listens; gel keeps the air away.'],
      box(90, 14, 60, 40, 'chip') + [0, 1, 2, 3, 4, 5].map((i) => box(94 + i * 9, 48, 7, 6, 'packet')).join('') + box(84, 56, 72, 6, 'paper') + line('M20 64H220') + tx(200, 58, 'gel', 'mid tiny')],
    [['Heen en terug: de diepte is de helft van tijd maal snelheid.', 'There and back: the depth is half of time times speed.'],
      box(20, 20, 40, 16, 'chip') + line('M20 40H220') + arrow(36, 42, 36, 88) + arrow(48, 88, 48, 44) + line('M20 92H220', 'w dash') + tx(140, 72, '26 µs → 20 mm', 'mid small')],
    [['Honderden lijnen naast elkaar worden een beeld.', 'Hundreds of lines side by side become a picture.'],
      '<path d="M100 14L40 106H200L140 14Z" class="chip"/>' + Array.from({ length: 9 }, (_, i) => line('M' + (104 + i * 4) + ' 16L' + (48 + i * 18) + ' 104', 'w dash')).join('') + '<ellipse cx="120" cy="74" rx="26" ry="14" class="packet"/>'],
    [['Bij twintig weken zie je het hartje van de baby kloppen.', 'At twenty weeks you see the baby’s heart beat.'],
      '<path d="M100 14L40 106H200L140 14Z" class="chip"/>' + '<ellipse cx="120" cy="72" rx="36" ry="22" class="paper"/>' + circ(102, 68, 10, 'part') + circ(126, 76, 4, 'packet')],
  ],
  'app-de-mri-scanner': [
    [['Een supergeleidende magneet in een buis, gekoeld tot bijna −270 graden.', 'A superconducting magnet in a tube, cooled to almost −270 degrees.'],
      circ(120, 60, 46, 'chip') + circ(120, 60, 26, 'paper') + box(40, 56, 160, 10, 'part') + tx(120, 116, '1,5–3 T', 'mid tiny')],
    [['In de magneet richten de waterstofkernen zich als kompasjes.', 'In the magnet the hydrogen nuclei line up like tiny compasses.'],
      Array.from({ length: 4 }, (_, i) => arrow(30 + i * 20, 80, 30 + i * 20 + [8, -6, 10, -4][i], 40)).join('') + tx(60, 104, L('zonder magneet', 'no magnet'), 'mid tiny') + Array.from({ length: 4 }, (_, i) => arrow(150 + i * 20, 80, 150 + i * 20, 40)).join('') + tx(180, 104, L('in de magneet', 'in the magnet'), 'mid tiny')],
    [['Elke plek zendt op een iets andere frequentie.', 'Every place sends at a slightly different frequency.'],
      line('M20 90L220 30', 'w dash') + [40, 100, 160, 210].map((x, i) => golf(x - 12, 100 - i * 14 - 20, 3 + i, 4, 8 - i)).join('')],
    [['Vet en vocht zie je goed apart, ook in een knieband.', 'Fat and fluid show up clearly apart, also in a knee ligament.'],
      box(40, 20, 70, 80, 'chip') + '<ellipse cx="75" cy="60" rx="20" ry="28" class="paper"/>' + tx(75, 114, 'T1', 'mid tiny') + box(130, 20, 70, 80, 'chip') + '<ellipse cx="165" cy="60" rx="20" ry="28" class="packet"/>' + tx(165, 114, 'T2', 'mid tiny')],
    [['Geen sleutels, riem of pinpas mee de scanner in.', 'No keys, belt or bank card into the scanner.'],
      circ(170, 60, 40, 'chip') + circ(170, 60, 20, 'paper') + box(30, 44, 40, 26, 'paper') + line('M28 40l46 34M74 40l-46 34', 'w hot') + arrow(78, 57, 124, 57)],
  ],
  'app-je-hartslag-meten': [
    [['Bij elke slag loopt een klein stroompje door je hartspier.', 'With every beat a small current runs through your heart muscle.'],
      '<path d="M120 100C60 70 60 20 96 24C110 26 118 38 120 44C122 38 130 26 144 24C180 20 180 70 120 100Z" class="part"/>' + circ(106, 36, 4, 'packet') + line('M106 40Q114 64 120 88', 'w dash')],
    [['Plakkers op je huid tekenen het hartfilmpje.', 'Pads on your skin draw the heart trace.'],
      ecg(14, 64, 4, 48) + tx(120, 108, 'P · QRS · T', 'mid tiny')],
    [['Groen licht in je pols: bij elke slag komt er iets minder terug.', 'Green light in your wrist: with every beat a little less comes back.'],
      box(60, 30, 120, 24, 'chip') + circ(100, 60, 5, 'packet') + circ(140, 60, 5, 'paper') + arrow(100, 66, 116, 94) + arrow(124, 94, 140, 66) + line('M40 100H200', 'w dash') + tx(120, 116, L('bloed', 'blood'), 'mid tiny')],
    [['Tijd tussen twee pieken: 60 gedeeld door die tijd.', 'Time between two peaks: 60 divided by that time.'],
      ecg(14, 70, 3, 64) + line('M71 34H139', 'w dash') + tx(106, 26, '0,8 s → 75', 'mid tiny')],
    [['Een vinger op de kroon: een hartfilmpje van 30 seconden.', 'A finger on the crown: a 30-second heart trace.'],
      box(80, 30, 56, 60, 'chip') + box(136, 52, 8, 14, 'part') + box(86, 40, 44, 40, 'screen') + ecg(88, 62, 1, 40) + circ(160, 58, 10, 'paper')],
  ],
  'app-het-gehoorapparaat': [
    [['Haarcellen voor hoge tonen gaan het eerst kapot.', 'Hair cells for high tones break down first.'],
      Array.from({ length: 10 }, (_, i) => line('M' + (30 + i * 18) + ' 90v' + (i > 6 ? -10 : -40), i > 6 ? 'w hot' : 'w')).join('') + tx(40, 108, L('laag', 'low'), 'mid tiny') + tx(200, 108, L('hoog', 'high'), 'mid tiny')],
    [['Zachte geluiden veel harder, harde geluiden nauwelijks.', 'Soft sounds much louder, loud sounds hardly.'],
      line('M30 100H210M30 100V20') + line('M30 100L210 20', 'w dash') + '<path d="M30 100Q60 40 120 34T210 28" class="w" fill="none"/>' + tx(60, 114, L('zacht', 'soft'), 'mid tiny') + tx(190, 114, L('hard', 'loud'), 'mid tiny')],
    [['Van microfoon via getallen naar een luidsprekertje, in een doosje zo klein als een boon.', 'From microphone via numbers to a tiny loudspeaker, in a box as small as a bean.'],
      circ(28, 60, 8) + arrow(38, 60, 64, 60) + box(66, 48, 40, 24, 'paper') + tx(86, 64, '0101', 'mid tiny') + arrow(108, 60, 132, 60) + box(134, 46, 34, 28, 'chip') + arrow(170, 60, 194, 60) + oor(210, 56)],
    [['Twee microfoontjes horen wie vóór je praat.', 'Two tiny microphones hear who speaks in front of you.'],
      '<path d="M120 60L60 30A70 70 0 0 0 60 90Z" class="packet"/>' + circ(130, 56, 5) + circ(150, 56, 5) + box(124, 46, 34, 20, 'part') + '<circle cx="30" cy="60" r="8" class="part"/>' + line('M40 78a10 10 0 0 0 -20 0')],
    [['De tv rechtstreeks in je oor, via bluetooth.', 'The TV straight into your ear, via bluetooth.'],
      box(20, 30, 70, 46, 'screen') + line('M44 80h22') + line('M100 54H168', 'w dash') + oor(190, 50)],
  ],
};
