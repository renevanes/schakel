import { codeles } from '../../codeles.ts';
import { P, img } from './hulp.ts';
import { isImage, type ImageName } from '../../../code-core.ts';

export default codeles({
  slug: 'steen-papier-schaar', hoofdstuk: 'spelletjes',
  titel: ['Steen, papier, schaar', 'Rock, paper, scissors'],
  doel: ['Schud het bordje en het kiest steen, papier of schaar. Speel tegen een vriend!', 'Shake the board and it picks rock, paper or scissors. Play against a friend!'],
  wat: ['Je combineert alles: een gebeurtenis, een variabele, een willekeurig getal en keuzes met als.', 'You combine everything: an event, a variable, a random number and choices with if.'],
  leer: ['Een willekeurig getal kan een keuze worden: 1 is steen, 2 is papier, 3 is schaar.', 'A random number can become a choice: 1 is rock, 2 is paper, 3 is scissors.'],
  stappen: [
    { text: ['Zet in Bij schudden het blok Zet keuze op Willekeurig van 1 tot 3.', 'Put Set choice to Random from 1 to 3 in On shake.'], why: ['Het getal onthoud je, zodat je het daarna een paar keer kunt vergelijken. Zou je drie keer apart een willekeurig getal vragen, dan krijg je er drie verschillende. Dan klopt het spel niet meer.', 'You remember the number so you can compare it a few times afterwards. If you asked for a random number three separate times, you would get three different ones. Then the game no longer works.'] },
    { text: ['Zet eronder Als keuze = 1, dan Toon plaatje Vierkant (steen).', 'Below it put If choice = 1, then Show picture Square (rock).'], why: ['Elke vraag kijkt of de keuze één bepaald getal is. Is het antwoord nee, dan slaat het bordje het plaatje over en gaat het door naar de volgende vraag. Bij een 2 of een 3 zie je hier dus niets.', 'Each question checks whether the choice is one particular number. If the answer is no, the board skips the picture and moves on to the next question. So a 2 or a 3 shows nothing here.'] },
    { text: ['Voeg nog een Als toe voor 2 met Alles aan (papier), en een voor 3 met Nee (schaar, een kruis).', 'Add another If for 2 with All on (paper), and one for 3 with No (scissors, a cross).'], why: ['Drie vragen, drie plaatjes. Altijd is er precies één waar. Schud en vergelijk met wat jij zelf kiest. Het bordje kan je niet afkijken: het kiest al voordat jij iets laat zien.', 'Three questions, three pictures. Exactly one is always true. Shake and compare with what you choose yourself. The board cannot copy you: it chooses before you show anything.'] },
  ],
  snap: ['Het bordje kiest een getal en vertaalt het met als-blokken naar een plaatje. Zo maken veel spellen keuzes: een getal, en regels die zeggen wat dat getal betekent.', 'The board picks a number and translates it to a picture with if blocks. Many games make choices like this: a number, and rules that say what that number means.'],
  uitdaging: ['Maak er een spel met vijf plaatjes van: steen, papier, schaar, hagedis en Spock.', 'Turn it into a game with five pictures: rock, paper, scissors, lizard and Spock.'],
  echt: ['Tel samen tot drie, schud je bordjes en kijk wie er wint.', 'Count to three together, shake your boards and see who wins.'],
  niveaus: {
    bouwer: { learn: ['Een willekeurige waarde coderen als keuze, met meerdere if-takken.', 'Encoding a random value as a choice, with several if branches.'], snap: ['In Python zou je hier if, elif en else gebruiken. Dan wordt na een ware vraag de rest overgeslagen. Met drie losse if’s werkt het ook, omdat er altijd precies één waar is.', 'In Python you would use if, elif and else here. Then after a true question the rest is skipped. With three separate ifs it works too, because exactly one is always true.'] },
    maker: { learn: ['Een uniforme verdeling over een kleine set en een opzoektabel in plaats van takken.', 'A uniform distribution over a small set and a lookup table instead of branches.'], snap: ['Netter is een lijst met drie Images en die indexeren met random.randrange(3), of random.choice(lijst). Minder takken, minder kans op fouten, en makkelijk uit te breiden naar vijf.', 'Cleaner is a list of three Images indexed with random.randrange(3), or random.choice(list). Fewer branches, less chance of mistakes, and easy to extend to five.'] },
  },
  invoer: ['schud'],
  oplossing: P({ schud: [
    { k: 'zet', n: 'keuze', e: { k: 'willekeurig', min: 1, max: 3 } },
    { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'keuze' }, b: { k: 'getal', v: 1 } }, dan: [img('vierkant')], anders: [] },
    { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'keuze' }, b: { k: 'getal', v: 2 } }, dan: [img('alles')], anders: [] },
    { k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'keuze' }, b: { k: 'getal', v: 3 } }, dan: [img('nee')], anders: [] },
  ] }),
  controle: (fresh) => {
    const r = fresh(), got = new Set<string>(); r.advance(100);
    for (let i = 0; i < 40; i++) {
      r.shake(); r.advance(300);
      const k = (['vierkant', 'alles', 'nee'] as ImageName[]).find((p) => isImage(r.board.leds, p));
      if (!k) return ['Na schudden zie ik geen steen (vierkant), papier (alles aan) of schaar (nee).', 'After shaking I see no rock (square), paper (all on) or scissors (no).'];
      got.add(k);
    }
    return got.size === 3 ? null : ['Na 40 keer schudden kwamen er maar ' + got.size + ' van de drie plaatjes. Kiest Willekeurig van 1 tot 3, en heeft elk getal een als-blok?', 'After 40 shakes only ' + got.size + ' of the three pictures came up. Does Random pick from 1 to 3, and does each number have an if block?'];
  },
  kern: [
    ["Een willekeurig getal kan een keuze worden: 1 is steen, 2 is papier, 3 is schaar.","A random number can become a choice: 1 is rock, 2 is paper, 3 is scissors."],
    ["Met Als vergelijk je het getal en toon je het juiste plaatje.","With If you compare the number and show the right picture."],
    ["Omdat de computer niet voorspelbaar kiest, is het spel eerlijk.","Because the computer does not choose predictably, the game is fair."],
  ],
});
