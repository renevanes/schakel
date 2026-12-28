import { codeles } from '../../codeles.ts';
import { P, img } from './hulp.ts';
import { isImage, litCount } from '../../../code-core.ts';

export default codeles({
  slug: 'hallo-bordje', hoofdstuk: 'kennen',
  titel: ['Een hart op je bordje', 'A heart on your board'],
  doel: ['Zet je eerste programma op het bordje: een hart dat verschijnt zodra het aangaat.', 'Put your first program on the board: a heart that appears as soon as it switches on.'],
  wat: ['Je bordje (micro:bit) is een kleine computer met 25 lichtjes, twee knoppen en sensoren. Jij vertelt hem wat hij moet doen, met blokken.', 'Your board (micro:bit) is a small computer with 25 lights, two buttons and sensors. You tell it what to do, with blocks.'],
  leer: ['Een programma is een rijtje opdrachten. Bij start voert het bordje ze één keer uit.', 'A program is a list of instructions. At start the board runs them once.'],
  stappen: [
    { text: ['Tik op Bij start. Kies onderaan het blok Toon plaatje.', 'Tap On start. Choose the block Show picture at the bottom.'], why: ['Alles in Bij start gebeurt één keer, zodra het bordje stroom krijgt. Het is de plek voor een begin: iets laten zien, een getal klaarzetten of de motoren op stil zetten.', 'Everything in On start happens once, as soon as the board gets power. It is the place for a beginning: show something, set a number ready or keep the motors still.'] },
    { text: ['Kies in het blok het plaatje Hart.', 'Pick the picture Heart in the block.'], why: ['Een plaatje is een patroon van lichtjes die aan of uit zijn, net als je lampjes in Computer bouwen. Het bordje heeft er 25, vijf rijen van vijf. Zodra je programma start, gaan de lichtjes van het hart aan en de rest uit.', 'A picture is a pattern of lights that are on or off, just like your lights in Build a computer. The board has 25 of them, five rows of five. As soon as your program starts, the lights of the heart go on and the rest stay off.'] },
    { text: ['Druk op Starten en kijk naar het bordje op je scherm.', 'Press Start and watch the board on your screen.'], why: ['Het bordje op je scherm doet precies wat het echte bordje doet met dezelfde blokken. Je ziet het hart verschijnen en het blijft staan. Er staat verder niets in je programma, dus daarna gebeurt er niets meer.', 'The board on your screen does exactly what the real board does with the same blocks. You see the heart appear and it stays. There is nothing else in your program, so after that nothing more happens.'] },
  ],
  snap: ['Je hebt een computer een opdracht gegeven. Het bordje leest je blokken van boven naar beneden en voert ze uit. Het hart blijft staan tot een volgende opdracht iets anders laat zien.', 'You gave a computer an instruction. The board reads your blocks from top to bottom and carries them out. The heart stays until a next instruction shows something else.'],
  uitdaging: ['Zet er een tweede blok onder met een ander plaatje. Wat zie je? Waarom zie je het hart bijna niet?', 'Add a second block below with another picture. What do you see? Why do you hardly see the heart?'],
  echt: ['Als je het bordje aansluit, staat er meteen een hart op.', 'When you connect the board, a heart appears right away.'],
  niveaus: {
    bouwer: { learn: ['Een programma is een reeks instructies die de processor van het bordje één voor één uitvoert.', 'A program is a sequence of instructions that the board’s processor executes one by one.'], snap: ['De micro:bit heeft een processor die jouw instructies uitvoert. Het scherm van 5 bij 5 LED’s houdt de laatste afbeelding vast tot je iets anders laat zien. Elke LED is in het programma een getal van 0 (uit) tot 9 (fel).', 'The micro:bit has a processor that runs your instructions. The 5 by 5 LED display holds the last image until you show something else. In the program each LED is a number from 0 (off) to 9 (bright).'] },
    maker: { learn: ['Het uitvoermodel: MicroPython draait je script één keer van boven naar beneden; een display-buffer houdt de toestand vast.', 'The execution model: MicroPython runs your script once from top to bottom; a display buffer keeps the state.'], snap: ['Een micro:bit V2 heeft een nRF52833 (ARM Cortex-M4, 64 MHz). display.show(Image(...)) schrijft een 5x5-buffer met helderheid 0 tot 9; de firmware ververst de LED-matrix daarna zelf via multiplexing.', 'A micro:bit V2 has an nRF52833 (ARM Cortex-M4, 64 MHz). display.show(Image(...)) writes a 5x5 buffer with brightness 0 to 9; the firmware then refreshes the LED matrix itself by multiplexing.'] },
  },
  invoer: [],
  oplossing: P({ start: [img('hart')] }),
  controle: (fresh) => { const r = fresh(); r.advance(200); return isImage(r.board.leds, 'hart') ? null : litCount(r.board.leds) ? ['Er staat iets op het scherm, maar geen hart. Kies in het blok Toon plaatje het plaatje Hart.', 'Something is on the screen, but not a heart. Pick the picture Heart in the Show picture block.'] : ['Na het starten blijft het scherm leeg. Zet het blok Toon plaatje in Bij start.', 'After starting the screen stays empty. Put the Show picture block in On start.']; },
  kern: [
    ["Een programma is een rijtje opdrachten.","A program is a list of instructions."],
    ["Bij start voert het bordje die opdrachten één keer uit.","On start the board carries out those instructions once."],
    ["Op het scherm van lichtjes teken je een plaatje, zoals een hart.","On the screen of lights you draw a picture, such as a heart."],
  ],
});
