/** Proefjes bij Onder de motorkap, delen Nadenken voor je antwoordt (17-12) en Een agent en zijn harnas (17-13). De lessen staan in content/ai-denken-lessen.ts en content/ai-harnas-lessen.ts. */
import { DENK_RIJEN, HARDOP_START, HARDOP_STAPPEN, MEELEES_RIJEN, NAKIJK_RIJEN, STEM_KEUZES, STEM_RONDES } from './content/ai-denken-lessen';
import { GEHEUGEN_LABELS, GEHEUGEN_RIJEN, HARNAS_LABELS, HARNAS_RIJEN, SAMEN_START, SAMEN_STAPPEN, STEKKER_START, STEKKER_STAPPEN, VEILIG_LABELS, VEILIG_RIJEN, VENSTER_KEUZES, VENSTER_RONDES } from './content/ai-harnas-lessen';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];
const getal = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');

export const AI_DENKEN_WIDGETS: Record<string, Widget> = {
  denkenHardop: orderWidget(HARDOP_STAPPEN, HARDOP_START, () => t('Zo knipt een gedachtegang een lastige som in stappen die elk wel lukken.')),
  denkenNakijken: twoWayWidget(NAKIJK_RIJEN, ['check', () => t('Automatisch')], ['eye', () => t('Mens of model')], () => t('Alleen wat een computer zelf kan nakijken, kan op miljoenen opgaven geoefend worden.')),
  denkenStemmen: keuzeRondes(STEM_RONDES.length, (i) => t('Pogingen: ') + STEM_RONDES[i].p.join(', '), (i) => STEM_RONDES[i].goed, STEM_KEUZES, (v) => String(v),
    t('Tip: tel welk antwoord het vaakst voorkomt.'), (i) => t('Goed: ') + STEM_RONDES[i].goed + t(' komt drie van de vijf keer uit.'), t('Zo vallen toevallige fouten tegen elkaar weg.')),
  denkenMeelezen: twoWayWidget(MEELEES_RIJEN, ['lock', () => t('Melden')], ['check', () => t('Prima')], () => t('Een meelezer betrapt zo een plan dat niet deugt, als het in het kladblok staat.')),
  denkenKiezen: twoWayWidget(DENK_RIJEN, ['bulb', () => t('Lang nadenken')], ['check', () => t('Meteen antwoorden')], () => t('Lang nadenken loont bij vragen met veel stappen, niet bij korte klusjes.')),
  harnasDelen: matchWidget(HARNAS_RIJEN, () => HARNAS_LABELS.map(w)),
  harnasVenster: keuzeRondes(VENSTER_RONDES.length, (i) => getal(VENSTER_RONDES[i].in) + t(' van de ') + getal(VENSTER_RONDES[i].van) + t(' woordstukjes gebruikt'), (i) => VENSTER_RONDES[i].pct, VENSTER_KEUZES, (v) => v + '%',
    t('Tip: deel wat gebruikt is door het hele venster.'), (i) => t('Goed: ') + getal(VENSTER_RONDES[i].in) + ' / ' + getal(VENSTER_RONDES[i].van) + ' = ' + VENSTER_RONDES[i].pct + '%.', t('Zo weet je wanneer het harnas moet gaan samenvatten.')),
  harnasGeheugen: matchWidget(GEHEUGEN_RIJEN, () => GEHEUGEN_LABELS.map(w)),
  harnasStekker: orderWidget(STEKKER_STAPPEN, STEKKER_START, () => t('Het model kiest, de assistent stuurt door en de server doet het werk.')),
  harnasVeilig: matchWidget(VEILIG_RIJEN, () => VEILIG_LABELS.map(w)),
  harnasSamen: orderWidget(SAMEN_STAPPEN, SAMEN_START, () => t('Veel lezen gebeurt in aparte vensters; terug komt alleen wat ertoe doet.')),
};
