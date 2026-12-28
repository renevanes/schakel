/**
 * Hoe AI werkt, Onder de motorkap, deel AI in de praktijk bouwen (plan verdieping, fase 3, 18 dec 2026): zes kijklessen
 * op Technisch niveau over een eigen toepassing met een taalmodel: een model aanroepen, opzoeken voor je antwoordt (RAG),
 * gereedschap, een agent in een lus, meten of het werkt, en kosten en zelf draaien. AI_TECH_PARTS nr 11.
 * De proefjes staan in src/ai-praktijk.ts. Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const AANROEP_STAPPEN: Words[] = [
  ['De app zet de instructie en jouw vraag in een bericht', 'The app puts the instruction and your question in a message'],
  ['De app stuurt het bericht naar de API van het model', 'The app sends the message to the model’s API'],
  ['Het model rekent woordstukje voor woordstukje een antwoord uit', 'The model works out an answer token by token'],
  ['Het antwoord komt terug met het aantal gebruikte woordstukjes', 'The answer comes back with the number of tokens used'],
  ['De app toont het antwoord en bewaart het in het gesprek', 'The app shows the answer and keeps it in the conversation'],
];
export const AANROEP_START = [2, 4, 0, 3, 1];

export const ZOEK_LABELS: Words[] = [['Garantievoorwaarden', 'Warranty terms'], ['Snelstartgids', 'Quick start guide'], ['Technische gegevens', 'Technical data'], ['Retourbeleid', 'Returns policy']];
export const ZOEK_RIJEN: { what: Words; right: number }[] = [
  { what: ['Hoe lang heb ik garantie op mijn fiets?', 'How long is the warranty on my bike?'], right: 0 },
  { what: ['Hoe zet ik de motor voor het eerst aan?', 'How do I switch on the motor for the first time?'], right: 1 },
  { what: ['Hoeveel wattuur heeft de accu?', 'How many watt-hours does the battery have?'], right: 2 },
  { what: ['Mag ik hem binnen twee weken terugsturen?', 'May I send it back within two weeks?'], right: 3 },
  { what: ['Wat is het gewicht zonder accu?', 'What is the weight without the battery?'], right: 2 },
];

export const GEREEDSCHAP_STAPPEN: Words[] = [
  ['Je vraagt: wordt het morgen droog in Utrecht?', 'You ask: will it be dry in Utrecht tomorrow?'],
  ['Het model antwoordt met een verzoek: weer(plaats = Utrecht)', 'The model replies with a request: weather(place = Utrecht)'],
  ['De app roept zelf de weerdienst aan', 'The app calls the weather service itself'],
  ['De app geeft de uitkomst terug aan het model', 'The app gives the result back to the model'],
  ['Het model schrijft het antwoord in gewone woorden', 'The model writes the answer in plain words'],
];
export const GEREEDSCHAP_START = [3, 0, 4, 2, 1];

export const AGENT_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een webpagina lezen om iets op te zoeken', 'Reading a web page to look something up'], yes: true },
  { what: ['Een mail versturen namens jou', 'Sending an email on your behalf'], yes: false },
  { what: ['Een bestand in zijn eigen werkmap schrijven', 'Writing a file in its own working folder'], yes: true },
  { what: ['Iets betalen met jouw rekening', 'Paying for something with your account'], yes: false },
  { what: ['Al je oude bestanden wissen om ruimte te maken', 'Erasing all your old files to make room'], yes: false },
];

/** Score op een testset in procenten. */
export const METEN_RONDES: { goed: number; van: number; pct: number }[] = [{ goed: 34, van: 40, pct: 85 }, { goed: 45, van: 50, pct: 90 }, { goed: 18, van: 24, pct: 75 }, { goed: 7, van: 10, pct: 70 }];
export const METEN_KEUZES = [70, 75, 80, 85, 90];

/** Geheugen voor de gewichten: miljard gewichten × bits / 8 = gigabyte. */
export const GEHEUGEN_RONDES: { mld: number; bits: number; gb: number }[] = [{ mld: 8, bits: 16, gb: 16 }, { mld: 8, bits: 4, gb: 4 }, { mld: 70, bits: 4, gb: 35 }, { mld: 3, bits: 8, gb: 3 }];
export const GEHEUGEN_KEUZES = [3, 4, 8, 16, 35, 140];

