/* Voor scripts/pakket.mjs scorm: kiest de onderdelen en schrijft imsmanifest.xml. Draait in de module runner van Vite. */
import { LEER_ROUTES, MATEN, type Maat } from '../../src/content/leerroutes.ts';
import { leesInhoud, type Bestanden } from '../../src/organisatie/lezen.ts';
import { maakManifest, type Onderdeel } from '../../src/scorm-manifest.ts';

/**
 * Met een map organisatie/: elk eigen hoofdstuk is een onderdeel. Anders, of met routes erbij: de routes (alle, of de gekozen).
 * maat is Kennismaken (kort), Volledig of Technisch (vak); standaard Volledig.
 */
export function manifest(o: { versie: string; org?: Bestanden; routes?: string[]; maat?: string; bestanden: string[] }): { xml: string; onderdelen: string[] } {
  const maat: Maat = MATEN.includes(o.maat as Maat) ? o.maat as Maat : 'volledig';
  const inhoud = o.org ? leesInhoud(o.org) : undefined, org = inhoud?.organisatie;
  const fout = (inhoud?.meldingen ?? []).filter((m) => m.ernst === 'fout');
  if (fout.length) throw new Error('De map organisatie/ heeft nog fouten. Kijk hem na met npm run organisatie:controle.');
  const onbekend = (o.routes ?? []).filter((k) => !LEER_ROUTES.some((r) => r.key === k));
  if (onbekend.length) throw new Error('Onbekende route: ' + onbekend.join(', ') + '. Kies uit: ' + LEER_ROUTES.map((r) => r.key).join(', '));
  const routes = o.routes?.length ? LEER_ROUTES.filter((r) => o.routes!.includes(r.key)) : org ? [] : LEER_ROUTES;
  const onderdelen: Onderdeel[] = [
    ...(org?.hoofdstukken ?? []).map((h) => ({ titel: h.titel[0], doel: { soort: 'hoofdstuk' as const, id: h.id } })),
    ...routes.map((r) => ({ titel: r.title[0], doel: { soort: 'route' as const, key: r.key, maat } })),
  ];
  const titel = org ? org.naam[0] : 'Schakel';
  return { xml: maakManifest({ titel, versie: o.versie, onderdelen, bestanden: o.bestanden }), onderdelen: onderdelen.map((x) => x.titel) };
}
