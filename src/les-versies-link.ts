/**
 * De rustige regel onder het voorblad van een les: Bronnen, en de versie van de les met de datum. Een tik op de versie opent
 * #versies-<les> (src/les-versies.ts). De lijst met versies laadt pas als er een voorblad op het scherm staat.
 */
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { lesBronnen } from './bronnen-link.ts';
import type { LesVersies } from './les-versies-core.ts';

let laden: Promise<LesVersies> | undefined;
export const loadLesVersies = (): Promise<LesVersies> => (laden ??= import('../versies/lessen.json').then((m) => m.default as unknown as LesVersies));

/** Een datum uit de lijst (jjjj-mm-dd), voluit of kort. */
export const datumTekst = (d: string, maand: 'long' | 'short' = 'long'): string => new Date(d + 'T12:00:00').toLocaleDateString(t('nl-NL'), { day: 'numeric', month: maand, year: 'numeric' });

/** Zet het nummer en de datum in de link. Een les zonder versie, zoals een eigen les van een organisatie, krijgt geen link. */
async function vul(): Promise<void> {
  const alle = await loadLesVersies().catch((): LesVersies => ({}));
  document.querySelectorAll<HTMLElement>('[data-les-versie]').forEach((a) => {
    const v = alle[a.dataset.lesVersie!];
    if (!v?.length) { a.remove(); return; }
    a.querySelector('span')!.textContent = t('Versie ') + v.length + ' · ' + datumTekst(v[0][1], 'short');
    a.removeAttribute('data-les-versie');
  });
}

/** Onder het voorblad: de bronnen en de versie van deze les. */
export function lesVoet(slug: string): string {
  void Promise.resolve().then(vul);
  return '<div class="les-voet">' + lesBronnen(slug) + '<a class="link bron-link" href="#versies-' + slug + '" data-les-versie="' + slug + '">' + icon('clock') + '<span>' + t('Versies') + '</span></a></div>';
}
