import { t, lang } from './i18n';
import { icon } from './icons';
import { SPEECH_RATES, canSpeak, getSpeech, onSpeechProblem, onVoices, saveSpeech, speakSample, speechState, voiceChoices, type SpeechRate, type SpeechState } from './speech';

/**
 * Keuzes voor voorlezen: tempo en stem. Staan in het menu Weergave in de les en op Meer > Weergave en leesbaarheid,
 * met een eigen scherm Betere stem (#betere-stem) dat uitlegt hoe je een mooiere stem op je toestel zet.
 */
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const code = (): 'nl' | 'en' => lang === 'en' ? 'en' : 'nl';

export const rateLabels = (): Record<SpeechRate, string> => ({ slow: t('Rustig'), normal: t('Gewoon'), fast: t('Vlot') });

/** De keuzelijst met stemmen. De eerste keuze laat Schakel de beste stem kiezen. */
export function voiceOptions(): string {
  const now = getSpeech().voice[code()];
  const list = voiceChoices(code(), t);
  return '<option value="">' + t('Beste stem (vanzelf)') + '</option>' +
    list.map((v) => '<option value="' + attr(v.id) + '"' + (v.id === now ? ' selected' : '') + '>' + attr(v.label) + '</option>').join('');
}

/** Ververs de stemmenlijsten op het scherm: het toestel geeft zijn stemmen soms pas later. */
export function refreshVoices(root: ParentNode = document): void {
  root.querySelectorAll<HTMLSelectElement>('select[data-speech-voice]').forEach((s) => { if (document.activeElement !== s) s.innerHTML = voiceOptions(); });
  root.querySelectorAll<HTMLElement>('[data-speech-why]').forEach((p) => showWhy(p, speechState(code())));
}

/** Waarom voorlezen hier niet lukt, en wat je dan doet. Leeg als het gewoon werkt. */
export function speechWhy(state: SpeechState, android = deviceKind(navigator.userAgent, navigator.maxTouchPoints ?? 0) === 'android'): string {
  if (state === 'geen-voorlezen') return t('Deze browser kan niet voorlezen.') + ' ' + (android ? t('Open Schakel in Chrome of Firefox, of gebruik de Android-app (bij Meer).') : t('Open Schakel in een andere browser, zoals Chrome, Edge, Firefox of Safari.'));
  if (state === 'geen-stem') return t('Er staat nog geen Nederlandse stem op dit toestel.') + ' <a href="#betere-stem">' + t('Zo zet je hem erop') + '</a>';
  if (state === 'start-niet') return t('Het voorlezen start niet in deze browser. Probeer het nog eens, of open Schakel in een andere browser.');
  return '';
}
function showWhy(p: HTMLElement, state: SpeechState): void {
  const text = speechWhy(state);
  if (p.innerHTML !== text) p.innerHTML = text;
  p.hidden = !text;
}
const whyLine = (): string => { const why = speechWhy(speechState(code())); return '<p class="note speech-why" data-speech-why role="status"' + (why ? '' : ' hidden') + '>' + why + '</p>'; };

if (typeof document !== 'undefined') {
  onVoices(() => refreshVoices());
  /* Lukt het voorlezen niet, dan gaat het menu weer open met de reden erin. */
  onSpeechProblem((state, button) => {
    const sw = button?.closest('.speak-switch') ?? null;
    if (sw) {
      sw.querySelector<HTMLElement>('.speak-menu')!.hidden = false;
      sw.querySelector('[data-speak-open]')?.setAttribute('aria-expanded', 'true');
    }
    (sw ?? document).querySelectorAll<HTMLElement>('[data-speech-why]').forEach((p) => showWhy(p, state));
  });
}

const sample = () => t('Hallo! Zo klinkt voorlezen in Schakel. Een schakelaar opent of sluit de stroomkring.');

/**
 * Het luidsprekertje in de vaste lesbalk (keuze Rene, 14 dec 2026: instellingen bij het luidsprekertje).
 * Een tik opent een klein menu: bovenaan Lees voor (of Stop), daaronder tempo en stem.
 * De knop Lees voor heeft data-speak; de les zelf weet welke kaart hij voorleest.
 * Het luidsprekertje staat er altijd, ook als deze browser niet kan voorlezen: het menu zegt dan waarom, en wat wel werkt.
 */
export function speakSwitch(): string {
  if (!canSpeak()) {
    const name = t('Voorlezen');
    return '<div class="speak-switch"><button type="button" class="les-tool" data-speak-open aria-expanded="false" aria-haspopup="true" aria-label="' + attr(name) + '" title="' + attr(name) + '">' + icon('speak') + '</button>' +
      '<div class="level-menu speak-menu" hidden><p class="level-menu-head">' + name + '</p>' + whyLine() + '</div></div>';
  }
  const now = getSpeech(), label = t('Voorlezen: tik voor tempo en stem');
  return '<div class="speak-switch"><button type="button" class="les-tool" data-speak-open aria-expanded="false" aria-haspopup="true" aria-label="' + attr(label) + '" title="' + attr(label) + '">' + icon('speak') + '</button>' +
    '<div class="level-menu speak-menu" hidden>' + whyLine() +
    '<button type="button" class="btn primary speak-go" data-speak aria-pressed="false">' + icon('play') + '<span class="speak-start">' + t('Lees voor') + '</span>' + icon('stop') + '<span class="speak-stop">' + t('Stop') + '</span></button>' +
    '<div class="display-row" role="radiogroup" aria-label="' + attr(t('Tempo van voorlezen')) + '"><span>' + t('Tempo') + '</span><div class="display-seg">' +
    SPEECH_RATES.map((r) => '<button type="button" role="radio" data-speech-rate="' + r + '" aria-checked="' + (now.rate === r) + '">' + rateLabels()[r] + '</button>').join('') +
    '</div></div><label class="display-row"><span>' + t('Stem') + '</span><select class="search speech-voice" data-speech-voice>' + voiceOptions() + '</select></label>' +
    '<p class="note"><a href="#betere-stem">' + t('Een mooiere stem?') + '</a></p></div></div>';
}

function closeSpeak(sw: Element): void {
  const menu = sw.querySelector<HTMLElement>('.speak-menu');
  if (menu && !menu.hidden) { menu.hidden = true; sw.querySelector('[data-speak-open]')?.setAttribute('aria-expanded', 'false'); }
}

/* Het menu open en dicht. Lees voor doet het menu dicht, zodat je de zin ziet meelichten. */
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (!target) return;
    const sw = target.closest('.speak-switch');
    document.querySelectorAll('.speak-switch').forEach((x) => { if (x !== sw) closeSpeak(x); });
    if (!sw) return;
    if (target.closest('a[href]') || target.closest('[data-speak]')) { closeSpeak(sw); return; }
    const b = target.closest<HTMLElement>('[data-speak-open]');
    if (!b) return;
    const menu = sw.querySelector<HTMLElement>('.speak-menu')!, open = menu.hidden;
    menu.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    if (open) { refreshVoices(menu); menu.querySelector<HTMLElement>('[data-speak]')?.focus({ preventScroll: true }); }
    e.stopPropagation();
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.speak-switch').forEach(closeSpeak); });
}

/** Een deel voor op Meer > Sam en voorlezen. */
export function speechSettingsCard(): string {
  if (!canSpeak()) return '<div class="card stack"><h2>' + t('Voorlezen') + '</h2><p>' + speechWhy('geen-voorlezen') + '</p></div>';
  const now = getSpeech();
  return '<div class="card stack speech-settings"><h2>' + t('Voorlezen') + '</h2>' + whyLine() +
    '<label class="display-setting" for="speech-rate"><span>' + t('Tempo') + '</span><select class="search" id="speech-rate" data-speech-rate-select>' +
    SPEECH_RATES.map((r) => '<option value="' + r + '"' + (now.rate === r ? ' selected' : '') + '>' + rateLabels()[r] + '</option>').join('') + '</select></label>' +
    '<label class="display-setting" for="speech-voice"><span>' + t('Stem') + '</span><select class="search" id="speech-voice" data-speech-voice>' + voiceOptions() + '</select></label>' +
    '<div class="row"><button type="button" class="btn" data-speech-try>' + icon('speak') + t('Probeer') + '</button>' +
    '<a class="btn" href="#betere-stem">' + icon('info') + t('Betere stem') + '</a></div></div>';
}

/* Tempo en stem kiezen, waar de keuzes ook staan. */
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const b = (e.target as Element | null)?.closest<HTMLElement>('[data-speech-rate], [data-speech-try]');
    if (!b) return;
    if (b.dataset.speechRate) {
      saveSpeech({ ...getSpeech(), rate: b.dataset.speechRate });
      document.querySelectorAll('[data-speech-rate]').forEach((x) => x.setAttribute('aria-checked', String((x as HTMLElement).dataset.speechRate === b.dataset.speechRate)));
      speakSample(code(), t('Zo snel lees ik voor.'));
    } else speakSample(code(), sample());
    e.stopPropagation();
  });
  document.addEventListener('change', (e) => {
    const s = e.target as HTMLSelectElement | null;
    if (!s || s.tagName !== 'SELECT') return;
    if ('speechVoice' in s.dataset) {
      document.querySelectorAll<HTMLSelectElement>('select[data-speech-voice]').forEach((x) => { if (x !== s) x.value = s.value; });
      saveSpeech({ ...getSpeech(), voice: { ...getSpeech().voice, [code()]: s.value } });
      speakSample(code(), sample());
    } else if ('speechRateSelect' in s.dataset) saveSpeech({ ...getSpeech(), rate: s.value });
    else return;
    e.stopPropagation();
  });
}

/* ---------- Scherm Betere stem ---------- */

type Device = 'android' | 'ios' | 'mac' | 'windows' | 'chromebook' | 'other';

export function deviceKind(ua: string, touch = 0): Device {
  if (/Android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touch > 1)) return 'ios';
  if (/CrOS/i.test(ua)) return 'chromebook';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'mac';
  if (/Windows/i.test(ua)) return 'windows';
  return 'other';
}

/** Per toestel: de naam en de stappen om een mooiere Nederlandse stem te zetten. */
export function voiceSteps(): Record<Device, { name: string; steps: string[] }> {
  return {
    android: { name: t('Android-telefoon of -tablet'), steps: [
      t('Open Instellingen en zoek op Tekst-naar-spraak.'),
      t('Kies als voorleesprogramma Spraakservices van Google.'),
      t('Tik op het tandwieltje, dan Spraakgegevens installeren, en download Nederlands.'),
      t('Kom terug en kies hier bij Stem de stem die je het mooist vindt.'),
    ] },
    ios: { name: t('iPhone of iPad'), steps: [
      t('Open Instellingen, dan Toegankelijkheid, dan Gesproken materiaal.'),
      t('Tik op Stemmen en dan op Nederlands.'),
      t('Download een stem met Verbeterd of Premium achter de naam, bijvoorbeeld Xander of Claire.'),
      t('Kom terug en kies hier bij Stem de nieuwe stem.'),
    ] },
    mac: { name: t('Mac'), steps: [
      t('Open Systeeminstellingen, dan Toegankelijkheid, dan Gesproken materiaal.'),
      t('Tik bij Systeemstem op het i-tje en dan op Nederlands.'),
      t('Download een stem met Verbeterd of Premium achter de naam.'),
      t('Start de browser opnieuw en kies hier bij Stem de nieuwe stem.'),
    ] },
    windows: { name: t('Windows-computer'), steps: [
      t('Open Instellingen, dan Tijd en taal, dan Spraak.'),
      t('Kies Stemmen toevoegen en voeg Nederlands toe.'),
      t('Start de browser opnieuw en kies hier bij Stem de nieuwe stem.'),
      t('In Microsoft Edge staan ook natuurlijke stemmen. Die werken alleen met internet.'),
    ] },
    chromebook: { name: t('Chromebook'), steps: [
      t('Open Instellingen, dan Toegankelijkheid, dan Tekst-naar-spraak.'),
      t('Kies Spraakengine en download Nederlands.'),
      t('Kom terug en kies hier bij Stem de nieuwe stem.'),
    ] },
    other: { name: t('Ander toestel'), steps: [
      t('Zoek in de instellingen van je toestel naar Tekst-naar-spraak of Stemmen.'),
      t('Download een Nederlandse stem, als dat kan.'),
      t('Kies hier bij Stem de nieuwe stem.'),
    ] },
  };
}

export function renderVoiceHelp(): void {
  const here = deviceKind(navigator.userAgent, navigator.maxTouchPoints ?? 0);
  const all = voiceSteps(), mine = all[here];
  const list = (d: { steps: string[] }) => '<ol class="voice-steps">' + d.steps.map((s) => '<li>' + s + '</li>').join('') + '</ol>';
  const others = (Object.keys(all) as Device[]).filter((d) => d !== here && d !== 'other');
  document.querySelector<HTMLElement>('#view')!.innerHTML = '<section class="stack voice-help"><h1>' + t('Een mooiere stem') + '</h1><p class="lead">' +
    t('Schakel leest voor met een stem die op je toestel staat. Zo werkt het ook zonder internet en blijft wat je leest op je toestel. Veel toestellen hebben een mooiere stem die je er gratis bij kunt zetten.') + '</p><p>' +
    t('Hoor je een stem in de verkeerde taal? Dan staat er nog geen Nederlandse stem op je toestel. Dit zijn de stappen.') + '</p>' +
    '<div class="card stack"><h2>' + mine.name + '</h2>' + list(mine) +
    (canSpeak() ? '<div class="row"><button type="button" class="btn" data-speech-try>' + icon('speak') + t('Probeer') + '</button><a class="btn" href="#sam">' + icon('back') + t('Terug') + '</a></div>' + whyLine() : '') +
    '</div><details class="card"><summary>' + t('Een ander toestel') + '</summary>' +
    others.map((d) => '<h3>' + all[d].name + '</h3>' + list(all[d])).join('') + '</details></section>';
}
