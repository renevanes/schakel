/**
 * Laadt de extra lesvragen (content/lesson-questions*.ts) pas als een les ze nodig heeft.
 * Start, Lessen en de padpagina's tonen geen vragen; een bouwles, kijkles, theorie- of programmeerles wacht
 * op loadVragen() via loadBouw() en loadKijk().
 */
import type { BilingualQuestion } from './question-core.ts';

type Bank = Readonly<Record<string, readonly BilingualQuestion[]>>;
let banken: Bank[] = [], laden: Promise<void> | undefined;
/** De geladen vragenbanken; leeg zolang loadVragen() nog niet klaar is. */
export const vragenBanken = (): readonly Bank[] => banken;
/** Laadt de vragen één keer. */
export const loadVragen = (): Promise<void> => (laden ??= Promise.all([import('./content/lesson-questions.ts'), import('./content/lesson-questions-extra.ts')])
  .then(([a, b]) => { banken = [a.lessonQuestions, b.extraLessonQuestions]; }));
