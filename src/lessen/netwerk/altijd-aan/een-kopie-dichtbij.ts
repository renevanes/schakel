import { les } from '../../les.ts';

export default les({
  slug: "net-een-kopie-dichtbij",
  titel: ["Een kopie dichtbij", "A copy close by"],
  doel: ["Ontdek waarom een filmpje uit Amerika toch snel start: er staat een kopie bij je in de buurt.", "Discover why a video from America still starts quickly: there is a copy near you."],
  leer: ["Een filmpje van een server in Amerika moet elke keer de oceaan over. Daarom zetten grote diensten kopieën van populaire dingen in kleine datacenters dicht bij de mensen. Dat is sneller, en de zeekabels raken minder vol. Wat voor iedereen hetzelfde is, kan een kopie krijgen; wat persoonlijk is of steeds verandert, komt van de bron.", "A video from a server in America has to cross the ocean every time. That is why big services put copies of popular things in small data centres close to people. That is faster, and the sea cables get less full. What is the same for everyone can get a copy; what is personal or keeps changing comes from the source."],
  kaarten: [
    {
      kop: ["Ver weg is traag", "Far away is slow"],
      tekst: ["Licht in glas doet over 6000 kilometer naar New York 30 milliseconden, heen en terug 60. Voor één vraag is dat weinig, maar een pagina stelt tientallen vragen, vaak na elkaar. Een snellere verbinding helpt daar niet tegen, want het licht zelf gaat niet harder. De enige oplossing is de weg korter maken. Vergelijk het met brood: je haalt het bij de bakker om de hoek, niet bij de fabriek.", "Light in glass takes 30 milliseconds over 6000 kilometres to New York, 60 there and back. For one question that is little, but a page asks dozens of questions, often one after another. A faster connection does not help against that, because light itself does not go faster. The only solution is to make the way shorter. Compare it with bread: you get it from the baker around the corner, not from the factory."],
      bouwer: ["Elke vraag wacht op het antwoord van de vorige. Tien keer heen en terug naar Amerika is al meer dan een halve seconde.", "Every question waits for the answer to the previous one. Ten times there and back to America is already more than half a second."],
      maker: ["Die wachttijd heet de vertraging (latency). Een snellere kabel helpt niet: het licht gaat al zo snel als het kan. Alleen dichterbij helpt.", "That waiting time is called latency. A faster cable does not help: the light already goes as fast as it can. Only closer helps."]
    },
    {
      kop: ["Kopieën in de buurt", "Copies nearby"],
      tekst: ["Een film, het logo van een website of een populaire video is voor iedereen hetzelfde. Die zet je in kleine datacenters in elke grote stad. Vraagt iemand in Utrecht erom, dan komt hij uit Amsterdam in plaats van uit Amerika. Zo’n net van kleine datacenters met kopieën heet een CDN. Je merkt er niets van, behalve dat het filmpje meteen begint in plaats van na een paar tellen.", "A film, the logo of a website or a popular video is the same for everyone. You put those in small data centres in every big city. If someone in Utrecht asks for it, it comes from Amsterdam instead of America. Such a network of small data centres with copies is called a CDN. You notice nothing, except that the video starts at once instead of after a few seconds."],
      bouwer: ["Zo’n net van kopieën heet een CDN (content delivery network). Streamingdiensten zetten soms zelfs kasten met films bij je internetprovider neer.", "Such a network of copies is called a CDN (content delivery network). Streaming services sometimes even put cabinets of films at your internet provider."],
      maker: ["De eerste vraag haalt het bestand bij de bron; daarna bewaart de kopie het een tijd. Zo’n tijdelijke voorraad heet een cache.", "The first question fetches the file from the source; after that the copy keeps it for a while. Such a temporary store is called a cache."]
    },
    {
      kop: ["Niet alles kan", "Not everything can be copied"],
      tekst: ["Je banksaldo, een bericht dat je nu typt of je eigen mailbox zijn voor iedereen anders en veranderen steeds. Een oude kopie zou hier fout zijn. Die vragen gaan dus helemaal naar de bron. Je zou schrikken als je bank het bedrag van gisteren liet zien. Wel komt de rest van zo’n pagina, zoals de knoppen en de tekeningen, vaak gewoon van dichtbij. Zo is het toch vlot.", "Your bank balance, a message you are typing now or your own mailbox are different for everyone and keep changing. An old copy would be wrong here. So those questions go all the way to the source. You would get a fright if your bank showed yesterday’s amount. But the rest of such a page, like the buttons and the pictures, often does come from close by. That way it is still quick."],
      bouwer: ["Een website zegt bij elk bestand hoe lang een kopie mag blijven staan: een logo een jaar, een nieuwsbericht een minuut. Die houdbaarheid heet de TTL.", "A website says for every file how long a copy may stay: a logo a year, a news item a minute. That shelf life is called the TTL."],
      maker: ["Bij een nieuwe versie moet de oude kopie op tijd weg. Programmeurs grappen dat dat een van de twee moeilijkste dingen in hun vak is, naast dingen een goede naam geven.", "With a new version the old copy has to go in time. Programmers joke that this is one of the two hardest things in their trade, next to giving things a good name."]
    },
    {
      kop: ["Minder over de zee", "Less over the sea"],
      tekst: ["Doordat populaire dingen dichtbij staan, hoeft niet iedereen ze apart over de zeekabel te halen. Eén keer overhalen, duizend keer dichtbij uitdelen. Dat scheelt verkeer en stroom. Op een avond waarop iedereen dezelfde serie kijkt, zou het zonder die kopieën vastlopen. Sommige diensten zetten de nieuwe aflevering daarom ’s nachts al klaar, vlak bij de mensen die hem gaan kijken.", "Because popular things are close by, not everyone has to fetch them separately over the sea cable. Fetch once, hand out a thousand times nearby. That saves traffic and power. On an evening when everyone watches the same series, it would jam without those copies. Some services therefore put the new episode in place during the night, close to the people who will watch it."],
      bouwer: ["Bij een grote wedstrijd of een nieuwe serie zou het internet anders vastlopen. De kopieën vangen de drukte op. De eigen server hoeft het bestand dan maar één keer per plek te versturen.", "At a big match or a new series the internet would otherwise jam. The copies absorb the rush. The original server then has to send the file only once per location."],
      maker: ["Ook rekenwerk komt dichterbij: kleine AI-modellen draaien steeds vaker op je eigen telefoon, zodat er niets heen en weer hoeft.", "Computing is moving closer too: small AI models run more and more often on your own phone, so nothing has to go back and forth."]
    },
    {
      kop: ["Reken het na: twintig vragen", "Work it out: twenty requests"],
      tekst: ["Een pagina stelt twintig vragen na elkaar. Naar Amerika kost elke vraag heen en terug 60 milliseconden: samen 1,2 seconde. Uit een datacenter in je eigen land kost elke vraag zo’n 5 milliseconden: samen een tiende seconde. Dezelfde pagina, twaalf keer zo snel. De server hoefde daar niet sneller voor te worden, en jouw verbinding ook niet. Alleen de afstand veranderde.", "A page makes twenty requests one after another. To America each request costs 60 milliseconds there and back: 1.2 seconds in total. From a data centre in your own country each request takes about 5 milliseconds: a tenth of a second in total. The same page, twelve times as fast. Neither the server nor your connection had to get faster for that. Only the distance changed."],
      bouwer: ["Een kopie heeft een houdbaarheidsdatum. Daarna vraagt het kleine datacenter bij de bron of er iets nieuws is.", "A copy has a use-by date. After that the small data centre asks the source whether there is anything new."],
      maker: ["Die houdbaarheid staat in het antwoord van de bron (Cache-Control: max-age). Verandert er toch iets, dan kan de bron de kopieën overal laten weggooien (purge).", "That use-by date is in the source’s answer (Cache-Control: max-age). If something does change, the source can have the copies thrown away everywhere (purge)."]
    },
    {
      kop: ["De weg naar de dichtstbijzijnde", "The way to the nearest one"],
      tekst: ["Hoe weet je computer welke kopie het dichtst bij is? Er zijn twee trucs. Bij de eerste geeft het telefoonboek van internet iedereen een ander nummer, afhankelijk van waar de vraag vandaan komt. Bij de tweede hebben alle kopieën hetzelfde nummer, en brengt het netwerk je vanzelf naar de dichtstbijzijnde. Is er ergens een storing, dan stuurt hij je naar de volgende die nog werkt.", "How does your computer know which copy is nearest? There are two tricks. With the first, the internet’s phone book gives everyone a different number, depending on where the question comes from. With the second, all copies have the same number, and the network takes you to the nearest one by itself. If there is a fault somewhere, it sends you to the next one that still works."],
      bouwer: ["Die tweede truc werkt doordat routers altijd de kortste weg kiezen. Zeggen twintig plekken in de wereld: dit nummer woont bij mij, dan komt elk pakketje vanzelf bij de plek die het dichtst bij is. Valt een plek uit, dan stopt die met roepen en gaan de pakketjes naar de volgende. Zo werken ook de wortelservers.", "That second trick works because routers always choose the shortest way. If twenty places in the world say: this number lives with me, each packet automatically reaches the place closest to it. If a place fails, it stops announcing and the packets go to the next one. That is also how the root servers work."],
      maker: ["De eerste methode is DNS-gebaseerde sturing (GeoDNS), op basis van het adres van de opzoekserver of de EDNS Client Subnet-optie. De tweede is anycast: hetzelfde prefix wordt via BGP (Border Gateway Protocol) vanaf veel locaties aangekondigd. De dertien wortelservernamen draaien samen op ruim 1900 anycast-instanties.", "The first method is DNS-based steering (GeoDNS), based on the address of the lookup server or the EDNS Client Subnet option. The second is anycast: the same prefix is announced via BGP (Border Gateway Protocol) from many locations. The thirteen root server names together run on over 1,900 anycast instances."]
    },
    {
      kop: ["Een kopie die verouderd is", "A copy that is out of date"],
      tekst: ["Een kopie dichtbij is snel, maar wat als het origineel verandert? Een webwinkel past een prijs aan, maar de kopie in Amsterdam toont nog de oude. Daarom krijgt elke kopie een houdbaarheid mee, zoals een uur. Daarna vraagt de kopie het origineel of er iets nieuws is. Met kort bewaren klopt de kopie dus vaker, en met lang bewaren gaat het sneller. Per soort informatie kies je wat het zwaarst telt.", "A copy nearby is fast, but what if the original changes? A web shop changes a price, but the copy in Amsterdam still shows the old one. That is why every copy gets a shelf life, such as an hour. After that the copy asks the original whether there is anything new. So a copy kept briefly is right more often, and a copy kept long is faster. For each kind of information you choose what matters most."],
      bouwer: ["Moet iets meteen weg, zoals een fout op de voorpagina, dan stuurt de site een bericht naar alle kopieën tegelijk: gooi deze pagina weg. Binnen een paar seconden halen ze allemaal de nieuwe. Veel sites geven bestanden daarom een nieuwe naam bij elke wijziging. Dan kan de oude kopie gewoon blijven liggen, want niemand vraagt er nog om.", "If something has to go immediately, such as a mistake on the front page, the site sends a message to all copies at once: throw this page away. Within a few seconds they all fetch the new one. That is why many sites give files a new name with every change. Then the old copy can just stay, because nobody asks for it any more."],
      maker: ["Het CDN (content delivery network) volgt de Cache-Control-kop: max-age en s-maxage bepalen de houdbaarheid, stale-while-revalidate laat een verouderde kopie kort uitdelen terwijl de nieuwe wordt opgehaald. Een purge-API wist objecten wereldwijd. Bestandsnamen met een hash (cache busting) maken invalidatie overbodig.", "The CDN (content delivery network) follows the Cache-Control header: max-age and s-maxage set the shelf life, stale-while-revalidate briefly serves an outdated copy while the new one is fetched. A purge API erases objects worldwide. File names with a hash (cache busting) make invalidation unnecessary."]
    }
  ],
  proef: {
    w: "dichtbij",
    kop: ["Dichtbij of van de bron?", "Close by or from the source?"],
    tekst: ["Kies bij elk ding of het uit een kopie in de buurt kan komen, of van de bron moet komen.", "For each thing, choose whether it can come from a copy nearby, or has to come from the source."],
    opdracht: ["Sorteer alle zes goed.", "Sort all six correctly."]
  },
  vragen: [
    {
      q: ["Waarom staat een populaire video in een datacenter bij jou in de buurt?", "Why is a popular video in a data centre near you?"],
      opts: [
        ["Hij start sneller en de zeekabel blijft vrijer", "It starts faster and the sea cable stays freer"],
        ["Video’s mogen de grens niet over", "Videos may not cross the border"],
        ["Zo is hij beter beveiligd", "That way it is better protected"],
        ["Grote datacenters kunnen geen video’s bewaren", "Big data centres cannot store videos"]
      ],
      a: 0,
      why: ["Eén keer overhalen, vaak dichtbij uitdelen.", "Fetch once, hand out often nearby."]
    },
    {
      q: ["Welk ding kan niet uit een kopie dichtbij komen?", "Which thing cannot come from a copy nearby?"],
      opts: [
        ["Je banksaldo van dit moment", "Your bank balance right now"],
        ["Het logo van een website", "The logo of a website"],
        ["Een populaire film", "A popular film"],
        ["Een plaatje op een nieuwssite", "A picture on a news site"]
      ],
      a: 0,
      why: ["Het is persoonlijk en verandert steeds.", "It is personal and keeps changing."]
    },
    {
      q: ["Waarom helpt een snellere kabel niet tegen de wachttijd naar Amerika?", "Why does a faster cable not help against the waiting time to America?"],
      opts: [
        ["Het licht gaat al zo snel als het kan", "The light already goes as fast as it can"],
        ["Kabels naar Amerika zijn altijd vol", "Cables to America are always full"],
        ["Amerika heeft trage servers", "America has slow servers"],
        ["Licht wordt moe onderweg", "Light gets tired on the way"]
      ],
      a: 0,
      why: ["Alleen dichterbij helpt.", "Only closer helps."]
    }
  ],
  kern: [
    ["Ver weg is traag, ook met het snelste licht.", "Far away is slow, even with the fastest light."],
    ["Populaire dingen staan als kopie dicht bij de mensen.", "Popular things sit as copies close to people."],
    ["Wat persoonlijk is of steeds verandert, komt van de bron.", "What is personal or keeps changing comes from the source."]
  ]
});
