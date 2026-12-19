import { les } from '../../les';

export default les({
  slug: "net-als-een-server-uitvalt",
  titel: ["Als er een server uitvalt", "When a server fails"],
  doel: ["Volg wat er gebeurt als een server midden in het werk kapotgaat, terwijl jij gewoon verder kijkt.", "Follow what happens when a server breaks in the middle of its work, while you just keep watching."],
  leer: ["Servers geven elke paar seconden een teken van leven: een hartslag. Blijft die weg, dan stuurt de verdeler geen vragen meer naar die server, en nemen de andere het werk over. Jij merkt er niets van. Later vervangt iemand de kapotte server.", "Servers give a sign of life every few seconds: a heartbeat. If it stops, the distributor sends no more questions to that server, and the others take over the work. You notice nothing. Later someone replaces the broken server."],
  kaarten: [
    {
      kop: ["Een teken van leven", "A sign of life"],
      tekst: ["Elke server meldt zich elke paar seconden bij een bewaker: ik leef nog. Dat heet een hartslag. Of de bewaker stuurt zelf een vraagje en kijkt of er antwoord komt.", "Every server reports to a watcher every few seconds: I am still alive. That is called a heartbeat. Or the watcher sends a little question itself and sees whether an answer comes."],
      bouwer: ["Zo’n vraagje is bijvoorbeeld: stuur me een kleine testpagina. Komt die binnen een seconde, dan is de server gezond.", "Such a little question is for example: send me a small test page. If it arrives within a second, the server is healthy."],
      maker: ["De bewaker wacht meestal een paar gemiste hartslagen af voordat hij alarm slaat. Anders schiet hij al in actie bij één verloren pakketje.", "The watcher usually waits for a few missed heartbeats before it raises the alarm. Otherwise it would act on a single lost packet."]
    },
    {
      kop: ["Een ander neemt het over", "Another one takes over"],
      tekst: ["Blijft de hartslag weg, dan stuurt de verdeler geen nieuwe vragen meer naar die server. De andere servers krijgen zijn deel erbij. Voor jou laadt de pagina gewoon.", "If the heartbeat stops, the distributor sends no new questions to that server. The other servers take on its share. For you the page just loads."],
      bouwer: ["Er staan altijd meer servers klaar dan nodig, zodat er één kan uitvallen zonder dat de rest het te druk krijgt.", "There are always more servers ready than needed, so one can fail without the rest getting too busy."],
      maker: ["Een database heeft vaak een hoofdserver en een volger die elke wijziging meekrijgt. Valt de hoofdserver uit, dan wordt de volger de nieuwe hoofdserver.", "A database often has a main server and a follower that receives every change. If the main server fails, the follower becomes the new main server."]
    },
    {
      kop: ["Twee die allebei de baas willen zijn", "Two that both want to be the boss"],
      tekst: ["Lastig wordt het als alleen de verbinding tussen twee servers breekt. Allebei denken ze dat de ander kapot is, en allebei willen ze het werk overnemen. Dan slaan ze misschien tegelijk verschillende dingen op.", "It gets tricky when only the connection between two servers breaks. Both think the other is broken, and both want to take over the work. Then they might store different things at the same time."],
      bouwer: ["Daarom stemmen servers met een oneven aantal, bijvoorbeeld drie. Wie de meerderheid achter zich heeft, mag de baas zijn. Met drie kan er maar één groep van twee zijn.", "That is why servers vote with an odd number, for example three. Whoever has the majority behind it may be the boss. With three there can only be one group of two."],
      maker: ["Zo’n stemming heet een consensusprotocol, zoals Raft. Een meerderheid kan maar één keer bestaan, dus zijn er nooit twee bazen tegelijk.", "Such a vote is called a consensus protocol, such as Raft. A majority can only exist once, so there are never two bosses at the same time."]
    },
    {
      kop: ["Oefenen met uitvallen", "Practising failures"],
      tekst: ["Grote bedrijven zetten met opzet servers uit, om te kijken of de rest het overneemt. Beter een geoefende storing op dinsdagochtend dan een echte op zaterdagnacht.", "Big companies switch servers off on purpose, to see whether the rest takes over. Better a practised outage on a Tuesday morning than a real one on a Saturday night."],
      bouwer: ["Na elke echte storing schrijven ze op wat er gebeurde en wat ze veranderen, zonder iemand de schuld te geven.", "After every real outage they write down what happened and what they will change, without blaming anyone."],
      maker: ["Een bekend voorbeeld is een programma dat in werktijd willekeurig servers uitschakelt, zodat elk team zijn dienst daartegen bestand maakt.", "A well-known example is a program that switches off random servers during working hours, so every team makes its service able to cope."]
    },
    {
      kop: ["Een voorbeeld: drie keer geen antwoord", "An example: no answer three times"],
      tekst: ["De bewaker vraagt elke 5 seconden aan elke server: leef je nog? Server 3 antwoordt een keer niet. Dat kan toeval zijn, dus de bewaker wacht. Na drie keer geen antwoord, na 15 seconden, haalt hij server 3 uit de lijst. Zo schrikt hij niet van één gemist berichtje.", "Every 5 seconds the watcher asks each server: are you still alive? Server 3 does not answer once. That could be chance, so the watcher waits. After three missed answers, after 15 seconds, it takes server 3 off the list. That way it is not alarmed by one missed message."],
      bouwer: ["Kort wachten betekent snel overnemen, maar ook vaker per ongeluk alarm. Lang wachten is rustiger, maar dan merken mensen de storing langer.", "Waiting briefly means taking over quickly, but also more false alarms. Waiting longer is calmer, but then people notice the fault for longer."],
      maker: ["Tegen het probleem van twee bazen laat je een groep van drie of vijf servers stemmen. Alleen de kant met de meeste stemmen (quorum) mag doorgaan; de kleinere kant stopt vanzelf.", "Against the two-bosses problem you let a group of three or five servers vote. Only the side with the most votes (quorum) may carry on; the smaller side stops by itself."]
    }
  ],
  proef: {
    w: "uitval",
    kop: ["Proefje: wat gebeurt er eerst?", "Try it: what happens first?"],
    tekst: ["Zet de stappen in de goede volgorde, van de kapotte server tot de nieuwe.", "Put the steps in the right order, from the broken server to the new one."],
    opdracht: ["Zet alle zes de stappen goed.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat is de hartslag van een server?", "What is the heartbeat of a server?"],
      opts: [
        ["Een teken van leven, elke paar seconden", "A sign of life it gives every few seconds"],
        ["Het zoemende geluid van zijn ventilator", "The humming sound of its fan"],
        ["De snelheid waarmee zijn processor rekent", "The speed at which its processor calculates"],
        ["Het aantal vragen dat hij per seconde krijgt", "The number of questions it gets per second"]
      ],
      a: 0,
      why: ["Blijft hij weg, dan weet de bewaker dat er iets mis is.", "If it stops, the watcher knows something is wrong."]
    },
    {
      q: ["Waarom stemmen servers met drie in plaats van met twee?", "Why do servers vote with three instead of two?"],
      opts: [
        ["Dan kan er maar één meerderheid zijn", "Then there can only be one majority"],
        ["Drie servers rekenen samen sneller", "Three servers calculate faster together"],
        ["Twee servers kunnen niet met elkaar praten", "Two servers cannot talk to each other"],
        ["Drie is goedkoper dan twee dure servers", "Three is cheaper than two big servers"]
      ],
      a: 0,
      why: ["Zo zijn er nooit twee bazen tegelijk.", "That way there are never two bosses at once."]
    },
    {
      q: ["Waarom zetten bedrijven met opzet servers uit?", "Why do companies switch servers off on purpose?"],
      opts: [
        ["Om te oefenen of de rest het overneemt", "To practise whether the rest takes over"],
        ["Omdat een server elke week een uur rust nodig heeft", "Because a server needs an hour of rest every week"],
        ["Om de servers even af te laten koelen", "To let the servers cool down for a while"],
        ["Om klanten een tijdje weg te houden", "To keep customers away for a while"]
      ],
      a: 0,
      why: ["Een geoefende storing is beter dan een verrassing.", "A practised outage is better than a surprise."]
    }
  ],
  kern: [
    ["Een server geeft elke paar seconden een hartslag.", "A server gives a heartbeat every few seconds."],
    ["Blijft die weg, dan nemen de andere servers het werk over.", "If it stops, the other servers take over the work."],
    ["Servers stemmen met een oneven aantal, zodat er maar één baas is.", "Servers vote with an odd number, so there is only one boss."]
  ]
});
