import { bouwles } from '../../bouwles.ts';
import { LDR, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_FLAT, HELP_POWER, POWER, VOEDING, bit, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-6 en opgeslagen voortgang hangen eraan. */
  id: 6,
  nl: {
    chapter: 1, title: 'Het nachtlampje', tech: 'De lichtsensor als stuurstroom',
    goal: 'Maak een lampje dat vanzelf aangaat als het donker wordt.',
    tryText: 'Tik op Buiten is het om de zon te laten zakken. Zodra het donker wordt, merkt de lichtsensor dat en gaat de straatlamp vanzelf aan. Op je eigen prikbord maak je dezelfde proef door de sensor met je hand af te dekken.',
    predict: { q: 'De zon zakt en er valt minder licht op de sensor. Wat doet de straatlamp?', opts: ['Hij gaat aan', 'Hij gaat uit', 'Er verandert niets', "Hij gaat alleen aan als iemand daarnaast op een knop drukt"], a: 0, why: 'In het donker houdt de sensor de stroom tegen. Het stuurstroompje kan dan alleen nog naar het stroomdeurtje, en dat gaat open.', set: { N: true } },
    steps: [
      { text: 'Steek het [[stroomdeurtje|transistor]] in <b>c9, c10 en c11</b>, met de <b>platte kant naar links</b>. Draadje van <b>a11</b> naar de <b>min-rij</b>.', add: [NPN('c', 9), W('a11', 'L-')] },
      { text: 'Steek de [[stroomrem van 220|r220]] van de <b>plus-rij</b> naar <b>a8</b>. Lampje met de <b>lange poot in d8</b> en de korte in <b>d9</b>.', add: [R('L+:4', 'a8', 220), LED('d8', 'd9', 'yellow', 'D1')] },
      { text: 'Steek de [[lichtsensor|ldr]] met één poot in <b>a10</b> en de andere in de <b>min-rij</b> ernaast. Hij mag op twee manieren; allebei goed.', add: [LDR('a10', 'L-')] },
      { text: 'Draadje van de <b>plus-rij</b> naar <b>a14</b>. Dan de [[stroomrem van 100k|r100k]] van <b>b14</b> naar <b>b10</b>.', add: [W('L+', 'a14'), R('b14', 'b10', 100000)] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min. Houd je hand boven de sensor.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'N', label: 'Buiten is het', kind: 'press', on: 'donker', off: 'licht' }],
    logic: (s) => ({ D1: bit(s.N) }),
    say: (s) => (s.N ? 'Het is donker buiten. De straatlamp gaat vanzelf aan.' : 'Het is licht buiten. De straatlamp blijft uit.'),
    help: [
      { q: 'Wijst de platte kant van het stroomdeurtje naar links?', fix: 'Draai het om. Andersom zitten de pootjes verwisseld.' },
      { q: 'Zit de lichtsensor in a10 en in de min-rij, en de stroomrem van 100k van b14 naar b10?', fix: 'De sensor en de stroomrem moeten allebei in rij 10 uitkomen, bij de middelste poot van het deurtje.' },
      { q: 'Is het donker genoeg? Dek de sensor helemaal af met je hand of een dop.', fix: 'Bij fel licht blijft het lampje uit. Dat hoort zo.' },
      voedingHulp,
    ],
    snap: 'De lichtsensor remt minder in het licht. Dan stroomt het stuurstroompje weg naar min en blijft het deurtje dicht. In het donker gaat het stroompje naar het deurtje. Het lampje gaat aan.',
    names: ['ldr', 'transistor'],
    deeper: [
      { level: 1, h: 'Waar kom je dit tegen?', p: 'Straatlantaarns, nachtlampjes en het scherm van je telefoon werken zo: een sensor meet het licht en een schakeling beslist.' },
      { level: 2, h: 'De spanningsdeler', p: 'De weerstand van 100 kΩ en de LDR verdelen samen de 5 V. In het licht is de LDR ongeveer 5 kΩ en staat er 0,2 V op de basis: te weinig, want de transistor heeft ongeveer 0,6 V nodig. In het donker is de LDR meer dan 1 MΩ en loopt er ruim 40 microampère de basis in.' },
      { level: 2, h: 'Brandt het lampje zwak?', p: 'De helderheid hangt af van de versterking van jouw transistor. Probeer dan een lagere weerstand, bijvoorbeeld 47 kΩ. Het lampje gaat dan wel eerder aan in de schemering.' },
    ],
    challenge: 'Wissel de sensor en de stroomrem van 100k van plaats. Wat doet het lampje nu in het licht?',
    coach: 'Raad samen waar in huis zo’n schakeling zit. Ga daarna samen met het bord een donkere kast in.',
    parts: [['bb', 1], ['npn', 1], ['ldr', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['c9', 'd9'], ['a11', 'c11'], ['c11', 'L-'], ['a8', 'd8'], ['b10', 'c10'], ['a10', 'c10'], ['L+', 'b14']], diff: [['L+', 'L-'], ['c9', 'c10'], ['c10', 'c11'], ['L+', 'c10']], links: [['L+', 'c10', 'res', 100000], ['c10', 'L-', 'ldr'], ['L+', 'd8', 'res', 220]] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een lampje dat zelf merkt dat het donker wordt, zoals een straatlantaarn. Het is je eerste schakeling die iets doet zonder dat jij een knop indrukt: ze meet iets en beslist zelf.',
      happens: 'In het licht blijft het lampje uit. Houd je je hand boven de sensor, dan gaat het aan.',
      plan: ['Het stroomdeurtje en zijn weg naar min.', 'Het lampje met zijn stroomrem.', 'De lichtsensor, die de plaats van de knop inneemt.', 'Een heel grote stroomrem voor het stuurstroompje, en dan de voeding.'],
      learn: 'Een sensor kan de plaats van je vinger innemen.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) zet straks het lampje aan en uit. Het draadje verbindt zijn onderste poot met min. De middelste poot blijft nog leeg. Daar komen straks de sensor en de grote stroomrem samen: zij beslissen of het deurtje opengaat.', 'Zonder deurtje kan de sensor het lampje niet bedienen: de sensor laat zelf veel te weinig stroom door.'],
      ['Het lampje (LED) met zijn stroomrem (weerstand), precies zoals bij Je eerste lampje. De weg van plus naar het deurtje is nu klaar. Het lampje wacht tot het deurtje opengaat, en dat gebeurt pas in het donker.', 'Zonder stroomrem gaat het lampje stuk zodra het deurtje opengaat.'],
      ['De lichtsensor (LDR) remt minder als er licht op valt. Dan stroomt het stuurstroompje weg naar min en blijft het deurtje dicht. Houd je straks je hand erboven, dan gaat hij juist harder remmen. Het stroompje moet dan het deurtje in, en het lampje gaat aan.', 'Zonder sensor gaat al het stuurstroompje naar het deurtje. Het lampje brandt dan altijd, ook overdag.'],
      ['Deze heel grote stroomrem (weerstand) levert het stuurstroompje. Dat stroompje kiest: door de sensor naar min, of het deurtje in. Overdag wint de sensor, in het donker wint het deurtje. Zo schakelt het lampje zichzelf, zonder dat iemand op een knop drukt.', 'Zonder deze stroomrem is er geen stuurstroompje en blijft het lampje altijd uit, hoe donker het ook is.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The night light', tech: 'The light sensor as control current',
    goal: 'Make a light that comes on by itself when it gets dark.',
    tryText: 'Tap Outside it is to make the sun set. When it gets dark, the light sensor notices and the street lamp turns on by itself. On your own breadboard, do the same experiment by covering the sensor with your hand.',
    snap: 'The light sensor brakes less in the light. Then the control current drains to minus and the valve stays closed. In the dark the current goes to the valve. The light comes on.',
    challenge: 'Swap the sensor and the 100k brake. What does the light do in daylight now?',
    coach: 'Guess together where in the house there is a circuit like this. Then take the board into a dark closet together.',
    intro: {
      what: 'You make a light that notices by itself when it gets dark, like a street lamp. It is your first circuit that does something without you pressing a button: it measures something and decides for itself.',
      happens: 'In the light the lamp stays off. Hold your hand over the sensor and it comes on.',
      plan: ['The valve and its path to minus.', 'The light with its brake.', 'The light sensor, which takes the place of the button.', 'A very big brake for the control current, and then the power supply.'],
      learn: 'A sensor can take the place of your finger.',
    },
    predict: { q: 'The sun sets and less light reaches the sensor. What does the street lamp do?', opts: ['It comes on', 'It goes out', 'Nothing changes', "It turns on only when someone also presses a button"], why: 'In the dark the sensor holds the current back. The control current can then only go to the valve, and it opens.' },
    steps: [
      ['Put the [[valve|transistor]] in <b>c9, c10 and c11</b>, with the <b>flat side to the left</b>. A wire from <b>a11</b> to the <b>minus row</b>.', 'The valve (transistor) will switch the light on and off. The wire connects its bottom leg to minus. The middle leg stays empty for now. The sensor and the big brake will meet there: they decide whether the valve opens.', 'Without a valve the sensor cannot work the light: the sensor itself lets far too little current through.'],
      ['Put the [[220 brake|r220]] from the <b>plus row</b> to <b>a8</b>. The light goes with the <b>long leg in d8</b> and the short one in <b>d9</b>.', 'The light (LED) with its brake (resistor), exactly like in Your first light. The path from plus to the valve is ready. The light waits for the valve to open, and that only happens in the dark.', 'Without a brake the light breaks as soon as the valve opens.'],
      ['Put the [[light sensor|ldr]] with one leg in <b>a10</b> and the other in the <b>minus row</b> next to it. It can go in either way round; both are fine.', 'The light sensor (LDR) brakes less when light falls on it. Then the control current drains to minus and the valve stays closed. Hold your hand over it later and it brakes harder. The current then has to go into the valve, and the light comes on.', 'Without a sensor all of the control current goes to the valve. The light is then always on, even during the day.'],
      ['A wire from the <b>plus row</b> to <b>a14</b>. Then the [[100k brake|r100k]] from <b>b14</b> to <b>b10</b>.', 'This very big brake (resistor) supplies the control current. That current chooses: through the sensor to minus, or into the valve. By day the sensor wins, in the dark the valve wins. That way the light switches itself, without anyone pressing a button.', 'Without this brake there is no control current and the light always stays off, however dark it is.'],
      ['Connect the power supply: red to plus, black to minus. Hold your hand over the sensor.', POWER[1], POWER[2]],
    ],
    inputs: { N: ['Outside it is', 'dark', 'light'] },
    say: (s) => (s.N ? 'It is dark outside. The street lamp turns on by itself.' : 'It is light outside. The street lamp stays off.'),
    help: [
      HELP_FLAT,
      ['Is the light sensor in a10 and in the minus row, and the 100k brake from b14 to b10?', 'The sensor and the brake must both end up in row 10, at the middle leg of the valve.'],
      ['Is it dark enough? Cover the sensor completely with your hand or a cap.', 'In bright light the lamp stays off. That is how it should be.'],
      HELP_POWER,
    ],
    deeper: [
      ['Where do you come across this?', 'Street lamps, night lights and the screen of your phone work like this: a sensor measures the light and a circuit decides.'],
      ['The voltage divider', 'The 100 kΩ resistor and the LDR share the 5 V between them. In the light the LDR is about 5 kΩ and there is 0.2 V on the base: too little, because the transistor needs about 0.6 V. In the dark the LDR is more than 1 MΩ and over 40 microamps runs into the base.'],
      ['Is the light faint?', 'The brightness depends on the gain of your transistor. In that case try a lower resistor, for example 47 kΩ. The light will then come on earlier at dusk.'],
    ],
  },
  kern: [
    ["Een sensor kan de plaats van je vinger innemen.","A sensor can take the place of your finger."],
    ["De lichtsensor remt minder stroom in het licht en meer in het donker.","The light sensor brakes less current in light and more in the dark."],
    ["In het donker gaat het stuurstroompje naar het stroomdeurtje en gaat het lampje aan.","In the dark the control current goes to the valve and the light turns on."],
  ],
});
