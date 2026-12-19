/**
 * Meer uitleg vóór de vragen (wens Rene, 18 dec 2026): extra kaarten voor de kijklessen van Hoe apparaten werken,
 * Grote ideeën, Ruimtevaart en Werken met data. Ze komen achter de kaarten die de les al had;
 * de tekeningen staan in src/lesson-art-meer.ts.
 */
import type { PcCard, Words } from '../pc-lessen';

const c = (h: Words, p: Words, bouwer: Words, maker: Words): PcCard => ({ h, p, levels: { bouwer, maker } });

export const MEER_OVERIG: Record<string, PcCard[]> = {
  /* ---------- Hoe apparaten werken ---------- */
  /* ---------- Grote ideeën ---------- */
  /* ---------- Werken met data ---------- */
  'data-grafiek-lezen': [
    c(['Reken het na: met en zonder uitschieter', 'Work it out: with and without an outlier'],
      ['Metingen: 20, 21, 35, 21 en 23 graden. Samen 120, gedeeld door 5 is 24 graden. Haal de 35 eruit, want daar scheen de zon op de sensor: dan is het 85 gedeeld door 4, ruim 21 graden. Eén rare meting trok het gemiddelde bijna 3 graden omhoog.', 'Readings: 20, 21, 35, 21 and 23 degrees. Together 120, divided by 5 is 24 degrees. Take out the 35, because the sun was shining on the sensor: then it is 85 divided by 4, just over 21 degrees. One odd reading pulled the average up by almost 3 degrees.'],
      ['Haal een uitschieter alleen weg als je weet waarom hij fout is. Soms is de rare meting juist het belangrijkste wat er gebeurde.', 'Only remove an outlier if you know why it is wrong. Sometimes the odd reading is exactly the most important thing that happened.'],
      ['Een veelgebruikte regel: noem een meting een uitschieter als hij meer dan anderhalf keer de afstand tussen het eerste en derde kwart (IQR) buiten die kwarten valt. Het middelste getal (mediaan) heeft er minder last van dan het gemiddelde.', 'A common rule: call a reading an outlier if it lies more than one and a half times the distance between the first and third quarter (IQR) outside those quarters. The middle number (median) suffers less from it than the average.']),
  ],
  'data-hoe-een-database-zoekt': [
    c(['Reken het na: met en zonder register', 'Work it out: with and without an index'],
      ['Een miljoen bestellingen. Zonder register leest de computer gemiddeld een half miljoen rijen. Met een register op volgorde halveert hij steeds: na 20 stappen heeft hij de rij. Dat is 25 000 keer minder werk. Bij een miljard rijen zijn het 30 stappen.', 'A million orders. Without an index the computer reads half a million rows on average. With an index in order it keeps halving: after 20 steps it has the row. That is 25,000 times less work. With a billion rows it is 30 steps.'],
      ['Een register maakt zoeken snel, maar toevoegen iets trager: bij elke nieuwe rij moet ook het register bijgewerkt worden. Daarom maak je alleen een register op kolommen waarop je echt zoekt.', 'An index makes searching fast, but adding slightly slower: with every new row the index has to be updated too. That is why you only make an index on columns you really search on.'],
      ['Een database bewaart zo’n register meestal als een B-boom: een boom met heel brede knopen, zodat er maar drie of vier stappen van de schijf nodig zijn, ook bij miljoenen rijen.', 'A database usually keeps such an index as a B-tree: a tree with very wide nodes, so only three or four steps from the disk are needed, even with millions of rows.']),
  ],
  'data-tabellen-en-valkuilen': [
    c(['Reken het na: gemiddelde en middelste getal', 'Work it out: average and middle number'],
      ['Vijf huizen in een straat kosten 200, 220, 250, 260 en 1070 duizend euro. Samen 2000, gedeeld door 5: gemiddeld 400 duizend. Zet je ze op volgorde, dan is het middelste getal 250 duizend. Vier van de vijf huizen zijn goedkoper dan het gemiddelde.', 'Five houses in a street cost 200, 220, 250, 260 and 1,070 thousand euros. Together 2,000, divided by 5: on average 400 thousand. Put them in order and the middle number is 250 thousand. Four of the five houses are cheaper than the average.'],
      ['Liggen gemiddelde en middelste getal ver uit elkaar, dan zit er een paar heel grote of heel kleine getallen tussen. Kijk dan altijd naar allebei.', 'If the average and the middle number are far apart, there are a few very large or very small numbers in between. Then always look at both.'],
      ['In een rekenblad is het =GEMIDDELDE(B2:B6) tegen =MEDIAAN(B2:B6). Bij een even aantal is de mediaan het gemiddelde van de twee middelste getallen.', 'In a spreadsheet it is =AVERAGE(B2:B6) against =MEDIAN(B2:B6). With an even number of values the median is the average of the two middle numbers.']),
  ],
  'data-tekens-en-emojis': [
    c(['Reken het na: hoeveel bytes?', 'Work it out: how many bytes?'],
      ['Het woord café heeft vier tekens. De c, a en f kosten elk één byte, de é kost er twee: samen 5 bytes. Zet er een euroteken achter en het zijn er 8. Een duimpje-emoji erbij maakt 12. Vier tekens kunnen dus heel verschillende maten hebben.', 'The word café has four characters. The c, a and f cost one byte each, the é costs two: 5 bytes in total. Put a euro sign after it and it is 8. A thumbs-up emoji added makes 12. So four characters can have very different sizes.'],
      ['Daarom tellen sommige apps verkeerd hoeveel tekens je nog mag typen: ze tellen bytes in plaats van tekens. Een emoji telt dan voor twee of vier.', 'That is why some apps count wrongly how many characters you still may type: they count bytes instead of characters. An emoji then counts as two or four.'],
      ['UTF-8 begint een teken van meerdere bytes met een byte die zegt hoeveel er volgen (110xxxxx voor twee, 1110xxxx voor drie, 11110xxx voor vier). De volgbytes beginnen altijd met 10, zodat je ook halverwege een tekst het begin van een teken terugvindt.', 'UTF-8 starts a multi-byte character with a byte that says how many follow (110xxxxx for two, 1110xxxx for three, 11110xxx for four). The following bytes always start with 10, so you can find the start of a character even in the middle of a text.']),
  ],
};
