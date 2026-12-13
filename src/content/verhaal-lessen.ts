/**
 * Het verhaal: het eerste deel van Computer bouwen (keuze Rene, 12 dec 2026).
 * Drie korte kijklessen zonder spullen: wat een computer doet, dat hij vol schakelaartjes zit, en de reis die je in dit pad maakt.
 * Elke les heeft uitleg, een proefje op het scherm en drie vragen. Het lesscherm is renderKijkLesson uit pc.ts; de proefjes staan in src/verhaal.ts.
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen';

export const VERHAAL_CHAPTER_ID = 15;
export const VERHAAL_CHAPTER = { key: String(VERHAAL_CHAPTER_ID), title: ['Het verhaal', 'The story'] as Words, sub: ['Drie korte lessen zonder spullen: eerst snappen, dan bouwen', 'Three short lessons without parts: understand first, then build'] as Words, icon: 'story' };

/** In het proefje van les 1 typ je een woord van minstens zoveel letters. */
export const LETTERS_MIN = 3;

/** Rekenwerk voor het proefje Je naam in lampjes. */
/** De acht bits van een getal tot 255, links de hoogste. */
export const bitsOf = (n: number): number[] => Array.from({ length: 8 }, (_, i) => (n >> (7 - i)) & 1);
/** Het getal van een letter zoals een computer het opslaat (ASCII/Latin-1); tekens daarbuiten passen niet in acht lampjes. */
export const codeOf = (ch: string): number | undefined => { const c = ch.codePointAt(0)!; return c < 256 ? c : undefined; };


const q = (qq: Words, opts: Words[], why: Words) => ({ q: qq, opts, a: 0, why });

export const VERHAAL_LESSONS: PcLesson[] = [
  {
    slug: 'verhaal-wat-doet-een-computer',
    title: ['Wat doet een computer eigenlijk?', 'What does a computer actually do?'],
    goal: ['Ontdek dat alles in een computer een getal is, en dat elk getal een rij lampjes is die aan of uit staan.', 'Discover that everything in a computer is a number, and that every number is a row of lights that are on or off.'],
    learn: ['Een computer doet steeds drie dingen: onthouden, rekenen en laten zien. Alles wat hij gebruikt is een getal, en elk getal is een rij aan en uit (bits).', 'A computer keeps doing three things: remember, calculate and show. Everything it uses is a number, and every number is a row of on and off (bits).'],
    cards: [
      { h: ['Alles is een getal', 'Everything is a number'], p: ['Een letter, een foto, een liedje: voor een computer is het allemaal een rij getallen. De letter A is 65. Een foto is een lange lijst met hoe rood, groen en blauw elk puntje is.', 'A letter, a photo, a song: to a computer it is all a row of numbers. The letter A is 65. A photo is a long list of how red, green and blue each dot is.'] },
      { h: ['Elk getal is aan en uit', 'Every number is on and off'], p: ['Een computer kent geen cijfers 0 tot en met 9. Hij heeft alleen draadjes waar stroom op staat of niet: aan of uit, 1 of 0. Acht van die draadjes samen (een byte) maken elk getal van 0 tot 255.', 'A computer knows no digits 0 to 9. It only has wires that carry current or not: on or off, 1 or 0. Eight of those wires together (a byte) make every number from 0 to 255.'] },
      { h: ['Drie dingen, heel snel', 'Three things, very fast'], p: ['Onthouden, rekenen en laten zien: meer doet een computer niet. Je laptop doet het miljarden keren per seconde. In dit pad bouw je een computer die precies hetzelfde doet, maar langzaam genoeg om het te zien.', 'Remember, calculate and show: a computer does nothing more. Your laptop does it billions of times per second. In this path you build a computer that does exactly the same, but slowly enough to watch.'] },
    ],
    widget: { w: 'letters', h: ['Je naam in lampjes', 'Your name in lights'], p: ['Typ een woord. Je ziet bij elke letter het getal en de acht lampjes die de computer ervoor gebruikt.', 'Type a word. For every letter you see the number and the eight lights the computer uses for it.'], goal: ['Typ je eigen naam, of een ander woord van minstens drie letters.', 'Type your own name, or another word of at least three letters.'] },
    quiz: [
      q(['Wat is een foto voor een computer?', 'What is a photo to a computer?'], [['Een lange rij getallen', 'A long row of numbers'], ['Een klein schilderijtje in de chip', 'A small painting inside the chip'], ['Een geluid', 'A sound'], ["Eén getal voor de hele foto","One number for the whole photo"]], ['Elk puntje van de foto is een paar getallen: hoeveel rood, groen en blauw.', 'Every dot of the photo is a few numbers: how much red, green and blue.']),
      q(['Hoeveel standen heeft één draadje in een computer?', 'How many states does one wire in a computer have?'], [['Twee: aan en uit', 'Two: on and off'], ['Tien: 0 tot en met 9', 'Ten: 0 to 9'], ['Zoveel als je wilt', 'As many as you like'], ["Acht: één voor elke plek in een byte","Eight: one for each place in a byte"]], ['Stroom staat erop of niet. Daarom rekent een computer met alleen 1 en 0.', 'Current is on it or not. That is why a computer calculates with only 1 and 0.']),
      q(['Welke drie dingen doet een computer steeds?', 'Which three things does a computer keep doing?'], [['Onthouden, rekenen en laten zien', 'Remember, calculate and show'], ['Tekenen, zingen en praten', 'Draw, sing and talk'], ['Opladen, afkoelen en wachten', 'Charge, cool down and wait'], ["Meten, opslaan en alles wissen","Measure, store and erase everything"]], ['Ook tekenen en praten zijn voor een computer onthouden, rekenen en laten zien, heel vaak achter elkaar.', 'Even drawing and talking are, to a computer, remembering, calculating and showing, many times in a row.']),
    ],
  },
  {
    slug: 'verhaal-schakelaartjes',
    title: ['Miljarden schakelaartjes', 'Billions of tiny switches'],
    goal: ['Zie hoe een schakelaar een lampje bedient, en hoe stroom zelf een schakelaar kan omzetten.', 'See how a switch controls a light, and how current itself can flip a switch.'],
    learn: ['Een chip zit vol stroomdeurtjes (transistors): schakelaars die door stroom worden omgezet. Zo kan de ene schakeling de volgende bedienen.', 'A chip is full of valves (transistors): switches that are flipped by current. That way one circuit can control the next.'],
    cards: [
      { h: ['Stroom loopt in een rondje', 'Current flows in a loop'], p: ['Stroom gaat van de plus van de batterij, door het lampje, terug naar de min. Is het rondje ergens open, dan stopt de stroom en is het lampje uit.', 'Current goes from the plus of the battery, through the light, back to the minus. If the loop is open anywhere, the current stops and the light is off.'] },
      { h: ['Een schakelaar zonder vinger', 'A switch without a finger'], p: ['Een gewone schakelaar zet jij om met je vinger. Een stroomdeurtje (transistor) is een schakelaar die je omzet met een klein beetje stroom op zijn stuurpootje. Er is geen vinger meer nodig.', 'You flip an ordinary switch with your finger. A valve (transistor) is a switch that you flip with a little current on its control leg. No finger is needed any more.'] },
      { h: ['Schakelaars die elkaar bedienen', 'Switches that control each other'], p: ['De stroom uit de ene schakeling kan het stroomdeurtje van de volgende omzetten. Zo kunnen schakelingen samen beslissen, rekenen en onthouden. In de processor van je laptop zitten miljarden stroomdeurtjes.', 'The current from one circuit can flip the valve of the next. That way circuits can decide, calculate and remember together. The processor in your laptop holds billions of valves.'] },
    ],
    widget: { w: 'deurtje', h: ['Eén tik, twee lampjes', 'One tap, two lights'], p: ['Tik op de schakelaar. De stroom naar het eerste lampje zet ook het stroomdeurtje om. Draai daarna het stroomdeurtje om, zodat het juist dicht gaat als er stroom komt.', 'Tap the switch. The current to the first light also flips the valve. Then turn the valve around, so it closes exactly when current arrives.'], goal: ['Zet allebei de lampjes aan. Maak daarna dat het eerste lampje brandt en het tweede uit is.', 'Turn both lights on. Then make the first light on and the second one off.'] },
    quiz: [
      q(['Wat is een stroomdeurtje (transistor)?', 'What is a valve (transistor)?'], [['Een schakelaar die door stroom wordt omgezet', 'A switch that is flipped by current'], ['Een heel klein lampje', 'A very small light'], ['Een batterij', 'A battery'], ["Een stroomrem die je met de hand verdraait","A current brake you turn by hand"]], ['Een klein beetje stroom op het stuurpootje zet het deurtje open of dicht.', 'A little current on the control leg opens or closes the valve.']),
      q(['Het rondje is op één plek open. Wat doet het lampje?', 'The loop is open in one place. What does the light do?'], [['Het is uit', 'It is off'], ['Het brandt zwakker', 'It is dimmer'], ['Het brandt gewoon', 'It is on as usual'], ["Het blijft aan tot je nog een gat maakt","It stays on until you make another gap"]], ['Stroom heeft een heel rondje nodig. Eén opening is genoeg om alles te stoppen.', 'Current needs a whole loop. One gap is enough to stop everything.']),
      q(['Waarom zijn schakelaars die elkaar bedienen zo handig?', 'Why are switches that control each other so useful?'], [['Zo kunnen schakelingen samen beslissen en rekenen, zonder vinger', 'Circuits can then decide and calculate together, without a finger'], ['Zo gaat de batterij langer mee', 'The battery then lasts longer'], ['Zo heb je geen draadjes meer nodig', 'You then need no more wires'], ["Ze maken zelf stroom en voeden zo een volgend rondje","They produce their own current and power the next circuit that way"]], ['De uitkomst van de ene schakeling stuurt de volgende. Zo bouw je een computer op uit schakelaartjes.', 'The result of one circuit drives the next. That is how you build a computer out of tiny switches.']),
    ],
  },
  {
    slug: 'verhaal-jouw-reis',
    title: ['Jouw reis: van lampje tot computer', 'Your journey: from light to computer'],
    goal: ['Bekijk de zes mijlpalen van dit pad en welke vraag je bij elke mijlpaal kunt beantwoorden.', 'Look at the six milestones of this path and which question you can answer at each one.'],
    learn: ['Je bouwt de computer laag voor laag: stroom, beslissen, rekenen, onthouden, stappen volgen en een programma. Elke laag rust op de vorige.', 'You build the computer layer by layer: current, deciding, calculating, remembering, following steps and a program. Every layer rests on the one before.'],
    cards: [
      { h: ['Laag voor laag', 'Layer by layer'], p: ['Niemand bouwt een computer in één keer. Je begint onderaan, met stroom en één lampje. Wat je in een les bouwt, gebruik je weer in de volgende, net als stenen in een muur.', 'Nobody builds a computer in one go. You start at the bottom, with current and one light. What you build in one lesson you use again in the next, like bricks in a wall.'] },
      { h: ['Op je scherm en op je prikbord', 'On your screen and on your board'], p: ['Elke les kun je op je scherm doen: Schakel rekent na of je schakeling klopt. Wil je het echt bouwen, dan doe je hetzelfde met echte onderdelen op een prikbord (breadboard). In het volgende hoofdstuk zie je wat je daarvoor nodig hebt.', 'You can do every lesson on your screen: Schakel checks whether your circuit works. If you want to build it for real, you do the same with real parts on a board (breadboard). The next chapter shows what you need for that.'] },
      { h: ['Zo gaat een les', 'How a lesson goes'], p: ['Elke les heeft dezelfde stappen: uitleg, proberen, bouwen, testen en klaar. Je kunt altijd stoppen. Schakel onthoudt waar je was, en je kiest zelf hoeveel uitleg je wilt.', 'Every lesson has the same steps: explanation, try, build, test and done. You can always stop. Schakel remembers where you were, and you choose how much explanation you want.'] },
    ],
    widget: { w: 'reis', h: ['De zes mijlpalen', 'The six milestones'], p: ['Tik op een mijlpaal. Je ziet wat je dan bouwt en welke vraag je daarna kunt beantwoorden.', 'Tap a milestone. You see what you build there and which question you can answer afterwards.'], goal: ['Bekijk alle zes de mijlpalen.', 'Look at all six milestones.'] },
    quiz: [
      q(['Waarmee begin je in dit pad?', 'What do you start with in this path?'], [['Met stroom en één lampje', 'With current and one light'], ['Met een programma schrijven', 'With writing a program'], ['Met een laptop openschroeven', 'With opening up a laptop'], ["Met een klok die meteen acht bits telt","With a clock that immediately counts eight bits"]], ['Onderaan begint alles met stroom die een rondje loopt.', 'At the bottom everything starts with current flowing in a loop.']),
      q(['Heb je echte onderdelen nodig om de lessen te doen?', 'Do you need real parts to do the lessons?'], [['Nee, alles kan op je scherm; echt bouwen kan erbij', 'No, everything works on your screen; building for real is extra'], ['Ja, zonder prikbord kan het niet', 'Yes, it does not work without a board'], ['Alleen voor de laatste les', 'Only for the last lesson'], ["Je kunt het op het scherm alleen nakijken, niet proberen","On screen you can only review the results, not try it"]], ['Schakel rekent elke schakeling op je scherm na. Met een prikbord bouw je hetzelfde echt.', 'Schakel checks every circuit on your screen. With a board you build the same thing for real.']),
      q(['Waarom bouw je laag voor laag?', 'Why do you build layer by layer?'], [['Elke laag gebruikt wat je in de vorige bouwde', 'Every layer uses what you built in the one before'], ['Zo is het sneller klaar', 'It is finished faster that way'], ['Omdat chips alleen in lagen passen', 'Because chips only fit in layers'], ["Je moet dan telkens opnieuw met een lege schakeling beginnen","You have to start over with an empty circuit each time"]], ['Een rekenmachine gebruikt poorten, een computer gebruikt de rekenmachine en het geheugen.', 'A calculator uses gates, a computer uses the calculator and the memory.']),
    ],
  },
];
