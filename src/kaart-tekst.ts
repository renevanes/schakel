/**
 * De tekst van een uitlegkaart op het gekozen niveau (wens Rene, 23 dec 2026: meer tekst per scherm).
 * De meeste teksten voor Met vakwoorden en Technisch zijn een aanvulling. Die staan onder de gewone uitleg, als eigen alinea,
 * zodat je op elk niveau het hele verhaal leest. Geen DOM.
 */
import type { PcCard, Words } from './content/pc-lessen.ts';
import type { Level } from './levels.ts';

export function kaartTekst(c: PcCard, level: Level): Words {
  const key = level === 'maker' && c.levels?.maker ? 'maker' : level !== 'ontdekker' && c.levels?.bouwer ? 'bouwer' : undefined;
  const extra = key && c.levels?.[key];
  if (!key || !extra) return c.p;
  return c.erbij?.includes(key) ? [c.p[0] + '\n' + extra[0], c.p[1] + '\n' + extra[1]] : extra;
}
