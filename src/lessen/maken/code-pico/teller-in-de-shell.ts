import { codeles } from '../../codeles.ts';
import { COUNTER, P, lv, press } from './hulp.ts';

export default codeles({
  slug: 'teller-in-de-shell', hoofdstuk: 'knoppen', kit: COUNTER, invoer: [],
  titel: ['De teller in de shell', 'The counter in the shell'],
  doel: ['Tel hoe vaak je op knop A drukt. Knop B zet de teller terug op 0.', 'Count how often you press button A. Button B resets the counter to 0.'],
  wat: ['Twee knoppen: A op GP16 en B op GP17, allebei met de andere kant aan 3V3. De Pico schrijft het nieuwe getal in de shell bij elke druk.', 'Two buttons: A on GP16 and B on GP17, both with the other side on 3V3. The Pico writes the new number in the shell at every press.'],
  leer: ['Een variabele onthoudt een getal. Bij knop A gebeurt iets één keer per druk, niet zolang je drukt.', 'A variable remembers a number. On button A something happens once per press, not for as long as you press.'],
  stappen: [
    { text: ['Op het prikbord: knop A zoals bij Knop en lampje op GP16. Een tweede knop met een draadje naar GP17 (pootje 22), de andere kant naar 3V3.', 'On the board: button A on GP16 as in Button and light. A second button with a wire to GP17 (pin 22), the other side to 3V3.'], why: ['Elke knop heeft zijn eigen pootje, anders weet de Pico niet welke je indrukt. Omdat het twee losse ingangen zijn, kun je in het programma aan elke knop een andere taak geven. Aan de draadjes verandert dan niets.', 'Every button has its own pin, otherwise the Pico does not know which one you press. Because they are two separate inputs, you can give each button a different job in the program. The wiring stays the same.'] },
    { text: ['Zet in Bij start: Zet tellen op 0. Zet in Bij knop A: Verhoog tellen met 1, en Schrijf getal in de shell tellen.', 'Put in On start: Set count to 0. Put in On button A: Change count by 1, and Write number in the shell count.'], why: ['Bij knop A gebeurt alleen op het moment dat je indrukt. Houd je lang vast, dan telt hij toch maar één. In de shell komt er bij elke druk een regel bij, met het nieuwe getal. Zo zie je ook de vorige standen nog.', 'On button A only happens at the moment you press. If you hold it for a long time, it still counts only one. Every press adds a line to the shell, with the new number. That way you can still see the earlier counts too.'] },
    { text: ['Zet in Bij knop B: Zet tellen op 0, en Schrijf getal in de shell tellen.', 'Put in On button B: Set count to 0, and Write number in the shell count.'], why: ['Zo kun je opnieuw beginnen zonder de Pico uit te zetten. Je ziet in de shell een nieuwe regel met 0 verschijnen. De oude regels blijven staan, zodat je kunt teruglezen.', 'That way you can start over without switching off the Pico. You see a new line with 0 appear in the shell. The old lines stay, so you can read back what happened.'] },
  ],
  snap: ['In Python kijkt de Pico steeds of knop A nu ingedrukt is en daarnet nog niet. Alleen dan telt hij er één bij. Zo telt een lange druk als één keer.', 'In Python the Pico keeps checking whether button A is pressed now and was not a moment ago. Only then does it add one. That way a long press counts as one.'],
  uitdaging: ['Laat knop B in plaats van terugzetten 1 aftrekken, maar nooit onder 0.', 'Make button B subtract 1 instead of resetting, but never below 0.'],
  echt: ['Druk drie keer op A: in de shell van Thonny staan 1, 2 en 3. Druk op B: er staat 0.', 'Press A three times: the Thonny shell shows 1, 2 and 3. Press B: it shows 0.'],
  niveaus: lv(
    ['Een flank is het moment dat een signaal van 0 naar 1 gaat.', 'An edge is the moment a signal goes from 0 to 1.'],
    ['De Pico onthoudt in was_a hoe de knop de vorige ronde stond. Nu 1 en toen 0 betekent: je drukte net. Een echte knop trilt na; omdat de Pico maar elke 20 milliseconden kijkt, merkt hij daar meestal niets van.', 'The Pico remembers in was_a how the button was in the previous round. Now 1 and then 0 means: you just pressed. A real button bounces; because the Pico only looks every 20 milliseconds, it usually does not notice.'],
    ['Flankdetectie in software, met polling als eenvoudige ontdendering.', 'Edge detection in software, with polling as simple debouncing.'],
    ['Polling met 20 ms is een eenvoudige debounce: dender duurt meestal 1 tot 10 ms. Met irq(trigger=Pin.IRQ_RISING) reageer je sneller, maar dan moet je zelf ontdenderen, bijvoorbeeld met een tijdstempel via time.ticks_ms().', 'Polling at 20 ms is a simple debounce: bounce usually lasts 1 to 10 ms. With irq(trigger=Pin.IRQ_RISING) you respond faster, but then you have to debounce yourself, for example with a timestamp via time.ticks_ms().'],
  ),
  oplossing: P({ start: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }], knopA: [{ k: 'verhoog', n: 'tellen', e: { k: 'getal', v: 1 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }], knopB: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }] }),
  controle: (fresh) => {
    const r = fresh();
    r.advance(100); press(r, 'A'); press(r, 'A'); press(r, 'A');
    const last = () => r.board.shell[r.board.shell.length - 1];
    if (last() !== '3') return ['Na drie keer op A verwacht ik 3 in de shell, maar ik zie ' + (last() ?? 'niets') + '. Verhoog je tellen bij knop A en schrijf je het daarna?', 'After pressing A three times I expect 3 in the shell, but I see ' + (last() ?? 'nothing') + '. Do you increase count on button A and write it afterwards?'];
    press(r, 'B');
    return last() === '0' ? null : ['Na knop B verwacht ik 0 in de shell. Zet tellen op 0 en schrijf het getal.', 'After button B I expect 0 in the shell. Set count to 0 and write the number.'];
  },
  kern: [
    ["Een variabele onthoudt een getal.","A variable remembers a number."],
    ["Een druk telt één keer, niet zolang je drukt.","A press counts once, not for as long as you press."],
    ["In de shell zie je de teller veranderen.","In the shell you see the counter change."],
  ],
});
