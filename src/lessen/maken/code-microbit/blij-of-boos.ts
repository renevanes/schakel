import { codeles } from '../../codeles.ts';
import { P, img } from './hulp.ts';
import { isImage } from '../../../code-core.ts';

export default codeles({
  slug: 'blij-of-boos', hoofdstuk: 'knoppen',
  titel: ['Blij of verdrietig', 'Happy or sad'],
  doel: ['Laat het bordje een blij gezicht zien bij knop A en een verdrietig gezicht bij knop B.', 'Make the board show a happy face on button A and a sad face on button B.'],
  wat: ['Je bordje heeft twee knoppen, A en B. Je maakt een programma dat wacht tot iemand drukt en dan reageert.', 'Your board has two buttons, A and B. You make a program that waits until someone presses and then responds.'],
  leer: ['Een gebeurtenis is iets dat buiten het programma gebeurt, zoals een druk op een knop. Je kiest wat er dan gebeurt.', 'An event is something that happens outside the program, like a button press. You choose what happens then.'],
  stappen: [
    { text: ['Zet in Bij knop A het blok Toon plaatje met Blij.', 'Put a Show picture block with Happy in On button A.'], why: ['Het bordje kijkt steeds of knop A is ingedrukt. Zo ja, dan voert hij dit rijtje uit. Druk je niet, dan gebeurt er niets. Dit rijtje wacht rustig tot het aan de beurt is, ook als dat heel lang duurt.', 'The board keeps checking whether button A was pressed. If so, it runs this list. If you do not press, nothing happens. This list waits quietly for its turn, however long that takes.'] },
    { text: ['Zet in Bij knop B het blok Toon plaatje met Verdrietig.', 'Put a Show picture block with Sad in On button B.'], why: ['Elke knop krijgt zijn eigen rijtje. Zo kan één bordje op twee manieren reageren. Het plaatje blijft staan tot je op de andere knop drukt. Zo zie je altijd welke knop je het laatst hebt gebruikt.', 'Each button gets its own list. That way one board can respond in two ways. The picture stays until you press the other button. That way you always see which button you used last.'] },
    { text: ['Druk op Starten en tik daarna op de knoppen A en B van het bordje.', 'Press Start and then tap the A and B buttons of the board.'], why: ['Nu bepaal jij wat het programma doet, terwijl het draait. Bij je vorige programma’s lag alles van tevoren vast. Nu hangt het af van de volgorde waarin jij drukt.', 'Now you decide what the program does while it runs. In your earlier programs everything was fixed beforehand. Now it depends on the order in which you press.'] },
  ],
  snap: ['Je programma reageert op jou. Een knop is net als je seinlamp: dicht of open, 1 of 0. Het bordje kijkt elke ronde of je hebt gedrukt, en kiest dan het rijtje van die knop.', 'Your program responds to you. A button is just like your signal lamp: closed or open, 1 or 0. Every round the board checks whether you pressed, and then picks that button’s list.'],
  uitdaging: ['Laat het gezicht na een seconde weer verdwijnen. Welk blok heb je nog nodig?', 'Make the face disappear again after a second. Which block do you still need?'],
  echt: ['Druk op A: een blij gezicht. Druk op B: een verdrietig gezicht.', 'Press A: a happy face. Press B: a sad face.'],
  niveaus: {
    bouwer: { learn: ['Gebeurtenissen en polling: het programma vraagt steeds de toestand van de knoppen op.', 'Events and polling: the program keeps asking for the state of the buttons.'], snap: ['In Python staat dit als if button_a.was_pressed() in de lus. was_pressed onthoudt een druk tot je hem opvraagt, zodat je geen druk mist terwijl het bordje met iets anders bezig is.', 'In Python this is if button_a.was_pressed() inside the loop. was_pressed remembers a press until you ask for it, so you do not miss a press while the board is busy with something else.'] },
    maker: { learn: ['Polling met een vergrendelde vlag (was_pressed) tegenover de stand van nu lezen (is_pressed).', 'Polling with a latched flag (was_pressed) versus reading the current state (is_pressed).'], snap: ['De firmware detecteert flanken en debounced de knop in een interrupt; was_pressed() leest en wist die vlag. is_pressed() geeft het actuele niveau. Kies de eerste voor acties, de tweede voor zolang-ingedrukt.', 'The firmware detects edges and debounces the button in an interrupt; was_pressed() reads and clears that flag. is_pressed() gives the current level. Use the first for actions, the second for while-held.'] },
  },
  invoer: ['A', 'B'],
  oplossing: P({ knopA: [img('blij')], knopB: [img('verdrietig')] }),
  controle: (fresh) => {
    const r = fresh(); r.advance(100); r.press('A'); r.advance(200);
    if (!isImage(r.board.leds, 'blij')) return ['Na een druk op A zie ik geen blij gezicht. Zet Toon plaatje Blij in Bij knop A.', 'After pressing A I see no happy face. Put Show picture Happy in On button A.'];
    r.press('B'); r.advance(200);
    if (!isImage(r.board.leds, 'verdrietig')) return ['Knop A werkt. Na een druk op B zie ik nog geen verdrietig gezicht. Zet Toon plaatje Verdrietig in Bij knop B.', 'Button A works. After pressing B I do not see a sad face yet. Put Show picture Sad in On button B.'];
    r.press('A'); r.advance(200);
    return isImage(r.board.leds, 'blij') ? null : ['Na B en daarna weer A komt het blije gezicht niet terug. Staat er iets in Steeds dat het scherm overschrijft?', 'After B and then A again the happy face does not come back. Is something in Forever overwriting the screen?'];
  },
  kern: [
    ["Een gebeurtenis is iets dat buiten het programma gebeurt, zoals een druk op een knop.","An event is something that happens outside the program, such as a button press."],
    ["Je kiest zelf wat het programma dan doet.","You choose what the program does then."],
    ["Elke knop kan zijn eigen gebeurtenis hebben.","Each button can have its own event."],
  ],
});
