import { describe, expect, it } from 'vitest';
import { en } from '../src/content/en';
import { nl } from '../src/content/nl';
import { lang } from '../src/i18n';
import { START_QUESTIONS } from '../src/content/startvragen';
import { homeOf, kijkEstimate, kijkLesson } from '../src/paths';
import { questionArt } from '../src/start-art';
import { startQuestions } from '../src/start-questions';

describe('Startvragen in beeld', () => {
  const content = lang === 'en' ? en : nl;
  const html = startQuestions(content);
  it('heeft voor elke vraag een eigen tekening zonder externe bestanden of extra tabstop', () => {
    const pictures = START_QUESTIONS.map(({ art }) => questionArt(art));
    expect(new Set(pictures).size).toBe(START_QUESTIONS.length);
    for (const svg of pictures) {
      expect(svg).toContain('aria-hidden="true"');
      expect(svg).not.toMatch(/<image|href=|tabindex|undefined|NaN/);
    }
  });

  it('koppelt elke tekening, vraag, padnaam en tijd aan de juiste les', () => {
    const links = html.match(/<a class="start-q [^]*?<\/a>/g) ?? [];
    expect(links).toHaveLength(START_QUESTIONS.length);
    START_QUESTIONS.forEach(({ slug, art, q }, i) => {
      const { path, item } = homeOf(content, slug)!;
      const lesson = kijkLesson(slug);
      const [min, max] = lesson ? kijkEstimate(lesson) : item.lesson!.estimate;
      expect(links[i]).toContain('href="' + item.href + '"');
      expect(links[i]).toContain(questionArt(art));
      expect(links[i]).toContain(q[lang === 'en' ? 1 : 0]);
      expect(links[i]).toContain(path.title);
      expect(links[i]).toContain(min + '–' + max + ' min');
    });
  });
});
