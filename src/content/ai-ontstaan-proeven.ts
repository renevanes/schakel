/** De proefjes van AI en de wereld, deel Hoe AI ontstond (62-7). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const AI_ONTSTAAN_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'ai-hist-dromen-van-denkende-machines-p': { soort: 'volgorde', stappen: [
    ["Een mechanische eend doet een dier na", "A mechanical duck imitates an animal"],
    ["Ada Lovelace schrijft dat een machine ook met noten kan rekenen", "Ada Lovelace writes that a machine can also calculate with notes"],
    ["McCulloch en Pitts tekenen een zenuwcel als schakelaar", "McCulloch and Pitts draw a nerve cell as a switch"],
    ["Turing maakt van denken een vraagspel", "Turing turns thinking into a question game"],
    ["Netwerken leren uit miljoenen voorbeelden", "Networks learn from millions of examples"],
  ] },
  'ai-hist-een-zomer-vol-plannen-p': { soort: 'sorteer', vraag: ["Regels opschrijven of zelf leren?", "Writing rules or learning by itself?"], bakken: [["Regels opschrijven", "Writing rules"], ["Zelf leren", "Learning by itself"]], items: [
    [["Een lijst: heeft het veren, dan is het een vogel", "A list: if it has feathers, it is a bird"], 0],
    [["Een damprogramma schuift aan zijn getallen na elke partij", "A draughts program shifts its numbers after every game"], 1],
    [["Een bewijs zoeken met vaste vuistregels", "Searching for a proof with fixed rules of thumb"], 0],
    [["De perceptron ziet na 50 kaarten links en rechts", "The perceptron sees left and right after 50 cards"], 1],
    [["Een vakman schrijft op wanneer een motor stuk is", "A specialist writes down when an engine is broken"], 0],
    [["Een netwerk bekijkt duizend foto’s van katten", "A network looks at a thousand photos of cats"], 1],
  ] },
  'ai-hist-praten-met-eliza-p': { soort: 'volgorde', stappen: [
    ["Je typt: Ik ben moe", "You type: I am tired"],
    ["Het programma vindt de bekende woorden Ik ben", "The program finds the known words I am"],
    ["Het knipt het stuk erachter los: moe", "It cuts off the part after it: tired"],
    ["Het kiest een zin met een open plek: Hoe lang ben je al …", "It picks a sentence with a gap: How long have you been …"],
    ["Het vult het stuk in en zet er een vraagteken achter", "It fills in the part and adds a question mark"],
  ] },
  'ai-hist-twee-winters-p': { soort: 'sorteer', vraag: ["Zomer of winter voor AI?", "Summer or winter for AI?"], bakken: [["Zomer: groei", "Summer: growth"], ["Winter: geld stopt", "Winter: money stops"]], items: [
    [["1956: onderzoekers plannen een zomer aan denkende machines", "1956: researchers plan a summer on thinking machines"], 0],
    [["1966: een commissie vindt vertalen met de computer te duur", "1966: a committee finds computer translation too expensive"], 1],
    [["1973: Lighthill ziet geen grote ontdekking", "1973: Lighthill sees no big discovery"], 1],
    [["1982: Japan begint een groot plan voor redenerende machines", "1982: Japan starts a big plan for reasoning machines"], 0],
    [["1985: grote bedrijven willen een expert in een doos", "1985: large companies want an expert in a box"], 0],
    [["1987: speciale AI-computers verkopen niet meer", "1987: special AI computers no longer sell"], 1],
  ] },
  'ai-hist-wie-bleef-geloven-p': { soort: 'volgorde', stappen: [
    ["Linnainmaa beschrijft hoe je fouten terugrekent", "Linnainmaa describes how to pass back errors"],
    ["Fukushima bouwt een netwerk dat in stukjes kijkt", "Fukushima builds a network that looks in small pieces"],
    ["Hopfield maakt een geheugen als landschap", "Hopfield makes a memory like a landscape"],
    ["LeCun laat een netwerk postcodes lezen", "LeCun has a network read postcodes"],
    ["Hinton en Hopfield krijgen de Nobelprijs", "Hinton and Hopfield receive the Nobel Prize"],
  ] },
};
