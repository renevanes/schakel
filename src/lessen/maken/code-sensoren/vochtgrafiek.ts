import { codeles } from '../../codeles.ts';
import { KIT_NOISY, P, lv, sensor, spread, v } from './hulp.ts';

export default codeles({
  slug: 'vochtgrafiek', hoofdstuk: 'data', kit: KIT_NOISY, invoer: [],
  titel: ['De vochtgrafiek', 'The moisture graph'],
  doel: ['Maak een rustige grafiek van het vocht in een plantenpot: meet vier keer en zet het gemiddelde in de grafiek.', 'Make a calm graph of the moisture in a plant pot: measure four times and put the average in the graph.'],
  wat: ['Een echte vochtsensor geeft nooit twee keer precies hetzelfde getal, ook als de grond niet verandert. Het getal wiebelt een beetje op en neer. Dat wiebelen heet ruis. In deze les doet de vochtsensor op het scherm dat ook. In een grafiek zie je ruis als een lijn die trilt.', 'A real moisture sensor never gives exactly the same number twice, even when the soil does not change. The number wobbles up and down a little. That wobbling is called noise. In this lesson the moisture sensor on the screen does that too. In a graph you see noise as a line that shakes.'],
  leer: ['Meet je een paar keer vlak na elkaar en neem je het gemiddelde, dan vallen de toevallige stapjes omhoog en omlaag grotendeels tegen elkaar weg.', 'If you measure a few times right after each other and take the average, the random steps up and down mostly cancel each other out.'],
  stappen: [
    { text: ['Zet in Steeds: Zet in grafiek aansluiting 0 (vochtsensor), en daaronder Wacht 500. Druk op Starten en kijk naar de grafiek.', 'Put in Forever: Add to graph pin 0 (moisture sensor), and below it Wait 500. Press Start and watch the graph.'], why: ['De grond blijft gelijk, maar de lijn trilt. Dat is de ruis van de sensor. Bijna elke sensor doet dat een beetje. Reageert je programma op elk trillinkje, dan springt het steeds heen en weer.', 'The soil stays the same, but the line shakes. That is the noise of the sensor. Nearly every sensor does that a little. If your program reacts to every tremble, it keeps jumping back and forth.'] },
    { text: ['Zet bovenaan in Steeds: Zet som op 0. Zet daaronder Herhaal 4 keer, met daarin Verhoog som met aansluiting 0.', 'At the top of Forever put: Set sum to 0. Below it put Repeat 4 times, with inside it Change sum by pin 0.'], why: ['Zo meet het bordje vier keer vlak na elkaar en telt het de vier metingen op. Som moet elke ronde eerst weer op 0. Vergeet je dat, dan wordt het getal alleen maar groter en klopt je grafiek niet.', 'That way the board measures four times right after each other and adds up the four readings. Sum first has to go back to 0 every round. If you forget that, the number only keeps growing and your graph is wrong.'] },
    { text: ['Verander het getal in Zet in grafiek: kies reken en maak er som ÷ 4 van.', 'Change the number in Add to graph: pick calculate and make it sum ÷ 4.'], why: ['Dat is het gemiddelde van de vier metingen. Kijk hoe de lijn rustiger wordt. De ene meting is iets te hoog, de andere iets te laag. Bij elkaar heffen die foutjes elkaar voor een groot deel op.', 'That is the average of the four readings. Watch the line become calmer. One reading is a little too high, another a little too low. Together those small errors largely cancel out.'] },
    { text: ['Schuif de vochtsensor naar nat en daarna weer terug.', 'Slide the moisture sensor to wet and then back again.'], why: ['Een echte verandering zie je nog steeds. Alleen het trillen wordt minder. Wel volgt de lijn een snelle verandering iets later. Rustiger en sneller tegelijk gaat niet: je kiest wat belangrijker is.', 'You still see a real change. Only the shaking gets smaller. The line does follow a quick change slightly later. Calmer and faster at once is not possible: you choose what matters more.'] },
  ],
  snap: ['Ruis gaat toevallig omhoog en omlaag. Tel je vier metingen op, dan heft een meting die te hoog is een meting die te laag is grotendeels op. Het gemiddelde ligt daardoor dichter bij het echte getal. Hoe meer metingen, hoe rustiger de lijn, maar een echte verandering zie je dan iets later.', 'Noise goes up and down by chance. If you add up four readings, a reading that is too high mostly cancels out a reading that is too low. The average is therefore closer to the real number. The more readings, the calmer the line, but you see a real change a little later.'],
  uitdaging: ['Meet 16 keer in plaats van 4 en deel door 16. Wordt de lijn nog rustiger?', 'Measure 16 times instead of 4 and divide by 16. Does the line get even calmer?'],
  echt: ['Steek de sensor in een pot met aarde en kijk in de Plotter van Mu. Zonder gemiddelde trilt de lijn, met je gemiddelde is hij rustig. Giet je water, dan gaat de lijn omhoog en zakt hij daarna langzaam als de aarde opdroogt.', 'Put the sensor in a pot of soil and look at the Plotter in Mu. Without an average the line shakes, with your average it is calm. When you pour water, the line goes up and then slowly drops as the soil dries out.'],
  niveaus: lv(
    ['Ruis is toevallig gewiebel in een meting. Het gemiddelde van een paar metingen maakt het kleiner.', 'Noise is random wobbling in a reading. The average of a few readings makes it smaller.'],
    ['Het gemiddelde van vier metingen wiebelt ongeveer half zoveel als één meting. Voor nog eens half zoveel ruis heb je vier keer zoveel metingen nodig. Daarom meten echte apparaten vaak 8 of 16 keer en nemen ze dan het gemiddelde.', 'The average of four readings wobbles about half as much as one reading. For half as much noise again you need four times as many readings. That is why real devices often measure 8 or 16 times and then take the average.'],
    ['Middelen over n metingen deelt de ruis door de wortel van n.', 'Averaging over n readings divides the noise by the square root of n.'],
    ['Is de ruis van elke meting toevallig, dan wordt de spreiding van het gemiddelde σ ÷ √n. Middelen haalt snelle trillingen weg en laat langzame veranderingen staan: het werkt als een filter. Een losse grote uitschieter trekt een gemiddelde wel mee; de middelste van drie metingen (mediaan) niet.', 'If the noise of each reading is random, the spread of the average becomes σ ÷ √n. Averaging removes fast wobbles and keeps slow changes: it works as a filter. A single large outlier does pull an average along; the middle one of three readings (median) does not.'],
  ),
  oplossing: P({ steeds: [{ k: 'zet', n: 'som', e: { k: 'getal', v: 0 } }, { k: 'herhaal', n: 4, body: [{ k: 'verhoog', n: 'som', e: sensor('pin0') }] }, { k: 'grafiek', e: { k: 'reken', op: '/', a: v('som'), b: { k: 'getal', v: 4 } } }, { k: 'wacht', ms: 500 }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 500); r.advance(15000);
    const calm = [...r.board.plot];
    if (calm.length < 10) return ['Ik zie bijna geen punten in de grafiek. Zet Zet in grafiek in Steeds, met Wacht 500 erachter.', 'I see hardly any points in the graph. Put Add to graph in Forever, with Wait 500 after it.'];
    const mean = calm.reduce((a, b) => a + b, 0) / calm.length;
    if (Math.abs(mean - 500) > 40) return ['De grond staat op 500, maar je grafiek ligt rond ' + Math.round(mean) + '. Tel je vier metingen op en deel je door 4?', 'The soil is at 500, but your graph is around ' + Math.round(mean) + '. Do you add up four readings and divide by 4?'];
    if (spread(calm) > 25) return ['De lijn trilt nog net zo veel als één losse meting. Meet vier keer met Herhaal, tel op in som en zet som ÷ 4 in de grafiek.', 'The line still shakes as much as a single reading. Measure four times with Repeat, add up in sum and put sum ÷ 4 in the graph.'];
    if (new Set(calm).size < 2) return ['De lijn is helemaal plat. Lees je in Herhaal echt de vochtsensor op aansluiting 0?', 'The line is completely flat. Do you really read the moisture sensor on pin 0 inside Repeat?'];
    r.set('pin0', 800); r.advance(3000);
    const last = r.board.plot[r.board.plot.length - 1];
    return Math.abs(last - 800) <= 40 ? null : ['Ik maakte de grond nat (800), maar je grafiek bleef op ' + last + '. Zet som aan het begin van Steeds weer op 0.', 'I made the soil wet (800), but your graph stayed at ' + last + '. Set sum back to 0 at the start of Forever.'];
  },
  kern: [
    ["Ruis is toevallig gewiebel: een sensor geeft nooit twee keer precies hetzelfde getal.","Noise is random wobbling: a sensor never gives exactly the same number twice."],
    ["Het gemiddelde van een paar metingen vlak na elkaar wiebelt minder dan één meting.","The average of a few readings right after each other wobbles less than one reading."],
    ["Hoe meer metingen je middelt, hoe rustiger de lijn, maar hoe later je een echte verandering ziet.","The more readings you average, the calmer the line, but the later you see a real change."],
  ],
});
