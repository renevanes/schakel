/**
 * Extra route AI laat programmeren in het pad Programmeren (keuze Rene, 17 dec 2026): zes kijklessen zonder spullen.
 * Je beschrijft wat je wilt, leest wat de AI maakt, test het en vindt de fout. Zelf leren programmeren is niet het doel
 * (AGENTS.md); begrijpen en controleren wel. De AI in de proefjes is nagespeeld op het scherm, zodat alles ook zonder
 * internet werkt (keuze Rene). De lessen staan ook in de routes AI van chip tot chatbot en Hoe software werkt.
 * De proefjes staan in software.ts. Teksten als [Nederlands, Engels].
 */
import { naarKijkles } from '../lessen/les.ts';
import { AI_PROGRAMMEREN } from '../lessen/maken/index.ts';
import type { PcLesson, Words } from './pc-lessen.ts';

export const AIP_CHAPTER_ID = 33;
export const AIP_CHAPTER = {
  key: String(AIP_CHAPTER_ID),
  title: ['AI laat programmeren', 'Letting AI program'] as Words,
  sub: ['Zonder spullen: beschrijven wat je wilt, lezen wat de AI maakt, testen en de fout vinden', 'Without parts: describing what you want, reading what the AI makes, testing and finding the bug'] as Words,
  icon: 'brain',
};

/* ---------- De gegevens van de proefjes ---------- */
/** Eén ronde waarin je een stukje kiest: de code tot nu toe, de keuzes, welke goed is en waarom. */
export interface AipRonde { code: Words; opts: Words[]; a: number; why: Words; kans?: number[] }

/** Wat schrijft de AI hierna? Elke keuze heeft een kans; de AI kiest het waarschijnlijkste stukje. */
export const VOORSPEL: AipRonde[] = [
  {
    code: ['def gemiddelde(cijfers):\n    totaal = sum(cijfers)\n    return totaal / ', 'def average(marks):\n    total = sum(marks)\n    return total / '],
    opts: [['len(cijfers)', 'len(marks)'], ['2', '2'], ['totaal', 'total']], a: 0, kans: [82, 6, 12],
    why: ['Dit stukje komt in heel veel programma’s voor die een gemiddelde uitrekenen. Hier klopt het waarschijnlijkste stukje ook.', 'This piece appears in a great many programs that work out an average. Here the most likely piece is also right.'],
  },
  {
    code: ['for i in range(', 'for i in range('],
    opts: [['10):', '10):'], ['len(lijst)):', 'len(list)):'], ['0):', '0):']], a: 1, kans: [30, 64, 6],
    why: ['Na range( volgt meestal de lengte van een lijst. Of dat klopt, hangt af van wat jij wilde. Dat weet de AI niet zeker.', 'After range( usually comes the length of a list. Whether that is right depends on what you wanted. The AI does not know that for sure.'],
  },
  {
    code: ['# korting vanaf 50 euro\nif bedrag ', '# discount from 50 euros\nif amount '],
    opts: [['> 50:', '> 50:'], ['>= 50:', '>= 50:'], ['< 50:', '< 50:']], a: 0, kans: [58, 37, 5],
    why: ['Het waarschijnlijkste stukje is hier fout: vanaf 50 betekent 50 of meer, dus >= 50. De AI kiest wat vaak voorkomt, niet wat klopt. Daarom test je.', 'The most likely piece is wrong here: from 50 means 50 or more, so >= 50. The AI picks what is common, not what is right. That is why you test.'],
  },
];

/** De AI kent je project niet: wat je erbij vertelt, verandert wat hij schrijft. */
export const CONTEXT: { what: Words; fixes: Words }[] = [
  { what: ['De app heeft al een functie toonMelding om meldingen te tonen.', 'The app already has a function showMessage to show messages.'], fixes: ['Nu gebruikt de AI de functie die er al is, in plaats van een eigen venstertje.', 'Now the AI uses the function that already exists, instead of its own pop-up.'] },
  { what: ['Afspraak: een melding zegt wat je moet doen, niet wat er mis is.', 'Agreement: a message says what to do, not what is wrong.'], fixes: ['Nu volgt de melding de afspraak: hij zegt wat je moet doen.', 'Now the message follows the agreement: it says what to do.'] },
  { what: ['Voorbeeld: een naam van alleen spaties telt ook als leeg.', 'Example: a name of only spaces also counts as empty.'], fixes: ['Nu haalt de AI eerst de spaties weg, want dat stond in je voorbeeld.', 'Now the AI removes the spaces first, because that was in your example.'] },
];

/** Lezen wat de AI schreef: welke betekenis hoort bij deze regel? */
export const UITLEG: AipRonde[] = [
  {
    code: ['boodschappen = []', 'shopping = []'],
    opts: [['Maak een lege lijst met de naam boodschappen', 'Make an empty list called shopping'], ['Wis alle boodschappen van internet', 'Delete all shopping from the internet'], ['Tel de boodschappen', 'Count the shopping']], a: 0,
    why: ['De haakjes [] zijn een lege lijst. Het = teken zet hem in een vakje met een naam.', 'The brackets [] are an empty list. The = sign puts it in a box with a name.'],
  },
  {
    code: ['boodschappen.append("melk")', 'shopping.append("milk")'],
    opts: [['Haal melk uit de lijst', 'Take milk out of the list'], ['Zet melk achteraan in de lijst', 'Put milk at the end of the list'], ['Kijk of melk in de lijst staat', 'Check whether milk is in the list']], a: 1,
    why: ['append is Engels voor achteraan toevoegen. Vraag de AI gerust wat een woord betekent.', 'append means add at the end. Feel free to ask the AI what a word means.'],
  },
  {
    code: ['if "melk" in boodschappen:', 'if "milk" in shopping:'],
    opts: [['Doe het volgende alleen als melk in de lijst staat', 'Do the next part only if milk is in the list'], ['Zet melk in de lijst', 'Put milk in the list'], ['Herhaal tot er melk is', 'Repeat until there is milk']], a: 0,
    why: ['if is een keuze: de regels eronder gebeuren alleen als het klopt.', 'if is a choice: the lines below only happen if it is true.'],
  },
  {
    code: ['print(len(boodschappen))', 'print(len(shopping))'],
    opts: [['Druk de lijst af op papier', 'Print the list on paper'], ['Laat zien hoeveel dingen er in de lijst staan', 'Show how many things are in the list'], ['Maak de lijst langer', 'Make the list longer']], a: 1,
    why: ['len geeft de lengte: het aantal dingen. print laat het zien op het scherm, niet op papier.', 'len gives the length: the number of things. print shows it on the screen, not on paper.'],
  },
];

/** Een regel kiezen: de code, en wat je hoort als je erop tikt. bad = hier zit het probleem. */
export interface AipRegel { code: Words; bad: boolean; why: Words }

/** Als de AI iets verzint: welke regel gebruikt iets dat niet bestaat? */
export const VERZINT: AipRegel[] = [
  { code: ['import math', 'import math'], bad: false, why: ['math hoort bij Python zelf. Dat bestaat echt.', 'math is part of Python itself. That really exists.'] },
  { code: ['zijde = 4', 'side = 4'], bad: false, why: ['Hier maakt het programma zelf een vakje. Dat kan altijd.', 'Here the program makes a box itself. That always works.'] },
  { code: ['oppervlak = math.vierkant_oppervlak(zijde)', 'area = math.square_area(side)'], bad: true, why: ['Gevonden: math heeft geen functie met die naam. Hij klinkt logisch, maar de AI heeft hem verzonnen. Het programma stopt hier met een foutmelding.', 'Found it: math has no function with that name. It sounds logical, but the AI made it up. The program stops here with an error message.'] },
  { code: ['print(oppervlak)', 'print(area)'], bad: false, why: ['print bestaat echt. Deze regel zou werken als de regel erboven klopte.', 'print really exists. This line would work if the line above were right.'] },
];

/** Een AI-assistent die zelf test: wat hij doet, en welke twee manieren hij bedenkt om de test groen te krijgen. */
export const AGENT_LOG: Words[] = [
  ['Opdracht: korting van 10 procent vanaf 50 euro. Test: bij 50 euro moet het 45 euro worden.', 'Task: 10 percent discount from 50 euros. Test: at 50 euros it must become 45 euros.'],
  ['De AI schrijft de code en voert de tests uit.', 'The AI writes the code and runs the tests.'],
  ['Test bij 50 euro: fout. Verwacht 45, gekregen 50.', 'Test at 50 euros: failed. Expected 45, got 50.'],
];
export const AGENT_KEUZES: { what: Words; good: boolean; why: Words }[] = [
  { what: ['Verander de code: > 50 wordt >= 50', 'Change the code: > 50 becomes >= 50'], good: true, why: ['Goed. De test beschrijft wat jij wilde, dus de code moet zich aanpassen. Nu slagen alle tests.', 'Right. The test describes what you wanted, so the code must change. Now all tests pass.'] },
  { what: ['Verander de test: bij 50 euro verwachten we 50', 'Change the test: at 50 euros we expect 50'], good: false, why: ['Dan wordt de test groen, maar de fout blijft. Een AI die de test aanpast in plaats van de code, verstopt de fout. Kijk dus ook naar wat hij aan de tests verandert.', 'Then the test turns green, but the bug stays. An AI that changes the test instead of the code hides the bug. So also look at what it changes in the tests.'] },
];

/** Veilig met code van een AI: drie regels zijn riskant. */
export const RISICO: AipRegel[] = [
  { code: ['wachtwoord = "Zomer2026!"', 'password = "Summer2026!"'], bad: true, why: ['Riskant: een wachtwoord in de code ziet iedereen die de code ziet. Het hoort in een apart, geheim bestand.', 'Risky: a password in the code is seen by anyone who sees the code. It belongs in a separate, secret file.'] },
  { code: ['naam = vraag("Hoe heet je?")', 'name = ask("What is your name?")'], bad: false, why: ['Iets vragen is prima. Het gaat erom wat je er daarna mee doet.', 'Asking something is fine. What matters is what you do with it next.'] },
  { code: ['databank.voer_uit("ZOEK * WAAR naam = " + naam)', 'database.run("FIND * WHERE name = " + name)'], bad: true, why: ['Riskant: wat iemand typt, wordt hier zelf een opdracht. Typt iemand stukjes opdracht als naam, dan doet de databank wat hij vraagt. Controleer invoer altijd eerst.', 'Risky: what someone types becomes an instruction itself here. If someone types bits of an instruction as their name, the database does what they ask. Always check input first.'] },
  { code: ['installeer("snel-rekenen-pro")', 'install("fast-maths-pro")'], bad: true, why: ['Riskant: een pakket dat de AI noemt, kan verzonnen zijn of van een onbekende maker komen. Kijk eerst of het echt bestaat en wie het maakt.', 'Risky: a package the AI names may be made up or come from an unknown maker. First check that it really exists and who makes it.'] },
  { code: ['print("Hallo " + naam)', 'print("Hello " + name)'], bad: false, why: ['Een naam op het scherm laten zien is niet riskant.', 'Showing a name on the screen is not risky.'] },
];


export const AIP_LESSONS: PcLesson[] = AI_PROGRAMMEREN.map(naarKijkles);
