/**
 * Tekeningen bij de Kern-delen AI die maakt en AI die beweegt van Hoe AI werkt (21 dec 2026), één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w fine'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
/** Een vakje met tekst erin. */
const label = (x: number, y: number, w: number, h: number, s: string, cls = 'part'): string => box(x, y, w, h, cls) + tx(x + w / 2, y + h / 2 + 4, s, cls === 'chip' ? 'mid tiny chiptx' : 'mid tiny');
/** Een tekstballon: jij rechts (part), de chatbot links (paper). */
const jij = (y: number, s: string, w = 120): string => label(232 - w, y, w, 20, s, 'part');
const bot = (y: number, s: string, w = 150): string => label(8, y, w, 20, s, 'paper');
const ok = (x: number, y: number): string => tx(x, y, '✓', 'mid ok');
const nee = (x: number, y: number): string => tx(x, y, '✗', 'mid bad');
const phone = (x: number, y: number): string => '<rect x="' + (x - 20) + '" y="' + (y - 36) + '" width="40" height="72" rx="7" class="part"/><rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="52" rx="3" class="screen"/>';
const persoon = (x: number, y: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="' + cls + '"/><path d="M' + (x - 15) + ' ' + (y + 30) + 'a15 15 0 0 1 30 0Z" class="' + cls + '"/>';
const slot = (x: number, y: number): string => '<rect x="' + (x - 12) + '" y="' + y + '" width="24" height="20" rx="3" class="chip"/><path d="M' + (x - 7) + ' ' + y + 'v-6a7 7 0 0 1 14 0v6" class="w"/>';
const loep = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="12" class="part"/>' + line(x + 9, y + 9, x + 20, y + 20, 'w');
const golf = (x: number, y: number, w: number): string => '<path d="M' + x + ' ' + y + Array.from({ length: Math.floor(w / 12) }, (_, i) => 'q3 ' + (i % 2 ? 10 : -10) + ' 6 0q3 ' + (i % 2 ? -10 : 10) + ' 6 0').join('') + '" class="sig"/>';

const pad = (d: string, cls: string): string => '<path d="' + d + '" class="' + cls + '"/>';
const bar = (x: number, h: number, cls = 'part', w = 22): string => box(x, 100 - h, w, h, cls);
const munt = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="chip"/>' + tx(x, y + 4, '€', 'mid tiny chiptx');
const druppel = (x: number, y: number): string => pad('M' + x + ' ' + (y - 12) + 'q9 12 0 20q-9-8 0-20Z', 'screen');
const bol = (x: number, y: number, r: number): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="screen"/>' + line(x - r, y, x + r, y) + line(x, y - r, x, y + r);
const doc = (x: number, y: number): string => box(x, y, 34, 44, 'paper') + line(x + 6, y + 12, x + 28, y + 12) + line(x + 6, y + 20, x + 28, y + 20) + line(x + 6, y + 28, x + 22, y + 28);
const chipje = (x: number, y: number, s: string): string => label(x, y, 50, 30, s, 'chip');
const klok = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="14" class="part"/>' + line(x, y, x, y - 9, 'w') + line(x, y, x + 7, y, 'w');
const weegschaal = (): string => line(120, 20, 120, 100, 'w') + line(60, 30, 180, 30, 'w') + line(60, 30, 60, 50) + line(180, 30, 180, 60);
const drie = (a: string, b: string, c: string): string => label(14, 30, 64, 26, a) + label(88, 30, 64, 26, b) + label(162, 30, 64, 26, c);
const foto = (x: number, y: number): string => box(x, y, 70, 56, 'screen') + pad('M' + (x + 6) + ' ' + (y + 50) + 'l18-22 14 14 10-8 16 16Z', 'part');
const huis = (x: number): string => pad('M' + x + ' 100V60l30-24 30 24v40Z', 'part');
const kromme = (d: string): string => pad(d, 'sig');


export const AI_KERN_MEER_ART: Record<string, Art[]> = {
  'ai-plaatjes-maken': [
    [['Van ruis in kleine stappen naar een plaatje.', 'From noise to a picture in small steps.'],
      box(14, 24, 80, 76, 'screen') + dot(30, 40, 'part', 3) + dot(46, 66, 'part', 3) + dot(60, 30, 'part', 3) + dot(38, 88, 'part', 3) + dot(70, 80, 'part', 3) + dot(84, 50, 'part', 3) + dot(54, 54, 'part', 3) + arrow(100, 62, 130, 62) + foto(140, 34)],
    [['Bij het leren wordt ruis toegevoegd; het model raadt welke.', 'During learning noise is added; the model guesses which.'],
      foto(14, 34) + tx(100, 66, '+', 'mid') + box(116, 34, 70, 56, 'screen') + dot(140, 50, 'part', 3) + dot(160, 74, 'part', 3) + dot(170, 46, 'part', 3) + tx(210, 66, '?', 'mid')],
    [['Jouw zin stuurt elke stap mee.', 'Your sentence steers every step.'],
      label(14, 20, 120, 24, L('kat op een fiets', 'cat on a bike')) + arrow(74, 46, 74, 70) + box(40, 72, 70, 40, 'screen') + arrow(116, 92, 150, 92) + foto(156, 60)],
    [['Een plaatjesmaker telt geen vingers.', 'A picture maker does not count fingers.'],
      line(80, 100, 80, 60, 'w') + line(90, 100, 90, 50, 'w') + line(100, 100, 100, 46, 'w') + line(110, 100, 110, 50, 'w') + line(120, 100, 120, 56, 'w') + line(130, 100, 132, 64, 'w') + tx(170, 70, '6?', 'mid')],
    [['Vertel eerlijk dat een plaatje met AI gemaakt is.', 'Say honestly that a picture was made with AI.'],
      foto(30, 30) + label(116, 42, 110, 24, L('gemaakt met AI', 'made with AI'), 'chip')],
  ],
  'ai-stemmen-en-muziek': [
    [['Geluid is een lange rij getallen.', 'Sound is a long row of numbers.'],
      golf(14, 50, 212) + tx(120, 100, '44100 / s', 'mid tiny')],
    [['AI voorspelt het volgende stukje geluid.', 'AI predicts the next piece of sound.'],
      label(14, 40, 40, 24, 'a') + label(60, 40, 40, 24, 'b') + label(106, 40, 40, 24, 'c') + arrow(150, 52, 170, 52) + label(176, 40, 40, 24, '?', 'chip')],
    [['Een korte opname is genoeg om een stem na te doen.', 'A short recording is enough to imitate a voice.'],
      persoon(40, 40) + golf(64, 50, 48) + klok(138, 50) + arrow(156, 50, 180, 50) + chipje(184, 36, 'AI')],
    [['Hang op en bel zelf terug.', 'Hang up and call back yourself.'],
      phone(50, 60) + nee(90, 40) + phone(170, 60) + ok(210, 40)],
    [['Een muzikant kiest zelf wat blijft.', 'A musician chooses what stays.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 110, 55) + persoon(140, 40) + golf(170, 56, 48)],
  ],
  'ai-filmpjes-maken': [
    [['Een filmpje is honderden plaatjes die bij elkaar passen.', 'A video is hundreds of pictures that fit together.'],
      box(14, 34, 50, 40, 'screen') + box(70, 34, 50, 40, 'screen') + box(126, 34, 50, 40, 'screen') + box(182, 34, 50, 40, 'screen') + dot(34, 60) + dot(96, 58) + dot(156, 56) + dot(214, 54)],
    [['Blokjes kijken door ruimte en tijd naar elkaar.', 'Blocks look at each other through space and time.'],
      box(20, 30, 40, 30, 'part') + box(100, 30, 40, 30, 'part') + box(180, 30, 40, 30, 'part') + arrow(62, 45, 98, 45) + arrow(142, 45, 178, 45) + tx(120, 100, L('tijd', 'time'), 'mid tiny')],
    [['Een glas zakt door de tafel: natuurkunde gaat mis.', 'A glass sinks through the table: physics goes wrong.'],
      line(40, 70, 200, 70, 'w') + box(106, 56, 24, 30, 'paper') + nee(170, 40)],
    [['Een filmpje kost veel meer rekenwerk dan een plaatje.', 'A video costs much more computing than a picture.'],
      bar(40, 16) + bar(100, 70, 'chip') + tx(51, 112, L('plaatje', 'picture'), 'mid tiny') + tx(111, 112, L('filmpje', 'video'), 'mid tiny') + klok(190, 50)],
    [['Kijk wie het deelde en of een nieuwsbron het heeft.', 'Check who shared it and whether a news source has it.'],
      box(20, 30, 80, 56, 'screen') + loep(130, 58) + doc(170, 34)],
  ],
  'ai-leren-door-proberen': [
    [['Geen goed antwoord per stap, wel punten aan het eind.', 'No right answer per step, but points at the end.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 120, 55) + box(124, 38, 50, 34, 'part') + arrow(178, 55, 196, 55) + tx(214, 60, '+1', 'mid')],
    [['Duizenden potjes, steeds iets beter.', 'Thousands of games, a bit better each time.'],
      kromme('M20 100C60 98 90 80 120 60S190 26 220 22') + tx(40, 30, L('potjes', 'games'), 'tiny')],
    [['Tegen zichzelf spelen.', 'Playing against itself.'],
      box(80, 30, 80, 60, 'part') + line(80, 60, 160, 60) + line(120, 30, 120, 90) + chipje(14, 44, 'AI') + chipje(176, 44, 'AI')],
    [['Het model draait rondjes voor bonuspunten.', 'The model goes in circles for bonus points.'],
      dot(120, 60, 'part', 34) + dot(120, 26) + dot(154, 60) + dot(86, 60) + label(176, 90, 50, 22, '+999', 'chip')],
    [['Bij sommen en programma’s is de beloning makkelijk na te kijken.', 'With sums and programs the reward is easy to check.'],
      doc(30, 30) + arrow(70, 52, 110, 52) + label(114, 40, 70, 26, L('klopt?', 'right?')) + ok(200, 58)],
  ],
  'ai-zelfrijdende-auto': [
    [['Camera’s, radar en een laser rondom.', 'Cameras, radar and a laser all around.'],
      box(90, 40, 60, 40, 'part') + arrow(90, 60, 50, 60) + arrow(150, 60, 190, 60) + arrow(120, 40, 120, 14) + arrow(120, 80, 120, 106)],
    [['Het netwerk wijst auto’s, fietsers en lijnen aan.', 'The network points out cars, cyclists and lines.'],
      box(14, 20, 212, 84, 'screen') + box(30, 50, 50, 30, 'chip') + persoon(140, 50) + line(190, 104, 210, 20)],
    [['Voor iedereen een paar mogelijke routes.', 'A few possible routes for everyone.'],
      persoon(60, 70) + arrow(70, 70, 140, 40) + arrow(70, 74, 150, 74) + arrow(70, 78, 140, 104) + box(170, 50, 50, 30, 'part')],
    [['Zeldzame situaties maken het moeilijk.', 'Rare situations make it hard.'],
      persoon(60, 40) + line(46, 50, 30, 36, 'w') + box(110, 60, 60, 30, 'part') + tx(200, 60, '?', 'mid')],
    [['In Nederland blijf jij de bestuurder.', 'In the Netherlands you remain the driver.'],
      box(40, 40, 90, 44, 'part') + persoon(85, 50) + label(150, 46, 76, 24, L('let op', 'watch'), 'chip')],
  ],
  'ai-robots-die-leren': [
    [['Een kopje pakken is moeilijker dan schaken.', 'Picking up a cup is harder than chess.'],
      box(14, 30, 70, 60, 'part') + line(14, 60, 84, 60) + line(49, 30, 49, 90) + tx(110, 66, '<', 'mid') + line(150, 100, 170, 60, 'w') + line(170, 60, 200, 50, 'w') + box(200, 60, 20, 26, 'paper')],
    [['Duizenden robots oefenen tegelijk in de computer.', 'Thousands of robots practise at once in the computer.'],
      box(14, 20, 212, 84, 'screen') + persoon(50, 50) + persoon(100, 50) + persoon(150, 50) + persoon(200, 50)],
    [['Een mens doet het voor, de robot leert het na.', 'A person demonstrates, the robot learns it.'],
      persoon(50, 40) + arrow(76, 50, 120, 50) + line(150, 100, 170, 60, 'w') + line(170, 60, 200, 50, 'w') + dot(200, 50)],
    [['Een taalmodel helpt de robot de opdracht te begrijpen.', 'A language model helps the robot understand the instruction.'],
      jij(14, L('fruit in de schaal', 'fruit in the bowl'), 130) + chipje(20, 60, 'AI') + arrow(74, 75, 110, 75) + dot(150, 80, 'part', 12)],
    [['Huishoudrobots zijn er nog niet.', 'Household robots are not here yet.'],
      box(40, 40, 60, 60, 'part') + persoon(160, 50) + tx(120, 30, '?', 'mid')],
  ],
};
