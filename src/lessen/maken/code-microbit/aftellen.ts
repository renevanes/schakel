import { codeles } from '../../codeles.ts';
import { P, digitOn, img } from './hulp.ts';
import { isImage } from '../../../code-core.ts';

export default codeles({
  slug: 'aftellen', hoofdstuk: 'herhalen',
  titel: ['Aftellen voor de lancering', 'Countdown to launch'],
  doel: ['Druk op A en het bordje telt af van 5 naar 1. Daarna verschijnt een pijl omhoog: lancering!', 'Press A and the board counts down from 5 to 1. Then an arrow up appears: launch!'],
  wat: ['Je laat het bordje iets een paar keer herhalen, en telt daarbij omlaag, zoals bij een raketlancering.', 'You make the board repeat something a few times, counting down as it goes, like at a rocket launch.'],
  leer: ['Herhaal voert een rijtje een vast aantal keer uit. Met een variabele weet je bij welke ronde je bent.', 'Repeat runs a list a fixed number of times. With a variable you know which round you are in.'],
  stappen: [
    { text: ['Zet in Bij knop A het blok Zet aftel op 5.', 'Put the block Set countdown to 5 in On button A.'], why: ['Het aftellen begint bij 5. Doordat het in Bij knop A staat, kun je steeds opnieuw beginnen. Elke druk zet het vakje eerst weer terug op 5. Het getal staat dan klaar, maar je ziet het nog niet.', 'The countdown starts at 5. Because it is in On button A, you can start over again and again. Every press first puts the box back to 5. The number is then ready, but you do not see it yet.'] },
    { text: ['Zet eronder Herhaal 5 keer. Zet daarin Toon getal met aftel, Wacht 1000 en Verhoog aftel met -1.', 'Below it put Repeat 5 times. Inside it put Show number with countdown, Wait 1000 and Change countdown by -1.'], why: ['Elke ronde laat je het getal zien, wacht je een seconde en haal je er één af. Er een getal onder nul bij optellen is hetzelfde als eraf halen. Zo zie je 5, 4, 3, 2 en 1 langskomen.', 'Each round you show the number, wait a second and take one off. Adding a number below zero is the same as taking away. That way you see 5, 4, 3, 2 and 1 come by.'] },
    { text: ['Zet na het herhaalblok Toon plaatje met Pijl.', 'After the repeat block put Show picture with Arrow.'], why: ['Wat na het herhaalblok staat, gebeurt pas als alle rondes klaar zijn. Zet je de pijl per ongeluk in het herhaalblok, dan verschijnt hij na elk getal. De plek van een blok bepaalt dus wanneer het gebeurt.', 'What comes after the repeat block only happens when all rounds are done. If you put the arrow inside the repeat block by mistake, it appears after every number. So the place of a block decides when it happens.'] },
  ],
  snap: ['Herhaal doet hetzelfde rijtje een vast aantal keer. Door de variabele elke keer met 1 te verlagen, ziet elke ronde er anders uit. Zo telt een computer: steeds dezelfde stap met een getal dat verandert.', 'Repeat does the same list a fixed number of times. By lowering the variable by 1 each time, every round looks different. That is how a computer counts: the same step again and again with a number that changes.'],
  uitdaging: ['Laat het aftellen bij 9 beginnen. Wat moet je allemaal veranderen?', 'Make the countdown start at 9. What do you need to change?'],
  echt: ['Druk op A: 5, 4, 3, 2, 1 en dan een pijl omhoog.', 'Press A: 5, 4, 3, 2, 1 and then an arrow up.'],
  niveaus: {
    bouwer: { learn: ['De for-lus met een vast aantal herhalingen, en een lusvariabele die per ronde verandert.', 'The for loop with a fixed number of iterations, and a loop variable that changes every round.'], snap: ['In Python wordt Herhaal een for-lus over range(5). Je had ook de lusvariabele zelf kunnen gebruiken: for i in range(5, 0, -1). Dan heb je de extra variabele niet nodig.', 'In Python Repeat becomes a for loop over range(5). You could also use the loop variable itself: for i in range(5, 0, -1). Then you do not need the extra variable.'] },
    maker: { learn: ['Begrensde lussen en het verschil tussen een teller en een lusindex.', 'Bounded loops and the difference between a counter and a loop index.'], snap: ['Een begrensde lus heeft een bekend aantal iteraties: goed te voorspellen, belangrijk in firmware met deadlines. De blokken gebruiken een aparte teller; in Python is range met een negatieve stap idiomatischer.', 'A bounded loop has a known number of iterations: predictable, which matters in firmware with deadlines. The blocks use a separate counter; in Python range with a negative step is more idiomatic.'] },
  },
  invoer: ['A'],
  oplossing: P({ knopA: [{ k: 'zet', n: 'aftel', e: { k: 'getal', v: 5 } }, { k: 'herhaal', n: 5, body: [{ k: 'toongetal', e: { k: 'var', n: 'aftel' } }, { k: 'wacht', ms: 1000 }, { k: 'verhoog', n: 'aftel', e: { k: 'getal', v: -1 } }] }, img('pijl')] }),
  controle: (fresh) => {
    const r = fresh(); r.advance(100); r.press('A');
    const order: string[] = [];
    for (let t = 0; t < 8000; t += 50) { r.advance(50); const d = digitOn(r); const k = d !== null ? String(d) : isImage(r.board.leds, 'pijl') ? 'pijl' : ''; if (k && order[order.length - 1] !== k) order.push(k); }
    const want = ['5', '4', '3', '2', '1', 'pijl'];
    if (order.join() === want.join()) return null;
    if (!order.length) return ['Na een druk op A gebeurt er niets. Zet het aftellen in Bij knop A.', 'After pressing A nothing happens. Put the countdown in On button A.'];
    return ['Ik zag: ' + order.join(', ') + '. Het moet zijn: 5, 4, 3, 2, 1, pijl. Kijk naar het begingetal, het aantal keer herhalen en het verhogen met -1.', 'I saw: ' + order.join(', ') + '. It should be: 5, 4, 3, 2, 1, arrow. Check the start number, the number of repeats and the change by -1.'];
  },
  kern: [
    ["Herhaal voert een rijtje een vast aantal keer uit.","Repeat runs a list of instructions a fixed number of times."],
    ["Met een variabele weet je bij welke ronde je bent.","With a variable you know which round you are on."],
    ["Na de lus gaat het programma verder met de volgende opdracht.","After the loop the program carries on with the next instruction."],
  ],
});
