/** De rustige link Bronnen bij een hoofdstuk en op het voorblad van een les. Klein gehouden: de bronnen zelf laden pas in src/bronnen.ts. */
import { icon } from './icons.ts';
import { t } from './i18n.ts';

/** Het adres waarvandaan je de bronnen van een les opende, zodat je ook midden in een route weer op je les uitkomt. */
export const lesAdres = new Map<string, string>();

const link = (key: string): string => '<a class="link bron-link" href="#bronnen-' + key + '">' + icon('book') + t('Bronnen') + '</a>';
/** Bij een hoofdstuk: de sleutel van het hoofdstuk op de padpagina. */
export const hoofdstukBronnen = (tab: string): string => link(tab);
/** Bij een les: de slug. */
export function lesBronnen(slug: string): string {
  lesAdres.set(slug, location.hash);
  return link(slug);
}
