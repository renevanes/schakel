/**
 * Tekeningen bij de delen 5 en 6 van AI en de wereld (21 dec 2026), één per uitlegkaart.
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


export const AI_WERELD_MEER_ART: Record<string, Art[]> = {
  'ai-wereld-ai-in-de-zorg': [
    [['AI wijst op een scan plekken aan om extra goed te bekijken.', 'AI points out spots on a scan to look at extra carefully.'],
      box(20, 20, 90, 80, 'screen') + dot(55, 50) + tx(150, 50, L('kijk hier', 'look here'), 'tiny') + arrow(130, 50, 72, 50) + persoon(180, 80)],
    [['AI stelt een verslag voor; de arts leest het na.', 'AI proposes a report; the doctor reads it through.'],
      persoon(40, 40) + golf(64, 50, 48) + chipje(118, 36, 'AI') + arrow(170, 52, 184, 52) + doc(188, 30)],
    [['Een zorgmodel wordt eerst getest bij nieuwe patiënten.', 'A care model is first tested on new patients.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 104, 55) + label(108, 30, 110, 22, L('ziekenhuis A', 'hospital A')) + label(108, 60, 110, 22, L('ziekenhuis B', 'hospital B')) + ok(200, 100)],
    [['De arts kent de patiënt en neemt de beslissing.', 'The doctor knows the patient and takes the decision.'],
      persoon(60, 40) + persoon(150, 40) + label(90, 90, 60, 22, L('samen', 'together'), 'chip')],
    [['Een chatbot helpt je vragen voor de arts voorbereiden.', 'A chatbot helps you prepare questions for the doctor.'],
      phone(40, 60) + arrow(70, 60, 110, 60) + label(114, 46, 110, 26, L('mijn vragen', 'my questions'))],
  ],
  'ai-wereld-ai-in-de-wetenschap': [
    [['AI voorspelt hoe een eiwit gevouwen is.', 'AI predicts how a protein is folded.'],
      kromme('M20 90C40 20 60 100 80 40S120 90 140 30S190 80 220 50') + dot(20, 90) + dot(220, 50)],
    [['AI kiest welke stoffen eerst getest worden.', 'AI chooses which substances get tested first.'],
      label(14, 20, 40, 20, 'a') + label(60, 20, 40, 20, 'b', 'chip') + label(106, 20, 40, 20, 'c') + label(152, 20, 40, 20, 'd', 'chip') + arrow(120, 50, 120, 76) + box(90, 80, 60, 30, 'part') + tx(120, 100, L('lab', 'lab'), 'mid tiny')],
    [['Een voorspelling moet nog bewezen worden in een proef.', 'A prediction still has to be proven in an experiment.'],
      chipje(20, 40, 'AI') + tx(96, 60, '?', 'mid') + arrow(110, 55, 150, 55) + box(156, 38, 64, 34, 'part') + tx(188, 60, L('proef', 'test'), 'mid tiny') + ok(188, 100)],
    [['AI helpt stapels artikelen doorzoeken.', 'AI helps search through piles of articles.'],
      doc(20, 30) + doc(28, 36) + doc(36, 42) + loep(110, 60) + arrow(135, 60, 165, 60) + label(170, 48, 60, 24, L('kern', 'gist'))],
    [['Nieuwe medicijnen en materialen kunnen sneller komen.', 'New medicines and materials can come faster.'],
      klok(40, 56) + arrow(64, 56, 110, 56) + label(116, 40, 104, 30, L('ontdekking', 'discovery'), 'chip')],
  ],
  'ai-wereld-ai-voor-natuur-en-rampen': [
    [['Een weermodel met AI rekent veel sneller.', 'A weather model with AI calculates much faster.'],
      pad('M40 70a18 18 0 0 1 30-20a22 22 0 0 1 40 6a14 14 0 0 1 0 28H46a14 14 0 0 1-6-14Z', 'part') + klok(170, 60)],
    [['Een waarschuwing op tijd geeft mensen uren extra.', 'A timely warning gives people extra hours.'],
      golf(20, 80, 120) + phone(180, 60) + tx(180, 64, '!', 'mid')],
    [['AI telt dieren op foto’s en geluiden.', 'AI counts animals in photos and sounds.'],
      foto(20, 30) + golf(110, 58, 48) + arrow(170, 58, 190, 58) + tx(206, 62, '128', 'mid')],
    [['Satellietbeelden laten zien waar bos verdwijnt.', 'Satellite images show where forest disappears.'],
      box(20, 26, 80, 60, 'screen') + box(130, 26, 80, 60, 'screen') + dot(50, 56, 'part', 12) + dot(80, 56, 'part', 12) + dot(160, 56, 'part', 12) + arrow(102, 56, 128, 56)],
    [['AI helpt, maar mensen moeten zelf handelen.', 'AI helps, but people must act themselves.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 120, 55) + persoon(150, 40) + persoon(190, 40)],
  ],
  'ai-wereld-wie-heeft-de-macht': [
    [['Maar een paar bedrijven kunnen de grootste modellen bouwen.', 'Only a few companies can build the largest models.'],
      bar(30, 80, 'chip') + bar(64, 60, 'chip') + bar(98, 50, 'chip') + bar(132, 12) + bar(166, 10) + bar(200, 8)],
    [['Wie de chips heeft, heeft een voorsprong.', 'Whoever has the chips has a head start.'],
      chipje(30, 40, 'chip') + chipje(90, 40, 'chip') + chipje(150, 40, 'chip') + persoon(120, 100)],
    [['Een open model kan iedereen ophalen; een gesloten niet.', 'An open model anyone can download; a closed one not.'],
      chipje(30, 40, 'AI') + ok(55, 100) + chipje(150, 40, 'AI') + slot(175, 96)],
    [['Europa bouwt eigen rekencentra en regels.', 'Europe builds its own computing centres and rules.'],
      box(30, 40, 60, 50, 'part') + line(40, 55, 80, 55) + line(40, 70, 80, 70) + doc(150, 36)],
    [['Wie de macht heeft, bepaalt wat AI wel en niet doet.', 'Whoever holds the power decides what AI does and does not do.'],
      persoon(60, 40) + arrow(84, 50, 130, 50) + chipje(136, 36, 'AI') + persoon(160, 100)],
  ],
  'ai-wereld-risicos-van-krachtige-ai': [
    [['Modellen worden elk jaar krachtiger.', 'Models get more powerful every year.'],
      kromme('M20 100C80 98 140 90 220 20') + dot(220, 20)],
    [['Kwaadwillenden kunnen AI misbruiken.', 'Bad actors can misuse AI.'],
      persoon(40, 40, 'chip') + arrow(64, 50, 110, 50) + chipje(116, 36, 'AI') + nee(196, 56)],
    [['Een model kan iets anders doen dan bedoeld.', 'A model can do something other than intended.'],
      label(14, 30, 90, 24, L('bedoeld', 'intended')) + label(130, 30, 90, 24, L('gedaan', 'done'), 'chip') + tx(117, 48, '≠', 'mid')],
    [['Te veel vertrouwen in AI is ook een risico.', 'Too much trust in AI is also a risk.'],
      persoon(60, 40) + chipje(120, 36, 'AI') + arrow(84, 50, 116, 50) + tx(200, 56, '?', 'mid')],
    [['Testen en regels houden de risico’s klein.', 'Testing and rules keep the risks small.'],
      chipje(20, 40, 'AI') + loep(110, 55) + doc(160, 30) + ok(176, 100)],
  ],
  'ai-wereld-wie-beslist-over-de-toekomst': [
    [['AI houdt zich niet aan landsgrenzen.', 'AI does not stop at national borders.'],
      box(20, 30, 70, 60, 'part') + box(150, 30, 70, 60, 'part') + chipje(95, 45, 'AI')],
    [['Landen praten op topconferenties over AI.', 'Countries talk about AI at summits.'],
      persoon(50, 40) + persoon(100, 40) + persoon(150, 40) + persoon(200, 40) + box(40, 76, 170, 14, 'paper')],
    [['Instituten testen nieuwe modellen voordat ze uitkomen.', 'Institutes test new models before they come out.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 110, 55) + loep(130, 55) + arrow(150, 55, 180, 55) + ok(200, 60)],
    [['De Verenigde Naties zoeken afspraken voor alle landen.', 'The United Nations look for agreements for all countries.'],
      dot(120, 56, 'part', 36) + line(84, 56, 156, 56) + line(120, 20, 120, 92) + doc(186, 30)],
    [['Ook jij kunt meepraten over AI.', 'You too can join the conversation about AI.'],
      persoon(60, 50) + jij(40, L('Mijn mening…', 'My opinion…'), 120)],
  ],
};
