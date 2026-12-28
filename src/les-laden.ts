/**
 * De zware delen van een bouwles en de theorie: de uitleg per les, de theoriekaarten, de oefeningen en de
 * theoriedelen. Start, Lessen en de padpagina's hebben ze niet nodig; loadBouwLessen() in shared.ts laadt ze mee,
 * dus elk scherm dat op de bouwlessen wacht (zie route in main.ts) heeft ze ook.
 */
export interface LesDelen {
  theory: typeof import('./theory.ts');
  lessonTheory: typeof import('./lesson-theory.ts');
  exercises: typeof import('./exercises.ts');
  /** De begrippen per kijkles (kijk-begrippen.gen.ts), voor de begrippenlijst. */
  kijkTerms: Readonly<Record<string, string[]>>;
}
let delen: LesDelen | undefined, laden: Promise<void> | undefined;
/** De geladen delen. Nog niet geladen geeft dezelfde fout als een bouwles, zodat main.ts eerst laadt en het opnieuw probeert. */
export const les = (): LesDelen => { if (!delen) throw new Error('Bouwles nog niet geladen'); return delen; };
/** Laadt de delen één keer. */
export const loadLes = (): Promise<void> => (laden ??= Promise.all([import('./theory.ts'), import('./lesson-theory.ts'), import('./exercises.ts'), import('./content/kijk-begrippen.gen.ts')])
  .then(([theory, lessonTheory, exercises, k]) => { delen = { theory, lessonTheory, exercises, kijkTerms: k.KIJK_TERMS }; }));
