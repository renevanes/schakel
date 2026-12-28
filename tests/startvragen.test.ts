import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { en } from '../src/content/en.ts';
import { nl } from '../src/content/nl.ts';
import { lang, t } from '../src/i18n.ts';
import { START_QUESTIONS } from '../src/content/startvragen.ts';
import { homeOf, kijkEstimate, kijkLesson } from '../src/paths.ts';
import { lessonHref, readLessonAddress, recentQuestion, useLessonLinks, leaveLessonLinks } from '../src/lesson-links.ts';
import { questionSeries, seriesProgress } from '../src/question-series.ts';
import { lesPlek } from '../src/les-plek.ts';
import { questionArt } from '../src/start-art.ts';
import { startQuestions } from '../src/start-questions.ts';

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

  it('toont alle veertien reeksen op Start en in het overzicht, met de opgetelde tijd van de lessen', () => {
    expect(START_QUESTIONS).toHaveLength(14);
    expect(new Set(START_QUESTIONS.map((q) => q.art)).size).toBe(14);
    const grid = startQuestions(content, true);
    expect(html).toContain('id="sq-next"');
    expect(grid).not.toContain('id="sq-next"');
    const cards = (s: string) => s.match(/<a class="start-q [^]*?<\/a>/g) ?? [];
    const links = cards(html);
    expect(links).toHaveLength(14);
    /* Op Start staat bij elke vraag ook het korte antwoord per niveau (26 dec 2026); verder zijn de kaarten gelijk. */
    expect(cards(grid)).toEqual(links.map((x) => x.replace(/<span class="sq-uitleg">.*?<\/span><\/span>/, '')));
    START_QUESTIONS.forEach(({ slug, art, q, topic, lessons }, i) => {
      expect(lessons).toContain(slug);
      expect(lessons.length).toBeGreaterThan(1);
      expect(new Set(lessons).size).toBe(lessons.length);
      const times = lessons.map((s) => kijkEstimate(kijkLesson(s)!));
      const total = (at: number) => times.reduce((sum, time) => sum + time[at], 0);
      expect(links[i]).toContain('href="#vraag-' + art + '"');
      expect(links[i]).toContain(questionArt(art));
      expect(links[i]).toContain(q[lang === 'en' ? 1 : 0]);
      expect(links[i]).toContain(topic[lang === 'en' ? 1 : 0]);
      expect(links[i]).toContain(lessons.length + t(' lessen') + ' · ' + total(0) + '–' + total(1) + t(' min'));
    });
  });

  it('toont op Start een carrousel met één vraag per dia, twee pijlen en een stil balkje voor schermlezers', () => {
    expect(html).toMatch(/<section[^>]*id="vragen"[^>]*aria-roledescription="[^"]+"/);
    expect(html).toMatch(/<section[^>]*id="vragen" aria-label="[^"]+"/);
    expect(html).not.toMatch(/<h2|sq-count/);
    const slides = html.match(/<div class="sq-item" role="group" aria-roledescription="[^"]+" aria-label="[^"]+">/g) ?? [];
    expect(slides).toHaveLength(START_QUESTIONS.length);
    slides.forEach((slide, i) => expect(slide).toContain('aria-label="' + (i + 1) + t(' van ') + START_QUESTIONS.length + '"'));
    expect(html).toContain('<div class="sq-stage" id="sq-list" aria-live="off">');
    expect(html).toMatch(/<div class="sq-dots" aria-hidden="true">/);
    /* René, 17 dec 2026: geen knoppen Vorige, Volgende of Pauze, maar een pijl terug en vooruit in de carrousel. */
    expect(html).not.toMatch(/sq-toggle|sq-controls/);
    const arrows = html.match(/<button type="button" class="sq-arrow"[^>]*>[^]*?<\/button>/g) ?? [];
    expect(arrows).toHaveLength(2);
    for (const arrow of arrows) {
      expect(arrow).toMatch(/aria-controls="sq-list" aria-label="[^"]+" data-tip="[^"]+" data-tip-head="[^"]+" data-tip-act>/);
      expect(arrow.replace(/<svg[^]*<\/svg>/, '')).toMatch(/>\s*<\/button>$/);
    }
    /* René, 17 dec 2026: geen pijltje op de tekening. De pijlen staan onder de vraag, naast het balkje. */
    const nav = html.slice(html.indexOf('<div class="sq-nav">'));
    expect(html.indexOf('<div class="sq-nav">')).toBeGreaterThan(html.lastIndexOf('class="sq-item"'));
    expect(nav.indexOf('id="sq-prev"')).toBeLessThan(nav.indexOf('class="sq-dots"'));
    expect(nav.indexOf('id="sq-next"')).toBeGreaterThan(nav.indexOf('class="sq-dots"'));
    expect(readFileSync('src/landing.css', 'utf8')).toMatch(/#vragen \.sq-go \{ display: none; \}/);
  });

  it('beweegt de carrousel alleen zonder voorkeur voor minder beweging', () => {
    const css = readFileSync('src/landing.css', 'utf8');
    const moving = css.match(/[^{}]*\.sq-item[^{]*\{[^}]*transition[^}]*\}/g) ?? [];
    expect(moving.length).toBeGreaterThan(0);
    const block = css.slice(css.indexOf('.sq-stage'));
    const media = block.indexOf('@media (prefers-reduced-motion: no-preference)');
    expect(media).toBeGreaterThan(-1);
    for (const rule of moving) {
      expect(block.indexOf(rule)).toBeGreaterThan(media);
      expect(rule).toContain(':root:not([data-motion="reduce"])');
    }
  });

  it('volgt de getoonde volgorde bij een losse instap, het delen van een stap en de laatste les', () => {
    for (const q of START_QUESTIONS) {
      const { items, href } = questionSeries(content, q);
      expect(items.map((l) => l.slug)).toEqual(q.lessons);
      items.forEach((item, index) => {
        expect(homeOf(content, item.slug)?.item.href).toBe('#' + item.slug);
        const address = readLessonAddress(item.href);
        const shared = readLessonAddress(lessonHref(item.slug, 'uitleg-2', undefined, address.via));
        expect(shared).toEqual({ base: item.slug, step: 'uitleg-2', via: 'vraag-' + q.art });
        const plek = lesPlek(content, shared.base, shared.via);
        expect([plek.sluit, plek.via?.n, plek.via?.van]).toEqual([href, index + 1, items.length]);
        expect(plek.volgende?.href).toBe(items[index + 1]?.href);
        expect(lesPlek(content, item.slug).via).toBeUndefined();
      });
    }
    expect(lesPlek(content, 'net-wachtwoorden', 'vraag-chat').via).toBeUndefined();
    expect(lesPlek(content, 'net-wachtwoorden', 'vraag-onbekend').via).toBeUndefined();
    /* Oude links met ?vraag= werken nog. */
    expect(readLessonAddress('#net-wachtwoorden?vraag=slot').via).toBe('vraag-slot');
  });

  it('onthoudt de vraag bij Ga verder totdat een gewone les wordt geopend', () => {
    const links = useLessonLinks('net-wachtwoorden', () => {}, 'vraag-slot');
    expect(links.href('vraag-1')).toBe('#net-wachtwoorden?stap=vraag-1&via=vraag-slot');
    leaveLessonLinks();
    expect(recentQuestion()).toEqual({ base: 'net-wachtwoorden', question: 'slot' });
    const direct = useLessonLinks('net-wachtwoorden', () => {});
    expect(direct.href('vraag-1')).toBe('#net-wachtwoorden?stap=vraag-1');
    expect(recentQuestion()).toBeUndefined();
    leaveLessonLinks();
  });

  it('gebruikt de bestaande lesvoortgang, ook als je niet vooraan bent begonnen', () => {
    const series = questionSeries(content, START_QUESTIONS[0]);
    const [first, second, third] = series.items;
    expect(seriesProgress(series, { done: {} }).next).toBe(first);
    expect(seriesProgress(series, { done: { [first.slug]: true } }).next).toBe(second);
    expect(seriesProgress(series, { done: {}, started: { [third.slug]: 100 } }).next).toBe(third);
    const done = Object.fromEntries(series.items.map((item) => [item.slug, true]));
    expect(seriesProgress(series, { done })).toEqual({ done: series.items.length, next: undefined });
  });
});
