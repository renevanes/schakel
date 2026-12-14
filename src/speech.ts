/**
 * Voorlezen met de stem van het toestel (Web Speech API), ook zonder internet.
 * Kiest de beste stem die het toestel heeft en leest per zin, zodat lange kaarten niet halverwege stoppen.
 */

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default'>;

/** Woorden in een stemnaam die op een betere (natuurlijke) stem wijzen. */
const GOOD = /natural|neural|enhanced|premium|online|wavenet|siri/i;
/** Oude of robotachtige stemmen die we liever niet kiezen. */
const POOR = /espeak|compact|novelty|whisper|bad news|bells|bubbles|cellos|zarvox|trinoids|albert|jester|organ|superstar|boing|deranged/i;

/** Een score per stem: eerst de juiste taal en regio, dan de kwaliteit. Hoger is beter, -1 is de verkeerde taal. */
export function voiceScore(v: VoiceLike, lang: string): number {
  const want = lang.toLowerCase(), base = want.split('-')[0];
  const has = v.lang.toLowerCase().replace('_', '-');
  if (has.split('-')[0] !== base) return -1;
  let s = has === want ? 20 : 10;
  if (GOOD.test(v.name)) s += 8;
  if (/google/i.test(v.name)) s += 4;
  if (POOR.test(v.name)) s -= 15;
  if (v.default) s += 1;
  return s;
}

/** De beste stem voor deze taal, of niets als het toestel er geen heeft. */
export function bestVoice<V extends VoiceLike>(voices: readonly V[], lang: string): V | undefined {
  let best: V | undefined, top = -1;
  for (const v of voices) { const s = voiceScore(v, lang); if (s > top) { top = s; best = v; } }
  return best;
}

/** Knipt tekst in zinnen van hooguit ongeveer 200 tekens; sommige browsers stoppen bij lange stukken. */
export function speechChunks(text: string, max = 200): string[] {
  const parts = text.replace(/\s+/g, ' ').trim().match(/[^.!?…:;]+[.!?…:;]*\s*/g) ?? [];
  const out: string[] = [];
  let cur = '';
  for (const p of parts) {
    if (cur && (cur + p).length > max) { out.push(cur.trim()); cur = ''; }
    if (p.length > max) {
      for (const w of p.split(' ')) {
        if (cur && (cur + ' ' + w).length > max) { out.push(cur.trim()); cur = ''; }
        cur += (cur ? ' ' : '') + w;
      }
    } else cur += p;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

let voices: SpeechSynthesisVoice[] = [];
let pressed: HTMLElement | undefined;
let appBusy = false;
function loadVoices(): void { voices = window.speechSynthesis?.getVoices() ?? []; }
if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

function release(): void { pressed?.setAttribute('aria-pressed', 'false'); pressed = undefined; appBusy = false; }

/** De Android-app leest zelf voor: de WebView van Android kent geen speechSynthesis. */
type AppSpeech = { speak(text: string, lang: string): void; stopSpeaking(): void; isSpeaking(): boolean };
function appSpeech(): AppSpeech | undefined {
  const app = typeof window === 'undefined' ? undefined : (window as unknown as { SchakelApp?: Partial<AppSpeech> }).SchakelApp;
  return app && typeof app.speak === 'function' && typeof app.stopSpeaking === 'function' ? app as AppSpeech : undefined;
}
if (typeof window !== 'undefined') (window as unknown as { schakelSpeechDone?: () => void }).schakelSpeechDone = release;

/** Kan dit toestel voorlezen? In de browser met speechSynthesis, in de app met de stem van Android. */
export function canSpeak(): boolean {
  return typeof window !== 'undefined' && ('speechSynthesis' in window || !!appSpeech());
}

/** Stopt het voorlezen en zet de knop weer uit. */
export function stopSpeaking(): void {
  if (appBusy) appSpeech()?.stopSpeaking();
  window.speechSynthesis?.cancel();
  release();
}

/** Leest tekst voor. Geeft false als er niets te lezen is of als het voorlezen juist stopt. */
export function speak(text: string, lang: string, button?: HTMLElement): boolean {
  const app = appSpeech();
  if (app && !window.speechSynthesis) {
    if (appBusy) { stopSpeaking(); return false; }
    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) return false;
    release();
    pressed = button; appBusy = true;
    app.speak(clean, lang === 'en' ? 'en' : 'nl');
    return true;
  }
  const speech = window.speechSynthesis;
  if (!speech) return false;
  if (speech.speaking || speech.pending) { stopSpeaking(); return false; }
  const chunks = speechChunks(text);
  if (!chunks.length) return false;
  if (!voices.length) loadVoices();
  const tag = lang === 'en' ? 'en-GB' : 'nl-NL';
  const voice = bestVoice(voices, tag) ?? bestVoice(voices, lang === 'en' ? 'en-US' : 'nl-BE');
  release();
  pressed = button;
  chunks.forEach((c, n) => {
    const u = new SpeechSynthesisUtterance(c);
    u.lang = voice?.lang ?? tag;
    if (voice) u.voice = voice;
    u.rate = 0.95;
    if (n === chunks.length - 1) { u.onend = release; u.onerror = release; }
    speech.speak(u);
  });
  return true;
}
