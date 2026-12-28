import { les } from '../../les.ts';

export default les({
  slug: "net-breed-is-niet-snel",
  titel: ["Breed is niet hetzelfde als snel", "Wide is not the same as fast"],
  doel: ["Ontdek het verschil tussen veel tegelijk en snel een antwoord, en reken uit hoe lang een download duurt.", "Discover the difference between a lot at once and a quick answer, and work out how long a download takes."],
  leer: ["De snelheid op je abonnement zegt hoeveel er tegelijk door de verbinding past, niet hoe snel het eerste antwoord er is. Voor een film telt de breedte, voor een klik de wachttijd. En het smalste stuk onderweg bepaalt hoe snel het gaat.", "The speed on your subscription says how much fits through the connection at once, not how soon the first answer is there. For a film the width counts, for a click the delay. And the narrowest part of the way decides how fast it goes."],
  kaarten: [
    {
      kop: ["Een brede weg is geen snelle weg", "A wide road is not a fast road"],
      tekst: ["Een weg met acht banen laat meer auto’s door dan een weg met één baan. Toch ben je er zelf niet eerder: je rijdt nog steeds honderd. Internet heeft ook die twee getallen. Hoeveel er tegelijk past heet de bandbreedte, en dat is het getal waarmee aanbieders reclame maken. Hoe lang één bericht onderweg is heet de wachttijd. Je kunt een heel brede verbinding hebben die toch traag reageert, en een smalle die meteen antwoordt.", "A road with eight lanes lets more cars through than a road with one lane. Yet you do not get there any sooner yourself: you still drive a hundred. The internet has those two numbers too. How much fits at once is called the bandwidth, and that is the number providers advertise with. How long one message is on its way is called the delay. You can have a very wide connection that still responds slowly, and a narrow one that answers at once."],
      bouwer: ["Een speedtest laat ze allebei zien: download en upload in megabit per seconde, en de ping in milliseconden. Bij de eerste is meer beter, bij de laatste is minder beter.", "A speed test shows both: download and upload in megabits per second, and the ping in milliseconds. For the first more is better, for the last less is better."],
      maker: ["Totale tijd ≈ wachttijd + grootte ÷ bandbreedte. Een berichtje van 1.000 bits over 100 megabit per seconde kost 0,00001 seconde om te versturen, maar met een ping van 40 is het antwoord er pas na 40 milliseconden.", "Total time ≈ delay + size ÷ bandwidth. A message of 1,000 bits over 100 megabits per second takes 0.00001 seconds to send, but with a ping of 40 the answer only arrives after 40 milliseconds."]
    },
    {
      kop: ["Hoe lang duurt een download?", "How long does a download take?"],
      tekst: ["Een spel is 50 gigabyte en je verbinding haalt 100 megabit per seconde. Klaar in een paar minuten? Helaas. Een byte is acht bits, dus 100 megabit is maar 12,5 megabyte per seconde. Vijftigduizend megabyte gedeeld door 12,5 is 4.000 seconden, ruim een uur. Die factor acht zorgt voor veel teleurstelling. Bestanden meet je in bytes, met een grote B, en verbindingen in bits, met een kleine b.", "A game is 50 gigabytes and your connection manages 100 megabits per second. Done in a few minutes? Sadly not. A byte is eight bits, so 100 megabits is only 12.5 megabytes per second. Fifty thousand megabytes divided by 12.5 is 4,000 seconds, well over an hour. That factor of eight causes a lot of disappointment. You measure files in bytes, with a capital B, and connections in bits, with a small b."],
      bouwer: ["Snel schatten: deel de megabits door tien, dan heb je ongeveer de megabytes per seconde. Je rekent dan meteen de extra adressen en controles mee die aan elk pakketje hangen.", "A quick estimate: divide the megabits by ten, and you have roughly the megabytes per second. You then also include the extra addresses and checks that hang on every packet."],
      maker: ["Van elke 1.500 bytes is ongeveer 60 voor adressen en volgnummers. Er blijft 1.440 ÷ 1.500 = 96 procent over. Van 100 megabit is dat 96, dus 12 megabyte per seconde. De download duurt dan 50.000 ÷ 12 = 4.167 seconden.", "Of every 1,500 bytes about 60 are for addresses and sequence numbers. That leaves 1,440 ÷ 1,500 = 96 percent. Of 100 megabits that is 96, so 12 megabytes per second. The download then takes 50,000 ÷ 12 = 4,167 seconds."]
    },
    {
      kop: ["Het smalste stuk telt", "The narrowest part counts"],
      tekst: ["Een bericht gaat door een hele reeks verbindingen: wifi, je router, de kabel in de straat, een paar netwerken en de server zelf. Zoals water door een slang met een knik gaat alles zo snel als het smalste stuk. Heb je een duizend megabit abonnement en haalt je wifi achter twee muren er tachtig, dan krijg je er tachtig. Een duurder abonnement helpt dan niets. Zoek dus eerst uit waar het knelt voor je iets nieuws neemt.", "A message goes through a whole series of connections: wifi, your router, the cable in the street, a few networks and the server itself. Like water through a hose with a kink, everything goes as fast as the narrowest part. If you have a subscription of a thousand megabits and your wifi behind two walls manages eighty, you get eighty. A more expensive subscription does not help then. So first find out where it pinches before you get something new."],
      bouwer: ["Je vindt de flessenhals door te meten op twee plekken. Test eerst met een kabel aan de router en daarna op de bank met wifi. Is het verschil groot, dan zit het in huis en niet bij je aanbieder.", "You find the bottleneck by measuring in two places. Test first with a cable at the router and then on the sofa with wifi. If the difference is large, it is in your home and not with your provider."],
      maker: ["Doorvoer = min(b₁, b₂, …, bₙ). Delen n mensen hetzelfde stuk, dan reken je met bₙ ÷ n. Met 80 megabit wifi, 1.000 op de kabel en een server die 400 geeft aan 10 bezoekers, krijg je min(80, 1.000, 40) = 40.", "Throughput = min(b₁, b₂, …, bₙ). If n people share the same part, you calculate with bₙ ÷ n. With 80 megabits of wifi, 1,000 on the cable and a server giving 400 to 10 visitors, you get min(80, 1,000, 40) = 40."]
    },
    {
      kop: ["Wat er onderweg is", "What is on the way"],
      tekst: ["Een lange kabel is ook een soort voorraad. Terwijl de eerste bit nog reist, zijn er al duizenden achter hem aan gestuurd. Die zitten allemaal in het glas. Een zender die na elk pakketje netjes op antwoord wacht, laat de kabel dus bijna leeg. Daarom stuurt een computer er een hele reeks achter elkaar, en houdt hij bij welke zijn aangekomen. Hoe verder en hoe breder de weg, hoe meer er tegelijk onderweg moet zijn.", "A long cable is also a kind of store. While the first bit is still travelling, thousands have already been sent after it. They are all inside the glass. So a sender that politely waits for an answer after every packet leaves the cable almost empty. That is why a computer sends a whole series one after another, and keeps track of which have arrived. The further and the wider the road, the more has to be on its way at once."],
      bouwer: ["Hoeveel er zonder antwoord onderweg mag zijn heet het venster. Het begint klein en groeit zolang alles goed aankomt. Een download begint daarom altijd even rustig, en komt dan pas op snelheid.", "How much may be on its way without an answer is called the window. It starts small and grows as long as everything arrives well. That is why a download always starts gently, and only then gets up to speed."],
      maker: ["Onderweg = bandbreedte × rondreistijd. Voor 1 gigabit per seconde en 100 milliseconden is dat 10⁹ × 0,1 = 100 miljoen bits, dus 12,5 megabyte. Met een venster van 64 kilobyte haal je hier maar 64.000 × 8 ÷ 0,1 = 5,1 megabit per seconde.", "On its way = bandwidth × round-trip time. For 1 gigabit per second and 100 milliseconds that is 10⁹ × 0.1 = 100 million bits, so 12.5 megabytes. With a window of 64 kilobytes you only get 64,000 × 8 ÷ 0.1 = 5.1 megabits per second here."]
    },
    {
      kop: ["Een vrachtwagen vol schijven", "A lorry full of disks"],
      tekst: ["Wat is de snelste manier om alle foto’s van een heel ziekenhuis te verhuizen? Soms is dat een vrachtwagen. Laad er duizend schijven in en rijd naar de overkant van het land. Per seconde gerekend verstuur je dan ruim tienduizend keer zoveel als door een snelle glasvezel thuis. Alleen is de eerste foto er pas na vier uur. Dit klinkt als een grap, maar grote bedrijven doen het echt. Het laat mooi zien dat breed en snel twee verschillende dingen zijn.", "What is the fastest way to move all the pictures of a whole hospital? Sometimes that is a lorry. Load a thousand disks into it and drive to the other side of the country. Counted per second you then send over ten thousand times as much as through a fast fibre connection at home. Only the first picture takes four hours to arrive. It sounds like a joke, but large companies really do it. It shows nicely that wide and fast are two different things."],
      bouwer: ["Kies dus altijd eerst wat je nodig hebt. Voor een reservekopie telt de breedte. Voor een spel, een gesprek of een robotarm op afstand telt de wachttijd, en heb je aan een paar megabit genoeg.", "So always choose first what you need. For a backup the width counts. For a game, a conversation or a remote robot arm the delay counts, and a few megabits are enough."],
      maker: ["Duizend schijven van 20 terabyte zijn 20.000 terabyte, dus 1,6 × 10¹⁷ bits. Gedeeld door 4 uur (14.400 seconden) is dat 1,1 × 10¹³ bits per seconde: 11 terabit, tegen 1 gigabit voor glasvezel thuis. De ping is 8 uur, heen en terug.", "A thousand disks of 20 terabytes are 20,000 terabytes, so 1.6 × 10¹⁷ bits. Divided by 4 hours (14,400 seconds) that is 1.1 × 10¹³ bits per second: 11 terabits, against 1 gigabit for fibre at home. The ping is 8 hours, there and back."]
    }
  ],
  proef: {
    w: "net-breed-is-niet-snel-p",
    kop: ["Proefje: breedte of wachttijd?", "Try it: width or delay?"],
    tekst: ["Bedenk of het om veel gaat, of om snel een antwoord.", "Think about whether it is about a lot, or about a quick answer."],
    opdracht: ["Kies wat hier het zwaarst telt.", "Choose what counts most here."]
  },
  vragen: [
    {
      q: ["Je verbinding haalt 80 megabit per seconde. Hoe lang duurt een bestand van 100 megabyte ongeveer?", "Your connection manages 80 megabits per second. Roughly how long does a file of 100 megabytes take?"],
      opts: [
        ["10 seconden", "10 seconds"],
        ["1,25 seconden", "1.25 seconds"],
        ["80 seconden", "80 seconds"],
        ["100 seconden", "100 seconds"]
      ],
      a: 0,
      why: ["80 megabit is 10 megabyte per seconde, want acht bits zijn één byte.", "80 megabits is 10 megabytes per second, because eight bits are one byte."]
    },
    {
      q: ["Je wifi haalt 60, je kabel 500 en de server 200 megabit per seconde. Hoeveel krijg jij?", "Your wifi manages 60, your cable 500 and the server 200 megabits per second. How much do you get?"],
      opts: [
        ["60 megabit", "60 megabits"],
        ["200 megabit", "200 megabits"],
        ["500 megabit", "500 megabits"],
        ["760 megabit", "760 megabits"]
      ],
      a: 0,
      why: ["Het smalste stuk bepaalt wat erdoor kan.", "The narrowest part decides what gets through."]
    },
    {
      q: ["Welke twee dingen kloppen?", "Which two things are true?"],
      opts: [
        ["Een brede verbinding kan toch traag reageren", "A wide connection can still respond slowly"],
        ["Voor een gesprek is een paar megabit genoeg", "For a conversation a few megabits are enough"],
        ["Een byte is de helft van een bit", "A byte is half a bit"],
        ["Een lagere ping betekent altijd een snellere download", "A lower ping always means a faster download"]
      ],
      a: [0, 1],
      why: ["Breedte en wachttijd zijn twee verschillende getallen. Een byte is acht bits.", "Width and delay are two different numbers. A byte is eight bits."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Bandbreedte is hoeveel er tegelijk past, wachttijd is hoe lang één bericht reist.", "Bandwidth is how much fits at once, delay is how long one message travels."],
    ["Een byte is acht bits, dus deel de megabits door acht.", "A byte is eight bits, so divide the megabits by eight."],
    ["Het smalste stuk onderweg bepaalt de snelheid.", "The narrowest part of the way decides the speed."]
  ]
});
