import { describe, expect, it } from 'vitest';
import { lessonOverview, type PhaseGroup } from '../src/lesson-kind';
import { t } from '../src/i18n';

describe('Lesoverzicht met stappen', () => {
  const groups: PhaseGroup[] = [
    { kind: 'uitleg', label: 'Uitleg', target: 1, units: 8, start: 0 },
    { kind: 'bouw', label: 'Bouwen', target: 9, units: 10, start: 8 },
    { kind: 'test', label: 'Testen', target: 10, units: 1, start: 18 },
  ];
  it('telt lesstappen op en geeft per fase het aantal, zonder een extra kop', () => {
    const html = lessonOverview(groups, {}, n => '#les-22?stap=' + n, true);
    expect(html).toContain('19' + t(' lesstappen'));
    expect(html).toContain('<small>10' + t(' stappen') + '</small>');
    expect(html).toContain('<small>1' + t(' stap') + '</small>');
    expect(html).toContain('href="#les-22?stap=9"');
    expect(html).not.toContain('Zo gaat de les');
    expect(html).not.toContain('<h2>');
  });
  it('verandert het bestaande overzicht van andere lessen niet', () => {
    expect(lessonOverview(groups)).toContain('<h2>' + t('Zo gaat de les') + '</h2>');
  });
});
