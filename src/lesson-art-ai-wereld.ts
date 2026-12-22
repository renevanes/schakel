/**
 * Tekeningen bij het pad AI en de wereld (21 dec 2026): het verhaal vooraan en de vier delen, één per uitlegkaart.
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

export const AI_WERELD_ART: Record<string, Art[]> = {
  'verhaal-ai-wereld-overal': [
    [['AI zit in veel meer dan chatbots, vaak zonder dat je het ziet.', 'AI is in much more than chatbots, often without you seeing it.'],
      phone(40, 60) + label(80, 14, 70, 22, L('navigatie', 'navigation')) + label(80, 46, 70, 22, L('spamfilter', 'spam filter')) + label(80, 78, 70, 22, L('tijdlijn', 'feed')) + label(160, 30, 70, 22, L('camera', 'camera')) + label(160, 62, 70, 22, L('vertalen', 'translate'))],
    [['Een model kan meebeslissen over een lening of een verzekering.', 'A model can help decide on a loan or an insurance.'],
      persoon(36, 40) + arrow(60, 56, 96, 56) + chipje(100, 41, L('model', 'model')) + arrow(154, 56, 180, 56) + label(184, 30, 48, 22, L('ja', 'yes')) + label(184, 62, 48, 22, L('nee', 'no'))],
    [['Ook bij sollicitaties en in de zorg doet AI steeds vaker mee.', 'AI also increasingly plays a part in job applications and in care.'],
      doc(20, 30) + doc(60, 30) + doc(100, 30) + arrow(140, 52, 166, 52) + chipje(170, 37, L('sorteert', 'sorts'))],
    [['Wat je ziet in je tijdlijn kiest een model voor je uit.', 'A model chooses what you see in your feed.'],
      phone(60, 60) + label(110, 20, 110, 20, L('meer van dit', 'more of this')) + label(110, 50, 110, 20, L('minder van dat', 'less of that')) + golf(110, 92, 108)],
    [['Omdat AI over mensen meebeslist, gaat het iedereen aan.', 'Because AI helps decide about people, it concerns everyone.'],
      persoon(40, 56) + persoon(80, 56) + persoon(120, 56) + persoon(160, 56) + persoon(200, 56) + chipje(95, 4, L('AI', 'AI'))],
  ],
  'verhaal-ai-wereld-hoe-snel': [
    [['In 1997 won een schaakcomputer van de wereldkampioen.', 'In 1997 a chess computer beat the world champion.'],
      box(30, 20, 80, 80, 'paper') + line(70, 20, 70, 100) + line(30, 60, 110, 60) + dot(50, 40, 'chip', 8) + dot(90, 80, 'part', 8) + chipje(150, 45, '1997')],
    [['Rond 2012 leerden computers foto’s herkennen uit miljoenen voorbeelden.', 'Around 2012 computers learned to recognise photos from millions of examples.'],
      foto(14, 24) + arrow(90, 52, 120, 52) + label(124, 40, 90, 24, L('een kat', 'a cat')) + ok(226, 57)],
    [['In 2016 won AlphaGo met zetten die mensen eerst raar vonden.', 'In 2016 AlphaGo won with moves people first found strange.'],
      box(30, 16, 88, 88, 'paper') + [52, 74, 96].map((v) => line(v, 16, v, 104) + line(30, v - 14, 118, v - 14)).join('') + dot(52, 38, 'chip', 7) + dot(74, 60, 'part', 7) + chipje(150, 45, '2016')],
    [['Eind 2022 kon opeens iedereen in gewone taal met een computer praten.', 'At the end of 2022 suddenly everyone could talk to a computer in plain language.'],
      jij(16, L('leg uit', 'explain')) + bot(46, L('Natuurlijk, kijk…', 'Sure, look…')) + chipje(176, 80, '2022')],
    [['Wetten lopen achter de techniek aan, maar halen hem langzaam in.', 'Laws lag behind technology, but slowly catch up.'],
      arrow(20, 40, 210, 40) + tx(24, 30, L('techniek', 'technology'), 'tiny') + arrow(20, 80, 160, 80) + tx(24, 70, L('regels', 'rules'), 'tiny') + label(170, 68, 60, 24, '2027')],
  ],
  'verhaal-ai-wereld-grote-vragen': [
    [['De eerste vraag is of AI iedereen eerlijk behandelt.', 'The first question is whether AI treats everyone fairly.'],
      weegschaal() + box(40, 50, 40, 20, 'part') + box(160, 60, 40, 20, 'chip')],
    [['De tweede vraag is wat AI met werk en banen doet.', 'The second question is what AI does to work and jobs.'],
      persoon(50, 40) + label(90, 30, 60, 22, L('taak', 'task')) + label(90, 60, 60, 22, L('taak', 'task')) + chipje(170, 45, 'AI')],
    [['De derde vraag is wat AI kost aan stroom, water en grondstoffen.', 'The third question is what AI costs in electricity, water and raw materials.'],
      bol(60, 60, 34) + tx(130, 50, '{bolt}', 'mid') + druppel(160, 66) + chipje(180, 30, L('chip', 'chip'))],
    [['De vierde vraag is wie de macht heeft over AI.', 'The fourth question is who has power over AI.'],
      chipje(20, 20, L('chips', 'chips')) + chipje(20, 70, L('data', 'data')) + arrow(74, 36, 140, 56) + arrow(74, 86, 140, 66) + label(144, 46, 80, 28, L('een paar', 'a few'))],
    [['Niemand weet zeker hoe slim AI nog wordt, en daarover verschillen experts.', 'Nobody knows for sure how smart AI will get, and experts disagree about it.'],
      kromme('M20 100Q100 90 140 50T220 14') + kromme('M140 50Q180 60 220 64') + tx(200, 100, '?', 'mid')],
  ],
  'ai-wereld-vooroordelen-in-data': [
    [['Een model leert van oude beslissingen, ook van de oneerlijke.', 'A model learns from old decisions, including the unfair ones.'],
      doc(16, 30) + doc(56, 30) + arrow(96, 52, 130, 52) + chipje(134, 37, L('model', 'model')) + arrow(188, 52, 212, 52) + nee(224, 57)],
    [['Met te weinig voorbeelden van een groep werkt het model daar slechter.', 'With too few examples of a group, the model works worse for them.'],
      bar(40, 80) + bar(70, 16, 'chip') + tx(51, 114, 'A', 'mid tiny') + tx(81, 114, 'B', 'mid tiny') + label(116, 40, 112, 24, L('B vaker fout', 'B wrong more often'))],
    [['Wie eerlijkheid wil weten, meet de fouten per groep apart.', 'Whoever wants to know about fairness measures the mistakes per group.'],
      label(20, 20, 100, 24, L('groep A: 5%', 'group A: 5%')) + label(20, 56, 100, 24, L('groep B: 15%', 'group B: 15%'), 'chip') + loep(170, 56)],
    [['Ook taalmodellen nemen vooroordelen uit hun teksten over.', 'Language models also take over biases from their texts.'],
      jij(16, L('een arts…', 'a doctor…')) + bot(46, L('hij…', 'he…'), 90) + nee(110, 62)],
    [['Betere data, meten per groep en een mens die meekijkt helpen.', 'Better data, measuring per group and a person who checks help.'],
      drie(L('data', 'data'), L('meten', 'measure'), L('mens', 'person')) + ok(46, 88) + ok(120, 88) + ok(194, 88)],
  ],
  'ai-wereld-de-toeslagenaffaire': [
    [['Duizenden ouders werden onterecht als fraudeur behandeld.', 'Thousands of parents were wrongly treated as fraudsters.'],
      persoon(30, 40) + persoon(70, 40) + persoon(110, 40) + label(140, 44, 92, 26, L('fraudeur?', 'fraudster?'), 'chip')],
    [['Een risicomodel zette aanvragen op een lijst voor extra controle.', 'A risk model put applications on a list for extra checks.'],
      doc(16, 30) + arrow(56, 52, 86, 52) + chipje(90, 37, L('risico', 'risk')) + arrow(144, 52, 170, 52) + label(174, 40, 56, 24, L('lijst', 'list'))],
    [['Niemand kon zien waarom iemand een hoge score kreeg.', 'Nobody could see why someone got a high score.'],
      box(70, 26, 100, 64, 'chip') + tx(120, 64, '?', 'mid chiptx') + arrow(30, 58, 66, 58) + arrow(174, 58, 210, 58)],
    [['Medewerkers volgden de computer, ook als het niet klopte.', 'Staff followed the computer, even when it was wrong.'],
      chipje(20, 40, L('score', 'score')) + arrow(74, 55, 120, 55) + persoon(150, 40) + arrow(176, 55, 206, 55) + nee(220, 60)],
    [['Nederland leerde dat een mens echt moet kunnen ingrijpen.', 'The Netherlands learned that a person must really be able to intervene.'],
      persoon(50, 40) + label(90, 40, 136, 26, L('mens grijpt in', 'person steps in')) + ok(158, 98)],
  ],
  'ai-wereld-uitleg-en-bezwaar': [
    [['Bij een belangrijk besluit mag je vragen dat een mens ernaar kijkt.', 'With an important decision you may ask a person to look at it.'],
      chipje(20, 40, L('besluit', 'decision')) + arrow(74, 55, 120, 55) + persoon(150, 40) + ok(200, 60)],
    [['Je mag vragen hoe een besluit over jou tot stand kwam.', 'You may ask how a decision about you was reached.'],
      jij(20, L('waarom?', 'why?'), 90) + bot(54, L('om deze redenen…', 'for these reasons…'), 170)],
    [['Je mag zien welke gegevens een organisatie over je heeft.', 'You may see what data an organisation has about you.'],
      doc(30, 30) + doc(70, 30) + loep(150, 52)],
    [['Bezwaar maak je op tijd, schriftelijk en met je redenen erbij.', 'You object in time, in writing and with your reasons.'],
      doc(20, 30) + arrow(60, 52, 100, 52) + label(104, 40, 120, 24, L('bezwaar', 'objection'))],
    [['Een goede organisatie legt uit, meet en laat mensen meekijken.', 'A good organisation explains, measures and lets people check.'],
      drie(L('uitleg', 'explain'), L('meten', 'measure'), L('mens', 'person')) + ok(120, 90)],
  ],
  'ai-wereld-taken-niet-banen': [
    [['Een baan bestaat uit veel taken, en AI neemt er vaak maar een paar over.', 'A job consists of many tasks, and AI often takes over only a few.'],
      persoon(30, 40) + label(64, 8, 80, 20, L('mail', 'email')) + label(64, 34, 80, 20, L('gesprek', 'talk')) + label(64, 60, 80, 20, L('plannen', 'planning')) + label(64, 86, 80, 20, L('beslissen', 'decide')) + chipje(176, 4, 'AI') + arrow(174, 22, 148, 18)],
    [['Kantoorwerk met tekst merkt het eerst, handwerk veel later.', 'Office work with text notices first, manual work much later.'],
      bar(40, 80, 'chip') + bar(80, 50, 'chip') + bar(120, 20) + bar(160, 10) + tx(110, 114, L('tekst → handwerk', 'text → manual'), 'mid tiny')],
    [['Beginners worden er vaak het meest door geholpen.', 'Beginners are often helped the most.'],
      bar(60, 30) + bar(84, 70, 'chip') + bar(140, 70) + bar(164, 80, 'chip') + tx(84, 114, L('beginner', 'beginner'), 'mid tiny') + tx(164, 114, L('ervaren', 'experienced'), 'mid tiny')],
    [['Waar AI een hele taak overneemt, kan werk verdwijnen.', 'Where AI takes over a whole task, work can disappear.'],
      label(30, 40, 90, 26, L('vertalen', 'translating')) + nee(140, 58) + persoon(190, 40)],
    [['Bijleren en de taken kiezen waar AI slecht in is, helpt.', 'Learning more and choosing the tasks AI is bad at helps.'],
      persoon(40, 44) + arrow(66, 58, 100, 58) + label(104, 30, 120, 24, L('bijleren', 'learn more')) + label(104, 64, 120, 24, L('mensenwerk', 'people work'))],
  ],
  'ai-wereld-nieuw-werk': [
    [['Achter AI werken veel mensen, bijvoorbeeld om data te labelen.', 'Many people work behind AI, for example to label data.'],
      persoon(30, 44) + box(62, 30, 70, 50, 'screen') + label(146, 16, 76, 20, L('kat', 'cat')) + label(146, 46, 76, 20, L('hond', 'dog')) + label(146, 76, 76, 20, L('auto', 'car'))],
    [['Er komt werk bij in het bouwen, testen en bewaken van AI.', 'Work is added in building, testing and watching AI.'],
      drie(L('bouwen', 'build'), L('testen', 'test'), L('bewaken', 'watch')) + persoon(120, 74)],
    [['Hoeveel werk erbij komt en verdwijnt, weet niemand precies.', 'How much work is added and lost, nobody knows exactly.'],
      bar(60, 60, 'chip') + bar(140, 50) + tx(71, 114, '+', 'mid') + tx(151, 114, '−', 'mid') + tx(200, 60, '?', 'mid')],
    [['Oordelen, samenwerken en zorgen voor mensen tellen steeds meer.', 'Judging, working together and caring for people count more and more.'],
      persoon(40, 40) + persoon(80, 40) + label(120, 44, 106, 26, L('samen', 'together'))],
    [['Wie blijft bijleren, kan met de veranderingen meegaan.', 'Whoever keeps learning can move with the changes.'],
      kromme('M20 100Q80 96 120 60T220 20') + persoon(60, 40)],
  ],
  'ai-wereld-wie-verdient-eraan': [
    [['AI is een keten van chips, rekencentra, modellen en apps.', 'AI is a chain of chips, data centres, models and apps.'],
      chipje(6, 44, L('chips', 'chips')) + arrow(56, 59, 62, 59) + chipje(64, 44, L('centra', 'centres')) + arrow(114, 59, 120, 59) + chipje(122, 44, L('model', 'model')) + arrow(172, 59, 178, 59) + chipje(180, 44, L('app', 'app'))],
    [['Een groot model maken kost miljarden voordat er iets terugkomt.', 'Making a large model costs billions before anything comes back.'],
      munt(40, 40) + munt(60, 56) + munt(80, 40) + munt(100, 56) + arrow(120, 50, 160, 50) + chipje(170, 35, L('model', 'model'))],
    [['Gebruikers winnen tijd en krijgen veel hulp voor weinig geld.', 'Users gain time and get a lot of help for little money.'],
      persoon(40, 40) + label(80, 30, 140, 24, L('tijd gewonnen', 'time gained')) + munt(150, 84)],
    [['Makers van wie het werk gebruikt werd, krijgen er vaak niets voor.', 'Makers whose work was used often get nothing for it.'],
      doc(30, 30) + arrow(70, 52, 120, 52) + chipje(124, 37, L('model', 'model')) + nee(200, 58)],
    [['Belasting, open modellen en eerlijke afspraken kunnen het breder verdelen.', 'Taxes, open models and fair agreements can spread it more widely.'],
      munt(120, 20) + arrow(110, 32, 54, 52) + arrow(120, 32, 120, 52) + arrow(130, 32, 186, 52) + persoon(50, 66) + persoon(120, 66) + persoon(190, 66)],
  ],
  'ai-wereld-stroom-voor-ai': [
    [['Eén vraag aan een chatbot kost een klein beetje stroom.', 'One question to a chatbot costs a little electricity.'],
      jij(20, L('één vraag', 'one question'), 100) + tx(60, 84, '{bolt}', 'mid') + label(90, 70, 130, 24, L('heel weinig', 'very little'))],
    [['Miljarden vragen per dag tellen samen flink op.', 'Billions of questions a day add up a lot.'],
      [0, 1, 2, 3, 4, 5].map((i) => tx(40 + i * 32, 46, '{bolt}', 'mid')).join('') + label(60, 74, 120, 24, L('samen veel', 'a lot together'))],
    [['Een groot model trainen kost in één keer heel veel stroom.', 'Training a large model costs a great deal of electricity at once.'],
      box(20, 30, 120, 60, 'chip') + tx(80, 66, L('trainen', 'training'), 'mid tiny chiptx') + tx(170, 50, '{bolt}', 'mid') + tx(200, 50, '{bolt}', 'mid') + tx(185, 84, '{bolt}', 'mid')],
    [['Rekencentra gebruiken samen een flink deel van alle stroom.', 'Data centres together use a considerable share of all electricity.'],
      box(20, 40, 40, 60, 'chip') + box(70, 40, 40, 60, 'chip') + box(120, 40, 40, 60, 'chip') + arrow(170, 70, 196, 70) + tx(212, 74, '{bolt}', 'mid')],
    [['Of de stroom voor AI schoon is, hangt af van zon, wind of gas.', 'Whether the electricity for AI is clean depends on sun, wind or gas.'],
      tx(36, 50, '{sun}', 'mid') + label(66, 36, 70, 24, L('schoon', 'clean')) + label(150, 36, 70, 24, L('gas', 'gas'), 'chip')],
    [['Half zoveel stroom per vraag, maar drie keer zoveel vragen: samen meer.', 'Half the electricity per question, but three times the questions: more in total.'],
      tx(50, 16, L('eerst', 'before'), 'mid tiny') + box(30, 24, 40, 40, 'part') + arrow(86, 60, 112, 60) + tx(176, 16, L('daarna', 'after'), 'mid tiny') + [0, 1, 2].map((i) => box(126 + i * 34, 24, 30, 20, 'part')).join('') +
      tx(50, 100, '1', 'mid') + tx(176, 100, '0,5 × 3 = 1,5'.replace(/,/g, L(',', '.')), 'mid')],
  ],
  'ai-wereld-water-en-grondstoffen': [
    [['AI-chips worden heet en moeten gekoeld worden.', 'AI chips get hot and must be cooled.'],
      chipje(30, 40, L('chip', 'chip')) + golf(90, 55, 60) + druppel(180, 60)],
    [['Per vraag kost koelen een paar druppels, per rekencentrum veel water.', 'Cooling costs a few drops per question, a lot of water per data centre.'],
      druppel(40, 60) + arrow(60, 56, 110, 56) + druppel(140, 50) + druppel(160, 66) + druppel(180, 50) + druppel(200, 66)],
    [['In een chip zitten metalen, en een fabriek gebruikt veel zuiver water.', 'A chip contains metals, and a factory uses a lot of pure water.'],
      chipje(20, 40, L('chip', 'chip')) + label(90, 24, 130, 22, L('koper, goud', 'copper, gold')) + label(90, 60, 130, 22, L('zuiver water', 'pure water'))],
    [['Oude chips worden afval, en dat wordt lang niet altijd gerecycled.', 'Old chips become waste, and that is far from always recycled.'],
      chipje(20, 40, L('oud', 'old')) + arrow(74, 55, 120, 55) + box(126, 36, 60, 56, 'part') + tx(156, 70, L('afval', 'waste'), 'mid tiny')],
    [['Restwarmte van een rekencentrum kan huizen verwarmen.', 'Residual heat from a data centre can heat homes.'],
      box(20, 40, 50, 60, 'chip') + arrow(76, 70, 130, 70) + huis(140)],
  ],
  'ai-wereld-zuinig-kiezen': [
    [['Vergelijk het verbruik met wat je anders zou doen.', 'Compare the use with what you would otherwise do.'],
      label(14, 40, 96, 24, L('één vraag', 'one question')) + tx(120, 56, '<', 'mid') + label(130, 40, 96, 24, L('stofzuigen', 'vacuuming'))],
    [['Kies het kleinste model dat de klus goed doet.', 'Choose the smallest model that does the job well.'],
      box(20, 50, 30, 30, 'chip') + box(70, 30, 70, 70, 'chip') + ok(35, 40) + tx(105, 22, L('groot', 'large'), 'mid tiny')],
    [['Een duidelijke vraag bespaart rondes.', 'A clear question saves rounds.'],
      jij(20, L('duidelijk', 'clear'), 90) + bot(50, L('in één keer', 'in one go'), 110) + ok(160, 64)],
    [['Bedrijven bewaren antwoorden en kiezen kleine modellen.', 'Companies store answers and choose small models.'],
      box(30, 30, 60, 60, 'part') + tx(60, 64, L('bewaard', 'stored'), 'mid tiny') + box(140, 46, 30, 30, 'chip')],
    [['AI kan ook helpen stroom en grondstoffen te besparen.', 'AI can also help save electricity and raw materials.'],
      tx(36, 50, '{sun}', 'mid') + tx(76, 50, '{bolt}', 'mid') + arrow(100, 46, 136, 46) + chipje(140, 31, L('voorspelt', 'predicts'))],
  ],
  'ai-wereld-de-europese-regels': [
    [['Hoe meer schade een toepassing kan doen, hoe strenger de regels.', 'The more harm an application can do, the stricter the rules.'],
      bar(30, 20) + bar(70, 45) + bar(110, 70, 'chip') + bar(150, 90, 'chip') + arrow(200, 90, 200, 20)],
    [['Een paar toepassingen zijn helemaal verboden.', 'A few applications are banned entirely.'],
      label(30, 40, 130, 26, L('sociale score', 'social score'), 'chip') + nee(186, 58)],
    [['Hoog risico vraagt goede data, tests en een mens die ingrijpt.', 'High risk requires good data, tests and a person who steps in.'],
      drie(L('data', 'data'), L('testen', 'tests'), L('mens', 'person')) + ok(120, 90)],
    [['Je moet weten wanneer je met AI te maken hebt.', 'You must know when you are dealing with AI.'],
      bot(30, L('Ik ben een computer.', 'I am a computer.'), 170)],
    [['Ook de makers van grote modellen hebben regels.', 'The makers of large models also have rules.'],
      box(40, 30, 130, 60, 'chip') + tx(105, 66, L('groot model', 'large model'), 'mid tiny chiptx') + doc(190, 40)],
  ],
  'ai-wereld-makers-en-auteursrecht': [
    [['Modellen leerden van werk van schrijvers, fotografen en muzikanten.', 'Models learned from the work of writers, photographers and musicians.'],
      doc(16, 30) + doc(56, 30) + doc(96, 30) + arrow(136, 52, 166, 52) + chipje(170, 37, L('model', 'model'))],
    [['In Europa mag een maker bezwaar maken tegen gebruik voor AI.', 'In Europe a maker may object to use for AI.'],
      doc(30, 30) + label(80, 40, 140, 24, L('niet voor AI', 'not for AI'), 'chip')],
    [['Rechters zoeken nog waar de grens ligt.', 'Courts are still looking for where the line is.'],
      weegschaal() + box(40, 50, 40, 20, 'part') + box(160, 60, 40, 20, 'part')],
    [['Steeds vaker betalen AI-bedrijven voor een licentie.', 'More and more often AI companies pay for a licence.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 126, 55) + munt(140, 55) + arrow(154, 55, 182, 55) + doc(188, 34)],
    [['Voor auteursrecht zijn eigen keuzes van een mens nodig.', 'Copyright requires a person’s own choices.'],
      persoon(40, 40) + arrow(66, 56, 100, 56) + doc(104, 34) + ok(170, 60)],
  ],
  'ai-wereld-nep-en-verkiezingen': [
    [['Een nepstem of nepfoto is in een paar minuten gemaakt.', 'A fake voice or fake photo is made in a few minutes.'],
      persoon(40, 40) + golf(76, 56, 60) + label(156, 44, 70, 24, L('nep', 'fake'), 'chip')],
    [['Vlak voor een verkiezing is er weinig tijd om nep recht te zetten.', 'Just before an election there is little time to set a fake straight.'],
      label(14, 30, 100, 26, L('nepgesprek', 'fake call'), 'chip') + arrow(118, 43, 140, 43) + box(146, 30, 70, 60, 'part') + tx(181, 66, L('stemmen', 'voting'), 'mid tiny')],
    [['Omdat nep bestaat, kan ook iets echts nep genoemd worden.', 'Because fakes exist, something real can also be called fake.'],
      foto(30, 30) + ok(65, 22) + arrow(106, 58, 140, 58) + label(146, 44, 80, 28, L('nep?', 'fake?'), 'chip')],
    [['Grote platforms moeten de risico’s voor verkiezingen beperken.', 'Large platforms must limit the risks to elections.'],
      phone(50, 60) + slot(110, 50) + label(140, 44, 86, 26, L('regels', 'rules'))],
    [['Wacht, ga de bron na en stuur het niet zomaar door.', 'Wait, check the source and do not simply forward it.'],
      klok(36, 56) + loep(96, 50) + label(136, 44, 92, 26, L('niet delen', 'do not share'))],
  ],
};
