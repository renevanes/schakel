/**
 * De kennis van het chatmaatje: alle tekst van de site als platte tekst, per taal.
 * De build zet hem naast de site (kennis-nl.txt en kennis-en.txt). De chatserver haalt hem daar op,
 * zodat het maatje altijd weet wat er op de gepubliceerde site staat. Zie buddy/LEESMIJ.md.
 */
import type { Content } from './content/types.ts';
import { theory } from './content/theorie.ts';
import { partTitles, theoryEn } from './content/en-theorie.ts';
import { course, levels } from './content/course.ts';

/** [[stroomrem|resistor]] wordt "stroomrem (weerstand)", HTML-tags verdwijnen en witruimte wordt één spatie. */
export function plain(text: string, content?: Content): string {
  return text
    .replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]/g, (_, label: string, id: string, plural?: string) => {
      const real = plural ?? content?.glossary[id]?.inline;
      return label + (real && real.toLowerCase() !== label.toLowerCase() ? ' (' + real + ')' : '');
    })
    .replace(/<li>/g, ' - ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') // &amp; als laatste, anders wordt &amp;lt; een <
    .replace(/\s+/g, ' ')
    .trim();
}

const SITE: Record<'nl' | 'en', string[]> = {
  nl: [
    'Schakel is een gratis leerplatform waarmee je snapt hoe techniek werkt, voor iedereen vanaf 8 jaar. De paden staan hieronder.',
    'Menu onderaan: Start (#start), Ontdekken (#ontdekken, rondkijken via vragen, plekken om je heen en Verras me), Lessen (#leren, alle paden en lessen, met zoeken en filters), Begrippen (#begrippen, het woordenboek) en Meer (#meer: Bestellen #bestellen met de onderdelen en je bestellijst, Mijn voortgang #voortgang, Mijn bouwprofiel #account, Weergave en leesbaarheid #weergave, Sam en voorlezen #sam, Wat is er nieuw #nieuw, Bronnen #bronnen, Over Schakel #over).',
    'Een les heeft vijf fasen: Uitleg, Proberen, Bouwen (of Programmeren of Maken), Testen en Klaar. Bovenin een les kies je hoe de uitleg klinkt: Gewone woorden, Met vakwoorden of Technisch. Een bouwles staat op #les-<nummer>, een theoriemodule op #theorie-<naam>. Het proefbord, waar je zelf vrij bouwt, staat op #proefbord. Het eigen scherm van Sam staat op #chat.',
    'Voortgang blijft op het toestel. Met een overzetcode (Meer, Mijn voortgang) of een account neem je je voortgang mee naar een ander toestel. De site werkt ook zonder internet en als Android-app; Sam zelf werkt alleen met internet.',
  ],
  en: [
    'Schakel is a free learning platform where you understand how technology works, for everyone aged 8 and up. The paths are listed below.',
    'Menu at the bottom: Start (#start), Discover (#ontdekken, look around through questions, places around you and Surprise me), Lessons (#leren, all paths and lessons, with search and filters), Words (#begrippen, the dictionary) and More (#meer: Order #bestellen with the parts and your shopping list, My progress #voortgang, My builder profile #account, Display and readability #weergave, Sam and reading aloud #sam, What is new #nieuw, Sources #bronnen, About Schakel #over).',
    'A lesson has five phases: explanation, try it, build (or program or make), test and done. At the top of a lesson you choose how the explanation sounds: plain words, with technical terms, or technical. A building lesson lives at #les-<number>, a theory module at #theorie-<name>. The test board, where you build freely, is at #proefbord. Sam has a screen of its own at #chat.',
    'Progress stays on the device. With a transfer code (More, My progress) or an account you take your progress to another device. The site also works offline and as an Android app; Sam itself only works online.',
  ],
};

/** Een pad met de titels van zijn hoofdstukken, voor het overzicht in de kennis. */
export interface PadKennis { key: string; title: string; sub: string; hoofdstukken: string[] }

/** Alle kennis in één tekst. De volgorde ligt vast, zodat de chatserver hem goedkoop kan hergebruiken (prompt caching). */
export function knowledge(content: Content, lang: 'nl' | 'en', paden: PadKennis[] = []): string {
  const p = (s: string) => plain(s, content);
  const en = lang === 'en';
  const out: string[] = ['# ' + (en ? 'About the site' : 'Over de site'), ...SITE[lang], ''];

  if (paden.length) {
    out.push('# ' + (en ? 'All paths and what is in them' : 'Alle paden en wat erin staat'));
    for (const x of paden) out.push('- [' + p(x.title) + '](#pad-' + x.key + '): ' + p(x.sub) + '. ' + (en ? 'Parts: ' : 'Delen: ') + x.hoofdstukken.map(p).join('; '));
    out.push('');
  }

  out.push('# ' + (en ? 'Chapters with building lessons' : 'Hoofdstukken met bouwlessen'));
  for (const c of content.chapters) out.push('- ' + c.id + '. ' + p(c.title) + ': ' + p(c.sub));
  out.push('');

  out.push('# ' + (en ? 'Building lessons' : 'Bouwlessen'));
  content.lessons.forEach((l, i) => {
    out.push('', '## ' + (en ? 'Lesson ' : 'Les ') + (i + 1) + ': ' + p(l.title) + ' (#les-' + l.id + ', ' + (en ? 'chapter ' : 'hoofdstuk ') + l.chapter + ', slug ' + l.slug + ')');
    out.push((en ? 'Technical name: ' : 'Technische naam: ') + p(l.tech));
    out.push((en ? 'Goal: ' : 'Doel: ') + p(l.goal));
    out.push((en ? 'What you make: ' : 'Wat je maakt: ') + p(l.intro.what));
    out.push((en ? 'What will happen: ' : 'Wat er gaat gebeuren: ') + p(l.intro.happens));
    out.push((en ? 'Plan: ' : 'Plan: ') + l.intro.plan.map(p).join(' | '));
    out.push((en ? 'You learn: ' : 'Dit leer je: ') + p(l.intro.learn));
    if (l.tryText) out.push((en ? 'Try: ' : 'Probeer: ') + p(l.tryText));
    out.push((en ? 'Predict: ' : 'Voorspel: ') + p(l.predict.q) + ' ' + (en ? 'Answer: ' : 'Antwoord: ') + p(l.predict.opts[l.predict.a] ?? '') + '. ' + p(l.predict.why));
    l.steps.forEach((s, j) => out.push((en ? 'Step ' : 'Stap ') + (j + 1) + ': ' + p(s.text) + ' ' + (en ? 'Why: ' : 'Waarom: ') + p(s.why) + ' ' + (en ? 'Without it: ' : 'Zonder: ') + p(s.without)));
    if (l.help.length) out.push((en ? 'Troubleshooting: ' : 'Hulp bij fouten: ') + l.help.map((h) => p(h.q) + ' → ' + p(h.fix)).join(' | '));
    out.push((en ? 'Understand: ' : 'Snap: ') + p(l.snap));
    for (const d of l.deeper) out.push((en ? 'Deeper: ' : 'Verdieping: ') + p(d.h) + ': ' + p(d.p));
    if (l.challenge) out.push((en ? 'Challenge: ' : 'Uitdaging: ') + p(l.challenge));
    if (l.coach) out.push((en ? 'For anyone helping: ' : 'Voor wie meekijkt: ') + p(l.coach));
    if (l.parts.length) out.push((en ? 'Parts: ' : 'Onderdelen: ') + l.parts.map(([id, n]) => n + '× ' + (content.parts[id]?.name ?? id)).join(', '));
  });
  out.push('');

  out.push('# ' + (en ? 'Theory (Practice tab)' : 'Theorie (tab Oefenen)'));
  theory.forEach((part, i) => {
    out.push('', '## ' + (en ? partTitles[i] ?? part.title : part.title));
    for (const m of part.modules) {
      const tr = en ? theoryEn[m.slug] : undefined;
      out.push('### ' + p(tr?.title ?? m.title) + ' (#theorie-' + m.slug + '): ' + p(tr?.sub ?? m.sub));
      m.cards.forEach((c, j) => out.push('- ' + p(tr?.cards[j]?.[0] ?? c.h) + ': ' + p(tr?.cards[j]?.[1] ?? c.p)));
      m.quiz.forEach((q, j) => {
        const tq = tr?.quiz[j];
        out.push('- ' + (en ? 'Question: ' : 'Vraag: ') + p(tq?.[0] ?? q.q) + ' ' + (en ? 'Answer: ' : 'Antwoord: ') + p((tq?.[1] ?? q.opts)[q.a] ?? '') + '. ' + p(tq?.[2] ?? q.why));
      });
    }
  });
  out.push('');

  out.push('# ' + (en ? 'Course' : 'Cursus'));
  const w = (x: readonly [string, string]) => p(en ? x[1] : x[0]);
  for (const c of course) {
    out.push('', '## ' + w(c.title) + ' (#les-' + c.practice.lesson + ')', (en ? 'Goal: ' : 'Doel: ') + w(c.goal));
    for (const level of levels) out.push(level + ': ' + c.text[level].map(w).join(' '));
    out.push((en ? 'Practice: ' : 'Oefening: ') + w(c.practice.task) + ' ' + w(c.practice.check));
  }
  out.push('');

  out.push('# ' + (en ? 'Words (dictionary)' : 'Begrippen (woordenboek)'));
  for (const g of Object.values(content.glossary)) out.push('- ' + p(g.t) + (g.kid ? ' (' + (en ? 'in the lessons: ' : 'in de lessen: ') + p(g.kid) + ')' : '') + ': ' + p(g.s) + ' ' + p(g.x));
  out.push('');

  out.push('# ' + (en ? 'Parts and shops' : 'Onderdelen en winkels') + ' (' + (en ? 'oldest price checked ' : 'oudste prijs nagekeken ') + content.checked + ')');
  for (const part of Object.values(content.parts)) {
    const price = part.price === null ? '' : ' €' + part.price.toFixed(2);
    out.push('- ' + p(part.name) + ': ' + p(part.what) + ' ' + p(part.spec) + (part.shop ? ' (' + part.shop + price + ')' : '') + (part.note ? ' ' + p(part.note) : ''));
  }
  return out.join('\n') + '\n';
}
