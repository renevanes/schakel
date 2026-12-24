/**
 * Voorlezen met de stem van het toestel, ook zonder internet.
 * In de browser met de Web Speech API (speechSynthesis), in de Android-app met de stem van Android (SchakelApp).
 * Kiest de beste stem die het toestel heeft, of de stem die je zelf koos, leest per zin en laat die zin meelichten.
 */

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default'>;

/** Woorden in een stemnaam die op een betere (natuurlijke) stem wijzen. */
const GOOD = /natural|neural|enhanced|premium|verbeterd|online|wavenet|siri/i;
/** Oude of robotachtige stemmen die we liever niet kiezen. */
const POOR = /espeak|compact|novelty|whisper|bad news|bells|bubbles|cellos|zarvox|trinoids|albert|jester|organ|superstar|boing|deranged/i;

/** Firefox op Android en sommige stemmen van Android geven een taal in drie letters: nld-NLD-f000 in plaats van nl-NL. */
const SHORT: Record<string, string> = { nld: 'nl', dut: 'nl', eng: 'en', bel: 'be', gbr: 'gb', usa: 'us' };
/** De taal van een stem in één vorm, zoals nl-nl, hoe het toestel hem ook schrijft (nl_NL, nld-NLD-f000). */
export function voiceLang(lang: string): string {
  return lang.toLowerCase().split(/[-_]/).slice(0, 2).map((x) => SHORT[x] ?? x).join('-');
}

/** Een score per stem: eerst de juiste taal en regio, dan de kwaliteit. Hoger is beter, -Infinity is de verkeerde taal. */
export function voiceScore(v: VoiceLike, lang: string): number {
  const want = lang.toLowerCase(), base = want.split('-')[0];
  const has = voiceLang(v.lang);
  if (has.split('-')[0] !== base) return -Infinity;
  let s = has === want ? 20 : 10;
  if (GOOD.test(v.name)) s += 8;
  if (/google/i.test(v.name)) s += 4;
  if (POOR.test(v.name)) s -= 15;
  if (v.default) s += 1;
  return s;
}

/** De beste stem voor deze taal, of niets als het toestel er geen heeft. */
export function bestVoice<V extends VoiceLike>(voices: readonly V[], lang: string): V | undefined {
  let best: V | undefined, top = -Infinity;
  for (const v of voices) { const s = voiceScore(v, lang); if (s > top) { top = s; best = v; } }
  return best;
}

/** Alle stemmen in deze taal, de beste eerst. */
export function voicesFor<V extends VoiceLike>(voices: readonly V[], lang: string): V[] {
  return voices.filter((v) => voiceScore(v, lang) > -Infinity).sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang) || a.name.localeCompare(b.name));
}

/** Een stuk tekst om voor te lezen, met zijn plek in de hele tekst. */
export interface Span { text: string; start: number; end: number }

/** Knipt tekst in zinnen (lange zinnen in stukken van hooguit ongeveer 200 tekens; sommige browsers stoppen bij lange stukken). */
export function speechSpans(text: string, max = 200): Span[] {
  const out: Span[] = [];
  let start = -1, end = -1;
  const flush = () => { if (start >= 0 && text.slice(start, end).trim()) out.push(trim(text, start, end)); start = -1; };
  const add = (s: number, e: number) => {
    if (start >= 0 && e - start > max) flush();
    if (start < 0) start = s;
    end = e;
  };
  for (const m of text.matchAll(/[^.!?…:;]+[.!?…:;]*\s*/g)) {
    const s = m.index, e = s + m[0].length;
    /* Elke zin een eigen stuk, zodat precies die zin meelicht; heel korte stukjes (een kop) gaan mee met de volgende. */
    if (e - s <= max) { add(s, e); if (/[.!?…]\s*$/.test(m[0]) && end - start >= 40) flush(); continue; }
    for (const w of m[0].matchAll(/\S+\s*/g)) add(s + w.index, s + w.index + w[0].length);
  }
  flush();
  return out;
}
function trim(text: string, s: number, e: number): Span {
  while (s < e && /\s/.test(text[s])) s++;
  while (e > s && /\s/.test(text[e - 1])) e--;
  return { text: text.slice(s, e).replace(/\s+/g, ' '), start: s, end: e };
}

/** Alleen de tekst van de stukken, voor wie geen plek nodig heeft. */
export function speechChunks(text: string, max = 200): string[] { return speechSpans(text, max).map((s) => s.text); }

/* ---------- Jouw keuzes: tempo en stem ---------- */

export const SPEECH_KEY = 'schakel.voorlezen';
export const SPEECH_RATES = ['slow', 'normal', 'fast'] as const;
export type SpeechRate = typeof SPEECH_RATES[number];
export interface SpeechSettings { rate: SpeechRate; voice: { nl: string; en: string } }
export const DEFAULT_SPEECH: Readonly<SpeechSettings> = { rate: 'normal', voice: { nl: '', en: '' } };
const RATE: Record<SpeechRate, number> = { slow: 0.75, normal: 0.95, fast: 1.2 };

export function cleanSpeech(value: unknown): SpeechSettings {
  const v = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const voice = (v.voice && typeof v.voice === 'object' ? v.voice : {}) as Record<string, unknown>;
  const name = (x: unknown) => typeof x === 'string' && x.length <= 200 ? x : '';
  return {
    rate: (SPEECH_RATES as readonly unknown[]).includes(v.rate) ? v.rate as SpeechRate : 'normal',
    voice: { nl: name(voice.nl), en: name(voice.en) },
  };
}
let settings: SpeechSettings = (() => {
  try { return cleanSpeech(JSON.parse(localStorage.getItem(SPEECH_KEY) ?? 'null')); } catch { return cleanSpeech(null); }
})();
export function getSpeech(): Readonly<SpeechSettings> { return settings; }
export function saveSpeech(value: unknown): void {
  settings = cleanSpeech(value);
  try { localStorage.setItem(SPEECH_KEY, JSON.stringify(settings)); } catch { /* geldt dan alleen voor dit bezoek */ }
}

/* ---------- De stem van het toestel ---------- */

/** De Android-app leest zelf voor: de WebView van Android kent geen speechSynthesis. */
type AppSpeech = {
  speak(text: string, lang: string): void; stopSpeaking(): void; isSpeaking(): boolean;
  speakParts?(parts: string, lang: string, rate: number, voice: string): void; voices?(lang: string): string;
};
function appSpeech(): AppSpeech | undefined {
  const app = typeof window === 'undefined' ? undefined : (window as unknown as { SchakelApp?: Partial<AppSpeech> }).SchakelApp;
  return app && typeof app.speak === 'function' && typeof app.stopSpeaking === 'function' ? app as AppSpeech : undefined;
}
const browserSpeech = (): SpeechSynthesis | undefined => typeof window === 'undefined' ? undefined : window.speechSynthesis ?? undefined;

let voices: SpeechSynthesisVoice[] = [];
const listeners = new Set<() => void>();
function loadVoices(): void { voices = browserSpeech()?.getVoices() ?? []; listeners.forEach((f) => f()); }
if (browserSpeech()) {
  loadVoices();
  browserSpeech()!.addEventListener?.('voiceschanged', loadVoices);
}
/** Laat weten als het toestel zijn stemmen later geeft (Chrome doet dat). */
export function onVoices(f: () => void): void { listeners.add(f); }

/** Kan dit toestel voorlezen? */
export function canSpeak(): boolean { return !!browserSpeech() || !!appSpeech(); }

/**
 * Kan dit toestel voorlezen in deze taal? 'geen-voorlezen': de browser kent het niet (zoals een browser binnen een andere app).
 * 'geen-stem': er zijn stemmen, maar geen in deze taal. Voorlezen zou dan met een stem in de verkeerde taal gaan, dus dat doen we niet.
 * Geeft de browser een lege lijst, dan weten we het niet en proberen we het.
 */
export type SpeechState = 'ok' | 'geen-voorlezen' | 'geen-stem' | 'start-niet';
export function stateFor(able: boolean, list: readonly VoiceLike[], lang: string): SpeechState {
  if (!able) return 'geen-voorlezen';
  return list.length && !bestVoice(list, tagOf(lang)) ? 'geen-stem' : 'ok';
}
const tagOf = (lang: string): string => lang === 'en' ? 'en-GB' : 'nl-NL';
export function speechState(lang: string): SpeechState { return stateFor(canSpeak(), browserSpeech() ? voices : [], lang); }

/** Laat weten dat het voorlezen niet lukte, en bij welke knop, zodat het scherm kan zeggen waarom. */
type Problem = (why: SpeechState, button?: HTMLElement) => void;
let onProblem: Problem = () => { /* nog geen scherm */ };
export function onSpeechProblem(f: Problem): void { onProblem = f; }
/** Zo lang wachten we op de eerste zin. Sommige browsers doen anders niets en zeggen ook niets. */
const START_MS = 8000;

/** Een stem om uit te kiezen: id is wat we bewaren, label wat je ziet. */
export interface VoiceChoice { id: string; label: string }

/** Maakt van een Android-stemnaam (nl-nl-x-tfb-local) iets leesbaars. */
export function appVoiceLabel(id: string, n: number, t: (s: string) => string): string {
  const region = /-be-|_be|-be$/i.test(id) ? ' · ' + t('Vlaams') : '';
  return t('Stem') + ' ' + (n + 1) + region + (/network|online/i.test(id) ? ' · ' + t('met internet') : '');
}

/** De stemmen die je kunt kiezen in deze taal ('nl' of 'en'), de beste eerst. */
export function voiceChoices(lang: string, t: (s: string) => string): VoiceChoice[] {
  const app = appSpeech();
  if (app && !browserSpeech()) {
    if (typeof app.voices !== 'function') return [];
    let ids: string[] = [];
    try { ids = JSON.parse(app.voices(lang)) as string[]; } catch { ids = []; }
    return ids.filter((x) => typeof x === 'string').map((id, n) => ({ id, label: appVoiceLabel(id, n, t) }));
  }
  return voicesFor(voices, tagOf(lang)).map((v) => ({
    id: v.name, label: v.name.replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s+-\s+.*$/, '') + (v.localService ? '' : ' · ' + t('met internet')),
  }));
}

/* ---------- Voorlezen en meelichten ---------- */

let pressed: HTMLElement | undefined;
let busy = false;
/** Elke voorleesbeurt een eigen nummer: een late melding van een gestopte beurt doet niets meer. */
let session = 0;
let lit: { ranges: Range[]; el: HTMLElement } | undefined;
const HIGHLIGHT = 'schakel-voorlezen';

function light(n: number): void {
  if (!lit || typeof CSS === 'undefined' || !('highlights' in CSS) || typeof Highlight === 'undefined') return;
  const r = lit.ranges[n];
  if (!r) { CSS.highlights.delete(HIGHLIGHT); return; }
  CSS.highlights.set(HIGHLIGHT, new Highlight(r));
  const box = r.getBoundingClientRect(), top = 72, bottom = window.innerHeight - 88;
  if (box.height && (box.top < top || box.bottom > bottom)) {
    const smooth = !document.documentElement.matches('[data-motion="reduce"]') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollBy({ top: box.top - top - 24, behavior: smooth ? 'smooth' : 'auto' });
  }
}

function release(): void {
  pressed?.setAttribute('aria-pressed', 'false');
  pressed = undefined; busy = false; lit = undefined;
  if (typeof CSS !== 'undefined' && 'highlights' in CSS) CSS.highlights.delete(HIGHLIGHT);
}
if (typeof window !== 'undefined') {
  const w = window as unknown as { schakelSpeechDone?: () => void; schakelSpeechAt?: (n: number) => void; schakelSpeechNoVoice?: () => void };
  w.schakelSpeechDone = release;
  w.schakelSpeechAt = (n) => { if (busy) light(n); };
  /* De app meldt dat Android geen stem in deze taal heeft. */
  w.schakelSpeechNoVoice = () => { const b = pressed; release(); onProblem('geen-stem', b); };
  /* Een andere taal kiezen laadt de pagina opnieuw: de stem mag dan niet in de oude taal doorpraten. */
  window.addEventListener('pagehide', stopSpeaking);
}

/** Stopt het voorlezen en zet de knop weer uit. */
export function stopSpeaking(): void {
  if (busy) appSpeech()?.stopSpeaking();
  browserSpeech()?.cancel();
  release();
}

/** Leest stukken tekst voor en laat bij elk stuk zijn plek in de kaart meelichten. */
function speakSpans(spans: Span[], ranges: Range[] | undefined, el: HTMLElement | undefined, lang: string, button?: HTMLElement): boolean {
  /* Nog een tik op dezelfde knop stopt; een andere knop stopt het oude en begint opnieuw. */
  if (busy && pressed === button) { stopSpeaking(); return false; }
  if (busy) stopSpeaking();
  const browser = browserSpeech();
  if (browser?.speaking || browser?.pending) browser.cancel();
  if (!spans.length) return false;
  release();
  const me = ++session;
  pressed = button; busy = true;
  if (ranges && el) lit = { ranges, el };
  const rate = RATE[settings.rate], code = lang === 'en' ? 'en' : 'nl', chosen = settings.voice[code];
  const app = appSpeech();
  if (app && !browser) {
    if (typeof app.speakParts === 'function') app.speakParts(JSON.stringify(spans.map((s) => s.text)), code, rate, chosen);
    else app.speak(spans.map((s) => s.text).join(' '), code);
    return true;
  }
  if (!browser) { release(); onProblem('geen-voorlezen', button); return false; }
  const tag = tagOf(code);
  if (!bestVoice(voices, tag)) loadVoices();
  if (speechState(code) !== 'ok') { release(); onProblem('geen-stem', button); return false; }
  const voice = voices.find((v) => v.name === chosen && voiceScore(v, tag) > -Infinity) ?? bestVoice(voices, tag);
  let started = false;
  const fail = (why: SpeechState) => { if (me !== session || !busy) return; session++; browser.cancel(); release(); onProblem(why, button); };
  window.setTimeout(() => { if (!started) fail('start-niet'); }, START_MS);
  spans.forEach((s, n) => {
    const u = new SpeechSynthesisUtterance(s.text);
    u.lang = voice?.lang ?? tag;
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onstart = () => { started = true; if (busy && me === session) light(n); };
    const last = () => { if (n === spans.length - 1 && me === session) release(); };
    u.onend = () => { started = true; last(); };
    u.onerror = (e) => {
      if (e.error === 'language-unavailable' || e.error === 'voice-unavailable') fail('geen-stem');
      else if (!started && (e.error === 'synthesis-failed' || e.error === 'synthesis-unavailable')) fail('start-niet');
      else last();
    };
    browser.speak(u);
  });
  return true;
}

/** Leest losse tekst voor (zonder meelichten). Geeft false als er niets te lezen is of als het voorlezen juist stopt. */
export function speak(text: string, lang: string, button?: HTMLElement): boolean {
  return speakSpans(speechSpans(text), undefined, undefined, lang, button);
}

/** Wat niet voorgelezen wordt: knoppen, tekeningen en dichte uitklapblokken. */
const SKIP = 'button:not(.word), .row, svg, .grab, figure, details:not([open]) > :not(summary), [hidden], script, style';
const BLOCK = /^(H[1-6]|P|LI|DT|DD|DIV|SUMMARY|FIGCAPTION|TD|TH|SECTION|ARTICLE|HEADER|FOOTER|UL|OL|TABLE|TR|BLOCKQUOTE)$/;

/** De voorleestekst van een stuk scherm, met bij elk teken de plek in de pagina. */
export function readableText(el: HTMLElement): { text: string; at: (i: number) => [Text, number] } {
  const nodes: { node: Text; start: number }[] = [];
  let text = '', lastBlock: Element | null = null;
  const blockOf = (n: Node) => { let e = n.parentElement; while (e && e !== el && !BLOCK.test(e.tagName)) e = e.parentElement; return e; };
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const p = n.parentElement;
    if (!p || (p !== el && p.closest(SKIP) && el.contains(p.closest(SKIP)))) continue;
    if (!n.nodeValue?.trim()) { if (n.nodeValue) { nodes.push({ node: n as Text, start: text.length }); text += n.nodeValue; } continue; }
    const block = blockOf(n);
    if (lastBlock && block !== lastBlock) {
      const head = /^(H[1-6]|SUMMARY|DT)$/.test(lastBlock.tagName) && !/[.!?:…]\s*$/.test(text);
      text += head ? '. ' : ' ';
    }
    lastBlock = block;
    nodes.push({ node: n as Text, start: text.length });
    text += n.nodeValue;
  }
  const at = (i: number): [Text, number] => {
    let k = 0;
    while (k + 1 < nodes.length && nodes[k + 1].start <= i) k++;
    const { node, start } = nodes[k];
    return [node, Math.max(0, Math.min(node.length, i - start))];
  };
  return { text, at };
}

/** Leest een stuk scherm voor en laat de zin die je hoort meelichten. */
export function speakElement(el: HTMLElement, lang: string, button?: HTMLElement): boolean {
  if (busy && pressed === button) { stopSpeaking(); return false; }
  const { text, at } = readableText(el);
  const spans = speechSpans(text);
  let ranges: Range[] | undefined;
  try {
    ranges = spans.map((s) => { const r = document.createRange(); r.setStart(...at(s.start)); r.setEnd(...at(s.end)); return r; });
  } catch { ranges = undefined; }
  return speakSpans(spans, ranges, el, lang, button);
}

/** Een voorbeeldzin met de stem en het tempo die je nu kiest. */
export function speakSample(lang: string, text: string): void { stopSpeaking(); speak(text, lang); }
