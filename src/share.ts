import { selectTextField } from './text-focus.ts';
/**
 * Delen zonder server: een link waar alles in zit, met een QR-code om over te nemen met een telefoon.
 * Geen pop-ups of nieuwe vensters (ook goed in de Android-app): het deelblok verschijnt gewoon in de pagina.
 */
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { qrSvg } from './qr.ts';
import './share.css';

/** Het adres van de site zonder het deel na #, met een eigen route erachter. */
export const linkTo = (route: string): string => location.href.split('#')[0] + '#' + route;

/** Een deelblok: QR-code, de link om te kopiëren en (als het toestel het kan) de deelknop van het toestel. */
export function sharePanel(url: string, title: string): string {
  let qr = '';
  try { qr = qrSvg(url, t('QR-code met de link')); } catch { /* te lang voor een QR-code: alleen de link */ }
  return '<div class="share-panel card stack" data-url="' + url.replace(/"/g, '&quot;') + '" data-title="' + title.replace(/"/g, '&quot;') + '">' +
    (qr ? '<div class="share-qr">' + qr + '<p class="note">' + t('Scan de code met de camera van een telefoon of tablet.') + '</p></div>' : '') +
    '<label class="share-link"><span>' + t('De link') + '</span><input type="text" readonly value="' + url.replace(/"/g, '&quot;') + '"></label>' +
    '<div class="row"><button type="button" class="btn primary" data-share-copy>' + icon('copy') + t('Kopieer de link') + '</button>' +
    (typeof navigator !== 'undefined' && 'share' in navigator ? '<button type="button" class="btn" data-share-send>' + icon('share') + t('Stuur door') + '</button>' : '') +
    '</div><p class="say" aria-live="polite"></p></div>';
}

/** Laat de knoppen in een deelblok werken. Roep aan op een element waar het deelblok in staat. */
export function wireShare(root: HTMLElement): void {
  if (root.dataset.shareWired) return;
  root.dataset.shareWired = '1';
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-share-copy],[data-share-send]');
    const panel = b?.closest<HTMLElement>('.share-panel');
    if (!b || !panel) return;
    const url = panel.dataset.url!, say = panel.querySelector('.say')!;
    if (b.dataset.shareCopy !== undefined) {
      const input = panel.querySelector('input')!;
      const done = () => { say.textContent = t('De link staat op je klembord.'); };
      const fallback = () => { say.textContent = selectTextField(input) ? t('Kopiëren lukt hier niet vanzelf. De link is geselecteerd: kopieer hem zelf.') : t('Kopiëren lukt hier niet vanzelf. Houd de link ingedrukt om hem te kopiëren.'); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, fallback); else fallback();
    } else navigator.share?.({ title: panel.dataset.title, url }).catch(() => { /* afgebroken */ });
  });
}
