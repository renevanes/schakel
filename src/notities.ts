/**
 * Mijn notities: begrippen die je in het uitlegvenster vastpint. Een vastgepind venster blijft open als je verder
 * gaat in de les of naar een andere pagina, en komt terug na herladen. Bij elk vastgepind begrip schrijf je je eigen
 * aantekening. Losmaken haalt het begrip weer uit je notities. Alles blijft op dit apparaat.
 * De rekenregels hebben geen DOM, zodat de tests ze kunnen nalopen.
 */
export interface Notes {
  /** De vastgepinde begrippen, in de volgorde waarin je ze pinde. */
  ids: string[];
  /** Je eigen aantekening per begrip. */
  text: Record<string, string>;
  /** Stond het notitievenster open, en bij welk begrip. */
  open?: boolean; cur?: string;
}
const KEY = 'schakel-notities';

export const emptyNotes = (): Notes => ({ ids: [], text: {} });
/** Pint een begrip vast, of maakt het weer los. Losmaken bewaart de aantekening niet: die hoort bij het vastgepinde begrip. */
export function togglePin(n: Notes, id: string): Notes {
  if (n.ids.includes(id)) {
    const text = { ...n.text };
    delete text[id];
    const ids = n.ids.filter((x) => x !== id);
    return { ...n, ids, text, cur: n.cur === id ? ids[ids.length - 1] : n.cur };
  }
  return { ...n, ids: [...n.ids, id], cur: id };
}
export const isPinned = (n: Notes, id: string | undefined): boolean => !!id && n.ids.includes(id);
/** Alleen bestaande begrippen en tekst blijven bewaard, zodat een oude of kapotte opslag niets breekt. */
export function cleanNotes(x: unknown, known: (id: string) => boolean): Notes {
  const o = (x && typeof x === 'object' ? x : {}) as Partial<Notes>;
  const ids = Array.isArray(o.ids) ? [...new Set(o.ids.filter((i): i is string => typeof i === 'string' && known(i)))] : [];
  const text: Record<string, string> = {};
  for (const id of ids) { const v = o.text?.[id]; if (typeof v === 'string' && v) text[id] = v.slice(0, 4000); }
  return { ids, text, open: o.open === true && ids.length > 0, cur: typeof o.cur === 'string' && ids.includes(o.cur) ? o.cur : ids[ids.length - 1] };
}
export const loadNotes = (known: (id: string) => boolean): Notes => { try { return cleanNotes(JSON.parse(localStorage.getItem(KEY) ?? 'null'), known); } catch { return emptyNotes(); } };
export const saveNotes = (n: Notes): void => { try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* dan blijven de notities alleen voor dit bezoek */ } };
