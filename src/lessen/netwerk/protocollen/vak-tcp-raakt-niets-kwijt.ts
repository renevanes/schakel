import { les } from '../../les.ts';

export default les({
  slug: "net-vak-tcp-raakt-niets-kwijt",
  titel: ["Hoe TCP niets kwijtraakt", "How TCP loses nothing"],
  doel: ["Volg hoe twee computers afspreken, elk stukje nummeren en een kwijtgeraakt stukje opnieuw sturen.", "Follow how two computers agree, number every piece and send a lost piece again."],
  leer: ["TCP nummert elke byte; de ontvanger meldt steeds tot waar alles binnen is, en wat te lang uitblijft stuurt de zender opnieuw.", "TCP numbers every byte; the receiver keeps reporting up to where everything has arrived, and what stays away too long the sender sends again."],
  kaarten: [
    {
      kop: ["Eerst even afspreken", "Agreeing first"],
      tekst: ["Voordat je browser een pagina kan vragen, spreken de twee computers af. Je computer zegt: hoi, ik wil praten en ik begin te tellen bij dit getal. De server zegt: hoi terug, ik heb je gehoord en ik begin bij dat getal. Je computer zegt: goed, gehoord. Na die drie berichtjes kan het gesprek beginnen. Het is als bellen: eerst zeg je allebei hallo, en pas dan begin je met je verhaal.", "Before your browser can ask for a page, the two computers agree. Your computer says: hi, I want to talk and I start counting at this number. The server says: hi back, I heard you and I start at that number. Your computer says: fine, heard. After those three messages the conversation can begin. It is like phoning: first you both say hello, and only then do you start your story."],
      bouwer: ["Dit heet de drieweghanddruk: SYN, SYN-ACK en ACK. SYN betekent: laten we de tellers gelijkzetten. ACK betekent: ontvangen. Elke kant kiest een willekeurig beginnummer, zodat een oud verdwaald pakketje niet in een nieuw gesprek past.", "This is called the three-way handshake: SYN, SYN-ACK and ACK. SYN means: let us synchronise the counters. ACK means: received. Each side picks a random starting number, so an old stray packet does not fit into a new conversation."],
      maker: ["De handdruk kost één heen-en-weer, bij een server aan de andere kant van de wereld al snel 150 milliseconden. Daarom houden browsers een verbinding een tijd open en hergebruiken ze die. Met TLS erbij kwamen er vroeger nog twee heen-en-weers bij; TLS 1.3 en QUIC brengen dat terug naar één of zelfs nul.", "The handshake costs one round trip, easily 150 milliseconds for a server on the other side of the world. That is why browsers keep a connection open for a while and reuse it. With TLS on top there used to be two more round trips; TLS 1.3 and QUIC bring that back to one or even zero."]
    },
    {
      kop: ["Elke byte een nummer", "Every byte a number"],
      tekst: ["TCP geeft niet elk pakketje een nummer, maar elke byte. Een stukje van 500 bytes dat begint bij nummer 1000, loopt tot 1499. De ontvanger meldt dan terug: ik heb alles tot 1500, stuur het volgende vanaf daar. Zo weten beide kanten precies wat er is aangekomen, ook als pakketjes door elkaar binnenkomen. Het zijn net bladzijden met een nummer: laat je ze vallen, dan leg je ze zo weer goed.", "TCP does not give every packet a number, but every byte. A piece of 500 bytes that starts at number 1000 runs to 1499. The receiver then reports back: I have everything up to 1500, send the next from there. That way both sides know exactly what has arrived, even if packets come in jumbled. They are like numbered pages: if you drop them, you soon put them right again."],
      bouwer: ["Het nummer van de eerste byte heet het volgnummer (sequence number). Het antwoord heet het bevestigingsnummer (acknowledgement number): volgnummer plus lengte, dus 1000 + 500 = 1500. Het is het nummer van de eerste byte die de ontvanger nog niet heeft.", "The number of the first byte is called the sequence number. The answer is called the acknowledgement number: sequence number plus length, so 1000 + 500 = 1500. It is the number of the first byte the receiver does not have yet."],
      maker: ["Volgnummers zijn 32 bits en tellen na 4 294 967 295 rond naar 0. Bij 10 gigabit per seconde gebeurt dat al na zo’n 3,4 seconden, dus TCP zet er een tijdstempel bij om oude en nieuwe nummers uit elkaar te houden. Een bevestiging is cumulatief: 1500 betekent dat alles daarvóór binnen is.", "Sequence numbers are 32 bits and wrap around to 0 after 4,294,967,295. At 10 gigabits per second that already happens after about 3.4 seconds, so TCP adds a timestamp to keep old and new numbers apart. An acknowledgement is cumulative: 1500 means everything before it has arrived."]
    },
    {
      kop: ["Kwijt? Dan opnieuw", "Lost? Then again"],
      tekst: ["Soms raakt een pakketje kwijt, bijvoorbeeld bij een volle router. De zender merkt dat op twee manieren. Komt er te lang geen bevestiging, dan stuurt hij het opnieuw. Krijgt hij drie keer achter elkaar dezelfde bevestiging, dan weet hij ook dat er een gat zit, en stuurt hij dat stukje meteen opnieuw. Jij merkt er hooguit van dat een download even stilvalt en dan weer doorloopt.", "Sometimes a packet gets lost, for example at a full router. The sender notices in two ways. If no acknowledgement comes for too long, it sends it again. If it gets the same acknowledgement three times in a row, it also knows there is a gap, and sends that piece again straight away. At most you notice a download pausing for a moment and then carrying on."],
      bouwer: ["Het wachten heet de time-out; TCP meet zelf hoe lang een heen-en-weer normaal duurt en wacht wat langer dan dat. Drie keer dezelfde bevestiging heet een dubbele ACK, en meteen opnieuw sturen heet fast retransmit.", "The waiting is called the timeout; TCP measures itself how long a round trip normally takes and waits a bit longer than that. The same acknowledgement three times is called a duplicate ACK, and sending again straight away is called fast retransmit."],
      maker: ["De time-out is ongeveer de gemiddelde heen-en-weertijd plus vier keer de spreiding, minstens 200 milliseconden. Na elke mislukte poging verdubbelt de wachttijd, zodat een overvol netwerk niet nog voller raakt. Met selectieve bevestigingen (SACK) meldt de ontvanger ook welke stukjes ná het gat al binnen zijn.", "The timeout is roughly the average round-trip time plus four times the spread, at least 200 milliseconds. After every failed attempt the waiting time doubles, so an overfull network does not get even fuller. With selective acknowledgements (SACK) the receiver also reports which pieces after the gap have already arrived."]
    },
    {
      kop: ["Niet te veel tegelijk", "Not too much at once"],
      tekst: ["De zender wacht niet op een bevestiging na elk stukje: dan zou het heel traag gaan. Hij stuurt een aantal stukjes tegelijk, en elke bevestiging maakt ruimte voor een nieuw stukje. De ontvanger zegt hoeveel ruimte hij heeft. Zo kan een snelle server een trage telefoon niet bedelven. Het is als borden aangeven bij de afwas: is het aanrecht vol, dan wacht je even met de volgende stapel.", "The sender does not wait for an acknowledgement after each piece: that would be very slow. It sends a number of pieces at once, and every acknowledgement makes room for a new piece. The receiver says how much room it has. That way a fast server cannot bury a slow phone. It is like passing plates while washing up: if the worktop is full, you wait with the next pile."],
      bouwer: ["Die ruimte heet het venster (window). Met een venster van 64 000 bytes en een heen-en-weer van 100 milliseconden haal je hooguit 64 000 ÷ 0,1 = 640 000 bytes per seconde. Een groter venster geeft meer snelheid op verre verbindingen.", "That room is called the window. With a window of 64,000 bytes and a round trip of 100 milliseconds you get at most 64,000 ÷ 0.1 = 640,000 bytes per second. A bigger window gives more speed on distant connections."],
      maker: ["Snelheid is hooguit venster ÷ heen-en-weertijd. Om een verbinding van 1 gigabit per seconde over 100 milliseconden vol te houden, moeten er 125 MB/s × 0,1 s = 12,5 MB onderweg zijn. Daarom kan het venster met een schaalfactor tot 1 GB groeien.", "Speed is at most window ÷ round-trip time. To keep a 1 gigabit per second connection full over 100 milliseconds, 125 MB/s × 0.1 s = 12.5 MB must be on the way. That is why the window can grow up to 1 GB with a scale factor."]
    },
    {
      kop: ["Rustig aan bij drukte", "Easy does it when busy"],
      tekst: ["Het internet is van iedereen samen. Als alle zenders zo hard mogelijk sturen, lopen de routers vol en raakt alles kwijt. Daarom begint TCP voorzichtig, stuurt het steeds iets meer zolang alles goed gaat, en halveert het meteen bij een kwijtgeraakt pakketje. Zo delen miljoenen verbindingen eerlijk dezelfde kabels. Daarom begint een grote download traag en gaat hij daarna steeds sneller.", "The internet belongs to everyone together. If all senders send as hard as they can, the routers fill up and everything gets lost. That is why TCP starts carefully, sends a bit more as long as everything goes well, and halves straight away at a lost packet. That way millions of connections fairly share the same cables. That is why a large download starts slowly and then gets faster and faster."],
      bouwer: ["Dit heet congestiebeheersing. Het begin heet slow start: het venster verdubbelt elke heen-en-weer. Daarna groeit het met één stukje per heen-en-weer, en bij verlies halveert het. Samen geeft dat een zaagtand.", "This is called congestion control. The start is called slow start: the window doubles every round trip. After that it grows by one piece per round trip, and at a loss it halves. Together that gives a sawtooth."],
      maker: ["Langzaam groeien en snel halveren heet AIMD; wiskundig zorgt dat ervoor dat verbindingen naar een eerlijke verdeling gaan. Moderne varianten zoals CUBIC groeien sneller terug, en BBR schat de snelheid en de heen-en-weertijd van de route in plaats van te wachten op verlies.", "Growing slowly and halving quickly is called AIMD; mathematically it makes connections move towards a fair share. Modern variants such as CUBIC grow back faster, and BBR estimates the speed and round-trip time of the route instead of waiting for loss."]
    },
    {
      kop: ["Netjes ophangen", "Hanging up properly"],
      tekst: ["Een gesprek tussen twee computers stopt niet zomaar. Elke kant zegt apart: ik heb niets meer te sturen. De andere kant bevestigt dat. Zo weet je zeker dat alle bytes zijn aangekomen voordat de verbinding dichtgaat. Daarna wacht een van de twee nog even, voor het geval er een verdwaald pakketje binnenkomt. Net als bij een telefoongesprek: je hangt pas op als jullie allebei dag hebben gezegd.", "A conversation between two computers does not just stop. Each side says separately: I have nothing more to send. The other side confirms that. That way you are sure all bytes have arrived before the connection closes. Afterwards one of the two waits a little longer, in case a stray packet comes in. Just like a phone call: you only hang up when you have both said goodbye."],
      bouwer: ["Soms gaat het minder netjes. Een kant kan de verbinding ook in één keer afbreken, bijvoorbeeld als een programma crasht. De ander krijgt dan een bericht dat de verbinding weg is, en meldt een fout. En als een kant gewoon verdwijnt, zoals een telefoon die uitvalt, merkt de ander dat pas als hij iets stuurt en nooit antwoord krijgt.", "Sometimes it goes less neatly. One side can also break off the connection at once, for example when a program crashes. The other then gets a message that the connection is gone, and reports an error. And if one side simply disappears, like a phone that dies, the other only notices when it sends something and never gets an answer."],
      maker: ["Afsluiten gebeurt met FIN en ACK in beide richtingen. De kant die eerst sluit, gaat in TIME_WAIT voor twee keer de maximale segmentlevensduur (2 MSL), vaak 60 seconden. Een RST breekt direct af (connection reset). Keepalives of time-outs op toepassingsniveau ontdekken een verdwenen tegenpartij.", "Closing happens with FIN and ACK in both directions. The side that closes first enters TIME_WAIT for twice the maximum segment lifetime (2 MSL), often 60 seconds. An RST breaks off immediately (connection reset). Keepalives or application-level timeouts detect a vanished peer."]
    }
  ],
  proef: {
    w: "tcp",
    kop: ["Proefje: welke bevestiging?", "Try it: which acknowledgement?"],
    tekst: ["Er komen drie stukjes binnen, elk met een volgnummer en een lengte in bytes. Kies welk nummer de ontvanger terugmeldt.", "Three pieces arrive, each with a sequence number and a length in bytes. Choose which number the receiver reports back."],
    opdracht: ["Kies bij alle drie de stukjes de goede bevestiging.", "Choose the right acknowledgement for all three pieces."]
  },
  vragen: [
    {
      q: ["Een stukje begint bij volgnummer 2000 en is 1000 bytes lang. Welk nummer meldt de ontvanger terug?", "A piece starts at sequence number 2000 and is 1000 bytes long. Which number does the receiver report back?"],
      opts: [
        ["3000", "3000"],
        ["2000", "2000"],
        ["2999", "2999"],
        ["1000", "1000"]
      ],
      a: 0,
      why: ["2000 + 1000 = 3000: de eerste byte die hij nog niet heeft.", "2000 + 1000 = 3000: the first byte it does not have yet."]
    },
    {
      q: ["Zet het begin van een TCP-gesprek op volgorde.", "Put the start of a TCP conversation in order."],
      opts: [
        ["Je computer: hoi, ik begin te tellen bij dit getal", "Your computer: hi, I start counting at this number"],
        ["De server: hoi terug, gehoord, ik begin bij dat getal", "The server: hi back, heard you, I start at that number"],
        ["Je computer: goed, gehoord", "Your computer: fine, heard you"],
        ["Je browser vraagt de pagina", "Your browser asks for the page"]
      ],
      why: ["Na drie berichtjes weten beide kanten bij welk getal de ander begint te tellen. Pas dan begint het echte gesprek.", "After three messages both sides know at which number the other starts counting. Only then does the real conversation begin."],
      kind: "order"
    },
    {
      q: ["De zender krijgt drie keer achter elkaar dezelfde bevestiging. Wat betekent dat?", "The sender gets the same acknowledgement three times in a row. What does that mean?"],
      opts: [
        ["Er is een stukje kwijt", "A piece is lost"],
        ["Alles is goed aangekomen", "Everything arrived fine"],
        ["De ontvanger is uitgezet", "The receiver is switched off"],
        ["Het gesprek is klaar", "The conversation is finished"]
      ],
      a: 0,
      why: ["Er komen wel stukjes binnen, maar er zit een gat vóór.", "Pieces do arrive, but there is a gap before them."]
    },
    {
      q: ["Waarom halveert TCP de snelheid als er een pakketje kwijtraakt?", "Why does TCP halve the speed when a packet gets lost?"],
      opts: [
        ["Kwijtraken betekent meestal dat een router vol zit", "Getting lost usually means a router is full"],
        ["Omdat een kwijt pakketje altijd te groot was", "Because a lost packet was always too big"],
        ["Zo kost het versturen minder stroom", "That way sending costs less power"],
        ["Omdat de server anders de verbinding verbreekt", "Because otherwise the server cuts the connection"]
      ],
      a: 0,
      why: ["Zo krijgen de routers lucht en delen alle verbindingen eerlijk.", "That gives the routers breathing room and all connections share fairly."]
    }
  ],
  kern: [
    ["TCP spreekt eerst af met drie berichtjes, en nummert daarna elke byte.", "TCP first agrees with three messages, and then numbers every byte."],
    ["De ontvanger meldt steeds het nummer van de eerstvolgende byte die hij verwacht.", "The receiver keeps reporting the number of the next byte it expects."],
    ["Wat kwijtraakt stuurt de zender opnieuw, en bij drukte gaat hij langzamer.", "What gets lost the sender sends again, and when it is busy it slows down."]
  ]
});
