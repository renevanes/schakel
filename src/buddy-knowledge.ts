/**
 * De kennis van het chatmaatje: alle tekst van de site als platte tekst, per taal.
 * De build zet hem naast de site (kennis-nl.txt en kennis-en.txt). De chatserver haalt hem daar op,
 * zodat het maatje altijd weet wat er op de gepubliceerde site staat. Zie buddy/LEESMIJ.md.
 */
import type { Content } from './content/types';
import { theory } from './content/theorie';
import { partTitles, theoryEn } from './content/en-theorie';
import { course, levels } from './content/course';

/** [[stroomrem|resistor]] wordt "stroomrem (weerstand)", HTML-tags verdwijnen en witruimte wordt één spatie. */
export function plain(text: string, content?: Content): string {
  return text
    .replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]/g, (_, label: string, id: string, plural?: string) => {
      const real = plural ?? content?.glossary[id]?.inline;
      return label + (real && real.toLowerCase() !== label.toLowerCase() ? ' (' + real + ')' : '');
    })
    .replace(/<li>/g, ' - ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

const SITE: Record<'nl' | 'en', string[]> = {
  nl: [
    'Schakel is een gratis leerplatform waarmee je snapt hoe techniek werkt, voor iedereen vanaf 8 jaar: hoe een computer rekent (van één lampje tot een eigen computer), hoe AI leert, hoe een netwerk werkt en hoe je een pc samenstelt, plus bordjes als de micro:bit, Pico en ESP32. Schakel is nog bèta.',
    'Menu onderaan: Start (#start, met Begin met een vraag: geïllustreerde vragen die direct de bijbehorende les openen), Lessen (#leren, de leerpaden: Computer bouwen #pad-computer met alle lessen per hoofdstuk, en de paden Hoe AI werkt, Programmeren, Robots, Sensoren en slim huis, Pico op het prikbord, ESP32, Pc samenstellen, Hoe apparaten werken, Netwerk en veiligheid, Beveiliging en Ruimtevaart; elke les heeft een status: bezig, klaar of echt gebouwd), Bestellen (#bestellen, de onderdelen en je bestellijst), Begrippen (#begrippen, het woordenboek) en Meer (#meer: Mijn voortgang #voortgang, Mijn bouwprofiel #account, Wat is er nieuw #nieuw, Over Schakel #over, Bouwtest #bouwtest).',
    'Een les staat op #les-<nummer>. Een les loopt in vaste fasen: Doel, Theorie, Probeer, Voorspel, Bouw, Test, Snap en Verder. Bij Doel kies je Rustig (alle uitleg) of Snel (uitleg overslaan, de vraag blijft). Een stappenstrook bovenaan laat zien waar je bent. Oefenen bij een les staat op #oefenen-<nummer>. Een theoriemodule staat op #theorie-<naam>. Het proefbord, waar je zelf vrij bouwt, staat op #proefbord.',
    'Voortgang blijft op het toestel. Met een overzetcode (Meer, Mijn voortgang) neem je je voortgang mee naar een ander toestel. De site werkt ook zonder internet en als Android-app.',
  ],
  en: [
    'Schakel is a free learning platform where you understand how technology works, for everyone aged 8 and up: how a computer calculates (from one light to your own computer), how AI learns, how a network works and how to put together a PC, plus boards like the micro:bit, Pico and ESP32. Schakel is still in beta.',
    'Menu at the bottom: Start (#start, with Start with a question: illustrated questions that open the relevant lesson), Lessons (#leren, the learning paths: Build a computer #pad-computer with all lessons per chapter, and the paths How AI works, Programming, Robots, Sensors and smart home, Pico on the board, ESP32, Build a PC, How devices work and Networks and safety; every lesson has a status: in progress, done or built for real), Order (#bestellen, the parts and your shopping list), Words (#begrippen, the dictionary) and More (#meer: My progress #voortgang, My builder profile #account, What is new #nieuw, About Schakel #over, Build test #bouwtest).',
    'A lesson lives at #les-<number>. A lesson has fixed phases: Goal, Theory, Try, Predict, Build, Test, Understand and Next. At Goal you pick Calm (all explanations) or Fast (skip the explanations, the question stays). A step strip at the top shows where you are. Practice for a lesson is at #oefenen-<number>. A theory module is at #theorie-<name>. The test board, where you build freely, is at #proefbord.',
    'Progress stays on the device. With a transfer code (More, My progress) you take your progress to another device. The site also works offline and as an Android app.',
  ],
};

/** Alle kennis in één tekst. De volgorde ligt vast, zodat de chatserver hem goedkoop kan hergebruiken (prompt caching). */
export function knowledge(content: Content, lang: 'nl' | 'en'): string {
  const p = (s: string) => plain(s, content);
  const en = lang === 'en';
  const out: string[] = ['# ' + (en ? 'About the site' : 'Over de site'), ...SITE[lang], ''];

  out.push('# ' + (en ? 'Chapters' : 'Hoofdstukken'));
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
    if (l.coach) out.push((en ? 'For parents and supervisors: ' : 'Voor ouders en begeleiders: ') + p(l.coach));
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
