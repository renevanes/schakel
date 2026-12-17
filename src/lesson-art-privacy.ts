/**
 * Tekeningen bij Informatie en privacy (content/privacy-lessen.ts): één per uitlegkaart.
 * viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const line = (x: number, y: number, w: number, cls = 'w fine'): string => '<path d="M' + x + ' ' + y + 'h' + w + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
/** Een webpagina met een paar regels tekst. */
const page = (x: number, y: number, w = 40, h = 50, rows = 4, cls = 'paper'): string => box(x, y, w, h, cls) + Array.from({ length: rows }, (_, i) => line(x + 6, y + 12 + i * 9, w - 12 - (i % 2) * 8)).join('');
const phone = (x: number, y: number, w = 44, h = 84): string => box(x, y, w, h, 'part') + box(x + 4, y + 10, w - 8, h - 22, 'screen');
const person = (x: number, y: number, cls = 'node'): string => '<circle cx="' + x + '" cy="' + (y - 10) + '" r="7" class="' + cls + '"/><path d="M' + (x - 11) + ' ' + (y + 12) + 'a11 11 0 0 1 22 0" class="w"/>';
const lock = (x: number, y: number, open = false): string => '<path d="M' + (x - 7) + ' ' + y + 'v-7a7 7 0 0 1 14 0' + (open ? 'v-4' : 'v7') + '" class="w"/><rect x="' + (x - 10) + '" y="' + y + '" width="20" height="15" rx="3" class="lockbody"/>';
const server = (x: number, y: number): string => [0, 1, 2].map((i) => box(x, y + i * 18, 44, 14, 'chip')).join('') + [0, 1, 2].map((i) => '<circle cx="' + (x + 36) + '" cy="' + (y + 7 + i * 18) + '" r="2" class="hot"/>').join('');
const photo = (x: number, y: number, w = 60, h = 44): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="photo"/><path d="M' + x + ' ' + (y + h) + 'l' + w * 0.3 + ' -' + h * 0.55 + 'l' + w * 0.2 + ' ' + h * 0.3 + 'l' + w * 0.15 + ' -' + h * 0.2 + 'l' + w * 0.35 + ' ' + h * 0.45 + 'z" class="mountain"/>';
const bubble = (x: number, y: number, w: number, h: number): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="bubble"/>';

export const PRIVACY_ART: Record<string, Art[]> = {
  'net-hoe-een-zoekmachine-kiest': [
    [['De zoekrobot leest pagina’s en zet elk woord in de zoekindex, met de pagina’s waar het staat.', 'The search robot reads pages and puts every word in the search index, with the pages it is on.'],
      page(10, 14, 36, 42) + page(22, 58, 36, 42) + page(54, 30, 36, 42) + arrow(98, 60, 122, 60) + box(130, 16, 100, 88, 'paper') +
      tx(140, 36, L('fiets', 'bike'), 'small') + tx(184, 36, '3, 8, 21', 'tiny') + tx(140, 60, L('pizza', 'pizza'), 'small') + tx(184, 60, '5, 12', 'tiny') + tx(140, 84, L('wolk', 'cloud'), 'small') + tx(184, 84, '2, 9', 'tiny')],
    [['Links van andere sites tellen als stemmen. De pagina met de meeste stemmen komt hoger.', 'Links from other sites count as votes. The page with the most votes goes higher.'],
      [0, 1, 2, 3].map((i) => box(120, 14 + i * 24, 110, 18, i === 0 ? 'hot' : 'paper')).join('') + tx(175, 27, '1', 'mid small') +
      [[30, 20], [20, 60], [40, 100], [70, 40]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="8" class="node"/>' + arrow(x + 8, y, 116, 23)).join('')],
    [['Bovenaan staan vaak eerst advertenties met een klein woordje erbij, en soms een samenvatting van een AI.', 'At the top there are often adverts with a small word next to them, and sometimes a summary by an AI.'],
      box(14, 8, 212, 104, 'screen') + box(24, 18, 192, 18, 'hot') + tx(32, 31, L('Gesponsord', 'Sponsored'), 'tiny') + bubble(24, 42, 192, 26) + tx(32, 59, L('AI: kort antwoord …', 'AI: short answer …'), 'tiny') +
      [0, 1].map((i) => line(24, 82 + i * 14, 150 - i * 30, 'w')).join('')],
    [['Twee mensen zoeken hetzelfde en krijgen een andere lijst, omdat ze ergens anders zijn.', 'Two people search for the same thing and get a different list, because they are somewhere else.'],
      phone(30, 18) + phone(160, 18) + [0, 1, 2].map((i) => box(38, 34 + i * 16, 28, 10, i === 0 ? 'hot' : 'paper') + box(168, 34 + i * 16, 28, 10, i === 1 ? 'hot' : 'paper')).join('') +
      tx(52, 116, 'A', 'mid small') + tx(182, 116, 'B', 'mid small') + tx(120, 64, '≠', 'mid big')],
  ],
  'net-een-bron-nakijken': [
    [['Kijk eerst wie iets schreef, en of je de schrijver kunt bereiken.', 'First check who wrote something, and whether you can reach the writer.'],
      page(24, 12, 90, 96, 7) + person(170, 56) + tx(170, 92, L('wie?', 'who?'), 'mid small') + tx(200, 36, '?', 'mid big one')],
    [['Twee bronnen in hun eigen woorden is een bevestiging. Tien kopieën zijn samen nog één bron.', 'Two sources in their own words is a confirmation. Ten copies together are still one source.'],
      page(12, 14, 34, 44, 3) + page(56, 14, 34, 44, 4) + tx(51, 76, '✓', 'mid ok') +
      [0, 1, 2, 3].map((i) => page(130 + i * 12, 14 + i * 8, 34, 44, 3)).join('') + tx(170, 106, '= 1', 'mid small')],
    [['Een oud bericht kan opnieuw rondgaan alsof het net gebeurd is. Kijk naar de datum.', 'An old message can go round again as if it just happened. Look at the date.'],
      page(20, 14, 80, 92, 6) + box(28, 18, 50, 14, 'hot') + tx(53, 29, '2019', 'mid tiny') + arrow(110, 60, 140, 60) +
      box(150, 30, 70, 60, 'screen') + line(150, 46, 70, 'w') + tx(185, 76, '2026', 'mid')],
    [['Een bericht dat je opjaagt, wil dat je snel doorstuurt. Wacht dan even.', 'A message that rushes you wants you to pass it on quickly. So wait a moment.'],
      bubble(14, 22, 110, 50) + tx(69, 54, '!!!', 'mid big one') + '<path d="M130 47h20m-6-6 6 6-6 6" class="arrow"/>' +
      '<circle cx="190" cy="50" r="28" class="paper"/><path d="M190 50V32M190 50l12 8" class="w"/>' + tx(190, 100, L('even wachten', 'wait a moment'), 'mid tiny')],
  ],
  'net-een-foto-nakijken': [
    [['Met omgekeerd zoeken vind je waar dezelfde foto eerder stond.', 'With a reverse search you find where the same photo appeared before.'],
      photo(14, 30) + arrow(82, 52, 106, 52) + '<circle cx="124" cy="48" r="12" class="paper"/><path d="M133 57l10 10" class="w thick"/>' +
      [0, 1, 2].map((i) => box(156, 16 + i * 30, 70, 24, 'paper') + tx(191, 32 + i * 30, ['2019', '2021', '2026'][i], 'mid tiny' + (i === 0 ? ' one' : ''))).join('')],
    [['Een AI kan een foto maken van iets wat nooit gebeurde: een deepfake.', 'An AI can make a photo of something that never happened: a deepfake.'],
      bubble(14, 40, 80, 36) + tx(54, 62, L('een zin', 'a sentence'), 'mid tiny') + arrow(100, 58, 124, 58) + box(130, 36, 30, 44, 'chip') + tx(145, 62, 'AI', 'mid tiny chiptx') + arrow(166, 58, 176, 58) + photo(180, 36, 50, 44)],
    [['Nepbeeld gaat vaak mis bij handen en bij tekst op bordjes. Maar geen foutjes zien bewijst niets.', 'Fake images often go wrong with hands and with text on signs. But seeing no mistakes proves nothing.'],
      photo(14, 14, 120, 92) + box(30, 24, 60, 20, 'paper') + tx(60, 38, 'BKRЯY', 'mid tiny') + '<circle cx="60" cy="34" r="22" class="w redflag" fill="none"/>' +
      [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (170 + i * 8) + ' 70v-' + (18 + (i % 3) * 4) + '" class="w"/>').join('') + '<path d="M166 70h48v20h-48z" class="part"/>' + tx(194, 108, '6?', 'mid small one')],
    [['In een fotobestand staat ook wanneer, waarmee en waar hij gemaakt is: de metadata.', 'A photo file also says when, with what and where it was taken: the metadata.'],
      photo(14, 22, 80, 60) + arrow(100, 52, 124, 52) + box(130, 14, 96, 92, 'paper') +
      tx(140, 34, '14:02', 'tiny') + tx(140, 54, L('toestel', 'device'), 'tiny') + tx(140, 74, '52,1° N', 'tiny') + tx(140, 94, '5,1° O', 'tiny') + '<circle cx="212" cy="80" r="6" class="hot"/>'],
  ],
  'net-wat-apps-over-je-weten': [
    [['Een app vraagt toestemming. Geef alleen wat hij echt nodig heeft.', 'An app asks for permission. Only give what it really needs.'],
      phone(98, 16) + box(104, 40, 32, 34, 'paper') + tx(120, 52, L('plek?', 'place?'), 'mid tiny') + box(106, 60, 13, 10, 'hot') + box(121, 60, 13, 10, 'paper') +
      tx(50, 50, L('kaart', 'map'), 'mid small') + tx(50, 70, '✓', 'mid ok') + tx(190, 50, L('zaklamp', 'torch'), 'mid small') + tx(190, 70, '✗', 'mid bad')],
    [['Hetzelfde stukje code op veel sites stuurt naar één bedrijf waar je overal komt.', 'The same bit of code on many sites tells one company everywhere you go.'],
      [0, 1, 2].map((i) => box(14, 8 + i * 36, 60, 30, 'screen') + '<circle cx="64" cy="' + (16 + i * 36) + '" r="4" class="hot"/>' + '<path d="M68 ' + (16 + i * 36) + 'L176 60" class="w dash"/>').join('') + server(176, 33)],
    [['Uit wat volgers zien, maakt een bedrijf een advertentieprofiel van jou.', 'From what trackers see, a company makes an advertising profile of you.'],
      person(40, 60) + arrow(62, 60, 84, 60) + box(90, 16, 80, 88, 'paper') + [L('jong', 'young'), L('voetbal', 'football'), L('zoekt fiets', 'wants bike')].map((s, i) => tx(98, 38 + i * 22, s, 'tiny')).join('') +
      arrow(176, 60, 192, 60) + box(196, 40, 34, 40, 'hot') + tx(213, 64, L('ad', 'ad'), 'mid tiny')],
    [['Ook zonder inhoud zeggen wie, wanneer en waar al veel: de metadata.', 'Even without content, who, when and where already say a lot: the metadata.'],
      person(40, 60) + person(200, 60) + '<path d="M60 56H180" class="w dash"/>' + tx(120, 46, '23:00', 'mid tiny') + tx(120, 76, L('elke avond', 'every evening'), 'mid tiny') + tx(120, 100, '? ? ?', 'mid small')],
  ],
  'net-van-begin-tot-eind-versleuteld': [
    [['Met https is het onderweg op slot, maar bij de server gaat het slot eraf.', 'With https it is locked on the way, but at the server the lock comes off.'],
      phone(10, 18, 36, 70) + '<path d="M50 52H96" class="tunnel"/>' + lock(73, 32) + server(98, 31) + tx(120, 102, L('hoi!', 'hi!'), 'mid small one') + '<path d="M146 52H190" class="tunnel"/>' + lock(168, 32) + phone(194, 18, 36, 70)],
    [['Van begin tot eind: alleen de twee telefoons hebben de sleutel. De server stuurt alleen door.', 'From end to end: only the two phones have the key. The server only passes it on.'],
      phone(10, 18, 36, 70) + lock(28, 94) + '<path d="M50 52H190" class="tunnel"/>' + server(98, 31) + tx(120, 102, 'x7#q@', 'mid tiny') + phone(194, 18, 36, 70) + lock(212, 94)],
    [['De dienst leest de inhoud niet, maar ziet wel wie, wanneer en hoe vaak.', 'The service does not read the content, but does see who, when and how often.'],
      server(98, 10) + box(30, 74, 180, 36, 'paper') + tx(120, 90, 'A → B · 23:01 · 2 kB', 'mid tiny') + tx(120, 104, L('inhoud: ???', 'content: ???'), 'mid tiny one')],
    [['Op een ontgrendelde telefoon leest iedereen mee, en een reservekopie in de cloud is niet altijd op slot.', 'On an unlocked phone anyone can read along, and a backup in the cloud is not always locked.'],
      phone(30, 18) + lock(52, 50, true) + '<path d="M90 60c10-10 20-10 30 0" class="w"/><circle cx="105" cy="58" r="4" class="hot"/>' +
      '<path d="M150 74a16 16 0 0 1 4-30a22 22 0 0 1 42-4a16 16 0 0 1 14 34z" class="paper"/>' + tx(184, 66, L('kopie', 'backup'), 'mid tiny') + tx(184, 100, '?', 'mid big one')],
  ],
};
