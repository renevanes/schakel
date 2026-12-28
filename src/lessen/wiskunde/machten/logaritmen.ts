import { les } from '../../les.ts';

export default les({
  slug: "wis-logaritmen",
  titel: ["Logaritmen in gewone woorden", "Logarithms in plain words"],
  doel: ["Ontdek wat een logaritme is, waarom hij telt hoeveel cijfers of bits een getal heeft, en waarom een logaritmische schaal handig is.", "Discover what a logarithm is, why it counts how many digits or bits a number has, and why a logarithmic scale is useful."],
  leer: ["Een logaritme stelt de vraag andersom: hoe vaak moet je vermenigvuldigen om een getal te krijgen? De logaritme van 1000 is 3, omdat 10 × 10 × 10 = 1000. Op een logaritmische schaal is elke stap tien keer zoveel.", "A logarithm asks the question the other way round: how often do you have to multiply to get a number? The logarithm of 1000 is 3, because 10 × 10 × 10 = 1000. On a logarithmic scale every step is ten times as much."],
  kaarten: [
    {
      kop: ["De vraag andersom", "The question the other way round"],
      tekst: ["Bij een macht weet je hoe vaak je vermenigvuldigt en zoek je de uitkomst: 10³ = 1000. Bij een logaritme ken je de uitkomst en zoek je hoe vaak: hoe vaak moet je 10 met zichzelf vermenigvuldigen om 1000 te krijgen? Drie keer. De logaritme van 1000 is dus 3. Je kunt het ook met andere getallen doen. Hoe vaak moet je 2 met zichzelf vermenigvuldigen om 8 te krijgen? Ook drie keer, want 2 × 2 × 2 = 8. Je zegt er dus altijd bij met welk getal je vermenigvuldigt.", "With a power you know how often you multiply and look for the answer: 10³ = 1000. With a logarithm you know the answer and look for how often: how often do you have to multiply 10 by itself to get 1000? Three times. So the logarithm of 1000 is 3. You can do it with other numbers too. How often do you have to multiply 2 by itself to get 8? Also three times, because 2 × 2 × 2 = 8. So you always say which number you are multiplying."],
      bouwer: ["Je schrijft het als log₁₀(1000) = 3. Het kleine getal onder log heet het grondtal: het getal dat je steeds vermenigvuldigt.", "You write it as log₁₀(1000) = 3. The small number under log is called the base: the number you keep multiplying."],
      maker: ["Met grondtal 10 heet het de gewone logaritme: op een rekenmachine de knop log. Er is ook de natuurlijke logaritme met grondtal e, ongeveer 2,718: de knop ln. Die komt vanzelf uit groei die steeds doorgaat, zoals rente op rente.", "With base 10 it is called the common logarithm: the log key on a calculator. There is also the natural logarithm with base e, about 2.718: the ln key. It comes naturally out of growth that keeps going, like interest on interest."]
    },
    {
      kop: ["Cijfers tellen", "Counting digits"],
      tekst: ["Een handige manier om een logaritme te zien: tel de nullen. De logaritme van 100 is 2, van een miljoen 6 en van een miljard 9. Een getal met 7 cijfers heeft een logaritme tussen 6 en 7. De logaritme zegt dus ongeveer hoe lang een getal is. Daardoor worden enorme getallen klein en handzaam. Het verschil tussen duizend en een miljard is niet voor te stellen, maar hun logaritmen zijn gewoon 3 en 9. Wordt een getal tien keer zo groot, dan komt er bij de logaritme maar 1 bij.", "A handy way to see a logarithm: count the zeros. The logarithm of 100 is 2, of a million 6 and of a billion 9. A number with 7 digits has a logarithm between 6 and 7. So the logarithm says roughly how long a number is. This makes enormous numbers small and manageable. You cannot picture the difference between a thousand and a billion, but their logarithms are simply 3 and 9. If a number becomes ten times as big, the logarithm only goes up by 1."],
      bouwer: ["Met grondtal 2 telt de logaritme bits. De logaritme met grondtal 2 van 256 is 8: je hebt 8 bits nodig om 256 getallen te maken. Van een miljoen is hij bijna 20.", "With base 2 the logarithm counts bits. The logarithm with base 2 of 256 is 8: you need 8 bits to make 256 numbers. For a million it is almost 20."],
      maker: ["Tussen grondtallen reken je om met een vast getal: de logaritme met grondtal 2 is ongeveer 3,32 keer die met grondtal 10. Daarom geven 3 cijfers erbij ongeveer 10 bits erbij.", "You convert between bases with a fixed number: the logarithm with base 2 is about 3.32 times the one with base 10. That is why 3 extra digits give about 10 extra bits."]
    },
    {
      kop: ["Halveren tot je er bent", "Halving until you get there"],
      tekst: ["Zoek je een naam in een gesorteerde lijst van een miljoen namen, dan kijk je steeds in het midden en streep je de helft weg. Na zo’n 20 keer halveren heb je hem. Dat getal 20 is de logaritme met grondtal 2 van een miljoen. Het is het slimme zoeken uit Slim zoeken: raad het getal. Kijk hoe snel dat gaat: na één keer heb je nog 500 000 namen over, na twee keer 250 000, na tien keer nog maar zo’n duizend. Naam voor naam zoeken had een miljoen stappen kunnen kosten.", "If you look for a name in a sorted list of a million names, you keep looking in the middle and crossing out half. After about 20 halvings you have it. That number 20 is the logarithm with base 2 of a million. It is the clever searching from Clever searching: guess the number. See how fast that goes: after one step you have 500,000 names left, after two 250,000, after ten only about a thousand. Searching name by name could have taken a million steps."],
      bouwer: ["Twee keer zoveel namen kost maar één stap meer. Daarom kan een zoekmachine of een database razendsnel zoeken, ook in miljarden regels.", "Twice as many names costs only one step more. That is why a search engine or a database can search lightning fast, even in billions of rows."],
      maker: ["In O-notatie heet dit O(log n). Het groeit zo langzaam dat het verschil tussen duizend en een miljard regels maar 20 stappen is: van zo’n 10 naar zo’n 30.", "In big-O notation this is called O(log n). It grows so slowly that the difference between a thousand and a billion rows is only 20 steps: from about 10 to about 30."]
    },
    {
      kop: ["Een schaal in stappen van tien", "A scale in steps of ten"],
      tekst: ["Soms lopen metingen van heel klein tot heel groot. Dan zet je ze op een logaritmische schaal: elke streep is tien keer zoveel als de vorige. Zo passen 1, 10, 100 en 1000 netjes naast elkaar op één as, met even grote stappen. Op een gewone schaal lukt dat niet. Teken je 1000 daar 10 centimeter ver, dan staat 1 op een tiende millimeter van de nul, en 1 en 10 plakken bijna aan elkaar. Op de logaritmische schaal krijgt het kleine evenveel plaats als het grote.", "Sometimes measurements run from very small to very large. Then you put them on a logarithmic scale: every mark is ten times as much as the one before. That way 1, 10, 100 and 1000 fit neatly side by side on one axis, with equal steps. On an ordinary scale that does not work. If you draw 1000 at 10 centimetres, then 1 is a tenth of a millimetre from zero, and 1 and 10 almost stick together. On the logarithmic scale the small gets as much room as the large."],
      bouwer: ["Op zo’n schaal wordt exponentiële groei een rechte lijn. De wet van Moore wordt daarom bijna altijd getekend met een logaritmische as: dan zie je een rechte lijn in plaats van een muur.", "On such a scale exponential growth becomes a straight line. Moore’s law is therefore almost always drawn with a logarithmic axis: then you see a straight line instead of a wall."],
      maker: ["Ook schaalwetten in AI teken je zo: zet het rekenwerk en de fout allebei op een logaritmische as, en de punten vallen op een rechte lijn.", "Scaling laws in AI are drawn this way too: put the computing and the error both on a logarithmic axis, and the points fall on a straight line."]
    },
    {
      kop: ["Decibel: een logaritme voor je oren", "Decibels: a logarithm for your ears"],
      tekst: ["Je oren horen het zachtste geritsel en een opstijgend vliegtuig, een verschil van zo’n duizend miljard keer zoveel energie. Daarom meet je geluid in decibel: elke 10 decibel erbij is tien keer zoveel energie. Wat dat betekent voor je gehoor, staat in de les Decibel en je gehoor. Fluisteren is zo’n 30 decibel, gewoon praten zo’n 60. Je gehoor doet het zelf ook ongeveer zo: tien keer zoveel energie klinkt maar ongeveer twee keer zo hard.", "Your ears hear the softest rustle and a plane taking off, a difference of about a thousand billion times as much energy. That is why you measure sound in decibels: every 10 decibels more is ten times as much energy. What that means for your hearing is in the lesson Decibels and your hearing. Whispering is about 30 decibels, normal talking about 60. Your hearing itself works roughly this way too: ten times as much energy only sounds about twice as loud."],
      bouwer: ["60 decibel is dus niet twee keer 30 decibel, maar 1000 keer zoveel energie: drie stappen van tien. De formule: decibel = 10 × log₁₀(energie gedeeld door de zachtste hoorbare energie). Twee gelijke bromfietsen samen zijn dus maar 3 decibel meer dan één.", "So 60 decibels is not twice 30 decibels, but 1000 times as much energy: three steps of ten. The formula: decibels = 10 × log₁₀(energy divided by the softest audible energy). So two equal mopeds together are only 3 decibels more than one."],
      maker: ["Een decibel is 10 maal de logaritme met grondtal 10 van een verhouding van vermogens. 3 decibel erbij is ongeveer twee keer zoveel, omdat die logaritme van 2 ongeveer 0,3 is.", "A decibel is 10 times the logarithm with base 10 of a ratio of powers. 3 decibels more is about twice as much, because that logarithm of 2 is about 0.3."]
    },
    {
      kop: ["Aardbevingen meten", "Measuring earthquakes"],
      tekst: ["Een lichte aardbeving voel je amper, een zware verwoest een stad. Het verschil in energie is enorm. Daarom meten we de kracht met een getal dat in stappen werkt: elke stap omhoog betekent ongeveer 32 keer zoveel energie. Een beving van 6 is dus niet anderhalf keer zo zwaar als een van 4, maar zo’n duizend keer. Hetzelfde idee zit dus achter geluid, aardbevingen en zoeken in een lijst: gelijke stappen op papier zijn steeds een keer zoveel in het echt.", "A light earthquake you barely feel, a heavy one destroys a city. The difference in energy is huge. That is why we measure the strength with a number that works in steps: every step up means about 32 times as much energy. So a quake of 6 is not one and a half times as strong as one of 4, but about a thousand times. So the same idea is behind sound, earthquakes and searching a list: equal steps on paper are each time a multiplication in reality."],
      bouwer: ["Dat getal heet de magnitude. Het is een logaritme: twee stappen omhoog is 32 × 32, ongeveer 1000 keer zoveel energie. Daarom kan een schaal van 1 tot 9 bevingen beschrijven die in energie meer dan een miljard keer verschillen.", "That number is called the magnitude. It is a logarithm: two steps up is 32 × 32, about 1000 times as much energy. That is why a scale from 1 to 9 can describe quakes that differ more than a billion times in energy."],
      maker: ["De momentmagnitude is Mw = ⅔ · log₁₀(M₀) − 6,07, met M₀ het seismisch moment in newtonmeter. De vrijgekomen energie schaalt ongeveer met 10^(1,5 · Mw), dus één stap is 10^1,5 ≈ 31,6 keer zoveel. De oudere schaal van Richter liep bij zware bevingen vast; de momentmagnitude niet.", "The moment magnitude is Mw = ⅔ · log₁₀(M₀) − 6.07, with M₀ the seismic moment in newton metres. The released energy scales roughly with 10^(1.5 · Mw), so one step is 10^1.5 ≈ 31.6 times as much. The older Richter scale saturated for heavy quakes; the moment magnitude does not."]
    },
    {
      kop: ["Keer wordt plus", "Times becomes plus"],
      tekst: ["Logaritmen hebben een handige eigenschap: keer wordt plus. Wil je 100 keer 1000 uitrekenen, dan tel je de logaritmen op: 2 plus 3 is 5, en 10⁵ is 100 000. Vroeger rekenden ingenieurs zo. Ze hadden een rekenlat met twee schuivende stokjes met een logaritmische schaal: door de afstanden op te tellen, vermenigvuldigden ze. Met een liniaal kun je het nadoen voor plus: leg twee stukken van 2 en 3 centimeter achter elkaar en je leest 5 af.", "Logarithms have a handy property: times becomes plus. If you want to work out 100 times 1000, you add the logarithms: 2 plus 3 is 5, and 10⁵ is 100,000. Engineers used to calculate like this. They had a slide rule with two sliding sticks with a logarithmic scale: by adding the distances, they multiplied. You can copy it with a ruler for plus: lay two pieces of 2 and 3 centimetres end to end and you read off 5."],
      bouwer: ["De regel is log(a × b) = log a + log b. Delen wordt aftrekken en een macht wordt keer: log(aⁿ) = n · log a. Met een tabel van logaritmen kon iedereen grote getallen vermenigvuldigen door alleen op te tellen.", "The rule is log(a × b) = log a + log b. Dividing becomes subtracting and a power becomes times: log(aⁿ) = n · log a. With a table of logarithms anyone could multiply big numbers by only adding."],
      maker: ["John Napier publiceerde in 1614 de eerste logaritmetabellen; Henry Briggs maakte er grondtal 10 van. De rekenlat bleef tot de jaren zeventig het rekenhulpmiddel van ingenieurs, ook bij de Apollo-vluchten. In computers leeft het idee voort: kansen worden als logaritmen opgeteld om te voorkomen dat een product van heel kleine getallen op nul uitkomt.", "John Napier published the first tables of logarithms in 1614; Henry Briggs turned them into base 10. The slide rule remained the engineer’s calculating tool until the seventies, also on the Apollo flights. In computers the idea lives on: probabilities are added as logarithms to prevent a product of very small numbers from coming out as zero."]
    }
  ],
  proef: {
    w: "wisLogaritme",
    kop: ["Hoe vaak?", "How often?"],
    tekst: ["Bij elke ronde staat een vraag over vermenigvuldigen of halveren. Kies hoe vaak het moet: dat is de logaritme.", "In each round there is a question about multiplying or halving. Choose how often it has to happen: that is the logarithm."],
    opdracht: ["Beantwoord alle vier de rondes goed.", "Answer all four rounds correctly."]
  },
  vragen: [
    {
      q: ["Wat is de logaritme van 10 000, met grondtal 10?", "What is the logarithm of 10,000, with base 10?"],
      opts: [["4", "4"], ["5", "5"], ["40", "40"], ["1000", "1000"]],
      a: 0,
      why: ["10 × 10 × 10 × 10 = 10 000: vier keer vermenigvuldigen.", "10 × 10 × 10 × 10 = 10,000: multiplying four times."]
    },
    {
      q: ["Je zoekt in een gesorteerde lijst en halveert bij elke stap. De lijst wordt twee keer zo lang. Hoeveel stappen kost zoeken dan extra?", "You search a sorted list and halve it at every step. The list becomes twice as long. How many extra steps does searching then take?"],
      opts: [["Geen enkele", "None at all"], ["Eén stap", "One step"], ["Tien stappen", "Ten steps"], ["Twee keer zoveel", "Twice as many"]],
      a: 1,
      why: ["Eén keer halveren brengt de lange lijst terug tot de oude lengte. Daarna gaat het zoeken net als eerst.", "Halving once brings the long list back to the old length. After that the search goes just as before."]
    },
    {
      q: ["Welke zinnen over een logaritmische schaal kloppen?", "Which sentences about a logarithmic scale are true?"],
      opts: [
        ["Elke streep is tien keer zoveel als de vorige", "Every mark is ten times as much as the one before"],
        ["Exponentiële groei wordt er een rechte lijn", "Exponential growth becomes a straight line on it"],
        ["De as begint altijd bij nul", "The axis always starts at zero"],
        ["Elke streep is tien meer dan de vorige", "Every mark is ten more than the one before"]
      ],
      a: [0, 1],
      why: ["Op een logaritmische schaal zijn de stappen keer tien, niet plus tien. Nul kan er niet eens op: de logaritme van nul bestaat niet.", "On a logarithmic scale the steps are times ten, not plus ten. Zero cannot even go on it: the logarithm of zero does not exist."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een logaritme zegt hoe vaak je moet vermenigvuldigen om een getal te krijgen: de logaritme van 1000 is 3.", "A logarithm says how often you have to multiply to get a number: the logarithm of 1000 is 3."],
    ["Met grondtal 2 telt een logaritme bits en halveringen: voor een miljoen is dat bijna 20.", "With base 2 a logarithm counts bits and halvings: for a million that is almost 20."],
    ["Op een logaritmische schaal is elke stap tien keer zoveel, en wordt exponentiële groei een rechte lijn.", "On a logarithmic scale every step is ten times as much, and exponential growth becomes a straight line."]
  ]
});
