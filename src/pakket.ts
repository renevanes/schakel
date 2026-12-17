/**
 * Pakketten: Schakel als bestand om zelf neer te zetten, zonder diensten van buiten.
 * `npm run build:organisatie` maakt het organisatiepakket: de hele site als zip voor een intranet of gedeelde schijf.
 * Later bouwen het SCORM- en cmi5-pakket hierop voort; die komen er als extra naam in PAKKETTEN bij.
 * In elk pakket staan statistiek, reacties, chatmaatje, galerij, accounts, Google-login en winkellinks uit, en praat
 * de site met geen enkel adres buiten zijn eigen map (tests/pakket.test.ts kijkt het gebouwde pakket na).
 */
export const PAKKETTEN = ['organisatie'] as const;
export type Pakket = (typeof PAKKETTEN)[number];

declare const __PAKKET__: Pakket | null;
export const PAKKET: Pakket | null = typeof __PAKKET__ !== 'undefined' ? __PAKKET__ : null;
/** Bouwt Vite nu een pakket? Dan valt alles weg wat iets buiten de eigen map ophaalt of ernaar linkt. */
export const ZONDER_DIENSTEN = PAKKET !== null;
