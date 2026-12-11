import { describe, expect, it, vi } from 'vitest';
vi.mock('../src/i18n', () => ({ t: (s: string) => s }));
import { lessonActions } from '../src/lesson-actions';

describe('Korte acties met de lestitel apart', () => {
  it('houdt de volledige titel buiten de knop en koppelt de titel aan de actie', () => {
    const title = 'Een hele lange lestitel die op een telefoon over meerdere regels mag lopen';
    const html = lessonActions({ href: '#les-27?werk=digital', title }, 'Ga verder', { href: '#pad-computer', label: 'Bekijk dit pad' }, '3 van 5');
    expect(html).toContain('<strong>' + title + '</strong>');
    expect(html).toContain('id="next-destination"');
    const button = html.match(/<a class="btn primary".*?<\/a>/)?.[0];
    expect(button).toContain('href="#les-27?werk=digital"');
    expect(button).toContain('aria-describedby="next-destination"');
    expect(button).toContain('Ga verder');
    expect(button).not.toContain(title);
    expect(html).toContain('<a class="lesson-action-secondary" href="#pad-computer">Bekijk dit pad</a>');
    expect(html).toContain('3 van 5');
  });
});
