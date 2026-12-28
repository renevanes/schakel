import { les } from '../../les.ts';

export default les({
  slug: "ai-maat-neuron-erbij",
  titel: ["Een neuron erbij zetten", "Adding a neuron"],
  doel: ["Laat een getraind netwerk groeien zonder te vergeten wat het al kan.", "Let a trained network grow without forgetting what it can already do."],
  leer: ["Een mens kan aan een getraind netwerk een neuron toevoegen. Begint de lijn van dat neuron naar de uitgang op nul, dan verandert het antwoord eerst niet. Daarna traint het netwerk verder en krijgt het nieuwe neuron een taak.", "A person can add a neuron to a trained network. If the line from that neuron to the output starts at zero, the answer does not change at first. Then the network trains on and the new neuron gets a task."],
  kaarten: [
    {
      kop: ["Kan dat zomaar?", "Can you just do that?"],
      tekst: ["Je hebt een netwerk getraind dat uit water en licht voorspelt of een plant goed groeit, en het blijft steken. Moet je dan alles weggooien? Nee, je kunt er ook een neuron bij zetten. Dat is een mensenkeuze, het gebeurt nooit vanzelf. In een bestand met getallen komt er dan een rij bij: voor elke ingang een gewicht, een drempel en een gewicht naar de uitgang. Hier zijn dat vier nieuwe getallen.", "You have trained a network that predicts from water and light whether a plant grows well, and it gets stuck. Do you have to throw everything away? No, you can also add a neuron. That is a human choice, it never happens by itself. In a file of numbers a row is added: a weight for every input, a threshold and a weight to the output. Here that is four new numbers."],
      bouwer: ["Schrijf de rijen neuronen achter elkaar: twee ingangen, één neuron en één uitgang is 2-1-1. Van 2-1-1 naar 2-2-1 gaat het aantal parameters van 5 naar 9. Daarna naar 13 en 17. Bij elk neuron komen er hier vier bij: twee van de ingangen, een drempel en een naar de uitgang.", "Write the rows of neurons one after another: two inputs, one neuron and one output is 2-1-1. From 2-1-1 to 2-2-1 the number of parameters goes from 5 to 9. Then to 13 and 17. With every neuron four are added here: two from the inputs, a threshold and one to the output."],
      maker: ["W₁ ∈ ℝʰˣⁿ krijgt een rij, b₁ een element en W₂ ∈ ℝᵏˣʰ een kolom: n + 1 + k extra getallen. Hier 2 + 1 + 1 = 4. Zet je de nieuwe kolom in W₂ eerst op nul, dan geeft het netwerk precies dezelfde uitkomst als ervoor en leert het van daaruit verder.", "W₁ ∈ ℝʰˣⁿ gets a row, b₁ an element and W₂ ∈ ℝᵏˣʰ a column: n + 1 + k extra numbers. Here 2 + 1 + 1 = 4. If you first set the new column in W₂ to zero, the network gives exactly the same output as before and learns on from there."]
    },
    {
      kop: ["Begin op nul", "Start at zero"],
      tekst: ["Er is wel een gevaar. Geef je het nieuwe neuron toevallige getallen, dan gooit het alle antwoorden door elkaar. Wat het netwerk al kon, is dan even weg. De truc is simpel: zet het lijntje van het nieuwe neuron naar de uitgang op nul. Dan praat het neuron wel, maar niemand luistert. Het antwoord blijft precies gelijk. Pas bij de volgende leerstap gaat dat lijntje meedoen.", "There is a danger, though. If you give the new neuron random numbers, it messes up all the answers. What the network could already do is gone for a while. The trick is simple: set the line from the new neuron to the output to zero. Then the neuron does talk, but nobody listens. The answer stays exactly the same. Only with the next learning step does that line join in."],
      bouwer: ["De lijnen van de ingangen naar het nieuwe neuron zet je juist niet op nul. Zou alles nul zijn, dan krijgt het neuron geen duwtje en blijft het slapen. Eén kant nul en één kant toeval is genoeg.", "You do not set the lines from the inputs to the new neuron to zero. If everything were zero, the neuron would get no push and would stay asleep. One side zero and one side random is enough."],
      maker: ["Met w_uit = 0 is ∂L/∂w_uit = δ·a_nieuw ≠ 0, dus dat gewicht komt los. ∂L/∂w_in = δ·w_uit·φ′·x is in de eerste stap nog 0 en volgt daarna. LoRA begint om dezelfde reden met een van zijn twee tabellen op nul.", "With w_out = 0, ∂L/∂w_out = δ·a_new ≠ 0, so that weight starts moving. ∂L/∂w_in = δ·w_out·φ′·x is still 0 in the first step and follows after that. LoRA starts with one of its two tables at zero for the same reason."]
    },
    {
      kop: ["Groeien in drie stappen", "Growing in three steps"],
      tekst: ["We begonnen met één neuron. Na duizend stappen had het 42 van de 60 planten goed, en het kwam niet verder. Toen zetten we er een neuron bij. Meteen daarna: nog steeds 42, precies zoals bedoeld. Duizend stappen later: 53. Weer een neuron erbij, weer trainen: 60, alles goed. Een vierde neuron had geen zin meer, want er viel niets meer te winnen.", "We started with one neuron. After a thousand steps it had 42 of the 60 plants right, and it got no further. Then we added a neuron. Right after that: still 42, exactly as intended. A thousand steps later: 53. Another neuron, more training: 60, all right. A fourth neuron made no sense any more, because there was nothing left to gain."],
      bouwer: ["Je ziet hier ook wanneer je iets toevoegt: als het oefenen niet meer beter wordt. En wanneer je stopt: als er niets meer bij te winnen valt. Meet daarom na elke ronde twee dingen: hoe goed het oefenen gaat, en hoe goed het gaat op planten die het netwerk nog niet zag.", "Here you also see when to add something: when practice no longer gets better. And when to stop: when there is nothing left to gain. So measure two things after every round: how well practice goes, and how well it does on plants the network has not seen yet."],
      maker: ["We deden dit met vijf verschillende starts. Steeds kwam het uit op 41 of 42, dan 52 of 53, dan 60. Eén, twee en drie neuronen trekken één, twee en drie lijnen, en met drie sluit het gebied zich.", "We did this with five different starts. Every time it came to 41 or 42, then 52 or 53, then 60. One, two and three neurons draw one, two and three lines, and with three the area closes."]
    },
    {
      kop: ["Een hele laag erbij", "Adding a whole layer"],
      tekst: ["Met een laag kan het ook. Zet er een laag tussen die eerst niets doet: hij geeft precies door wat hij krijgt. Het netwerk antwoordt dan nog hetzelfde. Daarna traint alles verder en leert de nieuwe laag iets nuttigs. Onderzoekers beschreven dit in 2015 voor netwerken die foto’s herkennen. Het nieuwe, grotere netwerk was daardoor sneller klaar dan een dat bij nul begon.", "It works with a layer too. Put in a layer that does nothing at first: it passes on exactly what it gets. The network then still gives the same answer. After that everything trains on and the new layer learns something useful. Researchers described this in 2015 for networks that recognise photos. That way the new, bigger network was done sooner than one that started from zero."],
      bouwer: ["Een laag met een binnendoorweg is hier handig voor. Die telt zijn werk op bij wat er al was. Zet je zijn werk op nul, dan is hij vanzelf een doorgeefluik.", "A layer with a shortcut is handy for this. It adds its work to what was already there. If you set its work to zero, it automatically just passes things on."],
      maker: ["Chen, Goodfellow en Shlens (2015) gaven twee recepten. Verbreden kopieert een neuron en verdeelt de uitgaande gewichten over beide kopieën. Verdiepen voegt een laag met W = I toe. Met ReLU klopt dat precies, want φ(φ(x)) = φ(x). Met een sigmoïde niet.", "Chen, Goodfellow and Shlens (2015) gave two recipes. Widening copies a neuron and splits the outgoing weights over both copies. Deepening adds a layer with W = I. With ReLU that is exact, because φ(φ(x)) = φ(x). With a sigmoid it is not."]
    },
    {
      kop: ["Toch beginnen makers vaak opnieuw", "Still, makers often start again"],
      tekst: ["Als groeien kan, waarom trainen bedrijven een nieuw taalmodel dan toch meestal vanaf nul? Een groeiend netwerk sleept oude gewoontes mee, en het grote model heeft een andere verhouding tussen blokken en breedte nodig. Vaak zijn er ook nieuwe ideeën en betere tekst. Wel plakken makers graag iets kleins aan een groot model, zoals een laagje voor één klus. De rest blijft dan staan.", "If growing is possible, why do companies still usually train a new language model from zero? A growing network drags old habits along, and the big model needs a different balance between blocks and width. Often there are also new ideas and better text. Makers do like to attach something small to a big model, such as a layer for one job. The rest then stays as it is."],
      bouwer: ["Zo’n toevoeging heet een adapter. De bekendste soort, LoRA, zet naast elke grote tabel twee smalle. Je traint dan minder dan één procent van de getallen en het oude model blijft bruikbaar voor andere klussen.", "Such an addition is called an adapter. The best-known kind, LoRA, puts two narrow tables next to every large one. You then train less than one percent of the numbers and the old model remains usable for other jobs."],
      maker: ["Bij d = 4096 en een smalle maat r = 8 kost LoRA 2·4096·8 = 65.536 getallen naast een tabel van 16,8 miljoen: 0,4 procent. Door W + B·A met B = 0 begint ook dit precies bij het oude model.", "With d = 4096 and a narrow size r = 8 LoRA costs 2·4096·8 = 65,536 numbers next to a table of 16.8 million: 0.4 percent. Through W + B·A with B = 0 this too starts exactly at the old model."]
    }
  ],
  proef: {
    w: "maatgroeien",
    kop: ["Proefje: laat het netwerk groeien", "Try it: let the network grow"],
    tekst: ["Het netwerk begint met één neuron. Train het tot het niet beter wordt en zet er dan een neuron bij. Let op wat er direct na het toevoegen gebeurt.", "The network starts with one neuron. Train it until it does not improve and then add a neuron. Watch what happens right after adding."],
    opdracht: ["Krijg alle zestig planten goed met zo weinig mogelijk neuronen.", "Get all sixty plants right with as few neurons as possible."]
  },
  vragen: [
    {
      q: ["Waarom zet je het gewicht van een nieuw neuron naar de uitgang eerst op nul?", "Why do you first set the weight from a new neuron to the output to zero?"],
      opts: [
        ["Dan blijft het antwoord eerst gelijk", "Then the answer stays the same at first"],
        ["Dan hoeft het nieuwe neuron nooit meer te leren", "Then the new neuron never has to learn again"],
        ["Dan telt het neuron niet mee als parameter", "Then the neuron does not count as a parameter"],
        ["Dan verdwijnen de oude neuronen vanzelf uit de laag", "Then the old neurons disappear from the layer by themselves"]
      ],
      a: 0,
      why: ["Het netwerk vergeet zo niets. Bij het verder trainen schuift dat gewicht vanzelf van nul af.", "That way the network forgets nothing. When training on, that weight shifts away from zero by itself."]
    },
    {
      q: ["Het netwerk heeft 60 van de 60 planten goed, ook op nieuwe planten gaat het prima. Wat doe je met een vierde neuron?", "The network gets 60 out of 60 plants right, and it does fine on new plants too. What do you do about a fourth neuron?"],
      opts: [
        ["Weglaten, het voegt niets toe", "Leave it out, it adds nothing"],
        ["Toevoegen, want vier is altijd beter dan drie", "Add it, because four is always better than three"],
        ["Toevoegen en een ander neuron laten slapen", "Add it and let another neuron sleep"],
        ["Toevoegen, zodat er minder parameters zijn", "Add it, so that there are fewer parameters"]
      ],
      a: 0,
      why: ["Je voegt pas iets toe als er nog iets te winnen valt. Anders kost het alleen rekenwerk.", "You only add something if there is still something to gain. Otherwise it only costs computing work."]
    },
    {
      q: ["Zet in volgorde hoe je een netwerk veilig laat groeien.", "Put in order how to let a network grow safely."],
      opts: [
        ["Trainen tot het niet beter wordt", "Train until it does not improve"],
        ["Een neuron toevoegen met een nul naar de uitgang", "Add a neuron with a zero to the output"],
        ["Controleren dat de antwoorden gelijk bleven", "Check that the answers stayed the same"],
        ["Verder trainen", "Train on"]
      ],
      why: ["Eerst eruit halen wat erin zit, dan toevoegen zonder iets te breken, en dan verder leren.", "First get out what is in it, then add without breaking anything, and then learn on."],
      kind: "order"
    }
  ],
  kern: [
    ["Een neuron erbij is altijd een keuze van een mens.", "Adding a neuron is always a human choice."],
    ["Begin met een nul naar de uitgang, dan vergeet het niets.", "Start with a zero to the output, then it forgets nothing."],
    ["Stop met toevoegen als er niets meer te winnen is.", "Stop adding when there is nothing left to gain."]
  ]
});
