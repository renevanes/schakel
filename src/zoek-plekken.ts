/**
 * De plekken die je ook kunt zoeken, naast lessen en begrippen: paden, hoofdstukken, routes en de labs om zelf te proberen.
 * Alles komt uit wat bij het openen al geladen is. Geen DOM; begrippen.ts zet ze in de zoeklijst.
 */
import type { SearchItem } from './begrippen-core';
import type { Content } from './content/types';
import { LEER_ROUTES } from './content/leerroutes';
import { PAD_PROGRAMMA } from './content/pad-programma';
import { lang, t } from './i18n';
import { PATHS, pathTabs } from './paths';

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

export function zoekPlekken(c: Content): SearchItem[] {
  const plek = (kind: 'pad' | 'lab', href: string, title: string, sub: string, body: string): SearchItem => ({ kind, key: href.slice(1), title, sub, href, words: title, forms: [], body });
  return [
    ...PATHS.flatMap((p) => [
      plek('pad', '#pad-' + p.key, p.title, t('Pad'), p.sub),
      ...pathTabs(c, p).filter((h) => h.list.length).map((h) => {
        const vraag = PAD_PROGRAMMA[p.key]?.vragen?.[h.id];
        return plek('pad', '#pad-' + p.key + '/' + h.id, h.title, t('Hoofdstuk') + ' · ' + p.title, (vraag ? wd(vraag) + ' ' : '') + h.sub);
      }),
    ]),
    ...LEER_ROUTES.map((r) => plek('pad', '#route-' + r.key, wd(r.title), t('Route'), wd(r.vraag))),
    plek('lab', '#proefbord', t('Proefbord'), '', t('Bouw zelf een schakeling op je scherm, met opdrachten')),
    plek('lab', '#modellenlab', t('Modellenlab'), '', t('Train een model met je eigen gegevens')),
    plek('lab', '#code', t('Programmeerlab'), '', t('Schrijf een programma voor een bordje en zie meteen wat het doet')),
    plek('lab', '#robotlab', t('Robotlab'), '', t('Programmeer een robotauto die over je scherm rijdt')),
  ];
}
