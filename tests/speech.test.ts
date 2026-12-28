import { describe, expect, it } from 'vitest';
import { appVoiceLabel, bestVoice, cleanSpeech, DEFAULT_SPEECH, speechChunks, speechSpans, stateFor, voiceLang, voicesFor, voiceScore } from '../src/speech.ts';
import { deviceKind, speakSwitch, speechWhy, voiceSteps } from '../src/speech-view.ts';

const v = (name: string, lang: string, def = false) => ({ name, lang, localService: true, default: def });

describe('voorlezen', () => {
  it('kiest een Nederlandse stem, de natuurlijke boven de oude', () => {
    const voices = [v('English', 'en-US', true), v('eSpeak Dutch', 'nl'), v('Xander', 'nl-NL'), v('Microsoft Fenna Online (Natural) - Dutch', 'nl-NL')];
    expect(bestVoice(voices, 'nl-NL')?.name).toMatch(/Fenna/);
    expect(voiceScore(voices[0], 'nl-NL')).toBe(-Infinity);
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

  it('weet bij elk stuk waar het in de tekst staat, zodat die zin kan meelichten', () => {
    const text = 'Je spullen. Leer   de onderdelen kennen!  Klaar?';
    for (const sp of speechSpans(text, 20)) expect(text.slice(sp.start, sp.end).replace(/\s+/g, ' ')).toBe(sp.text);
  });
  it('zet de beste stem bovenaan de keuzelijst en laat andere talen weg', () => {
    const list = voicesFor([v('Daniel', 'en-GB'), v('eSpeak Dutch', 'nl'), v('Google Nederlands', 'nl-NL')], 'nl-NL').map((x) => x.name);
    expect(list).toEqual(['Google Nederlands', 'eSpeak Dutch']);
  });
  it('bewaart alleen geldige keuzes voor tempo en stem', () => {
    expect(cleanSpeech(null)).toEqual(DEFAULT_SPEECH);
    expect(cleanSpeech({ rate: 'fast', voice: { nl: 'Xander', en: 5 } })).toEqual({ rate: 'fast', voice: { nl: 'Xander', en: '' } });
    expect(cleanSpeech({ rate: 3 }).rate).toBe('normal');
  });
  it('geeft Android-stemmen een leesbare naam', () => {
    const t = (s: string) => s;
    expect(appVoiceLabel('nl-nl-x-tfb-local', 0, t)).toBe('Stem 1');
    expect(appVoiceLabel('nl-be-x-bec-network', 1, t)).toBe('Stem 2 · Vlaams · met internet');
  });
  it('herkent het toestel voor het scherm Betere stem', () => {
    expect(deviceKind('Mozilla/5.0 (Linux; Android 14) SchakelApp/0.186')).toBe('android');
    expect(deviceKind('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')).toBe('ios');
    expect(deviceKind('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toBe('ios');
    expect(deviceKind('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).toBe('mac');
    expect(deviceKind('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('windows');
    expect(deviceKind('Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)')).toBe('chromebook');
    for (const d of Object.values(voiceSteps())) expect(d.steps.length).toBeGreaterThan(1);
  });
});

describe('voorlezen in de gekozen taal', () => {
  it('herkent een taal hoe het toestel hem ook schrijft', () => {
    expect(voiceLang('nl_NL')).toBe('nl-nl');
    expect(voiceLang('nld-NLD-f000')).toBe('nl-nl');
    expect(voiceLang('eng-GBR-f000')).toBe('en-gb');
    expect(bestVoice([v('Engels', 'eng-USA-f000'), v('Nederlands', 'nld-NLD-f000')], 'nl-NL')?.name).toBe('Nederlands');
  });
  it('leest nooit voor met een stem in een andere taal', () => {
    expect(stateFor(true, [v('Frank', 'nl-NL')], 'en')).toBe('geen-stem');
    expect(stateFor(true, [v('Daniel', 'en-GB')], 'nl')).toBe('geen-stem');
    expect(stateFor(true, [v('Daniel', 'en-GB'), v('Frank', 'nl-NL')], 'nl')).toBe('ok');
    /* Een lege lijst zegt niets: sommige browsers geven hun stemmen later of nooit. */
    expect(stateFor(true, [], 'nl')).toBe('ok');
  });
  it('laat het luidsprekertje altijd zien en zegt waarom voorlezen niet kan', () => {
    /* De tests draaien zonder voorleesstem, net als een browser binnen een andere app. */
    expect(speakSwitch()).toContain('data-speak-open');
    expect(speakSwitch()).toContain(speechWhy('geen-voorlezen', false));
    expect(speechWhy('geen-voorlezen', true)).toMatch(/Android.app/);
    expect(speechWhy('geen-stem', true)).toContain('#betere-stem');
    expect(speechWhy('ok', true)).toBe('');
  });
});

import { readFileSync } from 'node:fs';
describe('voorleesinstellingen bij het luidsprekertje', () => {
  it('het menu van het luidsprekertje heeft Lees voor, tempo en stem; Weergave niet', () => {
    const view = readFileSync('src/speech-view.ts', 'utf8');
    const sw = view.slice(view.indexOf('export function speakSwitch'), view.indexOf('function closeSpeak'));
    for (const x of ['data-speak-open', 'data-speak aria-pressed', 'data-speech-rate', 'data-speech-voice', '#betere-stem']) expect(sw).toContain(x);
    expect(readFileSync('src/display-menu.ts', 'utf8')).not.toMatch(/speech/i);
  });
});
