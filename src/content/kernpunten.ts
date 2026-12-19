/**
 * De kernpunten van elke les: wat je na de les weet, in drie korte zinnen (Nederlands, Engels).
 * Ze staan op het Klaar-scherm onder Dit weet je nu (src/klaar.ts). Schrijf over de inhoud, niet over de les zelf.
 * tests/klaar.test.ts keurt een les zonder drie kernpunten af.
 */
import { BEV_KERNPUNTEN } from './beveiliging/kernpunten';
import { WEB_KERNPUNTEN } from './web-kernpunten';
import { RUIMTE_KERNPUNTEN } from './ruimtevaart-kernpunten';
import { RUIMTE_LESSEN } from '../lessen/ruimtevaart';
import { PCB_LESSEN } from '../lessen/pc-samenstellen';
import { NET_LESSEN } from '../lessen/netwerk';
import { BEV_LESSEN, VEILIG_LESSEN } from '../lessen/beveiliging';
import { APP_LESSEN } from '../lessen/apparaten';
import { AI_LESSEN, AI_TECH_LESSEN } from '../lessen/ai';
import { DIEP_LESSEN, GESCHIEDENIS_LESSEN, IDEEEN_LESSEN, PC_LESSEN, REKEN_LESSEN, SOFTWARE_LESSEN, TOEKOMST_LESSEN, VAK_LESSEN, VERHAAL_LESSEN } from '../lessen/computer';
import { kernVan } from '../lessen/les';
import { MAAK_KERNPUNTEN } from './maken-uitleg-kernpunten';
import { MAAK_BINNEN_KERNPUNTEN } from './maken-binnen-kernpunten';

export type Point = [nl: string, en: string];

export const KERNPUNTEN: Record<string, Point[]> = {
  ...BEV_KERNPUNTEN,
  ...WEB_KERNPUNTEN,
  ...RUIMTE_KERNPUNTEN,
  ...kernVan(RUIMTE_LESSEN),
  ...kernVan(PCB_LESSEN),
  ...kernVan(NET_LESSEN),
  ...kernVan(VEILIG_LESSEN),
  ...kernVan(BEV_LESSEN),
  ...kernVan(APP_LESSEN),
  ...kernVan(AI_LESSEN),
  ...kernVan(AI_TECH_LESSEN),
  ...kernVan(VERHAAL_LESSEN),
  ...kernVan(PC_LESSEN),
  ...kernVan(SOFTWARE_LESSEN),
  ...kernVan(REKEN_LESSEN),
  ...kernVan(DIEP_LESSEN),
  ...kernVan(VAK_LESSEN),
  ...kernVan(GESCHIEDENIS_LESSEN),
  ...kernVan(TOEKOMST_LESSEN),
  ...kernVan(IDEEEN_LESSEN),
  ...MAAK_KERNPUNTEN,
  ...MAAK_BINNEN_KERNPUNTEN,
  'verhaal-apparaten-wat-een-signaal-is': [
    ["Een signaal is iets dat verandert en zo een boodschap draagt: luchtdruk, spanning of licht.", "A signal is something that changes and so carries a message: air pressure, voltage or light."],
    ["Een microfoon, luidspreker, camera en scherm zetten het ene signaal om in het andere.", "A microphone, loudspeaker, camera and screen convert one signal into another."],
    ["Een apparaat is een keten van omzetten, versturen en terug omzetten.", "A device is a chain of converting, sending and converting back."],
  ],
  'verhaal-apparaten-golven-om-je-heen': [
    ["Een golf vervoert een beweging, geen stof: de lucht schuift alleen een beetje heen en weer.", "A wave carries a movement, not matter: the air only shifts back and forth a little."],
    ["Geluid heeft lucht nodig; radio en licht zijn elektromagnetische golven die door de lege ruimte gaan.", "Sound needs air; radio and light are electromagnetic waves that travel through empty space."],
    ["De frequentie is hoe vaak een golf per seconde trilt; de golflengte is de afstand tussen twee toppen.", "The frequency is how often a wave vibrates per second; the wavelength is the distance between two peaks."],
  ],
  'verhaal-apparaten-van-golf-naar-getallen': [
    ["Analoog verandert vloeiend, digitaal is een rij metingen als getallen.", "Analogue changes smoothly, digital is a row of measurements as numbers."],
    ["Getallen kun je zonder verlies kopiëren, versturen en bewerken.", "Numbers can be copied, sent and edited without loss."],
    ["Meet je meer dan twee keer zo vaak als de hoogste toon, dan komt de golf precies terug.", "If you measure more than twice as often as the highest tone, the wave comes back exactly."],
  ],
  'prog-een-naam-voor-een-geheugenvakje': [
    ["Een variabele is een geheugenvakje met een naam.", "A variable is a memory box with a name."],
    ["punten = punten + 10 is een opdracht: pak wat erin zit, tel 10 erbij en zet het terug.", "points = points + 10 is an instruction: take what is in it, add 10 and put it back."],
    ["Een duidelijke naam helpt mensen en AI het programma later te begrijpen.", "A clear name helps people and AI understand the program later."],
  ],
  'prog-een-stukje-dat-je-vaker-gebruikt': [
    ["Een functie is een rijtje opdrachten met een naam, dat je steeds opnieuw aanroept.", "A function is a row of instructions with a name, which you call again and again."],
    ["Een functie kan een waarde meekrijgen, zodat hetzelfde stukje voor elk geval werkt.", "A function can take a value, so the same piece works for every case."],
    ["Een fout in een functie herstel je op één plek.", "You fix a mistake in a function in one place."],
  ],
  'prog-een-app-en-een-server': [
    ["Een app vraagt gegevens op bij een server, de server zoekt ze op en stuurt ze terug.", "An app asks a server for data, the server looks it up and sends it back."],
    ["App en server spreken precies af hoe vraag en antwoord eruitzien: de koppeling.", "App and server agree exactly what question and answer look like: the interface."],
    ["De app maakt het scherm, de server bewaart de gegevens en doet het zware werk.", "The app makes the screen, the server keeps the data and does the heavy work."],
  ],
  'prog-zeg-precies-wat-je-wilt': [
    ["Wat je een AI niet vertelt, vult hij zelf in.", "What you do not tell an AI, it fills in itself."],
    ["Een goede opdracht zegt wat, voor wie, wat niet en wanneer het klaar is.", "A good instruction says what, for whom, what not and when it is finished."],
    ["Beschrijf een fout met wat je deed, wat je verwachtte en wat er gebeurde.", "Describe a bug with what you did, what you expected and what happened."],
  ],
  'prog-fouten-vinden': [
    ["Een programma doet precies wat er staat, niet wat je bedoelde.", "A program does exactly what it says, not what you meant."],
    ["De eerste regel waar de vakjes anders zijn dan je verwacht, is de plek van de fout.", "The first line where the boxes differ from what you expect is where the mistake is."],
    ["Ook code van een AI moet je proberen en op hoofdlijnen snappen.", "You must also try code from an AI and understand it roughly."],
  ],
  'prog-testen-of-het-klopt': [
    ["Een test is een voorbeeld waarvan je het goede antwoord al weet.", "A test is an example whose right answer you already know."],
    ["Fouten verstoppen zich op de grens, zoals bij precies 50 euro.", "Mistakes hide on the boundary, like at exactly 50 euros."],
    ["De computer voert de tests bij elke wijziging opnieuw uit.", "The computer runs the tests again with every change."],
  ],
  'prog-versies-bewaren': [
    ["Versiebeheer bewaart elke wijziging met een kort briefje.", "Version control saves every change with a short note."],
    ["Gaat iets stuk, ga dan terug naar de laatste versie die werkte en kijk wat er daarna veranderde.", "If something breaks, go back to the last version that worked and look at what changed after it."],
    ["Met versiebeheer werken veel mensen tegelijk aan één programma.", "With version control many people work on one program at once."],
  ],
  'prog-ai-hoe-een-ai-code-schrijft': [
    ["Een AI schrijft code door steeds het stukje te kiezen dat het waarschijnlijkst volgt.", "An AI writes code by always picking the piece most likely to come next."],
    ["Wat vaak voorkomt, is niet altijd wat jij bedoelt, zoals vanaf 50 tegenover boven 50.", "What is common is not always what you mean, such as from 50 versus above 50."],
    ["Goede en foute code klinken even zeker, dus je leest en test hem altijd.", "Good and wrong code sound equally sure, so you always read and test it."],
  ],
  'prog-ai-de-ai-kent-je-project-niet': [
    ["Een AI ziet alleen wat je hem geeft en vult de rest in met wat gebruikelijk is.", "An AI only sees what you give it and fills in the rest with what is usual."],
    ["Laat de stukken zien die er al zijn, zodat hij geen tweede maakt.", "Show the pieces that already exist, so it does not make a second one."],
    ["Afspraken in één bestand en voorbeelden met een uitkomst zeggen precies wat je wilt.", "Agreements in one file and examples with an outcome say exactly what you want."],
  ],
  'prog-ai-lezen-wat-de-ai-schreef': [
    ["Code lezen is makkelijker dan code schrijven.", "Reading code is easier than writing it."],
    ["Laat de AI elke regel uitleggen en vraag door bij woorden die je niet kent.", "Let the AI explain each line and keep asking about words you do not know."],
    ["Waar de uitleg en de code verschillen, zit vaak een fout.", "Where the explanation and the code differ, there is often a bug."],
  ],
  'prog-ai-als-de-ai-iets-verzint': [
    ["Een AI kan functies en pakketten verzinnen die logisch klinken.", "An AI can make up functions and packages that sound logical."],
    ["Een AI leerde tot een bepaalde datum, dus zijn kennis kan verouderd zijn.", "An AI learned up to a certain date, so its knowledge can be out of date."],
    ["In de handleiding kijk je of iets echt bestaat.", "In the documentation you check whether something really exists."],
  ],
  'prog-ai-een-ai-die-zelf-test': [
    ["Schrijf eerst de voorbeelden op, dan weet de AI wanneer hij klaar is.", "Write down the examples first, then the AI knows when it is done."],
    ["Een AI-assistent schrijft, test en herstelt in een rondje tot alles slaagt.", "An AI assistant writes, tests and fixes in a loop until everything passes."],
    ["Kijk wat hij aan de tests verandert, en lees wat hij wil doen voordat je ja zegt.", "Look at what it changes in the tests, and read what it wants to do before you say yes."],
  ],
  'prog-ai-veilig-met-code-van-ai': [
    ["Code die werkt, is nog niet altijd veilig.", "Code that works is not always safe."],
    ["Wachtwoorden horen niet in de code, en invoer controleer je altijd eerst.", "Passwords do not belong in the code, and you always check input first."],
    ["Een AI kan meezoeken naar onveilige plekken, maar jij blijft verantwoordelijk.", "An AI can help look for unsafe spots, but you remain responsible."],
  ],
  'je-spullen': [
    ["Elk onderdeel heeft één taak: het prikbord verbindt, de stroomrem remt, het lampje licht op.", "Every part has one job: the board connects, the brake slows current, the light lights up."],
    ["Een blokje (chip) heeft pootjes met elk een eigen taak.", "A block (chip) has legs that each have their own job."],
    ["Met deze onderdelen bouw je alles, van één lampje tot een rekenmachine.", "With these parts you build everything, from a single light to a calculator."],
  ],
  'het-prikbord': [
    ["Onder het prikbord zitten metalen strips die gaatjes met elkaar verbinden.", "Under the board, metal strips connect holes to each other."],
    ["In het midden zitten steeds vijf gaatjes in een rij aan elkaar vast.", "In the middle, each row of five holes is connected."],
    ["De lange rijen langs de rand zijn voor plus en min, zodat je overal stroom kunt pakken.", "The long rows along the edge are for plus and minus, so you can get power anywhere."],
  ],
  'je-eerste-lampje': [
    ["Stroom loopt alleen als er een rondje is, van plus terug naar min.", "Current only flows when there is a loop, from plus back to minus."],
    ["Een lampje (LED) heeft een goede kant: het lange pootje gaat naar plus.", "A light (LED) has a right way round: the long leg goes to plus."],
    ["De stroomrem (weerstand) zorgt dat het lampje niet te veel stroom krijgt.", "The brake (resistor) makes sure the light does not get too much current."],
  ],
  'meten-en-fouten-zoeken': [
    ["Een meetapparaat (multimeter) laat zien hoeveel spanning er tussen twee plekken staat.", "A meter (multimeter) shows how much voltage there is between two places."],
    ["De spanning van de voeding verdeelt zich over het rondje: ongeveer 2 volt over het lampje, de rest over de stroomrem.", "The voltage of the power supply is shared along the loop: about 2 volts across the light, the rest across the brake."],
    ["Waar de spanning ophoudt, zit de fout. Doorpiepen, zonder voeding, laat zien of een draadje heel is.", "Where the voltage stops, that is where the fault is. A beep test, without power, shows whether a wire is whole."],
  ],
  'de-seinlamp': [
    ["Een knop (schakelaar) is een bruggetje dat het rondje opent of sluit.", "A button (switch) is a little bridge that opens or closes the loop."],
    ["Dicht betekent stroom en heet 1; open betekent geen stroom en heet 0.", "Closed means current and is called 1; open means no current and is called 0."],
    ["Met aan en uit kun je al berichten versturen, zoals met morse.", "With on and off you can already send messages, as with Morse code."],
  ],
  'de-onzichtbare-vinger': [
    ["Een stroomdeurtje (transistor) is een schakelaar zonder knop.", "A valve (transistor) is a switch without a button."],
    ["Een klein stroompje op de basis zet een grote stroom aan of uit.", "A small current on the base turns a big current on or off."],
    ["Zo kan de ene schakeling de volgende bedienen, zonder dat er een vinger aan te pas komt.", "That way one circuit can control the next, without a finger involved."],
  ],
  'het-nachtlampje': [
    ["Een sensor kan de plaats van je vinger innemen.", "A sensor can take the place of your finger."],
    ["De lichtsensor remt minder stroom in het licht en meer in het donker.", "The light sensor brakes less current in light and more in the dark."],
    ["In het donker gaat het stuurstroompje naar het stroomdeurtje en gaat het lampje aan.", "In the dark the control current goes to the valve and the light turns on."],
  ],
  'het-alarm': [
    ["Twee stroomdeurtjes samen beantwoorden een vraag met ja of nee.", "Two valves together answer a question with yes or no."],
    ["Stroom neemt altijd de makkelijkste weg, ook als die langs het lampje gaat.", "Current always takes the easiest path, even if that goes around the light."],
    ["Zijn deur en raam allebei dicht, dan blijft het lampje uit; gaat er één open, dan gaat het aan.", "If door and window are both closed the light stays off; if one opens, it turns on."],
  ],
  'het-geheime-slot': [
    ["Een blokje (chip) zit vol poortwachters (logische poorten).", "A block (chip) is full of gatekeepers (logic gates)."],
    ["Een EN-poort (AND) zegt alleen ja als beide ingangen ja zeggen.", "An AND gate only says yes when both inputs say yes."],
    ["De 74HC08 heeft vier EN-poorten en krijgt stroom via twee eigen pootjes.", "The 74HC08 has four AND gates and gets power through two legs of its own."],
  ],
  'de-traplamp': [
    ["Een ANDERS-poort (XOR) zegt ja als de twee ingangen verschillend zijn.", "An XOR gate says yes when the two inputs are different."],
    ["Zet je één schakelaar om, dan verandert het antwoord altijd.", "If you flip one switch, the answer always changes."],
    ["Daarom kun je een traplamp zowel boven als beneden aan- en uitzetten.", "That is why you can switch a stair light on and off both upstairs and downstairs."],
  ],
  'geheimtaal-van-lampjes': [
    ["Een computer telt met alleen aan en uit: dat heet binair.", "A computer counts with only on and off: that is called binary."],
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8, 16.", "Each light is worth twice its right-hand neighbour: 1, 2, 4, 8, 16."],
    ["Tel de waarden op van de lampjes die branden, en je hebt het getal.", "Add up the values of the lights that are on and you have the number."],
  ],
  'optellen-met-lampjes': [
    ["Optellen is twee poortwachters die samenwerken.", "Adding is two gatekeepers working together."],
    ["De ANDERS-poort (XOR) geeft het cijfer, de EN-poort (AND) geeft de één die je onthoudt.", "The XOR gate gives the digit, the AND gate gives the one you carry."],
    ["1 + 1 is in lampjestaal 10: een 0 en een 1 naar links.", "In light language 1 + 1 is 10: a 0 and a 1 moved to the left."],
  ],
  'drie-ingangen': [
    ["Een volledige opteller telt drie bits op: A, B en de één uit de vorige kolom.", "A full adder adds three bits: A, B and the carry from the previous column."],
    ["Twee enen samen schuiven één plek naar links op.", "Two ones together move one place to the left."],
    ["Met de derde ingang kun je optellers aan elkaar koppelen.", "The third input lets you link adders together."],
  ],
  'twee-kolommen': [
    ["Een één die naar links verhuist, wordt twee keer zoveel waard.", "A one that moves to the left becomes worth twice as much."],
    ["De meegenomen één (carry) reist over een draadje naar de volgende kolom.", "The carried one travels over a wire to the next column."],
    ["Zo tel je grotere getallen op, kolom voor kolom, net als op papier.", "That way you add bigger numbers, column by column, just like on paper."],
  ],
  'de-rekenmachine': [
    ["Een rekenmachine is een rij optellers die elkaar doorgeven wat ze onthouden.", "A calculator is a row of adders that pass on what they carry."],
    ["In één blokje (74HC283) zitten vier optellers naast elkaar.", "One block (74HC283) holds four adders side by side."],
    ["Met vier bits tel je twee getallen tot 15 op; de uitkomst kan tot 30 gaan.", "With four bits you add two numbers up to 15; the result can go up to 30."],
  ],
  'cijfers-op-een-schermpje': [
    ["Een cijferschermpje bestaat uit zeven streepjes die elk een eigen lampje zijn.", "A digit display is made of seven segments, each its own light."],
    ["Een vertaler (decoder) weet bij elk getal welke streepjes aan moeten.", "A translator (decoder) knows which segments must light up for each number."],
    ["Zo wordt een getal in lampjestaal een cijfer dat iedereen kan lezen.", "That way a number in light language becomes a digit anyone can read."],
  ],
  'het-lampje-dat-onthoudt': [
    ["Geheugen ontstaat als twee poortwachters naar elkaars antwoord luisteren.", "Memory appears when two gatekeepers listen to each other’s answer."],
    ["AAN zet ze in de ene stand, UIT in de andere, en daar blijven ze.", "ON puts them in one state, OFF in the other, and there they stay."],
    ["Zo’n schakeling (latch) onthoudt één bit zolang er stroom is.", "Such a circuit (latch) remembers one bit as long as there is power."],
  ],
  'de-tikker': [
    ["Een emmertje (condensator) loopt langzaam vol met stroom en weer leeg.", "A bucket (capacitor) slowly fills with current and empties again."],
    ["Door dat vol- en leeglopen knippert het lampje vanzelf.", "Because it fills and empties, the light blinks by itself."],
    ["Zo’n tikker (klok) geeft de maat aan waarin een computer werkt.", "Such a ticker (clock) sets the beat a computer works to."],
  ],
  'het-geheugenvakje': [
    ["Een geheugenvakje (flipflop) onthoudt één bit.", "A memory cell (flip-flop) remembers one bit."],
    ["Het kijkt alleen naar de ingang op het moment van het seintje (de klok).", "It only looks at the input at the moment of the signal (the clock)."],
    ["Daarna mag de ingang veranderen: het vakje houdt vast wat het zag.", "After that the input may change: the cell keeps what it saw."],
  ],
  'de-teller': [
    ["Een teller onthoudt een getal en telt bij elke tik er één bij op.", "A counter remembers a number and adds one with each tick."],
    ["Je leest het getal af uit vier lampjes: 1, 2, 4 en 8.", "You read the number from four lights: 1, 2, 4 and 8."],
    ["Een computer houdt met een teller bij welke programmastap aan de beurt is.", "A computer uses a counter to keep track of which program step is next."],
  ],
  'het-getal-dat-blijft-staan': [
    ["Vier geheugenvakjes naast elkaar bewaren één heel getal.", "Four memory cells side by side store a whole number."],
    ["Ze krijgen hetzelfde seintje en kijken dus tegelijk.", "They get the same signal, so they look at the same time."],
    ["Zo’n rij vakjes heet een register.", "Such a row of cells is called a register."],
  ],
  'plus-en-min': [
    ["Aftrekken is optellen met een trucje.", "Subtracting is adding with a trick."],
    ["Keer alle bits van B om en tel er 1 bij: dan trekt de opteller af.", "Flip all the bits of B and add 1: then the adder subtracts."],
    ["ANDERS-poorten (XOR) kunnen B omkeren als de knop Aftrekken aan staat.", "XOR gates can flip B when the Subtract switch is on."],
  ],
  'de-computer-op-je-scherm': [
    ["Een computer bestaat uit een tikker, een teller, een geheugen, een rekenblok en een register.", "A computer consists of a ticker, a counter, a memory, an arithmetic block and a register."],
    ["Een programma is een lijst opdrachten in het geheugen.", "A program is a list of instructions in memory."],
    ["Verander je het programma, dan doet dezelfde computer iets anders.", "Change the program and the same computer does something else."],
  ],
  'eerste-programma': [
    ["De teller kiest bij elke stap één draadje, en dat draadje kiest de handeling.", "At each step the counter picks one wire, and that wire picks the action."],
    ["Het werkgetal blijft in een register staan tot de volgende opdracht het verandert.", "The working number stays in a register until the next instruction changes it."],
    ["De antwoordlampjes nemen het werkgetal pas over bij de opdracht Toon.", "The answer lights only take the working number at the Show instruction."],
  ],
  'rekenen-tot-255': [
    ["Twee optellers achter elkaar rekenen met acht bits: getallen tot 255.", "Two adders in a row calculate with eight bits: numbers up to 255."],
    ["Wat niet in de eerste past, reist over één draadje naar de tweede.", "What does not fit in the first travels over one wire to the second."],
    ["Hetzelfde rekenhart kan optellen en aftrekken.", "The same arithmetic heart can add and subtract."],
  ],
  'de-telmachine': [
    ["Een rekenmachine onthoudt een tussenantwoord in een geheugen: de accumulator.", "A calculator keeps an intermediate answer in a memory: the accumulator."],
    ["Bij elke druk op = neemt de accumulator de nieuwe uitkomst over.", "With each press of = the accumulator takes the new result."],
    ["Zo kun je steeds een getal erbij optellen of eraf halen.", "That way you can keep adding or subtracting a number."],
  ],
  'keer-met-de-tikker': [
    ["Keer is vaak optellen: 3 × 5 is 5 + 5 + 5.", "Multiplying is adding many times: 3 × 5 is 5 + 5 + 5."],
    ["Een teller houdt bij hoe vaak er nog opgeteld moet worden.", "A counter keeps track of how many more additions are needed."],
    ["Een computer werkt in kleine stapjes, in de maat van de klok.", "A computer works in small steps, to the beat of the clock."],
  ],
  'delen-met-rest': [
    ["Delen is vaak aftrekken: hoe vaak past B in het getal?", "Dividing is subtracting many times: how often does B fit into the number?"],
    ["De teller telt hoe vaak het lukt: dat is het antwoord.", "The counter counts how often it works: that is the answer."],
    ["Wat overblijft in het geheugen is de rest.", "What is left in memory is the remainder."],
  ],
  'drie-cijfers-op-een-rij': [
    ["Van lampjestaal (binair) naar gewone cijfers gaat door te tellen.", "Going from light language (binary) to ordinary digits is done by counting."],
    ["Tientellers tellen op terwijl een kopie van het getal aftelt.", "Decimal counters count up while a copy of the number counts down."],
    ["Een vasthouder laat het oude antwoord staan tot het nieuwe klaar is, zodat niets flikkert.", "A holder keeps the old answer until the new one is ready, so nothing flickers."],
  ],
  'de-rekenmachine-van-255': [
    ["Een knop zet een paar bits in een geheugenvakje: dat is de opdracht.", "A button puts a few bits in a memory cell: that is the instruction."],
    ["De besturing kijkt naar die bits en kiest optellen, aftrekken, keer of delen.", "The control looks at those bits and chooses add, subtract, multiply or divide."],
    ["Een rekenmachine is gemaakt van blokjes die je allemaal al kent.", "A calculator is made of blocks you already know."],
  ],
  'de-geheugenchip': [
    ["Een geheugen is een kast met genummerde laatjes; het nummer heet het adres.", "A memory is a cabinet of numbered drawers; the number is called the address."],
    ["De bus is een rij gedeelde draadjes waarover getallen reizen.", "The bus is a row of shared wires that numbers travel over."],
    ["Er mag altijd maar één blokje tegelijk op de bus praten.", "Only one block at a time may talk on the bus."],
  ],
  'de-programmateller': [
    ["De programmateller wijst de plek in het geheugen aan waar de volgende opdracht staat.", "The program counter points to the place in memory where the next instruction is."],
    ["Bij elke tik telt hij één verder, zo leest de computer zijn programma plek voor plek.", "With each tick it counts one further, so the computer reads its program place by place."],
    ["Een kiezer (multiplexer) kiest welke van twee ingangen wordt doorgegeven.", "A selector (multiplexer) chooses which of two inputs is passed on."],
  ],
  'halen-en-doen': [
    ["Een computer doet steeds twee dingen om en om: opdracht halen en opdracht doen.", "A computer keeps doing two things in turn: fetch an instruction and execute it."],
    ["Dat heet de opdrachtcyclus.", "That is called the instruction cycle."],
    ["De opgehaalde opdracht staat in een eigen register, zodat hij blijft staan terwijl hij wordt uitgevoerd.", "The fetched instruction sits in its own register, so it stays put while it runs."],
  ],
  'de-vertaler': [
    ["Een opdracht is een getal: de ene helft zegt wat er moet gebeuren, de andere helft waar.", "An instruction is a number: one half says what to do, the other half where."],
    ["De vertaler (decoder) maakt van het opdrachtnummer één stuurdraadje.", "The translator (decoder) turns the instruction number into one control wire."],
    ["Met Laad en Toon kan de computer een getal uit het geheugen halen en laten zien.", "With Load and Show the computer can fetch a number from memory and show it."],
  ],
  'rekenen-uit-het-geheugen': [
    ["Het rekenhart (ALU) rekent met het werkgetal en een getal uit het geheugen.", "The arithmetic heart (ALU) calculates with the working number and a number from memory."],
    ["De uitkomst gaat terug in het werkgetal.", "The result goes back into the working number."],
    ["Bij Plus en Min laat de kiezer de som door; bij andere opdrachten niet.", "With Plus and Minus the selector passes the sum on; with other instructions it does not."],
  ],
  'springen-bewaren-en-stoppen': [
    ["Bewaar zet het werkgetal terug in het geheugen.", "Store puts the working number back into memory."],
    ["Spring zet de programmateller op een nieuwe plek, zodat het programma kan herhalen.", "Jump sets the program counter to a new place, so the program can repeat."],
    ["Een vlaggetje zegt of de laatste som over de rand ging, zodat de computer kan beslissen.", "A flag says whether the last sum went over the edge, so the computer can decide."],
  ],
  'jouw-programma': [
    ["Met een paar simpele opdrachten kan een computer alles, als je ze slim achter elkaar zet.", "With a few simple instructions a computer can do anything, if you put them in a clever order."],
    ["Een lus herhaalt stappen; zo maak je keer uit optellen.", "A loop repeats steps; that is how you make multiplication from addition."],
    ["Zo werkt alle software: kleine opdrachten, heel vaak achter elkaar.", "All software works like this: small instructions, many times in a row."],
  ],
  'geheugen-dat-blijft': [
    ["Werkgeheugen (RAM) vergeet alles zonder stroom.", "Working memory (RAM) forgets everything without power."],
    ["Een EEPROM sluit elke bit op als lading achter een isolerend laagje, en houdt hem vast zonder stroom.", "An EEPROM locks each bit away as charge behind an insulating layer, and keeps it without power."],
    ["De SSD in een laptop werkt met hetzelfde idee.", "The SSD in a laptop works on the same idea."],
  ],
  'het-toetsenbord': [
    ["Elke toets wordt een getal.", "Every key becomes a number."],
    ["Toetsenchips maken van de ingedrukte toets een nummer van vier bits en melden dat er een toets is.", "Keyboard chips turn the pressed key into a four-bit number and signal that a key was pressed."],
    ["Twee toetsen na elkaar vullen één getal van acht bits: eerst de opdracht, dan de plek.", "Two keys in a row fill one eight-bit number: first the instruction, then the place."],
  ],
  'het-lettervenster': [
    ["Voor een computer is een letter een getal: H is 72.", "To a computer a letter is a number: H is 72."],
    ["Een scherm heeft een eigen chipje dat bij elk getal de letter tekent.", "A display has its own little chip that draws the letter for each number."],
    ["Met commando’s zet je het scherm aan, maak je het leeg of ga je naar de volgende regel.", "With commands you switch the display on, clear it or move to the next line."],
  ],
  'spring-als-nul': [
    ["De nul-vlag zegt of het werkgetal 0 is.", "The zero flag says whether the working number is 0."],
    ["OF-poorten (OR) kijken samen naar alle bits: staat er nergens een 1, dan is het getal 0.", "OR gates look at all bits together: if there is no 1 anywhere, the number is 0."],
    ["Met Spring als nul stopt een lus precies op tijd.", "With Jump if zero a loop stops exactly on time."],
  ],
  'het-lekkende-emmertje': [
    ["Een emmertje (condensator) bewaart een 1 als lading.", "A bucket (capacitor) stores a 1 as charge."],
    ["Via een stroomrem lekt die lading langzaam weg, en dan wordt de 1 een 0.", "Through a brake that charge slowly leaks away, and then the 1 becomes a 0."],
    ["Daarom leest werkgeheugen elk bit vaak uit en vult het de volle emmertjes bij: verversen.", "That is why working memory reads each bit often and tops up the full buckets: refreshing."],
  ],
  'de-omkeerder': [
    ["Een omkeerder doet het omgekeerde van zijn ingang: NIET (NOT).", "An inverter does the opposite of its input: NOT."],
    ["Druk je, dan gaat het stroomdeurtje open en neemt de stroom de makkelijke weg langs het lampje.", "When you press, the valve opens and current takes the easy path around the light."],
    ["Met één stroomdeurtje maak je zo een lampje dat uitgaat als je drukt.", "With one valve you make a light that goes off when you press."],
  ],
  'het-rustlampje': [
    ["Stroomdeurtjes naast elkaar geven de stroom meer wegen.", "Valves side by side give the current more paths."],
    ["Eén open deurtje is dan genoeg om het lampje uit te zetten.", "One open valve is then enough to switch the light off."],
    ["Dat is een NOF-poort (NOR): alleen ja als niemand drukt.", "That is a NOR gate: yes only when nobody presses."],
  ],
  'het-slot-zonder-chip': [
    ["Stroomdeurtjes achter elkaar maken een NEN-poort (NAND): nee als beide knoppen zijn ingedrukt.", "Valves in a row make a NAND gate: no when both buttons are pressed."],
    ["Een omkeerder erachter maakt van NEN een EN-poort (AND).", "An inverter after it turns NAND into an AND gate."],
    ["Dit is precies wat er in een 74HC08 zit, alleen veel kleiner.", "This is exactly what is inside a 74HC08, only much smaller."],
  ],
  'de-bel-voor-en-achter': [
    ["Twee stroomdeurtjes naast elkaar maken een NOF-poort (NOR).", "Two valves side by side make a NOR gate."],
    ["Een omkeerder erachter maakt er een OF-poort (OR) van: ja als één of allebei drukken.", "An inverter after it makes an OR gate: yes when one or both press."],
    ["Zo zit een OF-poort in de 74HC32 van binnen in elkaar.", "That is how an OR gate inside the 74HC32 is put together."],
  ],
  'de-traplamp-zonder-chip': [
    ["ANDERS (XOR) betekent: uit als beide gelijk staan, aan als ze verschillen.", "XOR means: off when both are the same, on when they differ."],
    ["Voor allebei uit en allebei aan bouw je elk een eigen weg langs het lampje.", "For both off and both on you build a separate path around the light."],
    ["Vijf stroomdeurtjes samen maken zo een ANDERS-poort, zoals in de 74HC86.", "Together five valves make an XOR gate this way, as in the 74HC86."],
  ],
  'de-traplamp-uit-vier-nen-poorten': [
    ["Met alleen NEN-poorten (NAND) kun je elke andere poort maken.", "With only NAND gates you can make any other gate."],
    ["Vier NEN-poorten samen vormen een ANDERS-poort (XOR).", "Four NAND gates together form an XOR gate."],
    ["Daarom kun je met één soort poort een hele computer bouwen.", "That is why you can build a whole computer with one kind of gate."],
  ],
  'optellen-zonder-chip': [
    ["Een halve opteller (half adder) is een ANDERS-poort (XOR) en een EN-poort (AND) naast elkaar.", "A half adder is an XOR gate and an AND gate side by side."],
    ["Beide poorten kun je uit stroomdeurtjes maken: samen acht.", "You can make both gates from valves: eight in total."],
    ["Zo zie je dat rekenen in een chip niets anders is dan stroomdeurtjes.", "That shows calculating in a chip is nothing more than valves."],
  ],
  'onthouden-zonder-chip': [
    ["Twee omkeerders die elkaar sturen onthouden één bit.", "Two inverters that control each other remember one bit."],
    ["Staat de ene open, dan blijft de andere dicht, en andersom.", "If one is open the other stays closed, and the other way round."],
    ["Dat kringetje is het hart van elk geheugen.", "That little loop is the heart of every memory."],
  ],
  'het-geheugenvakje-zonder-chip': [
    ["Een geheugenvakje is drie kringetjes van NEN-poorten (NAND).", "A memory cell is three little loops of NAND gates."],
    ["Twee kringetjes letten op de klok en laten alleen op het seintje iets door.", "Two loops watch the clock and only let something through on the signal."],
    ["Het derde kringetje houdt het bit vast, zoals in de 74HC74.", "The third loop holds the bit, as in the 74HC74."],
  ],
  'een-geheugen-met-twee-plekken': [
    ["Een geheugen is een rij plekken, en elke plek heeft een nummer: het adres.", "A memory is a row of places, and each place has a number: the address."],
    ["Het adres kiest welke plek je leest, en bij schrijven welke plek het nieuwe bit krijgt.", "The address chooses which place you read, and when writing which place gets the new bit."],
    ["Een echte geheugenchip werkt precies zo, alleen met veel meer plekken van acht bits.", "A real memory chip works exactly like this, only with many more eight-bit places."],
  ],
  'de-teller-zonder-chip': [
    ["Een teller is een rij geheugenvakjes die op dezelfde tik letten.", "A counter is a row of memory cells that watch the same tick."],
    ["Het eerste vakje klapt bij elke tik om.", "The first cell flips at every tick."],
    ["Een volgend vakje klapt alleen om als alle vakjes ervoor op 1 staan; daar zorgen EN-poorten (AND) voor.", "A later cell only flips when all cells before it are 1; AND gates take care of that."],
  ],
  'op-en-af-tellen-zonder-chip': [
    ["Omlaag tellen is omhoog tellen met de vakjes omgedraaid.", "Counting down is counting up with the cells flipped."],
    ["Een ANDERS-poort (XOR) met de richting doet dat omdraaien.", "An XOR gate with the direction does that flipping."],
    ["Zo kan één teller met één draadje omhoog of omlaag tellen, zoals de 74HC193.", "That way one counter can count up or down with one wire, like the 74HC193."],
  ],
  'de-stappenteller-zonder-chip': [
    ["Geheugenvakjes in een kring lopen langs vaste standen.", "Memory cells in a ring move through fixed states."],
    ["Elke EN-poort (AND) herkent één stand en laat zijn lampje branden.", "Each AND gate recognises one state and lights its light."],
    ["Zo wijst een stappenteller bij elke tik de volgende stap aan, zoals de 74HC4017.", "That way a step counter points to the next step at each tick, like the 74HC4017."],
  ],
  'de-kiezer-zonder-chip': [
    ["Een kiezer (multiplexer) heeft twee wegen die om de beurt open zijn.", "A selector (multiplexer) has two paths that are open in turn."],
    ["Het draadje Kies bepaalt of A of B wordt doorgegeven.", "The Select wire decides whether A or B is passed on."],
    ["Vier kiezers naast elkaar kiezen tussen twee getallen van vier bits, zoals de 74HC157.", "Four selectors side by side choose between two four-bit numbers, like the 74HC157."],
  ],
  'de-vertaler-zonder-chip': [
    ["Een vertaler (decoder) maakt van een getal één draadje per getal.", "A translator (decoder) turns a number into one wire per number."],
    ["Voor elk getal kijkt één EN-poort (AND) naar precies die combinatie van draadjes.", "For each number one AND gate looks at exactly that combination of wires."],
    ["De 74HC138 doet dit voor acht uitgangen, en daar wordt de gekozen uitgang 0.", "The 74HC138 does this for eight outputs, and there the chosen output becomes 0."],
  ],
  'de-toetsenchip-zonder-chip': [
    ["Een toetsenvertaler geeft voorrang aan de hoogste ingedrukte toets.", "A key encoder gives priority to the highest key pressed."],
    ["OF-poorten (OR) maken daarna het nummer van die toets.", "OR gates then make the number of that key."],
    ["Zo worden drie toetsen één getal van twee bits, zoals in de 74HC148.", "That way three keys become one two-bit number, as in the 74HC148."],
  ],
  'het-cijferblokje-zonder-chip': [
    ["Voor elk streepje van een cijfer zoek je uit bij welke cijfers het brandt.", "For each segment of a digit you work out for which digits it lights up."],
    ["Daarvoor maak je een poortje: soms een draadje, soms een omkeerder, soms een OF-poort (OR).", "You make a little gate for that: sometimes a wire, sometimes an inverter, sometimes an OR gate."],
    ["De 74HC4511 doet hetzelfde voor alle zeven streepjes, met meer poorten.", "The 74HC4511 does the same for all seven segments, with more gates."],
  ],
  'het-poortje-zonder-chip': [
    ["Op een bus praten veel onderdelen over hetzelfde draadje, maar om de beurt.", "On a bus many parts talk over the same wire, but in turn."],
    ["Een poortje dat dicht staat laat het draadje helemaal los.", "A gate that is closed lets go of the wire completely."],
    ["Zo voorkom je dat twee zenders tegelijk praten, zoals de 74HC245 doet.", "That stops two senders talking at once, as the 74HC245 does."],
  ],
  'de-volle-opteller-zonder-chip': [
    ["Een volle opteller (full adder) telt drie bits op: A, B en de 1 die van rechts binnenkomt.", "A full adder adds three bits: A, B and the 1 coming in from the right."],
    ["Hij bestaat uit twee halve optellers en een OF-poort (OR).", "It consists of two half adders and an OR gate."],
    ["Vier op een rij tellen tot 15, zoals in de 74HC283.", "Four in a row count to 15, as in the 74HC283."],
  ],
  'de-tikker-zonder-555': [
    ["Een klok is iets dat zichzelf steeds omzet.", "A clock is something that keeps switching itself over."],
    ["Een emmertje (condensator) en een stroomrem bepalen het tempo.", "A bucket (capacitor) and a brake set the pace."],
    ["Een omkeerder met drempel klapt pas om bij een duidelijke spanning, zodat hij niet twijfelt.", "An inverter with a threshold only flips at a clear voltage, so it does not hesitate."],
  ],
  'verhaal-programmeren-opdrachten': [
    ["Een programma is een lijstje opdrachten die een computer één voor één uitvoert.", "A program is a list of instructions a computer carries out one by one."],
    ["De volgorde telt: dezelfde opdrachten in een andere volgorde doen iets anders.", "The order matters: the same instructions in a different order do something else."],
    ["Blokken en Python zijn twee manieren om dezelfde opdrachten op te schrijven.", "Blocks and Python are two ways to write down the same instructions."],
  ],
  'verhaal-programmeren-invoer-uitvoer': [
    ["Een programma krijgt invoer, verwerkt die en geeft uitvoer.", "A program gets input, processes it and gives output."],
    ["Invoer is bijvoorbeeld een knop, schudden of licht; uitvoer is een lampje of een geluid.", "Input is for example a button, shaking or light; output is a light or a sound."],
    ["Verwerken doe je met als-dan, herhalen en onthouden.", "Processing is done with if-then, repeating and remembering."],
  ],
  'verhaal-programmeren-van-ponskaart-tot-blokken': [
    ["Een processor begrijpt alleen opdrachtgetallen.", "A processor only understands instruction numbers."],
    ["Programmeertalen en blokken bestaan zodat mensen makkelijker kunnen schrijven.", "Programming languages and blocks exist so people can write more easily."],
    ["Een vertaalprogramma maakt er weer opdrachtgetallen van.", "A translating program turns them back into instruction numbers."],
  ],
  'hallo-bordje': [
    ["Een programma is een rijtje opdrachten.", "A program is a list of instructions."],
    ["Bij start voert het bordje die opdrachten één keer uit.", "On start the board carries out those instructions once."],
    ["Op het scherm van lichtjes teken je een plaatje, zoals een hart.", "On the screen of lights you draw a picture, such as a heart."],
  ],
  'kloppend-hart': [
    ["Steeds herhaalt een rijtje opdrachten zonder te stoppen.", "Forever repeats a list of instructions without stopping."],
    ["Met Wacht bepaal je het tempo.", "With Wait you set the pace."],
    ["Zonder wachten gaat alles zo snel dat je het niet ziet.", "Without waiting everything goes so fast that you cannot see it."],
  ],
  'je-naam': [
    ["Tekst is voor een computer een rij letters na elkaar.", "To a computer text is a row of letters one after another."],
    ["Het bordje tekent elke letter met lichtjes.", "The board draws each letter with lights."],
    ["Past de tekst niet op het scherm, dan schuift hij voorbij.", "If the text does not fit on the screen, it scrolls past."],
  ],
  'blij-of-boos': [
    ["Een gebeurtenis is iets dat buiten het programma gebeurt, zoals een druk op een knop.", "An event is something that happens outside the program, such as a button press."],
    ["Je kiest zelf wat het programma dan doet.", "You choose what the program does then."],
    ["Elke knop kan zijn eigen gebeurtenis hebben.", "Each button can have its own event."],
  ],
  'dobbelsteen': [
    ["Een computer kan een willekeurig getal kiezen.", "A computer can pick a random number."],
    ["Je geeft aan tussen welke getallen hij mag kiezen, zoals 1 tot en met 6.", "You set between which numbers it may choose, such as 1 to 6."],
    ["Schudden is ook een gebeurtenis, net als een knop.", "Shaking is also an event, just like a button."],
  ],
  'teller': [
    ["Een variabele is een vakje in het geheugen met een naam.", "A variable is a box in memory with a name."],
    ["Je kunt er een getal in zetten en het verhogen.", "You can put a number in it and increase it."],
    ["Het programma onthoudt de waarde, zodat je kunt tellen.", "The program remembers the value, so you can count."],
  ],
  'aftellen': [
    ["Herhaal voert een rijtje een vast aantal keer uit.", "Repeat runs a list of instructions a fixed number of times."],
    ["Met een variabele weet je bij welke ronde je bent.", "With a variable you know which round you are on."],
    ["Na de lus gaat het programma verder met de volgende opdracht.", "After the loop the program carries on with the next instruction."],
  ],
  'thermometer': [
    ["Een sensor meet iets uit de echte wereld.", "A sensor measures something from the real world."],
    ["Hij geeft dat als een getal aan je programma.", "It gives that to your program as a number."],
    ["Je programma kan dat getal laten zien of er iets mee beslissen.", "Your program can show that number or make a decision with it."],
  ],
  'nachtlicht-code': [
    ["Met Als kiest het programma zelf wat het doet, afhankelijk van een meting.", "With If the program chooses for itself what to do, depending on a measurement."],
    ["De lichtsensor geeft een getal: hoe lager, hoe donkerder.", "The light sensor gives a number: the lower, the darker."],
    ["Een grens bepaalt waar het programma omslaat van aan naar uit.", "A limit decides where the program switches from on to off."],
  ],
  'steen-papier-schaar': [
    ["Een willekeurig getal kan een keuze worden: 1 is steen, 2 is papier, 3 is schaar.", "A random number can become a choice: 1 is rock, 2 is paper, 3 is scissors."],
    ["Met Als vergelijk je het getal en toon je het juiste plaatje.", "With If you compare the number and show the right picture."],
    ["Omdat de computer niet voorspelbaar kiest, is het spel eerlijk.", "Because the computer does not choose predictably, the game is fair."],
  ],
  'verhaal-robots-wat-is-een-robot': [
    ["Een robot is een computer met sensoren en motoren.", "A robot is a computer with sensors and motors."],
    ["Hij meet, beslist en beweegt zelf; een bestuurbaar speelgoedautootje is dus geen robot.", "It measures, decides and moves by itself; so a remote-controlled toy car is not a robot."],
    ["Dat rondje doet hij steeds opnieuw, vaak honderd keer per seconde.", "It repeats that loop over and over, often a hundred times a second."],
  ],
  'verhaal-robots-twee-wielen': [
    ["Een robotauto heeft twee wielen met elk een eigen motor.", "A robot car has two wheels, each with its own motor."],
    ["Gelijk draaien is rechtdoor, verschillend is een bocht, tegengesteld is draaien op de plek.", "Turning equally is straight ahead, differently is a curve, opposite is turning on the spot."],
    ["Twee motoren zijn nooit precies gelijk, dus hij rijdt altijd een beetje scheef.", "Two motors are never exactly equal, so it always drives a little crooked."],
  ],
  'verhaal-robots-waar-ben-ik': [
    ["Een robot kan zijn plek uitrekenen door wielomwentelingen te tellen.", "A robot can work out where it is by counting wheel turns."],
    ["Kleine fouten tellen op en worden na een lange rit groot.", "Small errors add up and grow large after a long drive."],
    ["Herkenningspunten en buiten satellieten zetten de telling weer goed.", "Landmarks and, outdoors, satellites put the count right again."],
  ],
  'rij-naar-de-vlag': [
    ["Afstand is snelheid keer tijd.", "Distance is speed times time."],
    ["Hoe sneller of hoe langer de motoren draaien, hoe verder de auto rijdt.", "The faster or longer the motors turn, the further the car drives."],
    ["Na het rijden moet je de motoren zelf weer stoppen.", "After driving you have to stop the motors yourself."],
  ],
  'rij-een-vierkant': [
    ["Linkerwiel vooruit en rechterwiel achteruit laat de auto op zijn plek draaien.", "Left wheel forward and right wheel backward make the car turn on the spot."],
    ["Hoe lang je draait, bepaalt hoe groot de hoek wordt.", "How long you turn decides how big the angle is."],
    ["Een vierkant is vier keer hetzelfde stuk: rechtdoor en een kwartslag draaien.", "A square is the same piece four times: straight ahead and a quarter turn."],
  ],
  'stop-voor-de-muur': [
    ["Een robot die meet, kan zich aanpassen.", "A robot that measures can adapt."],
    ["De afstandssensor ziet hoe ver de muur is, dus de robot hoeft dat niet vooraf te weten.", "The distance sensor sees how far the wall is, so the robot does not need to know it in advance."],
    ["Het programma meet steeds opnieuw en stopt zodra de muur dichtbij genoeg is.", "The program keeps measuring and stops as soon as the wall is close enough."],
  ],
  'vaker-meten': [
    ["Een sensor zit er soms naast: een echo die niet terugkomt, lijkt een lege gang.", "A sensor is sometimes wrong: an echo that does not come back looks like an empty corridor."],
    ["Geloof een gevaarlijke meting meteen, en een veilige pas als hij een paar keer terugkomt.", "Believe a dangerous reading straight away, and a safe one only when it comes back a few times."],
    ["Een teller onthoudt hoe vaak de weg al vrij leek; dat kost een fractie van een seconde.", "A counter remembers how often the way already looked clear; that costs a fraction of a second."],
  ],
  'soepel-bijsturen': [
    ["Hoe verder de auto naast de lijn zit, hoe harder hij moet sturen.", "The further the car is off the line, the harder it must steer."],
    ["Een beetje ernaast: één wiel iets langzamer. Helemaal kwijt: draaien op de plaats.", "A little off: one wheel a bit slower. Completely lost: turn on the spot."],
    ["Een variabele onthoudt aan welke kant de lijn het laatst was, zodat de auto weet waar hij moet zoeken.", "A variable remembers on which side the line was last, so the car knows where to look."],
  ],
  'volg-de-lijn': [
    ["Twee lijnsensoren zien of de auto links of rechts van de lijn afdwaalt.", "Two line sensors see whether the car drifts left or right of the line."],
    ["Dwaalt hij af, dan stuurt hij de andere kant op bij.", "If it drifts, it steers back the other way."],
    ["Door steeds te meten en bij te sturen volgt hij ook bochten.", "By measuring and steering all the time it follows bends too."],
  ],
  'uit-het-doolhof': [
    ["Met een paar eenvoudige regels vindt een robot zelf een weg.", "With a few simple rules a robot finds a way by itself."],
    ["Een bekende regel: houd steeds een muur aan dezelfde kant.", "A well-known rule: always keep a wall on the same side."],
    ["Niemand hoeft de weg vooraf uit te stippelen.", "Nobody has to plan the route in advance."],
  ],
  'bezorgrobot': [
    ["Een robot doet vaak meerdere dingen tegelijk: lijn volgen, afstand meten, iets laten zien.", "A robot often does several things at once: follow a line, measure distance, show something."],
    ["De belangrijkste regel, niet botsen, komt eerst.", "The most important rule, do not crash, comes first."],
    ["De volgorde van je regels bepaalt wat er gebeurt als ze tegen elkaar in gaan.", "The order of your rules decides what happens when they conflict."],
  ],
  'verhaal-sensoren-meten': [
    ["Een sensor maakt van iets in de wereld een spanning; het bordje maakt daar een getal van.", "A sensor turns something in the world into a voltage; the board turns that into a number."],
    ["Een actuator doet het omgekeerde: van een opdracht maakt hij beweging, lucht of geluid.", "An actuator does the opposite: it turns an instruction into movement, air or sound."],
    ["Een slim apparaat heeft allebei: het meet en het doet.", "A smart device has both: it measures and it acts."],
  ],
  'verhaal-sensoren-regelen': [
    ["Een slim apparaat vergelijkt elke meting met een grens.", "A smart device compares each measurement with a limit."],
    ["Omdat het daarna weer meet, ziet het of het helpt: dat heet terugkoppeling.", "Because it then measures again, it sees whether it helps: that is called feedback."],
    ["Twee grenzen voorkomen dat iets steeds aan en uit klikt.", "Two limits stop something from clicking on and off all the time."],
  ],
  'verhaal-sensoren-van-meting-tot-getal': [
    ["Een sensor verandert warmte, licht of vocht in een spanning.", "A sensor turns heat, light or moisture into a voltage."],
    ["Een omzetter verdeelt die spanning in stapjes en maakt er een getal van.", "A converter divides that voltage into steps and makes a number of it."],
    ["Middelen haalt de ruis weg, en ijken maakt van het getal graden of procenten.", "Averaging removes the noise, and calibrating turns the number into degrees or percent."],
  ],
  'vochtmeter': [
    ["Een sensor op een aansluiting geeft een getal.", "A sensor on a pin gives a number."],
    ["Het bordje kan dat getal lezen en ermee rekenen.", "The board can read that number and calculate with it."],
    ["Natte grond geleidt beter dan droge, en dat zie je aan het getal.", "Wet soil conducts better than dry soil, and you see that in the number."],
  ],
  'hoogste-temperatuur': [
    ["Een variabele kan het hoogste getal tot nu toe onthouden.", "A variable can remember the highest number so far."],
    ["Elke nieuwe meting vergelijk je met dat getal.", "You compare each new measurement with that number."],
    ["Is de meting hoger, dan wordt zij het nieuwe hoogste getal.", "If the measurement is higher, it becomes the new highest number."],
  ],
  'data-grafiek-lezen': [
    ["Een grafiek zet metingen door de tijd naast elkaar, zodat je ziet hoe iets verliep.", "A graph puts measurements side by side over time, so that you see how something went."],
    ["Het gemiddelde is de som gedeeld door het aantal; een uitschieter trekt het mee.", "The average is the sum divided by the count; an outlier pulls it along."],
    ["Kijk altijd waar de staande as begint: ingezoomd lijken kleine verschillen groot.", "Always look at where the vertical axis starts: zoomed in, small differences look big."],
  ],
  'temperatuurlogger': [
    ["Loggen is metingen bewaren door de tijd heen, zodat je achteraf ziet hoe het ging.", "Logging is keeping measurements over time, so that afterwards you see how it went."],
    ["Met de som en het aantal reken je het gemiddelde uit, zonder elke meting te bewaren.", "With the sum and the count you work out the average, without keeping every measurement."],
    ["Het gemiddelde ligt altijd tussen de laagste en de hoogste meting.", "The average always lies between the lowest and the highest measurement."],
  ],
  'vochtgrafiek': [
    ["Ruis is toevallig gewiebel: een sensor geeft nooit twee keer precies hetzelfde getal.", "Noise is random wobbling: a sensor never gives exactly the same number twice."],
    ["Het gemiddelde van een paar metingen vlak na elkaar wiebelt minder dan één meting.", "The average of a few readings right after each other wobbles less than one reading."],
    ["Hoe meer metingen je middelt, hoe rustiger de lijn, maar hoe later je een echte verandering ziet.", "The more readings you average, the calmer the line, but the later you see a real change."],
  ],
  'ventilator': [
    ["Een aansluiting kan ook iets aanzetten: aan is ongeveer 3 volt, uit is 0 volt.", "A pin can also switch something on: on is about 3 volts, off is 0 volts."],
    ["Met een grens laat je het programma beslissen wanneer de ventilator draait.", "With a limit you let the program decide when the fan runs."],
    ["Meten en schakelen samen maken een apparaat dat zichzelf regelt.", "Measuring and switching together make a device that controls itself."],
  ],
  'slagboom': [
    ["Een servo is een motortje dat naar een precieze hoek draait.", "A servo is a small motor that turns to an exact angle."],
    ["Met één opdracht zet je hem op bijvoorbeeld 0 of 90 graden.", "With one instruction you set it to, for example, 0 or 90 degrees."],
    ["Knoppen kunnen zo een slagboom openen en sluiten.", "Buttons can open and close a barrier this way."],
  ],
  'plantenwachter': [
    ["Meten en schakelen samen geven een regelkring.", "Measuring and switching together make a control loop."],
    ["Is de grond droog, dan pompt het bordje water tot de grond weer nat is.", "If the soil is dry, the board pumps water until the soil is wet again."],
    ["Zo houdt een apparaat zelf iets op peil, zonder dat jij oplet.", "That way a device keeps something at the right level by itself, without you watching."],
  ],
  'deuralarm': [
    ["Een schakelaar op een meetaansluiting geeft maar twee getallen: 0 of 1023.", "A switch on a measuring pin gives only two numbers: 0 or 1023."],
    ["Gaat de deur open, dan verandert het getal en kan het programma alarm slaan.", "When the door opens, the number changes and the program can raise the alarm."],
    ["Een zoemer en een plaatje laten zien dat er iets gebeurt.", "A buzzer and a picture show that something is happening."],
  ],
  'codeslot': [
    ["Een variabele telt wat je intikt.", "A variable counts what you type in."],
    ["Bij de laatste knop vergelijk je dat met de geheime code.", "At the last button you compare that with the secret code."],
    ["Klopt het niet, dan begin je weer bij nul.", "If it does not match, you start again from zero."],
  ],
  'verhaal-pico-computer-op-een-chip': [
    ["Een Pico is een computertje op één chip: processor, geheugen en aansluitingen samen.", "A Pico is a little computer on one chip: processor, memory and connections together."],
    ["Een pin als uitgang zet 3,3 volt of 0 volt neer.", "A pin as output puts out 3.3 volts or 0 volts."],
    ["Een pin als ingang leest of er spanning op staat.", "A pin as input reads whether there is voltage on it."],
  ],
  'verhaal-pico-python': [
    ["MicroPython is Python voor kleine bordjes.", "MicroPython is Python for small boards."],
    ["Je schrijft regels tekst, en de Pico voert ze van boven naar beneden uit.", "You write lines of text, and the Pico runs them from top to bottom."],
    ["In de shell zie je wat er gebeurt en kun je zelf een opdracht typen.", "In the shell you see what happens and can type an instruction yourself."],
  ],
  'verhaal-pico-half-aan': [
    ["Een pin staat aan of uit, er zit niets tussen.", "A pin is on or off; there is nothing in between."],
    ["Zet je hem heel snel aan en uit, dan telt alleen het gemiddelde: dat heet PWM.", "If you switch it on and off very fast, only the average counts: that is called PWM."],
    ["Het deel van de tijd dat hij aan is bepaalt hoe fel een lampje is, of welke toon je hoort.", "The share of time it is on decides how bright a light is, or which tone you hear."],
  ],
  'hallo-pico': [
    ["Een programma is een rijtje opdrachten.", "A program is a list of instructions."],
    ["Steeds herhaalt het rijtje, zo lang de Pico stroom heeft.", "Forever repeats the list for as long as the Pico has power."],
    ["Aan, wachten, uit, wachten laat een lampje knipperen.", "On, wait, off, wait makes a light blink."],
  ],
  'lampje-op-het-prikbord': [
    ["Elk pootje van de Pico heeft een nummer, zoals GP15.", "Every pin of the Pico has a number, such as GP15."],
    ["In je programma zeg je welk pootje aan of uit moet.", "In your program you say which pin must be on or off."],
    ["Een lampje op een pootje heeft ook een stroomrem nodig.", "A light on a pin also needs a brake."],
  ],
  'stoplicht-pico': [
    ["Een stoplicht is een vaste volgorde van stappen.", "A traffic light is a fixed order of steps."],
    ["Elke stap heeft zijn eigen tijd.", "Each step has its own time."],
    ["Na de laatste stap begint de volgorde weer opnieuw.", "After the last step the order starts again."],
  ],
  'knop-en-lampje': [
    ["Een ingang leest of er spanning op een pootje staat: 1 of 0.", "An input reads whether there is voltage on a pin: 1 or 0."],
    ["Met Als … anders kies je wat er gebeurt.", "With If … else you choose what happens."],
    ["Het programma kijkt steeds opnieuw, zodat het lampje meteen volgt.", "The program keeps checking, so the light follows straight away."],
  ],
  'teller-in-de-shell': [
    ["Een variabele onthoudt een getal.", "A variable remembers a number."],
    ["Een druk telt één keer, niet zolang je drukt.", "A press counts once, not for as long as you press."],
    ["In de shell zie je de teller veranderen.", "In the shell you see the counter change."],
  ],
  'lichtmeter-pico': [
    ["Sommige pootjes meten een spanning in plaats van alleen 0 of 1.", "Some pins measure a voltage instead of only 0 or 1."],
    ["Meer licht geeft hier een hoger getal.", "Here more light gives a higher number."],
    ["Door het getal steeds te schrijven, zie je de meting veranderen.", "By writing the number again and again, you see the measurement change."],
  ],
  'nachtlampje-pico': [
    ["Een programma kan meten en beslissen.", "A program can measure and decide."],
    ["Het getal waar het omslaat kies je zelf.", "You choose the number where it switches yourself."],
    ["Zet je die grens in een variabele, dan pas je hem makkelijk aan.", "If you put that limit in a variable, you can easily change it."],
  ],
  'verhaal-esp32-wifi': [
    ["Wifi is radio: apparaten praten via de router.", "Wi-Fi is radio: devices talk via the router."],
    ["De router geeft elk apparaat een adres, zoals 192.168.1.42.", "The router gives each device an address, such as 192.168.1.42."],
    ["Een ESP32 kan zelf een webpagina maken en die naar je telefoon sturen: een webserver.", "An ESP32 can make a web page itself and send it to your phone: a web server."],
  ],
  'verhaal-esp32-zonder-cloud': [
    ["De cloud is gewoon computers van een bedrijf, ergens anders.", "The cloud is simply a company’s computers, somewhere else."],
    ["Gaat alles via zo’n bedrijf, dan weet het veel over je huis, en zonder internet werkt het niet.", "If everything goes through such a company, it knows a lot about your home, and without internet it does not work."],
    ["Een apparaat dat alleen in je eigen wifi werkt, houdt je gegevens thuis.", "A device that only works on your own Wi-Fi keeps your data at home."],
  ],
  'verhaal-esp32-zuinig-met-stroom': [
    ["Wifi zenden kost honderden keren meer stroom dan slapen.", "Sending over Wi-Fi uses hundreds of times more current than sleeping."],
    ["In diepe slaap staat bijna alles uit; een klokje wekt het bordje op tijd.", "In deep sleep almost everything is off; a little clock wakes the board on time."],
    ["Even wakker, meten, zenden en weer slapen laat een batterij maanden meegaan.", "Briefly waking, measuring, sending and sleeping again makes a battery last for months."],
  ],
  'schakelaar-esp32': [
    ["Een variabele onthoudt of het lampje aan of uit is.", "A variable remembers whether the light is on or off."],
    ["1 min de oude waarde maakt van 0 een 1 en van 1 een 0.", "1 minus the old value turns 0 into 1 and 1 into 0."],
    ["Zo werkt één knop als aan-uitschakelaar.", "That way one button works as an on-off switch."],
  ],
  'bericht-esp32': [
    ["Twee ESP32’s kunnen rechtstreeks berichten sturen via radio, zonder router (ESP-NOW).", "Two ESP32s can send messages to each other directly by radio, without a router (ESP-NOW)."],
    ["Beide bordjes draaien hetzelfde programma: elk kan zenden en ontvangen.", "Both boards run the same program: each can send and receive."],
    ["Wat binnenkomt staat in een variabele, en die zet je daarna weer op 0.", "What arrives is in a variable, and you then set it back to 0."],
  ],
  'zuinig-meten-esp32': [
    ["Wakker gebruikt de ESP32 veel meer stroom dan in diepe slaap.", "Awake, the ESP32 uses much more current than in deep sleep."],
    ["Kort meten en lang slapen maakt het gemiddelde klein, zodat een batterij veel langer meegaat.", "Measuring briefly and sleeping long makes the average small, so a battery lasts much longer."],
    ["Na diepe slaap begint het programma opnieuw: variabelen zijn dan vergeten.", "After deep sleep the program starts again: variables are forgotten by then."],
  ],
  'lamp-via-telefoon': [
    ["Een webpagina is tekst die een computer op verzoek terugstuurt.", "A web page is text that a computer sends back on request."],
    ["Een knop op de pagina is een verzoek naar een ander adres, zoals /a.", "A button on the page is a request to another address, such as /a."],
    ["Het bordje kijkt welk adres wordt gevraagd en zet het lampje aan of uit.", "The board looks at which address is requested and switches the light on or off."],
  ],
  'meting-op-telefoon': [
    ["Meten en laten zien zijn twee aparte dingen.", "Measuring and showing are two separate things."],
    ["Het programma meet steeds en bewaart de laatste meting.", "The program keeps measuring and stores the latest measurement."],
    ["De webpagina laat de bewaarde meting zien, zodat je hem overal in huis ziet.", "The web page shows the stored measurement, so you can see it anywhere in the house."],
  ],
  'slim-nachtlampje': [
    ["Een slim apparaat heeft een stand, zoals Automatisch of Altijd uit.", "A smart device has a mode, such as Automatic or Always off."],
    ["Per stand gelden andere regels.", "Each mode has different rules."],
    ["Je telefoon kiest de stand, het bordje voert de regels uit.", "Your phone chooses the mode, the board carries out the rules."],
  ],
  'het-neuron': [
    ["Een neuron telt zijn ingangen en zegt ja vanaf een drempel.", "A neuron counts its inputs and says yes from a threshold."],
    ["Met poorten kun je dat nabouwen: hier zegt het ja als minstens twee van de drie ingangen aan staan.", "You can rebuild that with gates: here it says yes when at least two of the three inputs are on."],
    ["Een echt neuron in een AI leert zijn gewichten zelf.", "A real neuron in an AI learns its weights by itself."],
  ],
  'de-toonzoemer': [
    ["Een tikker die honderden keren per seconde aan en uit gaat, hoor je als een toon.", "A ticker that switches on and off hundreds of times per second, you hear as a tone."],
    ["Een kleiner emmertje of een kleinere stroomrem laat de tikker sneller tikken.", "A smaller bucket or a smaller brake makes the ticker tick faster."],
    ["Sneller trillen klinkt hoger: de toonhoogte is hoe vaak per seconde iets trilt.", "Vibrating faster sounds higher: the pitch is how many times per second something vibrates."],
  ],
  'het-neuron-met-stroomremmen': [
    ["Een stroomrem kan een gewicht zijn: een kleine stroomrem laat meer stroom door en telt zwaarder.", "A brake can be a weight: a small brake lets more current through and counts more heavily."],
    ["De stromen van alle ingangen komen samen tot één spanning: de som.", "The currents of all inputs come together into one voltage: the sum."],
    ["Een vergelijker zegt ja als die som boven de drempel van de draaiknop komt.", "A comparator says yes when that sum goes above the threshold set by the knob."],
  ],
  /* Deep dive deel 6: Leren beter laten gaan (18 dec 2026). */
  /* Deep dive deel 7: Een taalmodel van binnen (18 dec 2026). */
  'verhaal-samenstellen-wat-zit-erin': [
    ["De processor rekent en het werkgeheugen onthoudt even.", "The processor calculates and working memory remembers for a while."],
    ["De SSD bewaart alles, ook zonder stroom.", "The SSD stores everything, even without power."],
    ["Het moederbord verbindt alles en de voeding geeft stroom.", "The motherboard connects everything and the power supply gives power."],
  ],
  'verhaal-samenstellen-passen': [
    ["Een processor past alleen in het voetje (socket) waarvoor hij gemaakt is.", "A processor only fits the socket it was made for."],
    ["Werkgeheugen moet de goede soort zijn, zoals DDR4 of DDR5.", "Working memory must be the right kind, such as DDR4 or DDR5."],
    ["De voeding moet wat meer kunnen geven dan nodig, en de kast moet groot genoeg zijn.", "The power supply must deliver a bit more than needed, and the case must be big enough."],
  ],
  'verhaal-samenstellen-opstarten': [
    ["De aanknop geeft het moederbord een seintje, en dat start de voeding.", "The power button signals the motherboard, which starts the power supply."],
    ["De UEFI test processor, geheugen en beeld en zoekt een schijf om van te starten.", "The UEFI tests processor, memory and display and looks for a disk to start from."],
    ["Daarna laadt het besturingssysteem; waar het stopt, zegt welk onderdeel niet werkt.", "Then the operating system loads; where it stops tells you which part is not working."],
  ],
  'verhaal-netwerk-reis-van-een-bericht': [
    ["Een bericht wordt een rij bits.", "A message becomes a row of bits."],
    ["De bits gaan in kleine pakketjes met een adres.", "The bits go into small packets with an address."],
    ["Routers sturen elk pakketje een stukje verder tot het aankomt.", "Routers send each packet a bit further until it arrives."],
  ],
  'verhaal-netwerk-wie-kijkt-mee': [
    ["Onderweg gaat je bericht langs veel computers.", "On the way your message passes many computers."],
    ["Versleuteling maakt het onleesbaar voor iedereen zonder de sleutel.", "Encryption makes it unreadable for anyone without the key."],
    ["De zwakste plek is vaak een mens die een wachtwoord of code weggeeft.", "The weakest point is often a person who gives away a password or code."],
  ],
  'verhaal-netwerk-koper-glas-radio': [
    ["Een bit reist als spanning in koper, als licht in glasvezel of als radiogolf door de lucht.", "A bit travels as voltage in copper, as light in optical fibre or as a radio wave through the air."],
    ["Elke manier heeft zijn eigen afstand, snelheid en storingen.", "Each way has its own distance, speed and interference."],
    ["Niets gaat sneller dan het licht, dus een verre verbinding heeft altijd wat vertraging.", "Nothing is faster than light, so a long-distance link always has some delay."],
  ],
  'het-berichtje-over-de-draad': [
    ["Vier geheugenvakjes in een ketting heten een schuifregister.", "Four memory cells in a chain are called a shift register."],
    ["Bij elke tik neemt elk vakje de bit van zijn buurman over.", "At each tick each cell takes the bit from its neighbour."],
    ["Zo worden bits die na elkaar komen weer een getal naast elkaar, zoals in elke netwerkkaart.", "That way bits that arrive one after another become a number side by side again, as in every network card."],
  ],
  /* Theorie */
  'stroom-en-spanning': [
    ["Spanning is hoe hard de elektronen worden geduwd, in volt.", "Voltage is how hard the electrons are pushed, in volts."],
    ["Stroom is hoeveel elektronen er per seconde langskomen, in ampère.", "Current is how many electrons pass per second, in amperes."],
    ["Stroom is spanning gedeeld door weerstand; een stroomrem beschermt zo het lampje.", "Current is voltage divided by resistance; that is how a brake protects the light."],
  ],
  'geleiders': [
    ["In metaal bewegen elektronen vrij, daarom geleidt koper goed.", "In metal electrons move freely, which is why copper conducts well."],
    ["In plastic, rubber en glas zitten ze vast: dat zijn isolatoren.", "In plastic, rubber and glass they are stuck: those are insulators."],
    ["Silicium is een halfgeleider: je kunt het laten geleiden of niet, en daarom zijn chips ervan gemaakt.", "Silicon is a semiconductor: you can make it conduct or not, which is why chips are made of it."],
  ],
  'n-en-p': [
    ["Een snufje van een andere stof in silicium heet doteren.", "A pinch of another substance in silicon is called doping."],
    ["N-silicium heeft extra elektronen, P-silicium heeft gaten.", "N silicon has extra electrons, P silicon has holes."],
    ["Waar N en P elkaar raken, ontstaat een dun muurtje zonder losse deeltjes.", "Where N and P meet, a thin wall without free particles forms."],
  ],
  'diode-en-led': [
    ["Een diode is P tegen N: stroom gaat er maar één kant door.", "A diode is P against N: current only goes through it one way."],
    ["Bij een lampje (LED) is de lange poot de anode (plus) en de korte de kathode (min).", "On a light (LED) the long leg is the anode (plus) and the short one the cathode (minus)."],
    ["Elke kleur heeft een eigen spanning nodig: rood ongeveer 2 volt, blauw en wit ongeveer 3 volt.", "Each colour needs its own voltage: red about 2 volts, blue and white about 3 volts."],
  ],
  'de-transistor': [
    ["Een NPN-transistor is drie laagjes: N, een dun laagje P en weer N.", "An NPN transistor is three layers: N, a thin layer of P and N again."],
    ["De pootjes heten collector, basis en emitter.", "The legs are called collector, base and emitter."],
    ["Een klein stroompje in de basis laat een veel grotere stroom door: klein stuurt groot.", "A small current into the base lets a much larger current through: small controls large."],
  ],
  'de-lichtsensor': [
    ["Een lichtsensor (LDR) is een stroomrem die verandert met het licht.", "A light sensor (LDR) is a brake that changes with light."],
    ["In het licht remt hij weinig, in het donker heel veel.", "In light it brakes little, in the dark a great deal."],
    ["Stroom kiest de makkelijkste weg, dus in het donker gaat het stuurstroompje naar het stroomdeurtje.", "Current takes the easiest path, so in the dark the control current goes to the valve."],
  ],
  'aan-en-uit': [
    ["Een schakelaar is dicht (1) of open (0).", "A switch is closed (1) or open (0)."],
    ["Twee standen zijn makkelijk uit elkaar te houden, ook als de stroom schommelt.", "Two states are easy to tell apart, even when the current wobbles."],
    ["Met elk lampje erbij verdubbelt het aantal standen.", "With each light added the number of states doubles."],
  ],
  'niet': [
    ["De NIET-poort (NOT) draait alles om: 1 wordt 0 en 0 wordt 1.", "The NOT gate flips everything: 1 becomes 0 and 0 becomes 1."],
    ["Het rondje aan de punt van het teken betekent altijd omgekeerd.", "The little circle at the tip of the symbol always means inverted."],
    ["Twee omkeerders achter elkaar geven terug wat je erin stopte, maar weer sterk.", "Two inverters in a row give back what you put in, but strong again."],
  ],
  'en': [
    ["De EN-poort (AND) geeft alleen 1 als A én B 1 zijn.", "The AND gate only gives 1 when A and B are both 1."],
    ["Twee knoppen achter elkaar werken zo: één open knop stopt alles.", "Two buttons in a row work like this: one open button stops everything."],
    ["Met twee EN-poorten achter elkaar maak je er een met drie ingangen.", "With two AND gates in a row you make one with three inputs."],
  ],
  'of': [
    ["De OF-poort (OR) geeft 1 als A of B 1 is, of allebei.", "The OR gate gives 1 when A or B is 1, or both."],
    ["Twee knoppen naast elkaar werken zo: één dichte knop is genoeg.", "Two buttons side by side work like this: one closed button is enough."],
    ["Alleen 0 en 0 geeft 0.", "Only 0 and 0 gives 0."],
  ],
  'nen': [
    ["NEN (NAND) zegt 1, behalve als A en B allebei 1 zijn.", "NAND says 1, except when A and B are both 1."],
    ["Je bouwt hem met twee stroomdeurtjes achter elkaar.", "You build it with two valves in a row."],
    ["Met alleen NEN-poorten kun je elke andere poort maken, en in een chip is hij het goedkoopst.", "With only NAND gates you can make any other gate, and in a chip it is the cheapest."],
  ],
  'anders': [
    ["ANDERS (XOR) zegt 1 als A en B verschillend staan.", "XOR says 1 when A and B are different."],
    ["Zet je één ingang om, dan verandert het antwoord altijd, zoals bij een traplamp.", "Flip one input and the answer always changes, like a stair light."],
    ["ANDERS rekent in elke opteller het cijfer van de kolom uit.", "XOR works out the digit of the column in every adder."],
  ],
  'meer-poorten': [
    ["OF (OR): één is genoeg; NIET (NOT): omgekeerd.", "OR: one is enough; NOT: inverted."],
    ["NEN (NAND) en NOF (NOR) zijn EN en OF, maar omgekeerd.", "NAND and NOR are AND and OR, but inverted."],
    ["NOF zegt alleen 1 als beide ingangen 0 zijn.", "NOR only says 1 when both inputs are 0."],
  ],
  'poorten-uit-poorten': [
    ["Een omkeerder achter NEN geeft EN; achter NOF geeft OF.", "An inverter after NAND gives AND; after NOR gives OR."],
    ["Een NEN-poort met beide ingangen aan elkaar is een NIET-poort.", "A NAND gate with both inputs tied together is a NOT gate."],
    ["Vier NEN-poorten samen maken een ANDERS-poort (XOR).", "Four NAND gates together make an XOR gate."],
  ],
  'binair-tellen': [
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8.", "Each light is worth twice its right-hand neighbour: 1, 2, 4, 8."],
    ["Tel de waarden op van de lampjes die branden: 1010 is 8 + 2 = 10.", "Add the values of the lights that are on: 1010 is 8 + 2 = 10."],
    ["Met 4 lampjes tel je tot 15, met 8 tot 255; één plek naar links schuiven verdubbelt het getal.", "With 4 lights you count to 15, with 8 to 255; shifting one place left doubles the number."],
  ],
  'het-emmertje': [
    ["Een emmertje (condensator) loopt vol met stroom en weer leeg.", "A bucket (capacitor) fills with current and empties again."],
    ["Een grotere stroomrem of een groter emmertje maakt elke tik langzamer.", "A bigger brake or a bigger bucket makes each tick slower."],
    ["Bij elke tik doet een computer één stap; een laptop tikt miljarden keren per seconde.", "At each tick a computer does one step; a laptop ticks billions of times a second."],
  ],
  'binair-optellen': [
    ["Binair optellen gaat kolom voor kolom, net als op papier.", "Binary addition goes column by column, just like on paper."],
    ["1 + 1 is 10: schrijf 0 en onthoud 1.", "1 + 1 is 10: write 0 and carry 1."],
    ["Je kunt het nakijken door om te rekenen naar gewone getallen.", "You can check it by converting to ordinary numbers."],
  ],
  'aftrekken': [
    ["Een computer trekt af door B om te keren, er 1 bij te tellen en dan op te tellen.", "A computer subtracts by flipping B, adding 1 and then adding."],
    ["Dat werkt omdat 4 bits na 15 rondlopen, zoals een klok na 12.", "That works because 4 bits wrap around after 15, like a clock after 12."],
    ["Zo kan één opteller ook aftrekken; één draadje kiest tussen plus en min.", "That way one adder can also subtract; one wire chooses between plus and minus."],
  ],
  'halve-opteller': [
    ["ANDERS (XOR) geeft het cijfer van de kolom, EN (AND) geeft wat je onthoudt.", "XOR gives the digit of the column, AND gives what you carry."],
    ["1 + 1 is in lampjestaal 10.", "In light language 1 + 1 is 10."],
    ["Een halve opteller telt nog niet mee wat er uit de vorige kolom komt.", "A half adder does not yet count what comes from the previous column."],
  ],
  'hele-opteller': [
    ["Een hele opteller (full adder) telt drie bits op: A, B en de 1 die meereist.", "A full adder adds three bits: A, B and the 1 that travels along."],
    ["Hij bestaat uit twee halve optellers achter elkaar.", "It consists of two half adders one after the other."],
    ["Vier naast elkaar tellen getallen tot 15 op.", "Four side by side add numbers up to 15."],
  ],
  'cijferschermpje': [
    ["Een cijferschermpje (7-segmentdisplay) is zeven lampjes in de vorm van een 8.", "A digit display (7-segment display) is seven lights in the shape of an 8."],
    ["Een vertaler weet bij elk getal welke streepjes aan moeten.", "A translator knows which segments must be on for each number."],
    ["Elk streepje is een eigen lampje met een eigen stroomrem.", "Each segment is its own light with its own brake."],
  ],
  'tot-255': [
    ["Met acht lampjes tel je tot 255.", "With eight lights you count to 255."],
    ["Twee optellers van vier bits aan elkaar geven de 1 die over is door.", "Two four-bit adders linked together pass on the 1 that is left over."],
    ["Is de uitkomst te groot, dan begint hij weer bij 0, net als een teller die rondgaat.", "If the result is too big it starts again at 0, like a counter that wraps around."],
  ],
  'flipflop': [
    ["Twee NOF-poorten (NOR) die elkaars antwoord doorgeven, houden elkaar vast.", "Two NOR gates passing each other’s answer hold each other."],
    ["S (zetten) maakt het lampje aan, R (wissen) maakt het uit.", "S (set) turns the light on, R (reset) turns it off."],
    ["Zo’n flipflop onthoudt één bit; het snelste geheugen bestaat uit miljoenen ervan.", "Such a flip-flop remembers one bit; the fastest memory is made of millions of them."],
  ],
  'lekkend-geheugen': [
    ["Een 1 kun je bewaren als lading in een emmertje (condensator).", "You can store a 1 as charge in a bucket (capacitor)."],
    ["Het emmertje lekt, dus het werkgeheugen ververst elk bit steeds opnieuw.", "The bucket leaks, so working memory refreshes each bit again and again."],
    ["Een emmertje kost minder stroomdeurtjes dan een flipflop, zodat er veel meer geheugen op een chip past.", "A bucket needs fewer valves than a flip-flop, so much more memory fits on a chip."],
  ],
  'schuifregister': [
    ["Over een netwerk komen bits na elkaar, in de computer staan ze naast elkaar.", "Over a network bits arrive one after another; in the computer they sit side by side."],
    ["Een schuifregister is een rij geheugenvakjes die bij elke tik de bit van hun buurman overnemen.", "A shift register is a row of memory cells that take their neighbour’s bit at each tick."],
    ["USB, wifi en netwerkkabels gebruiken allemaal dit idee.", "USB, Wi-Fi and network cables all use this idea."],
  ],
  'een-neuron': [
    ["Een neuron telt hoeveel ingangen aan staan, elk met een gewicht.", "A neuron counts how many inputs are on, each with a weight."],
    ["Komt de som boven de drempel, dan zegt het ja.", "If the sum reaches the threshold, it says yes."],
    ["Met een andere drempel kan een neuron EN (AND) of OF (OR) zijn.", "With a different threshold a neuron can be AND or OR."],
  ],
  'register-en-teller': [
    ["Een D-flipflop kijkt alleen naar D op het moment van de tik.", "A D flip-flop only looks at D at the moment of the tick."],
    ["Vier vakjes met dezelfde tik bewaren een getal: een register.", "Four cells with the same tick store a number: a register."],
    ["Een teller telt bij elke tik één op en houdt zo bij welke programmastap aan de beurt is.", "A counter adds one at each tick and so keeps track of which program step is next."],
  ],
  'kijken-op-de-tik': [
    ["Een geheugenvakje neemt de stand van D alleen over bij de tik.", "A memory cell only takes the state of D at the tick."],
    ["Daarna maakt het niet uit hoe D verandert.", "After that it does not matter how D changes."],
    ["Zo maakt het gewiebel van draadjes vóór de tik niets uit.", "That way wires wobbling before the tick do not matter."],
  ],
  'de-accumulator': [
    ["De accumulator onthoudt het tussenantwoord van een rekenmachine.", "The accumulator remembers a calculator’s intermediate answer."],
    ["Bij een druk op = neemt hij de nieuwe uitkomst over.", "At a press of = it takes the new result."],
    ["Zonder = zou het geheugen duizenden keren per seconde opnieuw optellen.", "Without = the memory would add again thousands of times a second."],
  ],
  'keer-is-vaak-optellen': [
    ["Keer is vaak optellen: 4 × 3 is 3 + 3 + 3 + 3.", "Multiplying is adding often: 4 × 3 is 3 + 3 + 3 + 3."],
    ["Een teller telt af hoe vaak het nog moet; bij 0 stopt de machine zelf.", "A counter counts down how many more times are needed; at 0 the machine stops itself."],
    ["Echte processors zijn slimmer: ze schuiven en tellen alleen de nodige stukken op.", "Real processors are smarter: they shift and only add the pieces they need."],
  ],
  'delen-is-vaak-aftrekken': [
    ["Delen is aftrekken zo vaak als het past.", "Dividing is subtracting as often as it fits."],
    ["De teller is het antwoord, wat in het geheugen overblijft is de rest.", "The counter is the answer, what is left in memory is the remainder."],
    ["Moet het rekenhart lenen, dan past het niet meer en stopt de machine.", "When the arithmetic heart has to borrow, it no longer fits and the machine stops."],
  ],
  'van-bits-naar-cijfers': [
    ["Mensen lezen liever gewone cijfers dan lampjestaal.", "People prefer to read ordinary digits rather than light language."],
    ["Een kopie telt af terwijl tientellers optellen, tot de cijfers kloppen.", "A copy counts down while decimal counters count up, until the digits are right."],
    ["Een vasthouder toont het getal pas als het tellen klaar is.", "A holder only shows the number once the counting is done."],
  ],
  'rekenblok': [
    ["Het rekenblok (ALU) kan optellen, aftrekken, EN, OF en ANDERS.", "The arithmetic block (ALU) can add, subtract, AND, OR and XOR."],
    ["Bij EN, OF en ANDERS werkt elke kolom los van de andere.", "With AND, OR and XOR each column works separately from the others."],
    ["Met EN kun je bits uitkiezen die je wilt bekijken.", "With AND you can pick out the bits you want to look at."],
  ],
  'de-processor': [
    ["Een processor haalt bij elke tik een opdracht op, begrijpt hem en voert hem uit.", "At each tick a processor fetches an instruction, decodes it and carries it out."],
    ["Hij bestaat uit een tikker, een teller, geheugen, een rekenblok en registers.", "It consists of a ticker, a counter, memory, an arithmetic block and registers."],
    ["Met een ander programma doet dezelfde processor ander werk.", "With a different program the same processor does different work."],
  ],
  'een-opdracht-onthouden': [
    ["Voor +, −, × en ÷ zijn twee bits genoeg.", "For +, −, × and ÷ two bits are enough."],
    ["Een knop zet die bits in een geheugenvakje: het opdrachtregister.", "A button puts those bits in a memory cell: the instruction register."],
    ["Zo weet de machine nog wat je wilde nadat je de knop loslaat.", "That way the machine still knows what you wanted after you release the button."],
  ],
  'laatjes-met-nummers': [
    ["Een geheugenchip is een kast met genummerde laatjes; het nummer is het adres.", "A memory chip is a cabinet of numbered drawers; the number is the address."],
    ["Met 4 adresdraadjes kies je uit 16 laatjes, met 8 uit 256.", "With 4 address wires you choose from 16 drawers, with 8 from 256."],
    ["Op de bus mag maar één blokje tegelijk praten.", "Only one block at a time may talk on the bus."],
  ],
  'de-vinger-die-aanwijst': [
    ["De programmateller wijst de plek aan van de opdracht die nu aan de beurt is.", "The program counter points to the place of the instruction that is next."],
    ["Bij elke tik telt hij één op.", "At each tick it adds one."],
    ["Een kiezer laat jou de plek kiezen om een programma in te typen.", "A selector lets you choose the place to type in a program."],
  ],
  'opdracht-voor-opdracht': [
    ["Halen: de opdracht gaat in het opdrachtregister en de teller telt één verder.", "Fetch: the instruction goes into the instruction register and the counter moves on one."],
    ["Doen: de besturing voert de opdracht uit.", "Execute: the control carries out the instruction."],
    ["Halen en doen gebruiken allebei de bus, daarom gebeuren ze na elkaar.", "Fetch and execute both use the bus, so they happen one after the other."],
  ],
  'een-getal-als-opdracht': [
    ["Een opdracht is één getal: de grote helft is het opdrachtnummer, de kleine helft de plek.", "An instruction is one number: the big half is the instruction number, the small half the place."],
    ["De vertaler maakt bij elk nummer één stuurdraadje laag.", "The translator pulls one control wire low for each number."],
    ["Laad haalt een getal in het werkgetal, Toon zet het werkgetal op de uitgang.", "Load brings a number into the working number, Show puts the working number on the output."],
  ],
  'het-rekenhart-van-de-computer': [
    ["Plus rekent werkgetal plus het getal van een plek; de uitkomst gaat terug in het werkgetal.", "Plus calculates working number plus the number from a place; the result goes back into the working number."],
    ["Min is omgekeerd plus: bits omdraaien en 1 erbij.", "Minus is inverted plus: flip the bits and add 1."],
    ["Een kiezer bepaalt of het werkgetal de bus of de som overneemt.", "A selector decides whether the working number takes the bus or the sum."],
  ],
  'herhalen-en-beslissen': [
    ["Spring zet een nieuwe plek in de programmateller.", "Jump puts a new place into the program counter."],
    ["Spring als over springt alleen als het vlaggetje aan staat: zo beslist een programma.", "Jump if over only jumps when the flag is on: that is how a program decides."],
    ["Bewaar zet het werkgetal terug in het geheugen en Stop houdt de tik tegen.", "Store puts the working number back in memory and Stop holds back the tick."],
  ],
  'keer-zonder-keer': [
    ["Met een lus kun je keer rekenen zonder keer-opdracht.", "With a loop you can multiply without a multiply instruction."],
    ["Software is een slimme volgorde van simpele opdrachten.", "Software is a clever sequence of simple instructions."],
    ["Ook apps bestaan uit laden, rekenen, vergelijken, springen en bewaren, alleen miljoenen keren.", "Apps too consist of loading, calculating, comparing, jumping and storing, only millions of times."],
  ],
  'toetsen-worden-getallen': [
    ["Zestien toetsen passen precies in vier bits.", "Sixteen keys fit exactly into four bits."],
    ["Bij elke toets schuift het getal vier bits op en komt de nieuwe toets erbij.", "At each key the number shifts four bits and the new key is added."],
    ["Een knop stuitert bij één druk; een stroomrem en een condensator zorgen dat één druk één toets is.", "A button bounces with one press; a brake and a capacitor make sure one press is one key."],
  ],
  'letters-zijn-getallen': [
    ["Voor een computer is een letter een getal: A is 65, H is 72.", "To a computer a letter is a number: A is 65, H is 72."],
    ["Het lettervenster tekent bij elk getal de letter en weet waar de volgende komt.", "The character display draws the letter for each number and knows where the next one goes."],
    ["Unicode is een lijst met meer dan honderdvijftigduizend tekens, ook voor andere schriften.", "Unicode is a list of more than a hundred and fifty thousand characters, also for other scripts."],
  ],
  'beslissen-op-nul': [
    ["Spring als nul springt als het werkgetal 0 is.", "Jump if zero jumps when the working number is 0."],
    ["OF-poorten (OR) kijken samen of er ergens een 1 in het werkgetal staat.", "OR gates check together whether there is a 1 anywhere in the working number."],
    ["Zo stopt een lus precies op tijd, ook als hij nul keer rond moet.", "That way a loop stops exactly on time, even if it must run zero times."],
  ],
  'geheugen-zonder-stroom': [
    ["Werkgeheugen (RAM) en registers vergeten alles zonder stroom.", "Working memory (RAM) and registers forget everything without power."],
    ["Een EEPROM houdt lading achter een isolerend laagje jarenlang vast.", "An EEPROM holds charge behind an insulating layer for years."],
    ["Schrijven is traag en elke plek slijt na zo’n honderdduizend keer.", "Writing is slow and each place wears out after about a hundred thousand writes."],
  ],
  'data-hoe-een-database-zoekt': [
    ["Een database bewaart gegevens in tabellen met rijen, kolommen en een uniek nummer per rij.", "A database keeps data in tables with rows, columns and a unique number per row."],
    ["Met een geordend register (index) vindt een database één rij tussen een miljoen in ongeveer twintig stappen.", "With a sorted index a database finds one row among a million in about twenty steps."],
    ["Een transactie zorgt dat een wijziging óf helemaal lukt, óf helemaal wordt teruggedraaid.", "A transaction ensures a change either succeeds completely or is rolled back completely."],
  ],
  'data-tabellen-en-valkuilen': [
    ["In een rekenblad rekenen formules alle uitkomsten en grafieken meteen opnieuw uit zodra één getal verandert.", "In a spreadsheet formulas recalculate every result and chart straight away when one number changes."],
    ["Eén heel hoge of lage uitschieter verschuift het gemiddelde sterk, terwijl de mediaan rustig in het midden blijft.", "One very high or low outlier shifts the average strongly, while the median stays calmly in the middle."],
    ["Twee cijfers die samen oplopen hebben samenhang, maar dat bewijst nog niet dat het ene het andere veroorzaakt.", "Two figures rising together have correlation, yet that does not prove one causes the other."],
  ],
  'data-tekens-en-emojis': [
    ["Unicode geeft elk teken en elke emoji ter wereld één vast nummer in één gedeelde lijst.", "Unicode gives every character and emoji in the world one fixed number in one shared list."],
    ["UTF-8 slaat gewone letters op in één byte en gebruikt twee tot vier bytes voor accenten, andere schriften en emoji’s.", "UTF-8 stores ordinary letters in one byte and uses two to four bytes for accents, other scripts and emojis."],
    ["Alleen het Unicode-nummer reist mee; elk apparaat tekent uit zijn eigen lettertype hoe de emoji eruitziet.", "Only the Unicode number travels; each device draws how the emoji looks from its own font."],
  ],
  'prog-code-van-anderen': [
    ["Bijna elke moderne app en website bouwt voort op bestaande open-source bibliotheken van anderen.", "Almost every modern app and website builds on existing open-source libraries made by others."],
    ["Eén beveiligingslek in een veelgebruikte bouwsteen kan tegelijk heel veel websites kwetsbaar maken.", "One security hole in a widely used building block can make many websites vulnerable at once."],
    ["Overzicht houden op gebruikte versies en snel beveiligingsupdates testen houdt de softwareketen veilig.", "Keeping track of used versions and testing security updates promptly keeps the software chain safe."],
  ],
};
