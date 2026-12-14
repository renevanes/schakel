import { t } from './i18n';
import { store, save } from './shared';
import { reducedMotion } from './display-settings';
import { TOUR, TOUR_PARTS, unseenParts, type TourPart, type TourStop } from './rondleiding-core';

/* De rondleiding op het scherm. De lijst met stops staat in rondleiding-core.ts. */
const shown = (el: Element): boolean => {
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return false;
  const s = getComputedStyle(el);
  return s.visibility !== 'hidden' && s.display !== 'none' && !el.closest('[hidden], .is-hidden');
};
/** De zichtbare elementen van een stop. Bij meer treffers alleen wat in beeld staat, zoals de knoppen onderin. */
function targets(stop: TourStop, root: ParentNode = document): HTMLElement[] {
  const all = [...root.querySelectorAll<HTMLElement>(stop.sel)].filter(shown);
  if (all.length < 2) return all;
  const inView = all.filter((el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; });
  return inView.length ? inView : all.slice(0, 1);
}
function box(els: HTMLElement[]): DOMRect {
  const rs = els.map((el) => el.getBoundingClientRect());
  const l = Math.min(...rs.map((r) => r.left)), tp = Math.min(...rs.map((r) => r.top));
  return new DOMRect(l, tp, Math.max(...rs.map((r) => r.right)) - l, Math.max(...rs.map((r) => r.bottom)) - tp);
}

let active: (() => void) | null = null;
export const tourOpen = (): boolean => !!active;

/**
 * Start de rondleiding met de stops die nu in beeld zijn. parts: welke delen; zonder: alles op dit scherm.
 * Na afloop (of overslaan) onthoudt het profiel die delen.
 */
export function startTour(parts: TourPart[] = TOUR_PARTS): boolean {
  if (active) return false;
  const stops = TOUR.filter((s) => parts.includes(s.part) && targets(s).length);
  if (!stops.length) return false;
  document.querySelectorAll('.level-menu:not([hidden])').forEach((m) => { m.setAttribute('hidden', ''); });
  const back = document.activeElement as HTMLElement | null;
  const wrap = document.createElement('div');
  wrap.className = 'tour';
  wrap.innerHTML = '<div class="tour-spot" aria-hidden="true"></div>' +
    '<div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-head" aria-describedby="tour-body">' +
    '<p class="tour-count"></p><h2 id="tour-head"></h2><p id="tour-body"></p>' +
    '<div class="tour-buttons"><button type="button" class="btn small tour-skip">' + t('Overslaan') + '</button>' +
    '<button type="button" class="btn small tour-back">' + t('Terug') + '</button>' +
    '<button type="button" class="btn small primary tour-next"></button></div></div>';
  document.body.append(wrap);
  if (reducedMotion()) wrap.classList.add('still');
  const spot = wrap.querySelector<HTMLElement>('.tour-spot')!, card = wrap.querySelector<HTMLElement>('.tour-card')!;
  const next = wrap.querySelector<HTMLButtonElement>('.tour-next')!, prev = wrap.querySelector<HTMLButtonElement>('.tour-back')!;
  let at = 0;

  function place(): void {
    const els = targets(stops[at]);
    if (!els.length) return;
    const r = box(els), pad = 5, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    Object.assign(spot.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    const w = card.offsetWidth, h = card.offsetHeight;
    const below = r.bottom + pad + 12 + h <= vh - 8 || r.top - pad - 12 - h < 8;
    const top = below ? Math.min(r.bottom + pad + 12, vh - h - 8) : r.top - pad - 12 - h;
    const left = Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2));
    Object.assign(card.style, { left: left + 'px', top: Math.max(8, top) + 'px' });
    card.style.setProperty('--arrow', Math.max(16, Math.min(w - 16, r.left + r.width / 2 - left)) + 'px');
    card.classList.toggle('below', below); card.classList.toggle('above', !below);
  }
  function show(n: number): void {
    at = n;
    const s = stops[n], els = targets(s);
    const r = els.length ? box(els) : null;
    if (r && (r.top < 0 || r.bottom > window.innerHeight)) els[0].scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
    wrap.querySelector('.tour-count')!.textContent = (n + 1) + t(' van ') + stops.length;
    wrap.querySelector('#tour-head')!.textContent = t(s.head);
    wrap.querySelector('#tour-body')!.textContent = t(s.body);
    prev.hidden = n === 0;
    next.textContent = n === stops.length - 1 ? t('Klaar') : t('Volgende');
    place();
    next.focus({ preventScroll: true });
  }
  function end(): void {
    const seen = (store.tour ??= {});
    for (const p of new Set(stops.map((s) => s.part))) seen[p] = Date.now();
    save();
    window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true);
    document.removeEventListener('keydown', key, true);
    window.removeEventListener('hashchange', end);
    wrap.remove(); active = null;
    if (back?.isConnected) back.focus({ preventScroll: true });
  }
  function key(e: KeyboardEvent): void {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    else if (e.key === 'ArrowLeft' && at > 0) { e.preventDefault(); show(at - 1); }
    else if (e.key === 'Tab') {
      /* De focus blijft in het kaartje. */
      const f = [...card.querySelectorAll<HTMLButtonElement>('button:not([hidden])')], i = f.indexOf(document.activeElement as HTMLButtonElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length]?.focus();
    }
  }
  next.onclick = () => { if (at < stops.length - 1) show(at + 1); else end(); };
  prev.onclick = () => { if (at > 0) show(at - 1); };
  wrap.querySelector<HTMLButtonElement>('.tour-skip')!.onclick = end;
  /* Naast het kaartje tikken: niets. Zo druk je niet per ongeluk op een knop eronder. */
  wrap.addEventListener('click', (e) => { if (!card.contains(e.target as Node)) e.stopPropagation(); });
  window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
  document.addEventListener('keydown', key, true);
  window.addEventListener('hashchange', end);
  active = end;
  show(0);
  return true;
}

/**
 * Vanzelf, één keer per profiel: op het voorblad de knoppen bovenin en het voorblad,
 * in het eerste lesscherm de fasebalk en Terug/Verder. Niet als er al iets openstaat.
 */
/** Welk deel bij dit scherm hoort: het voorblad, of een lesscherm met de fasebalk. */
const partHere = (p: TourPart): boolean => {
  const cover = [...document.querySelectorAll('.les-cover')].some(shown);
  return p === 'voorblad' ? cover : !cover && [...document.querySelectorAll('.lestop .phase-bar')].some(shown);
};
let waiting = 0;
export function autoTour(): void {
  if (active || waiting || !document.body.classList.contains('lesmodus') || navigator.webdriver) return;
  const todo = unseenParts(store.tour);
  if (!todo.length) return;
  waiting = window.setTimeout(() => {
    waiting = 0;
    if (active || !document.body.classList.contains('lesmodus') || document.querySelector('#buddy:not([hidden]), #sheet.open, .level-menu:not([hidden])')) return;
    const here = todo.filter((p) => partHere(p));
    if (here.length) startTour(here);
  }, 600);
}
