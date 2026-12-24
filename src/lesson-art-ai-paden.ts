/**
 * Tekeningen bij de verhalen vooraan de paden AI van binnen en AI bouwen en inzetten (21 dec 2026): één per uitlegkaart.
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
/** Kolommen netwerk: n neuronen per laag, met lijnen tussen de lagen. */
const net = (x: number, y: number, lagen: number[], dx = 34, h = 80): string => {
  const pos = lagen.map((n, i) => Array.from({ length: n }, (_, j) => [x + i * dx, y + ((j + 1) * h) / (n + 1)] as const));
  let s = '';
  for (let i = 0; i < pos.length - 1; i++) for (const a of pos[i]) for (const b of pos[i + 1]) s += line(a[0], a[1], b[0], b[1]);
  return s + pos.flat().map((p) => dot(p[0], p[1], 'part', 5)).join('');
};
/** Een rij getallen zoals in een modelbestand. */
const nums = (x: number, y: number, rows: string[]): string => rows.map((r, i) => tx(x, y + i * 13, r, 'tiny codetx')).join('');
/** Een chatvenster met een vraag en een antwoord. */
const chat = (x: number, y: number, vraag: string, antwoord: string): string => box(x, y, 104, 84, 'screen') + box(x + 30, y + 8, 68, 20, 'part') + tx(x + 64, y + 22, vraag, 'mid tiny') + box(x + 6, y + 36, 80, 20, 'paper') + tx(x + 46, y + 50, antwoord, 'mid tiny');
const phone = (x: number, y: number): string => '<rect x="' + (x - 20) + '" y="' + (y - 36) + '" width="40" height="72" rx="7" class="part"/><rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="52" rx="3" class="screen"/>';
const check = (x: number, y: number, ok: boolean): string => tx(x, y, ok ? '✓' : '✗', ok ? 'mid ok' : 'mid bad');

export const AI_PADEN_ART: Record<string, Art[]> = {
  /* ---------- AI van binnen ---------- */
  'verhaal-ai-binnen-een-berg-getallen': [
    [['Open je een modelbestand, dan zie je alleen getallen.', 'Open a model file and you only see numbers.'],
      box(20, 8, 200, 104, 'code') + nums(34, 30, ['0.0213  -1.402  0.771  0.0049', '-0.338  0.6610  -0.02  1.2180', '0.9154  -0.117  0.403  -0.886', '-0.051  0.2290  1.077  -0.394', '0.6632  -0.708  0.011  0.5521', '…  …  …  …'])],
    [['Snorharen maken de score voor kat hoger, een slurf maakt hem lager.', 'Whiskers make the score for cat higher, a trunk makes it lower.'],
      dot(40, 40, 'part', 12) + dot(40, 84, 'part', 12) + line(52, 40, 160, 60, 'w hot') + line(52, 84, 160, 64, 'w') + tx(40, 20, L('snorharen', 'whiskers'), 'mid tiny') + tx(40, 112, L('slurf', 'trunk'), 'mid tiny') + tx(106, 40, '+2', 'mid tiny') + tx(106, 94, '−3', 'mid tiny') + dot(176, 62, 'hot', 14) + tx(176, 94, L('kat?', 'cat?'), 'mid tiny')],
    [['Na elk voorbeeld schuiven de getallen een stukje de goede kant op.', 'After every example the numbers shift a little the right way.'],
      line(20, 100, 220, 100) + line(20, 100, 20, 14) + '<path d="M28 24C60 30 70 70 110 78S180 92 216 94" class="sig"/>' + tx(130, 114, L('voorbeelden', 'examples'), 'mid tiny') + tx(64, 22, L('fout', 'error'), 'mid tiny')],
    [['Eén feit zit niet op één plek, maar verspreid over veel getallen.', 'One fact is not in one place, but spread over many numbers.'],
      net(40, 18, [4, 5, 4], 60, 90) + label(2, 2, 76, 18, L('Parijs', 'Paris')) + dot(100, 33, 'hot', 6) + dot(100, 78, 'hot', 6) + dot(160, 54, 'hot', 6) + dot(40, 81, 'hot', 6)],
    [['Van een paar honderd getallen tot honderden miljarden.', 'From a few hundred numbers to hundreds of billions.'],
      box(20, 92, 30, 10, 'part') + tx(35, 114, L('cijfers', 'digits'), 'mid tiny') + box(80, 70, 40, 32, 'part') + tx(100, 114, '2019', 'mid tiny') + box(150, 14, 70, 88, 'hot') + tx(185, 114, L('nu', 'now'), 'mid tiny') + tx(100, 62, L('1,5 mld', '1.5 bn'), 'mid tiny') + tx(185, 60, L('100+ mld', '100+ bn'), 'mid tiny chiptx')],
  ],
  'verhaal-ai-binnen-van-neuron-tot-transformer': [
    [['De perceptron: één neuron dat met één rechte lijn twee groepen scheidt.', 'The perceptron: one neuron that splits two groups with one straight line.'],
      line(20, 104, 220, 104) + line(20, 104, 20, 10) + dot(50, 34, 'part', 5) + dot(70, 50, 'part', 5) + dot(46, 64, 'part', 5) + dot(150, 80, 'hot', 5) + dot(180, 60, 'hot', 5) + dot(196, 90, 'hot', 5) + line(40, 104, 200, 14, 'w hot') + tx(120, 116, '1958', 'mid tiny')],
    [['Met meer lagen en terugrekenen leert een netwerk lastiger patronen.', 'With more layers and backpropagation a network learns harder patterns.'],
      net(40, 12, [3, 4, 4, 2], 50, 88) + arrow(200, 112, 50, 112) + tx(120, 10, '1986', 'mid tiny')],
    [['Een videokaart doet duizenden sommen tegelijk.', 'A graphics card does thousands of sums at once.'],
      box(30, 24, 180, 72, 'board') + Array.from({ length: 24 }, (_, i) => box(42 + (i % 8) * 20, 34 + Math.floor(i / 8) * 18, 14, 12, 'chip')).join('') + tx(120, 114, '2012', 'mid tiny')],
    [['Aandacht: elk woord kijkt naar alle andere woorden.', 'Attention: every word looks at all the other words.'],
      [L('de', 'the'), L('kat', 'cat'), L('zat', 'sat'), L('op', 'on'), L('mat', 'mat')].map((w, i) => label(12 + i * 46, 80, 40, 22, w)).join('') +
      [0, 1, 3, 4].map((i) => '<path d="M' + (32 + i * 46) + ' 78Q' + ((32 + i * 46 + 124) / 2) + ' ' + (20 + Math.abs(i - 2) * 6) + ' 124 78" class="w hot"/>').join('') + tx(120, 14, '2017', 'mid tiny')],
    [['Daarna: steeds groter, en modellen die eerst stappen opschrijven.', 'After that: ever bigger, and models that first write down steps.'],
      box(14, 60, 30, 40, 'part') + box(54, 44, 40, 56, 'part') + box(104, 20, 50, 80, 'hot') + box(170, 16, 56, 88, 'paper') + tx(198, 36, L('stap 1', 'step 1'), 'mid tiny') + tx(198, 56, L('stap 2', 'step 2'), 'mid tiny') + tx(198, 76, L('antwoord', 'answer'), 'mid tiny') + tx(80, 114, L('groter', 'bigger'), 'mid tiny')],
  ],
  'verhaal-ai-binnen-waarom-van-binnen': [
    [['Grote woorden over AI kun je zelf toetsen als je weet hoe het rekent.', 'You can test big claims about AI yourself if you know how it calculates.'],
      label(14, 16, 96, 26, L('het denkt!', 'it thinks!')) + label(130, 16, 96, 26, L('het weet alles!', 'it knows it all!')) + label(72, 50, 96, 26, L('het onthoudt je!', 'it remembers you!')) + '<circle cx="120" cy="96" r="12" class="part"/>' + line(129, 105, 142, 116, 'w')],
    [['Wat na de kennisgrens gebeurde, zit niet in de getallen.', 'What happened after the knowledge cutoff is not in the numbers.'],
      line(16, 60, 224, 60) + box(16, 46, 140, 28, 'part') + tx(86, 64, L('training', 'training'), 'mid tiny') + line(156, 30, 156, 90, 'w hot') + tx(156, 24, L('grens', 'cutoff'), 'mid tiny') + tx(192, 64, '?', 'mid big') + tx(120, 108, L('tijd', 'time'), 'mid tiny')],
    [['Tijdens een gesprek liggen de getallen vast; alleen het venster groeit.', 'During a conversation the numbers are fixed; only the window grows.'],
      box(14, 20, 90, 80, 'chip') + tx(59, 56, L('getallen', 'numbers'), 'mid tiny chiptx') + tx(59, 72, L('vast', 'fixed'), 'mid tiny chiptx') + box(126, 14, 100, 92, 'screen') + label(134, 22, 84, 16, L('jij', 'you'), 'paper') + label(134, 44, 84, 16, L('model', 'model')) + label(134, 66, 84, 16, L('jij', 'you'), 'paper') + label(134, 88, 84, 12, '…', 'part')],
    [['Het model ziet stukjes tekst, geen losse letters.', 'The model sees pieces of text, not separate letters.'],
      label(20, 22, 200, 24, L('aardbeienjam', 'strawberry jam'), 'paper') + label(20, 72, 56, 24, L('aard', 'straw')) + label(84, 72, 56, 24, L('beien', 'berry')) + label(148, 72, 56, 24, L('jam', 'jam')) + arrow(120, 50, 120, 68)],
    [['Een denkmodel schrijft eerst tussenstappen op een kladblok.', 'A reasoning model first writes in-between steps on a scratchpad.'],
      box(20, 10, 130, 100, 'paper') + tx(85, 32, '17 × 6 = ?', 'mid tiny') + tx(85, 52, '10 × 6 = 60', 'mid tiny') + tx(85, 70, '7 × 6 = 42', 'mid tiny') + tx(85, 90, '60 + 42', 'mid tiny') + arrow(156, 60, 180, 60) + label(184, 46, 44, 28, '102', 'hot')],
  ],
  /* ---------- AI bouwen en inzetten ---------- */
  'verhaal-ai-bouwen-hulpjes-overal': [
    [['In veel apps zit een AI-knop die je invoer naar een model stuurt.', 'Many apps have an AI button that sends your input to a model.'],
      phone(50, 60) + label(36, 70, 28, 14, 'AI', 'hot') + arrow(74, 60, 150, 60) + box(156, 32, 70, 56, 'chip') + tx(191, 64, L('model', 'model'), 'mid tiny chiptx')],
    [['Hulpjes schrijven, kijken of regelen iets voor je.', 'Helpers write, look or arrange something for you.'],
      label(8, 40, 70, 40, L('schrijven', 'write')) + label(85, 40, 70, 40, L('kijken', 'look')) + label(162, 40, 70, 40, L('regelen', 'arrange'), 'hot')],
    [['Eén model, met eromheen steeds andere instructies en gereedschap.', 'One model, with different instructions and tools around it each time.'],
      box(92, 42, 56, 36, 'chip') + tx(120, 64, L('model', 'model'), 'mid tiny chiptx') + label(8, 8, 70, 24, L('webwinkel', 'web shop')) + label(162, 8, 70, 24, L('mail', 'email')) + label(8, 88, 70, 24, L('foto', 'photo')) + label(162, 88, 70, 24, L('agenda', 'calendar')) + line(78, 20, 92, 46) + line(162, 20, 148, 46) + line(78, 100, 92, 74) + line(162, 100, 148, 74)],
    [['Verzint een hulpje een regel, dan blijft het bedrijf verantwoordelijk.', 'If a helper makes up a rule, the company is still responsible.'],
      chat(12, 18, L('korting?', 'discount?'), L('ja, 50%!', 'yes, 50%!')) + check(70, 112, false) + box(140, 30, 86, 56, 'paper') + tx(183, 52, L('rechter:', 'tribunal:'), 'mid tiny') + tx(183, 70, L('bedrijf betaalt', 'company pays'), 'mid tiny')],
    [['Een hulpje loont bij veel dezelfde vragen; bij twijfel naar een mens.', 'A helper pays off for many similar questions; when in doubt, to a person.'],
      label(10, 20, 100, 28, L('veel dezelfde', 'many similar')) + check(124, 40, true) + label(10, 64, 100, 28, L('geld, gezondheid', 'money, health')) + arrow(116, 78, 150, 78) + '<circle cx="180" cy="66" r="10" class="part"/><path d="M164 100a16 16 0 0 1 32 0Z" class="part"/>'],
  ],
  'verhaal-ai-bouwen-van-model-tot-hulp': [
    [['Begin bij de klus: wat moet de hulp kunnen, met voorbeeldvragen.', 'Start with the job: what the helper must do, with example questions.'],
      box(40, 8, 160, 104, 'paper') + tx(120, 28, L('de klus', 'the job'), 'mid tiny') + [L('openingstijden?', 'opening hours?'), L('boek verlengen?', 'renew a book?'), L('waar is …?', 'where is …?')].map((s, i) => tx(120, 52 + i * 20, '• ' + s, 'mid tiny')).join('')],
    [['Vaste instructies staan vooraan, vóór het gesprek.', 'Fixed instructions sit at the front, before the conversation.'],
      box(40, 8, 160, 104, 'screen') + label(48, 14, 144, 26, L('instructies', 'instructions'), 'hot') + label(48, 48, 144, 22, L('vraag bezoeker', 'visitor question'), 'paper') + label(48, 78, 144, 22, L('antwoord', 'answer'))],
    [['Eigen pagina\'s opzoeken en gereedschap gebruiken.', 'Looking up own pages and using tools.'],
      box(92, 42, 56, 36, 'chip') + tx(120, 64, L('model', 'model'), 'mid tiny chiptx') + label(8, 14, 74, 30, L('pagina\'s', 'pages'), 'paper') + label(8, 76, 74, 30, L('agenda', 'calendar')) + label(158, 44, 74, 30, L('antwoord', 'answer')) + arrow(82, 30, 92, 50) + arrow(82, 90, 92, 72) + arrow(148, 60, 158, 60)],
    [['Testen met dezelfde vragenlijst, vóór en na elke wijziging.', 'Testing with the same list of questions, before and after every change.'],
      label(14, 20, 90, 24, L('voor: 7 / 10', 'before: 7 / 10')) + label(136, 20, 90, 24, L('na: 9 / 10', 'after: 9 / 10'), 'hot') + arrow(106, 32, 134, 32) + Array.from({ length: 10 }, (_, i) => check(22 + i * 22, 84, i !== 3)).join('')],
    [['Alleen de knoppen die nodig zijn, en eerst vragen bij iets onomkeerbaars.', 'Only the buttons that are needed, and ask first for anything irreversible.'],
      label(10, 16, 100, 26, L('opzoeken', 'look up')) + check(124, 34, true) + label(10, 50, 100, 26, L('verzetten', 'reschedule')) + check(124, 68, true) + label(10, 84, 100, 26, L('geld overmaken', 'send money'), 'paper') + tx(176, 102, L('eerst vragen', 'ask first'), 'mid tiny') + '<path d="M176 36l18 8v14c0 12-8 20-18 24-10-4-18-12-18-24V44Z" class="part"/>'],
  ],
  'verhaal-ai-bouwen-wie-bouwt': [
    [['Een paar labs trainen de grootste modellen, met enorme rekencentra.', 'A few labs train the largest models, in huge data centres.'],
      Array.from({ length: 6 }, (_, i) => box(14 + i * 36, 30, 28, 70, 'chip') + Array.from({ length: 4 }, (_, j) => dot(28 + i * 36, 44 + j * 14, 'hot', 2.5)).join('')).join('') + tx(120, 20, L('rekencentrum', 'data centre'), 'mid tiny')],
    [['Veel bedrijven bouwen hun hulp op het model van een ander.', 'Many companies build their helper on someone else\'s model.'],
      box(80, 80, 80, 30, 'chip') + tx(120, 99, L('model', 'model'), 'mid tiny chiptx') + label(10, 14, 64, 26, L('bank', 'bank')) + label(88, 14, 64, 26, L('winkel', 'shop')) + label(166, 14, 64, 26, L('school', 'school')) + arrow(42, 42, 100, 78) + arrow(120, 42, 120, 78) + arrow(198, 42, 140, 78)],
    [['Een open model kun je downloaden en op je eigen computer draaien.', 'An open model you can download and run on your own computer.'],
      box(10, 30, 80, 56, 'chip') + tx(50, 62, L('open model', 'open model'), 'mid tiny chiptx') + arrow(96, 58, 138, 58) + box(144, 28, 86, 52, 'screen') + box(170, 82, 34, 10, 'part')],
    [['Ook zonder programmeren maak je een eigen hulp met instructies en bestanden.', 'Even without programming you make your own helper with instructions and files.'],
      label(14, 14, 90, 26, L('instructies', 'instructions'), 'paper') + label(14, 48, 90, 26, L('bestanden', 'files'), 'paper') + label(14, 82, 90, 26, L('naam', 'name'), 'paper') + arrow(110, 60, 140, 60) + chat(126 + 10, 18, L('vraag', 'question'), L('antwoord', 'answer'))],
    [['Het ontwerp, de fabriek en de machines vormen een keten met maar een paar schakels.', 'The design, the factory and the machines form a chain with only a few links.'],
      label(6, 44, 66, 32, L('ontwerp', 'design')) + arrow(74, 60, 86, 60) + label(88, 44, 66, 32, L('fabriek', 'factory'), 'chip') + arrow(156, 60, 168, 60) + label(170, 44, 64, 32, L('machine', 'machine')) + tx(38, 96, L('Amerika', 'America'), 'mid tiny') + tx(121, 96, 'Taiwan', 'mid tiny') + tx(202, 96, L('Nederland', 'Netherlands'), 'mid tiny')],
  ],
};
