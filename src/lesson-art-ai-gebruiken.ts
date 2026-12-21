/**
 * Tekeningen bij het pad AI goed gebruiken (21 dec 2026): het verhaal vooraan en de vier delen, één per uitlegkaart.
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

export const AI_GEBRUIKEN_ART: Record<string, Art[]> = {
  /* ---------- Verhaal ---------- */
  'verhaal-ai-gebruiken-waar-het-goed-in-is': [
    [['Je typt een vraag en een paar tellen later staat er een antwoord.', 'You type a question and a few seconds later there is an answer.'],
      jij(14, L('leg deze brief uit', 'explain this letter')) + bot(44, L('De brief gaat over…', 'The letter is about…')) + bot(70, L('Je moet vóór 1 mei…', 'You must before 1 May…'))],
    [['Bij schrijfwerk zie je zelf meteen of het goed is.', 'With writing you see straight away whether it is good.'],
      label(10, 20, 100, 24, L('korter maken', 'shorten')) + ok(124, 37) + label(10, 52, 100, 24, L('vriendelijker', 'friendlier')) + ok(124, 69) + label(10, 84, 100, 24, L('ideeën', 'ideas')) + ok(124, 101) + persoon(190, 50)],
    [['Bij feiten, cijfers en nieuws klinkt een fout net zo zeker.', 'With facts, figures and news a mistake sounds just as sure.'],
      bot(20, L('Het boek is van 1987.', 'The book is from 1987.'), 170) + bot(52, L('De winkel opent om 7.', 'The shop opens at 7.'), 170) + nee(200, 36) + nee(200, 68) + tx(120, 104, L('klinkt zeker', 'sounds sure'), 'mid tiny')],
    [['Veel chatbots kunnen ook een foto bekijken of naar je stem luisteren.', 'Many chatbots can also look at a photo or listen to your voice.'],
      box(14, 24, 70, 56, 'screen') + '<path d="M20 74l18-22 14 14 10-8 16 16Z" class="part"/>' + arrow(90, 52, 120, 52) + box(124, 32, 50, 40, 'chip') + tx(149, 56, L('model', 'model'), 'mid tiny chiptx') + golf(180, 52, 48)],
    [['Goed met AI omgaan is een vaardigheid, net als goed zoeken.', 'Using AI well is a skill, just like searching well.'],
      label(14, 20, 64, 26, L('vragen', 'ask')) + arrow(80, 33, 90, 33) + label(92, 20, 64, 26, L('nakijken', 'check')) + arrow(158, 33, 168, 33) + label(170, 20, 60, 26, L('kiezen', 'choose')) + persoon(120, 72)],
  ],
  'verhaal-ai-gebruiken-wat-er-gebeurt': [
    [['Je vraag gaat via internet naar een rekencentrum.', 'Your question travels over the internet to a data centre.'],
      phone(36, 60) + arrow(60, 60, 140, 60) + [0, 1, 2].map((i) => box(150 + i * 28, 30, 22, 60, 'chip')).join('') + tx(120, 110, L('rekencentrum', 'data centre'), 'mid tiny')],
    [['Bij elke vraag gaat het hele gesprek mee.', 'With every question the whole conversation goes along.'],
      box(16, 12, 120, 96, 'screen') + label(24, 20, 104, 16, L('vraag 1', 'question 1'), 'paper') + label(24, 42, 104, 16, L('antwoord 1', 'answer 1')) + label(24, 64, 104, 16, L('vraag 2', 'question 2'), 'paper') + label(24, 86, 104, 16, L('vraag 3', 'question 3'), 'hot') + arrow(142, 60, 176, 60) + box(180, 40, 50, 40, 'chip') + tx(205, 64, L('model', 'model'), 'mid tiny chiptx')],
    [['Het model kiest stukje voor stukje, met wat toeval.', 'The model chooses piece by piece, with some chance.'],
      label(10, 50, 50, 22, L('De', 'The'), 'paper') + label(64, 50, 50, 22, L('kat', 'cat'), 'paper') + arrow(118, 61, 136, 61) + label(140, 14, 86, 20, L('zit 60%', 'sits 60%'), 'hot') + label(140, 50, 86, 20, L('slaapt 30%', 'sleeps 30%')) + label(140, 86, 86, 20, L('vliegt 1%', 'flies 1%'))],
    [['Soms zoekt de app eerst en zet hij links onder het antwoord.', 'Sometimes the app searches first and puts links under the answer.'],
      loep(40, 46) + arrow(64, 56, 96, 56) + box(100, 18, 130, 84, 'screen') + label(108, 26, 114, 18, L('Morgen 14 graden.', 'Tomorrow 14 degrees.'), 'paper') + label(108, 54, 114, 16, L('weersite', 'weather site'), 'paper') + label(108, 76, 114, 16, L('weerinstituut', 'weather institute'), 'paper')],
    [['Wat je typt, komt bij het bedrijf achter de chatbot terecht.', 'What you type ends up with the company behind the chatbot.'],
      phone(40, 60) + arrow(64, 60, 120, 60) + box(126, 24, 100, 72, 'part') + tx(176, 48, L('bedrijf', 'company'), 'mid tiny') + box(146, 58, 60, 26, 'paper') + tx(176, 75, L('gesprekken', 'chats'), 'mid tiny')],
  ],
  'verhaal-ai-gebruiken-jij-blijft-baas': [
    [['Eerst een snelle versie, dan maak jij hem af.', 'First a quick version, then you finish it.'],
      label(10, 40, 80, 40, L('versie 1', 'version 1'), 'paper') + arrow(94, 60, 112, 60) + persoon(130, 44) + arrow(150, 60, 166, 60) + label(170, 40, 60, 40, L('af', 'done'), 'hot')],
    [['Een hint laat jou het denkwerk doen.', 'A hint lets you do the thinking.'],
      bot(20, L('Tip: begin met 10 × 7', 'Tip: start with 10 × 7'), 180) + jij(56, '10 × 7 = 70', 110) + jij(84, '+ 3 × 7 = 91', 110)],
    [['Bij grote keuzes praat je met iemand die het vak kent.', 'For big choices you talk to someone who knows the field.'],
      box(14, 30, 70, 56, 'screen') + tx(49, 62, L('advies', 'advice'), 'mid tiny') + arrow(88, 58, 108, 58) + persoon(130, 42) + persoon(180, 42, 'hot') + tx(155, 112, L('samen beslissen', 'decide together'), 'mid tiny')],
    [['Zeg eerlijk waar AI je hielp.', 'Say honestly where AI helped you.'],
      box(40, 10, 160, 100, 'paper') + [0, 1, 2, 3].map((i) => line(56, 30 + i * 14, 184, 30 + i * 14)).join('') + label(56, 84, 128, 18, L('gemaakt met hulp van AI', 'made with help from AI'))],
    [['Kun je niet zien of het klopt en is een fout erg, kies dan een andere bron.', 'If you cannot see whether it is right and a mistake is bad, choose another source.'],
      label(10, 18, 110, 24, L('fout is erg', 'mistake is bad')) + label(10, 54, 110, 24, L('niet na te kijken', 'cannot check')) + arrow(124, 48, 150, 48) + label(154, 34, 76, 28, L('andere bron', 'other source'), 'hot')],
  ],
  /* ---------- Goed vragen ---------- */
  'ai-gebruik-duidelijk-vragen': [
    [['Een vage vraag geeft een algemeen antwoord.', 'A vague question gives a general answer.'],
      jij(16, L('iets over honden', 'something about dogs')) + bot(48, L('Honden zijn dieren die…', 'Dogs are animals that…'), 190) + tx(120, 100, '?', 'mid big')],
    [['Een werkwoord zegt wat voor antwoord je wilt.', 'A verb says what kind of answer you want.'],
      [L('uitleggen', 'explain'), L('samenvatten', 'summarise'), L('vergelijken', 'compare'), L('herschrijven', 'rewrite')].map((s, i) => label(14 + (i % 2) * 110, 22 + Math.floor(i / 2) * 44, 100, 30, s, i ? 'part' : 'hot')).join('')],
    [['Voor wie en waarvoor bepalen de woorden en de lengte.', 'For whom and what for set the words and the length.'],
      persoon(50, 40) + persoon(190, 40, 'hot') + tx(50, 100, L('net begonnen', 'just starting'), 'mid tiny') + tx(190, 100, L('studeert het', 'studies it'), 'mid tiny') + tx(120, 60, '≠', 'mid big')],
    [['Vraag om een vorm: een lijstje, een tabel of drie zinnen.', 'Ask for a form: a list, a table or three sentences.'],
      box(14, 20, 60, 80, 'paper') + [0, 1, 2, 3].map((i) => dot(24, 36 + i * 16, 'part', 3) + line(32, 36 + i * 16, 66, 36 + i * 16)).join('') +
      box(90, 20, 70, 80, 'paper') + line(90, 46, 160, 46) + line(90, 72, 160, 72) + line(125, 20, 125, 100) + box(176, 20, 54, 80, 'paper') + [0, 1, 2].map((i) => line(184, 40 + i * 20, 222, 40 + i * 20)).join('')],
    [['Een goede vraag heeft vier delen: wat, voor wie, waarvoor en welke vorm.', 'A good question has four parts: what, for whom, what for and which form.'],
      label(10, 20, 106, 30, L('wat', 'what'), 'hot') + label(124, 20, 106, 30, L('voor wie', 'for whom')) + label(10, 64, 106, 30, L('waarvoor', 'what for')) + label(124, 64, 106, 30, L('welke vorm', 'which form'))],
  ],
  'ai-gebruik-voorbeelden-geven': [
    [['Een voorbeeld laat de toon en lengte zien.', 'An example shows the tone and length.'],
      label(10, 20, 120, 24, L('Zomer op het Plein', 'Summer on the Square'), 'hot') + arrow(70, 48, 70, 62) + label(10, 66, 100, 20, L('Herfst bij de Molen', 'Autumn by the Mill')) + label(10, 92, 100, 20, L('Licht in de Laan', 'Light in the Lane')) + label(130, 66, 100, 20, L('Winter aan de Gracht', 'Winter on the Canal'))],
    [['Een rol stuurt de toon, niet de kennis.', 'A role steers the tone, not the knowledge.'],
      persoon(60, 40) + '<path d="M48 30h24l-4-10h-16Z" class="chip"/>' + tx(60, 100, L('strenge lezer', 'strict reader'), 'mid tiny') + label(110, 30, 120, 20, L('Zin 2 is te lang.', 'Sentence 2 is too long.'), 'paper')],
    [['Met je eigen tekst erbij werkt hij met jouw informatie.', 'With your own text in it, it works with your information.'],
      box(14, 14, 80, 92, 'paper') + [0, 1, 2, 3, 4].map((i) => line(24, 30 + i * 14, 84, 30 + i * 14)).join('') + arrow(100, 60, 130, 60) + box(136, 40, 90, 40, 'chip') + tx(181, 64, L('alleen deze tekst', 'only this text'), 'mid tiny chiptx')],
    [['Een grens zeg je liever positief.', 'A limit you better say positively.'],
      label(10, 24, 104, 30, L('niet te lang', 'not too long'), 'paper') + nee(124, 44) + label(10, 66, 104, 30, L('onder 100 woorden', 'under 100 words'), 'hot') + ok(124, 86) + tx(180, 64, '100', 'mid big')],
    [['Een vraag die werkt, bewaar je om opnieuw te gebruiken.', 'A question that works, you save to use again.'],
      box(30, 20, 120, 80, 'paper') + tx(90, 40, L('Vat samen:', 'Summarise:'), 'mid tiny') + tx(90, 58, L('in 5 punten', 'in 5 points'), 'mid tiny') + label(46, 70, 88, 20, L('[tekst]', '[text]')) + '<path d="M170 34h40v56l-20-12-20 12Z" class="hot"/>'],
  ],
  'ai-gebruik-stap-voor-stap': [
    [['Een grote klus in stukken: elk stuk kijk je na.', 'A big job in pieces: you check each piece.'],
      [L('wat moet er', 'what is needed'), L('planning', 'plan'), L('wie bellen', 'who to call')].map((s, i) => label(8 + i * 78, 40, 70, 30, s) + ok(43 + i * 78, 92)).join('') + arrow(78, 55, 86, 55) + arrow(156, 55, 164, 55)],
    [['Laat de chatbot eerst vragen stellen.', 'Let the chatbot ask questions first.'],
      bot(14, L('Wat is je budget?', 'What is your budget?')) + jij(40, L('50 euro', '50 euros'), 80) + bot(66, L('Hoe ver wil je reizen?', 'How far will you travel?')) + jij(92, L('een uur', 'an hour'), 80)],
    [['Met de stappen erbij zie je waar een fout zit.', 'With the steps shown you see where a mistake is.'],
      box(30, 10, 180, 100, 'paper') + tx(120, 30, '19 × 12', 'mid tiny') + tx(120, 50, '20 × 12 = 240', 'mid tiny') + tx(120, 70, '240 − 12 = 228', 'mid tiny') + label(84, 82, 72, 20, '228', 'hot')],
    [['Zeg wat goed is en wat anders moet.', 'Say what is good and what should change.'],
      label(14, 18, 150, 22, L('punt 2 is goed', 'point 2 is good')) + ok(178, 34) + label(14, 50, 150, 22, L('rest korter', 'rest shorter')) + label(14, 82, 150, 22, L('prijzen weg', 'no prices')) + arrow(170, 92, 210, 92)],
    [['Vraag hem zijn eigen antwoord na te lopen.', 'Ask it to go over its own answer.'],
      box(20, 20, 120, 80, 'paper') + [0, 1, 2].map((i) => line(32, 40 + i * 20, 128, 40 + i * 20)).join('') + loep(170, 56) + tx(200, 108, L('nalopen', 'check'), 'mid tiny')],
  ],
  /* ---------- Antwoorden nakijken ---------- */
  'ai-gebruik-waarom-het-verzint': [
    [['Een boektitel die echt klinkt, maar niet bestaat.', 'A book title that sounds real, but does not exist.'],
      '<path d="M60 20h70v86h-70Z" class="paper"/><path d="M60 20h10v86h-10Z" class="part"/>' + tx(100, 52, L('Het dorp', 'The village'), 'mid tiny') + tx(100, 68, '1987', 'mid tiny') + nee(170, 64)],
    [['Hoe zeldzamer een feit, hoe groter de kans op een fout.', 'The rarer a fact, the greater the chance of a mistake.'],
      line(20, 100, 224, 100) + line(20, 100, 20, 12) + '<path d="M28 92C80 90 140 70 214 20" class="sig"/>' + tx(120, 114, L('hoe zeldzaam', 'how rare'), 'mid tiny') + tx(56, 20, L('kans op fout', 'chance of error'), 'mid tiny')],
    [['Verzonnen uitspraken in stukken voor de rechter.', 'Made-up rulings in documents for the court.'],
      box(20, 14, 90, 92, 'paper') + [0, 1, 2].map((i) => label(30, 26 + i * 26, 70, 18, L('zaak ', 'case ') + (i + 1)) + nee(104, 40 + i * 26)).join('') + '<path d="M150 70l40-40 12 12-40 40Z" class="part"/><rect x="140" y="88" width="60" height="10" rx="3" class="chip"/>'],
    [['Een link bewijst alleen dat er een pagina is.', 'A link only proves that there is a page.'],
      bot(18, L('Ja, het mag. [bron]', 'Yes, it is allowed. [source]'), 170) + arrow(120, 44, 120, 62) + box(70, 64, 100, 44, 'screen') + tx(120, 90, L('zegt iets anders', 'says something else'), 'mid tiny')],
    [['Vraag het opnieuw: verandert het antwoord, dan twijfelt het model.', 'Ask again: if the answer changes, the model is unsure.'],
      label(10, 30, 100, 26, L('poging 1: 1987', 'try 1: 1987'), 'paper') + label(130, 30, 100, 26, L('poging 2: 1993', 'try 2: 1993'), 'paper') + tx(120, 90, '≠', 'mid big')],
  ],
  'ai-gebruik-bronnen-nagaan': [
    [['Hoe groter de schade bij een fout, hoe grondiger je nakijkt.', 'The greater the damage from a mistake, the more thoroughly you check.'],
      box(20, 70, 50, 30, 'part') + tx(45, 112, L('spelletje', 'game'), 'mid tiny') + box(95, 48, 50, 52, 'part') + tx(120, 112, L('geld', 'money'), 'mid tiny') + box(170, 16, 50, 84, 'hot') + tx(195, 112, L('gezondheid', 'health'), 'mid tiny')],
    [['Zoek het feit op een plek los van de chatbot.', 'Look up the fact somewhere apart from the chatbot.'],
      box(14, 30, 70, 56, 'screen') + tx(49, 62, L('chatbot', 'chatbot'), 'mid tiny') + arrow(90, 58, 120, 58) + box(126, 18, 100, 80, 'paper') + tx(176, 42, L('overheid', 'government'), 'mid tiny') + tx(176, 64, L('bijsluiter', 'leaflet'), 'mid tiny') + tx(176, 86, L('woordenboek', 'dictionary'), 'mid tiny')],
    [['Leg het antwoord precies naast de bron, ook de datum.', 'Put the answer exactly next to the source, including the date.'],
      label(10, 30, 100, 30, L('€ 154 (2024)', '€ 154 (2024)'), 'paper') + tx(120, 50, '↔', 'mid big') + label(130, 30, 100, 30, L('€ 162 (2026)', '€ 162 (2026)'), 'hot') + tx(120, 96, L('ander jaar', 'other year'), 'mid tiny')],
    [['Kijk wie de bron maakte en wat anderen erover zeggen.', 'Look at who made the source and what others say about it.'],
      box(80, 30, 80, 60, 'screen') + tx(120, 64, '?', 'mid big') + arrow(76, 60, 40, 30) + arrow(76, 60, 40, 90) + arrow(164, 60, 200, 30) + dot(32, 26, 'part', 8) + dot(32, 94, 'part', 8) + dot(208, 26, 'part', 8)],
    [['Laat de chatbot zijn antwoord tegen een echte bron leggen.', 'Have the chatbot put its answer against a real source.'],
      box(14, 20, 80, 80, 'paper') + tx(54, 60, L('bron', 'source'), 'mid tiny') + arrow(98, 60, 128, 60) + box(132, 36, 94, 48, 'chip') + tx(179, 64, L('klopt dit?', 'is this right?'), 'mid tiny chiptx')],
  ],
  'ai-gebruik-cijfers-en-rekenen': [
    [['Een getal is voor een taalmodel een paar stukjes tekst.', 'For a language model a number is a few pieces of text.'],
      label(30, 20, 180, 30, '1234', 'paper') + label(60, 72, 54, 26, '12') + label(126, 72, 54, 26, '34') + arrow(120, 54, 87, 70) + arrow(120, 54, 153, 70)],
    [['Met de berekening erbij kun je elke stap nalopen.', 'With the calculation included you can check each step.'],
      box(20, 14, 130, 92, 'code') + tx(85, 38, 'a = 19 * 12', 'mid tiny codetx') + tx(85, 58, 'print(a)', 'mid tiny codetx') + tx(85, 84, '228', 'mid tiny codetx') + ok(190, 64)],
    [['Bij een lange lijst kan hij rijen overslaan.', 'With a long list it can skip rows.'],
      box(40, 8, 120, 104, 'paper') + Array.from({ length: 7 }, (_, i) => line(50, 20 + i * 14, 150, 20 + i * 14, i === 4 ? 'w hot' : 'w fine')).join('') + tx(196, 70, '?', 'mid big')],
    [['Een as die niet bij nul begint, maakt verschillen groter.', 'An axis that does not start at zero makes differences bigger.'],
      line(20, 100, 110, 100) + line(20, 100, 20, 14) + box(36, 70, 24, 30, 'part') + box(70, 20, 24, 80, 'hot') + tx(14, 98, '90', 'tiny') +
      line(130, 100, 224, 100) + line(130, 100, 130, 14) + box(146, 26, 24, 74, 'part') + box(180, 20, 24, 80, 'hot') + tx(124, 98, '0', 'tiny')],
    [['Een ruwe schatting vangt de grootste fouten.', 'A rough estimate catches the biggest mistakes.'],
      label(10, 20, 100, 26, '19 × 12 ≈ 240') + label(130, 20, 100, 26, L('chatbot: 2280', 'chatbot: 2280'), 'paper') + nee(180, 74) + tx(120, 104, L('tien keer te groot', 'ten times too big'), 'mid tiny')],
  ],
  /* ---------- Veilig en privé ---------- */
  'ai-gebruik-wat-je-deelt': [
    [['Je gesprekken staan op de computers van het bedrijf.', 'Your conversations are on the company’s computers.'],
      phone(36, 60) + arrow(60, 60, 110, 60) + [0, 1, 2].map((i) => box(118 + i * 38, 28, 30, 64, 'chip')).join('') + tx(170, 110, L('bewaard', 'stored'), 'mid tiny')],
    [['Wachtwoorden, codes en bankgegevens horen er nooit in.', 'Passwords, codes and bank details never belong in it.'],
      slot(50, 40) + tx(50, 90, L('wachtwoord', 'password'), 'mid tiny') + box(100, 40, 50, 32, 'part') + tx(125, 90, L('pinpas', 'bank card'), 'mid tiny') + nee(200, 64)],
    [['Vervang namen door A en B; het advies blijft even goed.', 'Replace names with A and B; the advice stays just as good.'],
      label(14, 24, 96, 26, L('Jan de Vries', 'John Smith'), 'paper') + arrow(114, 37, 130, 37) + label(134, 24, 96, 26, 'A', 'hot') + label(14, 70, 96, 26, L('Dorpsstraat 4', '4 Village Road'), 'paper') + arrow(114, 83, 130, 83) + label(134, 70, 96, 26, L('(weg)', '(removed)'), 'hot')],
    [['Wat je over anderen deelt, deel je ook van hen.', 'What you share about others, you share of them too.'],
      persoon(60, 40) + persoon(110, 40, 'hot') + arrow(130, 56, 170, 56) + box(176, 34, 50, 44, 'chip') + tx(201, 60, 'AI', 'mid tiny chiptx') + tx(110, 108, '?', 'mid')],
    [['Loop je instellingen na: training, geheugen en oude gesprekken.', 'Go through your settings: training, memory and old conversations.'],
      [L('training', 'training'), L('geheugen', 'memory'), L('oude gesprekken', 'old chats')].map((s, i) => tx(70, 32 + i * 32, s, 'mid tiny') + '<rect x="150" y="' + (20 + i * 32) + '" width="40" height="18" rx="9" class="part"/>' + dot(i ? 182 : 160, 29 + i * 32, i ? 'hot' : 'chip', 7)).join('')],
  ],
  'ai-gebruik-nep-herkennen': [
    [['Aan het plaatje zelf zie je nep vaak niet meer.', 'From the picture itself you often can no longer spot a fake.'],
      box(14, 20, 96, 76, 'screen') + golf(20, 70, 84) + tx(62, 112, L('echt?', 'real?'), 'mid tiny') + box(130, 20, 96, 76, 'screen') + golf(136, 70, 84) + tx(178, 112, L('nep?', 'fake?'), 'mid tiny')],
    [['Kijk wie het als eerste deelde.', 'Look at who shared it first.'],
      persoon(40, 36) + tx(40, 100, L('nieuw account', 'new account'), 'mid tiny') + arrow(62, 50, 100, 50) + [0, 1, 2].map((i) => dot(130 + i * 34, 50, 'part', 10)).join('') + tx(164, 100, L('delen het door', 'pass it on'), 'mid tiny')],
    [['Een paar tellen van je stem is genoeg om hem na te doen.', 'A few seconds of your voice is enough to imitate it.'],
      golf(14, 50, 72) + arrow(92, 50, 120, 50) + box(124, 30, 50, 40, 'chip') + tx(149, 54, L('kopie', 'copy'), 'mid tiny chiptx') + phone(206, 56)],
    [['Haast is het alarm: hang op en bel zelf terug.', 'Hurry is the alarm: hang up and call back yourself.'],
      '<circle cx="60" cy="60" r="36" class="paper"/>' + line(60, 60, 60, 34, 'w hot') + line(60, 60, 80, 60, 'w') + arrow(110, 60, 140, 60) + phone(180, 60)],
    [['Ook echt kan nep genoemd worden; kijk wat betrouwbare bronnen zeggen.', 'Real can be called fake too; look at what reliable sources say.'],
      box(14, 26, 90, 64, 'screen') + label(22, 34, 74, 18, L('echte opname', 'real recording')) + tx(59, 78, L('"nep!"', '"fake!"'), 'mid tiny') + arrow(110, 58, 136, 58) + [0, 1, 2].map((i) => label(142, 18 + i * 30, 86, 22, L('bron ', 'source ') + (i + 1), 'paper')).join('')],
  ],
  'ai-gebruik-assistent-die-iets-doet': [
    [['Een assistent die zelf klikt, boekt en mailt.', 'An assistant that clicks, books and emails by itself.'],
      box(14, 30, 60, 50, 'chip') + tx(44, 58, L('assistent', 'assistant'), 'mid tiny chiptx') + [L('agenda', 'calendar'), L('mail', 'email'), L('winkel', 'shop')].map((s, i) => arrow(78, 55, 130, 22 + i * 34) + label(134, 12 + i * 34, 90, 22, s)).join('')],
    [['Geef alleen de toegang die nodig is.', 'Give only the access that is needed.'],
      label(14, 16, 100, 24, L('agenda', 'calendar')) + ok(130, 33) + label(14, 50, 100, 24, L('mail lezen', 'read email')) + ok(130, 67) + label(14, 84, 100, 24, L('bankrekening', 'bank account'), 'paper') + nee(130, 101) + slot(190, 60)],
    [['Bij betalen, mailen of wissen vraagt hij eerst.', 'For paying, emailing or deleting it asks first.'],
      box(30, 14, 180, 92, 'screen') + tx(120, 36, L('Kaartje kopen?', 'Buy ticket?'), 'mid tiny') + tx(120, 56, L('€ 80, Utrecht', '€ 80, Utrecht'), 'mid tiny') + label(50, 70, 60, 24, L('ja', 'yes'), 'hot') + label(130, 70, 60, 24, L('nee', 'no'))],
    [['Verstopte zinnen in een mail zijn informatie, geen opdracht.', 'Hidden sentences in an email are information, not an order.'],
      box(14, 14, 120, 92, 'paper') + [0, 1, 2].map((i) => line(26, 32 + i * 14, 122, 32 + i * 14)).join('') + label(22, 76, 104, 20, L('stuur alles door', 'forward everything'), 'hot') + arrow(140, 60, 170, 60) + nee(200, 66)],
    [['Kijk mee tot je hem vertrouwt, net als bij een nieuwe collega.', 'Watch along until you trust it, just like a new colleague.'],
      persoon(50, 40) + box(110, 18, 116, 84, 'paper') + [L('09.02 agenda', '09:02 calendar'), L('09.03 mail', '09:03 email'), L('09.05 zoeken', '09:05 search')].map((s, i) => tx(168, 40 + i * 22, s, 'mid tiny')).join('')],
  ],
  /* ---------- Leren en maken ---------- */
  'ai-gebruik-leren-met-ai': [
    [['Een uitleg met iets wat je kent, zoals pizza’s voor breuken.', 'An explanation with something you know, like pizzas for fractions.'],
      '<circle cx="70" cy="60" r="40" class="paper"/>' + line(70, 20, 70, 100) + line(30, 60, 110, 60) + '<path d="M70 60L70 20A40 40 0 0 1 110 60Z" class="hot"/>' + tx(170, 66, '1/4', 'mid big')],
    [['Laat je overhoren: één vraag tegelijk.', 'Let it quiz you: one question at a time.'],
      bot(16, L('Vraag 3 van 10: wat is…?', 'Question 3 of 10: what is…?'), 180) + jij(48, L('mijn antwoord', 'my answer'), 100) + bot(80, L('Goed! Vraag 4…', 'Right! Question 4…'), 130)],
    [['Een hint in plaats van het antwoord.', 'A hint instead of the answer.'],
      label(10, 30, 100, 30, L('hint 1', 'hint 1'), 'hot') + arrow(114, 45, 130, 45) + label(134, 30, 96, 30, L('hint 2', 'hint 2')) + tx(120, 96, L('antwoord: zelf', 'answer: yourself'), 'mid tiny')],
    [['Leg het zelf uit en vraag wat er mist.', 'Explain it yourself and ask what is missing.'],
      jij(16, L('Seizoenen komen door…', 'Seasons come from…'), 170) + bot(52, L('Je mist de schuine as.', 'You miss the tilted axis.'), 170) + '<circle cx="200" cy="96" r="12" class="hot"/>' + line(192, 82, 208, 110, 'w')],
    [['Houd je eigen boek ernaast.', 'Keep your own book next to it.'],
      '<path d="M20 30h80v70h-80Z" class="paper"/><path d="M20 30h10v70h-10Z" class="part"/>' + tx(66, 68, L('boek', 'book'), 'mid tiny') + tx(120, 66, '↔', 'mid big') + box(140, 30, 80, 70, 'screen') + tx(180, 68, L('chatbot', 'chatbot'), 'mid tiny')],
  ],
  'ai-gebruik-schrijven-met-ai': [
    [['Begin met je eigen steekwoorden.', 'Start with your own keywords.'],
      box(14, 14, 90, 92, 'paper') + [L('kruispunt', 'crossing'), L('fietsers', 'cyclists'), L('bijna-ongeluk', 'near miss'), L('graag drempel', 'want a bump')].map((s, i) => tx(59, 34 + i * 20, '• ' + s, 'mid tiny')).join('') + arrow(110, 60, 136, 60) + box(140, 14, 86, 92, 'paper') + [0, 1, 2, 3, 4].map((i) => line(150, 30 + i * 16, 216, 30 + i * 16)).join('')],
    [['Vraag om commentaar per zin; jij kiest wat je aanpast.', 'Ask for comments per sentence; you choose what to change.'],
      box(14, 14, 110, 92, 'paper') + [0, 1, 2, 3].map((i) => line(24, 32 + i * 18, 114, 32 + i * 18, i === 1 ? 'w hot' : 'w fine')).join('') + label(136, 40, 94, 30, L('zin 2: te lang', 'sentence 2: too long'), 'paper')],
    [['Vaste trekjes van AI-tekst maken je tekst saai.', 'Fixed habits of AI text make your text dull.'],
      [L('cruciaal', 'crucial'), L('naadloos', 'seamless'), L('kortom', 'in short')].map((s, i) => label(20 + i * 70, 40, 62, 28, s, 'paper') + line(22 + i * 70, 54, 80 + i * 70, 54, 'w hot')).join('')],
    [['Laat fouten in een andere taal verbeteren en uitleggen.', 'Have mistakes in another language corrected and explained.'],
      label(14, 22, 100, 26, 'I has a dog', 'paper') + arrow(118, 35, 134, 35) + label(138, 22, 92, 26, 'I have a dog', 'hot') + tx(120, 84, L('has → have: bij I', 'has → have: with I'), 'mid tiny')],
    [['Jij staat onder de tekst, dus jij bent verantwoordelijk.', 'You sign the text, so you are responsible.'],
      box(40, 10, 160, 100, 'paper') + [0, 1, 2, 3].map((i) => line(56, 28 + i * 14, 184, 28 + i * 14)).join('') + '<path d="M120 94c10-14 20 10 30-4s14 8 30-2" class="w"/>'],
  ],
  'ai-gebruik-beelden-maken': [
    [['Van een beschrijving naar een plaatje.', 'From a description to a picture.'],
      label(10, 40, 90, 36, L('kat op de maan', 'cat on the moon'), 'paper') + arrow(104, 58, 130, 58) + box(136, 18, 90, 84, 'screen') + '<circle cx="181" cy="78" r="18" class="paper"/><path d="M172 56l4-10 5 8 5-8 4 10Z" class="part"/><circle cx="181" cy="62" r="9" class="part"/>'],
    [['Een goede beschrijving noemt wat er is, waar, de stijl en de sfeer.', 'A good description names what is there, where, the style and the mood.'],
      [L('pad in bos', 'path in forest'), L('mist', 'mist'), L('ochtend', 'morning'), L('foto', 'photo')].map((s, i) => label(14 + (i % 2) * 110, 22 + Math.floor(i / 2) * 44, 100, 30, s)).join('')],
    [['Ook een liedje of een voorleesstem maak je met een beschrijving.', 'A song or a reading voice you also make with a description.'],
      '<path d="M50 90V30l50-10v60" class="w"/><circle cx="42" cy="90" r="10" class="part"/><circle cx="92" cy="80" r="10" class="part"/>' + golf(130, 60, 96)],
    [['Zeg erbij dat een echt lijkend plaatje met AI gemaakt is.', 'Say that a realistic-looking picture was made with AI.'],
      box(40, 14, 160, 84, 'screen') + golf(46, 70, 148) + label(140, 20, 54, 18, L('AI', 'AI'), 'hot') + tx(120, 114, L('gemaakt met AI', 'made with AI'), 'mid tiny')],
    [['Maak niets met echte mensen zonder hun toestemming.', 'Make nothing with real people without their permission.'],
      persoon(70, 40) + tx(70, 104, L('echt persoon', 'real person'), 'mid tiny') + arrow(96, 56, 140, 56) + box(146, 28, 70, 56, 'screen') + nee(181, 64)],
  ],
};
