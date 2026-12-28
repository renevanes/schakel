import { describe, expect, it } from 'vitest';
import { lessonOverview, type PhaseGroup } from '../src/lesson-kind.ts';
import { t } from '../src/i18n.ts';

/* Zo gaat de les is één knopje naast duur en moeilijkheid (keuze Rene, 14 dec 2026), geen blok met tegels meer. */
describe('Zo gaat de les als knopje', () => {
  const groups: PhaseGroup[] = [
    { kind: 'uitleg', label: 'Uitleg', target: 1, units: 8, start: 0 },
    { kind: 'bouw', label: 'Bouwen', target: 9, units: 10, start: 8 },
    { kind: 'test', label: 'Testen', target: 10, units: 1, start: 18 },
  ];
  it('telt de delen en zet in het uitlegvakje per deel wat erin zit', () => {
    const html = lessonOverview(groups, {}, true);
    expect(html).toMatch(/^<li><button type="button" class="badge les-parts" data-tip="/);
    expect(html).toContain('<span>3' + t(' delen') + '</span>');
    expect(html).toContain('\n2. Bouwen (10' + t(' stappen') + ')');
    expect(html).toContain('3. Testen (1' + t(' stap') + ')');
    expect(html).not.toContain('<h2>');
  });
  it('noemt zonder stappen kaarten en bouwstappen, of de eigen uitleg van de les', () => {
    expect(lessonOverview(groups)).toContain('1. Uitleg (8' + t(' kaarten') + ')');
    expect(lessonOverview(groups, { uitleg: 'Wat je maakt' })).toContain('1. Uitleg (Wat je maakt)');
  });
});
