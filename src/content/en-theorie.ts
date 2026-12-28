import { THEORIE_DELEN } from '../lessen/computer/theorie/index.ts';
import { naarTekst } from '../lessen/theorie.ts';

/** English text for the theory. The modules live in src/lessen/computer/theorie; the structure (widgets, answers, links) comes from the Dutch side. */
export interface TheoryText { title: string; sub: string; cards: [string, string, string?][]; quiz: [string, string[], string][] }

export const partTitles: string[] = THEORIE_DELEN.map((d) => d.titel[1]);

export const theoryEn: Record<string, TheoryText> = Object.fromEntries(THEORIE_DELEN.flatMap((d) => d.modules.map((m) => [m.slug, naarTekst(m)])));
