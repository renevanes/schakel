import { les } from '../../les.ts';

export default les({
  slug: "ai-maat-weghalen",
  titel: ["Gewichten weghalen", "Removing weights"],
  doel: ["Knip de zwakste gewichten uit een getraind netwerk en kijk hoeveel er weg kan.", "Cut the weakest weights out of a trained network and see how much can go."],
  leer: ["Veel gewichten in een getraind netwerk doen bijna niets. Haal je de kleinste weg en train je daarna kort verder, dan werkt het netwerk vaak nog net zo goed. Knip je te veel weg, dan komt het niet meer terug.", "Many weights in a trained network do almost nothing. If you remove the smallest and then train on briefly, the network often still works just as well. If you cut away too much, it does not come back."],
  kaarten: [
    {
      kop: ["Lijntjes die bijna niets doen", "Lines that do almost nothing"],
      tekst: ["Na het trainen zijn niet alle gewichten even belangrijk. Een gewicht van 9 bepaalt veel. Een gewicht van 0,2 verandert het antwoord nauwelijks. Een tuinman knipt takken weg die niets opleveren, zodat de boom zijn kracht goed gebruikt. Bij een netwerk heet dat ook snoeien. Je zet de kleinste gewichten op nul en laat ze op nul staan. Weghalen is hier dus verbeteren.", "After training not all weights are equally important. A weight of 9 decides a lot. A weight of 0.2 hardly changes the answer. A gardener cuts away branches that yield nothing, so that the tree uses its strength well. With a network that is called pruning too. You set the smallest weights to zero and keep them at zero. So here removing is improving."],
      bouwer: ["Wat levert het op? Een nul hoef je niet op te slaan en niet uit te rekenen. Het model wordt kleiner en soms sneller. Dat laatste lukt alleen als de chip nullen ook echt kan overslaan.", "What does it bring? You do not have to store a zero or calculate with it. The model gets smaller and sometimes faster. That last thing only works if the chip can really skip zeros."],
      maker: ["Grootte is een eenvoudige maat: sorteer op |w| en zet de onderste p procent op nul. Preciezer is kijken hoeveel het verlies zou stijgen, ongeveer ½·h·w² met h de tweede afgeleide (LeCun, Optimal Brain Damage, 1990).", "Magnitude is a simple measure: sort by |w| and set the lowest p percent to zero. More precise is looking at how much the loss would rise, about ½·h·w² with h the second derivative (LeCun, Optimal Brain Damage, 1990)."]
    },
    {
      kop: ["De helft eraf", "Cutting off half"],
      tekst: ["We namen een netwerk met zes neuronen dat uit water en licht voorspelt of een plant goed groeit. Het had 18 gewichten en alle 60 planten goed. Toen haalden we de kleinste negen weg: de helft. Meteen daarna waren er nog 53 goed. Daarna mocht het duizend stappen verder trainen, met de negen overgebleven gewichten. Het kwam weer op 60. De helft van de lijntjes was dus niet nodig. Je bestand wordt er wel kleiner van.", "We took a network with six neurons that predicts from water and light whether a plant grows well. It had 18 weights and got all 60 plants right. Then we removed the nine smallest: half of them. Right after that 53 were still right. Then it was allowed to train on for a thousand steps, with the nine remaining weights. It got back to 60. So half of the lines were not needed. Your file does get smaller."],
      bouwer: ["Dat verder trainen is de sleutel. De overgebleven gewichten nemen het werk van de weggehaalde over. Makers snoeien daarom liever in rondes: een beetje weg, weer trainen, weer een beetje weg.", "That further training is the key. The remaining weights take over the work of the removed ones. That is why makers prefer to prune in rounds: a little off, train again, a little more off."],
      maker: ["Van 18 naar 9 gewichten is een ijlheid (sparsity) van 50 procent. Bij het bijtrainen gebruik je een vast masker m: w ← m ⊙ (w − η∇L). Zonder dat masker zouden de nullen meteen weer aangroeien.", "From 18 to 9 weights is a sparsity of 50 percent. During further training you use a fixed mask m: w ← m ⊙ (w − η∇L). Without that mask the zeros would grow back at once."]
    },
    {
      kop: ["Te ver geknipt", "Cut too far"],
      tekst: ["Kan het nog kleiner? We haalden driekwart weg, zodat er vijf gewichten overbleven. Nu waren er nog 41 planten goed. Verder trainen bracht het op 46, en daar bleef het steken. Met vijf lijntjes kun je geen gebied meer omsluiten. Er is dus een ondergrens, en die vind je alleen door te proberen en te meten. Doe het daarom in kleine beetjes: knip een tiende weg, train even door, meet, en stop zodra het minder wordt.", "Can it be even smaller? We removed three quarters, so that five weights were left. Now only 41 plants were right. Training on brought it to 46, and there it got stuck. With five lines you can no longer enclose an area. So there is a lower limit, and you only find it by trying and measuring. So do it bit by bit: cut away a tenth, train on for a while, measure, and stop as soon as it gets worse."],
      bouwer: ["Bewaar daarom altijd het netwerk van vóór het knippen. Teken ook een lijntje: hoeveel gewichten over, hoeveel goed. Zo zie je precies waar het omslaat, en blijf je er een stukje boven.", "So always keep the network from before the cutting. Also draw a line: how many weights left, how many right. That way you see exactly where it tips, and you stay a bit above that."],
      maker: ["Kijk niet alleen naar het gemiddelde. Onderzoek laat zien dat snoeien soms vooral zeldzame gevallen raakt terwijl het totaal gelijk lijkt. Meet dus per groep, zeker als het over mensen gaat.", "Do not look only at the average. Research shows that pruning sometimes mainly affects rare cases while the total looks the same. So measure per group, especially when it is about people."]
    },
    {
      kop: ["Hele neuronen eruit", "Whole neurons out"],
      tekst: ["Losse lijntjes weghalen maakt een netwerk vol gaten. Een computer rekent liever met volle tabellen. Daarom halen makers ook hele neuronen weg, of een hele laag. Dan wordt de tabel echt kleiner en het model echt sneller. Het is wel ruwer: met een neuron gaan ook zijn goede lijntjes mee. Je mist er dus eerder iets van. Kijk daarom na elke knip opnieuw naar de toets.", "Removing separate lines makes a network full of holes. A computer prefers to calculate with full tables. That is why makers also remove whole neurons, or a whole layer. Then the table really gets smaller and the model really faster. It is rougher, though: a neuron takes its good lines with it. So you miss something sooner. So look at the test again after every cut."],
      bouwer: ["Hoe vind je een neuron dat weg kan? Zet het even uit en kijk of de toets slechter wordt. Bij het tekstmodel in het Modellenlab kun je onder de motorkap zelf onderdelen uitzetten. Een neuron dat altijd hetzelfde zegt, is een goede kandidaat.", "How do you find a neuron that can go? Switch it off for a moment and see whether the test gets worse. With the text model in the Model lab you can switch off parts yourself under the bonnet. A neuron that always says the same is a good candidate."],
      maker: ["Ongestructureerd snoeien vraagt om rekenprogramma’s voor ijle tabellen, gestructureerd snoeien (neuronen, filters, koppen, lagen) levert gewone kleinere matrices op. Een constant neuron kun je zonder verlies opnemen in de drempels van de volgende laag.", "Unstructured pruning needs programs for sparse tables, structured pruning (neurons, filters, heads, layers) yields ordinary smaller matrices. A constant neuron can be absorbed without loss into the thresholds of the next layer."]
    },
    {
      kop: ["Eerst groot, dan klein", "First big, then small"],
      tekst: ["Als een klein netwerk genoeg is, waarom begin je dan niet klein? Omdat een groot netwerk makkelijker leert. Er zijn meer lijntjes, dus er is meer kans dat er toevallig een goed begin tussen zit. In 2018 lieten onderzoekers zien dat er in een groot netwerk een klein netwerk verstopt zit dat het in zijn eentje bijna net zo goed kan. Maar welk dat is, zie je pas nadat je het grote hebt getraind.", "If a small network is enough, why not start small? Because a big network learns more easily. There are more lines, so there is more chance that a good start happens to be among them. In 2018 researchers showed that a big network has a small network hidden in it that can do almost as well on its own. But which one it is, you only see after you have trained the big one."],
      bouwer: ["Ze noemden zo’n verstopt netwerk een winnend lot. Een andere weg naar klein is een kleine leerling: een klein netwerk dat oefent op de antwoorden van het grote. Dat werkt vaak beter dan het kleine netwerk alleen de gewone voorbeelden geven.", "They called such a hidden network a winning ticket. Another way to small is a small pupil: a small network that practises on the answers of the big one. That often works better than giving the small network only the ordinary examples."],
      maker: ["De loterijhypothese (Frankle en Carbin): een deelnetwerk, teruggezet op zijn oorspronkelijke begingewichten, haalt in vergelijkbare tijd dezelfde nauwkeurigheid. Bij hun netwerken voor cijfers en kleine foto’s was dat vaak 10 tot 20 procent van het geheel of minder.", "The lottery ticket hypothesis (Frankle and Carbin): a subnetwork, reset to its original starting weights, reaches the same accuracy in similar time. In their networks for digits and small photos that was often 10 to 20 percent of the whole or less."]
    }
  ],
  proef: {
    w: "maatsnoeien",
    kop: ["Proefje: knip en train", "Try it: cut and train"],
    tekst: ["Het netwerk is al getraind. Kies hoeveel gewichten je weghaalt, kijk hoeveel planten nog goed zijn en laat het dan verder trainen.", "The network is already trained. Choose how many weights you remove, see how many plants are still right and then let it train on."],
    opdracht: ["Haal de helft weg en krijg toch weer zestig planten goed.", "Remove half and still get sixty plants right again."]
  },
  vragen: [
    {
      q: ["Welke gewichten haal je bij snoeien als eerste weg?", "Which weights do you remove first when pruning?"],
      opts: [
        ["Die het dichtst bij nul zitten", "Those closest to zero"],
        ["Die van de allereerste laag, want die zijn oud", "Those of the very first layer, because they are old"],
        ["De grootste, want die nemen de meeste ruimte in", "The largest, because they take up the most room"],
        ["Alle gewichten van de uitgang", "All weights of the output"]
      ],
      a: 0,
      why: ["Een gewicht vlak bij nul verandert de som nauwelijks. Groot of klein kost evenveel ruimte.", "A weight close to zero hardly changes the sum. Large or small takes the same room."]
    },
    {
      q: ["Na het knippen gaat de uitslag omlaag. Wat doe je eerst?", "After cutting the result goes down. What do you do first?"],
      opts: [
        ["Verder trainen met wat over is", "Train on with what is left"],
        ["Meteen nog veel meer wegknippen", "Cut away much more right away"],
        ["De toets vervangen door de oefenvoorbeelden", "Replace the test with the practice examples"],
        ["Alle gewichten twee keer zo groot maken", "Make all weights twice as large"]
      ],
      a: 0,
      why: ["De overgebleven gewichten nemen het werk over als je ze de kans geeft om te schuiven.", "The remaining weights take over the work if you give them the chance to shift."]
    },
    {
      q: ["Waarom begin je vaak groot, ook als een klein netwerk genoeg zou zijn?", "Why do you often start big, even if a small network would be enough?"],
      opts: [
        ["Een groot netwerk leert makkelijker", "A big network learns more easily"],
        ["Een klein netwerk kan nooit iets nieuws leren", "A small network can never learn anything new"],
        ["Een groot netwerk kost minder rekenwerk", "A big network costs less computing work"],
        ["Kleine netwerken hebben geen drempels", "Small networks have no thresholds"]
      ],
      a: 0,
      why: ["Met meer lijntjes is de kans groter dat er een goed begin tussen zit. Daarna kan er veel af.", "With more lines there is a bigger chance that a good start is among them. After that a lot can go."]
    }
  ],
  kern: [
    ["Kleine gewichten kunnen vaak weg.", "Small weights can often go."],
    ["Train na het knippen altijd even verder.", "Always train on for a while after cutting."],
    ["Te veel weghalen komt niet meer goed.", "Removing too much cannot be repaired."]
  ]
});
