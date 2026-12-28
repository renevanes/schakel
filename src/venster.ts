/**
 * Het uitlegvenster: opent als je op een begrip tikt, ook midden in een les.
 * - Op een breed scherm is het een los venster naast de les. Je sleept het aan de balk bovenin en maakt het
 *   groter of kleiner met het hoekje rechtsonder. De les blijft zichtbaar en bruikbaar.
 * - Op een telefoon schuift het van onderen in beeld. Sleep de balk omhoog of omlaag voor een hoger of lager vel.
 * Met het knopje in de balk wissel je tussen klein en groot. Met de speld pin je een begrip vast als notitie (notities.ts). Schakel onthoudt de maat en de plek.
 * De rekenregels (vensterInBeeld) hebben geen DOM, zodat de tests ze kunnen nalopen.
 */
import { icon } from './icons.ts';
import { t } from './i18n.ts';

export interface Rect { x: number; y: number; w: number; h: number }
/** Vanaf deze breedte is het uitleg een los venster; smaller is het een vel van onderen. */
export const WIDE = 820;
export const MIN_W = 300, MIN_H = 220;
const KEY = 'schakel-venster';

/** Houdt een venster helemaal in beeld en niet kleiner dan het minimum. vw en vh: de maat van het scherm. */
export function vensterInBeeld(r: Rect, vw: number, vh: number, margin = 8): Rect {
  const w = Math.round(Math.min(Math.max(r.w, MIN_W), vw - 2 * margin)), h = Math.round(Math.min(Math.max(r.h, MIN_H), vh - 2 * margin));
  const x = Math.round(Math.min(Math.max(r.x, margin), vw - w - margin)), y = Math.round(Math.min(Math.max(r.y, margin), vh - h - margin));
  return { x, y, w, h };
}
/** Waar het venster de eerste keer staat: rechts, naast de les, ongeveer twee derde van de hoogte. */
export const startVenster = (vw: number, vh: number): Rect => vensterInBeeld({ w: 440, h: Math.round(vh * 0.7), x: vw - 440 - 24, y: Math.round(vh * 0.15) }, vw, vh);
/** De hoogte van het vel op een telefoon, als deel van het scherm: tussen een kwart en bijna alles. */
export const velHoogte = (frac: number): number => Math.min(0.95, Math.max(0.25, frac));

interface Saved { win?: Rect; vel?: number; big?: boolean }
const load = (): Saved => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Saved; } catch { return {}; } };
const keep = (s: Saved): void => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* dan geldt de maat alleen voor dit bezoek */ } };

/** De balk bovenin het venster: een greep om te slepen, groter of kleiner, en sluiten. */
export function vensterBalk(): string {
  return '<div class="win-bar" data-win-drag><span class="win-grip" aria-hidden="true"></span><b>' + t('Uitleg') + '</b>' +
    '<button type="button" class="win-btn" data-win-pin aria-pressed="false" aria-label="' + t('Vastpinnen') + '" title="' + t('Vastpinnen') + '" hidden>' + icon('pin') + '</button>' +
    '<button type="button" class="win-btn" data-win-size aria-label="' + t('Groter of kleiner') + '" title="' + t('Groter of kleiner') + '">' + icon('expand') + '</button>' +
    '<button type="button" class="win-btn" data-win-close aria-label="' + t('Sluiten') + '" title="' + t('Sluiten') + '">' + icon('x') + '</button></div>';
}

/** Maakt van #sheet een venster dat je kunt slepen en van maat veranderen. */
export function mountVenster(sheet: HTMLElement): void {
  const win = sheet.querySelector<HTMLElement>('.sheet-win')!;
  let saved = load();
  const wide = (): boolean => innerWidth >= WIDE;
  const place = (): void => {
    sheet.classList.toggle('win-mode', wide());
    if (wide()) {
      const r = saved.big ? vensterInBeeld({ x: 0, y: 0, w: innerWidth * 0.9, h: innerHeight * 0.9 }, innerWidth, innerHeight) : vensterInBeeld(saved.win ?? startVenster(innerWidth, innerHeight), innerWidth, innerHeight);
      const r2 = saved.big ? { ...r, x: Math.round((innerWidth - r.w) / 2), y: Math.round((innerHeight - r.h) / 2) } : r;
      Object.assign(win.style, { left: r2.x + 'px', top: r2.y + 'px', width: r2.w + 'px', height: r2.h + 'px' });
    } else {
      Object.assign(win.style, { left: '', top: '', width: '', height: Math.round(innerHeight * velHoogte(saved.big ? 0.95 : saved.vel ?? 0.6)) + 'px' });
    }
    sheet.setAttribute('aria-modal', String(!wide()));
  };
  new MutationObserver(() => { if (sheet.classList.contains('open')) place(); }).observe(sheet, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', () => { if (sheet.classList.contains('open')) place(); });

  /* Slepen aan de balk (verplaatsen of, op een telefoon, de hoogte) en aan het hoekje (de maat). */
  let drag: { kind: 'move' | 'size'; px: number; py: number; r: Rect } | null = null;
  const rect = (): Rect => { const b = win.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; };
  win.addEventListener('pointerdown', (e) => {
    const el = e.target as HTMLElement;
    if (el.closest('button')) return;
    const kind = el.closest('[data-win-resize]') ? 'size' : el.closest('[data-win-drag]') ? 'move' : null;
    if (!kind) return;
    drag = { kind, px: e.clientX, py: e.clientY, r: rect() };
    win.setPointerCapture(e.pointerId);
    win.classList.add('dragging');
    e.preventDefault();
  });
  win.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.px, dy = e.clientY - drag.py, r = drag.r;
    if (!wide()) { win.style.height = Math.round(innerHeight * velHoogte((r.h - dy) / innerHeight)) + 'px'; return; }
    const n = vensterInBeeld(drag.kind === 'move' ? { ...r, x: r.x + dx, y: r.y + dy } : { ...r, w: r.w + dx, h: r.h + dy }, innerWidth, innerHeight);
    Object.assign(win.style, { left: n.x + 'px', top: n.y + 'px', width: n.w + 'px', height: n.h + 'px' });
  });
  const stop = (): void => {
    if (!drag) return;
    drag = null;
    win.classList.remove('dragging');
    saved = wide() ? { ...saved, win: rect(), big: false } : { ...saved, vel: velHoogte(rect().h / innerHeight), big: false };
    keep(saved);
  };
  win.addEventListener('pointerup', stop);
  win.addEventListener('pointercancel', stop);
  win.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    if (el.closest('[data-win-size]')) { saved = { ...saved, big: !saved.big }; keep(saved); place(); }
    if (el.closest('[data-win-close]')) sheet.classList.remove('open');
  });
}
