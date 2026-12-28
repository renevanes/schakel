import { bouwles } from '../../bouwles.ts';
import { BTN, BUCKET_TICKS, CAP, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, POWER, VOEDING, knopHulp, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-40 en opgeslagen voortgang hangen eraan. */
  id: 40,
  nl: {
    chapter: 9, title: 'Het lekkende emmertje', tech: 'Dynamisch geheugen (DRAM)',
    goal: 'Bewaar een 1 in een emmertje en kijk hoe hij langzaam weglekt, net als in het werkgeheugen van een laptop.',
    tryText: 'Druk op Ververs: het emmertje loopt vol en het lampje gaat aan. Laat los. Het lampje blijft nog even branden, maar bij elke tik lekt er wat weg. Druk op tijd opnieuw, dan blijft je 1 bewaard.',
    predict: { q: 'Je drukt op Ververs en laat los. Wat doet het lampje?', opts: ['Het brandt nog even na en gaat dan uit', 'Het gaat meteen uit', 'Het blijft altijd branden', "Het gaat na een tijdje weer aan zonder te verversen"], a: 0, why: 'Het emmertje (condensator) is vol en houdt het stroomdeurtje nog even open. Maar het lekt leeg via de grote stroomrem. Als het bijna leeg is, gaat het lampje uit.', set: [{ A: true }, {}] },
    steps: [
      { text: 'Steek het [[stroomdeurtje|transistor]] in <b>c9, c10 en c11</b>, met de <b>platte kant naar links</b>. Draadje van <b>a11</b> naar de <b>min-rij</b>.', add: [NPN('c', 9), W('a11', 'L-')] },
      { text: 'Steek de [[stroomrem van 220|r220]] van de <b>plus-rij</b> naar <b>a8</b>. Lampje met de <b>lange poot in d8</b> en de korte in <b>d9</b>.', add: [R('L+:4', 'a8', 220), LED('d8', 'd9', 'yellow', 'D1')] },
      { text: 'Zet de knop Ververs in <b>e2, f2, e4, f4</b>. Draadje van de <b>plus-rij</b> naar <b>a2</b>.', add: [BTN(2, 'A'), W('L+', 'a2')] },
      { text: '[[Stroomrem van 1k|r1k]] van <b>b4</b> naar <b>b6</b>. Het [[emmertje|condensator]] van 100: <b>lange poot in a6</b>, korte poot in de <b>min-rij</b>. De lichte streep wijst naar min.', add: [R('b4', 'b6', 1000), CAP('a6', 'L-', 100)] },
      { text: 'De [[stroomrem van 100k|r100k]] van <b>c6</b> naar <b>b10</b>. Dit is het lek: hierdoor loopt het emmertje langzaam leeg in het stroomdeurtje.', add: [R('c6', 'b10', 100000)] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min. Gebruik een USB-voeding van 5 volt.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'A', label: 'Ververs', kind: 'press' }, { id: 'tick', label: 'Tijd', kind: 'clock' }],
    logic: (s, prev, was) => {
      /* Zo rekent ook de simulatie: vol na Ververs, en bij elke nieuwe tik een stukje leger. Zie BUCKET_TICKS in core.ts. */
      const lev = s.A ? BUCKET_TICKS : s.tick && !was?.tick ? Math.max(0, (prev?._lev ?? 0) - 1) : prev?._lev ?? 0;
      return { D1: lev > 0 ? 1 : 0, _lev: lev };
    },
    sequence: [{}, { A: true }, {}, { tick: true }, {}, { tick: true }, {}, { tick: true }, {}, { tick: true }, {}, { A: true }, {}, { tick: true }, { A: true }, {}],
    say: (s, leds) => (s.A ? 'Je drukt op Ververs. Het emmertje loopt vol en het lampje brandt.' : leds?.D1 ? 'Het emmertje lekt. Het lampje brandt nog, maar druk op tijd op Ververs.' : 'Het emmertje is leeg. Je 1 is een 0 geworden.'),
    expect: 'Na een druk op Ververs brandt het lampje nog ongeveer een halve minuut na en wordt dan langzaam zwakker tot het uit is.',
    help: [
      { q: 'Wijst de platte kant van het stroomdeurtje naar links?', fix: 'Draai het om. Andersom zitten de pootjes verwisseld.' },
      { q: 'Zit de lange poot van het emmertje in a6 en de korte in de min-rij?', fix: 'Draai het emmertje om. Verkeerd om houdt het de stroom niet vast en kan het warm worden.' },
      { q: 'Loopt de stroomrem van 100k van c6 naar b10, bij de middelste poot van het deurtje?', fix: 'Zonder dit lek krijgt het deurtje geen stroompje uit het emmertje en blijft het lampje uit.' },
      knopHulp,
      voedingHulp,
    ],
    snap: 'Het emmertje bewaart je 1 als lading. Via de grote stroomrem lekt het langzaam leeg in het stroomdeurtje. Zo werkt het werkgeheugen van een laptop ook, alleen met miljarden piepkleine emmertjes. Daarom leest het geheugen elk bit vijftien keer per seconde en vult het de volle emmertjes bij: verversen.',
    names: ['condensator', 'transistor', 'bit'],
    deeper: [
      { level: 1, h: 'Waar kom je dit tegen?', p: 'In het werkgeheugen (RAM) van elke laptop, telefoon en spelcomputer. Elk bit is daar een emmertje met één stroomdeurtje ervoor.' },
      { level: 2, h: 'Hoe lang brandt het na?', p: 'Het emmertje van 100 µF loopt leeg via 100 kΩ in de basis: een tijdconstante van ongeveer 10 seconden. Het lampje wordt zwakker naarmate de spanning op het emmertje zakt, en gaat uit onder ongeveer 0,6 V. Met een stroomrem van 1 MΩ duurt het tien keer zo lang.' },
      { level: 2, h: 'Een echt geheugen leest ook', p: 'In echte DRAM leest een versterker of het emmertje boven of onder de helft zit, en schrijft dan meteen een volle 1 of een lege 0 terug. Jij doet dat hier met je vinger op Ververs.' },
    ],
    challenge: 'Vervang de stroomrem van 100k door een van 1M. Hoe lang blijft het lampje nu branden?',
    coach: 'Tel samen hoe lang het lampje nabrandt. Bedenk dan dat een laptop dit voor miljarden emmertjes tegelijk moet bijhouden.',
    parts: [['bb', 1], ['npn', 1], ['cap', 1], ['btn', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [
      { same: [['c9', 'd9'], ['a11', 'c11'], ['c11', 'L-'], ['a8', 'd8'], ['b10', 'c10'], ['a2', 'L+'], ['a6', 'c6']], diff: [['L+', 'L-'], ['c9', 'c10'], ['c10', 'c11'], ['a4', 'a6'], ['a6', 'c10']], links: [['a4', 'a6', 'res', 1000], ['a6', 'c10', 'res', 100000], ['L+', 'a8', 'res', 220], ['a6', 'L-', 'cap', 100]] },
      { p: ['A'], same: [['a2', 'a4']] },
    ],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt één bit van het werkgeheugen van een laptop: een emmertje (condensator) dat een 1 vasthoudt, met een stroomdeurtje ervoor. Anders dan je geheugenvakje lekt dit emmertje langzaam leeg.',
      happens: 'Je drukt op Ververs en het lampje gaat aan. Laat je los, dan brandt het nog even na en dooft het langzaam. Druk je op tijd opnieuw, dan blijft het branden.',
      plan: ['Het stroomdeurtje en zijn weg naar min.', 'Het lampje met zijn stroomrem.', 'De knop Ververs, die het emmertje vult.', 'Het emmertje met een kleine stroomrem ervoor.', 'Het lek: een grote stroomrem naar het stroomdeurtje. Dan de voeding.'],
      learn: 'Waarom het werkgeheugen van een pc steeds ververst moet worden.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) zet het lampje aan zolang er stroom uit het emmertje komt. Het draadje verbindt zijn onderste poot met min. Dat stroompje is maar heel klein. Het deurtje maakt er genoeg van om een lampje goed zichtbaar te laten branden.', 'Zonder deurtje kan het emmertje het lampje niet laten branden: het geeft veel te weinig stroom.'],
      ['Het lampje (LED) met zijn stroomrem (weerstand), net als in het nachtlampje. Het laat zien of je bit nog een 1 is. Er is nog niets bewaard, dus het blijft nog uit. Straks zie je het langzaam zwakker worden als het emmertje leegloopt.', 'Zonder stroomrem gaat het lampje stuk zodra het deurtje opengaat.'],
      ['De knop (schakelaar) Ververs verbindt plus met het emmertje. In echt geheugen doet een versterker dit, vijftien keer per seconde. Een korte druk is genoeg om je 1 weer helemaal op te frissen. Wacht je te lang, dan is hij weg. Daarom heet het verversen.', 'Zonder knop kun je het emmertje niet vullen en blijft het lampje uit.'],
      ['De kleine stroomrem laat het emmertje in een fractie van een seconde vollopen, zonder dat er een vonkje in de knop springt. Het emmertje (condensator) bewaart de lading: dat is je 1. Laat je de knop los, dan blijft die lading nog even zitten, ook zonder dat er stroom bij komt.', 'Zonder emmertje gaat het lampje uit zodra je de knop loslaat. Er wordt dan niets bewaard.'],
      ['Deze grote stroomrem is het lek. Door hem loopt de lading langzaam het stroomdeurtje in en houdt het nog even open. In een geheugenchip is het lek niet expres gemaakt, maar het is er wel. Daarom moet de chip alles steeds opnieuw opschrijven.', 'Zonder deze stroomrem komt er geen stroompje bij het deurtje en blijft het lampje altijd uit.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The leaking bucket', tech: 'Dynamic memory (DRAM)',
    goal: 'Store a 1 in a bucket and watch it slowly leak away, just like in a laptop’s working memory.',
    tryText: 'Press Refresh: the bucket fills up and the light comes on. Let go. The light keeps glowing for a while, but with every tick some leaks away. Press again in time and your 1 is kept.',
    snap: 'The bucket keeps your 1 as charge. Through the big brake it slowly leaks into the valve. A laptop’s working memory works the same way, just with billions of tiny buckets. That is why memory reads every bit fifteen times a second and tops up the full buckets: refreshing.',
    challenge: 'Replace the 100k brake with a 1M one. How long does the light stay on now?',
    coach: 'Count together how long the light keeps glowing. Then imagine a laptop keeping track of this for billions of buckets at once.',
    expect: 'After a press on Refresh the light keeps glowing for about half a minute, slowly getting dimmer until it is off.',
    intro: {
      what: 'You build one bit of a laptop’s working memory: a bucket (capacitor) that holds a 1, with a valve in front of it. Unlike your memory box, this bucket slowly leaks empty.',
      happens: 'You press Refresh and the light comes on. Let go and it keeps glowing for a while, then slowly fades. Press again in time and it stays on.',
      plan: ['The valve and its path to minus.', 'The light with its brake.', 'The Refresh button, which fills the bucket.', 'The bucket with a small brake in front.', 'The leak: a big brake to the valve. Then the power.'],
      learn: 'Why a PC’s working memory must be refreshed all the time.',
    },
    predict: { q: 'You press Refresh and let go. What does the light do?', opts: ['It glows for a while and then goes out', 'It goes out straight away', 'It stays on forever', "It switches itself back on later without refreshing"], why: 'The bucket (capacitor) is full and keeps the valve open for a while. But it leaks empty through the big brake. When it is almost empty, the light goes out.' },
    steps: [
      ['Put the [[valve|transistor]] in <b>c9, c10 and c11</b>, with the <b>flat side to the left</b>. A wire from <b>a11</b> to the <b>minus row</b>.', 'The valve (transistor) switches the light on as long as current comes out of the bucket. The wire connects its bottom leg to minus. That current is very small. The valve turns it into enough to make a light shine so you can see it well.', 'Without the valve the bucket cannot light the lamp: it gives far too little current.'],
      ['Put the [[220 brake|r220]] from the <b>plus row</b> to <b>a8</b>. The light goes with the <b>long leg in d8</b> and the short one in <b>d9</b>.', 'The light (LED) with its brake (resistor), as in the night light. It shows whether your bit is still a 1. Nothing has been stored yet, so it stays off. Later you will see it slowly fade as the bucket drains.', 'Without the brake the light breaks as soon as the valve opens.'],
      ['Put the Refresh button in <b>e2, f2, e4, f4</b>. A wire from the <b>plus row</b> to <b>a2</b>.', 'The button (switch) Refresh connects plus to the bucket. In real memory an amplifier does this, fifteen times a second. A short press is enough to refresh your 1 completely. Wait too long and it is gone. That is why it is called refresh.', 'Without the button you cannot fill the bucket and the light stays off.'],
      ['The [[1k brake|r1k]] from <b>b4</b> to <b>b6</b>. The [[bucket|condensator]] of 100: <b>long leg in a6</b>, short leg in the <b>minus row</b>. The light stripe points to minus.', 'The small brake lets the bucket fill in a fraction of a second without a spark in the button. The bucket (capacitor) keeps the charge: that is your 1. When you let go of the button, that charge stays for a while, even without any new current coming in.', 'Without the bucket the light goes out as soon as you let go of the button. Nothing is kept.'],
      ['The [[100k brake|r100k]] from <b>c6</b> to <b>b10</b>. This is the leak: through it the bucket slowly drains into the valve.', 'This big brake is the leak. Through it the charge slowly flows into the valve and keeps it open for a while. In a memory chip nobody puts the leak in on purpose, but it is there. That is why the chip keeps writing everything again.', 'Without this brake no current reaches the valve and the light always stays off.'],
      ['Connect the power supply: red to plus, black to minus. Use a 5 volt USB supply.', POWER[1], POWER[2]],
    ],
    inputs: { A: ['Refresh'], tick: ['Time'] },
    say: (s, leds) => (s.A ? 'You press Refresh. The bucket fills up and the light is on.' : leds?.D1 ? 'The bucket is leaking. The light is still on, but press Refresh in time.' : 'The bucket is empty. Your 1 has become a 0.'),
    help: [
      ['Does the flat side of the valve point to the left?', 'Turn it around. The other way round, the legs are swapped.'],
      ['Is the long leg of the bucket in a6 and the short one in the minus row?', 'Turn the bucket around. The wrong way round it does not hold the charge and can get warm.'],
      ['Does the 100k brake run from c6 to b10, at the middle leg of the valve?', 'Without this leak the valve gets no current from the bucket and the light stays off.'],
      ['Does the button sit across the centre gap, with two legs on the left and two on the right?', 'Pull the button out, give it a quarter turn and press it in again. It only fits one way.'],
      HELP_POWER,
    ],
    deeper: [
      ['Where do you come across this?', 'In the working memory (RAM) of every laptop, phone and games console. Every bit there is a bucket with one valve in front.'],
      ['How long does it keep glowing?', 'The 100 µF bucket drains through 100 kΩ into the base: a time constant of about 10 seconds. The light gets dimmer as the voltage on the bucket drops, and goes out below about 0.6 V. With a 1 MΩ brake it takes ten times as long.'],
      ['Real memory reads too', 'In real DRAM an amplifier reads whether the bucket is above or below half, and immediately writes back a full 1 or an empty 0. Here you do that with your finger on Refresh.'],
    ],
  },
  kern: [
    ["Een emmertje (condensator) bewaart een 1 als lading.","A bucket (capacitor) stores a 1 as charge."],
    ["Via een stroomrem lekt die lading langzaam weg, en dan wordt de 1 een 0.","Through a brake that charge slowly leaks away, and then the 1 becomes a 0."],
    ["Daarom leest werkgeheugen elk bit vaak uit en vult het de volle emmertjes bij: verversen.","That is why working memory reads each bit often and tops up the full buckets: refreshing."],
  ],
});
