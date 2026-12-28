/**
 * Het begin van een pakket (src/pakket.ts): hetzelfde als start.ts, zonder await bovenin het bestand.
 * Een pakket is één gewoon script, en daar kan dat niet. De gewone site houdt start.ts: zo blijven zijn stukken klein.
 */
import { applyDisplay } from './display-settings.ts';
import { lang } from './i18n.ts';
import { fillPack } from './lang-pack.ts';

applyDisplay();
void (async () => {
  if (lang === 'en') fillPack(await import('./content/en-pack.ts'));
  await import('./main.ts');
})();
