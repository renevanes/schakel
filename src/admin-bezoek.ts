/**
 * Bezoekers in Beheer: hoeveel bezoeken Schakel kreeg, per dag, land, toestel en herkomst.
 * De chatserver haalt de cijfers bij Cloudflare Web Analytics (buddy/src/bezoek.ts); de site ziet nooit de sleutel van Cloudflare.
 * Welke pagina iemand opent telt Cloudflare niet: Schakel wisselt van scherm na het #-teken.
 */
import { buddyUrl } from './buddy.ts';
import { lang, t } from './i18n.ts';

const KEY = 'schakel.maatje.beheer';

interface Count { naam: string; bezoeken: number; weergaven: number }
interface Detail { dagen: number; bezoeken: number; weergaven: number; perDag: { datum: string; bezoeken: number; weergaven: number }[]; landen: Count[]; toestellen: Count[]; herkomst: Count[] }

type Add = <K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, text?: string) => HTMLElementTagNameMap[K];

/** Staafjes per dag, als eigen tekening. */
export function dayBars(days: Detail['perDag']): string {
  const max = Math.max(1, ...days.map((d) => d.bezoeken)), w = 100 / days.length;
  return '<svg class="visit-bars" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="' + t('Bezoeken per dag') + '">' +
    days.map((d, i) => { const h = d.bezoeken / max * 38; return '<rect x="' + (i * w + w * 0.15).toFixed(2) + '" y="' + (40 - h).toFixed(2) + '" width="' + (w * 0.7).toFixed(2) + '" height="' + h.toFixed(2) + '"><title>' + d.datum + ': ' + d.bezoeken + '</title></rect>'; }).join('') + '</svg>';
}

export function visitsCard(add: Add, card: (title: string) => HTMLElement): void {
  const box = card(t('Bezoekers'));
  if (!buddyUrl) return void add(box, 'p', t('De bezoekcijfers komen via de chatserver. Die staat nog uit.'));
  add(box, 'p', t('Hoeveel bezoeken Schakel kreeg, uit Cloudflare Web Analytics. Zonder cookies; bezoeken met het vinkje Tel mijn bezoeken niet mee tellen niet mee.'));
  const keyLabel = add(box, 'label', t('Beheersleutel van de chatserver'));
  keyLabel.className = 'field';
  const key = add(keyLabel, 'input');
  key.className = 'search';
  key.type = 'password';
  key.autocomplete = 'off';
  try { key.value = sessionStorage.getItem(KEY) ?? ''; } catch { /* leeg */ }
  const dayLabel = add(box, 'label', t('Periode'));
  dayLabel.className = 'field';
  const days = add(dayLabel, 'select');
  days.className = 'search';
  for (const d of [7, 14, 31]) days.add(new Option(d + ' ' + t('dagen'), String(d)));
  days.value = '31';
  const row = add(box, 'div');
  row.className = 'row';
  const load = add(row, 'button', t('Cijfers bekijken'));
  load.className = 'btn primary';
  load.type = 'button';
  const msg = add(box, 'p');
  msg.setAttribute('role', 'status');
  const out = add(box, 'div');
  out.className = 'stack';

  const country = (() => { try { return new Intl.DisplayNames([lang], { type: 'region' }); } catch { return null; } })();
  const DEVICE: Record<string, string> = { desktop: t('Computer'), mobile: t('Telefoon'), tablet: t('Tablet') };
  function list(title: string, rows: Count[], name: (n: string) => string) {
    if (!rows.length) return;
    add(out, 'h3', title);
    const ul = add(out, 'ul');
    ul.className = 'plain';
    for (const r of rows) add(ul, 'li', name(r.naam) + ' · ' + r.bezoeken);
  }

  load.onclick = async () => {
    try { sessionStorage.setItem(KEY, key.value.trim()); } catch { /* alleen nu */ }
    msg.textContent = t('Cijfers laden…');
    load.disabled = true;
    try {
      const res = await fetch(buddyUrl + '/beheer/bezoek?dagen=' + days.value, { headers: { Authorization: 'Bearer ' + key.value.trim() }, cache: 'no-store' });
      const d = await res.json().catch(() => ({})) as Detail & { fout?: string };
      if (!res.ok) throw Error(d.fout ?? String(res.status));
      if (!box.isConnected) return;
      msg.textContent = '';
      out.replaceChildren();
      const stats = add(out, 'div');
      stats.className = 'stats';
      for (const [v, label] of [[d.bezoeken, t('bezoeken')], [d.weergaven, t('keer geopend')], [(Math.round(d.bezoeken / d.dagen * 10) / 10).toLocaleString(t('nl-NL')), t('bezoeken per dag')]] as const) {
        const s = add(stats, 'div');
        add(s, 'b', String(v));
        add(s, 'span', label);
      }
      out.insertAdjacentHTML('beforeend', dayBars(d.perDag));
      list(t('Landen'), d.landen, (n) => (n === 'onbekend' ? t('onbekend') : country?.of(n) ?? n));
      list(t('Toestellen'), d.toestellen, (n) => DEVICE[n] ?? (n === 'onbekend' ? t('onbekend') : n));
      list(t('Gekomen via'), d.herkomst, (n) => (n === 'direct' ? t('direct of de app') : n));
    } catch (error) {
      const code = error instanceof Error ? error.message : '';
      msg.textContent = code === 'geen-toegang' ? t('Deze beheersleutel klopt niet.') : code === 'geen-statistiek' ? t('De chatserver heeft nog geen toegang tot de bezoekcijfers.') : t('Laden is mislukt. Controleer je verbinding en probeer het opnieuw.');
    } finally { load.disabled = false; }
  };
}

/** Openbaar: één regel bij Over Schakel. Zonder internet of zonder cijfers blijft hij weg. */
export async function weekLine(el: HTMLElement): Promise<void> {
  if (!buddyUrl) return;
  try {
    const res = await fetch(buddyUrl + '/bezoek', { cache: 'no-store' });
    if (!res.ok) return;
    const w = await res.json() as { bezoeken: number; vorigeWeek: number };
    if (!el.isConnected || !(w.bezoeken > 0)) return;
    el.textContent = t('Afgelopen week: ') + w.bezoeken + ' ' + (w.bezoeken === 1 ? t('bezoek') : t('bezoeken')) + '.';
    el.hidden = false;
  } catch { /* geen internet: geen regel */ }
}
