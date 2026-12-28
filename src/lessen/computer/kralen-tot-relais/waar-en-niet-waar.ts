import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-waar-en-niet-waar",
  titel: ["Rekenen met waar en niet waar", "Calculating with true and false"],
  doel: ["Ontdek hoe een wiskundige rekende met waar en niet waar, en hoe iemand bijna honderd jaar later zag dat schakelaars dat kunnen.", "Discover how a mathematician calculated with true and false, and how someone almost a hundred years later saw that switches can do it."],
  leer: ["Met EN, OF en NIET kun je redeneren als een som. Twee schakelaars achter elkaar zijn EN, naast elkaar zijn ze OF. Daarom kan een schakeling beslissen en rekenen.", "With AND, OR and NOT you can reason like a sum. Two switches in a row are AND, side by side they are OR. That is why a circuit can decide and calculate."],
  kaarten: [
    {
      kop: ["Denken als een som", "Thinking as a sum"],
      tekst: ["In 1854 schreef de Engelse wiskundige George Boole een boek over de wetten van het denken. Zijn idee: een uitspraak is waar of niet waar, en je kunt uitspraken combineren met EN, OF en NIET. Daar kun je mee rekenen, net als met getallen. Boole had nauwelijks een opleiding gehad: zijn vader was schoenmaker en hij leerde zichzelf talen en wiskunde. Dat zijn regels ooit een machine zouden aansturen, heeft hij nooit geweten.", "In 1854 the English mathematician George Boole wrote a book on the laws of thought. His idea: a statement is true or false, and you can combine statements with AND, OR and NOT. You can calculate with that, just as with numbers. Boole had hardly had any schooling: his father was a shoemaker and he taught himself languages and mathematics. That his rules would one day drive a machine, he never knew."],
      bouwer: ["Dit heet Boole-algebra. Waar schrijf je als 1 en niet waar als 0. EN is dan een soort keer: 1 · 1 = 1, en alles met een 0 erin geeft 0.", "This is called Boolean algebra. You write true as 1 and false as 0. AND is then a kind of times: 1 · 1 = 1, and anything with a 0 in it gives 0."],
      maker: ["Boole-algebra heeft twee waarden en de bewerkingen ∧ (EN), ∨ (OF) en ¬ (NIET). Er gelden rekenregels zoals x · x = x en de wetten van De Morgan: ¬(A · B) = ¬A + ¬B. Met die regels vereenvoudig je ook nu nog schakelingen.", "Boolean algebra has two values and the operations ∧ (AND), ∨ (OR) and ¬ (NOT). Rules hold such as x · x = x and De Morgan’s laws: ¬(A · B) = ¬A + ¬B. With those rules you still simplify circuits today."]
    },
    {
      kop: ["EN, OF en NIET in gewone zinnen", "AND, OR and NOT in ordinary sentences"],
      tekst: ["Je mag naar buiten als het droog is EN je huiswerk af is. Dat is alleen waar als beide waar zijn. Je krijgt een ijsje als het warm is OF als je jarig bent. Dat is waar als een van de twee waar is, of allebei. NIET draait om: als het NIET regent, laat je de paraplu thuis. Let op bij OF: in gewone taal bedoel je vaak het een of het ander, zoals koffie of thee. Bij Boole mag allebei ook.", "You may go outside if it is dry AND your homework is done. That is only true if both are true. You get an ice cream if it is warm OR if it is your birthday. That is true if one of the two is true, or both. NOT flips it: if it does NOT rain, you leave the umbrella at home. Watch out with OR: in everyday language you often mean one or the other, such as coffee or tea. With Boole both is allowed too."],
      bouwer: ["Zo’n regel schrijf je als waarheidstabel: alle combinaties van A en B onder elkaar, met de uitkomst ernaast. EN (AND) geeft alleen bij 1 en 1 een 1, OF (OR) alleen bij 0 en 0 een 0.", "You write such a rule as a truth table: all combinations of A and B below each other, with the result next to them. AND gives a 1 only for 1 and 1, OR gives a 0 only for 0 and 0."],
      maker: ["Met twee ingangen zijn er 2⁴ = 16 mogelijke tabellen. EN, OF, ANDERS (XOR) en hun omgekeerden zijn er zes van. Met alleen NEN (NAND) kun je ze allemaal maken; daarom heet NEN universeel.", "With two inputs there are 2⁴ = 16 possible tables. AND, OR, XOR and their inverses are six of them. With only NAND you can make them all; that is why NAND is called universal."]
    },
    {
      kop: ["Honderd jaar alleen op papier", "A hundred years only on paper"],
      tekst: ["Lange tijd was Boole-algebra iets voor wiskundigen en filosofen. Intussen kwamen er telefooncentrales vol relais: schakelaars die door een magneetje worden omgezet. Die verbonden gesprekken, maar niemand ontwierp ze met de regels van Boole. Het ging met proberen en ervaring. Zo’n centrale was een zaal vol klikkende kasten. Werd er iets toegevoegd, dan was het maar hopen dat de rest bleef werken, want niemand kon het echt narekenen.", "For a long time Boolean algebra was something for mathematicians and philosophers. Meanwhile telephone exchanges full of relays appeared: switches flipped by a small magnet. They connected calls, but nobody designed them with Boole’s rules. It was done by trial and experience. Such an exchange was a hall full of clicking cabinets. If something was added, you could only hope the rest kept working, because nobody could really check it by calculation."],
      bouwer: ["Een relais is een schakelaar met een elektromagneet: stroom door de spoel trekt het contact dicht. Zo bedient de ene stroomkring de andere, net als bij jouw stroomdeurtje (transistor), alleen langzamer en met een klik.", "A relay is a switch with an electromagnet: current through the coil pulls the contact closed. That way one circuit controls another, just like your valve (transistor), only slower and with a click."],
      maker: ["Automatische centrales gebruikten kiezers en relais om een nummer te volgen, cijfer voor cijfer. Een relais schakelt in enkele milliseconden; een transistor in een chip in een paar nanoseconden, een miljoen keer sneller.", "Automatic exchanges used selectors and relays to follow a number, digit by digit. A relay switches in a few milliseconds; a transistor in a chip in a few nanoseconds, a million times faster."]
    },
    {
      kop: ["Schakelaars kunnen redeneren", "Switches can reason"],
      tekst: ["In 1937 schreef de Amerikaanse student Claude Shannon iets dat alles veranderde. Hij zag dat twee schakelaars achter elkaar precies EN zijn: het lampje brandt alleen als beide dicht zijn. Twee schakelaars naast elkaar zijn OF. Dus elke regel van Boole kun je bouwen met schakelaars. Vanaf dat moment hoefde je een schakeling niet meer uit te proberen: je kon hem op papier uitrekenen en zelfs korter maken.", "In 1937 the American student Claude Shannon wrote something that changed everything. He saw that two switches in a row are exactly AND: the light only shines when both are closed. Two switches side by side are OR. So you can build any rule of Boole with switches. From that moment you no longer had to try out a circuit: you could work it out on paper and even make it shorter."],
      bouwer: ["Shannon schreef dit in zijn afstudeerstuk aan de universiteit MIT. Andersom werkt het ook: met de rekenregels van Boole maak je een schakeling eenvoudiger, met minder relais, voordat je hem bouwt.", "Shannon wrote this in his master’s thesis at MIT. It also works the other way round: with Boole’s rules you make a circuit simpler, with fewer relays, before you build it."],
      maker: ["In serie is EN en parallel is OF; een contact dat dicht is als de spoel uit is, geeft NIET. Shannon liet ook zien hoe je met relais binair optelt. Het is een van de basisideeën achter elk chipontwerp.", "Series is AND and parallel is OR; a contact that is closed when the coil is off gives NOT. Shannon also showed how to add in binary with relays. It is one of the basic ideas behind every chip design."]
    },
    {
      kop: ["Een optelling op de keukentafel", "An addition on the kitchen table"],
      tekst: ["In hetzelfde jaar nam George Stibitz, die bij een telefoonbedrijf werkte, een paar relais mee naar huis. Op zijn keukentafel bouwde hij er een schakeling mee die twee binaire cijfers optelde, met lampjes als uitkomst. Het werd een rekenmachine van relais die op afstand via de telefoonlijn werkte. Hij noemde het Model K, naar het Engelse woord voor keuken. Zo komen grote dingen soms gewoon uit wat restjes en een vrije avond.", "In the same year George Stibitz, who worked for a telephone company, took a few relays home. On his kitchen table he built a circuit with them that added two binary digits, with lights as the result. It grew into a relay calculator that worked remotely over the telephone line. It was called the Model K, after the word kitchen. That is how big things sometimes simply come from a few leftovers and a free evening."],
      bouwer: ["Zijn schakeling was een halve opteller (half adder): de som is ANDERS (XOR), de overdracht is EN (AND). Hij noemde hem het Model K, naar de keuken. In 1940 rekende zijn machine een som uit die iemand via een telefoonlijn intikte.", "His circuit was a half adder: the sum is XOR, the carry is AND. He called it the Model K, after the kitchen. In 1940 his machine worked out a sum that someone typed in over a telephone line."],
      maker: ["Stibitz’ Complex Number Calculator rekende met complexe getallen in een code waarin elk cijfer als vier bits stond. De demonstratie in 1940 was een vroeg voorbeeld van rekenen op afstand: een terminal hier, de rekenmachine honderden kilometers verderop.", "Stibitz’s Complex Number Calculator worked with complex numbers in a code where every digit was stored as four bits. The 1940 demonstration was an early example of remote computing: a terminal here, the calculator hundreds of kilometres away."]
    },
    {
      kop: ["Jouw poortwachters zijn dat idee", "Your gatekeepers are that idea"],
      tekst: ["De poortwachters (logische poorten) op je prikbord doen wat Shannon beschreef, alleen met stroomdeurtjes in plaats van relais. In een 74HC08 zitten vier EN-poorten. Elke chip in je telefoon bestaat uit miljarden van zulke poortjes, ontworpen met de rekenregels van Boole. Zet er twee achter elkaar en je hebt al een keuze met drie voorwaarden. Van Boole naar jouw prikbord is dus maar een kleine stap, ook al zit er bijna tweehonderd jaar tussen.", "The gatekeepers (logic gates) on your board do what Shannon described, only with valves instead of relays. A 74HC08 holds four AND gates. Every chip in your phone consists of billions of such little gates, designed with Boole’s rules. Put two in a row and you already have a choice with three conditions. So from Boole to your breadboard is only a small step, even though almost two hundred years lie in between."],
      bouwer: ["In een 74HC08 · vier EN-poorten (AND) staan transistors in serie en parallel, precies zoals Shannon schakelaars tekende. Een computerprogramma zet nu een regel als A EN (B OF C) automatisch om in poorten.", "In a 74HC08 · four AND gates, transistors sit in series and in parallel, exactly the way Shannon drew switches. A computer program now automatically turns a rule like A AND (B OR C) into gates."],
      maker: ["In CMOS staan in een NEN-poort de nMOS-transistors in serie en de pMOS-transistors parallel: twee keer de schakelregel van Shannon, de ene het omgekeerde van de andere. Ontwerpsoftware zet formules van Boole vanzelf om in zulke poorten en hun verbindingen.", "In CMOS a NAND gate has its nMOS transistors in series and its pMOS transistors in parallel: Shannon’s switching rule twice, one the inverse of the other. Design software automatically turns Boolean formulas into such gates and their connections."]
    },
    {
      kop: ["Zoeken met EN, OF en NIET", "Searching with AND, OR and NOT"],
      tekst: ["Boole gebruik je zonder het te weten als je iets zoekt. Zoek je in een bibliotheek naar boeken over honden EN katten, dan krijg je alleen boeken over allebei. Met honden OF katten krijg je er veel meer. En met honden NIET katten krijg je alleen boeken over honden waar geen katten in voorkomen. Een zoekmachine doet van binnen precies zulke sommen met waar en niet waar.", "You use Boole without knowing it when you search for something. If you search a library for books about dogs AND cats, you only get books about both. With dogs OR cats you get many more. And with dogs NOT cats you only get books about dogs in which cats do not appear. A search engine does exactly such sums with true and false inside."],
      bouwer: ["Een zoeksysteem houdt per woord een lijst bij met de nummers van de documenten waarin het staat. Voor honden EN katten neemt het de nummers die in beide lijsten staan; voor OF voegt het de lijsten samen; voor NIET haalt het de nummers van de tweede lijst eraf. Dat is Booles algebra, toegepast op lijsten in plaats van op één waar of niet waar.", "A search system keeps a list per word of the numbers of the documents it appears in. For dogs AND cats it takes the numbers that are in both lists; for OR it merges the lists; for NOT it removes the numbers of the second list. That is Boole’s algebra, applied to lists instead of to a single true or false."],
      maker: ["Een inverted index koppelt elke term aan een gesorteerde postinglijst. AND is een doorsnede, OR een vereniging en AND NOT een verschil, elk in lineaire tijd door twee gesorteerde lijsten tegelijk te doorlopen. Bibliotheekcatalogi en juridische databanken gebruiken Booleaanse zoekvragen nog expliciet; webzoekmachines rangschikken daarna op relevantie.", "An inverted index links each term to a sorted posting list. AND is an intersection, OR a union and AND NOT a difference, each in linear time by walking through two sorted lists together. Library catalogues and legal databases still use Boolean queries explicitly; web search engines then order by relevance."]
    }
  ],
  proef: {
    w: "boole",
    kop: ["Achter elkaar of naast elkaar", "In a row or side by side"],
    tekst: ["Kies of de twee schakelaars achter elkaar of naast elkaar zitten, en zet ze open en dicht. De tabel vult zich met wat het lampje doet.", "Choose whether the two switches are in a row or side by side, and open and close them. The table fills with what the light does."],
    opdracht: ["Vul beide tabellen helemaal, zodat je EN en OF ziet.", "Fill both tables completely, so you see AND and OR."]
  },
  vragen: [
    {
      q: ["Wanneer is de uitspraak A EN B waar?", "When is the statement A AND B true?"],
      opts: [
        ["Alleen als A en B allebei waar zijn", "Only when A and B are both true"],
        ["Als een van de twee waar is", "When one of the two is true"],
        ["Als geen van beide waar is", "When neither is true"],
        ["Altijd", "Always"]
      ],
      a: 0,
      why: ["Bij EN moeten beide kloppen. Bij OF is één genoeg.", "With AND both must hold. With OR one is enough."]
    },
    {
      q: ["Wat zag Shannon aan twee schakelaars achter elkaar?", "What did Shannon see in two switches in a row?"],
      opts: [
        ["Het lampje brandt alleen als beide dicht zijn: dat is EN", "The light only shines when both are closed: that is AND"],
        ["Het lampje brandt als een van de twee dicht is", "The light shines when one of the two is closed"],
        ["Het lampje brandt nooit", "The light never shines"],
        ["De schakelaars worden warm", "The switches get warm"]
      ],
      a: 0,
      why: ["De stroom moet door allebei. Daarom gedragen schakelaars in serie zich als EN en naast elkaar als OF.", "The current has to go through both. That is why switches in series behave like AND and side by side like OR."]
    },
    {
      q: ["Waarom was het idee van Shannon zo belangrijk?", "Why was Shannon’s idea so important?"],
      opts: [
        ["Elke regel in waar en niet waar kun je met schakelaars laten uitvoeren", "Any rule you write in true and false can be carried out by switches"],
        ["Schakelaars werden er goedkoper door, omdat je er minder nodig had", "It made switches cheaper, because you needed fewer of them"],
        ["Je had geen stroom meer nodig, want waar en niet waar zijn gewoon woorden", "You no longer needed current, because true and false are just words"],
        ["Telefoons konden er voortaan zonder draden mee werken", "Telephones could work without wires from then on"]
      ],
      a: 0,
      why: ["Vanaf toen kon je een schakeling ontwerpen met rekenregels in plaats van met proberen. Zo worden chips nog steeds ontworpen.", "From then on you could design a circuit with rules instead of by trial. That is still how chips are designed."]
    }
  ],
  kern: [
    ["Boole rekende met waar en niet waar, met EN, OF en NIET.", "Boole calculated with true and false, with AND, OR and NOT."],
    ["Twee schakelaars achter elkaar zijn EN, naast elkaar zijn ze OF.", "Two switches in a row are AND, side by side they are OR."],
    ["Daarom kun je elke regel van waar en niet waar bouwen met schakelaars.", "That is why you can build any rule of true and false with switches."]
  ],
  gebouwd: {
    slug: "het-geheime-slot",
    wat: ["Bij Het geheime slot bouwde je een EN-poort (AND): het slot gaat alleen open als beide knoppen goed staan. Dat is de regel van Boole, gebouwd zoals Shannon het zag.", "In The secret lock you built an AND gate: the lock only opens when both buttons are right. That is Boole’s rule, built the way Shannon saw it."]
  }
});
