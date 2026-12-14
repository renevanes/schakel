/**
 * Het verhaal: de proefjes van het eerste deel van Computer bouwen (#verhaal-*).
 * Het lesscherm zelf is renderKijkLesson uit pc.ts. Teksten staan in content/verhaal-lessen.ts.
 */
import { LETTERS_MIN, VERHAAL_CHAPTER, VERHAAL_LESSONS, bitsOf, codeOf } from './content/verhaal-lessen';
import { PAD_PROGRAMMA } from './content/pad-programma';
import { PAD_VERHALEN, beweging, padVerhaalChapter, padVerhaalOf, shuffled, type Proef, type Wiel } from './content/pad-verhaal';
import { KIJK, codeSet } from './paths';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { icon } from './icons';
import { lang, t } from './i18n';
import { C } from './shared';
import './verhaal.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const lights = (bits: number[]): string => '<span class="vh-bits" aria-hidden="true">' + bits.map((b) => '<i' + (b ? ' class="on"' : '') + '></i>').join('') + '</span>';

/** Les 1: typ een woord en zie elke letter als getal en als acht lampjes. */
const letters: Widget = {
  html: () => '<label class="field"><span>' + t('Typ een woord') + '</span><input type="text" maxlength="10" autocomplete="off" autocapitalize="off" spellcheck="false" data-word></label><ol class="vh-letters" data-out aria-live="polite"></ol>',
  mount: (root, done) => {
    const input = root.querySelector<HTMLInputElement>('[data-word]')!, out = root.querySelector<HTMLElement>('[data-out]')!;
    const show = () => {
      const chars = [...input.value].slice(0, 10);
      out.innerHTML = chars.length ? chars.map((ch) => {
        const code = codeOf(ch);
        return '<li><b>' + (ch === ' ' ? '␣' : esc(ch)) + '</b><span class="vh-num">' + (code === undefined ? '?' : code) + '</span>' + (code === undefined ? '<small>' + t('past niet in acht lampjes') + '</small>' : lights(bitsOf(code))) + '</li>';
      }).join('') : '<li class="vh-empty">' + t('Hier komen je letters.') + '</li>';
      if (chars.filter((c) => c.trim() && codeOf(c) !== undefined).length >= LETTERS_MIN) done();
    };
    input.oninput = show; show();
  },
};

/** Les 2: een schakelaar zet lampje 1 aan; die stroom zet een stroomdeurtje om dat lampje 2 bedient. Het deurtje kun je omdraaien. */
const deurtje: Widget = {
  html: () => '<div class="vh-chain" data-chain></div><div class="row"><button type="button" class="btn" data-flip>' + icon('flip') + t('Draai het deurtje om') + '</button></div>',
  mount: (root, done) => {
    let sw = false, inv = false, both = false, split = false;
    const box = root.querySelector<HTMLElement>('[data-chain]')!, flip = root.querySelector<HTMLButtonElement>('[data-flip]')!;
    const lamp = (on: boolean, n: number) => '<span class="vh-lamp' + (on ? ' on' : '') + '" role="img" aria-label="' + t('Lampje ') + n + ': ' + (on ? t('aan') : t('uit')) + '"><i></i><small>' + t('Lampje ') + n + '</small></span>';
    const draw = () => {
      const l1 = sw, l2 = inv ? !sw : sw;
      box.innerHTML = '<button type="button" class="vh-switch' + (sw ? ' on' : '') + '" aria-pressed="' + sw + '" data-sw><span class="vh-knob"></span><small>' + (sw ? t('dicht') : t('open')) + '</small></button>' +
        '<span class="vh-wire' + (sw ? ' live' : '') + '"></span>' + lamp(l1, 1) + '<span class="vh-wire' + (sw ? ' live' : '') + '"></span>' +
        '<span class="vh-valve' + (l2 ? ' on' : '') + '"><b>' + (inv ? t('omgedraaid') : t('stroomdeurtje')) + '</b><small>' + (l2 ? t('dicht: stroom door') : t('open: geen stroom')) + '</small></span>' +
        '<span class="vh-wire' + (l2 ? ' live' : '') + '"></span>' + lamp(l2, 2);
      flip.setAttribute('aria-pressed', String(inv));
      if (l1 && l2) both = true;
      if (l1 && !l2) split = true;
      if (both && split) done();
    };
    box.onclick = (e) => { if ((e.target as HTMLElement).closest('[data-sw]')) { sw = !sw; draw(); } };
    flip.onclick = () => { inv = !inv; draw(); };
    draw();
  },
};

/** De naam van een hoofdstuk van een pad: een programmeerhoofdstuk, een deel van een kijkhoofdstuk (11-2) of een gewoon hoofdstuk. */
function chapterName(pad: string, key: string): string {
  const code = codeSet(pad).chapters.find((c) => c.key === key);
  if (code && pad !== 'computer' && pad !== 'ai' && pad !== 'samenstellen' && pad !== 'netwerk') return w(code.title);
  const [id, part] = key.split('-');
  const kijk = KIJK.find((k) => String(k.id) === id);
  if (part && kijk?.parts?.[+part - 1]) return w(kijk.parts[+part - 1].title);
  return C.chapters.find((c) => String(c.id) === id)?.title ?? '';
}

/** Les 3: de mijlpalen van een pad, één per hoofdstuk, met de vraag die je daarna kunt beantwoorden. */
const reisOf = (pad: string): Widget => ({
  html: () => {
    const g = PAD_PROGRAMMA[pad];
    return '<ol class="vh-reis">' + (g.reis ?? []).map((r, n) => '<li><button type="button" data-stop="' + n + '"><span class="vh-n">' + (n + 1) + '</span>' + w(r.titel) + '</button></li>').join('') + '</ol><div class="vh-stop card stack" data-detail aria-live="polite"><p>' + t('Tik op een mijlpaal.') + '</p></div>';
  },
  mount: (root, done) => {
    const g = PAD_PROGRAMMA[pad], stops = g.reis ?? [], seen = new Set<number>(), detail = root.querySelector<HTMLElement>('[data-detail]')!;
    root.querySelector<HTMLElement>('.vh-reis')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-stop]');
      if (!b) return;
      const n = +b.dataset.stop!, r = stops[n], name = chapterName(pad, r.hoofdstuk), vraag = g.vragen?.[r.hoofdstuk];
      seen.add(n);
      root.querySelectorAll<HTMLElement>('[data-stop]').forEach((x) => { x.classList.toggle('seen', seen.has(+x.dataset.stop!)); x.setAttribute('aria-pressed', String(x === b)); });
      detail.innerHTML = '<small class="vh-kicker">' + t('Hoofdstuk ') + (n + 1) + (name ? ' · ' + esc(name) : '') + '</small><h3>' + w(r.titel) + '</h3>' + (vraag ? '<p>' + t('Daarna kun je deze vraag beantwoorden:') + ' <b>' + w(vraag) + '</b></p>' : '') +
        '<p class="note">' + seen.size + t(' van ') + stops.length + t(' bekeken') + '</p>';
      if (seen.size === stops.length) done();
    };
  },
});
const reis = reisOf('computer');

/** Sorteerspel: elk stukje hoort in één bak. Eén stukje tegelijk; een goede keuze schuift het in de bak. */
const sorteer = (p: Extract<Proef, { soort: 'sorteer' }>): Widget => ({
  html: () => '<div class="vh-sort"><p class="vh-kicker" data-count></p><p class="vh-item" data-item aria-live="polite"></p><p class="vh-ask">' + w(p.vraag) + '</p><div class="vh-bins" data-bins>' +
    p.bakken.map((b, i) => '<button type="button" class="btn" data-bin="' + i + '">' + w(b) + '</button>').join('') + '</div><p class="say" role="status" data-say></p>' +
    '<div class="vh-sorted">' + p.bakken.map((b, i) => '<div><b>' + w(b) + '</b><ul data-in="' + i + '"></ul></div>').join('') + '</div></div>',
  mount: (root, done) => {
    const order = shuffled(p.items.length);
    let at = 0;
    const item = root.querySelector<HTMLElement>('[data-item]')!, say = root.querySelector<HTMLElement>('[data-say]')!, count = root.querySelector<HTMLElement>('[data-count]')!;
    const show = () => {
      count.textContent = Math.min(at + 1, p.items.length) + t(' van ') + p.items.length;
      if (at < p.items.length) { item.textContent = w(p.items[order[at]][0]); return; }
      item.textContent = t('Alles staat op de goede plek.');
      root.querySelectorAll<HTMLButtonElement>('[data-bin]').forEach((b) => (b.disabled = true));
      done();
    };
    root.querySelector<HTMLElement>('[data-bins]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bin]');
      if (!b || at >= p.items.length) return;
      const [txt, bin] = p.items[order[at]];
      if (+b.dataset.bin! !== bin) { say.textContent = t('Nog niet goed. Kies een andere.'); return; }
      say.textContent = t('Goed.');
      root.querySelector<HTMLElement>('[data-in="' + bin + '"]')!.insertAdjacentHTML('beforeend', '<li>' + esc(w(txt)) + '</li>');
      at++; show();
    };
    show();
  },
});

/** Volgordespel: tik de stappen aan in de goede volgorde. */
const volgorde = (p: Extract<Proef, { soort: 'volgorde' }>): Widget => ({
  html: () => '<ol class="vh-order" data-done></ol><div class="vh-pick" data-pick>' + shuffled(p.stappen.length).map((i) => '<button type="button" class="btn" data-step="' + i + '">' + w(p.stappen[i]) + '</button>').join('') + '</div><p class="say" role="status" data-say></p>',
  mount: (root, done) => {
    let next = 0;
    const list = root.querySelector<HTMLElement>('[data-done]')!, say = root.querySelector<HTMLElement>('[data-say]')!;
    root.querySelector<HTMLElement>('[data-pick]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-step]');
      if (!b) return;
      if (+b.dataset.step! !== next) { say.textContent = t('Die komt later. Wat gebeurt er eerst?'); return; }
      list.insertAdjacentHTML('beforeend', '<li>' + esc(w(p.stappen[next])) + '</li>');
      b.remove(); next++;
      say.textContent = next === p.stappen.length ? t('Alles staat op volgorde.') : t('Goed. Wat komt daarna?');
      if (next === p.stappen.length) done();
    };
  },
});

/** Twee wielen: kies per wiel vooruit, stil of achteruit en zie wat de robotauto doet. */
const wielen: Widget = {
  html: () => {
    const seg = (side: 'l' | 'r', label: string) => '<fieldset class="vh-wheel"><legend>' + label + '</legend>' + ([[1, t('Vooruit')], [0, t('Stil')], [-1, t('Achteruit')]] as [Wiel, string][]).map(([v, s]) => '<button type="button" class="btn" data-' + side + '="' + v + '">' + s + '</button>').join('') + '</fieldset>';
    return '<div class="vh-car-row">' + seg('l', t('Linkerwiel')) + '<svg class="vh-car" viewBox="0 0 120 120" role="img" data-car aria-label=""><g data-body><rect x="38" y="34" width="44" height="56" rx="10" class="vh-car-body"/><rect x="28" y="46" width="10" height="30" rx="3" class="vh-car-wheel"/><rect x="82" y="46" width="10" height="30" rx="3" class="vh-car-wheel"/><circle cx="60" cy="40" r="4" class="vh-car-eye"/></g><path data-arrow class="vh-car-arrow" d=""/></svg>' + seg('r', t('Rechterwiel')) + '</div><p class="vh-big" data-what aria-live="polite"></p><p class="note" data-seen></p>';
  },
  mount: (root, done) => {
    let l: Wiel = 0, r: Wiel = 0;
    const seen = new Set<string>(), goals = ['rechtdoor', 'bocht', 'draai', 'achteruit'];
    const NAMES: Record<string, string> = { stil: t('De auto staat stil.'), rechtdoor: t('De auto rijdt rechtdoor.'), achteruit: t('De auto rijdt achteruit.'), 'bocht-links': t('De auto maakt een bocht naar links.'), 'bocht-rechts': t('De auto maakt een bocht naar rechts.'), draai: t('De auto draait op zijn plek rond.') };
    const ARROWS: Record<string, string> = { stil: '', rechtdoor: 'M60 28V8M52 16l8-8 8 8', achteruit: 'M60 96v18M52 106l8 8 8-8', 'bocht-links': 'M60 28C60 14 44 8 26 10M34 4l-8 6 8 6', 'bocht-rechts': 'M60 28C60 14 76 8 94 10M86 4l8 6-8 6', draai: 'M100 62a40 40 0 1 1-12-28M80 24l8 10-12 2' };
    const draw = () => {
      const m = beweging(l, r);
      root.querySelectorAll<HTMLElement>('[data-l]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.l! === l)));
      root.querySelectorAll<HTMLElement>('[data-r]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.r! === r)));
      root.querySelector('[data-arrow]')!.setAttribute('d', ARROWS[m]);
      root.querySelector('[data-car]')!.setAttribute('aria-label', NAMES[m]);
      root.querySelector('[data-what]')!.textContent = NAMES[m];
      if (m !== 'stil') seen.add(m.startsWith('bocht') ? 'bocht' : m);
      root.querySelector('[data-seen]')!.textContent = t('Gevonden: ') + goals.filter((g) => seen.has(g)).length + t(' van ') + goals.length;
      if (goals.every((g) => seen.has(g))) done();
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-l],[data-r]');
      if (!b) return;
      if (b.dataset.l !== undefined) l = +b.dataset.l as Wiel; else r = +b.dataset.r! as Wiel;
      draw();
    };
    draw();
  },
};

/** Een pin als uitgang (GP15 met een lampje) en een pin als ingang (GP14 met een knop). */
const pin: Widget = {
  html: () => '<div class="vh-pins"><div class="card stack"><b>' + t('Uitgang GP15') + '</b><span class="vh-lamp" data-lamp><i></i><small data-volt>0 V</small></span><div class="row"><button type="button" class="btn" data-out="1">' + t('Zet op 1') + '</button><button type="button" class="btn" data-out="0">' + t('Zet op 0') + '</button></div></div>' +
    '<div class="card stack"><b>' + t('Ingang GP14') + '</b><button type="button" class="vh-switch" data-knop aria-pressed="false"><span class="vh-knob"></span><small>' + t('Houd ingedrukt') + '</small></button><p class="vh-big" data-read aria-live="polite"></p></div></div>',
  mount: (root, done) => {
    let lit = false, read = false;
    const lamp = root.querySelector<HTMLElement>('[data-lamp]')!, knop = root.querySelector<HTMLElement>('[data-knop]')!, out = root.querySelector<HTMLElement>('[data-read]')!;
    const setOut = (v: boolean) => { lamp.classList.toggle('on', v); root.querySelector('[data-volt]')!.textContent = v ? '3,3 V' : '0 V'; if (v) lit = true; check(); };
    const setIn = (v: boolean) => { knop.classList.toggle('on', v); knop.setAttribute('aria-pressed', String(v)); out.textContent = t('Het programma leest: ') + (v ? '1' : '0'); if (v) read = true; check(); };
    const check = () => { if (lit && read) done(); };
    root.querySelectorAll<HTMLElement>('[data-out]').forEach((b) => (b.onclick = () => setOut(b.dataset.out === '1')));
    knop.onpointerdown = (e) => { e.preventDefault(); setIn(true); };
    knop.onpointerup = knop.onpointerleave = knop.onpointercancel = () => setIn(false);
    knop.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setIn(true); } };
    knop.onkeyup = () => setIn(false);
    setIn(false);
  },
};

/** Het proefje bij een proef uit content/pad-verhaal.ts. */
const proefWidget = (p: Proef): Widget => (p.soort === 'sorteer' ? sorteer(p) : p.soort === 'volgorde' ? volgorde(p) : p.soort === 'reis' ? reisOf(p.pad) : p.soort === 'wielen' ? wielen : pin);

const VERHAAL_SET: KijkSet = {
  lessons: VERHAAL_LESSONS, chapter: VERHAAL_CHAPTER, home: '#pad-computer', widgets: { letters, deurtje, reis },
  cover: () => '',
  end: t('Je weet nu wat een computer doet en hoe je hem gaat bouwen. In het volgende hoofdstuk maak je kennis met je spullen en het prikbord.'),
};
/** Het verhaal van de andere paden: dezelfde lesvorm, met de proefjes uit content/pad-verhaal.ts. */
const PAD_SETS: Record<string, KijkSet> = Object.fromEntries(PAD_VERHALEN.map((v) => [v.pad, {
  lessons: v.lessons, chapter: padVerhaalChapter(v), home: '#pad-' + v.pad, cover: () => '', end: w(v.end),
  widgets: Object.fromEntries(Object.entries(v.proeven).map(([k, p]) => [k, proefWidget(p)])),
}]));
export const renderVerhaalLesson = (slug: string): void => { const v = padVerhaalOf(slug); renderKijkLesson(v ? PAD_SETS[v.pad] : VERHAAL_SET, slug); };
