/**
 * Het Modellenlab: het vak waarin je een netwerk bekijkt, plat of in 3D, met gereedschap om in te zoomen, te draaien, te schuiven
 * en het voorbeeld laag voor laag te volgen. Wat er te zien is, geeft de aanroeper mee.
 */
import { t } from './i18n.ts';
import { icon } from './icons.ts';
import { chip, chips } from './modellenlab-gemeen.ts';
import type { Net3D } from './net3d.ts';
import type { Beeld3 } from './net3d-core.ts';
import { tipAttrs } from './tips.ts';

export interface Kijk { plat: (el: HTMLElement) => void; beeld: () => Beeld3; kies: (sleutel: string) => void; drie?: boolean }
/** Op een telefoon staan deze knoppen alleen op het grote scherm: anders duwen ze het netwerk uit beeld. */
const EXTRA = ['voren', 'opzij', 'stap', 'schuif'];
const knop = (key: string, ico: string, naam: string, uitleg: string, aan?: boolean): string => '<button type="button" class="btn icon-only' + (EXTRA.includes(key) ? ' ml-extra' : '') + '" data-gereedschap="' + key + '" aria-label="' + naam + '"' + (aan === undefined ? '' : ' aria-pressed="' + aan + '"') + tipAttrs(naam, uitleg, true) + '>' + icon(ico) + '</button>';

export function kijkvak(o: Kijk): { el: HTMLElement; teken: () => void } {
  const el = document.createElement('div'); el.className = 'ml-kijk';
  el.innerHTML = '<div data-wijzen></div><div class="ml-toon" data-toonvak></div><div class="ml-tools" role="toolbar" aria-label="' + t('Gereedschap') + '" data-tools></div><label class="field ml-schuif" data-drempelvak><span data-drempelnaam></span><input type="range" min="0" max="60" step="5" value="0" data-drempel></label><p class="note" data-hulp role="status"></p>';
  const q = <E extends HTMLElement>(s: string): E => el.querySelector<E>('[data-' + s + ']')!;
  let drie = !!o.drie, groot = false, getallen = true, drempel = 0, zoom = 1, stage: Net3D | null = null, laadt = false;
  const toon = q('toonvak');

  const tools = (): void => {
    q('wijzen').innerHTML = chips('wijze', t('Hoe je kijkt'), chip('wijze', 1, drie, icon('cube') + t('3D')) + chip('wijze', 0, !drie, icon('grid') + t('Plat')));
    q('tools').innerHTML = knop('in', 'zoomin', t('Inzoomen'), t('Haal het netwerk dichterbij.')) + knop('uit', 'zoomout', t('Uitzoomen'), t('Zet het netwerk verder weg.')) +
      (drie ? knop('schuif', 'pick', t('Schuiven'), t('Aan: slepen schuift het netwerk. Uit: slepen draait het.'), !!stage?.schuift) + knop('schuin', 'cube', t('Schuin'), t('Kijk schuin tegen het hele netwerk aan.')) + knop('voren', 'grid', t('Van voren'), t('Zie de lagen netjes naast elkaar.')) + knop('opzij', 'eye', t('Van opzij'), t('Kijk door de lagen heen.')) +
        knop('vanzelf', 'rotate', t('Vanzelf draaien'), t('Het netwerk draait langzaam rond.'), !!stage?.vanzelf) + knop('loop', stage?.loopt === false ? 'play' : 'pause', stage?.loopt === false ? t('Loop verder') : t('Pauze'), t('De gele stippen zijn het voorbeeld dat door de lagen gaat.')) + knop('stap', 'step', t('Laag verder'), t('Laat het voorbeeld één laag verder gaan.')) + knop('getallen', 'info', t('Getallen'), t('Zet de getallen en namen aan of uit.'), getallen)
        : knop('schuin', 'undo', t('Hele netwerk'), t('Laat het hele netwerk weer zien.'))) +
      knop('groot', groot ? 'shrink' : 'expand', groot ? t('Klein scherm') : t('Groot scherm'), t('Laat het netwerk het hele scherm vullen, of maak het weer klein.'));
    q('drempelvak').hidden = !drie; q('drempelnaam').textContent = drempel ? t('Alleen de zwaarste lijnen') : t('Alle lijnen');
    q('hulp').textContent = drie ? t('Sleep om te draaien en knijp of scrol om te zoomen. Tik op een neuron voor zijn gewichten.') : '';
    el.classList.toggle('drie', drie); el.classList.toggle('ml-kaal', !getallen);
  };
  const beeld = (): Beeld3 => { const b = o.beeld(); return drempel ? { ...b, lijnen: b.lijnen.filter((x) => x.nu || x.dik * 100 >= drempel) } : b; };
  const teken = (): void => {
    if (!drie) { stage = null; o.plat(toon); const svg = toon.querySelector<SVGElement>('svg'); if (svg) { svg.style.width = zoom * 100 + '%'; svg.style.maxWidth = zoom === 1 && !groot ? '' : 'none'; } return; }
    if (stage && !stage.weg) { if (!stage.el.isConnected || stage.el.parentElement !== toon) toon.replaceChildren(stage.el); stage.toon(beeld()); return; }
    if (laadt) return;
    laadt = true; toon.innerHTML = '<p class="note">' + t('Het 3D-beeld laadt.') + '</p>';
    import('./net3d.ts').then(({ Net3D }) => {
      laadt = false;
      if (!drie) return;
      stage = new Net3D(o.kies); toon.replaceChildren(stage.el); stage.toon(beeld()); tools();
    }).catch(() => { laadt = false; drie = false; stage = null; tools(); teken(); q('hulp').textContent = t('3D lukt niet op dit toestel. Je ziet de platte tekening.'); });
  };
  const vergroot = (aan: boolean): void => {
    groot = aan; el.classList.toggle('ml-groot', aan); document.documentElement.classList.toggle('ml-vol', aan); tools(); teken(); q('tools').querySelector<HTMLElement>('[data-gereedschap="groot"]')!.focus();
    /* Ga je met de terugknop weg, dan mag de pagina niet op slot blijven. */
    if (aan) window.addEventListener('hashchange', () => document.documentElement.classList.remove('ml-vol'), { once: true });
  };
  const doe: Record<string, () => void> = {
    in: () => { if (drie) stage?.zoom(0.8); else { zoom = Math.min(4, zoom * 1.4); teken(); } },
    uit: () => { if (drie) stage?.zoom(1.25); else { zoom = Math.max(1, zoom / 1.4); teken(); } },
    schuin: () => { if (drie) stage?.kijk('schuin'); else { zoom = 1; teken(); } },
    voren: () => stage?.kijk('voren'), opzij: () => stage?.kijk('opzij'),
    schuif: () => { if (stage) stage.schuift = !stage.schuift; }, vanzelf: () => { if (stage) stage.vanzelf = !stage.vanzelf; },
    loop: () => { if (stage) stage.loopt = !stage.loopt; }, stap: () => stage?.stap(), getallen: () => { getallen = !getallen; },
  };
  el.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button'), g = b?.dataset.gereedschap;
    if (b?.dataset.wijze) { drie = b.dataset.wijze === '1'; tools(); teken(); el.querySelector<HTMLElement>('[data-wijze="' + b.dataset.wijze + '"]')!.focus(); }
    else if (g === 'groot') vergroot(!groot);
    else if (g) { doe[g](); standen(); }
  });
  /** Zet de knoppen op de stand van nu, zonder ze te vervangen: zo blijft de uitleg bij een knop staan. */
  const standen = (): void => {
    const zet = (key: string, aan: boolean): void => q('tools').querySelector('[data-gereedschap="' + key + '"]')?.setAttribute('aria-pressed', String(aan));
    if (stage) { zet('schuif', stage.schuift); zet('vanzelf', stage.vanzelf); const l = q('tools').querySelector<HTMLElement>('[data-gereedschap="loop"]'); if (l) { l.innerHTML = icon(stage.loopt ? 'pause' : 'play'); l.setAttribute('aria-label', stage.loopt ? t('Pauze') : t('Loop verder')); } }
    zet('getallen', getallen); el.classList.toggle('ml-kaal', !getallen);
  };
  el.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (i.dataset.drempel === undefined) return; e.stopPropagation(); drempel = Number(i.value); q('drempelnaam').textContent = drempel ? t('Alleen de zwaarste lijnen') : t('Alle lijnen'); teken(); });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && groot) { vergroot(false); return; }
    if (!drie || !stage || !(e.target as HTMLElement).closest('.ml-toon')) return;
    const s = stage, pijl: Record<string, () => void> = { ArrowLeft: () => s.draai(-20, 0), ArrowRight: () => s.draai(20, 0), ArrowUp: () => s.draai(0, -20), ArrowDown: () => s.draai(0, 20), '+': () => s.zoom(0.85), '=': () => s.zoom(0.85), '-': () => s.zoom(1.18) };
    if (pijl[e.key]) { e.preventDefault(); pijl[e.key](); }
  });
  tools();
  return { el, teken };
}
