/**
 * Rekenen met lampjes: het instappad dat zo eenvoudig mogelijk laat zien hoe je met schakelaars en lampjes rekent.
 * Zes kijklessen met uitleg, een proefje op het scherm en vragen, plus de Rekenspeelplaats (src/reken.ts).
 * Bij elke les hoort een bouwles uit Computer bouwen waarin je het echt maakt (bouw).
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen';

export const REKEN_CHAPTER_ID = 14;
export const REKEN_CHAPTER = { key: String(REKEN_CHAPTER_ID), title: ['Rekenen met lampjes', 'Calculating with lights'] as Words, sub: ['Van een schakelaar en een lampje tot plus, min, keer en delen', 'From a switch and a light to plus, minus, times and divide'] as Words, icon: 'calc' };

/** De opdrachten in de proefjes. */
export const NUMBER_TARGETS = [5, 9, 14];
export const PLUS_TASK = { a: 6, b: 7 };
export const MIN_TASK = { a: 12, b: 5 };
export const KEER_TASK = { a: 3, b: 5 };
export const DELEN_TASK = { a: 13, b: 4 };

/** Uitstapjes: bij deze bouwlessen staat een kaart naar de kijkles die het eenvoudig laat zien. */
export const REKEN_LINKS: Record<string, string> = {
  'de-seinlamp': 'reken-schakelaar-en-lampje',
  'het-geheime-slot': 'reken-schakelaar-en-lampje',
  'geheimtaal-van-lampjes': 'reken-lampjes-zijn-getallen',
  'optellen-met-lampjes': 'reken-optellen',
  'de-rekenmachine': 'reken-optellen',
  'plus-en-min': 'reken-aftrekken',
  'rekenen-tot-255': 'reken-aftrekken',
  'de-telmachine': 'reken-keer',
  'keer-met-de-tikker': 'reken-keer',
  'delen-met-rest': 'reken-delen',
};

const q = (qq: Words, opts: Words[], why: Words) => ({ q: qq, opts, a: 0, why });

export const REKEN_LESSONS: PcLesson[] = [
  {
    slug: 'reken-schakelaar-en-lampje',
    title: ['Een schakelaar en een lampje', 'A switch and a light'],
    goal: ['Zie hoe een schakelaar een lampje aan en uit zet, en wat er gebeurt met twee schakelaars.', 'See how a switch turns a light on and off, and what happens with two switches.'],
    learn: ['Een lampje is aan (1) of uit (0). Met twee schakelaars kun je al kiezen: allebei, of één is genoeg.', 'A light is on (1) or off (0). With two switches you can already choose: both, or one is enough.'],
    bouw: 'de-seinlamp',
    cards: [
      { h: ['Stroom loopt in een rondje', 'Current flows in a loop'], p: ['Stroom gaat van de plus van de batterij, door het lampje, terug naar de min. Is het rondje ergens open, dan stopt de stroom en is het lampje uit.', 'Current goes from the plus of the battery, through the light, back to the minus. If the loop is open anywhere, the current stops and the light is off.'] },
      { h: ['Een schakelaar is een brug', 'A switch is a bridge'], p: ['Een schakelaar maakt het rondje dicht of open. Dicht: het lampje brandt. Open: het lampje is uit. Een computer noemt aan 1 en uit 0. Meer heeft hij niet.', 'A switch closes or opens the loop. Closed: the light is on. Open: the light is off. A computer calls on 1 and off 0. That is all it has.'] },
      { h: ['Twee schakelaars', 'Two switches'], p: ['Zet je twee schakelaars na elkaar, dan moeten ze allebei dicht: dat heet EN (AND). Zet je ze naast elkaar, dan is één genoeg: dat heet OF (OR). Met zulke keuzes gaat een computer straks rekenen.', 'Put two switches one after the other and both must be closed: that is called AND. Put them side by side and one is enough: that is called OR. With choices like these a computer will soon calculate.'] },
    ],
    widget: { w: 'kring', h: ['Zet de schakelaars om', 'Flip the switches'], p: ['Tik op A en B. Wissel tussen na elkaar en naast elkaar.', 'Tap A and B. Switch between one after the other and side by side.'], goal: ['Laat het lampje branden met de schakelaars na elkaar, en daarna naast elkaar met maar één schakelaar dicht.', 'Light the lamp with the switches one after the other, and then side by side with only one switch closed.'] },
    quiz: [
      q(['Wat doet een schakelaar die dicht is?', 'What does a closed switch do?'], [['Hij maakt het rondje dicht, dus het lampje brandt', 'It closes the loop, so the light is on'], ['Hij houdt de stroom tegen', 'It blocks the current'], ['Hij maakt het lampje feller', 'It makes the light brighter']], ['Dicht betekent: de brug ligt erover. De stroom kan rond en het lampje gaat aan.', 'Closed means: the bridge is in place. The current can flow round and the light comes on.']),
      q(['Twee schakelaars staan na elkaar. A is dicht, B is open. Brandt het lampje?', 'Two switches are one after the other. A is closed, B is open. Is the light on?'], [['Nee, B houdt het rondje open', 'No, B keeps the loop open'], ['Ja, A is dicht', 'Yes, A is closed'], ['Een beetje', 'A little']], ['Na elkaar moeten ze allebei dicht zijn. Dat is EN (AND).', 'One after the other, both must be closed. That is AND.']),
      q(['Hoe noemt een computer een lampje dat brandt?', 'What does a computer call a light that is on?'], [['1', '1'], ['0', '0'], ['2', '2']], ['Aan is 1 en uit is 0. Met alleen die twee kan een computer alles.', 'On is 1 and off is 0. With only those two a computer can do everything.']),
    ],
  },
  {
    slug: 'reken-lampjes-zijn-getallen',
    title: ['Lampjes zijn getallen', 'Lights are numbers'],
    goal: ['Maak getallen met vier lampjes.', 'Make numbers with four lights.'],
    learn: ['Elk lampje heeft een waarde: 8, 4, 2 en 1. Tel de lampjes op die aan zijn, en je hebt het getal.', 'Each light has a value: 8, 4, 2 and 1. Add up the lights that are on, and you have the number.'],
    bouw: 'geheimtaal-van-lampjes',
    cards: [
      { h: ['Eén lampje is te weinig', 'One light is not enough'], p: ['Met één lampje kun je alleen 0 of 1 zeggen. Wil je verder tellen, dan zet je lampjes naast elkaar.', 'With one light you can only say 0 or 1. To count further, you put lights next to each other.'] },
      { h: ['Elk lampje is dubbel zoveel waard', 'Each light is worth double'], p: ['Het rechter lampje is 1 waard. Het lampje links ervan 2, dan 4, dan 8. Steeds twee keer zoveel als de buurman.', 'The right light is worth 1. The light to its left 2, then 4, then 8. Always twice as much as its neighbour.'] },
      { h: ['Tel op wat brandt', 'Add up what is lit'], p: ['Branden 4 en 1? Dan is het getal 5. Branden ze alle vier? Dan is het 8 + 4 + 2 + 1 = 15. Dit heet binair (tweetallig): tellen met alleen 0 en 1.', 'Are 4 and 1 lit? Then the number is 5. All four lit? Then it is 8 + 4 + 2 + 1 = 15. This is called binary: counting with only 0 and 1.'] },
    ],
    widget: { w: 'getal', h: ['Maak het getal', 'Make the number'], p: ['Tik op de lampjes tot je het getal hebt.', 'Tap the lights until you have the number.'], goal: ['Maak 5, dan 9 en dan 14.', 'Make 5, then 9 and then 14.'] },
    quiz: [
      q(['Welke lampjes branden bij het getal 6?', 'Which lights are on for the number 6?'], [['4 en 2', '4 and 2'], ['6 lampjes', '6 lights'], ['8 en 1', '8 and 1']], ['4 + 2 = 6. Elk lampje doet één keer mee.', '4 + 2 = 6. Each light takes part once.']),
      q(['Wat is het grootste getal met vier lampjes?', 'What is the largest number with four lights?'], [['15', '15'], ['4', '4'], ['16', '16']], ['8 + 4 + 2 + 1 = 15. Voor 16 heb je een vijfde lampje nodig.', '8 + 4 + 2 + 1 = 15. For 16 you need a fifth light.']),
      q(['Een vijfde lampje komt links erbij. Wat is het waard?', 'A fifth light is added on the left. What is it worth?'], [['16', '16'], ['10', '10'], ['9', '9']], ['Steeds dubbel: 1, 2, 4, 8, 16.', 'Always double: 1, 2, 4, 8, 16.']),
    ],
  },
  {
    slug: 'reken-optellen',
    title: ['Plus met lampjes', 'Plus with lights'],
    goal: ['Tel twee getallen op, kolom voor kolom, zoals op papier.', 'Add two numbers, column by column, just like on paper.'],
    learn: ['1 + 1 past niet in één lampje: je schrijft 0 op en geeft 1 door aan de buurman. Twee poortwachters doen dat voor je.', '1 + 1 does not fit in one light: you write 0 and pass 1 on to the neighbour. Two gatekeepers do that for you.'],
    bouw: 'optellen-met-lampjes',
    cards: [
      { h: ['Optellen per kolom', 'Adding per column'], p: ['Op papier tel je van rechts naar links, kolom voor kolom. Met lampjes doe je precies hetzelfde. 0 + 0 = 0, 0 + 1 = 1 en 1 + 0 = 1.', 'On paper you add from right to left, column by column. With lights you do exactly the same. 0 + 0 = 0, 0 + 1 = 1 and 1 + 0 = 1.'] },
      { h: ['1 + 1 = 10', '1 + 1 = 10'], p: ['1 + 1 is twee. Dat past niet in één lampje. Je zet het lampje uit en geeft 1 door aan het lampje links, dat twee keer zoveel waard is. Net als 5 + 5 = 10 op papier: 0 opschrijven, 1 onthouden.', '1 + 1 is two. That does not fit in one light. You turn the light off and pass 1 to the light on the left, which is worth twice as much. Just like 5 + 5 = 10 on paper: write 0, carry 1.'] },
      { h: ['Twee poortwachters', 'Two gatekeepers'], p: ['Per kolom zijn er twee poortwachters. ANDERS (XOR) zegt 1 als precies één ingang 1 is: dat is het cijfer. EN (AND) zegt 1 als ze allebei 1 zijn: dat is wat je doorgeeft. Meer is optellen niet.', 'Each column has two gatekeepers. XOR says 1 if exactly one input is 1: that is the digit. AND says 1 if both are 1: that is what you carry. That is all adding is.'] },
    ],
    widget: { w: 'plus', h: ['Tel op met lampjes', 'Add with lights'], p: ['Zet getal A en getal B met de lampjes. Onderaan zie je het antwoord, en bovenaan wat er wordt doorgegeven.', 'Set number A and number B with the lights. At the bottom you see the answer, and at the top what is carried.'], goal: ['Reken 6 + 7 uit.', 'Work out 6 + 7.'] },
    quiz: [
      q(['Wat is 1 + 1 met lampjes?', 'What is 1 + 1 with lights?'], [['10: dit lampje uit, de buurman aan', '10: this light off, the neighbour on'], ['2: het lampje brandt dubbel zo fel', '2: the light shines twice as bright'], ['11', '11']], ['Twee past niet in één lampje. Je geeft 1 door aan het lampje dat 2 waard is.', 'Two does not fit in one light. You pass 1 to the light worth 2.']),
      q(['Welke poortwachter geeft het cijfer van een kolom?', 'Which gatekeeper gives the digit of a column?'], [['ANDERS (XOR)', 'XOR'], ['EN (AND)', 'AND'], ['NIET (NOT)', 'NOT']], ['ANDERS zegt 1 als precies één ingang 1 is. Bij 1 + 1 zegt hij 0, want je schrijft 0 op.', 'XOR says 1 if exactly one input is 1. For 1 + 1 it says 0, because you write 0.']),
      q(['Je telt 15 + 1 op met vier lampjes. Wat gebeurt er?', 'You add 15 + 1 with four lights. What happens?'], [['Er is een vijfde lampje nodig: het antwoord is 16', 'A fifth light is needed: the answer is 16'], ['Het antwoord is 15', 'The answer is 15'], ['Alle lampjes gaan aan', 'All the lights come on']], ['Alle vier geven ze 1 door, tot er links één overblijft. Dat is het lampje van 16.', 'All four pass on 1, until one is left over on the left. That is the light for 16.']),
    ],
  },
  {
    slug: 'reken-aftrekken',
    title: ['Min met lampjes', 'Minus with lights'],
    goal: ['Haal een getal van een ander af, met lenen, zoals op papier.', 'Take one number away from another, with borrowing, just like on paper.'],
    learn: ['Aftrekken gaat ook kolom voor kolom. Is een kolom te klein, dan leen je 1 van de buurman. Een chip doet het slimmer: hij telt het omgekeerde op.', 'Subtracting also goes column by column. If a column is too small, you borrow 1 from the neighbour. A chip does it more cleverly: it adds the opposite.'],
    bouw: 'plus-en-min',
    cards: [
      { h: ['Weghalen per kolom', 'Taking away per column'], p: ['1 − 0 = 1, 1 − 1 = 0 en 0 − 0 = 0. Dat is makkelijk. Alleen 0 − 1 lukt niet zomaar.', '1 − 0 = 1, 1 − 1 = 0 and 0 − 0 = 0. That is easy. Only 0 − 1 does not work just like that.'] },
      { h: ['Lenen bij de buurman', 'Borrowing from the neighbour'], p: ['Bij 0 − 1 leen je 1 van het lampje links. Dat is hier 2 waard, dus 2 − 1 = 1. De buurman heeft er nu wel één minder. Op papier doe je hetzelfde bij 20 − 7.', 'For 0 − 1 you borrow 1 from the light on the left. Here it is worth 2, so 2 − 1 = 1. The neighbour now has one less. On paper you do the same for 20 − 7.'] },
      { h: ['Zo doet een chip het', 'How a chip does it'], p: ['Een rekenchip heeft geen apart aftrekblok. Hij draait alle lampjes van B om, telt er 1 bij en gebruikt dan gewoon de opteller. Dat trucje heet tweecomplement.', 'A calculator chip has no separate subtracting block. It flips all the lights of B, adds 1 and then just uses the adder. That trick is called two’s complement.'] },
    ],
    widget: { w: 'min', h: ['Trek af met lampjes', 'Subtract with lights'], p: ['Zet getal A en getal B. Onderaan zie je wat overblijft, en bovenaan waar je moest lenen.', 'Set number A and number B. At the bottom you see what is left, and at the top where you had to borrow.'], goal: ['Reken 12 − 5 uit.', 'Work out 12 − 5.'] },
    quiz: [
      q(['Wat doe je bij 0 − 1 in een kolom?', 'What do you do for 0 − 1 in a column?'], [['Je leent 1 van het lampje links', 'You borrow 1 from the light on the left'], ['Je schrijft −1 op', 'You write −1'], ['Je slaat de kolom over', 'You skip the column']], ['Het lampje links is twee keer zoveel waard. Met die 2 kun je wel 1 weghalen.', 'The light on the left is worth twice as much. With that 2 you can take away 1.']),
      q(['Wat is 7 − 7?', 'What is 7 − 7?'], [['0: alle lampjes uit', '0: all lights off'], ['7', '7'], ['14', '14']], ['Alles wat aan was, wordt weggehaald.', 'Everything that was on is taken away.']),
      q(['Hoe trekt een rekenchip af?', 'How does a calculator chip subtract?'], [['Hij draait B om, telt er 1 bij en telt op', 'It flips B, adds 1 and adds up'], ['Met een apart aftrekblok', 'With a separate subtracting block'], ['Dat kan een chip niet', 'A chip cannot do that']], ['Zo kan dezelfde opteller ook aftrekken. Dat bouw je in Plus en min.', 'That way the same adder can also subtract. You build that in Plus and minus.']),
    ],
  },
  {
    slug: 'reken-keer',
    title: ['Keer met lampjes', 'Times with lights'],
    goal: ['Reken keer door vaak op te tellen, en zie waarom keer 2 schuiven is.', 'Multiply by adding often, and see why times 2 is shifting.'],
    learn: ['3 × 5 is 5 + 5 + 5. Een teller houdt bij hoe vaak. Keer 2 is nog makkelijker: alle lampjes schuiven één plek naar links.', '3 × 5 is 5 + 5 + 5. A counter keeps track of how often. Times 2 is even easier: all the lights shift one place to the left.'],
    bouw: 'keer-met-de-tikker',
    cards: [
      { h: ['Keer is vaak optellen', 'Times is adding often'], p: ['3 × 5 betekent: tel drie keer 5 op. 5 + 5 + 5 = 15. Een rekenmachine met alleen een opteller kan dus ook keer, als hij maar weet hoe vaak.', '3 × 5 means: add 5 three times. 5 + 5 + 5 = 15. A calculator with only an adder can therefore also multiply, as long as it knows how often.'] },
      { h: ['Een teller telt mee', 'A counter counts along'], p: ['Een teller begint op 3 en telt bij elke optelling 1 af. Staat hij op 0, dan stopt de machine. Wat er dan staat, is het antwoord.', 'A counter starts at 3 and counts down 1 at every addition. When it reaches 0, the machine stops. What is there then is the answer.'] },
      { h: ['Keer 2 is schuiven', 'Times 2 is shifting'], p: ['Schuif alle lampjes één plek naar links. Elk lampje is daar twee keer zoveel waard, dus het getal is verdubbeld. Net als bij gewone cijfers: een 0 erachter is keer 10.', 'Shift all the lights one place to the left. Each light is worth twice as much there, so the number has doubled. Just like ordinary digits: a 0 at the end is times 10.'] },
    ],
    widget: { w: 'keer', h: ['Reken keer, stap voor stap', 'Multiply, step by step'], p: ['Kies twee getallen en druk op Tel op tot de teller op 0 staat. Probeer daarna Schuif naar links.', 'Choose two numbers and press Add until the counter is at 0. Then try Shift left.'], goal: ['Reken 3 × 5 uit, stap voor stap.', 'Work out 3 × 5, step by step.'] },
    quiz: [
      q(['Hoe reken je 4 × 3 met alleen een opteller?', 'How do you work out 4 × 3 with only an adder?'], [['Tel vier keer 3 op', 'Add 3 four times'], ['Tel 4 en 3 op', 'Add 4 and 3'], ['Dat kan niet', 'That is not possible']], ['3 + 3 + 3 + 3 = 12. De teller zorgt dat het precies vier keer gebeurt.', '3 + 3 + 3 + 3 = 12. The counter makes sure it happens exactly four times.']),
      q(['Je schuift de lampjes van 5 één plek naar links. Welk getal krijg je?', 'You shift the lights of 5 one place to the left. What number do you get?'], [['10', '10'], ['6', '6'], ['50', '50']], ['Elk lampje is links twee keer zoveel waard: 5 × 2 = 10.', 'Each light is worth twice as much on the left: 5 × 2 = 10.']),
      q(['Wanneer stopt de machine met optellen?', 'When does the machine stop adding?'], [['Als de teller op 0 staat', 'When the counter is at 0'], ['Als alle lampjes branden', 'When all the lights are on'], ['Na tien keer', 'After ten times']], ['De teller telt af hoe vaak er nog opgeteld moet worden.', 'The counter counts down how many more additions are needed.']),
    ],
  },
  {
    slug: 'reken-delen',
    title: ['Delen met lampjes', 'Dividing with lights'],
    goal: ['Deel door vaak af te trekken, en zie wat de rest is.', 'Divide by subtracting often, and see what the remainder is.'],
    learn: ['13 ÷ 4: haal 4 eraf zolang het past. Een teller telt hoe vaak: 3 keer. Wat overblijft is de rest: 1. Delen door 2 is schuiven naar rechts.', '13 ÷ 4: take 4 away as long as it fits. A counter counts how often: 3 times. What is left is the remainder: 1. Dividing by 2 is shifting right.'],
    bouw: 'delen-met-rest',
    cards: [
      { h: ['Delen is: hoe vaak past het?', 'Dividing is: how often does it fit?'], p: ['13 ÷ 4 vraagt: hoe vaak past 4 in 13? Haal 4 eraf: 9. Nog eens: 5. Nog eens: 1. Nu past 4 er niet meer in.', '13 ÷ 4 asks: how often does 4 fit into 13? Take 4 away: 9. Again: 5. Again: 1. Now 4 no longer fits.'] },
      { h: ['De teller en de rest', 'The counter and the remainder'], p: ['Een teller telt elke keer dat je aftrekt 1 op. Hij staat op 3: dat is het antwoord. Wat er overbleef, 1, is de rest. 13 ÷ 4 = 3 rest 1.', 'A counter adds 1 every time you subtract. It is at 3: that is the answer. What was left, 1, is the remainder. 13 ÷ 4 = 3 remainder 1.'] },
      { h: ['Delen door 2 is schuiven', 'Dividing by 2 is shifting'], p: ['Schuif alle lampjes één plek naar rechts. Elk lampje is daar half zoveel waard. Het lampje dat er rechts af valt, is de rest: 1 bij een oneven getal, 0 bij een even getal.', 'Shift all the lights one place to the right. Each light is worth half as much there. The light that falls off on the right is the remainder: 1 for an odd number, 0 for an even number.'] },
    ],
    widget: { w: 'delen', h: ['Deel, stap voor stap', 'Divide, step by step'], p: ['Kies twee getallen en druk op Haal eraf zolang het past. Probeer daarna Schuif naar rechts.', 'Choose two numbers and press Take away as long as it fits. Then try Shift right.'], goal: ['Reken 13 ÷ 4 uit: hoe vaak, en wat is de rest?', 'Work out 13 ÷ 4: how often, and what is the remainder?'] },
    quiz: [
      q(['Wat is 10 ÷ 3?', 'What is 10 ÷ 3?'], [['3 rest 1', '3 remainder 1'], ['3', '3'], ['7', '7']], ['10 − 3 − 3 − 3 = 1. Drie keer paste het, 1 bleef over.', '10 − 3 − 3 − 3 = 1. It fitted three times, 1 was left.']),
      q(['Wat telt de teller bij delen?', 'What does the counter count when dividing?'], [['Hoe vaak je hebt afgetrokken', 'How often you subtracted'], ['Hoeveel lampjes branden', 'How many lights are on'], ['De rest', 'The remainder']], ['Het aantal keer aftrekken is het antwoord van de deling.', 'The number of subtractions is the answer to the division.']),
      q(['Je schuift 7 één plek naar rechts. Wat krijg je?', 'You shift 7 one place to the right. What do you get?'], [['3, en het lampje van 1 valt eraf als rest', '3, and the light for 1 falls off as remainder'], ['14', '14'], ['3,5', '3.5']], ['7 ÷ 2 = 3 rest 1. Lampjes kennen geen halve getallen.', '7 ÷ 2 = 3 remainder 1. Lights know no half numbers.']),
    ],
  },
];
