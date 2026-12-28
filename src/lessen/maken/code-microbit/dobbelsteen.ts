import { codeles } from '../../codeles.ts';
import { P, digitOn } from './hulp.ts';

export default codeles({
  slug: 'dobbelsteen', hoofdstuk: 'knoppen',
  titel: ['De schuddobbelsteen', 'The shake dice'],
  doel: ['Maak een dobbelsteen: schud het bordje en er verschijnt een getal van 1 tot 6.', 'Make a dice: shake the board and a number from 1 to 6 appears.'],
  wat: ['In het bordje zit een bewegingssensor die merkt dat je schudt. En een computer kan een willekeurig getal kiezen, net als een echte dobbelsteen.', 'Inside the board is a motion sensor that notices when you shake. And a computer can pick a random number, just like a real dice.'],
  leer: ['Een computer kan een willekeurig getal kiezen. Bij schudden is ook een gebeurtenis, net als een knop.', 'A computer can pick a random number. On shake is an event too, just like a button.'],
  stappen: [
    { text: ['Zet in Bij schudden het blok Toon getal.', 'Put the block Show number in On shake.'], why: ['Schudden is een gebeurtenis: het bordje merkt het en voert dan dit rijtje uit. In het bordje zit een sensor die beweging voelt. Op het scherm heb je daar de knop Schud voor.', 'Shaking is an event: the board notices it and then runs this list. The board has a sensor inside that feels movement. On the screen you have the Shake button for that.'] },
    { text: ['Tik op het getal in het blok en kies Willekeurig, van 1 tot 6.', 'Tap the number in the block and choose Random, from 1 to 6.'], why: ['Willekeurig betekent dat je van tevoren niet weet welk getal komt. Precies wat een dobbelsteen moet doen. Het bordje kiest pas op het moment dat je schudt. Schud je opnieuw, dan kiest het opnieuw, en kan er best hetzelfde uit komen.', 'Random means you do not know in advance which number comes. Exactly what a dice must do. The board only chooses at the moment you shake. Shake again and it chooses again, and the same number may well come up.'] },
    { text: ['Druk op Starten en tik een paar keer op Schud.', 'Press Start and tap Shake a few times.'], why: ['Kijk of elk getal van 1 tot 6 een keer langskomt. Dat kan even duren, net als bij een echte dobbelsteen. Gooi je heel vaak, dan komt elk getal ongeveer even vaak voor. Een paar keer dezelfde achter elkaar is dus niet vreemd.', 'Check whether every number from 1 to 6 comes by once. That can take a while, just like with a real dice. If you throw very often, each number comes up about equally often. So the same one a few times in a row is not strange.'] },
  ],
  snap: ['Bij elke keer schudden kiest het bordje een nieuw getal tussen 1 en 6 en laat het zien. Een computer rekent zo’n willekeurig getal uit met een formule die zo onvoorspelbaar is dat het eerlijk voelt.', 'Every time you shake, the board picks a new number between 1 and 6 and shows it. A computer works out such a random number with a formula so unpredictable that it feels fair.'],
  uitdaging: ['Maak een dobbelsteen die tot 20 gaat, voor een bordspel. Wat zie je bij getallen van twee cijfers?', 'Make a dice that goes up to 20, for a board game. What do you see with two-digit numbers?'],
  echt: ['Schud je bordje: er verschijnt steeds een getal van 1 tot 6.', 'Shake your board: a number from 1 to 6 appears each time.'],
  niveaus: {
    bouwer: { learn: ['Pseudo-willekeurige getallen en de versnellingsmeter die een schudgebaar herkent.', 'Pseudo-random numbers and the accelerometer that recognises a shake gesture.'], snap: ['random.randint(1, 6) geeft een geheel getal van 1 tot en met 6. De versnellingsmeter meet in drie richtingen; de firmware herkent een schudbeweging aan snelle, grote uitslagen.', 'random.randint(1, 6) gives a whole number from 1 to 6 inclusive. The accelerometer measures in three directions; the firmware recognises a shake from fast, large swings.'] },
    maker: { learn: ['PRNG met seed en gebarenherkenning uit de ruwe metingen van de accelerometer.', 'PRNG with seed and gesture recognition from raw accelerometer data.'], snap: ['MicroPython gebruikt een pseudo-random generator die bij het opstarten een seed krijgt uit de hardware-RNG van de nRF52. accelerometer.was_gesture("shake") leest een vlag die de gebarenherkenning van de firmware op de achtergrond zet.', 'MicroPython uses a pseudo-random generator that gets a seed from the nRF52’s hardware RNG at boot. accelerometer.was_gesture("shake") reads a flag set by the gesture detector in the background.'] },
  },
  invoer: ['schud'],
  oplossing: P({ schud: [{ k: 'toongetal', e: { k: 'willekeurig', min: 1, max: 6 } }] }),
  controle: (fresh) => {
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
  kern: [
    ["Een computer kan een willekeurig getal kiezen.","A computer can pick a random number."],
    ["Je geeft aan tussen welke getallen hij mag kiezen, zoals 1 tot en met 6.","You set between which numbers it may choose, such as 1 to 6."],
    ["Schudden is ook een gebeurtenis, net als een knop.","Shaking is also an event, just like a button."],
  ],
});
