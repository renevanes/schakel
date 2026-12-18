/**
 * Tekeningen bij Pc samenstellen, hoofdstuk Kiezen en vergelijken (content/kiezen-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const vink = (x: number, y: number): string => line('M' + x + ' ' + y + 'l4 4l8 -9');
const kruis = (x: number, y: number): string => line('M' + x + ' ' + y + 'l10 10M' + (x + 10) + ' ' + y + 'l-10 10', 'w hot');
/** Een processor: vierkant met pootjes en een label. */
const cpu = (x: number, y: number, s = 36, label = 'CPU'): string => box(x - s / 2, y - s / 2, s, s, 'chip') +
  [0.25, 0.5, 0.75].map((f) => line('M' + (x - s / 2 + f * s) + ' ' + (y - s / 2) + 'v-5M' + (x - s / 2 + f * s) + ' ' + (y + s / 2) + 'v5M' + (x - s / 2) + ' ' + (y - s / 2 + f * s) + 'h-5M' + (x + s / 2) + ' ' + (y - s / 2 + f * s) + 'h5')).join('') + tx(x, y + 4, label, 'mid tiny chiptx');
/** Een videokaart: lange kaart met twee ventilatoren. */
const gpu = (x: number, y: number): string => box(x, y, 80, 30, 'chip') + [20, 56].map((d) => '<circle cx="' + (x + d) + '" cy="' + (y + 15) + '" r="11" class="part"/>').join('') + box(x + 6, y + 30, 50, 5, 'packet');
/** Een geheugenlatje. */
const ram = (x: number, y: number, w = 70): string => box(x, y, w, 16, 'part') + [0, 1, 2, 3].map((i) => box(x + 6 + i * (w - 12) / 4, y + 3, (w - 12) / 4 - 3, 10, 'chip')).join('') + box(x + 4, y + 16, w - 8, 3, 'packet');
/** Een SSD (M.2-latje). */
const ssd = (x: number, y: number, label = 'SSD'): string => box(x, y, 64, 18, 'part') + box(x + 6, y + 4, 22, 10, 'chip') + box(x + 32, y + 4, 22, 10, 'chip') + tx(x + 32, y + 32, label, 'mid tiny');
/** Een voeding: kastje met ventilator. */
const psu = (x: number, y: number, label = ''): string => box(x, y, 50, 40, 'chip') + '<circle cx="' + (x + 25) + '" cy="' + (y + 20) + '" r="13" class="part"/>' + line('M' + (x + 14) + ' ' + (y + 20) + 'h22M' + (x + 25) + ' ' + (y + 9) + 'v22') + (label ? tx(x + 25, y + 54, label, 'mid tiny') : '');
/** Een staaf in een staafdiagram, van onder af. */
const staaf = (x: number, h: number, label: string, cls = 'paper', base = 96): string => box(x, base - h, 24, h, cls) + tx(x + 12, base + 14, label, 'mid tiny');
/** Een tag met tekst. */
const tag = (x: number, y: number, w: number, s: string, cls = 'paper'): string => box(x, y, w, 18, cls) + tx(x + w / 2, y + 13, s, 'mid tiny');

export const KIEZEN_ART: Record<string, Art[]> = {
  'pcb-waarvoor-gebruik-je-hem': [
    [['Eerst opschrijven wat je ermee doet, dan pas kiezen.', 'First write down what you do with it, only then choose.'],
      box(20, 18, 90, 86, 'paper') + [L('mailen', 'email'), L('foto’s', 'photos'), L('spellen', 'games'), 'video'].map((s, i) => vink(30, 34 + i * 18) + tx(80, 42 + i * 18, s, 'mid tiny')).join('') + arrow(116, 60, 150, 60) + cpu(186, 60)],
    [['Het onderdeel waarop de rest wacht, is de bottleneck.', 'The part the rest waits for is the bottleneck.'],
      line('M20 40H90L120 56H220M20 80H90L120 64H220', 'w') + '<circle cx="60" cy="60" r="6" class="packet"/><circle cx="76" cy="60" r="6" class="packet"/><circle cx="44" cy="60" r="6" class="packet"/><circle cx="150" cy="60" r="4" class="paper"/>' + tx(120, 104, 'bottleneck', 'mid tiny')],
    [['Duizenden kleine rekenkernen tegelijk: daar is een videokaart voor.', 'Thousands of small computing cores at once: that is what a graphics card is for.'],
      gpu(20, 40) + Array.from({ length: 24 }, (_, i) => box(124 + (i % 8) * 12, 34 + Math.floor(i / 8) * 12, 9, 9, 'chip')).join('') + tx(170, 90, L('duizenden kernen', 'thousands of cores'), 'mid tiny')],
    [['Werkgeheugen is je werktafel, opslag is de kast.', 'Working memory is your desk, storage is the cupboard.'],
      ram(20, 40) + tx(55, 80, L('werktafel', 'desk'), 'mid tiny') + box(140, 20, 70, 76, 'paper') + line('M140 45h70M140 70h70') + ssd(143, 100 - 40, '') + tx(175, 112, L('kast', 'cupboard'), 'mid tiny')],
    [['Noor kiest een sterke videokaart, Daan een processor met veel kernen.', 'Noor chooses a strong graphics card, Daan a processor with many cores.'],
      tx(60, 24, 'Noor', 'mid small') + gpu(20, 40) + tx(180, 24, 'Daan', 'mid small') + cpu(160, 62, 30, '16') + ram(182, 40, 44)],
  ],
  'pcb-processors-vergelijken': [
    [['Acht kernen maken een te verdelen klus bijna acht keer zo snel.', 'Eight cores make a job that can be split almost eight times as fast.'],
      box(14, 30, 96, 16, 'packet') + tx(62, 64, L('1 kern', '1 core'), 'mid tiny') + Array.from({ length: 8 }, (_, i) => box(140 + (i % 4) * 22, 26 + Math.floor(i / 4) * 22, 12, 16, 'packet')).join('') + tx(180, 90, L('8 kernen', '8 cores'), 'mid tiny')],
    [['Op de doos staat de hoogste snelheid; onder belasting zakt hij terug.', 'The box shows the top speed; under load it drops back.'],
      line('M20 96H220M20 20V96') + line('M20 40H70L100 64H220', 'w') + tx(50, 34, '5,0 GHz', 'mid tiny') + tx(170, 58, '4,2 GHz', 'mid tiny') + tx(120, 112, L('tijd', 'time'), 'mid tiny')],
    [['Een nieuwe generatie doet meer werk per tik.', 'A new generation does more work per tick.'],
      [0, 1, 2, 3].map((i) => box(30, 24 + i * 16, 14, 12, 'paper') + box(150, 24 + i * 16, 26, 12, 'packet')).join('') + tx(37, 104, L('oud', 'old'), 'mid tiny') + tx(163, 104, L('nieuw', 'new'), 'mid tiny')],
    [['Een benchmark laat beide dezelfde klus doen en meet de tijd.', 'A benchmark makes both do the same job and measures the time.'],
      cpu(40, 40, 28, 'A') + cpu(40, 88, 28, 'B') + box(80, 32, 120, 14, 'packet') + box(80, 80, 90, 14, 'packet') + tx(214, 43, '120 s', 'mid tiny') + tx(186, 91, '90 s', 'mid tiny')],
    [['Twaalf kernen tegen acht: voor spellen gelijk, voor video sneller.', 'Twelve cores against eight: equal for games, faster for video.'],
      staaf(30, 60, '8') + staaf(60, 62, '12') + tx(57, 18, L('spel', 'game'), 'mid tiny') + staaf(150, 40, '8') + staaf(180, 54, '12', 'packet') + tx(177, 18, 'video', 'mid tiny')],
  ],
  'pcb-hoeveel-geheugen-en-opslag': [
    [['Duizend megabyte is een gigabyte, duizend gigabyte een terabyte.', 'A thousand megabytes is a gigabyte, a thousand gigabytes a terabyte.'],
      tag(10, 50, 50, '1 MB') + arrow(62, 59, 84, 59) + tag(86, 50, 50, '1 GB') + arrow(138, 59, 160, 59) + tag(162, 50, 50, '1 TB', 'packet') + tx(73, 44, '× 1000', 'mid tiny') + tx(149, 44, '× 1000', 'mid tiny')],
    [['Optellen wat je bewaart, en een kwart erbij.', 'Add up what you keep, and a quarter on top.'],
      [[100, L('systeem', 'system')], [100, L('foto’s', 'photos')], [300, L('spellen', 'games')], [125, L('ruimte', 'room')]].map(([g, n], i) => staaf(24 + i * 56, (g as number) * 0.24, n as string, i === 3 ? 'packet' : 'paper')).join('')],
    [['Twee gelijke latjes werken in twee kanalen tegelijk.', 'Two identical sticks work in two channels at once.'],
      ram(20, 30) + ram(20, 64) + arrow(96, 38, 150, 50) + arrow(96, 72, 150, 60) + cpu(180, 56, 30)],
    [['Een SSD heeft geen bewegende delen, een harde schijf wel.', 'An SSD has no moving parts, a hard disk does.'],
      ssd(20, 46) + box(140, 24, 70, 70, 'part') + '<circle cx="175" cy="59" r="26" class="paper"/>' + line('M200 88L180 62') + tx(175, 110, L('harde schijf', 'hard disk'), 'mid tiny')],
    [['Emma telt 500 GB bij elkaar en kiest een SSD van 1 TB.', 'Emma adds up 500 GB and chooses a 1 TB SSD.'],
      box(20, 40, 100, 24, 'paper') + box(20, 40, 50, 24, 'packet') + tx(70, 82, L('500 GB van 1 TB', '500 GB of 1 TB'), 'mid tiny') + ssd(150, 42, '1 TB')],
  ],
  'pcb-de-voeding-uitrekenen': [
    [['Tel de watts van alle onderdelen op.', 'Add up the watts of all parts.'],
      cpu(36, 44, 28) + tx(36, 82, '105 W', 'mid tiny') + gpu(70, 30) + tx(110, 82, '200 W', 'mid tiny') + box(160, 36, 32, 22, 'part') + tx(176, 30, L('rest', 'rest'), 'mid tiny') + tx(176, 82, '55 W', 'mid tiny') + line('M20 94H220') + tx(120, 112, '= 360 W', 'mid small')],
    [['Een videokaart vraagt soms heel even veel meer.', 'A graphics card sometimes briefly asks for much more.'],
      line('M20 96H220M20 20V96') + line('M20 70H100L104 30L108 70H220', 'w') + tx(140, 24, L('piek', 'peak'), 'mid tiny') + line('M20 56H220', 'w dash')],
    [['Half belast werkt een voeding het zuinigst.', 'Half loaded a power supply works most efficiently.'],
      line('M20 96H220M20 20V96') + '<path d="M24 90Q60 30 120 32Q180 34 216 50" class="w" fill="none"/>' + '<circle cx="120" cy="32" r="4" class="packet"/>' + tx(120, 112, '50 %', 'mid tiny') + tx(28, 112, '0', 'mid tiny') + tx(212, 112, '100 %', 'mid tiny')],
    [['Gangbare maten: kies de eerstvolgende boven je uitkomst.', 'Common sizes: choose the next one above your result.'],
      [450, 550, 650, 750, 850].map((m, i) => tag(10 + i * 46, 50, 42, String(m), i === 1 ? 'packet' : 'paper')).join('') + arrow(60, 30, 76, 46) + tx(40, 26, '540 W', 'mid tiny')],
    [['360 watt plus de helft is 540: Noor kiest 550 watt.', '360 watts plus half is 540: Noor chooses 550 watts.'],
      tag(14, 44, 54, '360 W') + tx(82, 57, '+', 'mid small') + tag(94, 44, 54, '180 W') + arrow(152, 53, 168, 53) + psu(172, 32, '550 W')],
  ],
  'pcb-een-specificatielijst-lezen': [
    [['Getallen kun je vergelijken, reclamewoorden niet.', 'Numbers you can compare, advertising words you cannot.'],
      tag(14, 30, 100, '16 GB') + vink(124, 34) + tag(14, 64, 100, L('ultrasnel', 'ultra-fast'), 'packet') + kruis(124, 68) + tx(190, 58, L('meten?', 'measure?'), 'mid tiny')],
    [['Zoek het typenummer op: generatie, kernen en tests.', 'Look up the model number: generation, cores and tests.'],
      cpu(46, 60, 40, '7840') + arrow(72, 60, 110, 60) + box(114, 26, 110, 68, 'paper') + [L('generatie', 'generation'), L('kernen', 'cores'), 'tests'].map((s, i) => tx(169, 46 + i * 18, s, 'mid tiny')).join('')],
    [['Wat er vaak niet staat: uitbreiden, een vrij slot en geluid.', 'What is often missing: upgrading, a free slot and noise.'],
      ram(16, 40, 60) + tx(46, 80, L('uitbreiden?', 'upgrade?'), 'mid tiny') + box(96, 42, 50, 14, 'paper') + tx(121, 80, L('vrij slot?', 'free slot?'), 'mid tiny') + '<circle cx="196" cy="50" r="14" class="part"/>' + line('M214 42q6 8 0 16M220 38q9 12 0 24') + tx(196, 80, L('geluid?', 'noise?'), 'mid tiny')],
    [['Zet twee lijsten naast elkaar en streep weg wat gelijk is.', 'Put two lists side by side and cross out what is equal.'],
      [0, 1, 2, 3].map((i) => box(20, 20 + i * 22, 90, 16, 'paper') + box(130, 20 + i * 22, 90, 16, i === 2 ? 'packet' : 'paper') + (i !== 2 ? line('M20 ' + (28 + i * 22) + 'H220', 'w dash') : '')).join('')],
    [['Twee laptops: alleen de SSD verschilt echt.', 'Two laptops: only the SSD really differs.'],
      box(20, 30, 84, 54, 'screen') + line('M14 88h96') + box(136, 30, 84, 54, 'screen') + line('M130 88h96') + tx(62, 60, '512 GB', 'mid tiny') + tx(178, 60, '1 TB', 'mid tiny hot')],
  ],
};
