import { les } from '../../les.ts';

export default les({
  slug: "net-als-een-server-uitvalt",
  titel: ["Als er een server uitvalt", "When a server fails"],
  doel: ["Volg wat er gebeurt als een server midden in het werk kapotgaat, terwijl jij gewoon verder kijkt.", "Follow what happens when a server breaks in the middle of its work, while you just keep watching."],
  leer: ["Servers geven elke paar seconden een teken van leven: een hartslag. Blijft die weg, dan stuurt de verdeler geen vragen meer naar die server, en nemen de andere het werk over. Jij merkt er niets van. Later vervangt iemand de kapotte server.", "Servers give a sign of life every few seconds: a heartbeat. If it stops, the distributor sends no more questions to that server, and the others take over the work. You notice nothing. Later someone replaces the broken server."],
  kaarten: [
    {
      kop: ["Een teken van leven", "A sign of life"],
      tekst: ["Elke server meldt zich elke paar seconden bij een bewaker: ik leef nog. Dat heet een hartslag. Of de bewaker stuurt zelf een vraagje en kijkt of er antwoord komt. Het is als een bergbeklimmer die om het uur belt naar het dorp. Zolang de telefoon gaat is alles goed, en juist de stilte is het alarm. Een kapotte server kan namelijk niet meer vertellen dat hij kapot is.", "Every server reports to a watcher every few seconds: I am still alive. That is called a heartbeat. Or the watcher sends a little question itself and sees whether an answer comes. It is like a mountain climber who phones the village every hour. As long as the phone rings all is well, and silence is the alarm. After all, a broken server can no longer tell you that it is broken."],
      bouwer: ["Zo’n vraagje is bijvoorbeeld: stuur me een kleine testpagina. Komt die binnen een seconde, dan is de server gezond.", "Such a little question is for example: send me a small test page. If it arrives within a second, the server is healthy."],
      maker: ["De bewaker wacht meestal een paar gemiste hartslagen af voordat hij alarm slaat. Anders schiet hij al in actie bij één verloren pakketje.", "The watcher usually waits for a few missed heartbeats before it raises the alarm. Otherwise it would act on a single lost packet."]
    },
    {
      kop: ["Een ander neemt het over", "Another one takes over"],
      tekst: ["Blijft de hartslag weg, dan stuurt de verdeler geen nieuwe vragen meer naar die server. De andere servers krijgen zijn deel erbij. Voor jou laadt de pagina gewoon. Dat kan alleen als er wat ruimte over is. Draaien de anderen al op vol vermogen, dan bezwijken die ook, en valt de hele rij om. Daarom laat je servers liever op de helft werken dan op het randje.", "If the heartbeat stops, the distributor sends no new questions to that server. The other servers take on its share. For you the page just loads. That only works if there is some room to spare. If the others are already running flat out, they give way too, and the whole row collapses. That is why you prefer servers to work at half their strength rather than on the edge."],
      bouwer: ["Er staan altijd meer servers klaar dan nodig, zodat er één kan uitvallen zonder dat de rest het te druk krijgt. Dat ruimte overhouden heet redundantie. Het wegsturen van vragen zodra een server stil is heet failover, en dat gaat het liefst binnen een paar seconden.", "There are always more servers ready than needed, so one can fail without the rest getting too busy. Keeping spare room is called redundancy. Sending questions elsewhere once a server goes silent is called failover, ideally within a few seconds."],
      maker: ["Een database heeft vaak een hoofdserver en een volger die elke wijziging meekrijgt. Valt de hoofdserver uit, dan wordt de volger de nieuwe hoofdserver.", "A database often has a main server and a follower that receives every change. If the main server fails, the follower becomes the new main server."]
    },
    {
      kop: ["Twee die allebei de baas willen zijn", "Two that both want to be the boss"],
      tekst: ["Lastig wordt het als alleen de verbinding tussen twee servers breekt. Allebei denken ze dat de ander kapot is, en allebei willen ze het werk overnemen. Dan slaan ze misschien tegelijk verschillende dingen op. Later moet iemand uitzoeken welke versie klopt. Een derde server helpt: die twee van de drie die elkaar nog zien, zijn in de meerderheid en mogen doorgaan.", "It gets tricky when only the connection between two servers breaks. Both think the other is broken, and both want to take over the work. Then they might store different things at the same time. Later someone has to work out which version is right. A third server helps: the two of the three that can still see each other are the majority and may carry on."],
      bouwer: ["Daarom stemmen servers met een oneven aantal, bijvoorbeeld drie. Wie de meerderheid achter zich heeft, mag de baas zijn. Met drie kan er maar één groep van twee zijn.", "That is why servers vote with an odd number, for example three. Whoever has the majority behind it may be the boss. With three there can only be one group of two."],
      maker: ["Zo’n stemming heet een consensusprotocol, zoals Raft. Een meerderheid kan maar één keer bestaan, dus zijn er nooit twee bazen tegelijk.", "Such a vote is called a consensus protocol, such as Raft. A majority can only exist once, so there are never two bosses at the same time."]
    },
    {
      kop: ["Oefenen met uitvallen", "Practising failures"],
      tekst: ["Grote bedrijven zetten met opzet servers uit, om te kijken of de rest het overneemt. Beter een geoefende storing op dinsdagochtend dan een echte op zaterdagnacht. Het is als een brandoefening: pas als iedereen echt naar buiten loopt, merk je dat er een deur klemt. Vindt zo’n oefening een fout, dan is iedereen wakker en is er koffie, en kun je hem rustig oplossen.", "Big companies switch servers off on purpose, to see whether the rest takes over. Better a practised outage on a Tuesday morning than a real one on a Saturday night. It is like a fire drill: only when everyone really walks out do you notice that a door is stuck. If such a drill finds a fault, everyone is awake and there is coffee, and you can solve it calmly."],
      bouwer: ["Na elke echte storing schrijven ze op wat er gebeurde en wat ze veranderen, zonder iemand de schuld te geven. Zo’n verslag heet een postmortem. De vraag is niet wie de fout maakte, maar waardoor één vergissing zo ver kon doorwerken.", "After every real outage they write down what happened and what they will change, without blaming anyone. Such a report is called a postmortem. The question is not who made the mistake, but why a single slip could reach so far."],
      maker: ["Een bekend voorbeeld is een programma dat in werktijd willekeurig servers uitschakelt, zodat elk team zijn dienst daartegen bestand maakt.", "A well-known example is a program that switches off random servers during working hours, so every team makes its service able to cope."]
    },
    {
      kop: ["Een voorbeeld: drie keer geen antwoord", "An example: no answer three times"],
      tekst: ["De bewaker vraagt elke 5 seconden aan elke server: leef je nog? Server 3 antwoordt een keer niet. Dat kan toeval zijn, dus de bewaker wacht. Na drie keer geen antwoord, na 15 seconden, haalt hij server 3 uit de lijst. Zo schrikt hij niet van één gemist berichtje. Hij wacht ook niet te lang, want al die tijd krijgen sommige bezoekers geen antwoord.", "Every 5 seconds the watcher asks each server: are you still alive? Server 3 does not answer once. That could be chance, so the watcher waits. After three missed answers, after 15 seconds, it takes server 3 off the list. That way it is not alarmed by one missed message. It does not wait too long either, because all that time some visitors get no answer."],
      bouwer: ["Kort wachten betekent snel overnemen, maar ook vaker per ongeluk alarm. Lang wachten is rustiger, maar dan merken mensen de storing langer.", "Waiting briefly means taking over quickly, but also more false alarms. Waiting longer is calmer, but then people notice the fault for longer."],
      maker: ["Tegen het probleem van twee bazen laat je een groep van drie of vijf servers stemmen. Alleen de kant met de meeste stemmen (quorum) mag doorgaan; de kleinere kant stopt vanzelf.", "Against the two-bosses problem you let a group of three or five servers vote. Only the side with the most votes (quorum) may carry on; the smaller side stops by itself."]
    },
    {
      kop: ["Als een heel gebouw uitvalt", "When a whole building fails"],
      tekst: ["Een server die kapotgaat is het kleine probleem. Soms valt een heel datacenter uit, door een brand, een overstroming of een kapotte stroomkabel. In 2021 brandde in Straatsburg een datacenter af, en waren duizenden websites weg. Grote diensten draaien daarom in meer gebouwen tegelijk, ver uit elkaar. Dat kost veel, dus een kleine site kiest vaak alleen voor een kopie elders.", "A server breaking is the small problem. Sometimes a whole data centre fails, because of a fire, a flood or a broken power cable. In 2021 a data centre in Strasbourg burned down, and thousands of websites were gone. That is why big services run in several buildings at once, far apart. That costs a lot, so a small site often only chooses a copy elsewhere."],
      bouwer: ["Een cloudaanbieder deelt zijn gebouwen in zones: aparte gebouwen met eigen stroom en koeling, een paar kilometer uit elkaar. Een dienst die in twee of drie zones draait, blijft werken als er één zone uitvalt.", "A cloud provider divides its buildings into zones: separate buildings with their own power and cooling, a few kilometres apart. A service that runs in two or three zones keeps working if one zone fails."],
      maker: ["Tussen zones is de vertraging klein genoeg om gegevens bij elke wijziging tegelijk op te slaan. Tussen landen niet: daar loopt de kopie een paar seconden achter. Valt de hoofdregio uit, dan kun je die laatste seconden kwijt zijn.", "Between zones the delay is small enough to store data at once with every change. Between countries it is not: there the copy lags a few seconds behind. If the main region fails, you can lose those last seconds."]
    },
    {
      kop: ["Een voorbeeld: één fout, overal tegelijk", "An example: one mistake, everywhere at once"],
      tekst: ["Reservekopieën helpen niet als alle servers dezelfde fout krijgen. In juli 2024 stuurde een beveiligingsbedrijf een update naar miljoenen Windows-computers tegelijk. Door een fout erin startten ze niet meer op. Vliegvelden, banken en ziekenhuizen lagen urenlang stil. Daarom sturen voorzichtige bedrijven iets nieuws eerst naar een klein groepje, en pas daarna naar de rest.", "Backup copies do not help if all servers get the same mistake. In July 2024 a security company sent an update to millions of Windows computers at once. Because of a mistake in it, they no longer started up. Airports, banks and hospitals were stuck for hours. That is why careful companies send something new to a small group first, and only then to the rest."],
      bouwer: ["Daarom voeren grote diensten een wijziging stap voor stap in: eerst bij een paar servers, dan bij een paar procent, en pas daarna overal. Gaat het mis bij de eerste paar, dan stop je en draai je de wijziging terug.", "That is why big services roll out a change step by step: first on a few servers, then on a few per cent, and only then everywhere. If it goes wrong on the first few, you stop and roll the change back."],
      maker: ["Die eerste kleine groep noemen teams de kanarie, naar de kanaries die mijnwerkers meenamen om gas op tijd te merken. Volgens Microsoft raakte de update van juli 2024 zo’n 8,5 miljoen computers.", "That first small group is called a canary group, after the canaries miners took along to notice gas in time. According to Microsoft the July 2024 update hit about 8.5 million computers."]
    },
    {
      kop: ["Liever minder dan niets", "Better less than nothing"],
      tekst: ["Een webwinkel bestaat uit veel losse onderdelen: zoeken, de winkelwagen, betalen, en de tips met wat anderen ook kochten. Valt de server met tips uit, dan hoeft de hele winkel niet dicht. De pagina laat de tips gewoon weg. Jij kunt nog steeds kopen. Dat moet je wel vooraf bedenken: wat is echt nodig, en wat is alleen handig? Zo rijdt een auto ook gewoon door als de radio stuk is.", "A web shop consists of many separate parts: search, the shopping basket, paying, and the tips with what others also bought. If the server with tips fails, the whole shop does not have to close. The page simply leaves out the tips. You can still buy things. You do have to think of that beforehand: what is really needed, and what is just handy? A car also simply drives on when the radio is broken."],
      bouwer: ["Elk onderdeel krijgt een korte wachttijd. Komt er geen antwoord, dan gebruikt de pagina iets eenvoudigs, zoals een vaste lijst populaire producten, in plaats van eindeloos te wachten.", "Every part gets a short waiting time. If no answer comes, the page uses something simple, such as a fixed list of popular products, instead of waiting forever."],
      maker: ["Dat heet netjes terugschakelen. Daarnaast stopt de code na een paar mislukte pogingen even met vragen, zodat een overbelaste dienst kan herstellen in plaats van nog meer verzoeken te krijgen.", "That is called falling back neatly. On top of that the code stops asking for a while after a few failed tries, so an overloaded service can recover instead of getting even more requests."]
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
