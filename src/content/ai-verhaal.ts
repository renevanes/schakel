/**
 * Het verhaal van het AI-pad (keuze Rene, 13 dec 2026): drie korte kijklessen zonder spullen vooraan, net als bij Computer bouwen.
 * Wat AI om je heen doet, waar het op draait en hoe het in zeventig jaar veranderde. Proefjes in src/ai-verhaal.ts, teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';


/** De eerste les van het AI-pad. */
export const AI_START = 'ai-verhaal-overal';

/** Proefje les 1: wat raadt de AI in elk apparaat? */
export const GUESS_KINDS: Words[] = [['Wie is dit?', 'Who is this?'], ['Welk woord hoor ik?', 'Which word do I hear?'], ['Wat wil je hierna zien?', 'What do you want to see next?'], ['Welk woord past hier?', 'Which word fits here?']];
export const GUESS_CASES: { what: Words; right: number }[] = [
  { what: ['Je telefoon gaat open als hij je gezicht ziet', 'Your phone unlocks when it sees your face'], right: 0 },
  { what: ['Onder een filmpje verschijnen vanzelf ondertitels', 'Subtitles appear by themselves under a video'], right: 1 },
  { what: ['Na een filmpje staat het volgende al klaar', 'After a video the next one is already waiting'], right: 2 },
  { what: ['Een chatbot schrijft een antwoord op je vraag', 'A chatbot writes an answer to your question'], right: 3 },
];

/** Proefje les 2: een neuron met drie ingangen van gewicht 1 en drempel 2. */
export const STEM_WEIGHTS = [1, 1, 1];
export const STEM_THRESHOLD = 2;
export const stemSum = (x: boolean[]): number => x.reduce((s, on, i) => s + (on ? STEM_WEIGHTS[i] : 0), 0);
export const stemYes = (x: boolean[]): boolean => stemSum(x) >= STEM_THRESHOLD;

/** Het proefje Van schaakcomputer tot chatbot: de geschiedenis van AI op volgorde, en een vaste husseling om mee te beginnen. */
export const AI_TIJDLIJN: Words[] = [
  ['1950: Turing vraagt of een machine kan denken', '1950: Turing asks whether a machine can think'],
  ['1958: de perceptron, één neuron dat leert', '1958: the perceptron, one neuron that learns'],
  ['1997: Deep Blue wint met regels en rekenkracht', '1997: Deep Blue wins with rules and computing power'],
  ['2012: een netwerk leert foto’s herkennen', '2012: a network learns to recognise photos'],
  ['2022: een chatbot voor iedereen', '2022: a chatbot for everyone'],
];
export const AI_TIJDLIJN_START = [3, 0, 4, 2, 1];
