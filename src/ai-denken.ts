/** Proefjes bij Onder de motorkap, delen Nadenken voor je antwoordt (17-12), Een agent en zijn harnas (17-13), Modellen die zien en horen (17-14) en Kleine modellen op je telefoon (17-15), en bij twee Kern-lessen in AI om je heen. De lessen staan in content/ai-denken-lessen.ts en content/ai-harnas-lessen.ts. */
import { DENK_RIJEN, HARDOP_START, HARDOP_STAPPEN, MEELEES_RIJEN, NAKIJK_RIJEN, STEM_KEUZES, STEM_RONDES } from './content/ai-denken-lessen';
import { GEHEUGEN_LABELS, GEHEUGEN_RIJEN, HARNAS_LABELS, HARNAS_RIJEN, SAMEN_START, SAMEN_STAPPEN, STEKKER_START, STEKKER_STAPPEN, VEILIG_LABELS, VEILIG_RIJEN, VENSTER_KEUZES, VENSTER_RONDES } from './content/ai-harnas-lessen';
import { KERN_DENK_RIJEN, KERN_HARNAS_LABELS, KERN_HARNAS_RIJEN } from './content/ai-denken-kern';
import { DELEN_RIJEN, FILM_KEUZES, FILM_RONDES, MIS_RIJEN, STEM_START, STEM_STAPPEN as STEM_ZIEN_STAPPEN, TEGEL_KEUZES, TEGEL_RONDES } from './content/ai-zien-lessen';
import { ACCU_KEUZES, ACCU_RONDES, REDEN_LABELS, REDEN_RIJEN, REKENAAR_LABELS, REKENAAR_RIJEN, SAMEN_KLEIN_START, SAMEN_KLEIN_STAPPEN, SNEL_KEUZES, SNEL_RONDES } from './content/ai-klein-lessen';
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
  kernNadenken: twoWayWidget(KERN_DENK_RIJEN, ['bulb', () => t('Nadenken helpt')], ['check', () => t('Meteen antwoorden')], () => t('Nadenken loont bij vragen met veel stappen. Een bekend feit weet het meteen.')),
  kernHarnas: matchWidget(KERN_HARNAS_RIJEN, () => KERN_HARNAS_LABELS.map(w)),
  zienTegels: keuzeRondes(TEGEL_RONDES.length, (i) => t('Plaatje van ') + TEGEL_RONDES[i].px + ' × ' + TEGEL_RONDES[i].px + t(' pixels, tegels van ') + TEGEL_RONDES[i].tegel + ' × ' + TEGEL_RONDES[i].tegel, (i) => TEGEL_RONDES[i].n, TEGEL_KEUZES, (v) => getal(v),
    t('Tip: deel de zijde door de tegel en neem dat getal in het kwadraat.'), (i) => t('Goed: ') + TEGEL_RONDES[i].px / TEGEL_RONDES[i].tegel + ' × ' + TEGEL_RONDES[i].px / TEGEL_RONDES[i].tegel + ' = ' + getal(TEGEL_RONDES[i].n) + '.', t('Zo zie je waarom een grote foto veel woordstukjes kost.')),
  zienDelen: twoWayWidget(DELEN_RIJEN, ['check', () => t('Delen kan')], ['lock', () => t('Eerst afdekken')], () => t('Wat je deelt, gaat naar de aanbieder. Dek persoonlijke gegevens eerst af.')),
  zienStem: orderWidget(STEM_ZIEN_STAPPEN, STEM_START, () => t('Elk model in de rij kost tijd, daarom slaan nieuwe assistenten de tekst over.')),
  zienFilm: keuzeRondes(FILM_RONDES.length, (i) => FILM_RONDES[i].sec + t(' seconden film, ') + FILM_RONDES[i].fps + t(' beeld per seconde'), (i) => FILM_RONDES[i].n, FILM_KEUZES, (v) => getal(v),
    t('Tip: vermenigvuldig de seconden met de beelden per seconde.'), (i) => t('Goed: ') + FILM_RONDES[i].sec + ' × ' + FILM_RONDES[i].fps + ' = ' + getal(FILM_RONDES[i].n) + '.', t('Elk beeld kost honderden woordstukjes, dus een lange film wordt snel te veel.')),
  zienMis: twoWayWidget(MIS_RIJEN, ['eye', () => t('Vaak mis')], ['check', () => t('Meestal goed')], () => t('Tellen, plaatsen en kleine details zijn de zwakke plekken. Kijk die zelf na.')),
  kleinReden: matchWidget(REDEN_RIJEN, () => REDEN_LABELS.map(w)),
  kleinSnel: keuzeRondes(SNEL_RONDES.length, (i) => t('Geheugen: ') + SNEL_RONDES[i].bw + t(' GB per seconde, model: ') + SNEL_RONDES[i].gb + ' GB', (i) => SNEL_RONDES[i].t, SNEL_KEUZES, (v) => String(v),
    t('Tip: deel de geheugensnelheid door de grootte van het model.'), (i) => t('Goed: ') + SNEL_RONDES[i].bw + ' / ' + SNEL_RONDES[i].gb + ' = ' + SNEL_RONDES[i].t + t(' woordstukjes per seconde.'), t('Een kleiner model is dus ook een sneller model.')),
  kleinRekenaar: matchWidget(REKENAAR_RIJEN, () => REKENAAR_LABELS.map(w)),
  kleinAccu: keuzeRondes(ACCU_RONDES.length, (i) => t('Accu: ') + ACCU_RONDES[i].wh + t(' wattuur, model gebruikt ') + ACCU_RONDES[i].w + t(' watt'), (i) => ACCU_RONDES[i].u, ACCU_KEUZES, (v) => v + t(' uur'),
    t('Tip: deel de wattuur door het aantal watt.'), (i) => t('Goed: ') + ACCU_RONDES[i].wh + ' / ' + ACCU_RONDES[i].w + ' = ' + ACCU_RONDES[i].u + t(' uur.'), t('Zo merk je waarom een lang gesprek je accu leegtrekt.')),
  kleinSamen: orderWidget(SAMEN_KLEIN_STAPPEN, SAMEN_KLEIN_START, () => t('Eerst zelf proberen, en alleen het nodige gaat naar buiten.')),
};
