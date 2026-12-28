import { bouwles } from '../../bouwles.ts';


export default bouwles({
  /** Vast nummer: het adres #les-10 en opgeslagen voortgang hangen eraan. */
  id: 10,
  nl: {
    chapter: 3, title: 'Geheimtaal van lampjes', tech: 'Binair tellen', play: 'bits',
    goal: 'Leer tellen zoals een computer: met alleen aan en uit.',
    tryText: 'Elk lampje is een getal waard. Zet lampjes aan en kijk welk getal je maakt.',
    predict: { q: 'Welke lampjes zet je aan voor het getal 5?', opts: ['Het lampje van 4 en het lampje van 1', 'Vijf lampjes', 'Het lampje van 2, twee keer, en het lampje van 1', "De lampjes van 4 en 2"], a: 0, why: '4 + 1 = 5. Elk lampje mag maar één keer meedoen: aan of uit.' },
    steps: [], inputs: [], logic: () => ({}), say: () => '',
    help: [],
    snap: 'Een computer heeft alleen aan en uit. Elk lampje is twee keer zoveel waard als zijn buurman: 1, 2, 4, 8, 16. Tel de lampjes die aan zijn op en je hebt het getal.',
    names: ['bit', 'binair'],
    deeper: [
      { level: 1, h: 'Hoe ver kom je?', p: 'Met 5 lampjes tel je van 0 tot 31. Elk extra lampje verdubbelt dat. Met 8 lampjes kom je tot 255, met 32 tot ruim vier miljard.' },
      { level: 2, h: 'Optellen gaat hetzelfde', p: '1 + 1 past niet in één lampje. Je schrijft 0 op en onthoudt 1 voor de plaats links. Binair staat er dan 10, en dat is twee. Dat onthouden bouw je in de volgende les.' },
    ],
    challenge: 'Tel met de vingers van één hand tot 31. Elke vinger is een lampje: duim is 1, wijsvinger is 2, enzovoort.',
    coach: 'Het vingertellen werkt goed aan tafel. Schrijf elkaars leeftijd in lampjes op.',
    parts: [], checks: [],
  },
  uitleg: {
    intro: {
      what: 'Je leert de geheimtaal waarin een computer getallen opschrijft. Je hebt er alleen lampjes voor nodig die aan of uit kunnen, en die heb je al gebouwd.',
      happens: 'Je zet lampjes aan en uit op het scherm en ziet welk getal ze samen maken.',
      plan: ['Ontdek wat elk lampje waard is.', 'Maak de getallen uit de opdrachten.', 'Lees daarna zelf een getal af.'],
      learn: 'Met genoeg lampjes kun je elk getal maken.',
    },
    steps: [],
  },
  en: {
    title: 'The secret language of lights', tech: 'Counting in binary',
    goal: 'Learn to count like a computer: with nothing but on and off.',
    tryText: 'Each light is worth a number. Switch lights on and see which number you make.',
    snap: 'A computer only has on and off. Each light is worth twice its neighbour: 1, 2, 4, 8, 16. Add up the lights that are on and you have the number.',
    challenge: 'Count to 31 on the fingers of one hand. Each finger is a light: the thumb is 1, the index finger is 2, and so on.',
    coach: 'Finger counting works well at the table. Write down each other’s age in lights.',
    intro: {
      what: 'You learn the secret language in which a computer writes numbers. All you need is lights that can be on or off, and you have already built those.',
      happens: 'You switch lights on and off on the screen and see which number they make together.',
      plan: ['Discover what each light is worth.', 'Make the numbers from the challenges.', 'Then read a number yourself.'],
      learn: 'With enough lights you can make any number.',
    },
    predict: { q: 'Which lights do you switch on for the number 5?', opts: ['The light of 4 and the light of 1', 'Five lights', 'The light of 2, twice, and the light of 1', "The lights for 4 and 2"], why: '4 + 1 = 5. Each light can only take part once: on or off.' },
    steps: [],
    say: () => '',
    help: [],
    deeper: [
      ['How far can you get?', 'With 5 lights you count from 0 to 31. Every extra light doubles that. With 8 lights you get to 255, with 32 to over four billion.'],
      ['Adding works the same way', '1 + 1 does not fit in one light. You write down 0 and carry 1 to the place on the left. In binary that reads 10, which is two. You build that carrying in the next lesson.'],
    ],
  },
  kern: [
    ["Een computer telt met alleen aan en uit: dat heet binair.","A computer counts with only on and off: that is called binary."],
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8, 16.","Each light is worth twice its right-hand neighbour: 1, 2, 4, 8, 16."],
    ["Tel de waarden op van de lampjes die branden, en je hebt het getal.","Add up the values of the lights that are on and you have the number."],
  ],
});
