/**
 * Laadt de bouwlessen zelf (nl-bouw.ts, en in het Engels ook en-bouw.ts) en vult de hulzen in nl.lessons en en.lessons.
 * Start, Lessen en de padpagina's hebben ze niet nodig; een bouwles, de begrippen en het zoeken wel (zie route in main.ts).
 */
import { nl } from './content/nl';
import { vulBouw } from './content/bouw';
import { pack } from './lang-pack';
import { loadVragen } from './vragen-laden';

let laden: Promise<void> | undefined, klaar = false;
/** Zijn de bouwlessen er al? */
export const bouwKlaar = (): boolean => klaar;
/** Laadt de bouwlessen één keer; daarna is het meteen klaar. */
export function loadBouw(): Promise<void> {
  return (laden ??= (async () => {
    const vragen = loadVragen();
    const { bouwNl } = await import('./content/nl-bouw');
    const lessen = bouwNl();
    if (pack.en) {
      const { bouwEn } = await import('./content/en-bouw');
      vulBouw(pack.en.lessons, bouwEn(lessen));
    }
    vulBouw(nl.lessons, lessen);
    await vragen;
    klaar = true;
  })());
}
