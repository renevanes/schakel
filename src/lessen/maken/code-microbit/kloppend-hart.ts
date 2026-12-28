import { codeles } from '../../codeles.ts';
import { P, img, seen } from './hulp.ts';
import { IMAGES } from '../../../code-core.ts';

export default codeles({
  slug: 'kloppend-hart', hoofdstuk: 'lichtjes',
  titel: ['Het kloppende hart', 'The beating heart'],
  doel: ['Laat een hart steeds groot en klein worden, zoals een hart dat klopt.', 'Make a heart keep getting big and small, like a beating heart.'],
  wat: ['Je maakt een bewegend plaatje. Daarvoor moet het bordje iets blijven herhalen, en tussendoor even wachten.', 'You make a moving picture. For that the board has to keep repeating something, and wait in between.'],
  leer: ['Steeds herhaalt een rijtje opdrachten zonder te stoppen. Met Wacht bepaal je het tempo.', 'Forever repeats a list of instructions without stopping. With Wait you set the pace.'],
  stappen: [
    { text: ['Zet in Steeds het blok Toon plaatje met Hart.', 'Put a Show picture block with Heart in Forever.'], why: ['Steeds is een lus: als het rijtje klaar is, begint het opnieuw. Zet je hier alleen het hart in, dan lijkt het stil te staan: het bordje tekent steeds hetzelfde plaatje opnieuw.', 'Forever is a loop: when the list is done, it starts again. If you only put the heart in here, it seems to stand still: the board keeps drawing the same picture again.'] },
    { text: ['Zet eronder Wacht met 500 milliseconden.', 'Put Wait with 500 milliseconds below it.'], why: ['Zonder wachten wisselen de plaatjes zo snel dat je ogen het niet zien. 500 milliseconden is een halve seconde. In die tijd doet het bordje niets anders dan het plaatje laten staan.', 'Without waiting the pictures change so fast that your eyes cannot see it. 500 milliseconds is half a second. During that time the board does nothing but leave the picture there.'] },
    { text: ['Zet eronder Toon plaatje met Klein hart, en nog een Wacht van 500.', 'Below that put Show picture with Small heart, and another Wait of 500.'], why: ['Twee plaatjes om en om, met een pauze ertussen, maken samen een beweging. Zo werkt elke tekenfilm. Ook na het tweede plaatje moet je wachten, anders springt het hart meteen terug en zie je het kleine hart niet.', 'Two pictures in turn, with a pause between, make a movement together. Every cartoon works this way. You have to wait after the second picture too, otherwise the heart jumps straight back and you never see the small one.'] },
  ],
  snap: ['Steeds is een lus: het bordje voert je blokken uit, en begint dan weer bovenaan. Met wachten maak je er een ritme van. 1000 milliseconden is één seconde.', 'Forever is a loop: the board runs your blocks and then starts at the top again. Waiting turns it into a rhythm. 1000 milliseconds is one second.'],
  uitdaging: ['Maak het hart sneller kloppen, zoals na het rennen. Welk getal verander je?', 'Make the heart beat faster, like after running. Which number do you change?'],
  echt: ['Het hart op je bordje klopt, ongeveer één keer per seconde.', 'The heart on your board beats, about once per second.'],
  niveaus: {
    bouwer: { learn: ['Een oneindige lus herhaalt code; sleep() pauzeert in milliseconden en bepaalt zo de frequentie.', 'An infinite loop repeats code; sleep() pauses in milliseconds and so sets the frequency.'], snap: ['Steeds is in Python een while True-lus. Twee keer 500 ms per ronde geeft een periode van 1 seconde: een frequentie van 1 hertz. Net als de tikker uit Computer bouwen, maar nu in software.', 'Forever is a while True loop in Python. Two times 500 ms per round gives a period of 1 second: a frequency of 1 hertz. Like the ticker from Build a computer, but now in software.'] },
    maker: { learn: ['Animatie met een superloop en blokkerende sleep-aanroepen.', 'Animation with a superloop and blocking sleep calls.'], snap: ['Dit is het superloop-patroon dat veel embedded firmware gebruikt. sleep() blokkeert: tijdens het wachten reageert het programma op niets anders. Daarom zie je straks dat een knopdruk soms pas na de pauze telt.', 'This is the superloop pattern used by much embedded firmware. sleep() blocks: while waiting the program responds to nothing else. That is why a button press may only count after the pause later on.'] },
  },
  invoer: [],
  oplossing: P({ steeds: [img('hart'), { k: 'wacht', ms: 500 }, img('kleinhart'), { k: 'wacht', ms: 500 }] }),
  controle: (fresh) => {
    const s = seen(fresh(), 4000), h = s.filter((x) => x === IMAGES.hart).length, k = s.filter((x) => x === IMAGES.kleinhart).length;
    if (h >= 2 && k >= 2) return null;
    if (h + k === 0) return ['Er verschijnt geen hart. Zet Toon plaatje met Hart en Klein hart in Steeds.', 'No heart appears. Put Show picture with Heart and Small heart in Forever.'];
    return ['Het hart wisselt niet steeds. Staan beide plaatjes in Steeds, met een Wacht na elk plaatje?', 'The heart does not keep changing. Are both pictures in Forever, with a Wait after each picture?'];
  },
  kern: [
    ["Steeds herhaalt een rijtje opdrachten zonder te stoppen.","Forever repeats a list of instructions without stopping."],
    ["Met Wacht bepaal je het tempo.","With Wait you set the pace."],
    ["Zonder wachten gaat alles zo snel dat je het niet ziet.","Without waiting everything goes so fast that you cannot see it."],
  ],
});
