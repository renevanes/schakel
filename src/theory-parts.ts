/** De theoriedelen in de gekozen taal. Laadt pas met de les (les-laden.ts), want de theorie is groot. */
import { theory, type TheoryModule } from './content/theorie.ts';
import { pack } from './lang-pack.ts';
import { lang } from './i18n.ts';

export function theoryParts(): { title: string; modules: TheoryModule[] }[] {
  const { partTitles, theoryEn } = pack;
  if (lang !== 'en' || !partTitles || !theoryEn) return theory;
  return theory.map((p, i) => ({
    title: partTitles[i] ?? p.title,
    modules: p.modules.map((m) => {
      const e = theoryEn[m.slug];
      if (!e) return m;
      return {
        ...m, title: e.title, sub: e.sub,
        cards: m.cards.map((c, k) => ({ ...c, h: e.cards[k][0], p: e.cards[k][1], goal: c.goal ? e.cards[k][2] : undefined })),
        quiz: m.quiz.map((q, k) => ({ ...q, q: e.quiz[k][0], opts: e.quiz[k][1], why: e.quiz[k][2] })),
      };
    }),
  }));
}
