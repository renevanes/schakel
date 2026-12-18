import { START_QUESTIONS, type StartQuestion } from './content/startvragen';
import type { Content } from './content/types';
import { lang, t } from './i18n';
import { icon } from './icons';
import { questionSeries } from './question-series';
import { questionArt } from './start-art';

/** Eén vraag als kaart: tekening, onderwerp, vraag en hoeveel lessen erbij horen. */
export function questionCard(content: Content, question: StartQuestion): string {
  const language = lang === 'en' ? 1 : 0;
  const { items, path, min, max, href } = questionSeries(content, question);
  return `<a class="start-q pad-${path.key}" href="${href}">
      <span class="sq-picture">${questionArt(question.art)}</span>
      <span class="sq-copy">
        <small>${question.topic[language]}</small><b>${question.q[language]}</b>
        <span class="sq-foot"><span>${items.length}${t(' lessen')} · ${min}–${max}${t(' min')}</span>${icon('next', 'ic sq-go')}</span>
      </span></a>`;
}

/** Alle vragen als raster: op Alle vragen en, per onderwerp, op het onderwerpscherm. */
export function startQuestions(content: Content): string {
  return `<ul class="sq-grid">${START_QUESTIONS.map((question) => '<li>' + questionCard(content, question) + '</li>').join('')}</ul>`;
}
