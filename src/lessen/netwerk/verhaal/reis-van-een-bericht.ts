import { les } from '../../les.ts';

export default les({
  slug: "verhaal-netwerk-reis-van-een-bericht",
  titel: ["De reis van een bericht", "The journey of a message"],
  doel: ["Ontdek hoe een bericht in pakketjes over het internet reist en aan de andere kant weer heel wordt.", "Discover how a message travels across the internet in packets and becomes whole again at the other end."],
  leer: ["Een bericht wordt bits, de bits gaan in pakketjes met een adres, en routers sturen elk pakketje een stukje verder tot het aankomt.", "A message becomes bits, the bits go into packets with an address, and routers pass each packet a bit further until it arrives."],
  kaarten: [
    {
      kop: ["Alles wordt bits", "Everything becomes bits"],
      tekst: ["Een appje, een e-mail, een foto of een filmpje is voor een computer een rij enen en nullen. Om dat naar een ander te sturen, gaan die bits één voor één over een draad, als licht door een glasvezel of als radiogolf door de lucht. Aan de andere kant maakt een computer er weer letters, kleuren of geluid van. De draad weet dus niet wat hij vervoert: voor hem is een liefdesbrief hetzelfde als een boodschappenlijst.", "A text, an email, a photo or a video is a row of ones and zeros to a computer. To send it to someone else, those bits go one by one over a wire, as light through a glass fibre or as radio waves through the air. At the other end a computer turns them back into letters, colours or sound. So the wire does not know what it is carrying: to it a love letter is the same as a shopping list."],
      bouwer: ["Over een netwerkkabel is een 1 een hogere spanning en een 0 een lagere. In glasvezel is het licht aan of uit, bij wifi verandert de radiogolf. Afspraken over hoe snel je de bits stuurt, zorgen dat de ontvanger ze op tijd leest.", "Over a network cable a 1 is a higher voltage and a 0 a lower one. In glass fibre the light is on or off, with wifi the radio wave changes. Agreements on how fast you send the bits make sure the receiver reads them in time."],
      maker: ["Snelle verbindingen zetten meer bits in één signaalstap, bijvoorbeeld door vier spanningsniveaus of door fase en sterkte van een radiogolf te combineren. Een glasvezel haalt zo vele gigabits per seconde, over tientallen kilometers.", "Fast connections put more bits into one signal step, for example by using four voltage levels or by combining the phase and strength of a radio wave. A glass fibre reaches many gigabits per second that way, over tens of kilometres."]
    },
    {
      kop: ["Pakketjes met een adres", "Packets with an address"],
      tekst: ["Een groot bericht gaat niet in één keer. Het wordt in kleine pakketjes geknipt. Op elk pakketje staat, net als op een envelop, het adres van de ontvanger en een nummer, zodat het aan de andere kant weer in de goede volgorde komt. Vergelijk het met een verhuizing in dozen: niet alles past in één auto, maar met genummerde dozen staat het aan het eind weer goed. Een foto van je telefoon wordt zo al snel duizenden pakketjes.", "A big message does not go in one go. It is cut into small packets. On every packet, just like on an envelope, is the address of the receiver and a number, so it ends up in the right order again at the other end. Compare it with moving house in boxes: not everything fits in one car, but with numbered boxes it all ends up right again. A photo from your phone soon becomes thousands of packets."],
      bouwer: ["Een pakketje is een stukje data met een kop ervoor: het IP-adres van de afzender en de ontvanger, en een volgnummer. Gaat er een pakketje verloren, dan vraagt de ontvanger alleen dat ene opnieuw op. Zo hoeft niet het hele bericht opnieuw.", "A packet is a piece of data with a header in front: the IP address of the sender and receiver, and a sequence number. If a packet gets lost, the receiver asks again for just that one. That way the whole message does not have to be sent again."],
      maker: ["Een IP-pakketje is meestal hooguit 1500 bytes. TCP nummert de bytes, bevestigt wat aankwam en stuurt verloren stukken opnieuw. Doordat pakketjes los reizen, kunnen ze verschillende wegen nemen en in een andere volgorde aankomen.", "An IP packet is usually at most 1500 bytes. TCP numbers the bytes, confirms what arrived and resends lost pieces. Because packets travel separately, they can take different routes and arrive in a different order."]
    },
    {
      kop: ["Routers wijzen de weg", "Routers show the way"],
      tekst: ["Het internet is geen draad van jou naar de ander, maar een groot net van verbindingen. Op elk kruispunt staat een router. Die kijkt naar het adres op een pakketje en stuurt het een stukje in de goede richting. Geen enkele router kent de hele route. Dat hoeft ook niet, net zoals een verkeersbord alleen de volgende afslag wijst. Zo kan het net blijven groeien zonder dat er iemand de baas over is.", "The internet is not a wire from you to the other person, but a big net of connections. At every crossing there is a router. It looks at the address on a packet and sends it a bit further in the right direction. No single router knows the whole route. It does not have to, just as a road sign only points to the next turn. That way the network can keep growing without anyone being in charge of it."],
      bouwer: ["Een router heeft een tabel met welke kant elk soort adres op moet. Een pakketje gaat zo van router naar router, vaak tien tot twintig stappen, tot het bij de ontvanger is. Valt een verbinding uit, dan kiezen de routers een andere weg.", "A router has a table of which way each kind of address must go. A packet goes from router to router like that, often ten to twenty steps, until it reaches the receiver. If a connection fails, the routers choose another route."],
      maker: ["Routers wisselen routes uit met protocollen zoals BGP tussen netwerken van providers. Elke router kijkt alleen naar de volgende stap. Met traceroute zie je de routers onderweg en hoe lang elke stap duurt.", "Routers exchange routes with protocols like BGP between providers’ networks. Every router only looks at the next step. With traceroute you see the routers on the way and how long each step takes."]
    },
    {
      kop: ["Een voorbeeld: een foto naar oma", "An example: a photo to grandma"],
      tekst: ["Je stuurt een foto van 3 megabyte. Die wordt geknipt in zo’n tweeduizend pakketjes van elk ongeveer 1500 tekens. Ze gaan via je wifi naar je router, dan het internet op, en via tien tot twintig routers naar de computer van de app. Daar worden ze weer op volgorde gelegd, en gaat de foto verder naar de telefoon van je oma. Alles in een paar seconden.", "You send a photo of 3 megabytes. It is cut into about two thousand packets of roughly 1500 characters each. They go through your wifi to your router, then onto the internet, and through ten to twenty routers to the app’s computer. There they are put back in order, and the photo goes on to your grandma’s phone. All in a few seconds."],
      bouwer: ["Reken maar na: 3 megabyte is 3 miljoen bytes, en gedeeld door 1500 zijn dat 2000 pakketjes. Een byte is acht bits, dus samen zijn het 24 miljoen bits. Kan je lijn 20 miljoen bits per seconde versturen, dan is de foto in ruim een seconde de deur uit.", "Work it out: 3 megabytes is 3 million bytes, and divided by 1500 that makes 2000 packets. A byte is eight bits, so together they are 24 million bits. If your line can send 20 million bits per second, the photo is out of the door in just over a second."],
      maker: ["Een pakketje over wifi of een netwerkkabel draagt hooguit ongeveer 1500 bytes. Daarvan gaan er 20 naar de kop met adressen en 20 naar de kop met het volgnummer. Er blijven dus 1460 bytes over voor de foto zelf. Daarom zijn het er geen 2000, maar 3 miljoen ÷ 1460, ofwel ongeveer 2055.", "A packet over wifi or a network cable carries at most about 1500 bytes. Of those, 20 go to the header with addresses and 20 to the header with the sequence number. That leaves 1460 bytes for the photo itself. So it is not 2000 packets, but 3 million ÷ 1460, or about 2055."]
    },
    {
      kop: ["Als er een pakketje kwijtraakt", "When a packet gets lost"],
      tekst: ["Soms raakt een pakketje kwijt, bijvoorbeeld als een router het te druk heeft. Dat is geen ramp. De ontvanger merkt dat er een nummer ontbreekt en vraagt het opnieuw. Bij een videogesprek wacht je er niet op: dan hapert het beeld even, maar het gesprek loopt door. Het hangt er dus van af wat belangrijker is: dat alles klopt, of dat het op tijd komt. Bij een brief is dat het eerste, bij praten het tweede.", "Sometimes a packet gets lost, for example when a router is too busy. That is no disaster. The receiver notices a number is missing and asks for it again. In a video call you do not wait for it: the picture stutters for a moment, but the call carries on. So it depends on what matters more: that everything is correct, or that it arrives in time. With a letter it is the first, with talking the second."],
      bouwer: ["Voor bestanden en webpagina’s moet alles aankomen; daar wordt elk ontbrekend pakketje opnieuw gestuurd. Voor live beeld en geluid is snelheid belangrijker dan volledigheid. Een gemist stukje wordt dan overgeslagen.", "For files and web pages everything has to arrive; every missing packet is sent again. For live video and sound, speed matters more than completeness. A missed piece is then skipped."],
      maker: ["TCP stuurt opnieuw en houdt de volgorde aan; UDP doet dat niet, en wordt gebruikt voor bellen, games en video. Nieuwere verbindingen zoals QUIC bouwen hun eigen herstel bovenop UDP, zodat één kwijt pakketje niet alle andere ophoudt.", "TCP resends and keeps the order; UDP does not, and is used for calls, games and video. Newer connections such as QUIC build their own recovery on top of UDP, so one lost packet does not hold up all the others."]
    }
  ],
  proef: {
    w: "pv-bericht",
    kop: ["Een bericht op reis", "A message on its way"],
    tekst: ["Je stuurt een foto naar een vriend. Tik de stappen aan in de volgorde waarin ze gebeuren.", "You send a photo to a friend. Tap the steps in the order in which they happen."],
    opdracht: ["Zet alle vijf de stappen in de goede volgorde.", "Put all five steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom wordt een bericht in pakketjes geknipt?", "Why is a message cut into packets?"],
      opts: [
        ["Dan hoeft bij een fout alleen één pakketje opnieuw", "Then after a mistake only one packet has to be resent"],
        ["Dan is het bericht korter", "Then the message is shorter"],
        ["Dan kan niemand het lezen", "Then nobody can read it"],
        ["Omdat een draad maar één letter tegelijk kan sturen", "Because a wire can only send one letter at a time"]
      ],
      a: 0,
      why: ["Kleine pakketjes reizen los. Gaat er één mis, dan vraagt de ontvanger alleen dat ene opnieuw.", "Small packets travel separately. If one goes wrong, the receiver asks for just that one again."]
    },
    {
      q: ["Wat doet een router?", "What does a router do?"],
      opts: [
        ["Hij kijkt naar het adres en stuurt het pakketje verder", "It looks at the address and passes the packet on"],
        ["Hij maakt van een foto bits die over de draad kunnen", "It turns a photo into bits that can go over the wire"],
        ["Hij bewaart alle berichten tot de ontvanger thuis is", "It keeps all messages until the receiver is home"],
        ["Hij versleutelt je wachtwoord voordat het verder gaat", "It encrypts your password before it goes on"]
      ],
      a: 0,
      why: ["Een router is een wegwijzer op een kruispunt van het internet.", "A router is a signpost at a crossing of the internet."]
    },
    {
      q: ["Hoe komen de pakketjes weer in de goede volgorde?", "How do the packets get back in the right order?"],
      opts: [
        ["Elk pakketje heeft een nummer", "Every packet has a number"],
        ["Ze reizen altijd langs dezelfde weg", "They always travel along the same route"],
        ["De router zet ze op volgorde", "The router puts them in order"],
        ["Ze komen altijd tegelijk aan", "They always arrive at the same time"]
      ],
      a: 0,
      why: ["Pakketjes kunnen verschillende wegen nemen. Het nummer zegt de ontvanger waar elk stukje hoort.", "Packets can take different routes. The number tells the receiver where each piece belongs."]
    }
  ],
  kern: [
    ["Een bericht wordt een rij bits.", "A message becomes a row of bits."],
    ["De bits gaan in kleine pakketjes met een adres.", "The bits go into small packets with an address."],
    ["Routers sturen elk pakketje een stukje verder tot het aankomt.", "Routers send each packet a bit further until it arrives."]
  ]
});
