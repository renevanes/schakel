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
  /* Kern: AI om je heen */
  'ai-een-chatbot-die-eerst-nadenkt': [
    ['Een denkmodel schrijft eerst tussenstappen op voordat het antwoordt.', 'A reasoning model first writes down intermediate steps before it answers.'],
    ['Het leert dat door te oefenen op opgaven die een computer kan nakijken.', 'It learns this by practising on problems a computer can check.'],
    ['Nadenken helpt bij sommen en puzzels, niet bij feiten die het nooit las.', 'Thinking helps with sums and puzzles, not with facts it never read.'],
  ],
  'ai-wat-er-om-een-assistent-heen-zit': [
    ['Een assistent is een taalmodel in een harnas van gewone software.', 'An assistant is a language model in a harness of ordinary software.'],
    ['Afspraken in een tekstbestand en een tafel die vol raakt, regelt het harnas.', 'Agreements in a text file and a table that fills up are handled by the harness.'],
    ['Met MCP sluit je diensten aan, en versturen of wissen vraagt jouw ja.', 'With MCP you connect services, and sending or deleting asks for your yes.'],
  ],
  /* Modellen die zien en horen */
  'ai-vak-zien-een-taalmodel-dat-kijkt': [
    ['Een beeldnetwerk maakt van tegeltjes woordstukjes voor het taalmodel.', 'An image network turns tiles into tokens for the language model.'],
    ['Een klein vertaalstuk koppelt een los getraind beeldnetwerk aan taal.', 'A small translator connects a separately trained image network to language.'],
    ['Een foto kost honderden tot duizenden woordstukjes.', 'A photo costs hundreds to thousands of tokens.'],
  ],
  'ai-vak-zien-lezen-wat-er-staat': [
    ['Een model dat kijkt, leest tekst, tabellen en schermen in één keer.', 'A model that looks reads text, tables and screens in one go.'],
    ['Handschrift en oude teksten lukken steeds beter, maar niet foutloos.', 'Handwriting and old texts work better and better, but not flawlessly.'],
    ['Dek persoonlijke gegevens af voordat je een foto deelt.', 'Cover personal data before you share a photo.'],
  ],
  'ai-vak-zien-praten-met-je-stem': [
    ['Een spraakassistent zet vaak drie modellen achter elkaar.', 'A voice assistant often puts three models in a row.'],
    ['Eén model dat hoort en spreekt, is sneller en hoort ook hoe je iets zegt.', 'One model that hears and speaks is faster and also hears how you say something.'],
    ['Een nagedane stem is overtuigend, dus spreek een controlewoord af.', 'An imitated voice is convincing, so agree on a check word.'],
  ],
  'ai-vak-zien-filmpjes-begrijpen': [
    ['Een model bekijkt maar een paar beelden per seconde uit een film.', 'A model only looks at a few frames per second from a film.'],
    ['Wat snel gebeurt tussen twee beelden, mist het.', 'What happens fast between two frames, it misses.'],
    ['Met geluid erbij kan het een lange film samenvatten.', 'With sound added it can summarise a long film.'],
  ],
  'ai-vak-zien-waar-kijken-misgaat': [
    ['Tellen, links en rechts en kleine details gaan vaak mis.', 'Counting, left and right and small details often go wrong.'],
    ['Een model vult soms aan wat er meestal staat.', 'A model sometimes fills in what is usually there.'],
    ['Laat het aanwijzen waar het iets ziet en kijk zelf na.', 'Let it point out where it sees something and check it yourself.'],
  ],
  /* Kleine modellen op je telefoon */
  'ai-vak-klein-waarom-op-je-telefoon': [
    ['Een model op je telefoon houdt je gegevens op je toestel.', 'A model on your phone keeps your data on your device.'],
    ['Het werkt zonder internet, meteen en zonder kosten per vraag.', 'It works without internet, at once and without cost per question.'],
    ['Het is wel veel kleiner, dus het kan minder.', 'It is much smaller though, so it can do less.'],
  ],
  'ai-vak-klein-past-het-in-je-telefoon': [
    ['Een model deelt het geheugen met het systeem en je apps.', 'A model shares the memory with the system and your apps.'],
    ['De snelheid van het geheugen bepaalt hoe snel de tekst komt.', 'The speed of the memory decides how fast the text comes.'],
    ['Minder bits en een grote leraar maken een klein model goed.', 'Fewer bits and a large teacher make a small model good.'],
  ],
  'ai-vak-klein-een-rekenblok-voor-ai': [
    ['Een AI-rekenblok heeft een raster van kleine rekenaars.', 'An AI block has a grid of small calculators.'],
    ['Het opgegeven aantal bewerkingen is een plafond.', 'The stated number of operations is a ceiling.'],
    ['Wat het rekenblok niet kent, valt terug op de processor.', 'What the block does not know falls back to the processor.'],
  ],
  'ai-vak-klein-accu-en-warmte': [
    ['Elk woordstukje kost stroom uit je accu.', 'Every token costs power from your battery.'],
    ['Een warme chip gaat vanzelf langzamer rekenen.', 'A warm chip automatically computes more slowly.'],
    ['Zware taken wachten op de lader, een piepklein model luistert altijd.', 'Heavy tasks wait for the charger, a tiny model always listens.'],
  ],
  'ai-vak-klein-telefoon-en-rekencentrum-samen': [
    ['Een vraag gaat eerst naar het kleine model, en pas als het moet naar buiten.', 'A question first goes to the small model, and only out if it must.'],
    ['Een goed ontwerp stuurt alleen mee wat nodig is.', 'A good design only sends along what is needed.'],
    ['Eén basismodel krijgt per taak een klein aanpasstukje.', 'One base model gets a small adapter per task.'],
  ],
};
