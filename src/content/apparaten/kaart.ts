/** Hoe apparaten werken: korte schrijfwijzen voor een vraag (q) en een kaart met uitleg op drie niveaus (card). */
import type { PcLesson, PcQuestion, Words } from '../pc-lessen';

export const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });
type Card = PcLesson['cards'][number];
export const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });
