/**
 * Hoe een chip eruitziet op zijn eigen scherm, in het uitlegvel en op het kaartje Nieuw blokje:
 * een tekening van de pootjes met hun namen, en de lagen waaruit hij van binnen bestaat.
 */
import { CHIP_INFO, chipShortOf, type ChipInfo } from './content/chips';
import { lang, t } from './i18n';
import { icon } from './icons';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Een ~ voor de naam betekent: werkt op een 0. In het datasheet staat er een streep boven. */
const pinName = (name: string): string => (name.startsWith('~') ? '<tspan text-decoration="overline">' + esc(name.slice(1)) + '</tspan>' : esc(name));
const pinClass = (name: string): string => (/^(VCC|VDD)$/.test(name) ? 'plus' : /^(GND|VSS)$/.test(name) ? 'min' : '');

/** De pootjes van een chip zoals in het datasheet: pootje 1 linksboven bij de inkeping, dan tegen de klok in. */
export function chipPinout(c: ChipInfo, small = false): string {
  const n = c.pins.length;
  if (c.type === 'LCD1602') {
    /* Het lettervenster heeft al zijn pootjes op één rij. */
    const step = 26, w = n * step + 20;
    return '<svg class="pinout sip' + (small ? ' small' : '') + '" viewBox="0 0 ' + w + ' 150" role="img" aria-label="' + esc(t('Pootjes van ') + c.type) + '">' +
      '<rect class="body" x="4" y="4" width="' + (w - 8) + '" height="70" rx="6"/><rect class="glass" x="40" y="16" width="' + (w - 80) + '" height="46" rx="3"/>' +
      '<text class="name" x="' + w / 2 + '" y="44" text-anchor="middle">' + c.type + '</text>' +
      c.pins.map((p, i) => { const x = 20 + i * step; return '<rect class="leg ' + pinClass(p) + '" x="' + (x - 4) + '" y="74" width="8" height="14"/><text class="no" x="' + x + '" y="100" text-anchor="middle">' + (i + 1) + '</text><text class="pin" transform="translate(' + (x + 4) + ' 108) rotate(60)">' + pinName(p) + '</text>'; }).join('') + '</svg>';
  }
  const half = n / 2, row = 22, h = half * row + 20, bodyX = 78, bodyW = 64, w = bodyX * 2 + bodyW;
  let out = '<svg class="pinout' + (small ? ' small' : '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(t('Pootjes van ') + c.type) + '">' +
    '<rect class="body" x="' + bodyX + '" y="4" width="' + bodyW + '" height="' + (h - 8) + '" rx="5"/>' +
    '<path class="notch" d="M' + (bodyX + bodyW / 2 - 9) + ' 4 a9 9 0 0 0 18 0"/>' +
    '<text class="name" transform="translate(' + (bodyX + bodyW / 2 + 5) + ' ' + h / 2 + ') rotate(-90)" text-anchor="middle">' + c.type + '</text>';
  for (let i = 0; i < half; i++) {
    const y = 14 + i * row + row / 2, left = c.pins[i], right = c.pins[n - 1 - i];
    out += '<rect class="leg ' + pinClass(left) + '" x="' + (bodyX - 12) + '" y="' + (y - 4) + '" width="12" height="8"/><text class="no" x="' + (bodyX + 6) + '" y="' + (y + 4) + '">' + (i + 1) + '</text>' +
      '<text class="pin" x="' + (bodyX - 16) + '" y="' + (y + 4) + '" text-anchor="end">' + pinName(left) + '</text>' +
      '<rect class="leg ' + pinClass(right) + '" x="' + (bodyX + bodyW) + '" y="' + (y - 4) + '" width="12" height="8"/><text class="no" x="' + (bodyX + bodyW - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + (n - i) + '</text>' +
      '<text class="pin" x="' + (bodyX + bodyW + 16) + '" y="' + (y + 4) + '">' + pinName(right) + '</text>';
  }
  return out + '</svg>';
}

/** In lopende tekst: ~1Q wordt 1Q met een streep erboven, zoals in het datasheet. */
export const pinText = (text: string): string => text.replace(/~([A-Za-z0-9]+)/g, '<span class="overline">$1</span>');

const count = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

/** Van binnen, laag voor laag: elke laag is aantikbaar als er een begrip bij hoort. */
export function chipLayers(c: ChipInfo): string {
  return '<ol class="chip-layers"><li><b>' + c.type + '</b> <span>' + c[lang].kid + '</span></li>' +
    c.layers.map((l) => '<li>' + icon('next') + '<b>' + count(l.n) + '</b> ' + (l.term ? '<button class="word" type="button" data-term="' + l.term + '">' + l[lang] + '</button>' : l[lang]) + '</li>').join('') + '</ol>';
}

/** Het kaartje Nieuw blokje, als theoriescherm in de les: wat hij doet, zijn pootjes en hoe je hem aansluit. */
export function chipLessonCard(c: ChipInfo): string {
  return '<section class="card stack chip-card"><p class="kicker">' + icon('chip') + t('Nieuw blokje') + '</p><h2 tabindex="-1">' + c[lang].t + ': ' + c[lang].kid + '</h2>' +
    '<div class="chip-split"><div class="stack"><p>' + c[lang].s + '</p><p>' + pinText(c[lang].pins) + '</p></div>' + chipPinout(c) + '</div>' +
    '<button class="btn" type="button" data-term="' + c.id + '">' + icon('book') + t('Alles over de ') + c.type + t(', ook van binnen') + '</button></section>';
}

export const allChips = (): ChipInfo[] => CHIP_INFO;

/** Wat een chip is, in een paar woorden: 74HC86 → vier ANDERS-poorten. Leeg als de chip onbekend is. */
export const chipShort = (type: string): string => chipShortOf(type, lang);
/** Een chipnaam die altijd zegt wat hij is, en die je aantikt voor het chipscherm. */
export const chipTag = (type: string, prefix = ''): string => {
  const c = CHIP_INFO.find((x) => x.type === type);
  return c ? '<button class="chip-name" type="button" data-term="' + c.id + '">' + prefix + '<b>' + c.type + '</b> <small>' + chipShort(type) + '</small></button>' : prefix + type;
};

/* ---------- Overal op het scherm: een chipnaam zegt wat hij is ---------- */
const CHIP_RE = new RegExp('(?<![\\w-])(' + CHIP_INFO.map((c) => c.type).join('|') + ')(?![\\w-])');
const SKIP_CHIPS = 'svg, button, a, textarea, input, select, option, title, script, style, code, .chip-kid, [data-term], .pinout, .chip-card h2, .chip-layers';
const BLOCK = 'p, li, summary, td, th, label, figcaption, h1, h2, h3, h4, dd, dt, .grab-item, section, div';
/**
 * Zoek chipnamen in gewone tekst die niet zeggen wat de chip is, en zet er de omschrijving achter:
 * 74HC86 (vier ANDERS-poorten). Je tikt hem aan voor het chipscherm. Eén keer per alinea is genoeg.
 */
export function annotateChips(root: ParentNode): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const hits: { node: Text; type: string; at: number }[] = [];
  const seen = new Map<Element, Set<string>>();
  for (let n = walker.nextNode() as Text | null; n; n = walker.nextNode() as Text | null) {
    const m = CHIP_RE.exec(n.data);
    if (!m) continue;
    const el = n.parentElement;
    if (!el || el.closest(SKIP_CHIPS)) continue;
    const block = el.closest(BLOCK) ?? el, short = chipShort(m[1]);
    if (!short || (block.textContent ?? '').includes(short)) continue;
    const done = seen.get(block) ?? new Set<string>();
    if (done.has(m[1])) continue;
    done.add(m[1]); seen.set(block, done);
    hits.push({ node: n, type: m[1], at: m.index });
  }
  for (const { node, type, at } of hits) {
    const c = CHIP_INFO.find((x) => x.type === type)!, rest = node.splitText(at), after = rest.splitText(type.length);
    /* In een label of samenvatting geen knop: daar doet een tik al iets anders. */
    const plain = !!node.parentElement?.closest('label, summary');
    const el = document.createElement(plain ? 'span' : 'button');
    if (!plain) { (el as HTMLButtonElement).type = 'button'; el.className = 'word chip-auto'; el.dataset.term = c.id; }
    el.innerHTML = type + ' <small class="chip-kid">(' + chipShort(type) + ')</small>';
    rest.replaceWith(el);
    void after;
  }
}
