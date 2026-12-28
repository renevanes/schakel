import { les } from '../../les.ts';

export default les({
  slug: "net-wachtrij-en-drukte",
  titel: ["Files op het internet", "Traffic jams on the internet"],
  doel: ["Ontdek waarom een verbinding die bijna vol is ineens heel traag wordt, en hoe computers samen een file oplossen.", "Discover why a connection that is almost full suddenly gets very slow, and how computers solve a traffic jam together."],
  leer: ["Komen er even meer pakketjes aan dan er weg kunnen, dan ontstaat er een rij. Hoe voller de verbinding, hoe harder die rij groeit: van half vol naar bijna vol is niet twee keer maar vele malen zo lang wachten. Computers lossen het op door zelf gas terug te nemen.", "If for a moment more packets arrive than can leave, a queue forms. The fuller the connection, the faster that queue grows: from half full to almost full is not twice but many times as long a wait. Computers solve it by easing off themselves."],
  kaarten: [
    {
      kop: ["Een rij bij de kassa", "A queue at the till"],
      tekst: ["Een kassa helpt één klant per minuut, en er komt gemiddeld ook één klant per minuut. Dat past precies, zou je denken. Toch groeit de rij. Klanten komen namelijk niet netjes op tijd. Soms komt er een paar minuten niemand, en die tijd is de kassa kwijt. Daarna komen er drie tegelijk, en die moeten wachten. In een router gaat het net zo. Pakketjes die niet meteen verder kunnen, wachten in een stukje geheugen: de wachtrij.", "A till serves one customer per minute, and on average one customer per minute arrives too. That fits exactly, you would think. Yet the queue grows. Customers do not arrive neatly on time. Sometimes nobody comes for a few minutes, and the till has lost that time. Then three arrive at once, and they have to wait. In a router it is the same. Packets that cannot go on at once wait in a piece of memory: the queue."],
      bouwer: ["Dit stukje geheugen heet een buffer. Zonder buffer zou een router elk pakketje dat even te veel is moeten weggooien. De buffer vangt een korte piek op, maar kan een verbinding die te smal is niet redden.", "This piece of memory is called a buffer. Without a buffer a router would have to throw away every packet that is briefly too many. The buffer absorbs a short peak, but cannot save a connection that is too narrow."],
      maker: ["Wachten in de rij = bits in de rij ÷ bandbreedte. Staan er 100 pakketjes van 12.000 bits voor een lijn van 10 megabit per seconde, dan wacht de laatste 1,2 miljoen ÷ 10 miljoen = 0,12 seconde.", "Waiting in the queue = bits in the queue ÷ bandwidth. If 100 packets of 12,000 bits wait for a line of 10 megabits per second, the last one waits 1.2 million ÷ 10 million = 0.12 seconds."]
    },
    {
      kop: ["Bijna vol is veel te vol", "Almost full is far too full"],
      tekst: ["Rijdt een snelweg halfvol, dan heb je nergens last van. Bij tachtig procent wordt het onrustig. Bij vijfennegentig staat alles stil. Wachten groeit dus niet in een rechte lijn, maar schiet aan het eind omhoog. Een netwerk doet dat ook. Is een verbinding voor de helft bezet, dan duurt alles twee keer zo lang als op een lege. Bij negentig procent is het tien keer, bij negenennegentig honderd keer. Daarom houdt een netbeheerder altijd ruimte over.", "If a motorway is half full, nothing bothers you. At eighty percent it gets restless. At ninety-five everything stands still. So waiting does not grow in a straight line, but shoots up at the end. A network does that too. If a connection is half occupied, everything takes twice as long as on an empty one. At ninety percent it is ten times, at ninety-nine a hundred times. That is why a network operator always keeps room to spare."],
      bouwer: ["Je ziet dezelfde kromme bij een servicelijn, een ziekenhuis en een processor. Alles volplannen lijkt zuinig, maar levert vooral wachttijd op. Een beetje leegte is geen verspilling.", "You see the same curve with a helpline, a hospital and a processor. Planning everything full seems economical, but mostly produces waiting. A little emptiness is not a waste."],
      maker: ["Voor aankomsten op willekeurige momenten geldt: tijd = verzendtijd ÷ (1 − ρ), met ρ de bezetting. Bij ρ = 0,5 is dat 2 keer, bij 0,8 is het 5, bij 0,9 is het 10 en bij 0,99 is het 100. Dit heet het M/M/1-model.", "For arrivals at random moments: time = sending time ÷ (1 − ρ), with ρ the occupancy. At ρ = 0.5 that is 2 times, at 0.8 it is 5, at 0.9 it is 10 and at 0.99 it is 100. This is called the M/M/1 model."]
    },
    {
      kop: ["Een te lange rij", "Too long a queue"],
      tekst: ["Je bent aan het bellen en iemand in huis zet een grote video online. Meteen hapert je gesprek, terwijl er best plek is voor zo’n klein beetje geluid. De boosdoener is een wachtrij die te groot is. De router bewaart alles braaf, tot er een volle seconde aan video voor jouw stem in de rij staat. Er gaat niets verloren, maar alles komt te laat. Een kortere rij, die af en toe een pakketje weggooit, werkt beter.", "You are on a call and someone at home uploads a large video. Your call stutters at once, although there is plenty of room for such a little sound. The culprit is a queue that is too large. The router dutifully keeps everything, until a full second of video is waiting in line ahead of your voice. Nothing is lost, but everything arrives too late. A shorter queue, which drops a packet now and then, works better."],
      bouwer: ["Dit probleem heet bufferbloat. Het ontstond toen geheugen goedkoop werd en makers er steeds meer van in een router stopten. Nieuwe routers meten hoe lang een pakketje wacht, en gooien er een weg als dat te lang duurt.", "This problem is called bufferbloat. It arose when memory became cheap and makers put more and more of it into routers. New routers measure how long a packet waits, and drop one if that takes too long."],
      maker: ["Een buffer van 1 megabyte voor een upload van 8 megabit per seconde is 8 miljoen bits ÷ 8 miljoen = 1 seconde lang. Het algoritme CoDel mikt op hooguit 5 milliseconden wachten, gemeten over steeds 100 milliseconden.", "A buffer of 1 megabyte in front of an upload of 8 megabits per second is 8 million bits ÷ 8 million = 1 second long. The CoDel algorithm aims for at most 5 milliseconds of waiting, measured over 100 milliseconds at a time."]
    },
    {
      kop: ["Samen gas terugnemen", "Easing off together"],
      tekst: ["Niemand regelt het verkeer op internet. Er is geen verkeersleider. Toch lopen de files meestal vanzelf op. Dat komt door een simpele afspraak. Elke computer stuurt steeds een beetje sneller, tot er een pakketje verdwijnt. Dat is het teken dat er ergens een rij vol zit. Dan halveert hij zijn tempo, en begint weer rustig op te bouwen. Doen ze dat allemaal, dan krijgt iedereen ongeveer evenveel, zonder dat ze elkaar kennen.", "Nobody directs the traffic on the internet. There is no traffic controller. Still, jams usually clear up by themselves. That is thanks to a simple agreement. Every computer keeps sending a little faster, until a packet disappears. That is the sign that a queue is full somewhere. Then it halves its pace, and starts building up gently again. If they all do that, everyone gets about the same share, without knowing each other."],
      bouwer: ["In 1986 liep het internet echt vast: op één plek zakte de snelheid tot een duizendste van normaal. Van Jacobson bedacht toen deze regeling, en die zit sindsdien in TCP op vrijwel elke computer.", "In 1986 the internet really got stuck: in one place the speed dropped to a thousandth of normal. Van Jacobson then devised this scheme, and it has been in TCP on almost every computer since."],
      maker: ["Dit heet AIMD: per rondreis er 1 pakketje bij, en bij verlies keer 0,5. Twee zenders op 10 en 2 verschillen 8. Na één halvering is het 5 en 1, dus nog 4. Optellen verandert het verschil niet, halveren wel: zo groeien ze naar elkaar toe.", "This is called AIMD: 1 packet more per round trip, and times 0.5 on loss. Two senders at 10 and 2 differ by 8. After one halving it is 5 and 1, so only 4. Adding does not change the difference, halving does: that is how they grow towards each other."]
    },
    {
      kop: ["Voorrang voor wie haast heeft", "Priority for those in a hurry"],
      tekst: ["Een ambulance mag door rood, en een ander wacht even. Een router kan dat ook. Geluid van een gesprek bestaat uit kleine pakketjes die nu moeten aankomen. Een reservekopie bestaat uit grote die best een minuut later mogen. Zet de router ze in aparte rijen en laat hij de kleine steeds eerst gaan, dan merkt niemand iets. De kopie duurt een fractie langer, en het gesprek hapert niet meer. In veel routers kun je dit gewoon aanzetten.", "An ambulance may go through a red light, and someone else waits a moment. A router can do that too. The sound of a call consists of small packets that have to arrive now. A backup consists of large ones that can easily arrive a minute later. If the router puts them in separate queues and always lets the small ones go first, nobody notices anything. The copy takes a fraction longer, and the call no longer stutters. In many routers you can simply switch this on."],
      bouwer: ["Dit heet quality of service (QoS). Binnen je eigen huis of bedrijf mag je zo kiezen. Een internetaanbieder in Europa mag dat niet zomaar: die moet al het verkeer in principe gelijk behandelen. Dat heet netneutraliteit.", "This is called quality of service (QoS). Within your own home or company you may choose like this. An internet provider in Europe may not just do so: it must in principle treat all traffic equally. That is called net neutrality."],
      maker: ["Een gesprek is ongeveer 50 pakketjes per seconde van 200 bytes: 50 × 1.600 = 80.000 bits per seconde. Op een lijn van 20 megabit per seconde is dat 0,4 procent. Voorrang geven kost de rest dus bijna niets.", "A call is about 50 packets per second of 200 bytes: 50 × 1,600 = 80,000 bits per second. On a line of 20 megabits per second that is 0.4 percent. So giving priority costs the rest almost nothing."]
    }
  ],
  proef: {
    w: "net-wachtrij-en-drukte-p",
    kop: ["Proefje: wat helpt tegen de file?", "Try it: what helps against the jam?"],
    tekst: ["Je gesprek hapert als iemand een grote video verstuurt.", "Your call stutters when someone sends a large video."],
    opdracht: ["Kies of het de rij korter maakt of niet.", "Choose whether it makes the queue shorter or not."]
  },
  vragen: [
    {
      q: ["Een verbinding is voor 90 procent bezet. Hoeveel keer zo lang duurt alles als op een lege lijn?", "A connection is 90 percent occupied. How many times as long does everything take as on an empty line?"],
      opts: [
        ["10 keer", "10 times"],
        ["1,9 keer", "1.9 times"],
        ["2 keer", "2 times"],
        ["90 keer", "90 times"]
      ],
      a: 0,
      why: ["Er is nog een tiende ruimte over, en één gedeeld door een tiende is 10.", "A tenth of the room is left, and one divided by a tenth is 10."]
    },
    {
      q: ["Hoe merkt een computer dat hij te snel stuurt?", "How does a computer notice that it is sending too fast?"],
      opts: [
        ["Er komt een pakketje niet aan", "A packet does not arrive"],
        ["Hij krijgt een bericht van de verkeersleiding", "It gets a message from traffic control"],
        ["Zijn processor wordt te warm van het versturen", "Its processor gets too hot from sending"],
        ["De tekst op het scherm wordt rood", "The text on the screen turns red"]
      ],
      a: 0,
      why: ["Een verdwenen pakketje betekent dat er onderweg een rij vol was.", "A lost packet means that a queue was full on the way."]
    },
    {
      q: ["Waarom maakt een heel grote wachtrij een gesprek slechter?", "Why does a very large queue make a call worse?"],
      opts: [
        ["Alles komt aan, maar te laat", "Everything arrives, but too late"],
        ["Er gaan dan veel meer pakketjes verloren", "Many more packets are then lost"],
        ["De router vergeet welk adres erbij hoort", "The router forgets which address belongs to it"],
        ["Geluid past niet in een wachtrij", "Sound does not fit in a queue"]
      ],
      a: 0,
      why: ["Jouw stem staat achter een hele seconde video te wachten.", "Your voice is waiting behind a whole second of video."]
    }
  ],
  kern: [
    ["Een rij ontstaat als er even meer aankomt dan er weg kan.", "A queue forms when for a moment more arrives than can leave."],
    ["Hoe voller de verbinding, hoe harder het wachten groeit.", "The fuller the connection, the faster the waiting grows."],
    ["Computers sturen langzamer zodra er pakketjes verdwijnen.", "Computers send more slowly as soon as packets disappear."]
  ]
});
