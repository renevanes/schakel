/** De kernpunten van Onder de motorkap, delen Nadenken voor je antwoordt (17-12) en Een agent en zijn harnas (17-13). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const AI_DENKEN_KERNPUNTEN: Record<string, Point[]> = {
  'ai-vak-denken-hardop-rekenen': [
    ['Een taalmodel rekent voor elk woordstukje ongeveer even lang.', 'A language model computes about equally long for every token.'],
    ['Tussenstappen geven meer rekenwerk en een kladblok om terug te lezen.', 'Intermediate steps give more computation and a scratchpad to read back.'],
    ['Nadenken helpt bij sommen, code en puzzels, nauwelijks bij bekende feiten.', 'Thinking helps with sums, code and puzzles, hardly with known facts.'],
  ],
  'ai-vak-denken-een-denkmodel-trainen': [
    ['Een denkmodel krijgt een beloning voor een eindantwoord dat je automatisch kunt nakijken.', 'A reasoning model gets a reward for a final answer you can check automatically.'],
    ['Langer denken en zichzelf controleren ontstaan vanzelf, omdat ze de beloning opleveren.', 'Thinking longer and checking itself arise by themselves, because they earn the reward.'],
    ['Het werkt alleen met een sterk taalmodel als start.', 'It only works with a strong language model as a start.'],
  ],
  'ai-vak-denken-langer-nadenken': [
    ['Meer rekenwerk bij het antwoorden is een tweede knop naast een groter model.', 'More computation while answering is a second knob besides a larger model.'],
    ['Een denkbudget kost tijd en geld, want gedachten zijn ook woordstukjes.', 'A thinking budget costs time and money, because thoughts are tokens too.'],
    ['Vaker proberen en stemmen of nakijken haalt toevallige fouten weg.', 'Trying more often and voting or checking removes random mistakes.'],
  ],
  'ai-vak-denken-klopt-wat-het-denkt': [
    ['Meelezen in het kladblok kan een plan betrappen dat niet deugt.', 'Reading along in the scratchpad can catch a plan that is not right.'],
    ['De gedachtegang noemt niet altijd de echte reden voor het antwoord.', 'The chain of thought does not always name the real reason for the answer.'],
    ['Een overtuigende redenering bewijst niet dat het antwoord klopt.', 'A convincing line of reasoning does not prove the answer is right.'],
  ],
  'ai-vak-denken-waar-denken-tekortschiet': [
    ['Nadenken geeft geen feiten die het model nooit las.', 'Thinking gives no facts the model never read.'],
    ['Woordstukjes maken letters tellen lastig; uitschrijven helpt.', 'Tokens make counting letters hard; writing it out helps.'],
    ['Kies lang nadenken alleen voor vragen met veel stappen.', 'Choose long thinking only for questions with many steps.'],
  ],
  'ai-vak-harnas-model-en-harnas': [
    ['Het harnas is de software om het model: lus, gereedschap, context, regels en logboek.', 'The harness is the software around the model: loop, tools, context, rules and log.'],
    ['Hetzelfde model presteert in een ander harnas heel anders.', 'The same model performs very differently in another harness.'],
    ['Goed gereedschap geeft korte, duidelijke uitkomsten.', 'Good tools give short, clear results.'],
  ],
  'ai-vak-harnas-een-vol-contextvenster': [
    ['Een agent ziet alleen wat in zijn venster staat, en te vol werkt slechter.', 'An agent only sees what is in its window, and too full works worse.'],
    ['Het harnas vat oude stappen samen als het venster vol raakt.', 'The harness summarises old steps when the window fills up.'],
    ['Aantekeningen in bestanden en pas opzoeken wat nodig is, houden het venster klein.', 'Notes in files and looking up only what is needed keep the window small.'],
  ],
  'ai-vak-harnas-instructies-en-geheugen': [
    ['Afspraken over een project staan in een instructiebestand dat elke sessie meegaat.', 'Agreements about a project are in an instruction file that goes along every session.'],
    ['Geheugen is tekst die het harnas bewaart en later terugzet, niet leren in de gewichten.', 'Memory is text the harness stores and puts back later, not learning in the weights.'],
    ['Tekst uit hulpmiddelen is gegevens, geen opdracht.', 'Text from tools is data, not an instruction.'],
  ],
  'ai-vak-harnas-een-stekker-voor-gereedschap': [
    ['MCP is een open standaard om gereedschap aan elke assistent te koppelen.', 'MCP is an open standard to connect tools to any assistant.'],
    ['Een dienst draait een server, de assistent is de client.', 'A service runs a server, the assistant is the client.'],
    ['Voeg alleen servers toe die je vertrouwt, met zo min mogelijk rechten.', 'Only add servers you trust, with as few rights as possible.'],
  ],
  'ai-vak-harnas-veilig-laten-werken': [
    ['Een zandbak schermt bestanden en netwerk af.', 'A sandbox shields files and network.'],
    ['Wat echt nooit mag, zet je in een haak: code die altijd wordt uitgevoerd.', 'What is really never allowed, you put in a hook: code that always runs.'],
    ['Wat niet terug kan, keurt een mens eerst goed.', 'What cannot be undone, a person approves first.'],
  ],
  'ai-vak-harnas-agents-die-samenwerken': [
    ['Een hulpagent leest in een eigen venster en geeft alleen een samenvatting terug.', 'A helper agent reads in its own window and only gives a summary back.'],
    ['Agents tegelijk laten werken is sneller, maar kost veel meer woordstukjes.', 'Letting agents work at the same time is faster, but costs many more tokens.'],
    ['Lange klussen lukken met een takenlijst, tests per stap en aantekeningen.', 'Long jobs succeed with a task list, tests per step and notes.'],
  ],
};
