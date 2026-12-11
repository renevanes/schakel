import './lesson-actions.css';
import { icon } from './icons';
import { t } from './i18n';

const escapeText = (value: string): string => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** De bestemming mag afbreken; het korte werkwoord op de knop hoeft dat niet. */
export function lessonDestination(title: string, context = ''): string {
  return '<p class="lesson-destination"><span id="next-destination"><span>' + t('Volgende les') + '</span><strong>' + escapeText(title) + '</strong></span>' +
    (context ? '<span class="lesson-destination-context">' + escapeText(context) + '</span>' : '') + '</p>';
}

export function lessonActions(next: { href: string; title: string }, verb: string, secondary?: { href: string; label: string }, context = ''): string {
  return '<div class="lesson-action-group">' + lessonDestination(next.title, context) + '<div class="lesson-actions"><a class="btn primary" aria-describedby="next-destination" href="' + escapeText(next.href) + '">' + icon('play') + escapeText(verb) + '</a>' +
    (secondary ? '<a class="lesson-action-secondary" href="' + escapeText(secondary.href) + '">' + escapeText(secondary.label) + '</a>' : '') + '</div></div>';
}
