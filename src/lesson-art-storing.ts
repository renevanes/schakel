/**
 * Tekeningen bij Pc samenstellen, Verdieping Instellen en storingen zoeken (content/storing-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'sig'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const blok = (x: number, y: number, w: number, s: string, cls = 'paper'): string => box(x, y, w, 18, cls) + tx(x + w / 2, y + 13, s, 'mid tiny' + (cls === 'chip' ? ' chiptx' : ''));
const scherm = (x: number, y: number, w: number, h: number, inhoud = ''): string => box(x, y, w, h, 'chip') + inhoud;
const balk = (x: number, y: number, s: string, pct: number, hot = false): string => label(x + 22, y + 9, s) + box(x + 50, y, 120, 12, 'paper') + box(x + 50, y, 1.2 * pct, 12, hot ? 'hot' : 'screen') + tx(x + 186, y + 10, pct + '%', 'mid tiny');
const lampjes = (x: number, y: number, aan: number): string => ['CPU', 'DRAM', 'VGA', 'BOOT'].map((s, i) => circ(x + i * 44, y, 6, i === aan ? 'hot' : 'paper') + label(x + i * 44, y + 20, s)).join('');
const vent = (x: number, y: number, r: number, cls = 'paper'): string => circ(x, y, r, cls) + line('M' + (x - r * 0.7) + ' ' + y + 'H' + (x + r * 0.7) + 'M' + x + ' ' + (y - r * 0.7) + 'V' + (y + r * 0.7), 'sig fine');

export const STORING_ART: Record<string, Art[]> = {
  'pcb-het-bios-instellen': [
    [['Net na het aanzetten opent een toets het BIOS.', 'Just after switching on, a key opens the BIOS.'],
      scherm(30, 14, 180, 80, tx(120, 40, 'BIOS', 'mid small chiptx') + tx(120, 62, L('processor 38 graden', 'processor 38 degrees'), 'mid tiny chiptx') + tx(120, 80, L('geheugen 32 GB', 'memory 32 GB'), 'mid tiny chiptx')) + label(120, 112, L('Delete of F2', 'Delete or F2'))],
    [['De opstartvolgorde: eerst de SSD.', 'The boot order: the SSD first.'],
      blok(50, 14, 140, '1  SSD', 'hot') + blok(50, 38, 140, L('2  USB-stick', '2  USB stick')) + blok(50, 62, 140, L('3  netwerk', '3  network')) + label(120, 100, L('eenmalig: F11 of F12', 'one-off: F11 or F12'))],
    [['Het geheugenprofiel zet het geheugen op de snelheid van de doos.', 'The memory profile sets the memory to the speed on the box.'],
      box(20, 40, 90, 26, 'chip') + tx(65, 57, L('latje', 'stick'), 'mid tiny chiptx') + blok(130, 26, 96, L('standaard: traag', 'default: slow')) + blok(130, 56, 96, L('profiel: snel', 'profile: fast'), 'hot') + arrow(112, 53, 128, 65)],
    [['Een ventilatorcurve: rustig als het koel is, hard als het warm is.', 'A fan curve: calm when it is cool, fast when it is warm.'],
      line('M30 100H220M30 100V14', 'sig fine') + line('M30 90H120L170 40H220', 'sig hot') + label(130, 114, L('temperatuur', 'temperature')) + label(54, 24, L('toerental', 'speed'))],
    [['Veilig opstarten en de beveiligingschip aan; de rest laat je staan.', 'Secure boot and the security chip on; the rest you leave alone.'],
      blok(30, 20, 180, L('veilig opstarten: aan', 'secure boot: on'), 'hot') + blok(30, 46, 180, L('beveiligingschip: aan', 'security chip: on'), 'hot') + blok(30, 72, 180, L('de rest: standaard', 'the rest: default'))],
  ],
  'pcb-stuurprogrammas-goed-zetten': [
    [['Het stuurprogramma vertaalt voor één onderdeel.', 'The device driver translates for one part.'],
      blok(10, 50, 70, L('systeem', 'system'), 'chip') + arrow(82, 59, 100, 59) + blok(102, 50, 60, L('vertaler', 'translator'), 'hot') + arrow(164, 59, 182, 59) + box(184, 44, 46, 30, 'part') + label(207, 63, L('kaart', 'card'))],
    [['Een geel uitroepteken: geen goed stuurprogramma.', 'A yellow exclamation mark: no proper device driver.'],
      blok(30, 20, 180, L('geluid', 'sound')) + blok(30, 46, 180, 'wifi   !', 'hot') + blok(30, 72, 180, L('videokaart', 'graphics card'))],
    [['Van de maker, niet van een helperprogramma.', 'From the maker, not from a helper program.'],
      blok(20, 30, 90, L('maker', 'maker'), 'chip') + arrow(66, 52, 110, 80) + blok(130, 30, 90, L('helper', 'helper')) + line('M140 26l70 26M210 26l-70 26', 'sig hot') + blok(80, 82, 80, L('jouw pc', 'your PC'))],
    [['Een rustige versie of een snelle versie voor nieuwe spellen.', 'A calm version or a fast version for new games.'],
      blok(30, 30, 80, L('rustig', 'calm'), 'chip') + blok(130, 30, 80, L('snel', 'fast'), 'hot') + label(70, 70, L('voor werk', 'for work')) + label(170, 70, L('voor spellen', 'for games'))],
    [['Terug naar de vorige versie.', 'Back to the previous version.'],
      blok(20, 40, 60, 'v1') + blok(100, 40, 60, 'v2', 'hot') + line('M110 36Q80 10 50 36', 'sig') + arrow(56, 30, 50, 37) + label(130, 80, L('problemen', 'problems'))],
  ],
  'pcb-hij-start-niet': [
    [['Eerst het simpele: de schakelaar op de voeding.', 'First the simple thing: the switch on the power supply.'],
      box(40, 30, 100, 60, 'paper') + label(90, 104, L('voeding', 'power supply')) + box(150, 46, 20, 28, 'hot') + tx(160, 64, 'I', 'mid tiny') + line('M170 60H220', 'sig')],
    [['Het lampje dat blijft branden, zegt waar het stopte.', 'The light that stays on says where it stopped.'],
      lampjes(54, 50, 1)],
    [['Zo weinig mogelijk: processor, koeler, één latje en beeld.', 'As little as possible: processor, cooler, one stick and picture.'],
      box(30, 14, 180, 92, 'paper') + box(60, 30, 40, 40, 'chip') + tx(80, 54, 'CPU', 'mid tiny chiptx') + box(120, 26, 8, 50, 'hot') + box(140, 26, 8, 50, 'part') + box(160, 26, 8, 50, 'part') + label(120, 96, L('één latje', 'one stick'))],
    [['Eén voor één terug, en telkens opnieuw starten.', 'Back one by one, restarting each time.'],
      [0, 1, 2, 3].map((i) => box(24 + i * 52, 40, 40, 30, i < 2 ? 'chip' : 'paper') + label(44 + i * 52, 86, String(i + 1))).join('') + arrow(64, 55, 74, 55) + arrow(116, 55, 126, 55)],
    [['Geen leven: kijk naar de voeding, maar open hem nooit.', 'No life: look at the power supply, but never open it.'],
      box(60, 30, 100, 60, 'paper') + label(110, 64, L('voeding', 'power supply')) + line('M70 26l80 68M150 26l-80 68', 'sig hot') + label(110, 110, L('niet openschroeven', 'do not unscrew'))],
  ],
  'pcb-vastlopers-en-uitvallers': [
    [['Wanneer het gebeurt, zegt veel.', 'When it happens says a lot.'],
      line('M20 90H220', 'sig fine') + [40, 90, 150, 200].map((x, i) => circ(x, 90, 5, i === 2 ? 'hot' : 'paper') + label(x, 108, (lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu'] : ['ma', 'di', 'wo', 'do'])[i])).join('') + label(120, 40, L('opschrijven: wat deed je?', 'write down: what were you doing?'))],
    [['Te warm: eerst trager, dan uit.', 'Too hot: first slower, then off.'],
      line('M20 90L120 30H220', 'sig hot') + line('M20 30H220', 'sig dash') + label(200, 22, '95') + label(120, 110, L('temperatuur', 'temperature'))],
    [['Een geheugentest schrijft patronen en leest ze terug.', 'A memory test writes patterns and reads them back.'],
      Array.from({ length: 8 }, (_, i) => box(20 + i * 26, 40, 22, 30, i === 5 ? 'hot' : 'paper')).join('') + label(150, 90, L('één fout', 'one error'))],
    [['Een piek die de voeding niet aankan.', 'A spike the power supply cannot handle.'],
      line('M14 80H90V20H96V80H226', 'sig hot') + line('M14 40H226', 'sig dash') + label(200, 34, L('grens', 'limit')) + label(93, 100, L('spel start', 'game starts'))],
    [['De veilige stand scheidt software van onderdelen.', 'Safe mode separates software from parts.'],
      blok(20, 30, 90, L('veilige stand', 'safe mode'), 'chip') + arrow(66, 52, 66, 72) + blok(14, 76, 104, L('nooit vast: software', 'never stuck: software')) + blok(124, 76, 104, L('ook vast: onderdeel', 'stuck too: part'), 'hot')],
  ],
  'pcb-traag-warm-of-luid': [
    [['Taakbeheer: welk onderdeel staat op 100 procent?', 'Task Manager: which part is at 100 percent?'],
      balk(10, 16, 'CPU', 20) + balk(10, 40, L('geheugen', 'memory'), 97, true) + balk(10, 64, L('schijf', 'disk'), 100, true) + balk(10, 88, 'GPU', 5)],
    [['Een harde schijf zoekt met een armpje; een SSD niet.', 'A hard disk searches with a little arm; an SSD does not.'],
      circ(60, 60, 36, 'paper') + circ(60, 60, 4, 'dot') + line('M100 100L70 50', 'sig thick') + box(150, 40, 70, 40, 'chip') + tx(185, 64, 'SSD', 'mid tiny chiptx')],
    [['Meestarters: zet uit wat je niet elke dag gebruikt.', 'Start-up programs: switch off what you do not use every day.'],
      blok(30, 16, 180, L('virusscanner: aan', 'virus scanner: on'), 'chip') + blok(30, 40, 180, L('chatprogramma: uit', 'chat program: off')) + blok(30, 64, 180, L('updatehulp: uit', 'update helper: off')) + blok(30, 88, 180, L('geluid: aan', 'sound: on'), 'chip')],
    [['Stof eruit blazen, met de ventilator vast.', 'Blow the dust out, holding the fan still.'],
      vent(80, 60, 30) + arrow(180, 30, 120, 50) + label(190, 24, L('perslucht', 'compressed air')) + label(80, 108, L('vasthouden', 'hold still'))],
    [['Meet voor en na met hetzelfde werk.', 'Measure before and after with the same work.'],
      box(40, 30, 40, 70, 'paper') + box(40, 50, 40, 50, 'hot') + label(60, 112, L('voor', 'before')) + box(150, 30, 40, 70, 'paper') + box(150, 78, 40, 22, 'chip') + label(170, 112, L('na', 'after')) + label(120, 20, L('opstarten in seconden', 'start-up in seconds'))],
  ],
};
