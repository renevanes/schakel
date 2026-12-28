/**
 * Hoe AI werkt, Onder de motorkap, deel Een agent en zijn harnas (Rene, 19 dec 2026): zes kijklessen op Technisch niveau
 * over de software om een AI-agent heen: model en harnas, een vol contextvenster, instructies en geheugen, één stekker
 * voor gereedschap (MCP), veilig laten werken en agents die samenwerken. AI_TECH_PARTS nr 13. Proefjes in src/ai-denken.ts.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const HARNAS_LABELS: Words[] = [['Het model', 'The model'], ['De lus', 'The loop'], ['Gereedschap', 'Tools'], ['Toestemming', 'Permission']];
export const HARNAS_RIJEN: { what: Words; right: number }[] = [
  { what: ['Kiest welke stap nu het slimst is', 'Chooses which step is smartest now'], right: 0 },
  { what: ['Stuurt het gesprek na elke stap opnieuw', 'Sends the conversation again after every step'], right: 1 },
  { what: ['Leest een bestand en geeft de regels terug', 'Reads a file and gives the lines back'], right: 2 },
  { what: ['Vraagt jou of een mail weg mag', 'Asks you whether an email may go out'], right: 3 },
  { what: ['Schrijft het antwoord in gewone woorden', 'Writes the answer in plain words'], right: 0 },
];

/** Hoe vol is het contextvenster, in procenten. */
export const VENSTER_RONDES: { in: number; van: number; pct: number }[] = [
  { in: 150000, van: 200000, pct: 75 },
  { in: 50000, van: 200000, pct: 25 },
  { in: 180000, van: 200000, pct: 90 },
  { in: 100000, van: 1000000, pct: 10 },
];
export const VENSTER_KEUZES = [10, 25, 50, 75, 90];

export const GEHEUGEN_LABELS: Words[] = [['Instructiebestand', 'Instruction file'], ['Geheugen', 'Memory'], ['Vaardigheid', 'Skill'], ['Het gesprek', 'The conversation']];
export const GEHEUGEN_RIJEN: { what: Words; right: number }[] = [
  { what: ['Draai altijd de tests voor je een wijziging inlevert.', 'Always run the tests before you hand in a change.'], right: 0 },
  { what: ['Deze gebruiker wil liefst korte antwoorden.', 'This user prefers short answers.'], right: 1 },
  { what: ['Zo maak je een rekenblad met grafieken.', 'This is how you make a spreadsheet with charts.'], right: 2 },
  { what: ['Maak nu de knop op de startpagina groter.', 'Now make the button on the start page bigger.'], right: 3 },
  { what: ['In dit project staan alle teksten eerst in het Nederlands.', 'In this project all texts are in Dutch first.'], right: 0 },
];

export const STEKKER_STAPPEN: Words[] = [
  ['Je voegt de agendaserver toe aan je assistent', 'You add the calendar server to your assistant'],
  ['De assistent vraagt de server welke hulpmiddelen hij heeft', 'The assistant asks the server which tools it has'],
  ['Het model kiest het hulpmiddel afspraken opzoeken', 'The model chooses the tool look up appointments'],
  ['De assistent stuurt het verzoek door naar de server', 'The assistant passes the request on to the server'],
  ['De server geeft je afspraken van morgen terug', 'The server gives back your appointments for tomorrow'],
];
export const STEKKER_START = [3, 0, 4, 2, 1];

export const VEILIG_LABELS: Words[] = [['Zandbak', 'Sandbox'], ['Toestemming', 'Permission'], ['Haak', 'Hook'], ['Terugdraaien', 'Rolling back']];
export const VEILIG_RIJEN: { what: Words; right: number }[] = [
  { what: ['De agent mag niet bij je eigen documenten komen', 'The agent may not get to your own documents'], right: 0 },
  { what: ['Je wilt eerst ja zeggen voor er iets naar internet gaat', 'You want to say yes first before anything goes to the internet'], right: 1 },
  { what: ['Na elke wijziging moet de code vanzelf netjes worden gemaakt', 'After every change the code must be tidied up automatically'], right: 2 },
  { what: ['Een wijziging van gisteren blijkt fout en moet eruit', 'A change from yesterday turns out wrong and has to go'], right: 3 },
  { what: ['Een opdracht met een wachtwoord erin moet altijd worden tegengehouden', 'A command with a password in it must always be stopped'], right: 2 },
];

export const SAMEN_STAPPEN: Words[] = [
  ['De hoofdagent knipt de vraag in vijf deelvragen', 'The main agent cuts the question into five sub-questions'],
  ['Vijf hulpagenten zoeken tegelijk elk één deelvraag uit', 'Five helper agents each look into one sub-question at the same time'],
  ['Elke hulpagent stuurt een korte samenvatting terug', 'Every helper agent sends back a short summary'],
  ['De hoofdagent voegt de samenvattingen samen tot een verslag', 'The main agent combines the summaries into a report'],
  ['Een nakijkagent controleert het verslag met een frisse blik', 'A checking agent checks the report with fresh eyes'],
];
export const SAMEN_START = [2, 4, 0, 3, 1];

