import { describe, expect, it } from 'vitest';
import { bestVoice, speechChunks, voiceScore } from '../src/speech';

const v = (name: string, lang: string, def = false) => ({ name, lang, localService: true, default: def });

describe('voorlezen', () => {
  it('kiest een Nederlandse stem, de natuurlijke boven de oude', () => {
    const voices = [v('English', 'en-US', true), v('eSpeak Dutch', 'nl'), v('Xander', 'nl-NL'), v('Microsoft Fenna Online (Natural) - Dutch', 'nl-NL')];
    expect(bestVoice(voices, 'nl-NL')?.name).toMatch(/Fenna/);
    expect(voiceScore(voices[0], 'nl-NL')).toBe(-1);
  });
  it('neemt een Vlaamse stem als er geen Nederlandse is', () => {
    expect(bestVoice([v('Ellen', 'nl_BE'), v('Daniel', 'en-GB')], 'nl-NL')?.name).toBe('Ellen');
  });
  it('geeft niets zonder stem in de taal', () => {
    expect(bestVoice([v('Daniel', 'en-GB')], 'nl-NL')).toBeUndefined();
  });
  it('knipt lange tekst in korte stukken zonder woorden te verliezen', () => {
    const text = 'Een lampje brandt. '.repeat(40) + 'x'.repeat(5) + ' ' + 'woord '.repeat(80);
    const parts = speechChunks(text);
    expect(parts.every((p) => p.length <= 200)).toBe(true);
    expect(parts.join(' ').replace(/\s+/g, ' ')).toBe(text.replace(/\s+/g, ' ').trim());
  });
  it('leest niets bij lege tekst', () => {
    expect(speechChunks('   ')).toEqual([]);
  });
});
