/**
 * Tekeningen bij Wat je wel en niet in een chatbot zet (content/ai-chatbot-gegevens.ts): één per uitlegkaart.
 * viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const line = (x: number, y: number, w: number, cls = 'w fine'): string => '<path d="M' + x + ' ' + y + 'h' + w + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const bubble = (x: number, y: number, w: number, h: number): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="bubble"/>';
const laptop = (x: number, y: number): string => box(x, y, 56, 38, 'part') + box(x + 4, y + 4, 48, 30, 'screen') + '<path d="M' + (x - 6) + ' ' + (y + 42) + 'h68" class="w thick"/>';
const server = (x: number, y: number): string => [0, 1, 2].map((i) => box(x, y + i * 18, 44, 14, 'chip')).join('') + [0, 1, 2].map((i) => '<circle cx="' + (x + 36) + '" cy="' + (y + 7 + i * 18) + '" r="2" class="hot"/>').join('');
const lock = (x: number, y: number): string => '<path d="M' + (x - 7) + ' ' + y + 'v-7a7 7 0 0 1 14 0v7" class="w"/><rect x="' + (x - 10) + '" y="' + y + '" width="20" height="15" rx="3" class="lockbody"/>';
const person = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + (y - 10) + '" r="7" class="node"/><path d="M' + (x - 11) + ' ' + (y + 12) + 'a11 11 0 0 1 22 0" class="w"/>';
const strike = (x: number, y: number, w: number): string => '<path d="M' + x + ' ' + y + 'h' + w + '" class="redflag"/>';

export const CHATBOT_GEGEVENS_ART: Record<string, Art[]> = {
  'ai-wat-je-in-een-chatbot-zet': [
    [['Wat je typt, gaat over internet naar de computers van het bedrijf achter de chatbot. Daar is het weer gewone tekst.', 'What you type goes over the internet to the computers of the company behind the chatbot. There it is plain text again.'],
      laptop(14, 34) + line(24, 50, 30) + line(24, 60, 22) + arrow(80, 54, 166, 54) + lock(122, 40) +
      server(178, 28) + tx(200, 98, L('bedrijf', 'company'), 'mid tiny') + tx(122, 76, 'internet', 'mid tiny')],
    [['Bij het bedrijf wordt je tekst bewaard, soms door een mens gelezen en soms gebruikt om een nieuw model te trainen.', 'At the company your text is kept, sometimes read by a person and sometimes used to train a new model.'],
      server(14, 34) + arrow(64, 48, 100, 24) + arrow(64, 60, 100, 60) + arrow(64, 72, 100, 96) +
      box(108, 10, 30, 26, 'paper') + line(112, 18, 22) + line(112, 26, 16) + tx(146, 28, L('bewaard', 'kept'), 'tiny') +
      person(123, 62) + tx(146, 64, L('meelezer', 'reviewer'), 'tiny') +
      box(108, 86, 30, 26, 'chip') + tx(123, 103, 'AI', 'mid tiny chiptx') + tx(146, 103, L('training', 'training'), 'tiny')],
    [['Wachtwoorden, gegevens over anderen en geheime stukken van je werk zet je niet in een chatbot.', 'Passwords, data about other people and secret parts of your work do not go into a chatbot.'],
      bubble(14, 12, 132, 96) + ['••••••', L('Jan, ziek', 'Jan, ill'), L('geheim plan', 'secret plan')].map((c, i) => tx(26, 38 + i * 28, c, 'small') + strike(22, 34 + i * 28, 116)).join('') +
      arrow(152, 60, 176, 60) + tx(206, 66, '✗', 'mid bad')],
    [['Haal namen, adressen en nummers eerst weg. Het antwoord is net zo nuttig.', 'Take out names, addresses and numbers first. The answer is just as useful.'],
      bubble(10, 22, 96, 76) + tx(58, 48, L('Jan Smit', 'Jan Smit'), 'mid tiny') + tx(58, 64, L('Dorpsstraat 1', 'High Street 1'), 'mid tiny') + tx(58, 80, '06 1234 5678', 'mid tiny') +
      arrow(110, 60, 130, 60) +
      bubble(136, 22, 96, 76) + tx(184, 48, L('klant A', 'customer A'), 'mid tiny') + tx(184, 64, '…', 'mid tiny') + tx(184, 86, '✓', 'mid ok')],
  ],
};
