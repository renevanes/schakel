/**
 * Twee hoofdstukken bij Verdieping in Zelf apparaten maken (vraag van Rene, 22 dec 2026), zonder spullen:
 * Programmeertalen (welke er zijn, waarin ze verschillen en wanneer je welke kiest) en Programmeertools en de toekomst
 * (het gereedschap van nu, werken met agents en waar programmeren met AI heen gaat).
 * De cijfers en namen in de tools-lessen zijn van eind 2026 en verouderen snel: kijk ze een paar keer per jaar na.
 * De proefjes staan in software.ts. Teksten als [Nederlands, Engels].
 */
import { naarKijkles } from '../lessen/les.ts';
import { TALEN, TOOLS } from '../lessen/maken/index.ts';
import type { AipRonde } from './ai-programmeren-lessen.ts';
import type { Proef } from './pad-verhaal.ts';
import type { PcLesson, Words } from './pc-lessen.ts';

export const TAAL_CHAPTER_ID = 64;
export const TAAL_CHAPTER = {
  key: String(TAAL_CHAPTER_ID),
  title: ['Programmeertalen', 'Programming languages'] as Words,
  sub: ['Zonder spullen: welke talen er zijn, waarin ze verschillen en wanneer je welke kiest', 'Without parts: which languages there are, how they differ and when to choose which'] as Words,
  icon: 'pencil',
};
export const TOOLS_CHAPTER_ID = 65;
export const TOOLS_CHAPTER = {
  key: String(TOOLS_CHAPTER_ID),
  title: ['Programmeertools en de toekomst', 'Programming tools and the future'] as Words,
  sub: ['Zonder spullen: het gereedschap van nu, werken met AI-agents en waar het heen gaat', 'Without parts: the tools of today, working with AI agents and where it is going'] as Words,
  icon: 'tools',
};

/* ---------- De gegevens van de proefjes ---------- */
/** Hetzelfde programma (drie keer Hallo) in vijf talen. lus: de regel die herhaalt. */
export const ZELFDE: { naam: string; code: Words; lus: Words; zegt: Words }[] = [
  {
    naam: 'Python', code: ['for i in range(3):\n    print("Hallo")', 'for i in range(3):\n    print("Hello")'], lus: ['for i in range(3):', 'for i in range(3):'],
    zegt: ['Twee regels. Het inspringen laat zien wat er herhaald wordt.', 'Two lines. The indentation shows what is repeated.'],
  },
  {
    naam: 'JavaScript', code: ['for (let i = 0; i < 3; i++) {\n  console.log("Hallo");\n}', 'for (let i = 0; i < 3; i++) {\n  console.log("Hello");\n}'], lus: ['for (let i = 0; i < 3; i++)', 'for (let i = 0; i < 3; i++)'],
    zegt: ['De accolades geven aan waar de herhaling begint en stopt. Je telt zelf van 0 tot 3.', 'The braces mark where the repeat starts and stops. You count from 0 to 3 yourself.'],
  },
  {
    naam: 'Java', code: ['class Groet {\n  public static void main(String[] args) {\n    for (int i = 0; i < 3; i++) {\n      System.out.println("Hallo");\n    }\n  }\n}', 'class Greeting {\n  public static void main(String[] args) {\n    for (int i = 0; i < 3; i++) {\n      System.out.println("Hello");\n    }\n  }\n}'], lus: ['for (int i = 0; i < 3; i++)', 'for (int i = 0; i < 3; i++)'],
    zegt: ['Er staat meer omheen, omdat in Java alles in een vaste indeling past. De herhaling zelf lijkt sterk op die van JavaScript.', 'There is more around it, because in Java everything fits a fixed layout. The repeat itself looks a lot like the one in JavaScript.'],
  },
  {
    naam: 'C', code: ['#include <stdio.h>\n\nint main(void) {\n  for (int i = 0; i < 3; i++) {\n    printf("Hallo\\n");\n  }\n  return 0;\n}', '#include <stdio.h>\n\nint main(void) {\n  for (int i = 0; i < 3; i++) {\n    printf("Hello\\n");\n  }\n  return 0;\n}'], lus: ['for (int i = 0; i < 3; i++)', 'for (int i = 0; i < 3; i++)'],
    zegt: ['Bovenaan haal je zelf het hulpstuk op om tekst te laten zien. Ook zeg je zelf wanneer een nieuwe regel begint.', 'At the top you fetch the part for showing text yourself. You also say yourself when a new line starts.'],
  },
  {
    naam: 'Rust', code: ['fn main() {\n    for _ in 0..3 {\n        println!("Hallo");\n    }\n}', 'fn main() {\n    for _ in 0..3 {\n        println!("Hello");\n    }\n}'], lus: ['for _ in 0..3', 'for _ in 0..3'],
    zegt: ['Kort opgeschreven, en toch zo snel als C. Het streepje zegt: de teller zelf heb ik niet nodig.', 'Written briefly, and still as fast as C. The underscore says: I do not need the counter itself.'],
  },
];

/** Bijna dezelfde fout in drie talen. */
export const STRENG: AipRonde[] = [
  {
    code: ['# Python\nprint("5" + 3)\n\n→ ', '# Python\nprint("5" + 3)\n\n→ '],
    opts: [['8', '8'], ['53', '53'], ['Foutmelding tijdens het draaien', 'Error while running']], a: 2,
    why: ['Python begint gewoon, maar weigert bij deze regel een tekst en een getal op te tellen.', 'Python simply starts, but refuses at this line to add a text and a number.'],
  },
  {
    code: ['// JavaScript\nconsole.log("5" + 3);\n\n→ ', '// JavaScript\nconsole.log("5" + 3);\n\n→ '],
    opts: [['8', '8'], ['53', '53'], ['Foutmelding tijdens het draaien', 'Error while running']], a: 1,
    why: ['JavaScript maakt stilletjes tekst van de 3 en plakt hem erachter. Je krijgt geen waarschuwing.', 'JavaScript quietly turns the 3 into text and sticks it on the end. You get no warning.'],
  },
  {
    code: ['// TypeScript\nlet aantal: number = "5";\n\n→ ', '// TypeScript\nlet amount: number = "5";\n\n→ '],
    opts: [['Een waarschuwing vóór het starten', 'A warning before it starts'], ['Een foutmelding tijdens het draaien', 'An error while it is running'], ['Er gebeurt niets bijzonders', 'Nothing special happens']], a: 0,
    why: ['Je beloofde een getal en geeft een tekst. De controle ziet dat al voordat het programma draait.', 'You promised a number and give a text. The check sees that before the program even runs.'],
  },
];

type Spel = Extract<Proef, { soort: 'sorteer' | 'volgorde' }>;
export const TAAL_PROEVEN: Record<string, Spel> = {
  'taal-thuis': {
    soort: 'sorteer', vraag: ['Waar zie je deze taal het meest?', 'Where do you see this language most?'],
    bakken: [['Websites', 'Websites'], ['Apps op telefoons', 'Phone apps'], ['Data en AI', 'Data and AI'], ['Dicht bij de chip', 'Close to the chip']],
    items: [[['JavaScript', 'JavaScript'], 0], [['TypeScript', 'TypeScript'], 0], [['PHP', 'PHP'], 0], [['Swift', 'Swift'], 1], [['Kotlin', 'Kotlin'], 1], [['Python', 'Python'], 2], [['C', 'C'], 3], [['Rust', 'Rust'], 3]],
  },
  'taal-taak': {
    soort: 'sorteer', vraag: ['Welke taal is hiervoor bedoeld?', 'Which language is meant for this?'],
    bakken: [['HTML', 'HTML'], ['CSS', 'CSS'], ['JavaScript', 'JavaScript'], ['SQL', 'SQL'], ['De opdrachtregel', 'The command line']],
    items: [
      [['Zet een kop boven het verhaal.', 'Put a heading above the story.'], 0],
      [['Maak alle knoppen groen.', 'Make all buttons green.'], 1],
      [['Geef alle bestellingen van gisteren.', 'Give all orders from yesterday.'], 3],
      [['Reken het totaal opnieuw uit als iemand op plus tikt.', 'Work out the total again when someone taps plus.'], 2],
      [['Hernoem honderd bestanden op de server.', 'Rename a hundred files on the server.'], 4],
      [['Zeg dat hier een plaatje staat.', 'Say that there is a picture here.'], 0],
      [['Geef de tekst op een telefoon meer ruimte.', 'Give the text more space on a phone.'], 1],
    ],
  },
  'taal-kiezen': {
    soort: 'sorteer', vraag: ['Welke taal past het beste?', 'Which language fits best?'],
    bakken: [['Python', 'Python'], ['TypeScript', 'TypeScript'], ['Kotlin', 'Kotlin'], ['C', 'C']],
    items: [
      [['Een webpagina waarop je een kamer inricht.', 'A web page on which you furnish a room.'], 1],
      [['Een app voor Android die je stappen telt.', 'An app for Android that counts your steps.'], 2],
      [['Een AI trainen op foto’s van planten.', 'Training an AI on photos of plants.'], 0],
      [['De besturing van een wasmachine met weinig geheugen.', 'The control of a washing machine with little memory.'], 3],
      [['Eén keer duizend tabellen van een onderzoek samenvoegen.', 'Merging a thousand tables of a study once.'], 0],
      [['Een knop in de browser die meteen de prijs uitrekent.', 'A button in the browser that works out the price at once.'], 1],
      [['Een sensor die een jaar op een klein batterijtje loopt.', 'A sensor that runs on a small battery for a year.'], 3],
    ],
  },
};

export const TOOLS_PROEVEN: Record<string, Spel> = {
  'tool-straat': {
    soort: 'volgorde',
    stappen: [
      ['De tekst aanpassen in de editor', 'Change the text in the editor'],
      ['De tests draaien op je eigen computer', 'Run the tests on your own computer'],
      ['De wijziging inleveren als voorstel', 'Hand in the change as a proposal'],
      ['Een collega leest het voorstel na', 'A colleague reads the proposal through'],
      ['Het voorstel samenvoegen met het echte programma', 'Merge the proposal into the real program'],
      ['De nieuwe versie gaat live', 'The new version goes live'],
    ],
  },
  'tool-soort': {
    soort: 'sorteer', vraag: ['Welk gereedschap past hier?', 'Which tool fits here?'],
    bakken: [['Aanvullen', 'Completing'], ['Vragen stellen', 'Asking questions'], ['Agent', 'Agent']],
    items: [
      [['Je typt een regel en wilt alleen het einde niet zelf typen.', 'You are typing a line and just do not want to type the end yourself.'], 0],
      [['Je wilt snappen wat een onbekend stuk code doet.', 'You want to understand what an unknown piece of code does.'], 1],
      [['In veertig bestanden moet een oude functie vervangen worden, en er zijn tests.', 'An old function must be replaced in forty files, and there are tests.'], 2],
      [['Je twijfelt tussen twee talen en wilt de voor- en nadelen horen.', 'You hesitate between two languages and want to hear the pros and cons.'], 1],
      [['Je schrijft een lijstje met twaalf maanden en bent bij februari.', 'You are writing a list of twelve months and have got to February.'], 0],
      [['Een test faalt. Zoek de oorzaak, herstel hem en lever een voorstel in.', 'A test fails. Find the cause, fix it and hand in a proposal.'], 2],
      [['Je krijgt een foutmelding die je niet begrijpt.', 'You get an error message you do not understand.'], 1],
    ],
  },
  'tool-agent': {
    soort: 'volgorde',
    stappen: [
      ['Beschrijf de fout en wanneer het klaar is', 'Describe the bug and when it is done'],
      ['Laat de agent een plan maken', 'Have the agent make a plan'],
      ['Lees het plan en stuur bij', 'Read the plan and steer'],
      ['Laat de agent het maken en testen', 'Have the agent make and test it'],
      ['Lees de wijziging en probeer hem zelf', 'Read the change and try it yourself'],
      ['Keur het voorstel goed', 'Approve the proposal'],
    ],
  },
  'tool-vibe': {
    soort: 'sorteer', vraag: ['Wat is verstandig?', 'What is wise?'],
    bakken: [['Zo te gebruiken', 'Use as is'], ['Eerst nakijken', 'Check first']],
    items: [
      [['Een spelletje voor één verjaardag, zonder accounts.', 'A game for one birthday, without accounts.'], 0],
      [['Een webwinkel waarin klanten betalen.', 'A web shop in which customers pay.'], 1],
      [['Een omrekenaar voor recepten op je eigen telefoon.', 'A converter for recipes on your own phone.'], 0],
      [['Een ledenlijst van de club, met adressen en telefoonnummers.', 'A member list of the club, with addresses and phone numbers.'], 1],
      [['Een schets om je collega te laten zien wat je bedoelt.', 'A sketch to show your colleague what you mean.'], 0],
      [['Een app die uitrekent hoeveel van een medicijn iemand nodig heeft.', 'An app that works out how much of a medicine someone needs.'], 1],
    ],
  },
  'tool-toekomst': {
    soort: 'sorteer', vraag: ['Gemeten of verwacht?', 'Measured or expected?'],
    bakken: [['Gemeten', 'Measured'], ['Verwacht', 'Expected']],
    items: [
      [['In september 2026 begon meer dan 40 procent van de voorstellen op GitHub met werk van een agent.', 'In September 2026 more than 40 per cent of proposals on GitHub started with work by an agent.'], 0],
      [['Over vijf jaar schrijft niemand nog zelf code.', 'In five years nobody will write code themselves any more.'], 1],
      [['In een onderzoek uit 2025 waren ervaren programmeurs met AI 19 procent langer bezig.', 'In a study from 2025 experienced programmers took 19 per cent longer with AI.'], 0],
      [['De beschrijving wordt belangrijker dan de code.', 'The description becomes more important than the code.'], 1],
      [['Eind 2026 lukte een klus van ongeveer veertig uur in de helft van de pogingen.', 'At the end of 2026 a job of about forty hours succeeded in half of the attempts.'], 0],
      [['Iedere vereniging maakt straks haar eigen app.', 'Soon every club will make its own app.'], 1],
      [['Agents worden goedkoper en maken bijna geen fouten meer.', 'Agents get cheaper and hardly make mistakes any more.'], 1],
    ],
  },
  'tool-vak': {
    soort: 'sorteer', vraag: ['Wie doet dit?', 'Who does this?'],
    bakken: [['AI bereidt voor', 'AI prepares'], ['Mens beslist', 'Person decides']],
    items: [
      [['Een eerste versie van het scherm met afspraken maken.', 'Making a first version of the appointments screen.'], 0],
      [['Kiezen welke gegevens van patiënten je bewaart.', 'Choosing which patient data you keep.'], 1],
      [['Tests schrijven voor datums die niet bestaan.', 'Writing tests for dates that do not exist.'], 0],
      [['Beslissen of de app veilig genoeg is om te starten.', 'Deciding whether the app is safe enough to launch.'], 1],
      [['Oude code uitleggen in gewone woorden.', 'Explaining old code in plain words.'], 0],
      [['Met de huisarts bespreken wat echt nodig is.', 'Discussing with the family doctor what is really needed.'], 1],
      [['Verantwoording afleggen als er iets misgaat.', 'Answering for it when something goes wrong.'], 1],
    ],
  },
};

export const TAAL_LESSONS: PcLesson[] = TALEN.map(naarKijkles);
export const TOOLS_LESSONS: PcLesson[] = TOOLS.map(naarKijkles);
