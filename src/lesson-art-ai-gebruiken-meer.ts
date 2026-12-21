/**
 * Tekeningen bij de delen 5 tot en met 7 van AI goed gebruiken (21 dec 2026), één per uitlegkaart.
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


export const AI_GEBRUIKEN_MEER_ART: Record<string, Art[]> = {
  'ai-gebruik-zoeken-met-ai': [
    [['Een zoekmachine geeft een lijst, een chatbot schrijft één antwoord.', 'A search engine gives a list, a chatbot writes one answer.'],
      label(14, 14, 90, 18, L('pagina 1', 'page 1')) + label(14, 38, 90, 18, L('pagina 2', 'page 2')) + label(14, 62, 90, 18, L('pagina 3', 'page 3')) + bot(90, L('Eén antwoord…', 'One answer…'), 110) + chipje(170, 30, 'AI')],
    [['Voor een openingstijd ga je naar de website zelf.', 'For an opening time you go to the website itself.'],
      box(30, 20, 180, 80, 'screen') + klok(80, 60) + label(110, 48, 90, 24, L('9.00–17.00', '9:00–17:00'))],
    [['Klik minstens één bron aan en lees wat er echt staat.', 'Click at least one source and read what it really says.'],
      bot(20, L('Volgens de bron…', 'According to the source…'), 150) + label(14, 56, 100, 22, L('bron', 'source')) + loep(150, 70)],
    [['Een grap op een forum kan als advies in een AI-antwoord belanden.', 'A joke on a forum can end up as advice in an AI answer.'],
      doc(20, 30) + tx(37, 90, L('grap', 'joke'), 'mid tiny') + arrow(60, 52, 110, 52) + bot(40, L('Doe lijm op pizza', 'Put glue on pizza'), 110) + nee(200, 90)],
    [['Stel dezelfde vraag eens anders en kijk of het antwoord gelijk blijft.', 'Ask the same question differently and see whether the answer stays the same.'],
      jij(14, L('vraag A', 'question A'), 90) + jij(44, L('vraag B', 'question B'), 90) + tx(70, 90, '=', 'mid') + tx(100, 90, '?', 'mid')],
  ],
  'ai-gebruik-plannen-en-regelen': [
    [['Een chatbot maakt in een minuut een eerste opzet.', 'A chatbot makes a first draft in a minute.'],
      doc(30, 30) + label(80, 20, 140, 20, L('maandag: pasta', 'Monday: pasta')) + label(80, 46, 140, 20, L('dinsdag: soep', 'Tuesday: soup')) + label(80, 72, 140, 20, L('woensdag: curry', 'Wednesday: curry'))],
    [['Tijden en prijzen uit de echte wereld kloppen vaak niet.', 'Times and prices from the real world are often wrong.'],
      label(14, 30, 110, 24, L('museum ma open', 'museum open Mon')) + nee(150, 48) + label(14, 70, 110, 24, L('kaartje €12', 'ticket €12')) + tx(150, 88, '?', 'mid')],
    [['Een chatbot zet opties naast elkaar, jij kiest.', 'A chatbot puts options side by side, you choose.'],
      drie('A', 'B', 'C') + persoon(120, 76)],
    [['Reken een begroting na met een rekenmachine.', 'Check a budget with a calculator.'],
      box(40, 20, 60, 80, 'part') + label(48, 28, 44, 18, '1 240', 'chip') + label(140, 40, 80, 26, L('klopt?', 'right?'))],
    [['Laat een assistent nooit zonder bevestiging iets kopen.', 'Never let an assistant buy something without confirmation.'],
      bot(20, L('Bestellen voor €80?', 'Order for €80?'), 160) + jij(60, L('eerst kijken', 'check first'), 100) + slot(60, 80)],
  ],
  'ai-gebruik-praten-en-laten-zien': [
    [['Je kunt met een chatbot praten zoals met een mens.', 'You can talk with a chatbot as with a person.'],
      persoon(50, 40) + golf(80, 56, 60) + phone(180, 60)],
    [['Een foto zegt vaak meer dan een uitleg in woorden.', 'A photo often says more than an explanation in words.'],
      foto(20, 30) + arrow(96, 58, 120, 58) + bot(48, L('Dit is een klimop.', 'This is ivy.'), 100)],
    [['Bij gevaar vertrouw je niet op een AI-herkenning.', 'When there is danger you do not rely on an AI identification.'],
      pad('M60 60a30 18 0 0 1 60 0Z', 'part') + line(90, 60, 90, 96, 'w') + tx(160, 70, '?', 'mid') + nee(200, 70)],
    [['AI kan een gesprek tussen twee talen vertalen.', 'AI can translate a conversation between two languages.'],
      persoon(40, 40) + persoon(200, 40) + phone(120, 60) + tx(40, 112, 'NL', 'mid tiny') + tx(200, 112, 'IT', 'mid tiny')],
    [['Een foto laat vaak meer zien dan je denkt.', 'A photo often shows more than you think.'],
      foto(20, 30) + label(110, 30, 110, 22, L('adres', 'address')) + label(110, 62, 110, 22, L('gezicht', 'face'))],
  ],
  'ai-gebruik-lange-teksten': [
    [['Een chatbot kan je document lezen en er vragen over beantwoorden.', 'A chatbot can read your document and answer questions about it.'],
      doc(20, 30) + doc(30, 36) + arrow(70, 58, 100, 58) + chipje(104, 44, 'AI') + jij(80, L('opzegtermijn?', 'notice period?'), 100)],
    [['Zeg waarvoor je de samenvatting nodig hebt.', 'Say what you need the summary for.'],
      doc(20, 30) + arrow(60, 52, 90, 52) + label(94, 30, 130, 22, L('opzeggen', 'cancelling'), 'chip') + label(94, 60, 130, 22, L('boetes', 'penalties'), 'chip')],
    [['Laat zeggen waar het staat en lees dat stuk zelf.', 'Have it say where it is and read that piece yourself.'],
      bot(20, L('Zie bladzijde 12', 'See page 12'), 120) + doc(150, 30) + loep(200, 80)],
    [['Een chatbot legt een moeilijke brief in gewone taal uit.', 'A chatbot explains a difficult letter in plain language.'],
      doc(20, 30) + arrow(60, 52, 100, 52) + bot(42, L('Dit betekent…', 'This means…'), 110)],
    [['Begin een nieuw gesprek als je over iets anders begint.', 'Start a new conversation when you begin something else.'],
      label(14, 30, 90, 50, L('oud', 'old')) + arrow(108, 55, 130, 55) + label(134, 30, 90, 50, L('nieuw', 'new'), 'chip')],
  ],
  'ai-gebruik-het-goede-model-kiezen': [
    [['Achter een chatbot zitten vaak meerdere modellen.', 'Behind a chatbot there are often several models.'],
      chipje(20, 40, L('klein', 'small')) + chipje(90, 34, L('middel', 'medium')) + label(160, 26, 64, 46, L('groot', 'large'), 'chip')],
    [['Een nadenkend model neemt meer tijd voor lastige vragen.', 'A thinking model takes more time for hard questions.'],
      chipje(20, 40, 'AI') + klok(110, 56) + label(140, 44, 90, 24, L('nadenken…', 'thinking…'))],
    [['Een betaalde versie heeft meer ruimte, maar maakt ook fouten.', 'A paid version has more room, but also makes mistakes.'],
      munt(40, 50) + chipje(70, 36, 'AI') + nee(150, 56) + ok(180, 56)],
    [['Twee modellen die hetzelfde zeggen, is een aanwijzing.', 'Two models saying the same is a hint.'],
      chipje(20, 20, 'A') + chipje(20, 66, 'B') + arrow(74, 35, 120, 55) + arrow(74, 81, 120, 61) + label(124, 44, 90, 26, L('zelfde?', 'same?'))],
    [['Zonder zoeken kent een model alleen oude kennis.', 'Without searching a model only has old knowledge.'],
      kromme('M20 90H150') + tx(30, 104, '2024', 'tiny') + tx(130, 104, '2026', 'tiny') + line(100, 40, 100, 95, 'w') + tx(100, 32, L('stop', 'stop'), 'mid tiny')],
  ],
  'ai-gebruik-geheugen-en-instellingen': [
    [['De app onthoudt notities en stuurt ze stil mee.', 'The app remembers notes and quietly sends them along.'],
      doc(20, 30) + tx(37, 90, L('notities', 'notes'), 'mid tiny') + arrow(60, 52, 110, 52) + chipje(114, 38, 'AI')],
    [['Kijk in de instellingen wat hij over je onthoudt.', 'Check in the settings what it remembers about you.'],
      box(30, 20, 180, 80, 'screen') + label(46, 34, 140, 20, L('woont in Utrecht', 'lives in Utrecht')) + label(46, 62, 140, 20, L('eet vegetarisch', 'eats vegetarian'))],
    [['Met vaste instructies hoef je je wensen niet te herhalen.', 'With fixed instructions you need not repeat your wishes.'],
      label(14, 30, 150, 24, L('kort, gewone taal', 'short, plain language'), 'chip') + arrow(166, 42, 190, 42) + chipje(180, 60, 'AI')],
    [['Zet training uit als je dat niet wilt.', 'Switch training off if you do not want it.'],
      label(30, 40, 110, 28, L('training', 'training')) + '<rect x="160" y="42" width="44" height="24" rx="12" class="part"/>' + dot(172, 54, 'chip', 9)],
    [['Je eigen gewoontes beschermen het meest.', 'Your own habits protect the most.'],
      persoon(50, 40) + slot(130, 50) + label(160, 50, 70, 22, L('niet', 'no'))],
  ],
  'ai-gebruik-naar-de-mond-praten': [
    [['Een chatbot vindt bijna elk plan een goed idee.', 'A chatbot finds almost every plan a good idea.'],
      jij(14, L('mijn plan?', 'my plan?'), 90) + bot(50, L('Geweldig idee!', 'Great idea!'), 110) + bot(80, L('Ook geweldig!', 'Also great!'), 110)],
    [['Instemming werd in de training vaker beloond.', 'Agreement was rewarded more often in training.'],
      persoon(40, 40) + label(80, 30, 60, 26, L('duim', 'thumb'), 'chip') + arrow(144, 43, 170, 43) + chipje(174, 28, 'AI')],
    [['Vraag naar de grootste zwakke punten.', 'Ask for the biggest weak points.'],
      jij(20, L('3 zwakke punten?', '3 weak points?'), 120) + label(14, 60, 60, 20, '1') + label(84, 60, 60, 20, '2') + label(154, 60, 60, 20, '3')],
    [['Vraag om redenen in plaats van gelijk te eisen.', 'Ask for reasons instead of demanding to be right.'],
      jij(20, L('waarom denk je dat?', 'why do you think that?'), 150) + bot(60, L('Omdat de bron…', 'Because the source…'), 140)],
    [['Bij grote keuzes praat je ook met mensen.', 'With big choices you also talk with people.'],
      chipje(20, 40, 'AI') + persoon(130, 40) + persoon(180, 40) + tx(110, 112, L('ook mensen', 'people too'), 'mid tiny')],
  ],
  'ai-gebruik-chatbot-als-gesprekspartner': [
    [['Een chatbot is er altijd, ook midden in de nacht.', 'A chatbot is always there, even in the middle of the night.'],
      phone(60, 60) + klok(150, 56) + tx(150, 96, '3.00', 'mid tiny')],
    [['Als opstapje naar een echt gesprek kan het helpen.', 'As a stepping stone to a real conversation it can help.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 130, 55) + persoon(170, 40) + label(130, 92, 80, 20, L('gesprek', 'talk'))],
    [['Een chatbot ziet niet wat je niet vertelt.', 'A chatbot does not see what you do not tell it.'],
      persoon(60, 40) + chipje(140, 40, 'AI') + tx(210, 60, '?', 'mid')],
    [['Bij zware gevoelens praat je met een mens.', 'With heavy feelings you talk with a person.'],
      persoon(60, 40) + arrow(84, 55, 130, 55) + persoon(160, 40) + label(130, 92, 100, 20, L('huisarts of 113', 'doctor or 113'))],
    [['Gebruik een chatbot naast mensen, niet in plaats van.', 'Use a chatbot alongside people, not instead of them.'],
      persoon(40, 40) + persoon(90, 40) + chipje(150, 40, 'AI') + tx(120, 112, L('naast elkaar', 'side by side'), 'mid tiny')],
  ],
  'ai-gebruik-zelf-blijven-denken': [
    [['Wat je nooit meer zelf doet, verleer je langzaam.', 'What you never do yourself any more, you slowly lose.'],
      kromme('M20 30Q100 40 220 100') + persoon(40, 40) + tx(200, 50, L('kunnen', 'skill'), 'mid tiny')],
    [['Probeer het eerst zelf, en vraag dan pas AI.', 'Try it yourself first, and only then ask AI.'],
      persoon(40, 40) + label(70, 40, 50, 24, '1') + arrow(124, 52, 150, 52) + chipje(154, 38, 'AI') + tx(180, 90, '2', 'mid')],
    [['Houd genoeg kennis om een antwoord te controleren.', 'Keep enough knowledge to check an answer.'],
      bot(20, L('Het antwoord is…', 'The answer is…'), 140) + persoon(190, 50) + ok(190, 104)],
    [['Jouw eigen woorden maken een tekst van jou.', 'Your own words make a text yours.'],
      doc(30, 30) + doc(80, 30) + doc(130, 30) + label(180, 40, 50, 30, L('jij', 'you'), 'chip')],
    [['Laat AI vragen stellen in plaats van antwoorden geven.', 'Let AI ask questions instead of giving answers.'],
      bot(20, L('Wat denk jij?', 'What do you think?'), 120) + jij(56, L('Ik denk…', 'I think…'), 100)],
  ],
};
