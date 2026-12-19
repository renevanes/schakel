import { les } from '../../les';

export default les({
  slug: "net-een-kopie-dichtbij",
  titel: ["Een kopie dichtbij", "A copy close by"],
  doel: ["Ontdek waarom een filmpje uit Amerika toch snel start: er staat een kopie bij je in de buurt.", "Discover why a video from America still starts quickly: there is a copy near you."],
  leer: ["Een filmpje van een server in Amerika moet elke keer de oceaan over. Daarom zetten grote diensten kopieën van populaire dingen in kleine datacenters dicht bij de mensen. Dat is sneller, en de zeekabels raken minder vol. Wat voor iedereen hetzelfde is, kan een kopie krijgen; wat persoonlijk is of steeds verandert, komt van de bron.", "A video from a server in America has to cross the ocean every time. That is why big services put copies of popular things in small data centres close to people. That is faster, and the sea cables get less full. What is the same for everyone can get a copy; what is personal or keeps changing comes from the source."],
  kaarten: [
    {
      kop: ["Ver weg is traag", "Far away is slow"],
      tekst: ["Licht in glas doet over 6000 kilometer naar New York 30 milliseconden, heen en terug 60. Voor één vraag is dat weinig, maar een pagina stelt tientallen vragen, vaak na elkaar.", "Light in glass takes 30 milliseconds over 6000 kilometres to New York, 60 there and back. For one question that is little, but a page asks dozens of questions, often one after another."],
      bouwer: ["Elke vraag wacht op het antwoord van de vorige. Tien keer heen en terug naar Amerika is al meer dan een halve seconde.", "Every question waits for the answer to the previous one. Ten times there and back to America is already more than half a second."],
      maker: ["Die wachttijd heet de vertraging (latency). Een snellere kabel helpt niet: het licht gaat al zo snel als het kan. Alleen dichterbij helpt.", "That waiting time is called latency. A faster cable does not help: the light already goes as fast as it can. Only closer helps."]
    },
    {
      kop: ["Kopieën in de buurt", "Copies nearby"],
      tekst: ["Een film, het logo van een website of een populaire video is voor iedereen hetzelfde. Die zet je in kleine datacenters in elke grote stad. Vraagt iemand in Utrecht erom, dan komt hij uit Amsterdam in plaats van uit Amerika. Zo’n net van kleine datacenters met kopieën heet een CDN.", "A film, the logo of a website or a popular video is the same for everyone. You put those in small data centres in every big city. If someone in Utrecht asks for it, it comes from Amsterdam instead of America. Such a network of small data centres with copies is called a CDN."],
      bouwer: ["Zo’n net van kopieën heet een CDN (content delivery network). Streamingdiensten zetten soms zelfs kasten met films bij je internetprovider neer.", "Such a network of copies is called a CDN (content delivery network). Streaming services sometimes even put cabinets of films at your internet provider."],
      maker: ["De eerste vraag haalt het bestand bij de bron; daarna bewaart de kopie het een tijd. Zo’n tijdelijke voorraad heet een cache.", "The first question fetches the file from the source; after that the copy keeps it for a while. Such a temporary store is called a cache."]
    },
    {
      kop: ["Niet alles kan", "Not everything can be copied"],
      tekst: ["Je banksaldo, een bericht dat je nu typt of je eigen mailbox zijn voor iedereen anders en veranderen steeds. Een oude kopie zou hier fout zijn. Die vragen gaan dus helemaal naar de bron.", "Your bank balance, a message you are typing now or your own mailbox are different for everyone and keep changing. An old copy would be wrong here. So those questions go all the way to the source."],
      bouwer: ["Een website zegt bij elk bestand hoe lang een kopie mag blijven staan: een logo een jaar, een nieuwsbericht een minuut.", "A website says for every file how long a copy may stay: a logo a year, a news item a minute."],
      maker: ["Bij een nieuwe versie moet de oude kopie op tijd weg. Programmeurs grappen dat dat een van de twee moeilijkste dingen in hun vak is, naast dingen een goede naam geven.", "With a new version the old copy has to go in time. Programmers joke that this is one of the two hardest things in their trade, next to giving things a good name."]
    },
    {
      kop: ["Minder over de zee", "Less over the sea"],
      tekst: ["Doordat populaire dingen dichtbij staan, hoeft niet iedereen ze apart over de zeekabel te halen. Eén keer overhalen, duizend keer dichtbij uitdelen. Dat scheelt verkeer en stroom.", "Because popular things are close by, not everyone has to fetch them separately over the sea cable. Fetch once, hand out a thousand times nearby. That saves traffic and power."],
      bouwer: ["Bij een grote wedstrijd of een nieuwe serie zou het internet anders vastlopen. De kopieën vangen de drukte op.", "At a big match or a new series the internet would otherwise jam. The copies absorb the rush."],
      maker: ["Ook rekenwerk komt dichterbij: kleine AI-modellen draaien steeds vaker op je eigen telefoon, zodat er niets heen en weer hoeft.", "Computing is moving closer too: small AI models run more and more often on your own phone, so nothing has to go back and forth."]
    },
    {
      kop: ["Reken het na: twintig vragen", "Work it out: twenty requests"],
      tekst: ["Een pagina stelt twintig vragen na elkaar. Naar Amerika kost elke vraag heen en terug 60 milliseconden: samen 1,2 seconde. Uit een datacenter in je eigen land kost elke vraag zo’n 5 milliseconden: samen een tiende seconde. Dezelfde pagina, twaalf keer zo snel.", "A page asks twenty requests one after another. To America each request costs 60 milliseconds there and back: 1.2 seconds in total. From a datacentre in your own country each request takes about 5 milliseconds: a tenth of a second in total. The same page, twelve times as fast."],
      bouwer: ["Een kopie heeft een houdbaarheidsdatum. Daarna vraagt het kleine datacenter bij de bron of er iets nieuws is.", "A copy has a use-by date. After that the small datacentre asks the source whether there is anything new."],
      maker: ["Die houdbaarheid staat in het antwoord van de bron (Cache-Control: max-age). Verandert er toch iets, dan kan de bron de kopieën overal laten weggooien (purge).", "That use-by date is in the source’s answer (Cache-Control: max-age). If something does change, the source can have the copies thrown away everywhere (purge)."]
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
