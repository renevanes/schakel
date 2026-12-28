/**
 * Van de lesmaker naar de bibliotheek (docs/insturen.md, keuze Rene 20 dec 2026): de eigen lessen in de lesmaker worden
 * de bestanden van een map bibliotheek/<maker>/, zoals de knop Insturen ze naar de server van Schakel stuurt.
 * - maker.md maakt Schakel zelf: de naam, de licentie en per les onderwerp, beroep, niveau en duur.
 * - Elke les krijgt het voorvoegsel <maker>-, zodat elke les in de bibliotheek een eigen naam heeft.
 * - Alleen de eigen lessen (lessen/*.md, met hun Engelse vertaling) en begrippen.md. De indeling (organisatie.md) en de
 *   lessen van Schakel die erin staan, gaan niet mee.
 * Geen DOM.
 */
import { controleerBibliotheek, LICENTIE, type BibNiveau } from '../bibliotheek-insturen.ts';
import type { Schakel } from './controle.ts';
import type { OnderwerpKey } from '../content/onderwerpen.ts';
import type { BeroepKey } from '../content/beroepen.ts';
import type { Bestanden, Melding } from './lezen.ts';

export interface InzendLes { slug: string; onderwerp: OnderwerpKey | ''; beroep: BeroepKey | ''; niveau: BibNiveau; duur: number }
export interface Inzending { naam: string; lessen: InzendLes[] }

/** De naam van de map: kleine letters, cijfers en streepjes, zoals bakkerij-de-korst. Hooguit 40 tekens. */
export function mapNaam(naam: string): string {
  return naam.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
}

/** De namen van de eigen lessen in de lesmaker (lessen/<naam>.md), op volgorde. */
export function eigenLessen(map: Bestanden): string[] {
  return Object.keys(map).map((p) => /^lessen\/([^/]+?)\.md$/.exec(p)?.[1]).filter((s): s is string => !!s && !s.endsWith('.en')).sort();
}

/** De naam van een les in de bibliotheek: met de naam van de map ervoor, als die er nog niet staat. */
export const bibSlug = (map: string, slug: string): string => (slug.startsWith(map + '-') ? slug : map + '-' + slug);

/** Een veilige naam voor maker.md: op één regel. */
const eenRegel = (s: string): string => s.replace(/[\r\n#]+/g, ' ').replace(/\s+/g, ' ').trim();

/** De bestanden voor bibliotheek/<map>/, met paden vanaf die map. */
export function naarBibliotheek(inz: Inzending, bron: Bestanden): { map: string; bestanden: Bestanden } {
  const map = mapNaam(inz.naam), uit: Bestanden = {};
  const maker = ['# ' + eenRegel(inz.naam), 'Licentie: ' + LICENTIE, ''];
  for (const l of inz.lessen) {
    const slug = bibSlug(map, l.slug), nl = bron['lessen/' + l.slug + '.md'], en = bron['lessen/' + l.slug + '.en.md'];
    if (nl === undefined) continue;
    uit['lessen/' + slug + '.md'] = nl;
    if (en !== undefined) uit['lessen/' + slug + '.en.md'] = en;
    maker.push('## ' + slug, 'Onderwerp: ' + l.onderwerp);
    if (l.beroep) maker.push('Beroep: ' + l.beroep);
    maker.push('Niveau: ' + l.niveau, 'Duur: ' + l.duur, '');
  }
  uit['maker.md'] = maker.join('\n');
  for (const p of ['begrippen.md', 'begrippen.en.md']) if (bron[p] !== undefined && bron[p].trim()) uit[p] = bron[p];
  return { map, bestanden: uit };
}

/**
 * Kijkt de inzending na met de regels van de bibliotheek (dezelfde als npm test -- bibliotheek-insturen).
 * De meldingen gaan over de bestanden in de lesmaker: lessen/<naam>.md in plaats van <map>/lessen/<map>-<naam>.md.
 */
export function controleerInzending(inz: Inzending, bron: Bestanden, schakel: Schakel): { map: string; bestanden: Bestanden; meldingen: Melding[] } {
  const { map, bestanden } = naarBibliotheek(inz, bron);
  const terug = new Map(inz.lessen.map((l) => [bibSlug(map, l.slug), l.slug]));
  const alle = Object.fromEntries(Object.entries(bestanden).map(([p, s]) => [(map || 'maker') + '/' + p, s]));
  const meldingen = controleerBibliotheek(alle, schakel).meldingen.map((m) => {
    const p = m.bestand.slice(m.bestand.indexOf('/') + 1), les = /^lessen\/(.+?)(\.en)?\.md$/.exec(p);
    return { ...m, bestand: les && terug.has(les[1]) ? 'lessen/' + terug.get(les[1]) + (les[2] ?? '') + '.md' : p };
  });
  return { map, bestanden, meldingen };
}
