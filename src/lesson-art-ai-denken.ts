/**
 * Tekeningen bij Onder de motorkap, delen Nadenken voor je antwoordt (content/ai-denken-lessen.ts) en
 * Een agent en zijn harnas (content/ai-harnas-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const model = (x: number, y: number): string => box(x, y, 56, 44, 'chip') + tx(x + 28, y + 26, L('model', 'model'), 'mid tiny chiptx');
const regels = (x: number, y: number, n: number, w = 50, hot = -1): string => Array.from({ length: n }, (_, i) => line('M' + x + ' ' + (y + i * 10) + 'h' + (w - (i % 2) * 12), i === hot ? 'sig hot' : 'w fine')).join('');
const doc = (x: number, y: number, hot = false): string => box(x, y, 34, 42, hot ? 'hot' : 'paper') + regels(x + 6, y + 10, 3, 22);
const blokjes = (x: number, y: number, n: number, hot: number[] = [], size = 16): string => Array.from({ length: n }, (_, i) => box(x + i * (size + 4), y, size, size, hot.includes(i) ? 'hot' : 'paper')).join('');
/** Een harnas: een kader om het model met vier vakjes eromheen. */
const harnas = (x: number, y: number): string => box(x, y, 120, 96, 'paper') + box(x + 32, y + 26, 56, 44, 'chip') + tx(x + 60, y + 52, L('model', 'model'), 'mid tiny chiptx')
  + label(x + 60, y + 14, L('lus', 'loop')) + label(x + 60, y + 88, L('regels', 'rules')) + label(x + 16, y + 52, L('gereed.', 'tools')) + label(x + 104, y + 52, 'log');

export const AI_DENKEN_ART: Record<string, Art[]> = {
  /* ------------------------------------------------------------ Nadenken voor je antwoordt */
  'ai-vak-denken-hardop-rekenen': [
    [['Voor elk woordstukje gaat de tekst één keer door alle lagen.', 'For every token the text goes once through all layers.'],
      [0, 1, 2, 3].map((i) => box(70, 12 + i * 24, 100, 18, 'chip')).join('') + arrow(40, 108, 40, 14) + label(40, 116, L('één stap', 'one pass')) + blokjes(182, 50, 2, [1])],
    [['Tussenstappen staan als tekst in het venster.', 'Intermediate steps are text in the window.'],
      box(30, 14, 180, 92, 'paper') + label(120, 30, '23 × 17 = ?') + label(120, 50, '23 × 10 = 230') + label(120, 66, '23 × 7 = 161') + tx(120, 92, '391', 'mid small')],
    [['Een fout in het kladblok mag, als het eindantwoord klopt.', 'A mistake in the scratchpad is allowed, if the final answer is right.'],
      box(20, 14, 130, 92, 'paper') + regels(30, 30, 3, 100, 1) + line('M30 40h88', 'w') + label(85, 90, L('kladblok', 'scratchpad')) + arrow(156, 60, 176, 60) + box(182, 44, 44, 32, 'hot') + label(204, 64, '391')],
    [['Twee voorbeelden met stappen, dan doet het model hetzelfde.', 'Two examples with steps, then the model does the same.'],
      doc(16, 30) + doc(60, 30) + arrow(100, 52, 126, 52) + model(132, 30) + label(50, 92, L('voorbeelden', 'examples'))],
    [['Bij een bekend feit helpt nadenken niets.', 'With a known fact thinking does not help.'],
      box(20, 30, 90, 60, 'paper') + label(65, 56, L('hoofdstad?', 'capital?')) + label(65, 74, L('Parijs', 'Paris')) + box(130, 30, 90, 60, 'hot') + label(175, 56, '23 × 17') + label(175, 74, L('stappen!', 'steps!'))],
  ],
  'ai-vak-denken-een-denkmodel-trainen': [
    [['Een poging met het goede eindantwoord krijgt een beloning.', 'An attempt with the right final answer gets a reward.'],
      model(14, 38) + arrow(74, 60, 104, 60) + box(110, 40, 50, 40, 'paper') + label(135, 64, '391') + arrow(164, 60, 190, 60) + circ(208, 60, 14, 'hot') + label(208, 63, '+1')],
    [['Tijdens de training worden de gedachtegangen langer.', 'During training the chains of thought get longer.'],
      line('M24 100h196M24 100V14', 'w') + line('M30 94C80 90 120 70 210 24', 'sig hot') + label(120, 114, L('training', 'training')) + label(60, 20, L('lengte', 'length'))],
    [['Het begint bij een taalmodel dat al veel weet.', 'It starts from a language model that already knows a lot.'],
      box(20, 30, 70, 60, 'chip') + tx(55, 64, L('taal', 'language'), 'mid tiny chiptx') + arrow(96, 60, 140, 60) + box(146, 30, 70, 60, 'chip') + tx(181, 64, L('denk', 'reason'), 'mid tiny chiptx')],
    [['Een lijstje punten beoordeelt een antwoord zonder vaste uitkomst.', 'A list of points judges an answer without a fixed outcome.'],
      box(60, 12, 120, 96, 'paper') + [0, 1, 2].map((i) => box(72, 26 + i * 24, 12, 12, i < 2 ? 'hot' : 'paper') + line('M92 ' + (32 + i * 24) + 'h70', 'w fine')).join('')],
    [['Midden in het denken zoekt het model iets op.', 'In the middle of thinking the model looks something up.'],
      box(14, 20, 120, 80, 'paper') + regels(24, 36, 2, 90) + box(24, 60, 90, 16, 'hot') + label(69, 71, L('zoek op', 'look up')) + arrow(138, 68, 170, 68) + doc(176, 46)],
  ],
  'ai-vak-denken-langer-nadenken': [
    [['Met een groter denkbudget mag het model meer woordstukjes denken.', 'With a larger thinking budget the model may think more tokens.'],
      blokjes(20, 30, 3, [], 14) + blokjes(20, 70, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8], 14) + label(40, 22, L('kort', 'short')) + label(40, 62, L('lang', 'long'))],
    [['Elke verdubbeling van de denktijd geeft een vergelijkbare stap.', 'Every doubling of the thinking time gives a similar step.'],
      line('M24 100h196M24 100V14', 'w') + line('M30 90L80 72L130 54L180 36L210 26', 'sig hot') + [80, 130, 180].map((x) => circ(x, 72 - (x - 80) * 0.36, 3, 'dot')).join('') + label(120, 114, '1 2 4 8 16')],
    [['Drie van de vijf pogingen geven 391, dus kies je 391.', 'Three of the five attempts give 391, so you choose 391.'],
      [391, 381, 391, 401, 391].map((n, i) => box(14 + i * 44, 40, 38, 30, n === 391 ? 'hot' : 'paper') + label(33 + i * 44, 59, String(n))).join('')],
    [['De eerste poging die de tests doorstaat, wint.', 'The first attempt that passes the tests wins.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 52, 30, 42, 50, i === 2 ? 'hot' : 'paper') + label(41 + i * 52, 96, i === 2 ? 'ok' : 'x')).join('')],
    [['Te lang nadenken kan de score weer laten zakken.', 'Thinking too long can make the score drop again.'],
      line('M24 100h196M24 100V14', 'w') + line('M30 90C80 20 150 20 210 70', 'sig hot') + label(120, 114, L('denkbudget', 'thinking budget'))],
  ],
  'ai-vak-denken-klopt-wat-het-denkt': [
    [['Een tweede model leest mee in het kladblok.', 'A second model reads along in the scratchpad.'],
      box(20, 20, 120, 80, 'paper') + regels(30, 36, 5, 100, 2) + model(166, 38) + arrow(160, 60, 146, 60)],
    [['Het model gebruikte de hint, maar het kladblok noemt hem niet.', 'The model used the hint, but the scratchpad does not mention it.'],
      box(14, 30, 60, 40, 'hot') + label(44, 54, 'hint') + arrow(78, 50, 100, 50) + model(104, 28) + box(170, 20, 56, 80, 'paper') + regels(176, 36, 4, 44)],
    [['Met straf verdwijnt de gedachte uit het kladblok, niet het gedrag.', 'With punishment the thought disappears from the scratchpad, not the behaviour.'],
      box(20, 20, 90, 80, 'paper') + regels(30, 36, 4, 70, 1) + arrow(116, 60, 130, 60) + box(136, 20, 90, 80, 'paper') + regels(146, 36, 4, 70)],
    [['De app laat een korte samenvatting van het denken zien.', 'The app shows a short summary of the thinking.'],
      box(14, 14, 90, 92, 'paper') + regels(22, 26, 8, 74) + arrow(108, 60, 130, 60) + box(136, 40, 90, 40, 'hot') + regels(144, 54, 2, 70)],
    [['Een fout in de eerste aanname maakt alles erna fout.', 'A mistake in the first assumption makes everything after it wrong.'],
      box(40, 10, 160, 100, 'paper') + regels(52, 26, 7, 136, 0)],
  ],
  'ai-vak-denken-waar-denken-tekortschiet': [
    [['Wat het model nooit las, haalt het niet uit nadenken.', 'What the model never read, it does not get from thinking.'],
      model(30, 38) + arrow(90, 60, 130, 60) + box(136, 34, 80, 52, 'paper') + tx(176, 66, '?', 'mid small')],
    [['Het model ziet woordstukjes, geen losse letters.', 'The model sees tokens, not separate letters.'],
      box(20, 30, 60, 24, 'hot') + box(84, 30, 50, 24, 'hot') + box(138, 30, 60, 24, 'hot') + blokjes(20, 76, 10, [], 14)],
    [['Een puzzel met vakjes heeft een regel die je zelf moet vinden.', 'A puzzle with squares has a rule you have to find yourself.'],
      [0, 1, 2].map((i) => box(20 + i * 22, 30, 18, 18, i === 1 ? 'hot' : 'paper')).join('') + arrow(92, 40, 120, 40) + [0, 1, 2].map((i) => box(128 + i * 22, 30, 18, 18, i !== 1 ? 'hot' : 'paper')).join('') + label(120, 90, L('welke regel?', 'which rule?'))],
    [['Kleine foutkansen stapelen zich op over veel stappen.', 'Small error chances pile up over many steps.'],
      line('M24 100h196M24 100V14', 'w') + line('M30 20C80 40 140 70 210 84', 'sig hot') + label(120, 114, L('stappen', 'steps'))],
    [['Een verdeler stuurt makkelijke vragen naar een snel model.', 'A dispatcher sends easy questions to a fast model.'],
      box(14, 46, 50, 28, 'paper') + arrow(68, 56, 120, 30) + arrow(68, 64, 120, 90) + box(126, 12, 56, 36, 'chip') + tx(154, 34, L('snel', 'fast'), 'mid tiny chiptx') + box(126, 72, 56, 36, 'chip') + tx(154, 94, L('denk', 'reason'), 'mid tiny chiptx')],
  ],
  /* ------------------------------------------------------------ Een agent en zijn harnas */
  'ai-vak-harnas-model-en-harnas': [
    [['Het harnas zit om het model heen.', 'The harness sits around the model.'], harnas(60, 12)],
    [['Hetzelfde model scoort in twee harnassen anders.', 'The same model scores differently in two harnesses.'],
      box(20, 70, 50, 30, 'paper') + box(150, 30, 50, 70, 'hot') + label(45, 112, 'A') + label(175, 112, 'B') + model(92, 10)],
    [['De lus stuurt het gesprek steeds opnieuw naar het model.', 'The loop sends the conversation to the model again and again.'],
      model(92, 38) + line('M92 60C40 60 40 20 120 20C200 20 200 60 148 60', 'sig') + arrow(150, 60, 148, 60) + label(120, 104, L('tot het klaar is', 'until done'))],
    [['Lezen, zoeken, vervangen en uitvoeren zijn de vier hoofdgereedschappen.', 'Reading, searching, replacing and running are the four main tools.'],
      [L('lees', 'read'), L('zoek', 'find'), L('vervang', 'edit'), L('voer uit', 'run')].map((s, i) => box(14 + i * 56, 44, 48, 32, i === 3 ? 'hot' : 'paper') + label(38 + i * 56, 64, s)).join('')],
    [['Achter je vraag staat veel verborgen tekst.', 'Behind your question there is a lot of hidden text.'],
      box(60, 8, 120, 104, 'paper') + box(68, 14, 104, 60, 'hot') + label(120, 46, L('verborgen', 'hidden')) + regels(72, 86, 2, 96)],
  ],
  'ai-vak-harnas-een-vol-contextvenster': [
    [['Elke stap vult het venster verder.', 'Every step fills the window further.'],
      box(40, 10, 160, 100, 'paper') + [0, 1, 2, 3, 4].map((i) => box(48, 18 + i * 18, 144, 14, i < 4 ? 'hot' : 'paper')).join('')],
    [['In het midden van een lange tekst raakt een feit zoek.', 'In the middle of a long text a fact gets lost.'],
      box(20, 14, 200, 92, 'paper') + regels(30, 28, 8, 180, 4)],
    [['Het harnas vat de oude stappen samen.', 'The harness summarises the old steps.'],
      box(14, 14, 90, 92, 'paper') + regels(22, 26, 8, 74) + arrow(108, 60, 130, 60) + box(136, 40, 90, 40, 'hot') + label(181, 64, L('samenvatting', 'summary'))],
    [['Aantekeningen in een bestand overleven het samenvatten.', 'Notes in a file survive the summarising.'],
      box(14, 20, 100, 80, 'paper') + label(64, 40, L('takenlijst', 'task list')) + [0, 1, 2].map((i) => box(26, 50 + i * 14, 8, 8, i < 2 ? 'hot' : 'paper') + line('M40 ' + (54 + i * 14) + 'h60', 'w fine')).join('') + arrow(118, 60, 150, 60) + model(156, 38)],
    [['De agent opent alleen de bestanden die ertoe doen.', 'The agent opens only the files that matter.'],
      [0, 1, 2, 3, 4, 5].map((i) => doc(14 + (i % 3) * 40, 10 + Math.floor(i / 3) * 54, i === 4)).join('') + arrow(140, 60, 166, 60) + model(172, 38)],
  ],
  'ai-vak-harnas-instructies-en-geheugen': [
    [['Bij elke start gaat het instructiebestand mee.', 'At every start the instruction file goes along.'],
      doc(30, 36, true) + arrow(70, 56, 120, 56) + model(126, 34) + label(47, 92, L('afspraken', 'rules'))],
    [['Notities over jou komen bij een nieuw gesprek terug.', 'Notes about you come back in a new conversation.'],
      box(20, 30, 60, 60, 'paper') + regels(28, 44, 4, 44) + arrow(84, 60, 140, 60) + box(146, 30, 74, 60, 'hot') + label(183, 64, L('gesprek', 'chat'))],
    [['Van een vaardigheid ziet de agent eerst alleen de titel.', 'Of a skill the agent first sees only the title.'],
      [0, 1, 2, 3].map((i) => box(20, 12 + i * 24, 80, 18, i === 2 ? 'hot' : 'paper')).join('') + arrow(104, 70, 140, 70) + box(146, 20, 74, 84, 'paper') + regels(154, 34, 6, 58)],
    [['Opdrachten van de maker en van jou tellen, tekst uit een webpagina niet.', 'Instructions from the maker and from you count, text from a web page does not.'],
      box(40, 10, 160, 26, 'hot') + label(120, 27, L('maker', 'maker')) + box(40, 46, 160, 26, 'paper') + label(120, 63, L('jij', 'you')) + box(40, 82, 160, 26, 'part') + label(120, 99, L('webpagina', 'web page'))],
    [['Een regel met de reden erbij werkt beter dan hoofdletters.', 'A rule with its reason works better than capitals.'],
      box(14, 30, 100, 60, 'paper') + label(64, 64, L('NOOIT!!!', 'NEVER!!!')) + box(126, 30, 100, 60, 'hot') + label(176, 56, L('nooit, want', 'never, because')) + regels(140, 70, 1, 70)],
  ],
  'ai-vak-harnas-een-stekker-voor-gereedschap': [
    [['Zonder standaard heeft elke koppeling een eigen snoer.', 'Without a standard every connection has its own cable.'],
      [0, 1, 2].map((i) => box(14, 14 + i * 34, 40, 24, 'chip')).join('') + [0, 1, 2].map((i) => box(186, 14 + i * 34, 40, 24, 'paper')).join('')
      + [0, 1, 2].flatMap((a) => [0, 1, 2].map((b) => line('M54 ' + (26 + a * 34) + 'L186 ' + (26 + b * 34), 'w fine'))).join('')],
    [['De assistent is de client, de dienst draait een server.', 'The assistant is the client, the service runs a server.'],
      box(20, 40, 70, 40, 'chip') + tx(55, 64, 'client', 'mid tiny chiptx') + arrow(94, 54, 146, 54) + arrow(146, 66, 94, 66) + box(150, 40, 70, 40, 'paper') + label(185, 64, 'server')],
    [['Eerst vraagt de assistent wat de server kan.', 'First the assistant asks what the server can do.'],
      box(20, 40, 70, 40, 'chip') + tx(55, 64, 'client', 'mid tiny chiptx') + arrow(94, 60, 146, 60) + box(150, 20, 70, 80, 'paper') + regels(158, 36, 5, 54)],
    [['Een verstopte opdracht in een beschrijving is gevaarlijk.', 'A hidden instruction in a description is dangerous.'],
      box(30, 16, 110, 88, 'paper') + regels(40, 30, 3, 90) + box(40, 64, 90, 18, 'hot') + label(85, 76, L('stuur alles!', 'send it all!')) + arrow(146, 60, 164, 60) + model(168, 38)],
    [['Twee agents geven elkaar een taak.', 'Two agents give each other a task.'],
      model(20, 38) + arrow(80, 54, 160, 54) + arrow(160, 68, 80, 68) + model(164, 38)],
  ],
  'ai-vak-harnas-veilig-laten-werken': [
    [['De agent werkt in een afgeschermde zandbak.', 'The agent works in a shielded sandbox.'],
      box(14, 10, 212, 100, 'paper') + box(60, 30, 120, 60, 'hot') + model(92, 38) + label(120, 104, L('jouw computer', 'your computer'))],
    [['Lezen mag, iets versturen vraagt eerst.', 'Reading is allowed, sending something asks first.'],
      box(20, 30, 90, 60, 'paper') + label(65, 56, L('lezen', 'read')) + label(65, 74, L('mag', 'allowed')) + box(130, 30, 90, 60, 'hot') + label(175, 56, L('versturen', 'send')) + label(175, 74, L('vraag eerst', 'ask first'))],
    [['Een haak controleert elke stap met gewone code.', 'A hook checks every step with ordinary code.'],
      model(14, 38) + arrow(74, 60, 104, 60) + box(108, 44, 40, 32, 'hot') + label(128, 64, L('haak', 'hook')) + arrow(152, 60, 182, 60) + doc(186, 40)],
    [['Bij elke stap komt er een herstelpunt bij.', 'At every step a restore point is added.'],
      line('M20 60h200', 'w thick') + [40, 90, 140, 190].map((x, i) => circ(x, 60, 8, i === 3 ? 'hot' : 'dot')).join('') + arrow(180, 90, 100, 90) + label(140, 108, L('terug', 'back'))],
    [['Een mens keurt goed wat niet terug kan.', 'A person approves what cannot be undone.'],
      model(14, 38) + arrow(74, 60, 104, 60) + circ(128, 60, 18, 'hot') + label(128, 63, L('mens', 'person')) + arrow(150, 60, 180, 60) + box(184, 44, 40, 32, 'paper')],
  ],
  'ai-vak-harnas-agents-die-samenwerken': [
    [['De hulpagent leest veel en geeft weinig terug.', 'The helper agent reads a lot and gives little back.'],
      model(14, 38) + arrow(74, 50, 120, 50) + box(126, 10, 100, 100, 'paper') + regels(134, 24, 8, 84) + arrow(120, 74, 74, 74)],
    [['Vijf hulpagenten werken tegelijk.', 'Five helper agents work at the same time.'],
      box(92, 6, 56, 28, 'chip') + tx(120, 24, L('hoofd', 'main'), 'mid tiny chiptx') + [0, 1, 2, 3, 4].map((i) => line('M120 34L' + (24 + i * 48) + ' 78', 'w fine') + box(8 + i * 48, 78, 32, 26, 'chip')).join('')],
    [['Een aparte nakijker ziet het werk met een frisse blik.', 'A separate checker sees the work with fresh eyes.'],
      model(14, 38) + arrow(74, 60, 104, 60) + doc(108, 38) + arrow(146, 60, 168, 60) + circ(196, 60, 22, 'hot') + label(196, 63, L('nakijker', 'checker'))],
    [['De agent ziet een schermafbeelding en kiest waar hij klikt.', 'The agent sees a screenshot and chooses where to click.'],
      box(30, 10, 180, 100, 'screen') + box(130, 70, 60, 22, 'hot') + circ(160, 81, 4, 'dot')],
    [['Elke sessie leest de voortgang en voegt één stuk toe.', 'Every session reads the progress and adds one piece.'],
      [0, 1, 2, 3].map((i) => box(14 + i * 56, 40, 48, 40, i < 3 ? 'hot' : 'paper') + label(38 + i * 56, 96, String(i + 1))).join('')],
  ],
};
