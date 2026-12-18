/**
 * Tekeningen bij Onder de motorkap, deel AI in de praktijk bouwen (content/ai-praktijk-lessen.ts): één per uitlegkaart.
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
const app = (x: number, y: number): string => box(x, y, 50, 40, 'paper') + tx(x + 25, y + 24, 'app', 'mid tiny');
const regels = (x: number, y: number, n: number, w = 50, hot = -1): string => Array.from({ length: n }, (_, i) => line('M' + x + ' ' + (y + i * 10) + 'h' + (w - (i % 2) * 12), i === hot ? 'sig hot' : 'w fine')).join('');
const doc = (x: number, y: number, hot = false): string => box(x, y, 34, 42, hot ? 'hot' : 'paper') + regels(x + 6, y + 10, 3, 22);

export const AI_PRAKTIJK_ART: Record<string, Art[]> = {
  'ai-vak-praktijk-een-model-aanroepen': [
    [['De app stuurt je vraag over internet naar het model van een aanbieder.', 'The app sends your question over the internet to a provider’s model.'],
      app(14, 40) + arrow(68, 52, 160, 52) + arrow(160, 70, 68, 70) + model(166, 38) + label(114, 44, L('vraag', 'question')) + label(114, 86, L('antwoord', 'answer'))],
    [['Bovenaan elk bericht staat de systeeminstructie, daaronder de vraag.', 'At the top of every message is the system instruction, below it the question.'],
      box(60, 10, 120, 100, 'paper') + box(68, 18, 104, 34, 'hot') + label(120, 38, L('instructie', 'instruction')) + regels(72, 66, 4, 96)],
    [['Bij elke vraag gaat het hele gesprek opnieuw mee.', 'With every question the whole conversation goes along again.'],
      [0, 1, 2].map((i) => box(20 + i * 70, 100 - (i + 1) * 26, 50, (i + 1) * 26, 'paper')).join('') + label(45, 112, '1') + label(115, 112, '2') + label(185, 112, '3')],
    [['Met de temperatuur kies je tussen precies en afwisselend.', 'With the temperature you choose between precise and varied.'],
      line('M30 70h180', 'w thick') + circ(80, 70, 10, 'hot') + label(30, 96, L('precies', 'precise')) + label(210, 96, L('afwisselend', 'varied'))],
    [['Het antwoord komt woord voor woord binnen.', 'The answer comes in word by word.'],
      model(14, 38) + [0, 1, 2, 3, 4].map((i) => box(90 + i * 28, 50, 22, 18, i < 3 ? 'hot' : 'paper')).join('') + arrow(74, 60, 86, 60)],
  ],
  'ai-vak-praktijk-opzoeken-voor-je-antwoordt': [
    [['Zonder jouw documenten verzint het model iets.', 'Without your documents the model makes something up.'],
      model(30, 38) + arrow(90, 60, 130, 60) + box(136, 34, 80, 52, 'paper') + tx(176, 66, '?', 'mid small')],
    [['De handleiding wordt in stukken geknipt.', 'The manual is cut into pieces.'],
      box(14, 14, 60, 92, 'paper') + regels(20, 26, 8, 48) + arrow(80, 60, 110, 60) + [0, 1, 2, 3].map((i) => doc(118 + (i % 2) * 50, 10 + Math.floor(i / 2) * 54)).join('')],
    [['De stukken die op de vraag lijken, liggen er het dichtst bij.', 'The pieces that look like the question lie closest to it.'],
      line('M20 100h200M20 100V10', 'w') + circ(130, 50, 6, 'hot') + [[60, 80], [150, 40], [140, 64], [200, 90], [80, 30]].map(([x, y], i) => circ(x, y, 4, i === 1 || i === 2 ? 'dot' : 'paper')).join('') + circ(130, 50, 26, 'sig dash') + label(130, 20, L('vraag', 'question'))],
    [['Het antwoord noemt het stuk waar het uit komt.', 'The answer names the piece it comes from.'],
      doc(20, 36, true) + arrow(60, 56, 100, 56) + box(106, 30, 114, 54, 'paper') + regels(114, 44, 2, 90) + label(163, 76, L('bron: stuk 3', 'source: piece 3'))],
    [['Een verstopte opdracht in opgezochte tekst is gevaarlijk.', 'A hidden instruction in looked-up text is dangerous.'],
      box(30, 16, 90, 88, 'paper') + regels(38, 30, 3, 70) + box(38, 64, 74, 18, 'hot') + label(75, 76, L('doe dit!', 'do this!')) + arrow(126, 60, 160, 60) + model(166, 38)],
  ],
  'ai-vak-praktijk-gereedschap-voor-het-model': [
    [['Het model krijgt een lijstje met hulpmiddelen.', 'The model gets a short list of tools.'],
      model(20, 38) + box(110, 14, 110, 92, 'paper') + [L('weer', 'weather'), L('agenda', 'calendar'), L('rekenen', 'calculate')].map((s, i) => label(165, 36 + i * 26, s)).join('')],
    [['Het model vraagt, de app roept de weerdienst aan.', 'The model asks, the app calls the weather service.'],
      model(10, 38) + arrow(70, 60, 92, 60) + app(96, 40) + arrow(150, 60, 172, 60) + box(176, 40, 50, 40, 'part') + label(201, 64, L('weer', 'weather')) + label(40, 100, 'weer(Utrecht)')],
    [['Precies rekenen laat het model aan gewone code over.', 'The model leaves exact calculating to ordinary code.'],
      model(20, 38) + arrow(80, 60, 120, 60) + box(126, 24, 60, 72, 'part') + Array.from({ length: 6 }, (_, i) => box(132 + (i % 3) * 18, 56 + Math.floor(i / 3) * 18, 14, 14, 'paper')).join('') + box(132, 30, 48, 18, 'screen')],
    [['Een duidelijke foutmelding gaat terug naar het model.', 'A clear error message goes back to the model.'],
      app(20, 40) + arrow(74, 60, 150, 60) + model(156, 38) + box(80, 20, 64, 22, 'hot') + label(112, 35, L('onbekend', 'unknown'))],
    [['Eén standaard stekker past op veel assistenten.', 'One standard plug fits many assistants.'],
      box(96, 40, 48, 40, 'part') + [0, 1, 2].map((i) => arrow(150, 60, 196, 24 + i * 36) + box(198, 14 + i * 36, 30, 22, 'chip')).join('') + line('M60 60h36', 'w thick') + box(20, 44, 40, 32, 'paper')],
  ],
  'ai-vak-praktijk-een-agent-in-een-lus': [
    [['De agent kiest, de app voert uit, en dat gaat rond.', 'The agent chooses, the app carries out, and round it goes.'],
      circ(120, 60, 40, 'sig dash') + model(40, 38) + app(150, 40) + arrow(96, 44, 146, 44) + arrow(146, 76, 96, 76)],
    [['Na twintig stappen stopt de lus.', 'After twenty steps the loop stops.'],
      Array.from({ length: 10 }, (_, i) => box(14 + i * 22, 50, 18, 18, i === 9 ? 'hot' : 'paper')).join('') + label(120, 96, L('grens bereikt', 'limit reached'))],
    [['Lezen mag, versturen en betalen pas na een ja.', 'Reading is allowed, sending and paying only after a yes.'],
      box(20, 30, 80, 60, 'paper') + label(60, 64, L('lezen', 'read')) + box(140, 30, 80, 60, 'hot') + label(180, 56, L('versturen', 'send')) + label(180, 72, L('betalen', 'pay'))],
    [['Na elke stap kijkt de agent zelf of het gelukt is.', 'After every step the agent checks itself whether it worked.'],
      box(20, 30, 70, 60, 'paper') + regels(28, 44, 4, 54) + arrow(96, 60, 140, 60) + circ(170, 60, 22, 'paper') + line('M160 60l8 8l14 -16', 'sig hot')],
    [['Een mens kijkt mee waar veel op het spel staat.', 'A person watches where a lot is at stake.'],
      circ(60, 44, 14, 'paper') + line('M40 96q20 -36 40 0', 'w thick') + arrow(90, 60, 140, 60) + model(146, 38)],
  ],
  'ai-vak-praktijk-meten-of-het-werkt': [
    [['Een testset is een lijst echte vragen met goede antwoorden.', 'A test set is a list of real questions with good answers.'],
      box(40, 10, 160, 100, 'paper') + Array.from({ length: 6 }, (_, i) => line('M50 ' + (26 + i * 14) + 'h90', 'w fine') + line('M150 ' + (26 + i * 14) + 'h40', 'w fine')).join('')],
    [['34 van de 40 goed is 85 procent.', '34 out of 40 right is 85 percent.'],
      box(20, 50, 200, 24, 'paper') + box(20, 50, 170, 24, 'hot') + label(120, 96, '34 / 40 = 85%')],
    [['Een tweede model kijkt de antwoorden na.', 'A second model checks the answers.'],
      model(20, 38) + arrow(80, 60, 140, 60) + model(146, 38) + line('M206 50l6 6l10 -12', 'sig hot')],
    [['Na een wijziging kunnen andere vragen omvallen.', 'After a change other questions can topple over.'],
      Array.from({ length: 8 }, (_, i) => box(20 + i * 26, 30, 20, 20, i === 2 ? 'hot' : 'paper') + box(20 + i * 26, 70, 20, 20, i === 5 || i === 6 ? 'hot' : 'paper')).join('') + label(120, 112, L('voor en na', 'before and after'))],
    [['Gebruikers geven met een duim aan of het hielp.', 'Users show with a thumb whether it helped.'],
      box(40, 30, 160, 60, 'paper') + regels(50, 44, 2, 100) + circ(160, 74, 10, 'hot') + circ(184, 74, 10, 'paper')],
  ],
  'ai-vak-praktijk-kosten-en-zelf-draaien': [
    [['Uitvoer kost per woordstukje meer dan invoer.', 'Output costs more per token than input.'],
      box(40, 80, 50, 20, 'paper') + label(65, 112, L('in', 'in')) + box(150, 20, 50, 80, 'hot') + label(175, 112, L('uit', 'out'))],
    [['Een klein model is vaak goed genoeg en veel goedkoper.', 'A small model is often good enough and much cheaper.'],
      box(30, 20, 80, 80, 'chip') + box(160, 60, 40, 40, 'chip') + label(70, 112, L('groot', 'large')) + label(180, 112, L('klein', 'small'))],
    [['Met de gewichten op je eigen laptop gaat er niets naar buiten.', 'With the weights on your own laptop nothing goes out.'],
      box(50, 20, 140, 80, 'screen') + model(92, 38)],
    [['8 miljard gewichten keer 4 bits is 4 gigabyte.', '8 billion weights times 4 bits is 4 gigabytes.'],
      box(20, 40, 90, 40, 'paper') + label(65, 64, '8 × 16 / 8') + label(65, 96, '16 GB') + box(130, 40, 90, 40, 'hot') + label(175, 64, '8 × 4 / 8') + label(175, 96, '4 GB')],
    [['Begin groot, meet, en probeer dan kleiner.', 'Start large, measure, and then try smaller.'],
      box(20, 30, 50, 60, 'chip') + arrow(74, 60, 100, 60) + box(104, 40, 40, 40, 'paper') + line('M112 56h24M112 66h24', 'w fine') + arrow(148, 60, 174, 60) + box(178, 50, 30, 30, 'chip')],
  ],
};
