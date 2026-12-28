import { les } from '../../les.ts';

export default les({
  slug: "net-vak-om-de-beurt",
  titel: ["Om de beurt zenden", "Taking turns to send"],
  doel: ["Volg hoe alle apparaten op één wifi-kanaal om de beurt zenden zonder dat iemand de beurt verdeelt.", "Follow how all devices on one wifi channel take turns to send without anyone handing out turns."],
  leer: ["Wifi luistert eerst, wacht dan een willekeurig aantal tijdvakjes en zendt pas als het nog steeds stil is. Elk pakketje krijgt meteen een bevestiging; blijft die uit, dan probeert de zender het opnieuw.", "Wifi listens first, then waits a random number of time slots and only sends if it is still quiet. Every packet gets a confirmation straight away; if that does not come, the sender tries again."],
  kaarten: [
    {
      kop: ["Eén lucht voor iedereen", "One air for everyone"],
      tekst: ["Alle apparaten op één wifi-kanaal delen dezelfde lucht. Zenden er twee tegelijk, dan lopen hun golven door elkaar en verstaat de ontvanger niets. Een zender kan dat zelf niet horen: zijn eigen signaal is zo luid dat hij niets anders meer hoort. Wifi moet botsingen dus voorkomen, want merken lukt niet. Net als in een goed gesprek: je luistert eerst of er niemand praat, en begint dan pas.", "All devices on one wifi channel share the same air. If two send at once, their waves mix and the receiver understands nothing. A sender cannot hear that itself: its own signal is so loud that it hears nothing else. So wifi has to prevent collisions, because noticing them does not work. Just as in a good conversation: you first listen whether anyone is talking, and only then begin."],
      bouwer: ["De regel heet CSMA/CA: eerst luisteren of het stil is (carrier sense), samen één kanaal delen (multiple access) en botsingen voorkomen (collision avoidance). Een apparaat kan op één kanaal zenden of ontvangen, niet allebei tegelijk.", "The rule is called CSMA/CA: first listen whether it is quiet (carrier sense), share one channel together (multiple access) and prevent collisions (collision avoidance). A device on one channel can send or receive, not both at once."],
      maker: ["Het oude Ethernet over één gedeelde kabel kon een botsing wel merken en stopte dan meteen (CSMA/CD). Over de lucht kan dat niet: het eigen signaal is miljoenen keren sterker dan dat van een ander. Omdat iedereen om de beurt gaat, deelt iedereen op een kanaal ook samen de snelheid.", "The old Ethernet over one shared cable could notice a collision and then stopped straight away (CSMA/CD). Over the air that is impossible: the own signal is millions of times stronger than someone else’s. Because everyone takes turns, everyone on a channel also shares the speed."]
    },
    {
      kop: ["Wachten met een dobbelsteen", "Waiting with a dice"],
      tekst: ["Is het kanaal druk, dan wacht een apparaat tot het stil wordt. Maar als iedereen dan tegelijk begint, botsen ze alsnog. Daarom gooit elk apparaat een soort dobbelsteen: een willekeurig getal. Wie het laagste getal heeft, is als eerste klaar met aftellen en begint. De anderen horen dat, pauzeren hun aftellen en gaan daarna verder waar ze waren.", "If the channel is busy, a device waits until it goes quiet. But if everyone then starts at once, they collide anyway. That is why every device throws a kind of dice: a random number. Whoever has the lowest number finishes counting down first and starts. The others hear that, pause their countdown and continue afterwards where they were."],
      bouwer: ["Het aftellen heet backoff. Eén tijdvakje (slot) duurt 9 microseconden. Bij de eerste poging kiest een apparaat een getal van 0 tot 15. Wie al lang wacht, heeft een lager getal over en komt dus vanzelf eerder aan de beurt.", "The countdown is called backoff. One time slot lasts 9 microseconds. On the first attempt a device picks a number from 0 to 15. Whoever has been waiting long has a lower number left and so naturally gets its turn sooner."],
      maker: ["Het bereik van het getal heet het contention window: eerst 0 tot 15, na elke mislukte poging twee keer zo groot, tot 0 tot 1023. Voordat het aftellen begint, wacht een apparaat nog een vaste tijd: DIFS, 34 microseconden op 5 GHz. Apparaten voor bellen of video krijgen een kortere wachttijd en een kleiner getal, zodat ze vaker voorgaan.", "The range of the number is called the contention window: first 0 to 15, twice as big after every failed attempt, up to 0 to 1023. Before the countdown starts, a device waits a fixed time: DIFS, 34 microseconds at 5 GHz. Devices for calls or video get a shorter waiting time and a smaller number, so they go first more often."]
    },
    {
      kop: ["Ontvangen? Zeg het meteen", "Received? Say so straight away"],
      tekst: ["Omdat een zender een botsing niet hoort, vraagt hij om een bevestiging. Na elk pakketje wacht de ontvanger heel even en stuurt dan een kort berichtje: ontvangen. Die pauze is korter dan iemand anders ooit wacht, dus de bevestiging gaat altijd voor. Komt er geen bevestiging, dan neemt de zender aan dat het botste en probeert hij het opnieuw, met een grotere dobbelsteen.", "Because a sender does not hear a collision, it asks for a confirmation. After every packet the receiver waits a moment and then sends a short message: received. That pause is shorter than anyone else ever waits, so the confirmation always goes first. If no confirmation comes, the sender assumes there was a collision and tries again, with a bigger dice."],
      bouwer: ["De bevestiging heet ACK en de korte pauze SIFS: 16 microseconden op 5 GHz. Alle anderen wachten minstens DIFS, 34 microseconden. Doordat SIFS korter is, kan niemand tussen een pakketje en zijn bevestiging in komen.", "The confirmation is called ACK and the short pause SIFS: 16 microseconds at 5 GHz. All others wait at least DIFS, 34 microseconds. Because SIFS is shorter, nobody can get in between a packet and its confirmation."],
      maker: ["Een zender probeert het meestal zo’n 7 keer; daarna geeft hij het op en moet een hogere laag het oplossen. Nieuwere wifi stuurt veel pakketjes achter elkaar in één beurt, en de ontvanger bevestigt ze samen met één lijstje (block ACK): tot 64 tegelijk, bij wifi 6 tot 256.", "A sender usually tries about 7 times; after that it gives up and a higher layer has to solve it. Newer wifi sends many packets back to back in one turn, and the receiver confirms them together with one list (block ACK): up to 64 at once, with wifi 6 up to 256."]
    },
    {
      kop: ["De verborgen buur", "The hidden neighbour"],
      tekst: ["Twee laptops in verschillende kamers horen allebei de router, maar niet elkaar. Allebei denken ze dat het stil is, en ze zenden tegelijk. Bij de router botsen hun golven. De oplossing: eerst vragen. De laptop stuurt een kort berichtje: mag ik zenden? De router antwoordt: ja, deze laptop zendt nu even. Dat antwoord hoort iedereen, ook de andere laptop, en die wacht.", "Two laptops in different rooms both hear the router, but not each other. Both think it is quiet, and they send at the same time. At the router their waves collide. The solution: ask first. The laptop sends a short message: may I send? The router answers: yes, this laptop is sending for a moment. Everyone hears that answer, including the other laptop, and that one waits."],
      bouwer: ["Dit heet het verborgen-stationprobleem (hidden node). De vraag heet RTS (request to send), het antwoord CTS (clear to send). In elk berichtje staat hoe lang het gesprek gaat duren, zodat iedereen weet hoe lang hij stil moet zijn.", "This is called the hidden node problem. The question is called RTS (request to send), the answer CTS (clear to send). Every message says how long the exchange will take, so everyone knows how long to stay quiet."],
      maker: ["Die duur onthoudt elk apparaat in een teller: zolang die loopt, geldt het kanaal als bezet, ook als het stil lijkt. Vragen kost zelf ook tijd, dus een apparaat doet het alleen bij grote pakketjes, boven een ingestelde grens.", "Every device remembers that duration in a counter: as long as it runs, the channel counts as busy, even if it seems quiet. Asking also costs time itself, so a device only does it for large packets, above a set limit."]
    },
    {
      kop: ["Wifi 6: meer tegelijk", "Wifi 6: more at once"],
      tekst: ["Met veel apparaten gaat veel tijd op aan wachten. Wifi 6 doet het daarom anders: de router deelt het kanaal op in smalle stukjes en bedient meerdere apparaten tegelijk, elk op een eigen stukje. De router is dan een soort dirigent: hij zegt wie wanneer en op welk stukje mag zenden. Zo hoeft een slimme lamp niet een heel kanaal te bezetten voor een paar bytes.", "With many devices a lot of time goes into waiting. That is why wifi 6 does it differently: the router splits the channel into narrow pieces and serves several devices at once, each on its own piece. The router is then a kind of conductor: it says who may send when and on which piece. That way a smart lamp does not have to occupy a whole channel for a few bytes."],
      bouwer: ["Dit heet OFDMA. Een kanaal van 20 megahertz kan in hooguit 9 stukjes worden verdeeld. De router stuurt een startsein (trigger), en daarop zenden de apparaten tegelijk terug, elk op zijn eigen stukje.", "This is called OFDMA. A 20 megahertz channel can be divided into at most 9 pieces. The router sends a start signal (trigger), and on that the devices send back at the same time, each on its own piece."],
      maker: ["Daarnaast kan een router met meerdere antennes naar meerdere apparaten tegelijk zenden, elk in een andere richting (MU-MIMO). Wifi 7 kan bovendien 2,4, 5 en 6 GHz tegelijk gebruiken voor één verbinding (multi-link). Zo wordt wifi minder een rij voor één loket en meer een loket met veel balies.", "On top of that a router with several antennas can send to several devices at once, each in a different direction (MU-MIMO). Wifi 7 can also use 2.4, 5 and 6 GHz at the same time for one connection (multi-link). That way wifi becomes less a queue for one counter and more an office with many counters."]
    },
    {
      kop: ["Veel kleine stukjes in één beurt", "Many small pieces in one turn"],
      tekst: ["Elke keer dat een apparaat mag zenden, gaat er eerst tijd op aan wachten, luisteren en een kopje met gegevens. Bij een klein pakketje is dat bijna net zo lang als het pakketje zelf. Daarom plakt wifi veel pakketjes achter elkaar in één beurt. Zo betaal je de wachttijd maar één keer. Het is als boodschappen doen: je gaat één keer naar de winkel voor twintig dingen, en niet twintig keer voor één ding.", "Every time a device may transmit, time first goes on waiting, listening and a header with data. With a small packet that is almost as long as the packet itself. That is why wifi sticks many packets together in one turn. That way you pay the waiting time only once. It is like shopping: you go to the shop once for twenty things, not twenty times for one thing."],
      bouwer: ["De ontvanger stuurt aan het eind één bevestiging terug, met een lijstje welke stukjes goed aankwamen. Alleen wat mis ging, wordt opnieuw gestuurd. Zonder die truc zou snelle wifi nooit in de buurt komen van de beloofde snelheid, want het meeste van de tijd zou op wachten opgaan.", "At the end the receiver sends back one acknowledgement, with a list of which pieces arrived well. Only what went wrong is sent again. Without that trick fast wifi would never come close to the promised speed, because most of the time would go on waiting."],
      maker: ["Een beurt (TXOP, transmit opportunity) duurt hooguit enkele milliseconden. Zonder aggregatie haalt 802.11n vaak minder dan de helft van de nominale snelheid.", "A turn (TXOP, transmit opportunity) lasts a few milliseconds at most. Without aggregation 802.11n often reaches less than half its nominal speed."]
    }
  ],
  proef: {
    w: "beurt",
    kop: ["Proefje: zend om de beurt", "Try it: take your turn"],
    tekst: ["Zet de stappen in de goede volgorde, van luisteren tot de bevestiging.", "Put the steps in the right order, from listening to the confirmation."],
    opdracht: ["Zet alle vijf de stappen goed.", "Put all five steps right."]
  },
  vragen: [
    {
      q: ["Waarom kan een wifi-zender een botsing niet zelf merken?", "Why can a wifi sender not notice a collision itself?"],
      opts: [
        ["Zijn eigen signaal is zo luid dat hij niets anders hoort", "Its own signal is so loud that it hears nothing else"],
        ["Botsingen maken in de lucht helemaal geen geluid", "Collisions in the air make no sound at all"],
        ["De router verbergt botsingen voor de zender", "The router hides collisions from the sender"],
        ["Wifi-golven kunnen nooit met elkaar botsen", "Wifi waves can never collide with each other"]
      ],
      a: 0,
      why: ["Daarom vraagt wifi om een bevestiging, en voorkomt het botsingen in plaats van ze te merken.", "That is why wifi asks for a confirmation, and prevents collisions instead of noticing them."]
    },
    {
      q: ["Drie apparaten wachten tot het stil is. Hoe bepalen ze wie eerst mag?", "Three devices wait until it is quiet. How do they decide who goes first?"],
      opts: [
        ["Elk telt een willekeurig aantal tijdvakjes af", "Each counts down a random number of slots"],
        ["De router wijst ze altijd om de beurt aan, van links naar rechts", "The router always points to them in turn, from left to right"],
        ["Het nieuwste apparaat gaat altijd voor de andere apparaten", "The newest device always goes before the other devices"],
        ["Ze zenden allemaal tegelijk en hopen op het beste", "They all send at the same time and hope for the best"]
      ],
      a: 0,
      why: ["Omdat de getallen willekeurig zijn, beginnen ze bijna nooit tegelijk.", "Because the numbers are random, they hardly ever start at the same time."]
    },
    {
      q: ["Waarom helpt de vraag mag ik zenden? bij een verborgen buur?", "Why does the question may I send? help with a hidden neighbour?"],
      opts: [
        ["Iedereen hoort het antwoord van de router, ook die buur", "Everyone hears the router’s answer, that neighbour too"],
        ["De vraag maakt het signaal van de laptop veel sterker", "The question makes the laptop’s signal much stronger"],
        ["De buur zet dan zijn eigen wifi helemaal uit", "The neighbour then switches off its own wifi completely"],
        ["De router zendt daarna op een heel ander kanaal", "The router then sends on a completely different channel"]
      ],
      a: 0,
      why: ["De router zit in het midden en wordt door allebei gehoord.", "The router is in the middle and is heard by both."]
    },
    {
      q: ["Waarom is de pauze voor een bevestiging korter dan elke andere wachttijd?", "Why is the pause before a confirmation shorter than any other waiting time?"],
      opts: [
        ["Zo komt niemand ertussen", "So nobody gets in between"],
        ["Bevestigingen zijn groter dan pakketjes", "Confirmations are bigger than packets"],
        ["Zo kost een bevestiging geen stroom", "That way a confirmation costs no power"],
        ["Omdat de ontvanger haast heeft", "Because the receiver is in a hurry"]
      ],
      a: 0,
      why: ["De bevestiging gaat altijd voor, dus de zender weet snel of het gelukt is.", "The confirmation always goes first, so the sender quickly knows whether it worked."]
    }
  ],
  kern: [
    ["Wifi luistert eerst, want een zender kan een botsing zelf niet horen.", "Wifi listens first, because a sender cannot hear a collision itself."],
    ["Wie eerst klaar is met het aftellen van een willekeurig aantal tijdvakjes, mag zenden.", "Whoever first finishes counting down a random number of time slots may send."],
    ["Elk pakketje krijgt meteen een bevestiging; blijft die uit, dan probeert de zender het opnieuw.", "Every packet gets a confirmation straight away; if it does not come, the sender tries again."]
  ]
});
