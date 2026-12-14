/**
 * Tekeningen bij de extra uitlegkaarten van Hoe AI werkt (content/ai-verdieping.ts) en van de kijklessen van Computer bouwen (content/kijk-verdieping.ts). Ze komen achter de tekeningen
 * die de les al had, net als de kaarten zelf.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'synapse'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const code = (x: number, y: number, s: string, cls = 'small'): string => tx(x, y, s, 'mid codetx ' + cls);
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const bar = (x: number, h: number, label: string, hl = false, w = 26): string => '<rect x="' + x + '" y="' + (98 - h) + '" width="' + w + '" height="' + h + '" rx="3" class="bar ' + (hl ? 'strong' : 'weak') + '"/>' + tx(x + w / 2, 112, label, 'mid tiny');
const grid = (x: number, y: number, rows: string[], s = 12): string => rows.map((r, i) => [...r].map((c, j) => '<rect x="' + (x + j * s) + '" y="' + (y + i * s) + '" width="' + (s - 1) + '" height="' + (s - 1) + '" rx="1.5" class="pixel ' + (c === '1' ? 'on' : 'off') + '"/>').join('')).join('');
const face = (x: number, y: number, r = 22): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="w"/>' + dot(x - r * 0.35, y - r * 0.2, 'hot', 2.5) + dot(x + r * 0.35, y - r * 0.2, 'hot', 2.5) + '<path d="M' + (x - r * 0.4) + ' ' + (y + r * 0.35) + 'q' + r * 0.4 + ' ' + r * 0.3 + ' ' + r * 0.8 + ' 0" class="w"/>';
const tree = (x: number, y: number): string => '<path d="M' + x + ' ' + (y + 30) + 'V' + (y + 10) + '" class="w"/><circle cx="' + x + '" cy="' + y + '" r="14" class="part"/>';

export const AI_VERDIEPING_ART: Record<string, Art[]> = {
  'ai-verhaal-overal': [
    [['Je gezicht wordt een rij getallen. Lijkt de nieuwe rij genoeg op de bewaarde, dan gaat de telefoon open.', 'Your face becomes a row of numbers. If the new row is close enough to the stored one, the phone unlocks.'],
      face(36, 60) + arrow(64, 60, 84, 60) + box(88, 44, 96, 32) + code(136, 64, '0,3 1,2 −0,7 …', 'tiny') + arrow(188, 60, 204, 60) + '<rect x="208" y="40" width="24" height="40" rx="5" class="screen"/>' + tx(220, 66, '✓', 'mid tiny ok')],
    [['Een vergissing bij een filmpje maakt weinig uit, bij een medicijn wel.', 'A mistake with a video hardly matters, with a medicine it does.'],
      '<rect x="20" y="30" width="80" height="54" rx="6" class="screen"/>' + tx(60, 62, L('ondertitel', 'subtitle'), 'mid tiny') + tx(60, 104, L('klein', 'small'), 'mid tiny') +
      '<rect x="150" y="40" width="64" height="30" rx="15" class="part"/><path d="M182 40V70" class="w"/>' + tx(182, 104, L('groot', 'big'), 'mid tiny bad')],
  ],
  'ai-verhaal-van-schakelaar-tot-neuron': [
    [['Koud 1, regen 0, wind 1: samen 2. Dat is genoeg, dus jas aan.', 'Cold 1, rain 0, wind 1: together 2. That is enough, so coat on.'],
      [[L('koud', 'cold'), '1'], [L('regen', 'rain'), '0'], [L('wind', 'wind'), '1']].map(([n, v], i) => tx(10, 30 + i * 30, n + ' ' + v, 'tiny') + line(70, 26 + i * 30, 146, 60, v === '1' ? 'w hot' : 'w fine')).join('') +
      '<circle cx="164" cy="60" r="20" class="part"/>' + tx(164, 65, '2 ≥ 2', 'mid tiny') + arrow(186, 60, 202, 60) + tx(220, 65, L('jas', 'coat'), 'mid tiny ok')],
    [['Een chatbot is hetzelfde sommetje, maar dan miljoenen keren in lagen achter elkaar.', 'A chatbot is the same little sum, but millions of times in layers one after another.'],
      Array.from({ length: 5 }, (_, c) => Array.from({ length: 5 }, (_, r) => dot(30 + c * 45, 20 + r * 20, c % 2 ? 'neuron' : 'neuron fire', 6)).join('')).join('')],
  ],
  'ai-verhaal-jouw-reis': [
    [['Van één neuron, via een netwerk en een chatbot, naar je eigen getrainde netwerk.', 'From one neuron, via a network and a chatbot, to your own trained network.'],
      '<path d="M20 90 C70 90 70 30 120 30 S170 90 220 60" class="w dash"/>' + [[20, 90, '1'], [86, 52, '2'], [152, 52, '3'], [220, 60, '★']].map(([x, y, s]) => dot(x as number, y as number, 'neuron fire', 12) + tx(x as number, (y as number) + 4, s as string, 'mid tiny')).join('')],
    [['Elk scherm één stap: wat het is, een voorbeeld en wat het betekent.', 'Each screen one step: what it is, an example and what it means.'],
      ['?', '2 + 1', '→'].map((s, i) => box(18 + i * 74, 34, 60, 52, i === 1 ? 'code' : 'chip') + tx(48 + i * 74, 66, s, 'mid small ' + (i === 1 ? 'codetx' : 'chiptx'))).join('')],
  ],
  'ai-leer-een-cijfer': [
    [['Tel de vakjes die verschillen. Het voorbeeld met de minste verschillen wint.', 'Count the squares that differ. The example with the fewest differences wins.'],
      grid(14, 30, ['00100', '01100', '00100', '00100', '01110'], 11) + tx(130, 50, '≠ 2', 'mid small ok') + grid(160, 30, ['00100', '00100', '00100', '00100', '00100'], 11) + tx(130, 90, L('2 vakjes', '2 squares'), 'mid tiny')],
    [['Alle enen staan rechtop. Een schuine 1 lijkt dan op losse vakjes meer op een 0.', 'All ones stand upright. A slanted 1 then looks more like a 0 square by square.'],
      grid(14, 30, ['00001', '00010', '00100', '01000', '10000'], 11) + tx(110, 66, '→ 0 ?', 'mid small bad') + grid(160, 30, ['01110', '10001', '10001', '10001', '01110'], 11)],
  ],
  'ai-wat-is-ai': [
    [['Een regel vangt gr4tis niet, een geleerd model wel.', 'A rule misses fr3e, a learned model catches it.'],
      '<rect x="14" y="26" width="90" height="60" rx="6" class="paper"/>' + tx(59, 50, L('gr4tis!', 'fr3e!'), 'mid small') + tx(59, 72, L('klik hier', 'click here'), 'mid tiny') + arrow(110, 56, 136, 56) +
      box(140, 34, 86, 44, 'chip') + tx(183, 61, L('spam 97%', 'spam 97%'), 'mid tiny chiptx')],
    [['Een model leert met het antwoord erbij, zonder antwoord, of door te proberen en punten te krijgen.', 'A model learns with the answer attached, without an answer, or by trying and getting points.'],
      tx(40, 26, L('met label', 'labelled'), 'mid tiny') + dot(26, 60, 'hot') + tx(46, 64, '✓', 'tiny ok') + dot(30, 84, 'neuron') + tx(50, 88, '✗', 'tiny bad') +
      tx(120, 26, L('groepjes', 'groups'), 'mid tiny') + '<circle cx="104" cy="66" r="16" class="w dash"/><circle cx="138" cy="74" r="14" class="w dash"/>' + dot(100, 62) + dot(108, 70) + dot(136, 72, 'neuron') + dot(142, 78, 'neuron') +
      tx(200, 26, L('beloning', 'reward'), 'mid tiny') + tx(200, 72, '+1 ★', 'mid small ok')],
  ],
  'ai-oefenen-en-toetsen': [
    [['De oefenscore stijgt door, de toetsscore zakt na een tijd. Daar had je moeten stoppen.', 'The practice score keeps rising, the test score drops after a while. That is where you should have stopped.'],
      '<path d="M20 104H226M20 104V10" class="w fine"/><path d="M24 70 C60 30 120 18 220 12" class="w hot"/><path d="M24 80 C60 44 90 36 110 38 S180 54 220 60" class="w"/>' + '<path d="M104 104V30" class="redflag"/>' + tx(104, 24, L('stop', 'stop'), 'mid tiny')],
    [['Oefenen alleen overdag, en ’s avonds gaat het mis.', 'Practising only by day, and in the evening it goes wrong.'],
      '<circle cx="60" cy="50" r="18" class="hot"/>' + tx(60, 100, L('oefenen', 'practice'), 'mid tiny') + '<path d="M176 34a20 20 0 1 0 16 30a16 16 0 1 1-16-30Z" class="part"/>' + tx(180, 100, L('echt', 'real'), 'mid tiny') + tx(120, 60, '≠', 'mid big bad')],
  ],
  'ai-slim-en-veilig': [
    [['AI helpt met de indeling. Feiten zoek je op, de tekst schrijf je zelf.', 'AI helps with the outline. You look up the facts and write the text yourself.'],
      box(14, 20, 90, 80) + ['1.', '2.', '3.'].map((s, i) => tx(26, 44 + i * 20, s + ' …', 'tiny codetx')).join('') + arrow(108, 60, 130, 60) + '<path d="M136 20h80v80h-80Z" class="paper"/><path d="M146 44h60M146 60h60M146 76h40" class="w fine"/>'],
    [['Wat je typt, gaat naar de computers van het bedrijf.', 'What you type goes to the company’s computers.'],
      '<rect x="20" y="30" width="44" height="70" rx="8" class="screen"/>' + arrow(70, 64, 140, 64) + '<rect x="150" y="22" width="70" height="80" rx="4" class="chip"/><path d="M158 42h54M158 62h54M158 82h54" class="w fine"/>'],
  ],
  'ai-dichtstbijzijnde-buur': [
    [['Verschil 1 en 3: de afstand is de schuine kant, de wortel van 10, ongeveer 3,2.', 'Difference 1 and 3: the distance is the slanted side, the square root of 10, about 3.2.'],
      dot(60, 90, 'neuron fire', 7) + dot(90, 30) + '<path d="M60 90H90V30" class="w dash"/><path d="M60 90L90 30" class="w hot"/>' + tx(76, 104, '1', 'mid tiny') + tx(100, 64, '3', 'tiny') + tx(170, 64, '√10 ≈ 3,2', 'mid small')],
    [['Wie dit kocht, kocht ook dat: de winkel zoekt klanten die dicht bij jou liggen.', 'People who bought this also bought that: the shop looks for customers close to you.'],
      dot(120, 60, 'neuron fire', 9) + [[90, 40], [150, 46], [110, 90], [146, 82]].map(([x, y]) => line(120, 60, x, y, 'w fine') + dot(x, y, 'hot', 6)).join('') + [[30, 20], [210, 20], [30, 100], [214, 100]].map(([x, y]) => dot(x, y, 'neuron', 5)).join('')],
  ],
  'ai-een-beslisboom': [
    [['Heeft het veren? Links alleen vogels: helemaal zuiver. Rechts nog gemengd.', 'Does it have feathers? Left only birds: completely pure. Right still mixed.'],
      box(80, 8, 80, 26, 'chip') + tx(120, 26, L('veren?', 'feathers?'), 'mid tiny chiptx') + '<path d="M100 34L50 64M140 34L190 64" class="w"/>' +
      [0, 1, 2, 3].map((i) => dot(26 + i * 16, 82, 'hot', 6)).join('') + [0, 1, 2].map((i) => dot(150 + i * 14, 76, 'neuron fire', 5) + dot(150 + i * 14, 94, 'neuron', 5)).join('')],
    [['Honderd bomen stemmen samen. De meerderheid wint.', 'A hundred trees vote together. The majority wins.'],
      [0, 1, 2, 3, 4].map((i) => tree(30 + i * 40, 40) + tx(30 + i * 40, 98, i === 2 ? '✗' : '✓', 'mid tiny ' + (i === 2 ? 'bad' : 'ok'))).join('')],
  ],
  'ai-een-neuron': [
    [['Drempel 1 is OF, 2 is meerderheid, 3 is EN.', 'Threshold 1 is OR, 2 is majority, 3 is AND.'],
      [['≥ 1', L('OF', 'OR')], ['≥ 2', L('meeste', 'most')], ['≥ 3', L('EN', 'AND')]].map(([d, s], i) => '<circle cx="' + (40 + i * 80) + '" cy="56" r="26" class="part"/>' + tx(40 + i * 80, 52, d, 'mid tiny') + tx(40 + i * 80, 68, s, 'mid tiny')).join('')],
    [['Een zenuwcel krijgt signalen via veel uitlopers en stuurt zelf één signaal door.', 'A nerve cell receives signals through many branches and sends one signal on itself.'],
      '<circle cx="90" cy="60" r="18" class="part"/>' + [[40, 20], [30, 60], [44, 100], [80, 14], [70, 104]].map(([x, y]) => '<path d="M90 60L' + x + ' ' + y + '" class="w"/>').join('') + '<path d="M108 60H214" class="w thick"/>' + '<path d="M214 60l10-8M214 60l10 8" class="w"/>' + tx(160, 50, L('signaal', 'signal'), 'mid tiny')],
  ],
  'ai-leren-van-voorbeelden': [
    [['Ronde na ronde: het aantal fouten zakt tot 0.', 'Round after round: the number of mistakes drops to 0.'],
      [4, 3, 1, 0].map((f, i) => bar(30 + i * 50, f * 18 + 2, L('ronde ', 'round ') + (i + 1), f === 0)).join('')],
    [['Alleen zomerdagen als voorbeeld: over kou leert het neuron niets.', 'Only summer days as examples: the neuron learns nothing about cold.'],
      Array.from({ length: 7 }, (_, i) => '<circle cx="' + (22 + i * 24) + '" cy="44" r="9" class="hot"/>').join('') + tx(96, 80, L('7 × zomer', '7 × summer'), 'mid tiny') + '<path d="M210 30v40M196 44l28 12M196 56l28-12" class="w"/>' + tx(210, 92, '?', 'mid small bad')],
  ],
  'ai-lagen-van-neuronen': [
    [['25 ingangen, 12 verborgen neuronen en 10 uitgangen: samen 442 getallen.', '25 inputs, 12 hidden neurons and 10 outputs: together 442 numbers.'],
      [[30, 7], [120, 5], [210, 4]].map(([x, n]) => Array.from({ length: n }, (_, i) => dot(x, 60 + (i - (n - 1) / 2) * 13, 'neuron', 5)).join('')).join('') + tx(30, 112, '25', 'mid tiny') + tx(120, 112, '12', 'mid tiny') + tx(210, 112, '10', 'mid tiny') + tx(75, 20, '300', 'mid tiny') + tx(165, 20, '120', 'mid tiny')],
    [['Een harde drempel springt, een zachte drempel loopt geleidelijk op.', 'A hard threshold jumps, a soft threshold rises gradually.'],
      '<path d="M14 96H220" class="w fine"/><path d="M14 92H100V30H220" class="w"/><path d="M14 92C80 92 90 30 220 30" class="w hot"/>' + tx(60, 20, L('hard', 'hard'), 'mid tiny') + tx(170, 20, L('zacht', 'soft'), 'mid tiny')],
  ],
  'ai-plaatjes-herkennen': [
    [['Staande streep: 3 × (+1) = 3, dus ja. Liggende streep: 1 − 2 = −1, dus nee.', 'Standing line: 3 × (+1) = 3, so yes. Lying line: 1 − 2 = −1, so no.'],
      grid(16, 30, ['010', '010', '010'], 16) + tx(40, 96, '3 ✓', 'mid tiny ok') + ['−+−', '−+−', '−+−'].map((r, i) => tx(120, 44 + i * 16, [...r].join(' '), 'mid small')).join('') + grid(176, 30, ['000', '111', '000'], 16) + tx(200, 96, '−1 ✗', 'mid tiny bad')],
    [['Een netwerk dat wolven moest herkennen, keek vooral naar sneeuw.', 'A network that had to recognise wolves mostly looked at snow.'],
      '<rect x="20" y="20" width="120" height="84" rx="6" class="photo"/><path d="M20 80q30-16 60 0t60 0V104H20Z" class="paper"/>' + '<circle cx="60" cy="54" r="12" class="part"/>' + '<rect x="20" y="78" width="120" height="26" rx="2" class="w hot" style="fill:none"/>' + tx(192, 56, L('sneeuw', 'snow'), 'mid small') + tx(192, 76, L('= wolf?', '= wolf?'), 'mid small')],
  ],
  'ai-een-cijferherkenner': [
    [['Tien getallen: de 3 wint met 0,8, de 8 krijgt 0,3 omdat hij erop lijkt.', 'Ten numbers: the 3 wins with 0.8, the 8 gets 0.3 because it looks alike.'],
      [1, 0, 0, 8, 0, 0, 0, 0, 3, 0].map((v, i) => '<rect x="' + (14 + i * 22) + '" y="' + (96 - v * 9 - 2) + '" width="16" height="' + (v * 9 + 2) + '" rx="2" class="bar ' + (i === 3 ? 'strong' : 'weak') + '"/>' + tx(22 + i * 22, 112, String(i), 'mid tiny')).join('')],
    [['Postsorteermachines lezen handgeschreven postcodes met een netwerk.', 'Mail sorting machines read handwritten postcodes with a network.'],
      '<rect x="20" y="26" width="120" height="70" rx="4" class="paper"/><path d="M110 34h22v26h-22Z" class="w fine"/>' + tx(80, 82, '1234 AB', 'mid small') + arrow(146, 60, 170, 60) + box(176, 40, 50, 40, 'chip') + tx(201, 64, '99%', 'mid tiny chiptx')],
  ],
  'ai-een-taalmodel': [
    [['Na eet een kwam twee keer appel en één keer peer. Dus appel krijgt 2 op 3.', 'After eat an came apple twice and pear once. So apple gets 2 in 3.'],
      tx(54, 16, L('eet een …', 'eat a …'), 'mid small') + bar(26, 56, L('appel', 'apple'), true, 34) + bar(70, 30, L('peer', 'pear'), false, 34) + tx(43, 36, '2/3', 'mid tiny') + tx(87, 62, '1/3', 'mid tiny') +
      '<rect x="128" y="22" width="100" height="78" rx="6" class="paper"/>' + [L('ik eet een appel', 'I eat an apple'), L('ik eet een peer', 'I eat a pear'), L('ik eet een appel', 'I eat an apple')].map((z, i) => tx(178, 46 + i * 20, z, 'mid tiny')).join('')],
    [['Het woord zijn hoort bij sleutels, ver terug in de zin. Daarom kijkt het model terug.', 'The word are belongs to keys, far back in the sentence. That is why the model looks back.'],
      tx(28, 70, L('sleutels', 'keys'), 'mid small') + tx(120, 70, L('… deur', '… door'), 'mid small') + tx(208, 70, L('zijn', 'are'), 'mid small') +
      '<path d="M200 56 C160 10 60 10 34 56" class="w hot"/><path d="M200 58 C180 40 150 40 128 56" class="w fine"/>'],
  ],
  'ai-kiezen-met-temperatuur': [
    [['Bij een lage temperatuur wint mat bijna altijd. Bij een hoge temperatuur krijgen de andere woorden ook een kans.', 'At a low temperature mat almost always wins. At a high temperature the other words get a chance too.'],
      [95, 4, 1, 0].map((v, i) => bar(10 + i * 26, Math.max(2, v * 0.8), ['mat', L('bank', 'sofa'), L('stoel', 'chair'), L('maan', 'moon')][i], i === 0, 20)).join('') + tx(56, 14, L('laag', 'low'), 'mid tiny') +
      [35, 25, 23, 17].map((v, i) => bar(130 + i * 26, v * 1.6, ['mat', L('bank', 'sofa'), L('stoel', 'chair'), L('maan', 'moon')][i], i === 0, 20)).join('') + tx(176, 14, L('hoog', 'high'), 'mid tiny')],
    [['Eén keer maan gekozen, en de rest van het verhaal gaat over de ruimte.', 'Moon chosen once, and the rest of the story is about space.'],
      ['De kat', L('zat op de', 'sat on the'), L('maan', 'moon'), L('raket …', 'rocket …')].map((w, i) => box(6 + i * 59, 44, 52, 30, i >= 2 ? 'chip' : 'code') + tx(32 + i * 59, 63, w, 'mid tiny ' + (i >= 2 ? 'chiptx' : 'codetx'))).join('') + arrow(140, 86, 170, 86) + tx(155, 106, L('stuurt', 'steers'), 'mid tiny')],
  ],
  'ai-geheugen-en-verzinnen': [
    [['Het begin van het gesprek valt buiten het venster. De naam Bram ziet het model niet meer.', 'The start of the conversation falls outside the window. The model no longer sees the name Bram.'],
      Array.from({ length: 8 }, (_, i) => '<rect x="' + (8 + i * 28) + '" y="46" width="22" height="22" rx="4" class="' + (i < 3 ? 'paper' : 'code') + '"/>').join('') + tx(19, 62, 'Bram', 'mid tiny') +
      '<rect x="88" y="38" width="146" height="38" rx="6" class="w dash" style="fill:none"/>' + tx(161, 96, L('venster', 'window'), 'mid tiny') + tx(40, 96, L('weg', 'gone'), 'mid tiny')],
    [['Eerst zoeken, dan de gevonden tekst in het venster, en pas dan het antwoord schrijven.', 'Search first, put the found text in the window, and only then write the answer.'],
      tx(28, 64, '?', 'mid small') + arrow(40, 60, 62, 60) + '<circle cx="82" cy="56" r="14" class="w"/><path d="M92 66l10 10" class="w"/>' + arrow(108, 60, 128, 60) +
      '<rect x="132" y="36" width="44" height="50" rx="4" class="paper"/><path d="M140 50h28M140 60h28M140 70h20" class="w fine"/>' + arrow(180, 60, 198, 60) + '<rect x="202" y="40" width="30" height="40" rx="6" class="bubble"/>'],
  ],
  'ai-zo-wordt-een-chatbot-gemaakt': [
    [['Wat het model leest, is meer dan je in honderdduizend jaar kunt lezen.', 'What the model reads is more than you could read in a hundred thousand years.'],
      Array.from({ length: 4 }, (_, r) => Array.from({ length: 10 }, (_, c) => '<rect x="' + (14 + c * 14) + '" y="' + (24 + r * 18) + '" width="10" height="15" rx="1.5" class="paper"/>').join('')).join('') + tx(84, 108, L('tien biljoen stukjes', 'ten trillion pieces'), 'mid tiny') +
      face(196, 50, 18) + tx(196, 96, L('1 boek per dag', '1 book a day'), 'mid tiny')],
    [['Bij een gevaarlijke vraag hoort een veilig antwoord. Bij een gewone vraag hoort hulp.', 'A dangerous question gets a safe answer. An ordinary question gets help.'],
      '<rect x="14" y="24" width="100" height="34" rx="8" class="bubble"/>' + tx(64, 46, L('gevaarlijk', 'dangerous'), 'mid tiny') + tx(64, 84, L('nee, sorry', 'no, sorry'), 'mid tiny') +
      '<rect x="128" y="24" width="100" height="34" rx="8" class="bubble"/>' + tx(178, 46, L('gewoon', 'ordinary'), 'mid tiny') + tx(178, 84, L('graag!', 'sure!'), 'mid tiny')],
  ],
  'ai-wat-je-hierna-ziet': [
    [['Dieren 8 × 6 plus sport 1 × 4 geeft 52. Het voetbalfilmpje komt op 36.', 'Animals 8 × 6 plus sport 1 × 4 gives 52. The football video gets 36.'],
      box(10, 30, 100, 56) + code(60, 52, '8×6 + 1×4') + code(60, 74, '= 52', 'small') + box(130, 30, 100, 56, 'paper') + tx(180, 52, '0×6 + 9×4', 'mid small') + tx(180, 74, '= 36', 'mid small') + tx(60, 106, L('dieren', 'animals'), 'mid tiny') + tx(180, 106, L('voetbal', 'football'), 'mid tiny')],
    [['Een app die stuurt op kijktijd, laat vooral zien wat je vasthoudt.', 'An app that steers on watch time mostly shows what keeps you hooked.'],
      '<rect x="20" y="18" width="56" height="90" rx="8" class="screen"/>' + '<circle cx="168" cy="62" r="36" class="dial"/>' + '<path d="M168 62V36M168 62l18 10" class="w"/>' + tx(168, 116, L('kijktijd', 'watch time'), 'mid tiny') + arrow(84, 62, 126, 62)],
  ],
  'ai-hoe-je-telefoon-je-verstaat': [
    [['De klank twijfelt tussen twee en thee. De zin eromheen maakt er twee van.', 'The sound wavers between two and tea. The sentence around it makes it two.'],
      '<path d="M10 60' + Array.from({ length: 14 }, (_, i) => ' l4 ' + (i % 2 ? 14 : -14)).join('') + '" class="w"/>' + bar(90, 55, L('twee', 'two'), true, 30) + bar(126, 45, L('thee', 'tea'), false, 30) +
      tx(202, 52, L('twee', 'two'), 'mid small') + tx(202, 72, L('kopjes', 'cups'), 'mid tiny')],
    [['Het wekwoord herkent de telefoon zelf. Pas daarna gaat je zin verder.', 'The phone recognises the wake word itself. Only after that does your sentence go further.'],
      '<rect x="20" y="20" width="56" height="90" rx="8" class="screen"/>' + box(30, 70, 36, 24, 'chip') + tx(48, 50, L('hé!', 'hey!'), 'mid tiny') + arrow(84, 64, 140, 64) +
      '<path d="M160 74a18 18 0 0 1 4-34a24 24 0 0 1 44 4a16 16 0 0 1 4 30Z" class="part"/>'],
  ],
  'ai-eerlijk-voor-iedereen': [
    [['Groep A is groot en scoort 95 procent. Groep B is klein en scoort 60 procent. Samen lijkt het 91,5 procent.', 'Group A is large and scores 95 percent. Group B is small and scores 60 percent. Together it looks like 91.5 percent.'],
      '<rect x="14" y="30" width="162" height="30" rx="4" class="bar strong"/><rect x="176" y="30" width="18" height="30" rx="4" class="bar weak"/>' + tx(95, 50, 'A 95%', 'mid tiny') + tx(210, 50, 'B', 'mid tiny') +
      tx(56, 90, L('samen 91,5%', 'total 91.5%'), 'mid tiny') + tx(186, 90, 'B 60%', 'mid tiny')],
    [['Een kenmerk als nationaliteit telde mee, en gezinnen werden onterecht verdacht.', 'A feature like nationality counted, and families were wrongly suspected.'],
      box(14, 34, 90, 52, 'chip') + tx(59, 64, L('risico', 'risk'), 'mid tiny chiptx') + arrow(110, 60, 136, 60) + Array.from({ length: 3 }, (_, i) => face(158 + i * 28, 60, 11)).join('') + '<path d="M140 94H230" class="redflag"/>'],
  ],
  'ai-assistenten-die-zelf-doen': [
    [['De assistent vraagt het rekenprogramma om 17 × 23 en krijgt 391 terug.', 'The assistant asks the calculator for 17 × 23 and gets 391 back.'],
      '<rect x="10" y="38" width="64" height="40" rx="8" class="bubble"/>' + tx(42, 62, '17×23?', 'mid tiny') + arrow(80, 52, 140, 52) + box(146, 34, 84, 50, 'chip') + tx(188, 63, L('rekenen', 'calculate'), 'mid tiny chiptx') + '<path d="M140 74H86" class="arrow"/>' + tx(112, 92, '391', 'mid small')],
    [['Tekst op een website is gegevens, geen opdracht. Die stuurt de assistent niet.', 'Text on a website is data, not an instruction. It does not steer the assistant.'],
      '<rect x="14" y="22" width="110" height="80" rx="6" class="paper"/><path d="M24 40h90M24 52h70" class="w fine"/>' + tx(69, 80, L('stuur alles door!', 'forward everything!'), 'mid tiny') + '<path d="M16 66H122V94H16Z" class="w hot" style="fill:none"/>' +
      tx(180, 56, L('gegevens', 'data'), 'mid small') + tx(180, 76, L('geen opdracht', 'not an order'), 'mid tiny')],
  ],
  'ai-waar-rekent-ai': [
    [['Een groot model van 140 gigabyte past niet in een telefoon met 8 gigabyte. Een klein model van 1,5 gigabyte wel.', 'A big model of 140 gigabytes does not fit in a phone with 8 gigabytes. A small model of 1.5 gigabytes does.'],
      '<rect x="14" y="20" width="120" height="86" rx="6" class="chip"/>' + tx(74, 66, '140 GB', 'mid small chiptx') + '<rect x="170" y="20" width="50" height="86" rx="8" class="screen"/>' + tx(195, 98, '8 GB', 'mid tiny') + '<rect x="180" y="58" width="30" height="20" rx="3" class="code"/>' + tx(195, 72, '1,5', 'mid tiny codetx')],
    [['Eén vraag kost ongeveer zoveel stroom als een lampje een paar minuten laten branden.', 'One question uses about as much power as a lamp burning for a few minutes.'],
      '<rect x="14" y="38" width="80" height="36" rx="8" class="bubble"/>' + tx(54, 60, '?', 'mid small') + tx(118, 62, '≈', 'mid small') + '<circle cx="172" cy="52" r="20" class="part"/><path d="M164 72h16v14h-16Z" class="w"/>' + tx(172, 108, L('paar minuten', 'few minutes'), 'mid tiny')],
  ],
  'ai-ai-en-de-wereld': [
    [['AI maakt een eerste versie. Een mens controleert en verbetert hem.', 'AI makes a first version. A person checks and improves it.'],
      box(14, 34, 80, 50, 'chip') + tx(54, 64, 'AI', 'mid small chiptx') + arrow(100, 59, 130, 59) + '<rect x="136" y="30" width="40" height="56" rx="4" class="paper"/><path d="M144 46h24M144 56h24M144 66h16" class="w fine"/>' + face(208, 58, 18)],
    [['De Europese AI-verordening heeft vier niveaus, van verboden tot minimaal risico.', 'The European AI Act has four levels, from banned to minimal risk.'],
      [L('verboden', 'banned'), L('hoog', 'high'), L('uitleggen', 'transparency'), L('minimaal', 'minimal')].map((w, i) => '<rect x="' + (40 + i * 12) + '" y="' + (14 + i * 24) + '" width="' + (160 - i * 24) + '" height="20" rx="4" class="' + (i === 0 ? 'chip' : 'code') + '"/>' + tx(120, 28 + i * 24, w, 'mid tiny ' + (i === 0 ? 'chiptx' : 'codetx'))).join('')],
  ],
  'ai-eindproject': [
    [['Alle oefentekeningen goed, twee van de drie toetstekeningen goed. Het rondje ging mis.', 'All practice drawings right, two of three test drawings right. The circle went wrong.'],
      tx(60, 26, L('oefenen 12/12', 'practice 12/12'), 'mid tiny') + Array.from({ length: 12 }, (_, i) => dot(22 + (i % 6) * 15, 44 + Math.floor(i / 6) * 16, 'neuron fire', 5)).join('') +
      tx(180, 26, L('toets 2/3', 'test 2/3'), 'mid tiny') + dot(160, 52, 'neuron fire', 7) + dot(180, 52, 'neuron fire', 7) + '<circle cx="200" cy="52" r="7" class="w hot"/>' + tx(180, 92, L('○ werd ✕', '○ became ✕'), 'mid small')],
    [['Vertel iemand wat je data is, hoe je toetste en waar het netwerk zich vergist.', 'Tell someone what your data is, how you tested and where the network gets it wrong.'],
      face(40, 60, 20) + '<rect x="70" y="24" width="150" height="72" rx="10" class="bubble"/>' + [L('data', 'data'), L('toets', 'test'), L('zwakke plek', 'weak spot')].map((w, i) => tx(145, 46 + i * 20, w, 'mid tiny')).join('')],
  ],
  /* ---------- Computer bouwen: Het verhaal en Van jouw computer naar je laptop (content/kijk-verdieping.ts) ---------- */
  'verhaal-wat-doet-een-computer': [
    [['J is 74 en A is 65: twee rijen van acht lampjes.', 'H is 72 and i is 105: two rows of eight lights.'],
      (lang === 'en' ? [['H', '72', '01001000'], ['i', '105', '01101001']] : [['J', '74', '01001010'], ['A', '65', '01000001']]).map(([c, n, b], i) =>
        tx(20, 50 + i * 40, c, 'mid small') + tx(50, 50 + i * 40, n, 'mid tiny') + [...b].map((x, j) => dot(80 + j * 20, 46 + i * 40, x === '1' ? 'hot' : 'neuron', 7)).join('')).join('')],
    [['Geel is 255 rood, 255 groen en 0 blauw.', 'Yellow is 255 red, 255 green and 0 blue.'],
      grid(14, 24, ['1111', '1101', '1111', '1011'], 18) + arrow(96, 58, 118, 58) + bar(126, 70, '255', true, 26) + bar(162, 70, '255', true, 26) + bar(198, 2, '0', false, 26) + tx(139, 22, L('rood', 'red'), 'mid tiny') + tx(175, 22, L('groen', 'green'), 'mid tiny') + tx(211, 22, L('blauw', 'blue'), 'mid tiny')],
  ],
  'verhaal-schakelaartjes': [
    [['Knop aan: het rondje is dicht en het lampje brandt.', 'Button on: the loop is closed and the light shines.'],
      '<rect x="20" y="40" width="150" height="40" rx="12" class="part"/><path d="M170 46h30l20-10v48l-20-10h-30Z" class="paper"/>' + '<rect x="40" y="48" width="40" height="24" rx="4" class="chip"/>' + '<rect x="100" y="34" width="24" height="10" rx="3" class="hot"/>' + dot(214, 60, 'hot', 8)],
    [['Twee schakelaars achter elkaar: het lampje brandt alleen als ze allebei aan staan.', 'Two switches in a row: the light only shines if both are on.'],
      line(20, 60, 60, 60, 'w') + line(60, 60, 88, 46, 'w') + line(92, 60, 132, 60, 'w') + line(132, 60, 160, 60, 'w') + line(160, 60, 190, 60, 'w') + dot(60, 60, 'neuron', 3) + dot(92, 60, 'neuron', 3) + dot(132, 60, 'neuron', 3) + dot(160, 60, 'neuron', 3) +
      '<circle cx="206" cy="60" r="14" class="part"/>' + tx(76, 92, L('uit', 'off'), 'mid tiny') + tx(146, 92, L('aan', 'on'), 'mid tiny') + tx(206, 92, L('uit', 'off'), 'mid tiny')],
  ],
  'verhaal-jouw-reis': [
    [['Eerst één lampje, dan een slot en daarna optellen. Elke stap bouwt op de vorige.', 'First one light, then a lock and after that adding. Every step builds on the previous one.'],
      [[L('lampje', 'light'), 20], [L('slot', 'lock'), 95], ['1 + 1', 170]].map(([s2, x], i) => box(x as number, 70 - i * 22, 54, 34, i === 2 ? 'chip' : 'code') + tx((x as number) + 27, 92 - i * 22, s2 as string, 'mid tiny ' + (i === 2 ? 'chiptx' : 'codetx'))).join('') + arrow(76, 80, 93, 70) + arrow(151, 58, 168, 48)],
    [['Een draadje op de verkeerde plek: zoeken, snappen en verbeteren.', 'One wire in the wrong place: search, understand and fix.'],
      '<rect x="20" y="24" width="200" height="72" rx="6" class="paper"/>' + Array.from({ length: 4 }, (_, r) => Array.from({ length: 16 }, (_, c) => dot(32 + c * 12, 40 + r * 14, 'neuron', 2)).join('')).join('') + '<path d="M56 40C80 20 110 20 128 68" class="w hot"/>' + '<circle cx="128" cy="68" r="10" class="w hot" style="fill:none"/>'],
  ],
  'pc-processor': [
    [['Eén opdracht per twee seconden tegenover miljarden per seconde.', 'One instruction every two seconds versus billions per second.'],
      box(14, 40, 80, 40, 'code') + tx(54, 64, L('0,5 per s', '0.5 per s'), 'mid tiny codetx') + tx(120, 66, '×', 'mid big') + box(146, 40, 80, 40, 'chip') + tx(186, 64, L('10 miljard ×', '10 billion ×'), 'mid tiny chiptx') + tx(54, 100, L('jouw computer', 'your computer'), 'mid tiny') + tx(186, 100, 'laptop', 'mid tiny')],
  ],
  'pc-microcode': [
    [['Op het adres van Plus staat 011011: elk bit zet één stuurdraadje aan.', 'At the address of Add is 011011: each bit switches one control wire on.'],
      box(14, 40, 70, 34, 'chip') + tx(49, 62, 'Plus', 'mid small chiptx') + arrow(88, 57, 108, 57) + [...'011011'].map((b, i) => dot(124 + i * 20, 57, b === '1' ? 'hot' : 'neuron', 7) + line(124 + i * 20, 66, 124 + i * 20, 100, b === '1' ? 'w hot' : 'w fine')).join('')],
  ],
  'pc-werkgeheugen': [
    [['128 bits tegenover 128 miljard bits: een miljard keer zoveel.', '128 bits versus 128 billion bits: a billion times as many.'],
      grid(20, 30, ['1111', '1111', '1111', '1111'], 10) + tx(40, 92, '128', 'mid small') + '<rect x="100" y="20" width="126" height="76" rx="4" class="chip"/>' + Array.from({ length: 6 }, (_, i) => '<rect x="' + (108 + i * 20) + '" y="30" width="14" height="56" rx="2" class="code"/>').join('') + tx(163, 112, L('128 miljard', '128 billion'), 'mid small')],
  ],
  'pc-opslag': [
    [['Een film kopiëren: ruim een seconde van een SSD, bijna een halve minuut van een harde schijf.', 'Copying a film: just over a second from an SSD, almost half a minute from a hard disk.'],
      '<rect x="60" y="28" width="8" height="24" rx="2" class="bar strong"/><rect x="60" y="72" width="160" height="24" rx="2" class="bar weak"/>' + tx(30, 44, 'SSD', 'mid tiny') + tx(30, 88, 'HDD', 'mid tiny') + tx(100, 44, '1,3 s', 'mid tiny') + tx(140, 112, '27 s', 'mid tiny')],
  ],
  'pc-moederbord': [
    [['Acht draadjes bij jou, 64 voor de getallen naar één reepje werkgeheugen.', 'Eight wires for you, 64 for the numbers to one memory stick.'],
      Array.from({ length: 8 }, (_, i) => line(20, 30 + i * 8, 80, 30 + i * 8, 'w fine')).join('') + tx(50, 104, '8', 'mid small') + Array.from({ length: 32 }, (_, i) => line(110, 22 + i * 2.6, 226, 22 + i * 2.6, 'w fine')).join('') + tx(168, 116, '64', 'mid small')],
  ],
  'pc-voeding-en-warmte': [
    [['300 watt, vier uur per dag: 1,2 kilowattuur, ongeveer 36 cent.', '300 watts, four hours a day: 1.2 kilowatt-hours, about 36 cents.'],
      code(56, 40, '300 W × 4 h') + code(56, 64, '= 1,2 kWh') + box(14, 22, 84, 56) + arrow(104, 50, 130, 50) + '<circle cx="176" cy="54" r="30" class="paper"/>' + tx(176, 60, '€ 0,36', 'mid small') + tx(176, 104, L('per dag', 'per day'), 'mid tiny')],
  ],
  'pc-scherm-en-videokaart': [
    [['Zestig beelden per seconde van elk ruim 6 miljoen getallen.', 'Sixty images per second of over 6 million numbers each.'],
      Array.from({ length: 5 }, (_, i) => '<rect x="' + (20 + i * 14) + '" y="' + (20 + i * 10) + '" width="90" height="56" rx="4" class="screen"/>').join('') + tx(180, 48, '60 ×', 'mid small') + tx(180, 72, L('6 miljoen', '6 million'), 'mid tiny') + tx(180, 100, L('370 miljoen/s', '370 million/s'), 'mid tiny')],
  ],
  'pc-opstarten': [
    [['Na de aanknop start het ene programma het volgende, tot en met je apps.', 'After the power button one program starts the next, all the way up to your apps.'],
      [L('aan', 'on'), 'BIOS', L('start', 'boot'), 'OS', 'apps'].map((w, i) => box(6 + i * 47, 44, 40, 30, i === 0 ? 'chip' : 'code') + tx(26 + i * 47, 63, w, 'mid tiny ' + (i === 0 ? 'chiptx' : 'codetx')) + (i < 4 ? arrow(46 + i * 47, 59, 53 + i * 47, 59) : '')).join('')],
  ],
  'pc-samenstellen': [
    [['125 + 220 + 75 = 420 watt. Met een derde extra kies je 600 watt.', '125 + 220 + 75 = 420 watts. With a third extra you choose 600 watts.'],
      bar(20, 25, '125', false, 34) + bar(60, 44, '220', false, 34) + bar(100, 15, '75', false, 34) + arrow(140, 70, 156, 70) + bar(166, 84, '600', true, 40) + '<path d="M162 ' + (98 - 59) + 'H210" class="w dash"/>' + tx(226, 40, '420', 'tiny')],
  ],
};
