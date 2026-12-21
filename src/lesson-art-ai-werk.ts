/**
 * Tekeningen bij het pad AI in je werk (21 dec 2026): het verhaal vooraan en de vier delen, één per uitlegkaart.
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

export const AI_WERK_ART: Record<string, Art[]> = {
  'verhaal-ai-werk-al-op-je-werk': [
    [['Op veel werkplekken gebruiken mensen al AI, vaak zonder afspraken.', 'At many workplaces people already use AI, often without agreements.'],
      persoon(40, 40) + phone(100, 60) + jij(14, L('herschrijf deze mail', 'rewrite this email'), 100) + bot(84, L('Natuurlijk…', 'Sure…'), 90)],
    [['De meeste mensen gebruiken AI voor tekstwerk.', 'Most people use AI for text work.'],
      label(14, 20, 100, 24, L('mail', 'email')) + label(126, 20, 100, 24, L('samenvatten', 'summarise')) + label(14, 60, 100, 24, L('vertalen', 'translate')) + label(126, 60, 100, 24, L('notulen', 'minutes'))],
    [['Wat je in een gratis chatbot typt, gaat naar een ander bedrijf.', 'What you type into a free chatbot goes to another company.'],
      doc(20, 30) + arrow(60, 52, 120, 52) + box(126, 26, 90, 56, 'chip') + tx(171, 58, L('ander bedrijf', 'other company'), 'mid tiny chiptx')],
    [['Wie handig is met AI en wie het vak kent, vullen elkaar aan.', 'Whoever is handy with AI and whoever knows the trade complement each other.'],
      persoon(70, 40) + persoon(170, 40) + label(90, 90, 60, 22, L('samen', 'together'))],
    [['Organisaties moeten helpen dat hun mensen genoeg van AI weten.', 'Organisations must help their people know enough about AI.'],
      persoon(40, 40) + persoon(80, 40) + persoon(120, 40) + label(150, 44, 80, 26, L('leren', 'learn'))],
  ],
  'verhaal-ai-werk-een-nieuwe-collega': [
    [['Een AI-hulp is snel en wordt nooit moe.', 'An AI helper is fast and never gets tired.'],
      chipje(30, 40, 'AI') + klok(130, 56) + label(160, 44, 66, 24, L('altijd', 'always'))],
    [['Hij kent je klanten en afspraken niet.', 'It does not know your customers and agreements.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 110, 55) + doc(116, 32) + tx(190, 62, '?', 'mid')],
    [['Een fout klinkt net zo zeker als iets wat klopt.', 'A mistake sounds just as sure as something that is right.'],
      bot(20, L('Artikel 7:42 zegt…', 'Article 7:42 says…'), 170) + nee(200, 36) + bot(56, L('Het totaal is 4 820 euro.', 'The total is 4,820 euros.'), 170) + nee(200, 72)],
    [['De verantwoordelijkheid blijft altijd bij een mens.', 'Responsibility always stays with a person.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 120, 55) + persoon(150, 40) + ok(196, 60)],
    [['Werk met AI zoals met een slimme stagiair.', 'Work with AI as with a clever intern.'],
      label(10, 30, 66, 26, L('opdracht', 'task')) + arrow(78, 43, 86, 43) + label(88, 30, 66, 26, L('versie', 'draft')) + arrow(156, 43, 164, 43) + label(166, 30, 66, 26, L('nakijken', 'check')) + persoon(120, 76)],
  ],
  'verhaal-ai-werk-jij-in-de-hoofdrol': [
    [['Jij weet dingen die nergens zijn opgeschreven.', 'You know things that are written down nowhere.'],
      persoon(60, 40) + label(100, 30, 126, 24, L('belt liever', 'prefers calling')) + label(100, 64, 126, 24, L('hapert bij kou', 'falters in cold'))],
    [['Voor vertrouwen en contact willen mensen een mens.', 'For trust and contact people want a person.'],
      persoon(70, 40) + persoon(150, 40) + golf(96, 90, 48)],
    [['AI kan opties geven, maar kiezen blijft mensenwerk.', 'AI can give options, but choosing stays people’s work.'],
      label(20, 20, 70, 22, 'A') + label(20, 50, 70, 22, 'B') + label(20, 80, 70, 22, 'C') + arrow(96, 61, 140, 61) + persoon(170, 46)],
    [['Laat AI het routinewerk doen en houd tijd over voor mensenwerk.', 'Let AI do the routine work and keep time for people’s work.'],
      bar(40, 60, 'chip') + bar(64, 40) + tx(63, 114, L('routine', 'routine'), 'mid tiny') + bar(150, 30, 'chip') + bar(174, 70) + tx(173, 114, L('mensenwerk', 'people work'), 'mid tiny')],
    [['Blijf nieuwsgierig en probeer veilig nieuwe dingen uit.', 'Stay curious and safely try new things.'],
      kromme('M20 100Q80 96 120 60T220 20') + persoon(60, 40) + loep(190, 30)],
  ],
  'ai-werk-taken-kiezen': [
    [['Een baan bestaat uit veel taken die je kunt opschrijven.', 'A job consists of many tasks you can write down.'],
      doc(20, 20) + label(70, 14, 150, 20, L('mails', 'emails')) + label(70, 40, 150, 20, L('verslagen', 'reports')) + label(70, 66, 150, 20, L('overleg', 'meetings')) + label(70, 92, 150, 20, L('plannen', 'planning'))],
    [['Drie vragen: tekst of zoeken, snel te controleren, en hoe erg een fout is.', 'Three questions: text or searching, quick to check, and how bad a mistake is.'],
      drie(L('tekst?', 'text?'), L('controle?', 'check?'), L('gevolgen?', 'impact?')) + ok(46, 88) + ok(120, 88) + ok(194, 88)],
    [['Een eerste versie maken is vaak een goede taak voor AI.', 'Making a first version is often a good task for AI.'],
      doc(30, 30) + arrow(70, 52, 110, 52) + doc(116, 30) + ok(180, 60)],
    [['Bij grote gevolgen doe je het beter zelf.', 'With big consequences you had better do it yourself.'],
      label(20, 40, 110, 26, L('besluit', 'decision'), 'chip') + persoon(180, 40)],
    [['Begin met één kleine taak en houd bij wat het oplevert.', 'Start with one small task and keep track of what it yields.'],
      label(20, 40, 70, 26, L('1 taak', '1 task')) + arrow(96, 53, 130, 53) + bar(150, 40) + bar(180, 60, 'chip')],
  ],
  'ai-werk-een-vaste-werkwijze': [
    [['Een andere korte vraag geeft elke keer iets anders.', 'A different short question gives something different each time.'],
      bot(14, L('kort', 'short'), 60) + bot(44, L('heel lang en zonder cijfers', 'very long and without figures'), 200) + bot(74, L('half', 'half'), 80)],
    [['Een vaste instructie zegt wat, voor wie en in welke vorm.', 'A fixed instruction says what, for whom and in what form.'],
      drie(L('wat', 'what'), L('voor wie', 'for whom'), L('vorm', 'form')) + doc(103, 70)],
    [['Een voorbeeld zegt meer dan een lange uitleg.', 'An example says more than a long explanation.'],
      doc(30, 30) + tx(48, 90, L('voorbeeld', 'example'), 'mid tiny') + arrow(76, 52, 120, 52) + doc(130, 30) + ok(190, 60)],
    [['Deel een instructie die werkt met je team.', 'Share an instruction that works with your team.'],
      doc(100, 10) + arrow(110, 58, 60, 74) + arrow(117, 58, 117, 74) + arrow(124, 58, 174, 74) + persoon(50, 78) + persoon(117, 78) + persoon(184, 78)],
    [['Zet ook in je werkwijze wat je altijd nakijkt.', 'Also put in your way of working what you always check.'],
      label(30, 20, 150, 22, L('cijfers', 'figures')) + ok(200, 36) + label(30, 52, 150, 22, L('namen', 'names')) + ok(200, 68) + label(30, 84, 150, 22, L('afspraken', 'agreements')) + ok(200, 100)],
  ],
  'ai-werk-meten-of-het-helpt': [
    [['Het snelle begin valt op, het nawerk niet.', 'The quick start stands out, the follow-up work does not.'],
      bar(40, 16, 'chip') + tx(51, 114, L('maken', 'make'), 'mid tiny') + bar(100, 70) + tx(111, 114, L('nakijken', 'check'), 'mid tiny') + tx(180, 60, '?', 'mid')],
    [['Meet de hele taak, van begin tot het moment dat hij af is.', 'Measure the whole task, from start until it is finished.'],
      klok(40, 56) + arrow(60, 56, 190, 56) + ok(206, 62)],
    [['Laat de kwaliteit blind beoordelen.', 'Have the quality assessed blind.'],
      doc(30, 30) + doc(80, 30) + arrow(120, 52, 150, 52) + persoon(180, 40)],
    [['Beginners hebben vaak meer aan AI dan ervaren krachten.', 'Beginners often benefit more from AI than experienced workers.'],
      bar(60, 30) + bar(84, 70, 'chip') + bar(140, 70) + bar(164, 76, 'chip') + tx(84, 114, L('beginner', 'beginner'), 'mid tiny') + tx(164, 114, L('ervaren', 'experienced'), 'mid tiny')],
    [['Leg vooraf vast wat succes is en beslis met cijfers.', 'Decide in advance what success is and decide with figures.'],
      label(20, 40, 90, 26, L('doel', 'goal')) + arrow(114, 53, 140, 53) + bar(160, 50) + bar(190, 70, 'chip')],
  ],
  'ai-werk-wat-je-niet-deelt': [
    [['Wat je typt, gaat naar de computers van een ander bedrijf.', 'What you type goes to another company’s computers.'],
      phone(40, 60) + arrow(66, 56, 120, 56) + box(126, 26, 90, 60, 'chip') + tx(171, 60, L('rekencentrum', 'data centre'), 'mid tiny chiptx')],
    [['Namen, klantgegevens en wachtwoorden horen er niet in.', 'Names, customer data and passwords do not belong in it.'],
      label(20, 20, 120, 22, L('namen', 'names'), 'chip') + nee(170, 36) + label(20, 52, 120, 22, L('klantgegevens', 'customer data'), 'chip') + nee(170, 68) + slot(196, 50)],
    [['Goedbedoeld gebruik werd toch een datalek.', 'Well-meant use still became a data breach.'],
      persoon(40, 40) + arrow(66, 56, 110, 56) + doc(114, 34) + nee(190, 60)],
    [['Vervang namen door een code voordat je iets deelt.', 'Replace names with a code before you share anything.'],
      label(20, 40, 90, 26, L('Jan Smit', 'John Smith'), 'chip') + arrow(114, 53, 140, 53) + label(144, 40, 80, 26, L('Klant A', 'Customer A'))],
    [['Vertel het als een AI meeluistert in een vergadering.', 'Say so when an AI listens along in a meeting.'],
      persoon(40, 50) + persoon(90, 50) + persoon(140, 50) + chipje(176, 10, 'AI') + golf(170, 60, 48)],
  ],
  'ai-werk-regels-op-het-werk': [
    [['Op het werk gelden drie soorten regels.', 'At work three kinds of rules apply.'],
      drie(L('AI-wet', 'AI Act'), L('privacy', 'privacy'), L('je werk', 'your work')) + doc(103, 70)],
    [['Organisaties moeten helpen dat mensen genoeg van AI weten.', 'Organisations must help people know enough about AI.'],
      persoon(40, 40) + persoon(80, 40) + label(120, 44, 104, 26, L('AI-geletterd', 'AI-literate'))],
    [['Bij beslissingen over mensen gelden strenge eisen.', 'For decisions about people strict requirements apply.'],
      doc(20, 30) + doc(60, 30) + arrow(100, 52, 130, 52) + label(134, 40, 92, 26, L('hoog risico', 'high risk'), 'chip')],
    [['Een goed AI-beleid is kort en zegt wat mag.', 'A good AI policy is short and says what is allowed.'],
      doc(30, 30) + label(80, 20, 140, 22, L('welke tool', 'which tool')) + label(80, 50, 140, 22, L('welke taken', 'which tasks')) + label(80, 80, 140, 22, L('wie kijkt na', 'who checks'))],
    [['Medewerkers praten mee over systemen die hen volgen.', 'Employees have a say about systems that monitor them.'],
      persoon(40, 40) + persoon(80, 40) + persoon(120, 40) + label(150, 44, 80, 26, L('instemming', 'consent'))],
  ],
  'ai-werk-wie-is-verantwoordelijk': [
    [['Wie het resultaat doorstuurt, is verantwoordelijk.', 'Whoever passes on the result is responsible.'],
      doc(20, 30) + arrow(60, 52, 110, 52) + persoon(140, 40) + ok(190, 60)],
    [['Een bedrijf is verantwoordelijk voor wat zijn chatbot zegt.', 'A company is responsible for what its chatbot says.'],
      bot(20, L('Je krijgt korting.', 'You get a discount.'), 150) + nee(180, 36) + label(60, 70, 120, 26, L('bedrijf betaalt', 'company pays'))],
    [['Een chatbot moet zeggen dat hij een computer is.', 'A chatbot must say that it is a computer.'],
      bot(30, L('Ik ben een computer.', 'I am a computer.'), 170) + ok(200, 46)],
    [['Meld fouten van AI, ook kleine.', 'Report AI mistakes, even small ones.'],
      nee(40, 50) + arrow(60, 46, 110, 46) + label(114, 34, 110, 24, L('melden', 'report'))],
    [['Een mens in de lus moet echt kunnen afwijken.', 'A person in the loop must really be able to deviate.'],
      chipje(20, 40, L('voorstel', 'proposal')) + arrow(74, 55, 120, 55) + persoon(150, 40) + arrow(176, 50, 210, 30) + arrow(176, 60, 210, 80)],
  ],
  'ai-werk-zorg-en-welzijn': [
    [['AI wijst plekken op een scan aan; de arts beslist.', 'AI points out spots on a scan; the doctor decides.'],
      box(20, 20, 80, 80, 'screen') + dot(56, 52, 'hot', 7) + arrow(106, 60, 140, 60) + persoon(170, 44)],
    [['Een AI-programma maakt een eerste versie van het verslag.', 'An AI program makes a first version of the report.'],
      persoon(40, 40) + persoon(90, 40) + golf(110, 30, 40) + doc(180, 30)],
    [['AI helpt plannen achter de schermen.', 'AI helps planning behind the scenes.'],
      box(20, 20, 200, 80, 'paper') + [40, 80, 120, 160].map((x) => line(x, 20, x, 100)).join('') + box(44, 30, 32, 16, 'part') + box(124, 54, 32, 16, 'chip')],
    [['Gezondheidsgegevens zijn extra gevoelig.', 'Health data is extra sensitive.'],
      doc(40, 30) + slot(140, 50) + label(170, 44, 60, 26, L('veilig', 'safe'))],
    [['Zorg blijft contact tussen mensen.', 'Care remains contact between people.'],
      persoon(80, 40) + persoon(150, 40) + golf(104, 90, 36)],
  ],
  'ai-werk-kantoor-en-klantcontact': [
    [['AI zet binnenkomende vragen in de goede bak.', 'AI puts incoming questions in the right bin.'],
      doc(14, 30) + arrow(54, 52, 80, 52) + chipje(84, 37, L('sorteert', 'sorts')) + label(150, 14, 76, 20, L('klacht', 'complaint')) + label(150, 44, 76, 20, L('factuur', 'invoice')) + label(150, 74, 76, 20, L('adres', 'address'))],
    [['AI maakt een concept; de medewerker verstuurt.', 'AI makes a draft; the employee sends it.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 100, 55) + doc(104, 32) + arrow(144, 55, 170, 55) + persoon(196, 40)],
    [['AI haalt bedragen en datums uit facturen.', 'AI pulls amounts and dates from invoices.'],
      doc(20, 30) + arrow(60, 52, 100, 52) + label(104, 26, 120, 22, L('bedrag', 'amount')) + label(104, 56, 120, 22, L('datum', 'date'))],
    [['Klanten moeten altijd een mens kunnen spreken.', 'Customers must always be able to speak to a person.'],
      phone(50, 60) + arrow(76, 56, 140, 56) + persoon(170, 40)],
    [['Kantoorwerk verschuift naar uitzonderingen en controle.', 'Office work shifts to exceptions and checking.'],
      bar(40, 70, 'chip') + bar(64, 30) + tx(63, 114, L('vroeger', 'before'), 'mid tiny') + bar(150, 30, 'chip') + bar(174, 70) + tx(173, 114, L('nu', 'now'), 'mid tiny')],
  ],
  'ai-werk-techniek-en-productie': [
    [['Sensoren meten trillingen; AI ziet een storing aankomen.', 'Sensors measure vibrations; AI sees a breakdown coming.'],
      box(20, 40, 60, 50, 'part') + golf(90, 64, 70) + chipje(170, 49, 'AI')],
    [['Een camera ziet krassen en deuken op de band.', 'A camera sees scratches and dents on the line.'],
      line(10, 90, 230, 90, 'w') + box(40, 66, 30, 24, 'part') + box(100, 66, 30, 24, 'part') + box(160, 66, 30, 24, 'chip') + box(100, 14, 40, 24, 'screen') + arrow(120, 38, 170, 62)],
    [['Code van AI moet getest worden.', 'Code from AI must be tested.'],
      box(20, 24, 110, 70, 'screen') + line(30, 40, 100, 40) + line(30, 54, 90, 54) + line(30, 68, 110, 68) + arrow(136, 58, 170, 58) + ok(190, 64)],
    [['Bij veiligheid beslist AI nooit alleen.', 'With safety AI never decides alone.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 120, 55) + persoon(150, 40) + slot(204, 46)],
    [['Ervaring van vakmensen blijft nodig.', 'The experience of skilled workers remains needed.'],
      persoon(60, 40) + box(110, 40, 60, 50, 'part') + golf(176, 64, 48)],
  ],
  'ai-werk-een-proef-met-je-team': [
    [['Begin bij een probleem, niet bij een hulpmiddel.', 'Start with a problem, not a tool.'],
      label(20, 40, 100, 26, L('probleem', 'problem')) + arrow(124, 53, 150, 53) + chipje(156, 38, L('tool', 'tool'))],
    [['Betrek de mensen die het werk doen.', 'Involve the people who do the work.'],
      persoon(50, 40) + persoon(100, 40) + persoon(150, 40) + persoon(200, 40)],
    [['Houd de proef klein en kies een einddatum.', 'Keep the trial small and choose an end date.'],
      label(20, 40, 90, 26, L('6 weken', '6 weeks')) + klok(150, 54)],
    [['Meet voor en na de proef.', 'Measure before and after the trial.'],
      bar(60, 70) + tx(71, 114, L('voor', 'before'), 'mid tiny') + bar(140, 45, 'chip') + tx(151, 114, L('na', 'after'), 'mid tiny')],
    [['Besluit samen: doorgaan, aanpassen of stoppen.', 'Decide together: continue, adjust or stop.'],
      drie(L('door', 'go on'), L('aanpassen', 'adjust'), L('stoppen', 'stop')) + persoon(120, 76)],
  ],
  'ai-werk-kennis-doorzoekbaar': [
    [['Kennis staat verspreid over mappen en mails.', 'Knowledge is spread over folders and emails.'],
      doc(14, 20) + doc(56, 50) + doc(98, 24) + doc(140, 56) + doc(182, 22)],
    [['Een goede kennishulp noemt de bron.', 'A good knowledge helper names the source.'],
      bot(20, L('Zie regeling 2026.', 'See policy 2026.'), 150) + doc(184, 14) + ok(200, 80)],
    [['Oude versies weg, eigenaar en datum erbij.', 'Old versions out, owner and date added.'],
      doc(20, 30) + nee(56, 90) + doc(90, 30) + nee(126, 90) + doc(160, 30) + ok(196, 90)],
    [['De hulp mag alleen tonen wat jij mag openen.', 'The helper may only show what you may open.'],
      doc(30, 30) + slot(120, 46) + persoon(180, 40)],
    [['Houd de kennis bij en meld foute antwoorden.', 'Maintain the knowledge and report wrong answers.'],
      doc(30, 30) + arrow(70, 52, 110, 52) + label(114, 40, 110, 24, L('bijwerken', 'update'))],
  ],
  'ai-werk-je-rol-en-je-loopbaan': [
    [['Beoordelen, vakkennis en samenwerken worden meer waard.', 'Judging, professional knowledge and working together gain value.'],
      drie(L('beoordelen', 'judge'), L('vak', 'trade'), L('samen', 'together')) + kromme('M40 104Q120 100 200 70')],
    [['Doe het eerst zelf, en vergelijk daarna met AI.', 'Do it yourself first, then compare with AI.'],
      persoon(40, 40) + doc(70, 30) + tx(124, 58, '↔', 'mid') + doc(144, 30) + chipje(184, 10, 'AI')],
    [['Tien minuten per week uitproberen helpt al.', 'Trying things for ten minutes a week already helps.'],
      klok(50, 56) + label(80, 44, 140, 26, L('10 min per week', '10 min a week'))],
    [['Praat met je werkgever over scholing en nieuwe taken.', 'Talk to your employer about training and new tasks.'],
      persoon(60, 40) + persoon(170, 40) + jij(80, L('scholing?', 'training?'), 90)],
    [['Neem collega’s mee, zodat niemand achterop raakt.', 'Bring colleagues along, so nobody falls behind.'],
      persoon(40, 50) + persoon(90, 50) + persoon(140, 50) + persoon(190, 50) + arrow(20, 20, 220, 20)],
  ],
};
