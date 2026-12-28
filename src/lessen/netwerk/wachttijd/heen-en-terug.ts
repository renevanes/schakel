import { les } from '../../les.ts';

export default les({
  slug: "net-heen-en-terug",
  titel: ["Heen en weer over de wereld", "There and back around the world"],
  doel: ["Ontdek waarom elke klik een reis heen en terug is, en reken uit hoe snel een antwoord op zijn best kan komen.", "Discover why every click is a journey there and back, and work out how fast an answer can come at best."],
  leer: ["Een antwoord van een server kan nooit sneller zijn dan licht door glas: 200 kilometer per duizendste seconde. Heen en terug telt dubbel. Een pagina openen vraagt een paar rondjes achter elkaar, en daarom voelt een server ver weg traag, hoe goed je internet ook is.", "An answer from a server can never be faster than light through glass: 200 kilometres per thousandth of a second. There and back counts double. Opening a page takes a few rounds one after another, and that is why a server far away feels slow, however good your internet is."],
  kaarten: [
    {
      kop: ["Elke klik gaat heen en weer", "Every click goes there and back"],
      tekst: ["Je tikt op een knop, en je telefoon stuurt een vraag weg. Die reist naar een server, en het antwoord reist terug. Pas dan verandert je scherm. De tijd die dat kost heet de wachttijd (latency). Binnen je eigen huis is die ongeveer een duizendste seconde, naar een server in je land tien tot twintig, en naar de andere kant van de wereld een kwart seconde. Dat laatste merk je: zo lang duurt een knippering van je ogen.", "You tap a button, and your phone sends off a question. It travels to a server, and the answer travels back. Only then does your screen change. The time this takes is called the delay (latency). Within your own home it is about a thousandth of a second, to a server in your country ten to twenty, and to the other side of the world a quarter of a second. You notice that last one: a blink of your eyes takes about as long."],
      bouwer: ["Je meet het met ping: een klein berichtje dat een ander apparaat meteen terugstuurt. De naam komt van de sonar op een schip. In een spel zie je de ping vaak in een hoek staan, in milliseconden.", "You measure it with ping: a small message that another device sends straight back. The name comes from a ship’s sonar. In a game you often see the ping in a corner, in milliseconds."],
      maker: ["Een milliseconde is een duizendste seconde. Wat je meet is de rondreistijd: heen, verwerken en terug. De heenweg los meten is lastig, want dan moeten twee klokken op een fractie van een milliseconde gelijklopen.", "A millisecond is a thousandth of a second. What you measure is the round-trip time: there, processing and back. Measuring just the way there is hard, because then two clocks have to agree to within a fraction of a millisecond."]
    },
    {
      kop: ["De snelheidsgrens", "The speed limit"],
      tekst: ["Niets gaat sneller dan licht, en in glas gaat licht ook nog een derde langzamer. Dan blijft er 200.000 kilometer per seconde over. Dat klinkt eindeloos, maar reken het om: in een duizendste seconde komt een bericht 200 kilometer ver. Een server op 1.000 kilometer kost dus 5 duizendste seconde heen en 5 terug, samen 10. Geen betere kabel en geen snellere computer krijgt dat getal omlaag. Alleen dichterbij zitten helpt.", "Nothing goes faster than light, and in glass light goes a third more slowly still. That leaves 200,000 kilometres per second. It sounds endless, but convert it: in a thousandth of a second a message gets 200 kilometres. So a server 1,000 kilometres away costs 5 thousandths of a second there and 5 back, 10 together. No better cable and no faster computer gets that number down. Only being closer helps."],
      bouwer: ["Een handige vuistregel: elke 100 kilometer afstand kost 1 milliseconde heen en terug. Zie je een ping van 8, dan staat de server dus zeker niet verder weg dan 800 kilometer.", "A handy rule of thumb: every 100 kilometres of distance costs 1 millisecond there and back. So if you see a ping of 8, the server is certainly no further away than 800 kilometres."],
      maker: ["t = 2 × d ÷ v, met v = 300.000 ÷ 1,5 = 200.000 kilometer per seconde. Voor de verste plek op aarde, 20.000 kilometer over de grond, is dat 2 × 20.000 ÷ 200.000 = 0,2 seconde. In het echt meet je daar rond 0,3.", "t = 2 × d ÷ v, with v = 300,000 ÷ 1.5 = 200,000 kilometres per second. For the furthest place on Earth, 20,000 kilometres along the ground, that is 2 × 20,000 ÷ 200,000 = 0.2 seconds. In reality you measure around 0.3 there."]
    },
    {
      kop: ["De weg is nooit recht", "The way is never straight"],
      tekst: ["Meet je de echte wachttijd, dan komt er bijna altijd meer uit dan de som. Kabels volgen wegen, spoorlijnen en kusten, dus een bericht legt al gauw anderhalf keer de rechte afstand af. Onderweg komt het langs tien of vijftien kruispunten. Elk leest het adres en kiest de volgende kabel. Dat kost per keer maar weinig, maar het telt op. En soms gaat een bericht naar de buren via een heel andere stad, omdat twee netwerken daar op elkaar zijn aangesloten.", "If you measure the real delay, it is almost always more than the sum says. Cables follow roads, railways and coasts, so a message soon covers one and a half times the straight distance. On the way it passes ten or fifteen junctions. Each reads the address and picks the next cable. That costs only a little each time, but it adds up. And sometimes a message to the neighbours goes through a completely different city, because two networks are connected there."],
      bouwer: ["Zo’n kruispunt heet een router, en elke stap heet een hop. Met het opdrachtje traceroute vraag je alle tussenstappen op. Dan zie je de wachttijd per stap groeien, met een sprong waar de zee ligt.", "Such a junction is called a router, and every step is called a hop. With the command traceroute you ask for all the steps in between. Then you see the delay grow per step, with a jump where the sea is."],
      maker: ["Een router moet een pakketje meestal eerst helemaal binnen hebben voor hij het doorstuurt. Bij 1.500 bytes (12.000 bits) en 1 gigabit per seconde is dat 12.000 ÷ 10⁹ = 12 microseconden per hop. Vijftien hops kosten zo samen maar 0,18 milliseconde: afstand telt veel zwaarder.", "A router usually has to have a packet in completely before it passes it on. With 1,500 bytes (12,000 bits) and 1 gigabit per second that is 12,000 ÷ 10⁹ = 12 microseconds per hop. Fifteen hops together cost only 0.18 milliseconds that way: distance counts far more."]
    },
    {
      kop: ["Eerst handen schudden", "Shaking hands first"],
      tekst: ["Een pagina openen is niet één reis maar een paar achter elkaar. Eerst vraagt je telefoon het adres op. Dan begroeten de computers elkaar. Daarna spreken ze een geheime sleutel af voor het slotje. Pas dan komt de vraag om de pagina zelf. Dat zijn vier rondjes. Bij een server dichtbij merk je er niets van. Is één rondje een vijfde seconde, dan sta je bijna een seconde te wachten voor er één letter is.", "Opening a page is not one journey but several in a row. First your phone looks up the address. Then the computers greet each other. After that they agree on a secret key for the padlock. Only then comes the question for the page itself. That makes four rounds. With a server close by you notice nothing. If one round is a fifth of a second, you wait almost a second before there is a single letter."],
      bouwer: ["Nieuwe afspraken maken er minder rondjes van. HTTP/3 begroet en spreekt de sleutel af in één keer. Ben je er al eerder geweest, dan kan je telefoon de vraag meteen meesturen.", "New agreements make it fewer rounds. HTTP/3 greets and agrees on the key in one go. If you have been there before, your phone can send the question along straight away."],
      maker: ["Met 200 milliseconden per rondje: DNS + TCP + TLS 1.3 + HTTP = 4 × 200 = 800 milliseconden. Met HTTP/3 (QUIC) vervalt er één: 600. Bij een bekende server en 0-RTT is het, met het adres nog in het geheugen, maar 200.", "At 200 milliseconds per round: DNS + TCP + TLS 1.3 + HTTP = 4 × 200 = 800 milliseconds. With HTTP/3 (QUIC) one drops out: 600. With a known server and 0-RTT, and the address still in memory, it is only 200."]
    },
    {
      kop: ["Via de ruimte", "Through space"],
      tekst: ["Een satelliet voor televisie hangt op bijna 36.000 kilometer hoogte, zodat hij met de aarde meedraait. Prima voor een film, maar voor een gesprek is het lastig. Elke vraag gaat omhoog en omlaag, en het antwoord ook. Dat is samen bijna een halve seconde. Je begint dan steeds door elkaar heen te praten. Nieuwere satellieten vliegen op zo’n 550 kilometer. Daar is de omweg klein, en merk je bijna geen verschil met een kabel.", "A television satellite hangs at a height of almost 36,000 kilometres, so that it turns along with the Earth. Fine for a film, but awkward for a conversation. Every question goes up and down, and so does the answer. Together that is almost half a second. You keep starting to talk at the same time. Newer satellites fly at about 550 kilometres. There the detour is small, and you notice hardly any difference from a cable."],
      bouwer: ["In de lege ruimte gaat licht op volle snelheid, dus anderhalf keer zo snel als in glas. Over heel lange afstanden kan een keten van lage satellieten daardoor zelfs sneller zijn dan een kabel onder de zee.", "In empty space light goes at full speed, so one and a half times as fast as in glass. Over very long distances a chain of low satellites can therefore even be faster than a cable under the sea."],
      maker: ["Vier keer 36.000 kilometer is 144.000, gedeeld door 300.000 is dat 0,48 seconde. Voor 550 kilometer recht boven je is het 4 × 550 ÷ 300.000 = 0,007 seconde. In het echt meet je daar 25 tot 50 milliseconden, vooral door de verwerking.", "Four times 36,000 kilometres is 144,000, and divided by 300,000 that is 0.48 seconds. For 550 kilometres straight above you it is 4 × 550 ÷ 300,000 = 0.007 seconds. In reality you measure 25 to 50 milliseconds there, mostly because of processing."]
    }
  ],
  proef: {
    w: "net-heen-en-terug-p",
    kop: ["Proefje: wat gebeurt er eerst?", "Try it: what happens first?"],
    tekst: ["Je opent een pagina op een server aan de andere kant van de oceaan.", "You open a page on a server on the other side of the ocean."],
    opdracht: ["Zet de rondjes op volgorde.", "Put the rounds in order."]
  },
  vragen: [
    {
      q: ["Een server staat op 3.000 kilometer. Hoe lang duurt heen en terug op zijn minst?", "A server is 3,000 kilometres away. How long does there and back take at the very least?"],
      opts: [
        ["30 milliseconden", "30 milliseconds"],
        ["3 milliseconden", "3 milliseconds"],
        ["15 milliseconden", "15 milliseconds"],
        ["300 milliseconden", "300 milliseconds"]
      ],
      a: 0,
      why: ["Elke 200 kilometer kost 1 milliseconde: 15 heen en 15 terug.", "Every 200 kilometres costs 1 millisecond: 15 there and 15 back."]
    },
    {
      q: ["Je neemt een twee keer zo snel abonnement. Wat gebeurt er met de ping naar een server ver weg?", "You take a subscription that is twice as fast. What happens to the ping to a server far away?"],
      opts: [
        ["Die blijft bijna gelijk", "It stays almost the same"],
        ["Die wordt precies half zo groot", "It becomes exactly half as large"],
        ["Die wordt juist twee keer zo groot", "It becomes twice as large instead"],
        ["Die wordt nul", "It becomes zero"]
      ],
      a: 0,
      why: ["De afstand verandert niet, en licht gaat niet sneller voor meer geld.", "The distance does not change, and light does not go faster for more money."]
    },
    {
      q: ["Waarom voelt een gesprek via een hoge satelliet vreemd?", "Why does a conversation via a high satellite feel strange?"],
      opts: [
        ["Vraag en antwoord leggen vier keer de hoogte af", "Question and answer cover four times the height"],
        ["Geluid kan niet goed door de lege ruimte reizen", "Sound cannot travel well through empty space"],
        ["De satelliet verstaat maar één taal tegelijk", "The satellite understands only one language at a time"],
        ["De satelliet draait steeds uit beeld", "The satellite keeps turning out of view"]
      ],
      a: 0,
      why: ["Omhoog, omlaag, en dat nog eens voor het antwoord: bijna een halve seconde.", "Up, down, and the same again for the answer: almost half a second."]
    }
  ],
  kern: [
    ["Wachttijd is de tijd van vraag heen en antwoord terug.", "Delay is the time for the question there and the answer back."],
    ["In glas komt een bericht 200 kilometer ver per milliseconde.", "In glass a message gets 200 kilometres per millisecond."],
    ["Een pagina openen kost een paar rondjes achter elkaar.", "Opening a page takes a few rounds one after another."]
  ]
});
