/** Uitlegvakje bij een icoontje: tik of klik erop, of ga er met de muis of het toetsenbord op staan. */

const escAttr = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Attributen voor een knop met uitlegvakje: een kopje en een korte uitleg.
 *  Met act doet een tik meteen wat de knop doet en staat de uitleg er even bij, zoals bij bladerknoppen. */
export function tipAttrs(head: string, body: string, act = false): string {
  return ' data-tip="' + escAttr(body) + '" data-tip-head="' + escAttr(head) + '"' + (act ? ' data-tip-act' : ' aria-expanded="false"');
}

let pop: HTMLDivElement | null = null;
let owner: HTMLElement | null = null;
let pinned = false;
let fade: number | undefined;

function hide(): void {
  if (owner?.hasAttribute('aria-expanded')) owner.setAttribute('aria-expanded', 'false');
  pop?.remove();
  pop = null; owner = null; pinned = false;
}

function show(el: HTMLElement, pin: boolean): void {
  if (owner === el) { pinned = pinned || pin; return; }
  hide();
  owner = el; pinned = pin;
  if (el.hasAttribute('aria-expanded')) el.setAttribute('aria-expanded', 'true');
  pop = document.createElement('div');
  pop.className = 'tip-pop';
  pop.setAttribute('role', 'tooltip');
  pop.id = 'tip-pop';
  const b = document.createElement('b'); b.textContent = el.dataset.tipHead || '';
  const p = document.createElement('span'); p.textContent = el.dataset.tip || '';
  pop.append(b, p);
  document.body.append(pop);
  el.setAttribute('aria-describedby', 'tip-pop');
  const r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, vw = document.documentElement.clientWidth;
  const left = Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2));
  const below = r.bottom + 8 + h < window.innerHeight - 90 || r.top < h + 16;
  pop.style.left = left + window.scrollX + 'px';
  pop.style.top = (below ? r.bottom + 8 : r.top - h - 8) + window.scrollY + 'px';
  pop.style.setProperty('--arrow', r.left + r.width / 2 - left + 'px');
  pop.classList.add(below ? 'below' : 'above');
}

/** Eén keer aanroepen: werkt daarna voor elke knop met data-tip. */
export function wireTips(): void {
  const target = (e: Event): HTMLElement | null => (e.target instanceof Element ? e.target.closest<HTMLElement>('[data-tip]') : null);
  const hover = matchMedia('(hover: hover)');
  document.addEventListener('click', (e) => {
    const el = target(e);
    if (!el) { if (pop && !(e.target instanceof Node && pop.contains(e.target))) hide(); return; }
    if (el.hasAttribute('data-tip-act')) {
      if (owner !== el) show(el, false);
      window.clearTimeout(fade);
      fade = window.setTimeout(() => { if (owner === el && !el.matches(':focus-visible') && !(hover.matches && el.matches(':hover'))) hide(); }, 2000);
      return;
    }
    e.preventDefault(); e.stopPropagation();
    /* Een link met uitleg: eerst de uitleg, bij de volgende tik (of als de uitleg al staat) gewoon de link volgen. */
    if (owner === el && el.matches('a[href]')) { hide(); location.href = (el as HTMLAnchorElement).href; return; }
    if (owner === el && pinned) hide(); else show(el, true);
  }, true);
  document.addEventListener('mouseover', (e) => { const el = target(e); if (el && hover.matches) show(el, false); });
  document.addEventListener('mouseout', (e) => { const el = target(e); if (el && owner === el && !pinned && !(e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) hide(); });
  document.addEventListener('focusin', (e) => { const el = target(e); if (el && el.matches(':focus-visible')) show(el, false); });
  document.addEventListener('focusout', (e) => { if (owner && e.target === owner) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pop) { const o = owner; hide(); o?.focus(); } });
  window.addEventListener('hashchange', hide);
  window.addEventListener('resize', hide);
}
