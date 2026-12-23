/**
 * Samen maken (#samen): de uitdaging van de maand, alle uitdagingen en de galerij (niet in een pakket, zie pakket.ts).
 * Delen gaat met een link of QR-code waar alles in zit. Met een Schakel-account stuur je een project in voor de galerij (galerij.ts).
 */
import { encodeProgram } from './code-core';
import { loadGallery } from './galerij';
import { goalsSection } from './bouwopdrachten-view';
import { accountsOn } from './schakel-account';
import { GALLERY } from './content/galerij';
import { ROBOT_WORLDS } from './content/robot-lessen';
import { CHALLENGES, challengeOfMonth, challengeSlug, type ChallengeDef } from './content/uitdagingen';
import { icon } from './icons';
import { ZONDER_DIENSTEN } from './pakket';
import { lang, t } from './i18n';
import { store, view } from './shared';

const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];
const MONTHS = (): string[] => lang === 'en'
  ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  : ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const kind = (c: ChallengeDef): string => (c.world ? t('Robotauto') : t('Bordje'));
const done = (c: ChallengeDef): boolean => !!store.done[challengeSlug(c)];

/** Op Start nodigt de maandkaart iedereen uit. Het resultaat staat bij Lessen en Samen maken. */
export function monthCard(page: 'start' | 'leren' | 'samen'): string {
  const c = challengeOfMonth(), completed = page !== 'start' && done(c);
  return '<section class="card stack month-card"><p class="eyebrow">' + t('Uitdaging van ') + MONTHS()[c.month] + '</p><h2>' + w(c.title) + '</h2><p>' + w(c.goal) + '</p>' +
    '<div class="row"><a class="btn primary" href="#uitdaging-' + c.key + '">' + icon('play') + (completed ? t('Nog een keer') : t('Doe mee')) + '</a><a class="btn" href="#samen">' + icon('list') + t('Samen maken') + '</a>' + (completed ? '<span class="pill ok">' + t('Gehaald') + '</span>' : '') + '</div></section>';
}

export function renderSamen(): void {
  const now = challengeOfMonth(), others = CHALLENGES.filter((c) => c !== now).sort((a, b) => ((a.month - now.month + 12) % 12) - ((b.month - now.month + 12) % 12));
  const doneCount = CHALLENGES.filter(done).length;
  const link = (g: (typeof GALLERY)[number]) => g.world ? '#robot-deel-' + g.world + '-' + encodeProgram(g.program) : '#code-deel-' + encodeProgram(g.program);
  view.innerHTML = '<a class="back" href="#leren">' + t('← Lessen') + '</a><section class="stack"><h1>' + t('Samen maken') + '</h1><p class="lead">' + t('Doe mee met de uitdaging van de maand, probeer wat anderen maakten en deel je eigen programma. Je hebt geen account nodig: wat je deelt zit helemaal in de link.') + '</p></section>' +
    monthCard('samen') +
    '<a class="level-row" href="#groep">' + icon('list') + '<span><b>' + t('Leren in een groep') + '</b> · ' + t('voor een club of gezin, zonder accounts') + '</span><span class="level-change">' + t('Open') + '</span></a>' +
    '<section class="stack"><h2>' + t('Alle uitdagingen') + '</h2><p class="note">' + doneCount + t(' van ') + CHALLENGES.length + t(' gehaald. Elke maand komt er één bij in de schijnwerpers, maar je kunt ze altijd allemaal doen.') + '</p><ul class="path">' +
    others.map((c) => '<li><a href="#uitdaging-' + c.key + '" class="' + (done(c) ? 'done' : '') + '"><span class="n">' + (done(c) ? '✓' : MONTHS()[c.month].slice(0, 3)) + '</span><span><b>' + w(c.title) + '</b><small>' + kind(c) + ' · ' + w(c.goal) + '</small></span></a></li>').join('') + '</ul></section>' +
    goalsSection() +
    (ZONDER_DIENSTEN ? '' : '<section class="stack"><h2>' + t('Galerij') + '</h2><p class="note" data-gallery-intro>' + t('Programma’s om te proberen en van te leren. Open er een, kijk hoe de blokken werken en maak er je eigen versie van.') + '</p><ul class="gallery" id="gallery-list">' +
    GALLERY.map((g) => '<li class="card stack"><p class="eyebrow">' + (g.world ? t('Robotauto') + ' · ' + w(ROBOT_WORLDS.find((x) => x.key === g.world)!.name) : t('Bordje')) + '</p><h3>' + w(g.title) + '</h3><p>' + w(g.about) + '</p><p class="note">' + t('Gemaakt door ') + g.by + '</p><div class="row"><a class="btn" href="' + link(g) + '">' + icon('play') + t('Probeer het') + '</a></div></li>').join('') + '</ul></section>' +
    (accountsOn
      ? '<section class="card stack"><h2>' + t('Jouw project in de galerij?') + '</h2><ol class="plain"><li>' + t('Maak een schakeling op het proefbord, een programma in het programmeerlab of het robotlab, of een model in het Modellenlab.') + '</li><li>' + t('Kies Deel en daarna Stuur naar de galerij. Je hebt een Schakel-account nodig; alleen je bijnaam staat erbij.') + '</li><li>' + t('Wie het account beheert, keurt het goed en Schakel kijkt het na. Daarna kan iedereen het proberen, een ster geven en laten weten dat het nagebouwd is.') + '</li></ol>' +
        '<div class="row"><a class="btn" href="#proefbord">' + icon('grid') + t('Proefbord') + '</a><a class="btn" href="#code">' + icon('pencil') + t('Programmeerlab') + '</a><a class="btn" href="#modellenlab/galerij">' + icon('chip') + t('Modellenlab') + '</a><a class="btn" href="#account">' + icon('user') + t('Mijn inzendingen') + '</a></div></section>'
      : '<section class="card stack"><h2>' + t('Jouw project in de galerij?') + '</h2><ol class="plain"><li>' + t('Maak je programma in het programmeerlab of het robotlab.') + '</li><li>' + t('Kies Deel je programma en kopieer de link.') + '</li><li>' + t('Vraag een volwassene om de link in te sturen met het formulier hieronder. Kies samen een bijnaam: zet nooit je echte naam erbij.') + '</li></ol>' +
        '<p class="note">' + t('Schakel kijkt elk ingestuurd project na voordat het in de galerij komt.') + '</p><div class="row"><a class="btn" href="https://github.com/renevanes/schakel/issues/new?template=galerij.yml" rel="noopener">' + icon('share') + t('Stuur een project in') + '</a><a class="btn" href="#code">' + icon('pencil') + t('Programmeerlab') + '</a><a class="btn" href="#robotlab">' + icon('pencil') + t('Robotlab') + '</a></div></section>'));
  if (!ZONDER_DIENSTEN) loadGallery(view.querySelector<HTMLElement>('#gallery-list')!);
}
