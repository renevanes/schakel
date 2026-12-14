/**
 * Het scherm Reacties: bij een les (#reacties-les-16) of algemeen voor ideeën en vragen (#reacties).
 * Eerst een korte uitleg; het reactievak van giscus komt pas na een tik (keuze 14 dec 2026): zo haalt Schakel
 * niets van buiten op zolang je er niet om vraagt. In de Android-app reageer je via de site in je browser,
 * want inloggen bij GitHub lukt niet in de app zelf.
 */
import { getDisplay } from './display-settings';
import { icon } from './icons';
import { lang, t } from './i18n';
import { view } from './shared';
import { TITLE_KEY } from './reacties-tool';
import { GENERAL_TERM, GISCUS, GISCUS_ORIGIN, SESSION_KEY, SITE_URL, category, discussionsUrl, frameSrc, giscusTheme, lessonKey, reactionsOn, takeSession } from './reacties-core';

const inApp = typeof window !== 'undefined' && !!(window as unknown as { SchakelApp?: unknown }).SchakelApp;
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Net terug van inloggen bij giscus? Dan staat ?giscus=… in het adres: bewaar die sessie en laad het reactievak meteen. */
let justSignedIn = false;
if (typeof location !== 'undefined' && location.search.includes('giscus=')) {
  const { session, clean } = takeSession(location.href);
  if (session) { try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch { /* dan vraagt giscus het later opnieuw */ } justSignedIn = true; }
  history.replaceState(history.state, '', clean);
}

function session(): string {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) ?? '""') as string; } catch { localStorage.removeItem(SESSION_KEY); return ''; }
}
const theme = (): string => {
  const d = getDisplay();
  return giscusTheme(d.theme, d.contrast, typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches);
};

let cleanup: (() => void) | null = null;

/** Zet het iframe van giscus in het vak. Het luistert naar de hoogte en past het thema aan als je Weergave verandert. */
function mount(box: HTMLElement, general: boolean, term: string): void {
  cleanup?.();
  const input = { cfg: GISCUS!, general, term, origin: location.href, lang, theme: theme(), description: document.querySelector<HTMLMetaElement>('meta[name=description]')?.content ?? '' };
  const src = frameSrc({ ...input, session: session() });
  if (!src) return;
  const frame = document.createElement('iframe');
  frame.className = 'giscus-frame';
  frame.title = t('Reacties');
  frame.setAttribute('allow', 'clipboard-write');
  frame.src = src;
  box.replaceChildren(frame);
  const onMessage = (e: MessageEvent) => {
    if (e.origin !== GISCUS_ORIGIN || e.source !== frame.contentWindow) return;
    const g = (e.data as { giscus?: { resizeHeight?: number; signOut?: boolean; error?: string } } | null)?.giscus;
    if (!g) return;
    if (g.resizeHeight) frame.style.height = Math.ceil(g.resizeHeight) + 'px';
    const expired = g.error && /Bad credentials|Invalid state value|State has expired/.test(g.error);
    if (g.signOut || (expired && localStorage.getItem(SESSION_KEY) !== null)) {
      localStorage.removeItem(SESSION_KEY);
      frame.src = frameSrc({ ...input, theme: theme(), session: '' })!;
    }
  };
  /* Weergave verandert het thema van Schakel via data-theme en data-contrast op <html>; geef het door aan giscus. */
  const watch = new MutationObserver(() => frame.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, GISCUS_ORIGIN));
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-contrast'] });
  window.addEventListener('message', onMessage);
  const leave = () => { if (!document.body.contains(frame)) stop(); };
  const stop = () => { window.removeEventListener('message', onMessage); window.removeEventListener('hashchange', leave); watch.disconnect(); cleanup = null; };
  window.addEventListener('hashchange', leave);
  cleanup = stop;
}

export function renderReactions(): void {
  const key = location.hash.replace(/^#reacties-?/, '').split('?', 1)[0];
  const general = !key;
  const term = general ? GENERAL_TERM : lessonKey(key);
  let title = '';
  try { const s = JSON.parse(sessionStorage.getItem(TITLE_KEY) ?? 'null') as { key?: string; title?: string } | null; if (s?.key === key && s.title) title = s.title; } catch { /* zonder titel */ }
  const ready = term !== null && !!category(GISCUS, general);
  const pageUrl = SITE_URL + '#reacties' + (general ? '' : '-' + key);

  const back = general ? '<a class="back" href="#meer">' + t('← Meer') + '</a>' : '<a class="back" href="#' + esc(key) + '">' + t('← Terug naar de les') + '</a>';
  const head = general ? '<h1>' + t('Reacties en ideeën') + '</h1><p class="lead">' + t('Heb je een idee, een vraag of een fout gevonden? Schrijf het hier. Iedereen kan meelezen.') + '</p>'
    : '<h1>' + t('Reacties bij deze les') + '</h1>' + (title ? '<p class="lead">' + esc(title) + '</p>' : '') + '<p>' + t('Wat vond je ervan? Liep je ergens vast, of klopt er iets niet? Schrijf het hier.') + '</p>';
  const how = '<p class="note">' + t('De reacties staan op GitHub, een site waar makers samen aan software werken. Lezen kan iedereen. Om te schrijven log je in met een gratis account van GitHub. Schakel laadt het reactievak van giscus (een gratis hulpje van buiten) pas als je erom vraagt.') + '</p>';
  const action = !ready ? '<p class="note">' + t('Reageren staat nog niet aan. Kijk later nog eens.') + '</p>'
    : inApp ? '<p>' + t('In de app kun je niet inloggen bij GitHub. Open deze pagina in je browser om te reageren.') + '</p><div class="row"><a class="btn primary" href="' + pageUrl + '" target="_blank" rel="noopener">' + icon('chat') + t('Open in browser') + '</a></div>'
    : '<div class="row"><button class="btn primary" type="button" data-giscus-load>' + icon('chat') + t('Toon reacties') + '</button><a class="btn" href="' + discussionsUrl(GISCUS) + '" target="_blank" rel="noopener">' + t('Alles op GitHub') + '</a></div>';
  view.innerHTML = back + '<section class="stack reacties">' + head + '<div class="card stack">' + how + action + '<p class="note" data-giscus-offline hidden>' + t('Hiervoor heb je internet nodig.') + '</p><div class="giscus-box" data-giscus-box></div></div></section>';

  if (!ready || inApp) return;
  const box = view.querySelector<HTMLElement>('[data-giscus-box]')!;
  const load = () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { view.querySelector<HTMLElement>('[data-giscus-offline]')!.hidden = false; return; }
    view.querySelector('[data-giscus-load]')?.closest('.row')?.remove();
    view.querySelector('.reacties .card > .note')?.remove();
    mount(box, general, term!);
  };
  view.onclick = (e) => { if ((e.target as Element).closest('[data-giscus-load]')) load(); };
  if (justSignedIn) { justSignedIn = false; load(); }
}

/** Een tegel voor Meer; leeg zolang reageren nog niet aanstaat. */
export const reactionsTile = (item: (href: string, title: string, sub: string, ico: string) => string): string =>
  reactionsOn() && category(GISCUS, true) ? item('#reacties', t('Reacties en ideeën'), t('Deel een idee of vraag, of meld een fout'), 'reacties') : '';
