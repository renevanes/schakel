import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { PATHS, pathTabs } from '../src/paths';
import { LEER_ROUTES } from '../src/content/leerroutes';

/*
 * De structuur van paden, hoofdstukken en routes (doorlichting 18 dec 2026).
 * Een hoofdstuk heeft 3 tot 8 lessen. De lijst TE_GROOT_OF_KLEIN met oudere hoofdstukken daarbuiten wordt alleen korter:
 * staat een hoofdstuk erin dat inmiddels wel klopt, haal het dan uit de lijst.
 */
const MIN = 3, MAX = 8;
const TE_GROOT_OF_KLEIN = [
  'computer/0', 'computer/8', 'computer/9', 'computer/6', 'computer/18', 'computer/26', 'computer/30',
  'programmeren/kennen', 'programmeren/lichtjes', 'programmeren/knoppen', 'programmeren/herhalen', 'programmeren/sensoren', 'programmeren/spelletjes',
  'robots/rijden', 'robots/bochten', 'robots/afstand', 'robots/lijn', 'robots/beslissen', 'robots/eindproject',
  'sensoren/meten', 'sensoren/schakelen', 'sensoren/plant', 'sensoren/alarm',
  'pico/knoppen', 'pico/meten', 'esp32/kennen', 'esp32/meten',
  'ai/17-3', 'samenstellen/11-2', 'netwerk/13-3', 'netwerk/13-4', 'apparaten/29-6', 'beveiliging/35-3', 'beveiliging/35-4',
];
/* Twee hoofdstukken in één pad met dezelfde naam. Ook deze lijst wordt alleen korter. */
const ZELFDE_NAAM: string[] = [];
/* Een pad en een route met dezelfde naam. */
const PAD_EN_ROUTE = ['beveiliging'];

const tabs = PATHS.flatMap((p) => pathTabs(nl, p).map((tab) => ({ p, tab, key: p.key + '/' + tab.id })));

describe('de structuur van paden en hoofdstukken', () => {
  it('geeft elk hoofdstuk 3 tot 8 lessen, op een lijst oudere hoofdstukken na', () => {
    for (const { tab, key } of tabs) {
      const ok = tab.list.length >= MIN && tab.list.length <= MAX;
      if (TE_GROOT_OF_KLEIN.includes(key)) expect(ok, key + ' klopt nu: haal het uit TE_GROOT_OF_KLEIN').toBe(false);
      else expect(ok, key + ' heeft ' + tab.list.length + ' lessen').toBe(true);
    }
  });
  it('zet elk hoofdstuk op Technisch niveau en elke extra route bij Extra, in elk pad', () => {
    for (const { tab, key } of tabs) {
      const technisch = tab.list.length > 0 && tab.list.every((l) => /(^|-)vak-/.test(l.slug));
      if (technisch || /^Extra route/i.test(tab.sub)) expect(tab.group, key).toBe('extra');
    }
  });
  it('geeft hoofdstukken in één pad elk een eigen naam', () => {
    for (const p of PATHS) {
      const mine = tabs.filter((x) => x.p === p);
      mine.forEach(({ tab, key }, n) => {
        const twin = mine.slice(0, n).some((x) => x.tab.title.toLowerCase() === tab.title.toLowerCase());
        if (ZELFDE_NAAM.includes(key)) expect(twin, key + ' heeft nu een eigen naam: haal het uit ZELFDE_NAAM').toBe(true);
        else expect(twin, key + ': ' + tab.title).toBe(false);
      });
    }
  });
  it('geeft een route geen naam die ook een pad is', () => {
    for (const r of LEER_ROUTES) {
      const pad = PATHS.find((p) => p.title.toLowerCase() === r.title[1].toLowerCase() || p.title.toLowerCase() === r.title[0].toLowerCase());
      if (PAD_EN_ROUTE.includes(r.key)) expect(pad, r.key + ' heeft nu een eigen naam: haal het uit PAD_EN_ROUTE').toBeDefined();
      else expect(pad?.key, r.key).toBeUndefined();
    }
  });
});
