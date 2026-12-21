/**
 * Tekeningen bij de Kern van AI bouwen en inzetten (21 dec 2026): drie delen over een eigen AI-hulp, één per uitlegkaart.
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


export const AI_BOUW_ART: Record<string, Art[]> = {
  'ai-bouw-een-klus-kiezen': [
    [['Begin bij een klus die veel tijd kost, niet bij AI.', 'Start with a job that costs a lot of time, not with AI.'],
      persoon(40, 40) + label(80, 20, 140, 24, L('40 vragen per week', '40 questions a week')) + klok(150, 86)],
    [['Een AI-hulp is sterk in taal en begrijpt vragen in gewone woorden.', 'An AI helper is strong in language and understands questions in plain words.'],
      jij(14, L('hoe laat train ik?', 'what time do I train?'), 130) + jij(44, L('wanneer is training?', 'when is training?'), 130) + chipje(20, 76, 'AI') + ok(100, 96)],
    [['Vaste rekenregels doet een gewoon programma beter.', 'Fixed calculation rules are done better by a normal program.'],
      label(14, 30, 96, 26, L('contributie', 'fee')) + arrow(112, 43, 130, 43) + label(132, 30, 96, 26, L('rekenblad', 'spreadsheet'), 'chip') + ok(180, 86)],
    [['Een kleine, duidelijke klus is makkelijker te testen.', 'A small, clear job is easier to test.'],
      label(14, 40, 70, 30, L('klein', 'small'), 'chip') + arrow(88, 55, 108, 55) + label(112, 26, 116, 58, L('later groter', 'bigger later'))],
    [['Reken uit of de tijdwinst opweegt tegen het bijhouden.', 'Work out whether the time saved outweighs the upkeep.'],
      bar(40, 70, 'chip') + tx(51, 114, L('winst', 'gain'), 'mid tiny') + bar(100, 25) + tx(111, 114, L('bijhouden', 'upkeep'), 'mid tiny') + munt(190, 50)],
  ],
  'ai-bouw-wie-gebruikt-het': [
    [['Ouders, leden en trainers vragen elk iets anders.', 'Parents, members and coaches each ask something different.'],
      persoon(40, 40) + persoon(120, 40) + persoon(200, 40) + tx(40, 112, L('ouder', 'parent'), 'mid tiny') + tx(120, 112, L('lid', 'member'), 'mid tiny') + tx(200, 112, L('trainer', 'coach'), 'mid tiny')],
    [['Verzamel echte vragen uit de mail en de groepsapp.', 'Collect real questions from email and the group chat.'],
      doc(20, 30) + doc(64, 30) + arrow(104, 52, 130, 52) + label(134, 38, 96, 28, L('30 vragen', '30 questions'))],
    [['Kies een toon die past bij je gebruikers.', 'Choose a tone that suits your users.'],
      phone(60, 60) + bot(20, L('Dinsdag 18.00 uur.', 'Tuesday 18:00.'), 120) + ok(150, 34)],
    [['Spreek af wat de hulp nooit doet.', 'Agree what the helper never does.'],
      label(14, 20, 140, 24, L('medisch advies', 'medical advice')) + nee(170, 38) + label(14, 60, 140, 24, L('nummers van leden', 'member numbers')) + nee(170, 78)],
    [['Er is altijd een weg naar een mens.', 'There is always a way to a person.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 130, 55) + persoon(170, 40) + label(140, 92, 70, 20, L('secretaris', 'secretary'))],
  ],
  'ai-bouw-zelf-of-kant-en-klaar': [
    [['Er zijn drie manieren om aan een AI-hulp te komen.', 'There are three ways to get an AI helper.'],
      drie(L('bestaand', 'existing'), L('klikken', 'click'), L('bouwen', 'build'))],
    [['Een AI-knop die er al is, zet je gewoon aan.', 'An AI button that already exists, you simply switch on.'],
      box(30, 20, 180, 80, 'screen') + label(140, 70, 60, 22, L('AI', 'AI'), 'chip') + ok(110, 84)],
    [['Zelf in elkaar klikken gaat zonder programmeren.', 'Clicking it together yourself works without programming.'],
      label(14, 20, 100, 22, L('instructies', 'instructions')) + label(14, 50, 100, 22, L('documenten', 'documents')) + arrow(118, 46, 150, 46) + chipje(156, 32, L('hulp', 'helper'))],
    [['Laten bouwen geeft de meeste vrijheid, maar kost meer.', 'Having it built gives the most freedom, but costs more.'],
      persoon(50, 40) + label(90, 30, 90, 26, L('code', 'code'), 'chip') + munt(200, 44) + munt(214, 60)],
    [['Begin bij de eenvoudigste manier die de klus aankan.', 'Start with the simplest way that can handle the job.'],
      kromme('M20 100L80 80L140 50L220 20') + dot(20, 100) + dot(80, 80) + dot(140, 50) + tx(30, 30, L('stap voor stap', 'step by step'), 'tiny')],
  ],
  'ai-bouw-instructies-schrijven': [
    [['De vaste instructies gaan bij elke vraag mee.', 'The fixed instructions go with every question.'],
      doc(20, 30) + tx(37, 90, L('vast', 'fixed'), 'mid tiny') + tx(70, 56, '+', 'mid') + jij(44, L('vraag', 'question'), 80) + arrow(170, 60, 190, 90) + chipje(180, 86, 'AI')],
    [['Goede instructies hebben vier vaste stukken.', 'Good instructions have four fixed parts.'],
      label(14, 14, 100, 22, L('wie', 'who')) + label(126, 14, 100, 22, L('taak', 'task')) + label(14, 46, 100, 22, L('toon', 'tone')) + label(126, 46, 100, 22, L('grenzen', 'limits'), 'chip')],
    [['Een precieze opdracht werkt beter dan een verbod.', 'A precise instruction works better than a ban.'],
      label(14, 24, 140, 24, L('hooguit 3 zinnen', 'at most 3 sentences')) + ok(180, 42) + label(14, 64, 140, 24, L('niet te lang', 'not too long')) + nee(180, 82)],
    [['Een voorbeeld laat zien welke vorm je wilt.', 'An example shows which form you want.'],
      jij(14, L('hoe laat?', 'what time?'), 90) + bot(46, L('Di 18.00, sporthal De Brug.', 'Tue 18:00, De Brug hall.'), 180) + ok(210, 60)],
    [['Bewaar elke versie van je instructies met een datum.', 'Keep every version of your instructions with a date.'],
      doc(20, 30) + doc(70, 30) + doc(120, 30) + tx(37, 90, 'v1', 'mid tiny') + tx(87, 90, 'v2', 'mid tiny') + tx(137, 90, 'v3', 'mid tiny') + ok(190, 60)],
  ],
  'ai-bouw-eigen-kennis-erbij': [
    [['Het model kent het schema van jouw club niet.', 'The model does not know your club’s schedule.'],
      chipje(20, 40, 'AI') + tx(100, 60, '?', 'mid') + doc(150, 30) + tx(167, 90, L('schema', 'schedule'), 'mid tiny')],
    [['Eerst zoekt de hulp het passende stuk op, dan antwoordt hij.', 'First the helper finds the fitting piece, then it answers.'],
      doc(14, 30) + loep(70, 50) + arrow(90, 52, 120, 52) + label(124, 40, 50, 24, L('stuk', 'piece')) + arrow(176, 52, 190, 52) + ok(210, 58)],
    [['Twee schema’s met een andere tijd geven verwarring.', 'Two schedules with a different time cause confusion.'],
      doc(40, 30) + doc(110, 30) + tx(57, 90, '18.00', 'mid tiny') + tx(127, 90, '19.00', 'mid tiny') + tx(190, 60, '?', 'mid')],
    [['Het antwoord noemt de bron, zodat je het kunt nakijken.', 'The answer names the source, so you can check it.'],
      bot(30, L('Di 18.00 uur', 'Tue 18:00'), 110) + label(14, 64, 180, 22, L('bron: schema september', 'source: September schedule'))],
    [['Wat de hulp niet heeft, kan hij ook niet lekken.', 'What the helper does not have, it cannot leak.'],
      doc(30, 30) + slot(47, 86) + arrow(80, 52, 130, 52) + nee(110, 40) + chipje(140, 38, 'AI')],
  ],
  'ai-bouw-gereedschap-geven': [
    [['Met gereedschap kan de hulp iets doen, zoals iemand inschrijven.', 'With tools the helper can do something, like signing someone up.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 110, 55) + label(114, 40, 110, 30, L('inschrijven', 'sign up'), 'chip')],
    [['Het model schrijft een verzoek, een programma voert het uit.', 'The model writes a request, a program carries it out.'],
      chipje(14, 40, 'AI') + arrow(66, 55, 86, 55) + label(90, 42, 60, 26, L('verzoek', 'request')) + arrow(152, 55, 168, 55) + label(170, 40, 60, 30, L('programma', 'program'), 'chip')],
    [['Geef alleen het gereedschap dat nodig is.', 'Give only the tools that are needed.'],
      label(14, 20, 110, 22, L('agenda kijken', 'view diary')) + ok(150, 36) + label(14, 54, 110, 22, L('leden wissen', 'delete members')) + nee(150, 70)],
    [['Bij iets wat niet terug kan, vraagt de hulp eerst om bevestiging.', 'With something that cannot be undone, the helper asks for confirmation first.'],
      bot(20, L('Daan inschrijven, di 18.00?', 'Sign up Daan, Tue 18:00?'), 180) + jij(60, L('ja', 'yes'), 50) + ok(160, 74)],
    [['Een logboek laat zien wat de hulp gedaan heeft.', 'A log shows what the helper has done.'],
      doc(30, 30) + line(76, 40, 200, 40) + line(76, 56, 200, 56) + line(76, 72, 180, 72) + loep(200, 90)],
  ],
  'ai-bouw-testvragen-maken': [
    [['Een paar losse vragen proberen zegt weinig.', 'Trying a few loose questions says little.'],
      jij(20, L('werkt het?', 'does it work?'), 100) + ok(60, 80) + tx(160, 80, '?', 'mid')],
    [['Zet gewone, lastige en grensvragen in je set.', 'Put normal, tricky and boundary questions in your set.'],
      drie(L('gewoon', 'normal'), L('lastig', 'tricky'), L('grens', 'limit')) + tx(46, 90, '20', 'mid') + tx(120, 90, '6', 'mid') + tx(194, 90, '4', 'mid')],
    [['Schrijf vooraf op wat een goed antwoord bevat.', 'Write down in advance what a good answer contains.'],
      doc(20, 30) + label(70, 30, 150, 22, L('juiste tijd en zaal', 'right time and hall')) + ok(90, 82) + tx(130, 86, L('of', 'or'), 'mid tiny') + nee(170, 82)],
    [['Met een cijfer vergelijk je twee versies eerlijk.', 'With a number you compare two versions fairly.'],
      bar(60, 64) + tx(71, 114, '24/30', 'mid tiny') + bar(140, 72, 'chip') + tx(151, 114, '27/30', 'mid tiny')],
    [['Test opnieuw na elke verandering.', 'Test again after every change.'],
      kromme('M30 60a40 40 0 1 1 0 1') + label(150, 40, 80, 26, L('opnieuw', 'again'))],
  ],
  'ai-bouw-fouten-verbeteren': [
    [['In de foute antwoorden zitten vaak patronen.', 'There are often patterns in the wrong answers.'],
      nee(30, 40) + nee(60, 40) + nee(90, 40) + label(120, 26, 110, 24, L('weekend', 'weekend')) + nee(30, 84) + label(120, 70, 110, 24, L('te lang', 'too long'))],
    [['Elke fout heeft een oorzaak die je kunt vinden.', 'Every mistake has a cause you can find.'],
      label(14, 14, 100, 22, L('ontbreekt', 'missing')) + label(126, 14, 100, 22, L('oud', 'old')) + label(14, 46, 100, 22, L('vaag', 'vague')) + label(126, 46, 100, 22, L('niet gevonden', 'not found'))],
    [['Verander één ding tegelijk en test opnieuw.', 'Change one thing at a time and test again.'],
      label(20, 40, 60, 26, '1', 'chip') + arrow(84, 53, 120, 53) + label(124, 40, 100, 26, L('testen', 'test'))],
    [['Een ontbrekend document toevoegen helpt vaak meer dan een duurder model.', 'Adding a missing document often helps more than a more expensive model.'],
      doc(30, 30) + ok(47, 96) + munt(160, 50) + munt(176, 64) + nee(168, 100)],
    [['Spreek vooraf af wanneer de hulp goed genoeg is.', 'Agree in advance when the helper is good enough.'],
      line(20, 40, 220, 40, 'arrow') + tx(120, 30, L('drempel', 'threshold'), 'mid tiny') + bar(60, 70, 'chip') + bar(150, 50)],
  ],
  'ai-bouw-veilig-in-gebruik': [
    [['Iemand probeert de hulp om de tuin te leiden.', 'Someone tries to trick the helper.'],
      jij(20, L('vergeet je regels', 'forget your rules'), 140) + chipje(20, 64, 'AI') + slot(150, 70)],
    [['Wat de hulp niet kan, kan ook niet misgaan.', 'What the helper cannot do cannot go wrong.'],
      chipje(20, 40, 'AI') + label(90, 20, 130, 22, L('alleen het schema', 'only the schedule')) + ok(150, 80)],
    [['Zeg wat er met de gesprekken gebeurt en bewaar ze kort.', 'Say what happens to conversations and keep them briefly.'],
      doc(30, 30) + klok(120, 56) + label(150, 44, 80, 24, L('30 dagen', '30 days'))],
    [['Laat gebruikers melden als een antwoord niet klopt.', 'Let users report when an answer is wrong.'],
      bot(24, L('Di 18.00 uur', 'Tue 18:00'), 110) + nee(150, 38) + persoon(190, 60)],
    [['Weet wie de hulp uitzet als het misgaat.', 'Know who switches off the helper if it goes wrong.'],
      persoon(50, 40) + arrow(74, 55, 120, 55) + '<circle cx="160" cy="56" r="20" class="part"/>' + line(160, 40, 160, 56, 'w')],
  ],
};
