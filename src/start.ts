/**
 * Het begin van de site. Is de taal Engels, dan laadt dit eerst het Engelse taalpakket.
 * Daarna start de rest (main.ts), die de tekst dan meteen in de goede taal heeft.
 */
import { applyDisplay } from './display-settings.ts';
import { lang } from './i18n.ts';
import { fillPack } from './lang-pack.ts';

applyDisplay();
if (lang === 'en') fillPack(await import('./content/en-pack.ts'));
await import('./main.ts');
