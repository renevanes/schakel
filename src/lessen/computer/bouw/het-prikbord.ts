import { bouwles } from '../../bouwles.ts';


export default bouwles({
  /** Vast nummer: het adres #les-2 en opgeslagen voortgang hangen eraan. */
  id: 2,
  nl: {
    chapter: 0, title: 'Het prikbord', tech: 'Het breadboard', play: 'board',
    goal: 'Ontdek welke gaatjes van het prikbord aan elkaar vastzitten.',
    tryText: 'Tik op een gaatje. Alles wat eraan vastzit, licht op. Probeer de rand, links en rechts van de gleuf.',
    predict: { q: 'Je steekt een lampje in a5 en een draadje in c5. Zitten die aan elkaar vast?', opts: ['Ja, ze zitten in dezelfde rij aan dezelfde kant', 'Nee, daar is nog een draadje voor nodig', 'Alleen als de voeding aan staat', "Nee, beide gaatjes liggen aan een andere kant van de middengleuf"], a: 0, why: 'De gaatjes a tot en met e van één rij zitten onder het bord aan elkaar vast.' },
    steps: [], inputs: [], logic: () => ({}), say: () => '',
    help: [],
    snap: 'Onder het bord zitten metalen strips. In het midden zitten vijf gaatjes in een rij aan elkaar vast. De gleuf verbindt niets. De plus-rij en de min-rij lopen helemaal door.',
    names: ['breadboard', 'rail'],
    deeper: [
      { level: 1, h: 'Waarom zit er een gleuf in het midden?', p: 'Een blokje (chip) heeft pootjes aan twee kanten. Staat het over de gleuf, dan komt elke poot in een eigen strip en raken de pootjes elkaar niet.' },
      { level: 2, h: 'Als iets niet werkt', p: 'De meeste fouten op een prikbord zijn een pootje dat één rij te hoog of te laag zit, of een onderdeel dat niet diep genoeg is ingedrukt. Tel de rij altijd na aan het cijfer op het bord.' },
    ],
    challenge: 'Hoeveel gaatjes zitten er vast aan e12? En aan een gaatje in de plus-rij?',
    coach: 'Dit is de les die later de meeste fouten voorkomt. Voorspel hardop welke gaatjes oplichten, en tik dan pas.',
    parts: [], checks: [],
  },
  uitleg: {
    intro: {
      what: 'Het prikbord is de plaat met gaatjes waarop je alles bouwt. Het geheim zit aan de onderkant: daar zitten sommige gaatjes aan elkaar vast en andere niet.',
      happens: 'Je tikt gaatjes aan op een bord op je scherm. De gaatjes die bij elkaar horen lichten op.',
      plan: ['Tik een gaatje in het midden aan.', 'Tik een gaatje aan de rand aan.', 'Ontdek wat de gleuf in het midden doet.'],
      learn: 'Je weet welke gaatjes aan elkaar vastzitten en waarom dat handig is.',
    },
    steps: [],
  },
  en: {
    title: 'The board', tech: 'The breadboard',
    goal: 'Discover which holes of the board are joined together.',
    tryText: 'Tap a hole. Everything joined to it lights up. Try the edge, and left and right of the gap.',
    snap: 'Under the board are metal strips. In the middle, five holes in a row are joined. The gap joins nothing. The plus row and the minus row run all the way along.',
    challenge: 'How many holes are joined to e12? And to a hole in the plus row?',
    coach: 'This is the lesson that prevents the most mistakes later on. Predict out loud which holes will light up, and only then tap.',
    intro: {
      what: 'The board is the plate with holes that you build everything on. The secret is underneath: some holes are joined together there and others are not.',
      happens: 'You tap holes on a board on your screen. The holes that belong together light up.',
      plan: ['Tap a hole in the middle.', 'Tap a hole at the edge.', 'Find out what the gap in the middle does.'],
      learn: 'You know which holes are joined together and why that is handy.',
    },
    predict: { q: 'You put a light in a5 and a wire in c5. Are they joined together?', opts: ['Yes, they are in the same row on the same side', 'No, that takes another wire', 'Only when the power is on', "No, the holes lie on different sides of the centre gap"], why: 'Holes a to e of one row are joined together under the board.' },
    steps: [],
    say: () => '',
    help: [],
    deeper: [
      ['Why is there a gap in the middle?', 'A block (chip) has legs on two sides. When it sits across the gap, every leg lands in its own strip and the legs do not touch each other.'],
      ['When something does not work', 'Most mistakes on a breadboard are a leg that sits one row too high or too low, or a part that is not pushed in far enough. Always count the row using the number on the board.'],
    ],
  },
  kern: [
    ["Onder het prikbord zitten metalen strips die gaatjes met elkaar verbinden.","Under the board, metal strips connect holes to each other."],
    ["In het midden zitten steeds vijf gaatjes in een rij aan elkaar vast.","In the middle, each row of five holes is connected."],
    ["De lange rijen langs de rand zijn voor plus en min, zodat je overal stroom kunt pakken.","The long rows along the edge are for plus and minus, so you can get power anywhere."],
  ],
});
