import { les } from '../../les.ts';

export default les({
  slug: "idee-de-kortste-route",
  titel: ["De kortste route", "The shortest route"],
  doel: ["Ontdek hoe je navigatie de snelste weg vindt zonder alle routes te proberen.", "Discover how your navigation finds the fastest way without trying every route."],
  leer: ["Een kaart is voor een computer een net van plaatsen en wegen; een slim algoritme breidt steeds de dichtstbijzijnde plek uit tot het doel bereikt is.", "For a computer a map is a net of places and roads; a clever algorithm keeps expanding the nearest place until the goal is reached."],
  kaarten: [
    {
      kop: ["Een kaart als net", "A map as a net"],
      tekst: ["Voor je navigatie is een kaart geen plaatje, maar een net: plaatsen (punten) met wegen ertussen, en bij elke weg hoe lang hij duurt. Zo’n net heet een graaf (graph). Hoe de weg precies kronkelt, doet er dan niet toe. Zo’n net past ook op andere dingen: vrienden die elkaar kennen, sporen tussen stations of pagina’s die naar elkaar wijzen. Wie een vraag als een net kan tekenen, is vaak al half klaar.", "For your navigation a map is not a picture but a net: places (points) with roads between them, and for each road how long it takes. Such a net is called a graph. How exactly the road winds does not matter then. Such a net fits other things too: friends who know each other, tracks between stations or pages that point to each other. If you can draw a question as a net, you are often already halfway there."],
      bouwer: ["Een graaf bestaat uit knopen (vertices) en verbindingen (edges). Een gewicht op een verbinding is bijvoorbeeld de reistijd.", "A graph consists of nodes (vertices) and connections (edges). A weight on a connection is, for example, the travel time."],
      maker: ["Een wegennet is een gewogen graaf G = (V, E) met w: E → ℝ≥0. Opgeslagen als buurlijst (adjacency list) kost het geheugen evenredig met |V| + |E|.", "A road network is a weighted graph G = (V, E) with w: E → ℝ≥0. Stored as an adjacency list it takes memory proportional to |V| + |E|."]
    },
    {
      kop: ["Alles proberen is te veel", "Trying everything is too much"],
      tekst: ["In een stad zijn er miljarden mogelijke routes van je huis naar school. Ze allemaal uitrekenen kost te veel tijd, zelfs voor een snelle computer. Elk kruispunt verdubbelt bijna het aantal mogelijkheden. Daarom heb je een slimmer plan nodig dan alles proberen. Het plan heet het algoritme van Dijkstra, naar de Nederlander die het bedacht, naar eigen zeggen in twintig minuten op een terras.", "In a city there are billions of possible routes from your home to school. Working them all out takes too much time, even for a fast computer. Every crossroads nearly doubles the number of possibilities. That is why you need a smarter plan than trying everything. The plan is called Dijkstra’s algorithm, after the Dutchman who thought of it, by his own account in twenty minutes at a café table."],
      bouwer: ["Het aantal paden groeit exponentieel met de grootte van de kaart. Alles proberen heet brute force. Dijkstra kijkt steeds eerst naar het dichtstbijzijnde kruispunt dat nog openstaat. Is dat afgehandeld, dan staat de kortste afstand daarheen vast.", "The number of paths grows exponentially with the size of the map. Trying everything is called brute force. Dijkstra always looks first at the nearest junction that is still open. Once that is handled, the shortest distance to it is fixed."],
      maker: ["Zelfs in een simpel rooster van n × n straten zijn er (2n)!/(n!)² kortste looppaden van hoek tot hoek; bij n = 20 al meer dan 10¹¹. Brute force schaalt dus niet.", "Even in a simple grid of n × n streets there are (2n)!/(n!)² shortest walking paths from corner to corner; for n = 20 already more than 10¹¹. So brute force does not scale."]
    },
    {
      kop: ["Steeds de dichtstbijzijnde", "Always the nearest"],
      tekst: ["Een slimmer plan: begin thuis. Kijk welke plek je het snelst kunt bereiken en schrijf de tijd op. Ga vanaf die plek verder en kijk of je andere plekken zo sneller bereikt. Ga steeds verder met de plek die het dichtstbij is. Zodra je de school pakt, weet je zeker dat dit de snelste weg is. Dit bedacht Edsger Dijkstra in 1956, in twintig minuten op een terras in Amsterdam.", "A cleverer plan: start at home. See which place you can reach fastest and write down the time. Go on from that place and see whether you reach other places faster that way. Always carry on with the place that is nearest. As soon as you pick the school, you know for sure this is the fastest way. Edsger Dijkstra thought this up in 1956, in twenty minutes on a café terrace in Amsterdam."],
      bouwer: ["Dijkstra houdt voor elke plek de beste tijd tot nu toe bij en kiest steeds de onbezochte plek met de laagste tijd. Hij werkt alleen als geen weg een negatieve lengte heeft.", "Dijkstra keeps the best time so far for every place and always picks the unvisited place with the lowest time. It only works if no road has a negative length."],
      maker: ["Met een prioriteitswachtrij kost Dijkstra O((|V| + |E|) log |V|). Routeplanners voegen daar voorbewerking aan toe, zoals contraction hierarchies, zodat een route door heel Europa in milliseconden gaat.", "With a priority queue Dijkstra costs O((|V| + |E|) log |V|). Route planners add preprocessing, such as contraction hierarchies, so a route across all of Europe takes milliseconds."]
    },
    {
      kop: ["Een omweg kan sneller zijn", "A detour can be faster"],
      tekst: ["De kortste route op de kaart is niet altijd de snelste. Een weg door het park kan sneller zijn dan de rechte weg met stoplichten. Daarom rekent je navigatie met tijden, en past hij ze aan als er een file staat. Je kunt er ook iets anders voor invullen, zoals geld of brandstof. Het plan blijft gelijk, alleen het getal bij elke weg betekent iets anders. Zo kiest dezelfde app een andere route voor de fiets.", "The shortest route on the map is not always the fastest. A road through the park can be quicker than the straight road with traffic lights. That is why your navigation calculates with times, and adjusts them when there is a traffic jam. You can fill in something else too, such as money or fuel. The plan stays the same, only the number on each road means something different. That is how the same app picks a different route for a bicycle."],
      bouwer: ["Het gewicht kan tijd, afstand of brandstof zijn. Navigatie werkt de gewichten bij met live verkeersgegevens.", "The weight can be time, distance or fuel. Navigation updates the weights with live traffic data."],
      maker: ["A* (A-ster) is Dijkstra met een schatting van de resterende afstand, zoals hemelsbreed. Zolang die schatting nooit te hoog is, vindt A* nog steeds de beste route, maar bekijkt hij veel minder plekken.", "A* (A-star) is Dijkstra with an estimate of the remaining distance, such as straight-line. As long as that estimate is never too high, A* still finds the best route but looks at far fewer places."]
    },
    {
      kop: ["Reken het na: van huis naar school", "Work it out: from home to school"],
      tekst: ["Van huis naar de bakker is 4 minuten, naar het park 2. Van het park naar de bakker 1, van het park naar school 7, van de bakker naar school 3. Het dichtst bij is het park: 2. Via het park is de bakker 2 + 1 = 3, sneller dan 4. Dan school via de bakker: 3 + 3 = 6, sneller dan via het park met 9. De snelste weg is huis, park, bakker, school: 6 minuten.", "From home to the bakery is 4 minutes, to the park 2. From the park to the bakery 1, from the park to school 7, from the bakery to school 3. The closest is the park: 2. Via the park the bakery is 2 + 1 = 3, faster than 4. Then school via the bakery: 3 + 3 = 6, faster than via the park at 9. The fastest route is home, park, bakery, school: 6 minutes."],
      bouwer: ["De rechte weg naar de bakker was niet de snelste. Door steeds de dichtstbijzijnde plek eerst te bekijken, vind je dat zonder alle routes te proberen.", "The direct road to the bakery was not the fastest. By always looking at the closest place first, you find that out without trying every route."],
      maker: ["Dit is het algoritme van Dijkstra (1956). Navigatie gebruikt een snellere variant, A*, die alvast een schatting meeneemt van hoe ver het doel nog is, zodat hij minder plekken de verkeerde kant op bekijkt.", "This is Dijkstra’s algorithm (1956). Navigation uses a faster variant, A*, which also takes an estimate of how far the goal still is, so it looks at fewer places in the wrong direction."]
    },
    {
      kop: ["Zoeken in de goede richting", "Searching in the right direction"],
      tekst: ["Steeds de dichtstbijzijnde plek nemen werkt, maar het zoekt in alle richtingen tegelijk, ook de verkeerde kant op. Een navigatie kan slimmer: hij weet waar je heen wilt. Bij elke plek telt hij de tijd tot nu toe op bij een schatting van hoe ver het doel nog is, in een rechte lijn. Plekken die de goede kant op liggen komen zo eerst aan de beurt.", "Always taking the nearest place works, but it searches in all directions at once, including the wrong way. A navigation app can be smarter: it knows where you want to go. For each place it adds the time so far to an estimate of how far the goal still is, in a straight line. Places in the right direction get their turn first."],
      bouwer: ["De schatting mag nooit te hoog zijn. Een rechte lijn is altijd korter dan of even lang als de echte weg, dus die schatting is veilig. Dan vindt deze manier nog steeds de echt kortste route, maar bekijkt hij veel minder plekken. Deze verbetering heet A-ster (A*). Ook spellen gebruiken haar, om figuren om muren heen te laten lopen.", "The estimate must never be too high. A straight line is always shorter than or as long as the real road, so that estimate is safe. Then this method still finds the truly shortest route, but it looks at far fewer places. This improvement is called A-star (A*). Games use it too, to let characters walk around walls."],
      maker: ["Dijkstra (1959) kiest steeds de knoop met de kleinste g(n), de afstand vanaf de start. A* (Hart, Nilsson en Raphael, 1968) kiest de kleinste f(n) = g(n) + h(n), met h een schatting van de restafstand. Is h toelaatbaar (nooit hoger dan de echte restafstand), dan is het gevonden pad optimaal. Met h = 0 is A* precies Dijkstra; hoe beter h, hoe minder knopen er worden uitgebreid.", "Dijkstra (1959) always picks the node with the smallest g(n), the distance from the start. A* (Hart, Nilsson and Raphael, 1968) picks the smallest f(n) = g(n) + h(n), with h an estimate of the remaining distance. If h is admissible (never higher than the real remaining distance), the path found is optimal. With h = 0, A* is exactly Dijkstra; the better h, the fewer nodes are expanded."]
    }
  ],
  proef: {
    w: "route",
    kop: ["Proefje: vind de snelste weg", "Try it: find the fastest way"],
    tekst: ["Tik steeds op de volgende plek om van Thuis naar School te gaan. Bij elke weg staat hoeveel minuten hij duurt.", "Keep tapping the next place to go from Home to School. Each road shows how many minutes it takes."],
    opdracht: ["Kom op School in zo weinig mogelijk minuten.", "Reach School in as few minutes as possible."]
  },
  vragen: [
    {
      q: ["Wat is een graaf voor een computer?", "What is a graph for a computer?"],
      opts: [
        ["Een net van punten met verbindingen ertussen", "A net of points with connections between them"],
        ["Een plaatje van een kaart, met alle straten erop", "A picture of a map, with all the streets on it"],
        ["Een lijst met adressen in de goede volgorde", "A list of addresses in the right order"],
        ["Een grafiek met lijnen die omhoog en omlaag gaan", "A chart with lines that go up and down"]
      ],
      a: 0,
      why: ["Plaatsen zijn punten, wegen zijn verbindingen met een lengte.", "Places are points, roads are connections with a length."]
    },
    {
      q: ["Waarom probeert je navigatie niet alle routes?", "Why does your navigation not try every route?"],
      opts: [
        ["Er zijn er veel te veel", "There are far too many"],
        ["Dat mag niet", "That is not allowed"],
        ["Hij kent maar één route", "It only knows one route"],
        ["Routes veranderen nooit", "Routes never change"]
      ],
      a: 0,
      why: ["Ook een snelle computer is dan veel te lang bezig.", "Even a fast computer would take far too long."]
    },
    {
      q: ["Met welke plek gaat het plan van Dijkstra steeds verder?", "Which place does Dijkstra’s plan always carry on with?"],
      opts: [
        ["De plek die het dichtstbij is", "The place that is nearest"],
        ["De plek die het verst weg is", "The place that is furthest"],
        ["Een willekeurige plek", "A random place"],
        ["De plek met de meeste wegen", "The place with the most roads"]
      ],
      a: 0,
      why: ["Zo weet je zeker dat je elke plek via de snelste weg bereikt.", "That way you know for sure you reach each place by the fastest way."]
    }
  ],
  kern: [
    ["Voor een computer is een kaart een net van plaatsen en wegen: een graaf.", "For a computer a map is a net of places and roads: a graph."],
    ["Alle routes proberen kost te veel tijd, ook voor een snelle computer.", "Trying every route takes too much time, even for a fast computer."],
    ["Het plan van Dijkstra gaat steeds verder met de plek die het dichtstbij is.", "Dijkstra’s plan always carries on with the place that is nearest."]
  ]
});
