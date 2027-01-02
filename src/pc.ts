import { coverDescription } from './computer-cover.ts';
import { bouwSlugs, kijkEstimate, kijkOf, pathOf } from './paths.ts';
import { herkomstVoor, lesPlek, plekKop } from './les-plek.ts';
import { jumpToLessonItem, lessonHref, readLessonAddress, stepIndex, stepKey, useLessonLinks } from './lesson-links.ts';
import { artTeaser, mountArtTeaser } from './lesson-teaser.ts';
/**
 * Van jouw computer naar je laptop: het lesscherm van een kijkles (#pc-…, het adres is de slug).
 * Zelfde opbouw als de andere lessen: voorblad, uitleg, een proefje op het scherm, vragen en klaar.
 * De teksten staan in content/pc-lessen.ts, de rekenregels van de proefjes in pc-core.ts.
 */
import { lessonArtNow, loadLessonArt } from './item-art.ts';
/* De tekeningen laden pas met de les (tekeningen later laden, 17 dec 2026); main.ts en renderPcLesson wachten erop. */
const lessonArt = (slug: string, n: number): string => lessonArtNow().lessonArt(slug, n);
const makeArt = (slug: string, n: number): string => lessonArtNow().makeArt(slug, n);
import type { BoardSpot, PcLesson, PcWidget, Words } from './content/pc-lessen.ts';
import { BOARD_SPOTS } from './content/moederbord.ts';
import { KIJK_DATA, PC_CHAPTER_ID } from './content/kijk-index.gen.ts';
import { TEGELIJK_PROEVEN } from './content/tegelijk-proeven.ts';
import { proefSpellen } from './proef-spel.ts';
import { BITS_DOEL, BITS_MAX, BITS_MIN, BITS_START, addressable, biggest, BOOT_START, BOOT_STEPS, MICRO_LINES, MICRO_OPS, MICRO_START, microRight, PC_OPTIONS, PC_START, bootRight, checkPc, leak, levelsOf, readBit, refresh, valueOf, yearsAtOneTick, type PcPick, type PcSlot } from './pc-core.ts';
import { icon, nameLinks } from './icons.ts';
import { kijkQuestion, questionStatus } from './question-core.ts';
import { attemptFor, extraQuestions, mountQuestion, mountReview, questionSlot, questionsIntro, quizSummary, reviewSlot, skipAllRow } from './question-view.ts';
import { nietInLes } from './content/term-links.ts';
import { lang, t, w } from './i18n.ts';
import { earn } from './rewards.ts';
import { lessonCover, lessonTop, phaseBar, type PhaseGroup, paceChoice } from './lesson-kind.ts';
import { pace, setPace } from './pace.ts';
import { coverEstimate, readAloud } from './visuals.ts';
import { $, C, levelFor, lesBeeld, linkTerms, save, store, view } from './shared.ts';
import { easierButton, levelPill, levelSwitch, type Level } from './levels.ts';
import { levelClick } from './level-switch.ts';
import { markLooked, markViewed, plekEinde, questionCounts, updateLooked, viewSummary } from './lesson-progress.ts';
import { klaarHead, klaarScreen, klaarSummary } from './klaar.ts';
import { verderKijken } from './verder-kijken.ts';
import { kaartTekst } from './kaart-tekst.ts';
import { leesKop, leesTekst } from './leesbaar.ts';
import { ookIn, uitstapBlok } from './uitstapjes.ts';
import { lesVoet } from './les-versies-link.ts';
import { routeTermsNote } from './begrippen.ts';
import { alsoInNote } from './komt-ook-voor.ts';
import './pc.css';

const num = (n: number, digits = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: digits });

/** De plaat van een moederbord. hl licht één plek op; met live zijn de plekken aan te tikken. */
const SPOT_BOXES: Record<BoardSpot, [number, number, number, number, string]> = {
  io: [8, 18, 34, 96, 'I/O'], cpu: [120, 34, 62, 62, 'CPU'], ram: [204, 22, 30, 100, 'RAM'], power: [262, 30, 22, 84, '24-pin'],
  ssd: [58, 128, 112, 16, 'M.2 SSD'], pcie: [30, 168, 170, 16, 'PCIe'], chipset: [218, 148, 40, 34, 'chipset'], bios: [262, 190, 30, 24, 'BIOS'],
};
export function boardSvg(hl?: BoardSpot, live = false, seen: Set<BoardSpot> = new Set()): string {
  const spot = (k: BoardSpot) => {
    const [x, y, wd, h, label] = SPOT_BOXES[k], name = w(BOARD_SPOTS[k].name);
    const shape = k === 'ram' ? '<rect class="hit" x="' + x + '" y="' + y + '" width="' + wd + '" height="' + h + '"/><rect x="' + x + '" y="' + y + '" width="11" height="' + h + '" rx="2"/><rect x="' + (x + 18) + '" y="' + y + '" width="11" height="' + h + '" rx="2"/>' :
      '<rect x="' + x + '" y="' + y + '" width="' + wd + '" height="' + h + '" rx="3"/>';
    const text = '<text x="' + (x + wd / 2) + '" y="' + (k === 'ram' || k === 'io' || k === 'power' ? y + h + 11 : y + h / 2 + 4) + '">' + label + '</text>';
    return '<g class="mobo-spot' + (k === hl ? ' is-hl' : '') + (seen.has(k) ? ' is-seen' : '') + '" data-spot="' + k + '"' + (live ? ' role="button" tabindex="0" aria-label="' + name + '"' : '') + '><title>' + name + '</title>' + shape + text + '</g>';
  };
  return '<svg class="mobo" viewBox="0 0 300 230" role="img" aria-label="' + t('Een moederbord van bovenaf') + '"><rect class="mobo-board" x="2" y="2" width="296" height="226" rx="10"/>' +
    '<g class="mobo-lines">' + [40, 60, 80].map((y) => '<path d="M182 ' + y + ' H204"/>').join('') + '<path d="M150 96 V128"/><path d="M182 70 C200 110 210 140 222 148"/><path d="M170 136 H218"/><path d="M200 176 H218"/><path d="M42 60 H120"/></g>' +
    (Object.keys(SPOT_BOXES) as BoardSpot[]).map(spot).join('') + '</svg>';
}

/** Een proefje: html om neer te zetten en mount om het te laten werken. done wordt aangeroepen als het doel gehaald is. */
export type Mount = (root: HTMLElement, done: () => void) => void;
export interface Widget { html: () => string; mount: Mount }
/** Een reeks kijklessen met eigen proefjes: Van jouw computer naar je laptop, of Hoe AI werkt. */
/** tryLabel: de naam van de fase Proberen, zoals Opdracht bij de eigen lessen van een organisatie. */
export interface KijkSet { lessons: PcLesson[]; chapter: { title: Words }; home: string; widgets: Record<string, Widget>; cover: (L: PcLesson) => string; related?: (L: PcLesson) => { href: string; title: string }[]; end: string; tryFirst?: string; tryLabel?: string }
const WIDGETS: Record<PcWidget, Widget> = {
  speed: {
    html: () => '<label class="field pc-range"><span>' + t('Een laptop tikt met') + ' <b data-ghz>3</b> GHz</span><input type="range" min="1" max="5" step="0.5" value="3" data-speed></label><p class="pc-big" data-years></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-speed]')!, show = () => {
        const ghz = +input.value, years = yearsAtOneTick(ghz);
        root.querySelector('[data-ghz]')!.textContent = num(ghz, 1);
        root.querySelector('[data-years]')!.innerHTML = t('Jouw computer is bezig: ') + '<b>' + num(years) + ' ' + t('jaar') + '</b>';
        if (years > 100) done();
      };
      input.oninput = show; show();
    },
  },
  bits: {
    html: () => '<label class="field pc-range"><span><b data-bits>' + BITS_START + '</b> ' + t('bits') + '</span><input type="range" min="' + BITS_MIN + '" max="' + BITS_MAX + '" step="1" value="' + BITS_START + '" data-bits-in></label>' +
      '<p class="pc-bits-row">' + t('Grootste getal:') + ' <b class="pc-bits-num" data-bits-max></b></p><p class="pc-big">' + t('Werkgeheugen aan te wijzen:') + ' <b data-bits-mem></b></p><p class="say" role="status" data-bits-say></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-bits-in]')!;
      const units = [t('byte'), t('kilobyte'), t('megabyte'), t('gigabyte')];
      const show = () => {
        const n = +input.value, mem = addressable(n);
        root.querySelector('[data-bits]')!.textContent = String(n);
        root.querySelector('[data-bits-max]')!.textContent = biggest(n).toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');
        root.querySelector('[data-bits-mem]')!.textContent = num(mem.n) + ' ' + units[mem.unit] + (lang === 'en' && mem.n !== 1 ? 's' : '');
        root.querySelector('[data-bits-say]')!.textContent = n < BITS_DOEL ? t('Te weinig: 16 gigabyte past hier niet in.') : n > BITS_DOEL ? t('Dat past, maar kan het met minder bits?') : t('Precies genoeg: 34 bits wijzen 16 gigabyte aan.');
        if (n === BITS_DOEL) done();
      };
      input.oninput = show; show();
    },
  },
  dram: {
    html: () => '<div class="pc-dram" data-dram></div><p class="pc-big" data-read></p><div class="row"><button type="button" class="btn primary" data-refresh>' + icon('again') + t('Ververs') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p class="say" role="status" data-dram-say></p>',
    mount: (root, done) => {
      const target = 181, box = root.querySelector<HTMLElement>('[data-dram]')!, say = root.querySelector<HTMLElement>('[data-dram-say]')!;
      let levels = levelsOf(target), held = 0, broken = false, ticks = 0;
      const draw = () => {
        box.innerHTML = levels.map((x) => '<span class="pc-bucket' + (readBit(x) ? ' one' : '') + '"><i style="height:' + Math.round(x * 100) + '%"></i><b>' + (readBit(x) ? 1 : 0) + '</b></span>').join('');
        const now = valueOf(levels.map(readBit));
        root.querySelector('[data-read]')!.innerHTML = t('Bewaard: ') + target + ' · ' + t('Gelezen: ') + '<b>' + now + '</b>';
        if (broken) say.textContent = t('Te laat: een emmertje zakte onder de helft en een 1 werd een 0. Begin opnieuw.');
        else say.textContent = t('Al ') + held + t(' seconden goed.');
      };
      const timer = setInterval(() => {
        if (!box.isConnected) { clearInterval(timer); return; }
        if (broken) return;
        levels = leak(levels);
        if (valueOf(levels.map(readBit)) !== target) broken = true;
        else if (++ticks % 2 === 0 && ++held >= 20) done();
        draw();
      }, 500);
      root.querySelector<HTMLButtonElement>('[data-refresh]')!.onclick = () => { if (!broken) { levels = refresh(levels); draw(); } };
      root.querySelector<HTMLButtonElement>('[data-restart]')!.onclick = () => { levels = levelsOf(target); held = 0; ticks = 0; broken = false; draw(); };
      draw();
    },
  },
  flash: {
    html: () => '<div class="pc-flash"><div><b>' + t('Werkgeheugen (RAM)') + '</b><div class="bitrow" data-row="ram"></div></div><div><b>' + t('Opslag (SSD)') + '</b><div class="bitrow" data-row="ssd"></div></div></div>' +
      '<div class="row"><button type="button" class="btn primary" data-power>' + icon('power') + t('Uit en aan') + '</button></div><p class="say" role="status" data-flash-say></p>',
    mount: (root, done) => {
      const bits: Record<'ram' | 'ssd', boolean[]> = { ram: Array(8).fill(false), ssd: Array(8).fill(false) };
      const draw = () => (['ram', 'ssd'] as const).forEach((row) => {
        root.querySelector<HTMLElement>('[data-row="' + row + '"]')!.innerHTML = bits[row].map((b, i) => '<button type="button" class="bit' + (b ? ' on' : '') + '" data-bit="' + row + ':' + i + '" aria-pressed="' + b + '">' + (b ? 1 : 0) + '</button>').join('') + '<span class="bitval">= ' + valueOf(bits[row]) + '</span>';
      });
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.bit) { const [row, i] = b.dataset.bit.split(':') as ['ram' | 'ssd', string]; bits[row][+i] = !bits[row][+i]; draw(); }
        else if ('power' in b.dataset) {
          const had = valueOf(bits.ram);
          bits.ram.fill(false); draw();
          const kept = valueOf(bits.ssd);
          root.querySelector('[data-flash-say]')!.textContent = (had ? t('Het werkgeheugen is leeg: de emmertjes liepen leeg. ') : t('Het werkgeheugen was al leeg. ')) +
            (kept ? t('De opslag weet nog ') + kept + t(': de elektronen zaten opgesloten.') : t('In de opslag stond niets.'));
          if (kept) done();
        }
      };
      draw();
    },
  },
  mobo: {
    html: () => '<div class="pc-mobo" data-mobo></div><div class="card stack pc-spot" data-spot-info aria-live="polite"><p class="note">' + t('Tik op een onderdeel.') + '</p></div>',
    mount: (root, done) => {
      const seen = new Set<BoardSpot>(), box = root.querySelector<HTMLElement>('[data-mobo]')!;
      const own: Partial<Record<BoardSpot, string>> = { cpu: 'jouw-programma', ram: 'de-geheugenchip', chipset: 'halen-en-doen', power: 'je-eerste-lampje', bios: 'de-programmateller', pcie: 'cijfers-op-een-schermpje' };
      const show = (k: BoardSpot) => {
        seen.add(k);
        box.innerHTML = boardSvg(k, true, seen);
        const L = own[k] ? C.lessons.find((l) => l.slug === own[k]) : undefined;
        root.querySelector('[data-spot-info]')!.innerHTML = '<h3>' + w(BOARD_SPOTS[k].name) + '</h3><p>' + w(BOARD_SPOTS[k].what) + '</p>' +
          (L ? '<p class="note">' + icon('wrench') + t('Zelf gebouwd in: ') + '<a href="#les-' + L.id + '">' + L.title + '</a></p>' : '') + '<p class="note">' + seen.size + t(' van ') + '8' + t(' bekeken') + '</p>';
        box.querySelector<HTMLElement>('[data-spot="' + k + '"]')?.focus();
        if (seen.size === 8) done();
      };
      box.innerHTML = boardSvg(undefined, true);
      box.onclick = (e) => { const g = (e.target as Element).closest<SVGGElement>('[data-spot]'); if (g) show(g.dataset.spot as BoardSpot); };
      box.onkeydown = (e) => { const g = (e.target as Element).closest<SVGGElement>('[data-spot]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.spot as BoardSpot); } };
    },
  },
  watt: {
    html: () => '<div class="pc-watt"><label class="field"><span>' + t('Spanning') + '</span><select data-volt><option value="3.3">3,3 V</option><option value="5" selected>5 V</option><option value="12">12 V</option></select></label>' +
      '<label class="field pc-range"><span>' + t('Stroom') + ': <b data-amp></b></span><input type="range" min="0.1" max="15" step="0.1" value="0.2" data-ampere></label></div><p class="pc-big" data-watt></p><p data-cool></p>' +
      '<p class="note">' + t('Jouw computer van Schakel: 5 V × ongeveer 0,2 A = ongeveer 1 W.') + '</p>',
    mount: (root, done) => {
      const volt = root.querySelector<HTMLSelectElement>('[data-volt]')!, amp = root.querySelector<HTMLInputElement>('[data-ampere]')!;
      const show = () => {
        const p = +volt.value * +amp.value;
        root.querySelector('[data-amp]')!.textContent = num(+amp.value, 1) + ' A';
        root.querySelector('[data-watt]')!.innerHTML = num(+volt.value, 1) + ' V × ' + num(+amp.value, 1) + ' A = <b>' + num(p, 1) + ' W</b>';
        root.querySelector('[data-cool]')!.textContent = p < 2 ? t('Geen koeling nodig: het wordt hooguit lauw.') : p < 15 ? t('Een klein koelplaatje is genoeg, zoals op een telefoonchip.') :
          p < 95 ? t('Een kleine koeler met ventilator, zoals op een gewone processor.') : p <= 220 ? t('Een grote koeler met veel vinnen, of waterkoeling.') : t('Zoveel warmte: denk aan een videokaart met drie ventilatoren.');
        if (p >= 90 && p <= 110) done();
      };
      volt.onchange = show; amp.oninput = show; show();
    },
  },
  pixels: {
    html: () => '<div class="pc-pixels" data-pixels></div>',
    mount: (root, done) => {
      const px = Array.from({ length: 8 }, () => Array(8).fill(false) as boolean[]), box = root.querySelector<HTMLElement>('[data-pixels]')!;
      const draw = () => {
        box.innerHTML = px.map((row, r) => '<div class="pxrow">' + row.map((on, c) => '<button type="button" class="px' + (on ? ' on' : '') + '" data-px="' + r + ':' + c + '" aria-pressed="' + on + '" aria-label="' + t('Rij ') + (r + 1) + t(', pixel ') + (c + 1) + '"></button>').join('') + '<span class="pxval">' + valueOf(row) + '</span></div>').join('');
        if (px.flat().filter(Boolean).length >= 8) done();
      };
      box.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-px]'); if (!b) return; const [r, c] = b.dataset.px!.split(':').map(Number); px[r][c] = !px[r][c]; draw(); box.querySelector<HTMLElement>('[data-px="' + r + ':' + c + '"]')?.focus(); };
      draw();
    },
  },
  boot: {
    html: () => '<ol class="pc-boot" data-boot></ol><div class="row"><button type="button" class="btn primary" data-boot-check>' + icon('check') + t('Kijk na') + '</button></div><p class="say" role="status" data-boot-say></p>',
    mount: (root, done) => {
      const order = [...BOOT_START], list = root.querySelector<HTMLElement>('[data-boot]')!;
      let marks: boolean[] | null = null;
      const draw = (focus?: string) => {
        list.innerHTML = order.map((s, i) => '<li class="' + (marks ? (marks[i] ? 'ok' : 'bad') : '') + '"><span>' + w(BOOT_STEPS[s]) + '</span>' +
          '<button type="button" class="ib" data-move="' + i + ':-1" aria-label="' + t('Omhoog') + '"' + (i === 0 ? ' disabled' : '') + '>' + icon('up') + '</button>' +
          '<button type="button" class="ib" data-move="' + i + ':1" aria-label="' + t('Omlaag') + '"' + (i === order.length - 1 ? ' disabled' : '') + '>' + icon('down') + '</button></li>').join('');
        if (focus) list.querySelector<HTMLElement>('[data-move="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.move) {
          const [i, d] = b.dataset.move.split(':').map(Number), j = i + d;
          [order[i], order[j]] = [order[j], order[i]]; marks = null; root.querySelector('[data-boot-say]')!.textContent = '';
          draw(j + ':' + d);
        } else if ('bootCheck' in b.dataset) {
          marks = bootRight(order); draw();
          const right = marks.filter(Boolean).length;
          root.querySelector('[data-boot-say]')!.textContent = right === order.length ? t('Alles staat goed. Zo start elke pc op.') : right + t(' van ') + order.length + t(' staan goed. Schuif de rode nog eens.');
          if (right === order.length) done();
        }
      };
      draw();
    },
  },
  micro: {
    html: () => '<div class="row pc-micro-ops" data-ops role="tablist"></div><ul class="pc-micro" data-lines></ul><p class="pc-big" data-word></p><div class="row"><button type="button" class="btn primary" data-micro-check>' + icon('check') + t('Kijk na') + '</button></div><p class="say" role="status" data-micro-say></p>',
    mount: (root, done) => {
      const filled = MICRO_START();
      let cur = 1, marks: boolean[] | null = null;
      const draw = (focus?: string) => {
        root.querySelector('[data-ops]')!.innerHTML = MICRO_OPS.map((op, i) => '<button type="button" role="tab" class="chip' + (marks ? (marks[i] ? ' ok' : ' bad') : '') + '" data-op="' + i + '" aria-selected="' + (i === cur) + '" aria-pressed="' + (i === cur) + '">' + w(op.name) + (marks ? ' ' + (marks[i] ? '✓' : '✗') : '') + '</button>').join('');
        root.querySelector('[data-lines]')!.innerHTML = MICRO_LINES.map((line, k) => { const on = !!(filled[cur] >> k & 1); return '<li><button type="button" class="btn" data-line="' + k + '" aria-pressed="' + on + '"><span class="pc-micro-led' + (on ? ' on' : '') + '" aria-hidden="true"></span>' + w(line) + '</button></li>'; }).join('');
        root.querySelector('[data-word]')!.textContent = w(MICRO_OPS[cur].name) + ' (' + MICRO_OPS[cur].code + '): ' + t('in de chip staat') + ' ' + filled[cur];
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const say = root.querySelector('[data-micro-say]')!;
        if (b.dataset.op) { cur = +b.dataset.op; draw('[data-op="' + cur + '"]'); }
        else if (b.dataset.line) { filled[cur] ^= 1 << +b.dataset.line; marks = null; say.textContent = ''; draw('[data-line="' + b.dataset.line + '"]'); }
        else if ('microCheck' in b.dataset) {
          marks = microRight(filled); draw();
          const right = marks.filter(Boolean).length;
          say.textContent = right === MICRO_OPS.length ? t('Alles goed. Dit is de microcode van jouw computer.') : right + t(' van ') + MICRO_OPS.length + t(' opdrachten goed. Tik op een rode en kijk welk draadje mist of te veel is.');
          if (right === MICRO_OPS.length) done();
        }
      };
      draw();
    },
  },
  builder: {
    html: () => '<div class="pc-build">' + (Object.keys(PC_OPTIONS) as PcSlot[]).map((slot) => '<label class="field"><span>' + w(PC_OPTIONS[slot].name) + '</span><select data-slot="' + slot + '">' +
      PC_OPTIONS[slot].options.map((o) => '<option value="' + o.id + '"' + (PC_START[slot] === o.id ? ' selected' : '') + '>' + w(o.name) + '</option>').join('') + '</select></label>').join('') + '</div><div data-verdict aria-live="polite"></div>',
    mount: (root, done) => {
      const pick: PcPick = { ...PC_START };
      const show = () => {
        const v = checkPc(pick);
        root.querySelector('[data-verdict]')!.innerHTML = '<p>' + t('Nodig: ongeveer ') + '<b>' + v.need + ' W</b> · ' + t('advies: een voeding van ') + v.advice + t(' W of meer') + '</p>' +
          (v.problems.length ? '<div class="code-msg warn"><b>' + t('Deze pc werkt nog niet') + '</b><ul>' + v.problems.map((x) => '<li>' + w(x) + '</li>').join('') + '</ul></div>' :
            '<div class="code-msg ok"><b>' + t('Deze pc werkt!') + '</b></div>') +
          (v.warnings.length ? '<ul class="note">' + v.warnings.map((x) => '<li>' + w(x) + '</li>').join('') + '</ul>' : '');
        if (!v.problems.length && pick.gpu !== 'none') done();
      };
      root.onchange = (e) => { const s = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-slot]'); if (s) { pick[s.dataset.slot as PcSlot] = s.value; show(); } };
      show();
    },
  },
};

/* lees en gelezen: Alleen lezen, de uitlegstappen zonder proefje en vragen (wens Rene, 20 dec 2026). */
type Screen = { kind: 'doel' | 'uitleg' | 'maak' | 'probeer' | 'vraag' | 'klaar' | 'lees' | 'gelezen'; n: number };

const PC_SET: KijkSet = {
  lessons: [], chapter: KIJK_DATA.find((k) => k.id === PC_CHAPTER_ID)!.chapter, home: '#pad-computer', widgets: { ...WIDGETS, ...proefSpellen(TEGELIJK_PROEVEN) },
  cover: (L) => (L.spot ? boardSvg(L.spot) + '<p class="note">' + w(BOARD_SPOTS[L.spot].name) + '</p>' : ''),
  end: t('Je hebt nu elk onderdeel van een pc gezien, en je weet hoe hij veel dingen tegelijk doet. Wil je verder bouwen? In het pad Computer bouwen staan nog de extra lessen Eigen chips.'),
};
/* Laden per pad: de pc-lessen zelf komen pas als je er een opent. */
export const renderPcLesson = (slug: string): void => { Promise.all([import('./content/pc-lessen.ts'), loadLessonArt()]).then(([m]) => { PC_SET.lessons = m.PC_LESSONS; renderKijkLesson(PC_SET, slug); }); };

export function renderKijkLesson(set: KijkSet, slug: string): void {
  const found = set.lessons.find((x) => x.slug === slug);
  if (!found) { location.replace(set.home); return; }
  const L = found;
  const plek = lesPlek(C, L.slug, readLessonAddress(location.hash).via, set.home, herkomstVoor(location.hash)), home = plek.sluit;
  const built = L.built ? C.lessons.find((l) => l.slug === L.built!.slug) : undefined;
  const chapter = kijkOf(L.slug);
  const computer = !!chapter && !!pathOf('computer')?.chapters.includes(chapter.id);
  const mk = L.make ? 1 : 0;
  const makeUnits = computer && L.make ? Math.max(1, L.make.steps.length) : mk;
  const facts = () => coverEstimate(...kijkEstimate(L));
  const questions = L.quiz.map((q, n) => kijkQuestion(q, n, w)).concat(extraQuestions(L.slug));
  const unanswered = (n: number) => questionStatus(questions[n], attemptFor(L.slug, questions[n])) === 'unanswered';
  /** Komt er na deze vraag nog een vraag die open staat? Dan kun je ze ook allemaal overslaan. */
  const moreQuestions = (n: number) => questions.some((_, k) => k > n && unanswered(k));
  const questionsLeft = () => { const result = quizSummary(L.slug, questions); return result.unanswered + result.wrong; };
  const ready = () => !!store.done[L.slug] || questionsLeft() === 0;
  const finish = () => !questionsLeft() && !store.done[L.slug] ? earn('lesson', L.slug) : '';
  /* De volgende les volgt de ingang (vraag, route), anders het pad, ook als die in een ander hoofdstuk of een bouwles is. */
  const after = plek.volgende;
  const tryFirst = set.tryFirst === L.slug;
  /* Een les zonder proefje (een eigen les van een organisatie zonder opdracht) slaat Proberen over. */
  const tries = set.widgets[L.widget.w] ? 1 : 0;
  const experiment: Screen[] = tries ? [{ kind: 'probeer', n: 0 }] : [];
  const screens: Screen[] = [{ kind: 'doel', n: 0 }, ...(tryFirst ? experiment : []), ...L.cards.map((_, n) => ({ kind: 'uitleg' as const, n })), ...(L.make ? [{ kind: 'maak' as const, n: 0 }] : []), ...(tryFirst ? [] : experiment), ...questions.map((_, n) => ({ kind: 'vraag' as const, n })), { kind: 'klaar', n: 0 }];
  const tryGroup: PhaseGroup = { kind: 'probeer', label: set.tryLabel ?? (L.make ? t('Maken') : t('Proberen')), target: tryFirst ? 1 : 1 + L.cards.length, units: tries + makeUnits, start: tryFirst ? 0 : L.cards.length };
  const explainGroup: PhaseGroup = { kind: 'uitleg', label: t('Uitleg'), target: tryFirst ? 2 : 1, units: L.cards.length, start: tryFirst ? 1 : 0 };
  const groups: PhaseGroup[] = [
    ...(tryFirst ? [tryGroup, explainGroup] : [explainGroup, tryGroup]),
    { kind: 'vraag', label: t('Vragen'), target: 1 + tries + mk + L.cards.length, units: questions.length, start: L.cards.length + tries + makeUnits },
    { kind: 'klaar', label: t('Klaar'), target: screens.length - 1, units: 1, start: L.cards.length + tries + makeUnits + questions.length },
  ].filter(g => g.units > 0) as PhaseGroup[];
  /* Alleen lezen: dezelfde uitlegkaarten achter elkaar, en aan het eind wat je nu weet. Ze staan achter de gewone schermen. */
  const readStart = screens.length;
  const all: Screen[] = [...screens, ...L.cards.map((_, n) => ({ kind: 'lees' as const, n })), { kind: 'gelezen', n: 0 }];
  const reading = (n: number) => n >= readStart;
  const readGroups: PhaseGroup[] = [{ kind: 'uitleg', label: t('Lezen'), target: readStart, units: L.cards.length, start: 0 }];
  const keyOf = (s: Screen) => s.kind === 'doel' ? undefined : stepKey(s.kind, s.kind === 'uitleg' || s.kind === 'vraag' || s.kind === 'lees' ? s.n : undefined);
  const links = useLessonLinks(L.slug, address => open(address.step), plek.via?.waarde);
  const hrefFor = (n: number) => links.href(keyOf(all[n]));
  /* De volgende les leest verder in dezelfde stand, als die les ook zo kan. */
  const afterHref = (): string => {
    if (!after) return home;
    if (!reading(at) || !kijkOf(after.slug)) return after.href;
    const a = readLessonAddress(after.href);
    return lessonHref(a.base, stepKey('lees', 0), undefined, a.via);
  };
  let at = 0, goalDone = false, skippedAll = false;
  /* Kaarten met teksten per niveau krijgen bovenaan het knopje Uitleg en onder de tekst Zeg het makkelijker. */
  const leveled = L.cards.some((c) => c.levels);
  let level: Level = levelFor(L.slug);
  lesBeeld(L.slug);
  const cardText = (c: PcLesson['cards'][number]): string => w(kaartTekst(c, level));
  document.body.classList.add('lesmodus');
  view.classList.add('les');
  view.innerHTML = lessonTop(home, w(L.title), '', levelSwitch(level)) + '<section id="card" class="stack pc-lesson"></section><div class="row code-nav"></div>';
  const card = $('#card'), navRow = $('.code-nav');

  const paceCard = () => paceChoice(pace(), t('Meteen naar de vragen'));
  /* Een bouwles op het prikbord, of een kijkles waarin je het zelf maakt. */
  const bouw = bouwSlugs(L).map((slug) => {
    const b = C.lessons.find((l) => l.slug === slug);
    if (b) return { head: t('Bouw het echt op je prikbord'), goal: b.goal, href: '#les-' + b.id, title: b.title };
    const k = kijkOf(slug)?.lessons.find((l) => l.slug === slug);
    return k ? { head: t('Maak het zelf'), goal: w(k.goal), href: '#' + k.slug, title: w(k.title) } : undefined;
  }).filter((b) => !!b);
  /* Meer bouwlessen samen in één kaart, met alleen hun namen: één ding per scherm. */
  const bouwCard = () => [...new Set(bouw.map((b) => b.head))].map((head) => {
    const own = bouw.filter((b) => b.head === head);
    return '<div class="card stack pc-built"><b>' + icon('wrench') + head + '</b>' + (own.length === 1 ? '<p>' + own[0].goal + '</p>' : '') + (head === t('Bouw het echt op je prikbord') ? '<p class="note">' + t('Dit is een extra. Je kunt ook gewoon verder met de volgende les.') + '</p>' : '') + nameLinks(own.map((b) => ({ href: b.href, title: b.title }))) + '</div>';
  }).join('');
  const related = () => nameLinks(set.related?.(L) ?? []);
  const builtCard = () => built && L.built ? '<div class="card stack pc-built">' + '<b>' + icon('wrench') + t('Dit bouwde je al') + '</b><p>' + w(L.built.what) + '</p><a href="#les-' + built.id + '">' + built.title + '</a></div>' : '';
  const body = (s: Screen): string => {
    switch (s.kind) {
      case 'doel': {
        const special = set.cover(L);
        const extraLink = computer && special.startsWith('<a') ? special : '';
        const media = (extraLink ? '' : special) || lessonArt(L.slug, 0);
        return lessonCover({
          title: w(L.title), goal: w(L.goal), learn: w(L.learn),
          plek: plekKop(plek), pills: (store.done[L.slug] ? '<span class="pill ok">' + t('Klaar') + '</span>' : '') + (leveled ? levelPill(level) : ''),
          media: media ? artTeaser(media) : '',
          facts: facts(), showSteps: computer, options: (routeTermsNote(L.slug) + alsoInNote(L.slug)) || undefined,
          description: computer ? coverDescription(w(L.goal), w(L.learn), L.cards[0] && w(L.cards[0].p), w(L.widget.p)) : undefined,
          pace: tryFirst ? '' : paceCard(), start: '<button class="btn primary" type="button" data-go="1">' + icon('play') + (store.done[L.slug] ? t('Doe de les opnieuw') : t('Start de les')) + '</button>' +
            '<button class="btn read-only" type="button" data-strip="' + readStart + '">' + icon('book') + t('Alleen lezen') + '</button>',
          groups, href: hrefFor, detail: computer ? undefined : { uitleg: L.cards.length + t(' kaarten: ') + L.cards.slice(0, 3).map((c) => w(c.h)).join(' · ') + (L.cards.length > 3 ? ' …' : ''), probeer: (L.make ? t('Maak het zelf, daarna ') : '') + w(L.widget.h) }, extra: (store.done[L.slug] ? '' : viewSummary(L.slug, [
            { label: t('Uitleg'), keys: screens.filter(x => x.kind === 'uitleg').map(x => keyOf(x)!) },
            { label: set.tryLabel ?? (L.make ? t('Maken') : t('Proberen')), keys: screens.filter(x => x.kind === 'maak' || x.kind === 'probeer').map(x => keyOf(x)!) },
          ], questionCounts(L.slug, questions), questionsHref())) + builtCard() + extraLink + related() + ookIn(L.slug) + lesVoet(L.slug),
        });
      }
      case 'uitleg': case 'lees': {
        const c = L.cards[s.n];
        return '<div class="card stack"><h2 tabindex="-1">' + leesKop(w(c.h)) + '</h2>' + lessonArt(L.slug, s.n) + leesTekst(cardText(c)) + (leveled ? easierButton(level) : '') + '</div>' + uitstapBlok(L.slug, s.n) + (s.n === 0 ? builtCard() : '');
      }
      case 'gelezen': {
        const proef = screens.findIndex((x) => x.kind === 'probeer' || x.kind === 'maak'), vraag = screens.findIndex((x) => x.kind === 'vraag');
        const more = [proef >= 0 ? '<button class="btn" type="button" data-strip="' + proef + '">' + icon(L.make ? 'wrench' : 'play') + (L.make ? t('Maak het zelf') : t('Naar het proefje')) + '</button>' : '',
          vraag >= 0 ? '<button class="btn" type="button" data-strip="' + vraag + '">' + icon('quiz') + t('Naar de vragen') + '</button>' : ''].join('');
        return '<section class="klaar-head read-done"><span class="klaar-mark" aria-hidden="true">' + icon('book') + '</span><div class="klaar-text"><h2 tabindex="-1">' + t('Alles gelezen') + '</h2><p>' + w(L.title) + '</p></div></section>' +
          klaarSummary(L.slug, w(L.learn)) +
          (more ? '<div class="card stack"><p>' + t('Je las alleen de uitleg. Het proefje en de vragen kun je nu of later doen.') + '</p><div class="row">' + more + '</div></div>' : '') + plekEinde(plek) + verderKijken(L.slug);
      }
      case 'maak': {
        const m = L.make!;
        return '<div class="card stack pc-make"><h2 tabindex="-1">' + icon('wrench') + t('Maak het zelf') + '</h2><h3>' + t('Dit heb je nodig') + '</h3><ul>' + m.need.map((x) => '<li>' + w(x) + '</li>').join('') + '</ul>' +
          '<h3>' + t('Zo doe je het') + '</h3><ol' + (makeArt(L.slug, 0) ? ' class="make-steps"' : '') + '>' + m.steps.map((x, i) => {
            const key = stepKey('maak', i);
            return '<li data-lesson-item="' + key + '">' + makeArt(L.slug, i) + '<p>' + w(x) + '</p>' + '</li>';
          }).join('') + '</ol>' + '<p class="pc-safe"><b>' + icon('info') + t('Let op') + '</b> ' + w(m.safe) + '</p>' +
          '<p class="note">' + t('Geen spullen bij de hand? Het proefje op het volgende scherm laat zien wat er gebeurt.') + '</p></div>';
      }
      case 'probeer':
        /* De opdracht staat boven het proefje, zodat je hem ziet terwijl je het doet (keuze Rene, 15 dec 2026). */
        return '<div class="card stack"><h2 tabindex="-1">' + w(L.widget.h) + '</h2><p>' + w(L.widget.p) + '</p>' +
          '<p class="goal' + (goalDone ? ' ok' : '') + '" id="goal">' + icon('flag') + ' ' + w(L.widget.goal) + '</p>' +
          '<div class="pc-widget" data-widget>' + set.widgets[L.widget.w].html() + '</div></div>' + bouwCard();
      case 'vraag':
        /* De vragen kun je overslaan: de les staat dan op Bekeken en je maakt ze later (wens Rene, 14 dec 2026). */
        return questionSlot() + (moreQuestions(s.n) ? skipAllRow(s.n > 0) : '');
      case 'klaar': {
        const open = !ready();
        const award = finish();
        if (open) markLooked(L.slug, questionsLeft());
        /* Het eigen afsluitscherm: groene kop en Dit weet je nu, ook als er nog vragen open staan (keuze Rene, 15 dec 2026). */
        return '<div data-question-finish>' + award + '</div>' + klaarScreen(L.slug, w(L.title), w(L.learn), open ? questionsLeft() : 0, true, plekKop(plek, false)) +
          plekEinde(plek) + verderKijken(L.slug) + reviewSlot() + bouwCard() + builtCard() +
          (plek.via || set.lessons[set.lessons.indexOf(L) + 1] ? '' : '<div class="card stack"><p>' + set.end + '</p></div>');
      }
    }
  };
  /** Naar de eerste vraag die nog open staat, anders naar het eind. */
  function questionsHref(): string {
    const n = questions.findIndex((_, k) => unanswered(k));
    return hrefFor(n >= 0 ? screens.findIndex(x => x.kind === 'vraag' && x.n === n) : screens.length - 1);
  }
  let addressed = -1;
  const show = (to: number, item = -1, replace = false) => {
    at = Math.max(0, Math.min(all.length - 1, to));
    const s = all[at]; addressed = item;
    const key = item >= 0 ? stepKey('maak', item) : keyOf(s);
    links.update(key, undefined, replace);
    if (at && !store.started?.[L.slug]) { (store.started ??= {})[L.slug] = Date.now(); save(); }
    if (at && s.kind !== 'gelezen') markViewed(L.slug, s.kind === 'lees' ? stepKey('uitleg', s.n) : keyOf(s) ?? 'klaar');
    /* Elk vakwoord en elke afkorting wordt aantikbaar, met de uitleg uit de begrippenlijst. */
    card.innerHTML = linkTerms(body(s), nietInLes(L.slug, lang));
    if (!at) mountArtTeaser(card);
    if (item >= 0) card.querySelector('[data-lesson-item="' + key + '"]')?.classList.add('is-addressed');
    const pos = at - 1 + (L.make && at > L.cards.length + 1 ? makeUnits - 1 : s.kind === 'maak' ? Math.max(0, item) : 0);
    $('#phase-slot').innerHTML = at === 0 ? '' : reading(at) ? phaseBar(readGroups, at - readStart, t('Lezen'), (n) => hrefFor(n)) : phaseBar(groups, pos, t('In deze les'), hrefFor);
    if (s.kind === 'probeer') set.widgets[L.widget.w].mount(card.querySelector<HTMLElement>('[data-widget]')!, () => { goalDone = true; document.getElementById('goal')?.classList.add('ok'); });
    const back = at > 0 ? '<button class="btn" type="button" data-go="-1">' + t('Terug') + '</button>' : '';
    /* Aan het eind altijd meteen door naar de volgende les, ook als er nog vragen open staan. Terug staat ernaast. */
    const primary = s.kind === 'doel' ? '' : s.kind === 'klaar' || s.kind === 'gelezen' ? '<button class="btn primary" type="button" data-go="next">' + (after ? icon('next') + t('Volgende les') : icon('back') + plek.eindKnop) + '</button>' :
      '<button class="btn primary" type="button" data-go="1">' + (s.kind === 'vraag' && unanswered(s.n) ? t('Sla over') : s.kind !== 'vraag' && screens[at + 1]?.kind === 'vraag' ? icon('quiz') + t('Naar de vragen') : t('Verder')) + '</button>';
    navRow.hidden = at === 0; navRow.innerHTML = back + primary;
    if (s.kind === 'vraag') mountQuestion(card.querySelector<HTMLElement>('[data-lesson-question]')!, L.slug, questions[s.n], {
      title: t('Vraag ') + (s.n + 1) + t(' van ') + questions.length, intro: s.n === 0 ? questionsIntro(questions.length) : undefined,
      onAnswer: () => { const next = navRow.querySelector('[data-go="1"]'); if (next) next.textContent = t('Verder');
        const skip = card.querySelector('[data-skip-row]'); if (skip) skip.outerHTML = skipAllRow(true); },
    });
    if (s.kind === 'klaar') mountReview(card.querySelector<HTMLElement>('[data-lesson-review]')!, L.slug, questions, {
      offerFirst: true, autoRetry: !skippedAll,
      onAnswer: () => {
        const left = questionsLeft(), award = left ? '' : finish();
        updateLooked(L.slug, left);
        card.querySelector('[data-question-finish]')!.innerHTML = award;
        card.querySelector('[data-klaar-slot]')!.innerHTML = klaarHead(w(L.title), left);
      },
    });
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('[data-widget]')) return;
    if (levelClick(b, L.slug, (to) => { level = to; show(at, addressed); })) return;
    if (b.dataset.strip !== undefined) { show(+b.dataset.strip); window.scrollTo(0, 0); }
    else if (b.dataset.go !== undefined) {
      if (b.dataset.go === 'next') { location.hash = afterHref().slice(1); return; }
      let to = at + +b.dataset.go;
      /* Alleen lezen blijft bij de uitleg: terug vanaf de eerste kaart is het voorblad. */
      if (reading(at) && to < readStart) to = 0;
      else if (!reading(at) && to >= readStart) to = readStart - 1;
      if (!reading(at) && !tryFirst && pace() === 'snel' && +b.dataset.go > 0) while (screens[to] && (screens[to].kind === 'uitleg' || screens[to].kind === 'maak' || screens[to].kind === 'probeer')) to++;
      show(to); window.scrollTo(0, 0); card.querySelector<HTMLElement>('h2')?.focus();
    } else if (b.dataset.pace) { setPace(b.dataset.pace === 'snel' ? 'snel' : 'rustig'); card.querySelector('.pace-slot')!.innerHTML = paceCard(); }
    else if (b.dataset.speak !== undefined) b.setAttribute('aria-pressed', String(readAloud(card, lang, b)));
    else if (b.dataset.skipQuestions !== undefined) { skippedAll = true; show(screens.length - 1); window.scrollTo(0, 0); card.querySelector<HTMLElement>('h2')?.focus(); }
  };
  function open(key?: string) {
    const item = stepIndex(key, 'maak', L.make?.steps.length ?? 0);
    const i = all.findIndex(s => item >= 0 ? s.kind === 'maak' : keyOf(s) === key);
    show(i, item, true);
    window.scrollTo(0, 0);
    if (item >= 0) jumpToLessonItem(card.querySelector('[data-lesson-item="' + key + '"]'));
  }
  open(readLessonAddress(location.hash).step);
}
