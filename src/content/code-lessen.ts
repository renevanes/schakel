/**
 * De lessen van het pad Programmeren, in beide talen. Elke tekst is [Nederlands, Engels].
 * check krijgt een functie die het programma vers start, en geeft null als het klopt,
 * of uitleg in beide talen wat er gebeurt en wat je kunt doen.
 * solution is een voorbeeldprogramma; de tests halen het door check.
 */
import { IMAGES, isGlyph, isImage, litCount, screen, type ImageName, type Program, type Runner, type Stmt, type World, type Kit, type Omgeving } from '../code-core';

type W = [nl: string, en: string];
export type CodeInput = 'A' | 'B' | 'schud' | 'temperatuur' | 'licht' | 'kompas' | 'kantel' | 'geluid' | 'magneet';
export interface CodeStepDef { text: W; why: W }
export interface CodeLessonDef {
  slug: string;
  chapter: string;
  title: W;
  goal: W;
  what: W;
  learn: W;
  steps: CodeStepDef[];
  snap: W;
  challenge: W;
  /** Echt bordje: wat je ziet als het werkt. */
  real: W;
  levels: { bouwer: { learn: W; snap: W }; maker: { learn: W; snap: W } };
  inputs: CodeInput[];
  solution: Program;
  check: (fresh: () => Runner) => W | null;
  /** Een speelveld voor de robotauto. Met een speelveld hoort de les bij het pad Robots. */
  world?: World;
  /** Onderdelen aan de aansluitingen (pad Sensoren). */
  kit?: Kit;
  /** De wereld om het bordje: beginwaarden van de sensoren, een temperatuur die verloopt en hoe snel de tijd loopt. */
  omgeving?: Omgeving;
  /** Het pad waar de les bij hoort. Standaard Programmeren. */
  path?: 'robots';
}

export interface CodeChapterDef { key: string; title: W; sub: W }
export const CODE_CHAPTERS: CodeChapterDef[] = [
  { key: 'kennen', title: ['Je bordje leren kennen', 'Get to know your board'], sub: ['Wat er op het bordje zit en je eerste programma', 'What is on the board and your first program'] },
  { key: 'lichtjes', title: ['Lichtjes en plaatjes', 'Lights and pictures'], sub: ['Tekst laten lopen en plaatjes laten bewegen', 'Scroll text and make pictures move'] },
  { key: 'knoppen', title: ['Knoppen en keuzes', 'Buttons and choices'], sub: ['Het bordje laten reageren op jou', 'Make the board respond to you'] },
  { key: 'herhalen', title: ['Herhalen en tellen', 'Repeating and counting'], sub: ['Onthouden in een variabele en dingen herhalen', 'Remember in a variable and repeat things'] },
  { key: 'sensoren', title: ['Sensoren', 'Sensors'], sub: ['Meten wat er om het bordje heen gebeurt', 'Measure what happens around the board'] },
  { key: 'spelletjes', title: ['Spelletjes', 'Games'], sub: ['Alles samen in een spel', 'Everything together in a game'] },
];

const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
const img = (p: ImageName): Stmt => ({ k: 'plaatje', p });
export const seen = (r: Runner, ms: number, every = 20): string[] => { const out: string[] = []; for (let t = 0; t < ms; t += every) { r.advance(every); const s = screen(r.board.leds); if (out[out.length - 1] !== s) out.push(s); } return out; };
export const digitOn = (r: Runner): number | null => { for (let d = 0; d <= 9; d++) if (isGlyph(r.board.leds, String(d))) return d; return null; };

export const CODE_LESSONS: CodeLessonDef[] = [
  {
    slug: 'hallo-bordje', chapter: 'kennen',
    title: ['Een hart op je bordje', 'A heart on your board'],
    goal: ['Zet je eerste programma op het bordje: een hart dat verschijnt zodra het aangaat.', 'Put your first program on the board: a heart that appears as soon as it switches on.'],
    what: ['Je bordje (micro:bit) is een kleine computer met 25 lichtjes, twee knoppen en sensoren. Jij vertelt hem wat hij moet doen, met blokken.', 'Your board (micro:bit) is a small computer with 25 lights, two buttons and sensors. You tell it what to do, with blocks.'],
    learn: ['Een programma is een rijtje opdrachten. Bij start voert het bordje ze één keer uit.', 'A program is a list of instructions. At start the board runs them once.'],
    steps: [
      { text: ['Tik op Bij start. Kies onderaan het blok Toon plaatje.', 'Tap On start. Choose the block Show picture at the bottom.'], why: ['Alles in Bij start gebeurt één keer, zodra het bordje stroom krijgt.', 'Everything in On start happens once, as soon as the board gets power.'] },
      { text: ['Kies in het blok het plaatje Hart.', 'Pick the picture Heart in the block.'], why: ['Een plaatje is een patroon van lichtjes die aan of uit zijn, net als je lampjes in Computer bouwen.', 'A picture is a pattern of lights that are on or off, just like your lights in Build a computer.'] },
      { text: ['Druk op Starten en kijk naar het bordje op je scherm.', 'Press Start and watch the board on your screen.'], why: ['Het bordje op je scherm doet precies wat het echte bordje doet met dezelfde blokken.', 'The board on your screen does exactly what the real board does with the same blocks.'] },
    ],
    snap: ['Je hebt een computer een opdracht gegeven. Het bordje leest je blokken van boven naar beneden en voert ze uit. Het hart blijft staan tot een volgende opdracht iets anders laat zien.', 'You gave a computer an instruction. The board reads your blocks from top to bottom and carries them out. The heart stays until a next instruction shows something else.'],
    challenge: ['Zet er een tweede blok onder met een ander plaatje. Wat zie je? Waarom zie je het hart bijna niet?', 'Add a second block below with another picture. What do you see? Why do you hardly see the heart?'],
    real: ['Als je het bordje aansluit, staat er meteen een hart op.', 'When you connect the board, a heart appears right away.'],
    levels: {
      bouwer: { learn: ['Een programma is een reeks instructies die de processor van het bordje één voor één uitvoert.', 'A program is a sequence of instructions that the board’s processor executes one by one.'], snap: ['De micro:bit heeft een processor die jouw instructies uitvoert. Het scherm van 5 bij 5 LED’s houdt de laatste afbeelding vast tot je iets anders laat zien. Elke LED is in het programma een getal van 0 (uit) tot 9 (fel).', 'The micro:bit has a processor that runs your instructions. The 5 by 5 LED display holds the last image until you show something else. In the program each LED is a number from 0 (off) to 9 (bright).'] },
      maker: { learn: ['Het uitvoermodel: MicroPython draait je script één keer van boven naar beneden; een display-buffer houdt de toestand vast.', 'The execution model: MicroPython runs your script once from top to bottom; a display buffer keeps the state.'], snap: ['Een micro:bit V2 heeft een nRF52833 (ARM Cortex-M4, 64 MHz). display.show(Image(...)) schrijft een 5x5-buffer met helderheid 0 tot 9; de firmware ververst de LED-matrix daarna zelf via multiplexing.', 'A micro:bit V2 has an nRF52833 (ARM Cortex-M4, 64 MHz). display.show(Image(...)) writes a 5x5 buffer with brightness 0 to 9; the firmware then refreshes the LED matrix itself by multiplexing.'] },
    },
    inputs: [],
    solution: P({ start: [img('hart')] }),
    check: (fresh) => { const r = fresh(); r.advance(200); return isImage(r.board.leds, 'hart') ? null : litCount(r.board.leds) ? ['Er staat iets op het scherm, maar geen hart. Kies in het blok Toon plaatje het plaatje Hart.', 'Something is on the screen, but not a heart. Pick the picture Heart in the Show picture block.'] : ['Na het starten blijft het scherm leeg. Zet het blok Toon plaatje in Bij start.', 'After starting the screen stays empty. Put the Show picture block in On start.']; },
  },
  {
    slug: 'kloppend-hart', chapter: 'lichtjes',
    title: ['Het kloppende hart', 'The beating heart'],
    goal: ['Laat een hart steeds groot en klein worden, zoals een hart dat klopt.', 'Make a heart keep getting big and small, like a beating heart.'],
    what: ['Je maakt een bewegend plaatje. Daarvoor moet het bordje iets blijven herhalen, en tussendoor even wachten.', 'You make a moving picture. For that the board has to keep repeating something, and wait in between.'],
    learn: ['Steeds herhaalt een rijtje opdrachten zonder te stoppen. Met Wacht bepaal je het tempo.', 'Forever repeats a list of instructions without stopping. With Wait you set the pace.'],
    steps: [
      { text: ['Zet in Steeds het blok Toon plaatje met Hart.', 'Put a Show picture block with Heart in Forever.'], why: ['Steeds is een lus: als het rijtje klaar is, begint het opnieuw.', 'Forever is a loop: when the list is done, it starts again.'] },
      { text: ['Zet eronder Wacht met 500 milliseconden.', 'Put Wait with 500 milliseconds below it.'], why: ['Zonder wachten wisselen de plaatjes zo snel dat je ogen het niet zien.', 'Without waiting the pictures change so fast that your eyes cannot see it.'] },
      { text: ['Zet eronder Toon plaatje met Klein hart, en nog een Wacht van 500.', 'Below that put Show picture with Small heart, and another Wait of 500.'], why: ['Twee plaatjes om en om, met een pauze ertussen, maken samen een beweging. Zo werkt elke tekenfilm.', 'Two pictures in turn, with a pause between, make a movement together. Every cartoon works this way.'] },
    ],
    snap: ['Steeds is een lus: het bordje voert je blokken uit, en begint dan weer bovenaan. Met wachten maak je er een ritme van. 1000 milliseconden is één seconde.', 'Forever is a loop: the board runs your blocks and then starts at the top again. Waiting turns it into a rhythm. 1000 milliseconds is one second.'],
    challenge: ['Maak het hart sneller kloppen, zoals na het rennen. Welk getal verander je?', 'Make the heart beat faster, like after running. Which number do you change?'],
    real: ['Het hart op je bordje klopt, ongeveer één keer per seconde.', 'The heart on your board beats, about once per second.'],
    levels: {
      bouwer: { learn: ['Een oneindige lus herhaalt code; sleep() pauzeert in milliseconden en bepaalt zo de frequentie.', 'An infinite loop repeats code; sleep() pauses in milliseconds and so sets the frequency.'], snap: ['Steeds is in Python een while True-lus. Twee keer 500 ms per ronde geeft een periode van 1 seconde: een frequentie van 1 hertz. Net als de tikker uit Computer bouwen, maar nu in software.', 'Forever is a while True loop in Python. Two times 500 ms per round gives a period of 1 second: a frequency of 1 hertz. Like the ticker from Build a computer, but now in software.'] },
      maker: { learn: ['Animatie met een superloop en blokkerende sleep-aanroepen.', 'Animation with a superloop and blocking sleep calls.'], snap: ['Dit is het superloop-patroon dat veel embedded firmware gebruikt. sleep() blokkeert: tijdens het wachten reageert het programma op niets anders. Daarom zie je straks dat een knopdruk soms pas na de pauze telt.', 'This is the superloop pattern used by much embedded firmware. sleep() blocks: while waiting the program responds to nothing else. That is why a button press may only count after the pause later on.'] },
    },
    inputs: [],
    solution: P({ steeds: [img('hart'), { k: 'wacht', ms: 500 }, img('kleinhart'), { k: 'wacht', ms: 500 }] }),
    check: (fresh) => {
      const s = seen(fresh(), 4000), h = s.filter((x) => x === IMAGES.hart).length, k = s.filter((x) => x === IMAGES.kleinhart).length;
      if (h >= 2 && k >= 2) return null;
      if (h + k === 0) return ['Er verschijnt geen hart. Zet Toon plaatje met Hart en Klein hart in Steeds.', 'No heart appears. Put Show picture with Heart and Small heart in Forever.'];
      return ['Het hart wisselt niet steeds. Staan beide plaatjes in Steeds, met een Wacht na elk plaatje?', 'The heart does not keep changing. Are both pictures in Forever, with a Wait after each picture?'];
    },
  },
  {
    slug: 'je-naam', chapter: 'lichtjes',
    title: ['Je naam in lichtjes', 'Your name in lights'],
    goal: ['Laat je naam steeds over het scherm lopen.', 'Make your name keep scrolling across the screen.'],
    what: ['Op 25 lichtjes past maar één letter. Daarom schuift het bordje je tekst als een lichtkrant voorbij.', 'Only one letter fits on 25 lights. So the board slides your text past like a news ticker.'],
    learn: ['Tekst bestaat voor een computer uit letters na elkaar. Het bordje tekent elke letter met lichtjes.', 'To a computer, text is letters one after another. The board draws each letter with lights.'],
    steps: [
      { text: ['Zet in Steeds het blok Laat tekst lopen.', 'Put the block Scroll text in Forever.'], why: ['In Steeds begint je naam opnieuw als hij voorbij is.', 'In Forever your name starts again when it has passed.'] },
      { text: ['Tik op de tekst in het blok en typ je naam.', 'Tap the text in the block and type your name.'], why: ['Een computer slaat letters op als getallen. Het bordje weet bij elk getal welke lichtjes aan moeten.', 'A computer stores letters as numbers. For each number the board knows which lights must be on.'] },
    ],
    snap: ['Elke letter is een plaatje van 5 bij 5. Het bordje zet al je letters naast elkaar en schuift het scherm er kolom voor kolom overheen. Zo zie je een lange tekst op een klein scherm.', 'Each letter is a 5 by 5 picture. The board puts all your letters side by side and slides the screen over them column by column. That way you see a long text on a small screen.'],
    challenge: ['Zet een plaatje tussen twee keer je naam. Kun je het een begin en een eind geven?', 'Put a picture between your name twice. Can you give it a beginning and an end?'],
    real: ['Je naam loopt van rechts naar links over je bordje.', 'Your name scrolls from right to left across your board.'],
    levels: {
      bouwer: { learn: ['Een string is een reeks tekens; elk teken wordt via een lettertype omgezet naar een patroon van pixels.', 'A string is a sequence of characters; each character is turned into a pixel pattern through a font.'], snap: ['Achter elke letter zit een getal (de tekencode). Het bordje zoekt bij elke code een patroon van 5 bij 5 op in zijn lettertype en schuift dat elke 150 ms één kolom op.', 'Behind every letter is a number (the character code). For each code the board looks up a 5 by 5 pattern in its font and shifts it one column every 150 ms.'] },
      maker: { learn: ['display.scroll(): per teken opzoeken in het lettertype en horizontaal schuiven over een framebuffer.', 'display.scroll(): looking up each character in the font and scrolling horizontally over a framebuffer.'], snap: ['display.scroll() rendert de string naar een brede bitmap en schuift een venster van 5 kolommen erover, standaard met 150 ms per stap. Tekens buiten het lettertype verschijnen als vraagteken.', 'display.scroll() renders the string into a wide bitmap and slides a 5-column window over it, by default 150 ms per step. Characters outside the font appear as a question mark.'] },
    },
    inputs: [],
    solution: P({ steeds: [{ k: 'tekst', t: 'SAM' }] }),
    check: (fresh) => {
      const s = seen(fresh(), 6000);
      return s.length > 12 ? null : ['Er loopt geen tekst over het scherm. Zet Laat tekst lopen in Steeds en typ je naam erin.', 'No text scrolls across the screen. Put Scroll text in Forever and type your name in it.'];
    },
  },
  {
    slug: 'blij-of-boos', chapter: 'knoppen',
    title: ['Blij of verdrietig', 'Happy or sad'],
    goal: ['Laat het bordje een blij gezicht zien bij knop A en een verdrietig gezicht bij knop B.', 'Make the board show a happy face on button A and a sad face on button B.'],
    what: ['Je bordje heeft twee knoppen, A en B. Je maakt een programma dat wacht tot iemand drukt en dan reageert.', 'Your board has two buttons, A and B. You make a program that waits until someone presses and then responds.'],
    learn: ['Een gebeurtenis is iets dat buiten het programma gebeurt, zoals een druk op een knop. Je kiest wat er dan gebeurt.', 'An event is something that happens outside the program, like a button press. You choose what happens then.'],
    steps: [
      { text: ['Zet in Bij knop A het blok Toon plaatje met Blij.', 'Put a Show picture block with Happy in On button A.'], why: ['Het bordje kijkt steeds of knop A is ingedrukt. Zo ja, dan voert hij dit rijtje uit.', 'The board keeps checking whether button A was pressed. If so, it runs this list.'] },
      { text: ['Zet in Bij knop B het blok Toon plaatje met Verdrietig.', 'Put a Show picture block with Sad in On button B.'], why: ['Elke knop krijgt zijn eigen rijtje. Zo kan één bordje op twee manieren reageren.', 'Each button gets its own list. That way one board can respond in two ways.'] },
      { text: ['Druk op Starten en tik daarna op de knoppen A en B van het bordje.', 'Press Start and then tap the A and B buttons of the board.'], why: ['Nu bepaal jij wat het programma doet, terwijl het draait.', 'Now you decide what the program does while it runs.'] },
    ],
    snap: ['Je programma reageert op jou. Een knop is net als je seinlamp: dicht of open, 1 of 0. Het bordje kijkt elke ronde of je hebt gedrukt, en kiest dan het rijtje van die knop.', 'Your program responds to you. A button is just like your signal lamp: closed or open, 1 or 0. Every round the board checks whether you pressed, and then picks that button’s list.'],
    challenge: ['Laat het gezicht na een seconde weer verdwijnen. Welk blok heb je nog nodig?', 'Make the face disappear again after a second. Which block do you still need?'],
    real: ['Druk op A: een blij gezicht. Druk op B: een verdrietig gezicht.', 'Press A: a happy face. Press B: a sad face.'],
    levels: {
      bouwer: { learn: ['Gebeurtenissen en polling: het programma vraagt steeds de toestand van de knoppen op.', 'Events and polling: the program keeps asking for the state of the buttons.'], snap: ['In Python staat dit als if button_a.was_pressed() in de lus. was_pressed onthoudt een druk tot je hem opvraagt, zodat je geen druk mist terwijl het bordje met iets anders bezig is.', 'In Python this is if button_a.was_pressed() inside the loop. was_pressed remembers a press until you ask for it, so you do not miss a press while the board is busy with something else.'] },
      maker: { learn: ['Polling met een vergrendelde vlag (was_pressed) tegenover de stand van nu lezen (is_pressed).', 'Polling with a latched flag (was_pressed) versus reading the current state (is_pressed).'], snap: ['De firmware detecteert flanken en debounced de knop in een interrupt; was_pressed() leest en wist die vlag. is_pressed() geeft het actuele niveau. Kies de eerste voor acties, de tweede voor zolang-ingedrukt.', 'The firmware detects edges and debounces the button in an interrupt; was_pressed() reads and clears that flag. is_pressed() gives the current level. Use the first for actions, the second for while-held.'] },
    },
    inputs: ['A', 'B'],
    solution: P({ knopA: [img('blij')], knopB: [img('verdrietig')] }),
    check: (fresh) => {
      const r = fresh(); r.advance(100); r.press('A'); r.advance(200);
      if (!isImage(r.board.leds, 'blij')) return ['Na een druk op A zie ik geen blij gezicht. Zet Toon plaatje Blij in Bij knop A.', 'After pressing A I see no happy face. Put Show picture Happy in On button A.'];
      r.press('B'); r.advance(200);
      if (!isImage(r.board.leds, 'verdrietig')) return ['Knop A werkt. Na een druk op B zie ik nog geen verdrietig gezicht. Zet Toon plaatje Verdrietig in Bij knop B.', 'Button A works. After pressing B I do not see a sad face yet. Put Show picture Sad in On button B.'];
      r.press('A'); r.advance(200);
      return isImage(r.board.leds, 'blij') ? null : ['Na B en daarna weer A komt het blije gezicht niet terug. Staat er iets in Steeds dat het scherm overschrijft?', 'After B and then A again the happy face does not come back. Is something in Forever overwriting the screen?'];
    },
  },
  {
    slug: 'dobbelsteen', chapter: 'knoppen',
    title: ['De schuddobbelsteen', 'The shake dice'],
    goal: ['Maak een dobbelsteen: schud het bordje en er verschijnt een getal van 1 tot 6.', 'Make a dice: shake the board and a number from 1 to 6 appears.'],
    what: ['In het bordje zit een bewegingssensor die merkt dat je schudt. En een computer kan een willekeurig getal kiezen, net als een echte dobbelsteen.', 'Inside the board is a motion sensor that notices when you shake. And a computer can pick a random number, just like a real dice.'],
    learn: ['Een computer kan een willekeurig getal kiezen. Bij schudden is ook een gebeurtenis, net als een knop.', 'A computer can pick a random number. On shake is an event too, just like a button.'],
    steps: [
      { text: ['Zet in Bij schudden het blok Toon getal.', 'Put the block Show number in On shake.'], why: ['Schudden is een gebeurtenis: het bordje merkt het en voert dan dit rijtje uit.', 'Shaking is an event: the board notices it and then runs this list.'] },
      { text: ['Tik op het getal in het blok en kies Willekeurig, van 1 tot 6.', 'Tap the number in the block and choose Random, from 1 to 6.'], why: ['Willekeurig betekent dat je van tevoren niet weet welk getal komt. Precies wat een dobbelsteen moet doen.', 'Random means you do not know in advance which number comes. Exactly what a dice must do.'] },
      { text: ['Druk op Starten en tik een paar keer op Schud.', 'Press Start and tap Shake a few times.'], why: ['Kijk of elk getal van 1 tot 6 een keer langskomt. Dat kan even duren, net als bij een echte dobbelsteen.', 'Check whether every number from 1 to 6 comes by once. That can take a while, just like with a real dice.'] },
    ],
    snap: ['Bij elke keer schudden kiest het bordje een nieuw getal tussen 1 en 6 en laat het zien. Een computer rekent zo’n willekeurig getal uit met een formule die zo onvoorspelbaar is dat het eerlijk voelt.', 'Every time you shake, the board picks a new number between 1 and 6 and shows it. A computer works out such a random number with a formula so unpredictable that it feels fair.'],
    challenge: ['Maak een dobbelsteen die tot 20 gaat, voor een bordspel. Wat zie je bij getallen van twee cijfers?', 'Make a dice that goes up to 20, for a board game. What do you see with two-digit numbers?'],
    real: ['Schud je bordje: er verschijnt steeds een getal van 1 tot 6.', 'Shake your board: a number from 1 to 6 appears each time.'],
    levels: {
      bouwer: { learn: ['Pseudo-willekeurige getallen en de versnellingsmeter die een schudgebaar herkent.', 'Pseudo-random numbers and the accelerometer that recognises a shake gesture.'], snap: ['random.randint(1, 6) geeft een geheel getal van 1 tot en met 6. De versnellingsmeter meet in drie richtingen; de firmware herkent een schudbeweging aan snelle, grote uitslagen.', 'random.randint(1, 6) gives a whole number from 1 to 6 inclusive. The accelerometer measures in three directions; the firmware recognises a shake from fast, large swings.'] },
      maker: { learn: ['PRNG met seed en gebarenherkenning uit de ruwe metingen van de accelerometer.', 'PRNG with seed and gesture recognition from raw accelerometer data.'], snap: ['MicroPython gebruikt een pseudo-random generator die bij het opstarten een seed krijgt uit de hardware-RNG van de nRF52. accelerometer.was_gesture("shake") leest een vlag die de gebarenherkenning van de firmware op de achtergrond zet.', 'MicroPython uses a pseudo-random generator that gets a seed from the nRF52’s hardware RNG at boot. accelerometer.was_gesture("shake") reads a flag set by the gesture detector in the background.'] },
    },
    inputs: ['schud'],
    solution: P({ schud: [{ k: 'toongetal', e: { k: 'willekeurig', min: 1, max: 6 } }] }),
    check: (fresh) => {
      const r = fresh(), got = new Set<number>();
      r.advance(100);
      for (let i = 0; i < 60; i++) {
        r.shake(); r.advance(500);
        const d = digitOn(r);
        if (d === null || d < 1 || d > 6) return d === null ? ['Na schudden zie ik geen getal. Zet Toon getal in Bij schudden, met Willekeurig van 1 tot 6.', 'After shaking I see no number. Put Show number in On shake, with Random from 1 to 6.'] : ['Ik zag een ' + d + '. Een dobbelsteen gaat van 1 tot 6. Kijk naar de getallen in Willekeurig.', 'I saw a ' + d + '. A dice goes from 1 to 6. Check the numbers in Random.'];
        got.add(d);
      }
      return got.size === 6 ? null : ['Na 60 keer schudden kwamen er maar ' + got.size + ' verschillende getallen. Kiest je blok echt willekeurig van 1 tot 6?', 'After shaking 60 times only ' + got.size + ' different numbers came up. Does your block really pick randomly from 1 to 6?'];
    },
  },
  {
    slug: 'teller', chapter: 'herhalen',
    title: ['De tikteller', 'The tap counter'],
    goal: ['Tel hoe vaak je op A drukt. Met B begin je weer bij 0.', 'Count how often you press A. B starts again at 0.'],
    what: ['Je maakt een teller, zoals een kassa of een stappenteller. Daarvoor moet het bordje een getal onthouden.', 'You make a counter, like a till or a step counter. For that the board has to remember a number.'],
    learn: ['Een variabele is een vakje in het geheugen met een naam. Je kunt er een getal in zetten en het verhogen.', 'A variable is a box in memory with a name. You can put a number in it and increase it.'],
    steps: [
      { text: ['Zet in Bij start het blok Zet tellen op 0, en daaronder Toon getal met tellen.', 'Put the block Set count to 0 in On start, and below it Show number with count.'], why: ['Zo begint je teller op 0, en zie je dat ook.', 'This way your counter starts at 0, and you see that too.'] },
      { text: ['Zet in Bij knop A het blok Verhoog tellen met 1, en daaronder Toon getal met tellen.', 'Put the block Change count by 1 in On button A, and below it Show number with count.'], why: ['Verhogen haalt het getal uit het vakje, telt er 1 bij op en zet het terug.', 'Changing takes the number out of the box, adds 1 and puts it back.'] },
      { text: ['Zet in Bij knop B het blok Zet tellen op 0 en Toon getal met tellen.', 'Put Set count to 0 and Show number with count in On button B.'], why: ['Een reset zet de teller terug, zoals de 0-knop van een rekenmachine.', 'A reset puts the counter back, like the 0 button of a calculator.'] },
    ],
    snap: ['Het bordje onthoudt het getal in een variabele, net zoals jouw register in Computer bouwen een getal vasthield. Elke druk op A haalt het getal op, telt 1 erbij en bewaart het weer.', 'The board remembers the number in a variable, just like your register in Build a computer held on to a number. Every press of A fetches the number, adds 1 and stores it again.'],
    challenge: ['Laat knop B één aftrekken in plaats van naar 0 gaan. Wat gebeurt er onder de 0?', 'Make button B subtract one instead of going to 0. What happens below 0?'],
    real: ['Druk op A en zie het getal steeds één hoger worden. B zet het terug op 0.', 'Press A and watch the number go up by one each time. B sets it back to 0.'],
    levels: {
      bouwer: { learn: ['Variabelen: een naam voor een plek in het werkgeheugen, met toekennen en ophogen.', 'Variables: a name for a place in working memory, with assigning and incrementing.'], snap: ['tellen += 1 is lezen, optellen en terugschrijven. De processor doet dat met zijn rekeneenheid en een register.', 'count += 1 is read, add and write back. The processor does that with its arithmetic unit and a register.'] },
      maker: { learn: ['Globale toestand in een superloop en read-modify-write op een variabele.', 'Global state in a superloop and read-modify-write on a variable.'], snap: ['De variabele staat buiten alle functies (globaal), dus de lus en alle handlers delen hem. Bij echte interrupts zou read-modify-write een race kunnen geven; hier niet, omdat alles in dezelfde lus wordt afgehandeld.', 'The variable lives outside all functions (global), so the loop and all handlers share it. With real interrupts read-modify-write could race; not here, because everything is handled in the same loop.'] },
    },
    inputs: ['A', 'B'],
    solution: P({
      start: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }],
      knopA: [{ k: 'verhoog', n: 'tellen', e: { k: 'getal', v: 1 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }],
      knopB: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }],
    }),
    check: (fresh) => {
      const r = fresh(); r.advance(200);
      for (let i = 1; i <= 3; i++) { r.press('A'); r.advance(300); if (digitOn(r) !== i) return ['Na ' + i + ' keer op A drukken zou er ' + i + ' moeten staan. Verhoog je de variabele met 1 en laat je hem daarna zien?', 'After pressing A ' + i + ' times it should say ' + i + '. Do you change the variable by 1 and show it afterwards?']; }
      r.press('B'); r.advance(300);
      if (digitOn(r) !== 0) return ['Na B zou er 0 moeten staan. Zet de variabele in Bij knop B op 0 en laat hem zien.', 'After B it should say 0. Set the variable to 0 in On button B and show it.'];
      r.press('A'); r.advance(300);
      return digitOn(r) === 1 ? null : ['Na B en daarna A zou er 1 moeten staan. Zet B dezelfde variabele terug als die A verhoogt?', 'After B and then A it should say 1. Does B reset the same variable that A changes?'];
    },
  },
  {
    slug: 'aftellen', chapter: 'herhalen',
    title: ['Aftellen voor de lancering', 'Countdown to launch'],
    goal: ['Druk op A en het bordje telt af van 5 naar 1. Daarna verschijnt een pijl omhoog: lancering!', 'Press A and the board counts down from 5 to 1. Then an arrow up appears: launch!'],
    what: ['Je laat het bordje iets een paar keer herhalen, en telt daarbij omlaag, zoals bij een raketlancering.', 'You make the board repeat something a few times, counting down as it goes, like at a rocket launch.'],
    learn: ['Herhaal voert een rijtje een vast aantal keer uit. Met een variabele weet je bij welke ronde je bent.', 'Repeat runs a list a fixed number of times. With a variable you know which round you are in.'],
    steps: [
      { text: ['Zet in Bij knop A het blok Zet aftel op 5.', 'Put the block Set countdown to 5 in On button A.'], why: ['Het aftellen begint bij 5.', 'The countdown starts at 5.'] },
      { text: ['Zet eronder Herhaal 5 keer. Zet daarin Toon getal met aftel, Wacht 1000 en Verhoog aftel met -1.', 'Below it put Repeat 5 times. Inside it put Show number with countdown, Wait 1000 and Change countdown by -1.'], why: ['Elke ronde laat je het getal zien, wacht je een seconde en haal je er één af.', 'Each round you show the number, wait a second and take one off.'] },
      { text: ['Zet na het herhaalblok Toon plaatje met Pijl.', 'After the repeat block put Show picture with Arrow.'], why: ['Wat na het herhaalblok staat, gebeurt pas als alle rondes klaar zijn.', 'What comes after the repeat block only happens when all rounds are done.'] },
    ],
    snap: ['Herhaal doet hetzelfde rijtje een vast aantal keer. Door de variabele elke keer met 1 te verlagen, ziet elke ronde er anders uit. Zo telt een computer: steeds dezelfde stap met een getal dat verandert.', 'Repeat does the same list a fixed number of times. By lowering the variable by 1 each time, every round looks different. That is how a computer counts: the same step again and again with a number that changes.'],
    challenge: ['Laat het aftellen bij 9 beginnen. Wat moet je allemaal veranderen?', 'Make the countdown start at 9. What do you need to change?'],
    real: ['Druk op A: 5, 4, 3, 2, 1 en dan een pijl omhoog.', 'Press A: 5, 4, 3, 2, 1 and then an arrow up.'],
    levels: {
      bouwer: { learn: ['De for-lus met een vast aantal herhalingen, en een lusvariabele die per ronde verandert.', 'The for loop with a fixed number of iterations, and a loop variable that changes every round.'], snap: ['In Python wordt Herhaal een for-lus over range(5). Je had ook de lusvariabele zelf kunnen gebruiken: for i in range(5, 0, -1). Dan heb je de extra variabele niet nodig.', 'In Python Repeat becomes a for loop over range(5). You could also use the loop variable itself: for i in range(5, 0, -1). Then you do not need the extra variable.'] },
      maker: { learn: ['Begrensde lussen en het verschil tussen een teller en een lusindex.', 'Bounded loops and the difference between a counter and a loop index.'], snap: ['Een begrensde lus heeft een bekend aantal iteraties: goed te voorspellen, belangrijk in firmware met deadlines. De blokken gebruiken een aparte teller; in Python is range met een negatieve stap idiomatischer.', 'A bounded loop has a known number of iterations: predictable, which matters in firmware with deadlines. The blocks use a separate counter; in Python range with a negative step is more idiomatic.'] },
    },
    inputs: ['A'],
    solution: P({ knopA: [{ k: 'zet', n: 'aftel', e: { k: 'getal', v: 5 } }, { k: 'herhaal', n: 5, body: [{ k: 'toongetal', e: { k: 'var', n: 'aftel' } }, { k: 'wacht', ms: 1000 }, { k: 'verhoog', n: 'aftel', e: { k: 'getal', v: -1 } }] }, img('pijl')] }),
    check: (fresh) => {
      const r = fresh(); r.advance(100); r.press('A');
      const order: string[] = [];
      for (let t = 0; t < 8000; t += 50) { r.advance(50); const d = digitOn(r); const k = d !== null ? String(d) : isImage(r.board.leds, 'pijl') ? 'pijl' : ''; if (k && order[order.length - 1] !== k) order.push(k); }
      const want = ['5', '4', '3', '2', '1', 'pijl'];
      if (order.join() === want.join()) return null;
      if (!order.length) return ['Na een druk op A gebeurt er niets. Zet het aftellen in Bij knop A.', 'After pressing A nothing happens. Put the countdown in On button A.'];
      return ['Ik zag: ' + order.join(', ') + '. Het moet zijn: 5, 4, 3, 2, 1, pijl. Kijk naar het begingetal, het aantal keer herhalen en het verhogen met -1.', 'I saw: ' + order.join(', ') + '. It should be: 5, 4, 3, 2, 1, arrow. Check the start number, the number of repeats and the change by -1.'];
    },
  },
  {
    slug: 'thermometer', chapter: 'sensoren',
    title: ['De thermometer', 'The thermometer'],
    goal: ['Laat het bordje steeds de temperatuur laten zien.', 'Make the board keep showing the temperature.'],
    what: ['In de processor van het bordje zit een temperatuursensor. Jij maakt er een thermometer van.', 'Inside the board’s processor is a temperature sensor. You turn it into a thermometer.'],
    learn: ['Een sensor meet iets uit de echte wereld en geeft het als een getal aan je programma.', 'A sensor measures something from the real world and gives it to your program as a number.'],
    steps: [
      { text: ['Zet in Steeds het blok Toon getal.', 'Put the block Show number in Forever.'], why: ['In Steeds meet het bordje opnieuw zodra het getal is getoond.', 'In Forever the board measures again as soon as the number has been shown.'] },
      { text: ['Tik op het getal en kies Sensor: temperatuur.', 'Tap the number and choose Sensor: temperature.'], why: ['De sensor geeft graden Celsius. Op het scherm kun je hem met een schuifje warmer of kouder maken.', 'The sensor gives degrees Celsius. On the screen you can make it warmer or colder with a slider.'] },
      { text: ['Zet eronder Wacht 1000. Druk op Starten en schuif aan de temperatuur.', 'Put Wait 1000 below it. Press Start and move the temperature slider.'], why: ['Een thermometer hoeft niet elke milliseconde te meten. Eén keer per seconde is rustiger om te lezen.', 'A thermometer does not need to measure every millisecond. Once a second is calmer to read.'] },
    ],
    snap: ['De sensor zet warmte om in een getal. Jouw programma laat dat getal zien en meet daarna opnieuw. Zo werkt elke digitale thermometer: meten, tonen, en weer meten.', 'The sensor turns warmth into a number. Your program shows that number and then measures again. Every digital thermometer works this way: measure, show, and measure again.'],
    challenge: ['Laat een hart zien als het warmer is dan 25 graden. Welk blok heb je daarvoor nodig?', 'Show a heart when it is warmer than 25 degrees. Which block do you need for that?'],
    real: ['Het bordje laat steeds een getal zien, zoals 21. Houd je duim op de processor en kijk of het stijgt.', 'The board keeps showing a number, like 21. Hold your thumb on the processor and see if it rises.'],
    levels: {
      bouwer: { learn: ['Een sensor uitlezen in een lus: bemonsteren met een vaste tussentijd.', 'Reading a sensor in a loop: sampling at a fixed interval.'], snap: ['temperature() geeft de temperatuur van de chip in hele graden. Die ligt vaak iets boven de kamertemperatuur, omdat de processor zelf warm wordt. Je bemonstert hier met 1 hertz.', 'temperature() gives the chip temperature in whole degrees. It is often a bit above room temperature, because the processor itself warms up. Here you sample at 1 hertz.'] },
      maker: { learn: ['De interne temperatuursensor van de nRF52 en bemonsteringsfrequentie.', 'The nRF52’s internal temperature sensor and sampling rate.'], snap: ['De temperatuur van de chip zelf volgt de omgeving met offset en vertraging. Voor nauwkeurige metingen gebruik je een externe sensor via I2C, met kalibratie. Bemonster minstens twee keer zo snel als de snelste verandering die je wilt zien.', 'The temperature of the chip itself follows ambient with an offset and a lag. For accurate readings use an external sensor over I2C, with calibration. Sample at least twice as fast as the fastest change you want to see.'] },
    },
    inputs: ['temperatuur'],
    solution: P({ steeds: [{ k: 'toongetal', e: { k: 'sensor', s: 'temperatuur' } }, { k: 'wacht', ms: 1000 }] }),
    check: (fresh) => {
      const r = fresh();
      for (const v of [7, 3]) {
        r.set('temperatuur', v);
        let ok = false;
        for (let t = 0; t < 3000 && !ok; t += 50) { r.advance(50); ok = digitOn(r) === v; }
        if (!ok) return ['Bij ' + v + ' graden zie ik geen ' + v + ' op het scherm. Laat je de sensor temperatuur zien in Steeds?', 'At ' + v + ' degrees I see no ' + v + ' on the screen. Do you show the temperature sensor in Forever?'];
      }
      return null;
    },
  },
  {
    slug: 'nachtlicht-code', chapter: 'sensoren',
    title: ['Het slimme nachtlampje', 'The smart night light'],
    goal: ['Alle lichtjes gaan aan als het donker is, en uit als het licht is.', 'All lights switch on when it is dark, and off when it is light.'],
    what: ['Weet je nog het nachtlampje uit Computer bouwen? Toen deed een lichtsensor met een stroomdeurtje het werk. Nu doet een programma het, met een als-dan-blok.', 'Remember the night light from Build a computer? Then a light sensor with a valve did the work. Now a program does it, with an if-then block.'],
    learn: ['Met Als kiest het programma zelf wat het doet, afhankelijk van een meting.', 'With If the program chooses for itself what to do, depending on a measurement.'],
    steps: [
      { text: ['Zet in Steeds het blok Als … anders.', 'Put the block If … else in Forever.'], why: ['Als is een vraag met een ja of nee als antwoord. Bij ja doet het bordje het eerste rijtje, bij nee het tweede.', 'If is a question with yes or no as the answer. On yes the board does the first list, on no the second.'] },
      { text: ['Maak de vraag: Sensor licht < 50.', 'Make the question: Sensor light < 50.'], why: ['Het lichtniveau gaat van 0 (donker) tot 255 (fel). Onder de 50 noemen we het donker.', 'The light level goes from 0 (dark) to 255 (bright). Below 50 we call it dark.'] },
      { text: ['Zet bij Dan het blok Toon plaatje Alles aan, en bij Anders het blok Wis scherm.', 'Put Show picture All on under Then, and Clear screen under Else.'], why: ['Zo gaat het licht aan in het donker en uit in het licht. Schuif aan de lichtsensor om het te proberen.', 'That way the light switches on in the dark and off in the light. Move the light slider to try it.'] },
    ],
    snap: ['Je programma stelt steeds een vraag: is het donker? Het antwoord kiest wat er gebeurt. Dat is precies wat je poortwachters in Computer bouwen deden, maar nu in een programma dat je zo kunt veranderen.', 'Your program keeps asking a question: is it dark? The answer decides what happens. That is exactly what your gatekeepers did in Build a computer, but now in a program you can change in a moment.'],
    challenge: ['Maak het lampje alleen half aan als het schemert: tussen 50 en 120. Hoeveel als-blokken heb je nodig?', 'Make the lamp only half on at dusk: between 50 and 120. How many if blocks do you need?'],
    real: ['Houd je hand boven het scherm: alle lichtjes gaan aan. Haal je hand weg: ze gaan uit.', 'Hold your hand over the screen: all lights switch on. Take your hand away: they switch off.'],
    levels: {
      bouwer: { learn: ['Voorwaardelijke opdrachten (if/else) met een vergelijking als voorwaarde.', 'Conditional statements (if/else) with a comparison as the condition.'], snap: ['display.read_light_level() gebruikt de LED’s zelf als lichtsensor: een LED geeft een klein stroompje af als er licht op valt. De vergelijking licht < 50 is waar of onwaar, 1 of 0.', 'display.read_light_level() uses the LEDs themselves as a light sensor: an LED gives off a tiny current when light falls on it. The comparison light < 50 is true or false, 1 or 0.'] },
      maker: { learn: ['Drempelwaarde en het nut van hysterese om klapperen te voorkomen.', 'A threshold and the use of hysteresis to prevent chattering.'], snap: ['Met één drempel kan de uitgang rond 50 snel aan en uit klapperen. Gebruik twee drempels (bijvoorbeeld aan onder 40, uit boven 60) en onthoud de toestand: dat is hysterese, zoals een Schmitt-trigger als de 74HC14 in hardware doet.', 'With one threshold the output can chatter on and off around 50. Use two thresholds (for example on below 40, off above 60) and remember the state: that is hysteresis, as a Schmitt trigger like the 74HC14 does in hardware.'] },
    },
    inputs: ['licht'],
    solution: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'licht' }, b: { k: 'getal', v: 50 } }, dan: [img('alles')], anders: [{ k: 'wis' }] }] }),
    check: (fresh) => {
      const r = fresh();
      r.set('licht', 200); r.advance(500);
      if (litCount(r.board.leds) !== 0) return ['In fel licht (200) zijn er nog lichtjes aan. Zet Wis scherm bij Anders.', 'In bright light (200) some lights are still on. Put Clear screen under Else.'];
      r.set('licht', 10); r.advance(500);
      if (litCount(r.board.leds) !== 25) return ['In het donker (10) gaan niet alle lichtjes aan. Is de vraag Sensor licht < 50, met Alles aan bij Dan?', 'In the dark (10) not all lights switch on. Is the question Sensor light < 50, with All on under Then?'];
      r.set('licht', 200); r.advance(500);
      return litCount(r.board.leds) === 0 ? null : ['Als het weer licht wordt, blijven de lichtjes aan. Staat het als-blok in Steeds, zodat het bordje blijft meten?', 'When it gets light again, the lights stay on. Is the if block in Forever, so the board keeps measuring?'];
    },
  },
  {
    slug: 'steen-papier-schaar', chapter: 'spelletjes',
    title: ['Steen, papier, schaar', 'Rock, paper, scissors'],
    goal: ['Schud het bordje en het kiest steen, papier of schaar. Speel tegen een vriend!', 'Shake the board and it picks rock, paper or scissors. Play against a friend!'],
    what: ['Je combineert alles: een gebeurtenis, een variabele, een willekeurig getal en keuzes met als.', 'You combine everything: an event, a variable, a random number and choices with if.'],
    learn: ['Een willekeurig getal kan een keuze worden: 1 is steen, 2 is papier, 3 is schaar.', 'A random number can become a choice: 1 is rock, 2 is paper, 3 is scissors.'],
    steps: [
      { text: ['Zet in Bij schudden het blok Zet keuze op Willekeurig van 1 tot 3.', 'Put Set choice to Random from 1 to 3 in On shake.'], why: ['Het getal onthoud je, zodat je het daarna een paar keer kunt vergelijken.', 'You remember the number so you can compare it a few times afterwards.'] },
      { text: ['Zet eronder Als keuze = 1, dan Toon plaatje Vierkant (steen).', 'Below it put If choice = 1, then Show picture Square (rock).'], why: ['Elke vraag kijkt of de keuze één bepaald getal is.', 'Each question checks whether the choice is one particular number.'] },
      { text: ['Voeg nog een Als toe voor 2 met Alles aan (papier), en een voor 3 met Nee (schaar, een kruis).', 'Add another If for 2 with All on (paper), and one for 3 with No (scissors, a cross).'], why: ['Drie vragen, drie plaatjes. Altijd is er precies één waar.', 'Three questions, three pictures. Exactly one is always true.'] },
    ],
    snap: ['Het bordje kiest een getal en vertaalt het met als-blokken naar een plaatje. Zo maken veel spellen keuzes: een getal, en regels die zeggen wat dat getal betekent.', 'The board picks a number and translates it to a picture with if blocks. Many games make choices like this: a number, and rules that say what that number means.'],
    challenge: ['Maak er een spel met vijf plaatjes van: steen, papier, schaar, hagedis en Spock.', 'Turn it into a game with five pictures: rock, paper, scissors, lizard and Spock.'],
    real: ['Tel samen tot drie, schud je bordjes en kijk wie er wint.', 'Count to three together, shake your boards and see who wins.'],
    levels: {
      bouwer: { learn: ['Een willekeurige waarde coderen als keuze, met meerdere if-takken.', 'Encoding a random value as a choice, with several if branches.'], snap: ['In Python zou je hier if, elif en else gebruiken. Dan wordt na een ware vraag de rest overgeslagen. Met drie losse if’s werkt het ook, omdat er altijd precies één waar is.', 'In Python you would use if, elif and else here. Then after a true question the rest is skipped. With three separate ifs it works too, because exactly one is always true.'] },
      maker: { learn: ['Een uniforme verdeling over een kleine set en een opzoektabel in plaats van takken.', 'A uniform distribution over a small set and a lookup table instead of branches.'], snap: ['Netter is een lijst met drie Images en die indexeren met random.randrange(3), of random.choice(lijst). Minder takken, minder kans op fouten, en makkelijk uit te breiden naar vijf.', 'Cleaner is a list of three Images indexed with random.randrange(3), or random.choice(list). Fewer branches, less chance of mistakes, and easy to extend to five.'] },
    },
    inputs: ['schud'],
    solution: P({ schud: [
      { k: 'zet', n: 'keuze', e: { k: 'willekeurig', min: 1, max: 3 } },
      { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'keuze' }, b: { k: 'getal', v: 1 } }, dan: [img('vierkant')], anders: [] },
      { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'keuze' }, b: { k: 'getal', v: 2 } }, dan: [img('alles')], anders: [] },
      { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'keuze' }, b: { k: 'getal', v: 3 } }, dan: [img('nee')], anders: [] },
    ] }),
    check: (fresh) => {
      const r = fresh(), got = new Set<string>(); r.advance(100);
      for (let i = 0; i < 40; i++) {
        r.shake(); r.advance(300);
        const k = (['vierkant', 'alles', 'nee'] as ImageName[]).find((p) => isImage(r.board.leds, p));
        if (!k) return ['Na schudden zie ik geen steen (vierkant), papier (alles aan) of schaar (nee).', 'After shaking I see no rock (square), paper (all on) or scissors (no).'];
        got.add(k);
      }
      return got.size === 3 ? null : ['Na 40 keer schudden kwamen er maar ' + got.size + ' van de drie plaatjes. Kiest Willekeurig van 1 tot 3, en heeft elk getal een als-blok?', 'After 40 shakes only ' + got.size + ' of the three pictures came up. Does Random pick from 1 to 3, and does each number have an if block?'];
    },
  },
];

