import { describe, expect, it } from 'vitest';
import { cleanDisplay, DEFAULT_DISPLAY } from '../src/display-settings';

describe('weergavevoorkeuren', () => {
  it('volgt het toestel bij een nieuwe of ongeldige instelling', () => {
    for (const data of [null, 1, [], 'donker', {}]) expect(cleanDisplay(data)).toEqual(DEFAULT_DISPLAY);
  });
  it('houdt geldige keuzes, negeert onbekende velden en vervangt ongeldige waarden', () => {
    expect(cleanDisplay({theme:'dark', contrast:'more', size:'largest', font:'clear', motion:'reduce', extra:8})).toEqual({
      theme: 'dark', contrast: 'more', size: 'largest', font: 'clear', motion: 'reduce',
    });
    expect(cleanDisplay({theme:'sepia', size:125, font:'clear', motion:'always'})).toEqual({...DEFAULT_DISPLAY, font:'clear'});
  });
});
