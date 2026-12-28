import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { knowledge, plain } from '../src/buddy-knowledge.ts';
import { answerHtml, forServer, pageSummary } from '../src/buddy-core.ts';
import { allowedOrigin, concerns, overview, readAnswer, readChat, sameSecret, scrub, type ChatRow } from '../buddy/src/logic.ts';

describe('de kennis van het chatmaatje', () => {
  it('bevat elke les met haar adres, in beide talen', () => {
    const k = { nl: knowledge(nl, 'nl'), en: knowledge(en, 'en') };
    for (const l of nl.lessons) expect(k.nl).toContain('(#les-' + l.id + ',');
    for (const l of en.lessons) expect(k.en).toContain(l.title);
    expect(k.nl).toContain('#theorie-stroom-en-spanning');
  });
  it('is platte tekst: geen HTML en geen woordknoppen', () => {
    const k = knowledge(nl, 'nl');
    expect(k).not.toMatch(/<\/?(b|p|ul|li|span|button)\b/);
    expect(k).not.toContain('[[');
    expect(plain('5 &lt; 6 &amp; 7, en &amp;lt;b&amp;gt; blijft staan')).toBe('5 < 6 & 7, en &lt;b&gt; blijft staan');
    expect(plain('Pak een [[stroomrem|weerstand]] en <b>a5</b>.', nl)).toBe('Pak een stroomrem (' + nl.glossary.weerstand.inline + ') en a5 .');
  });
  it('blijft gelijk zolang de inhoud gelijk blijft, zodat de server hem kan hergebruiken', () => {
    expect(knowledge(nl, 'nl')).toBe(knowledge(nl, 'nl'));
  });
});

describe('het chatvenster', () => {
  it('maakt van een antwoord veilige HTML met alleen links binnen de site', () => {
    const html = answerHtml('Kijk bij [De seinlamp](#les-4) of [hier](https://evil.example).\n- **Eén**\n- <img src=x onerror=alert(1)>');
    expect(html).toContain('<a href="#les-4">De seinlamp</a>');
    expect(html).not.toContain('evil.example');
    expect(html).toContain('<li><b>Eén</b></li>');
    expect(html).not.toContain('<img');
    expect(answerHtml('[x](javascript:alert(1))')).not.toContain('href');
  });
  it('stuurt hooguit negen beurten mee, beginnend met een vraag', () => {
    const turns = Array.from({ length: 19 }, (_, i) => ({ rol: i % 2 ? 'maatje' as const : 'kind' as const, tekst: 'b' + i }));
    const out = forServer(turns);
    expect(out.length).toBeLessThanOrEqual(9);
    expect(out[0].rol).toBe('kind');
    expect(out[out.length - 1].tekst).toBe('b18');
    expect(readChat({ taal: 'nl', sessie: 'abcdefgh', beurten: out })).not.toBeTypeOf('string');
  });
  it('kort de paginatekst in', () => {
    expect(pageSummary('a  b\n c')).toBe('a b c');
    expect(pageSummary('x'.repeat(5000)).length).toBe(3001);
  });
});

describe('de chatserver', () => {
  it('weigert verzoeken die niet kloppen', () => {
    expect(readChat(null)).toBe('vorm');
    expect(readChat({ taal: 'de', sessie: 'abcdefgh', beurten: [{ rol: 'kind', tekst: 'hoi' }] })).toBe('taal');
    expect(readChat({ taal: 'nl', sessie: 'kort', beurten: [{ rol: 'kind', tekst: 'hoi' }] })).toBe('sessie');
    expect(readChat({ taal: 'nl', sessie: 'abcdefgh', beurten: [{ rol: 'maatje', tekst: 'hoi' }] })).toBe('beurten');
    expect(readChat({ taal: 'nl', sessie: 'abcdefgh', beurten: [{ rol: 'kind', tekst: 'a' }, { rol: 'kind', tekst: 'b' }] })).toBe('beurten');
    const ok = readChat({ taal: 'en', sessie: 'abcdefgh', pagina: 'les-3', beurten: [{ rol: 'kind', tekst: 'x'.repeat(5000) }] });
    expect(typeof ok === 'object' && ok.beurten[0].tekst.length).toBe(1000);
  });
  it('bewaart geen e-mailadressen, telefoonnummers, postcodes of links', () => {
    expect(scrub('mail jan@voorbeeld.nl of bel 06-12345678, ik woon op 1234 AB, zie https://x.nl/a')).toBe('mail [e-mail] of bel [nummer], ik woon op [postcode], zie [link]');
    expect(scrub('Een stroomrem van 220 ohm en 5 volt')).toBe('Een stroomrem van 220 ohm en 5 volt');
  });
  it('laat alleen bekende herkomsten en de juiste beheersleutel toe', () => {
    expect(allowedOrigin('https://renevanes.github.io', 'https://renevanes.github.io, https://app.schakel.invalid')).toBe('https://renevanes.github.io');
    expect(allowedOrigin('https://evil.example', 'https://renevanes.github.io')).toBeNull();
    expect(allowedOrigin(null, 'https://renevanes.github.io')).toBeNull();
    expect(sameSecret('geheim', 'geheim')).toBe(true);
    expect(sameSecret('geheim', 'geheiM')).toBe(false);
    expect(sameSecret('', '')).toBe(false);
  });
  it('leest alleen een antwoord met een bekende dekking', () => {
    expect(readAnswer('{"antwoord":"Ja","dekking":"op_site","onderwerp":"de-seinlamp","ontbreekt":""}')?.dekking).toBe('op_site');
    expect(readAnswer('{"antwoord":"Ja","dekking":"weet-niet","onderwerp":"","ontbreekt":""}')).toBeNull();
    expect(readAnswer('geen json')).toBeNull();
  });
  it('zet in de analyse de onderwerpen met de meeste zorgen bovenaan', () => {
    const row = (onderwerp: string, dekking: string, oordeel: number | null = null): ChatRow => ({ id: Math.random().toString(), tijd: 0, taal: 'nl', pagina: '', vraag: 'v', antwoord: 'a', dekking, onderwerp, ontbreekt: '', oordeel });
    const rows = [row('a', 'op_site', 1), row('a', 'op_site'), row('a', 'op_site'), row('b', 'niet_op_site', 0), row('c', 'buiten_onderwerp')];
    const o = overview(rows);
    expect(o.totaal).toBe(5);
    expect(o.onderwerpen[0].onderwerp).toBe('b');
    expect(o.duimOmhoog).toBe(1);
    expect(o.duimOmlaag).toBe(1);
    expect(concerns(rows).map((r) => r.onderwerp)).toEqual(['b']);
  });
});

describe('Sam in een les', () => {
  it('stelt uitleg over de les voor, en over de stap als je in een stap zit', async () => {
    const { lessonOffer } = await import('../src/buddy-core.ts');
    const cover = lessonOffer({ title: 'Je eerste lampje' });
    expect(cover.chips.map((c) => c.label)).toEqual(['Explain this lesson']);
    expect(cover.intro).toContain('Je eerste lampje');
    expect(cover.chips[0].question).toContain('"Je eerste lampje"');
    const step = lessonOffer({ title: 'Je eerste lampje', step: 'Piepkleine deeltjes' });
    expect(step.chips).toHaveLength(2);
    expect(step.chips[1].question).toContain('"Piepkleine deeltjes"');
    expect(step.chips[1].question).toContain('"Je eerste lampje"');
  });
  it('zet een les met $ of een aanhalingsteken in de naam letterlijk in de vraag', async () => {
    const { lessonOffer } = await import('../src/buddy-core.ts');
    expect(lessonOffer({ title: '$& les' }).chips[0].question).toContain('"$& les"');
  });
});
