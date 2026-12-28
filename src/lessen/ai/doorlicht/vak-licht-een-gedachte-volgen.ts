import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-licht-een-gedachte-volgen",
  titel: ["Een gedachte volgen door de lagen", "Following a thought through the layers"],
  doel: ["Ontdek hoe onderzoekers volgen welke kenmerken elkaar aanzetten, en wat dat laat zien over plannen en rekenen in een model.", "Discover how researchers follow which features switch each other on, and what that shows about planning and calculating in a model."],
  leer: ["Door te volgen welk kenmerk welk ander kenmerk aanzet, zie je een stroomschema van een antwoord. Zo bleek dat een model bij een rijm het laatste woord vooruit plant, en een vraag in twee stappen oplost. Het schema dekt wel maar een deel van wat er gebeurt.", "By following which feature switches on which other feature, you see a flowchart of an answer. That showed that a model plans the last word of a rhyme ahead, and solves a question in two steps. The chart only covers part of what happens, though."],
  kaarten: [
    {
      kop: ["Van losse kenmerken naar een schema", "From separate features to a chart"],
      tekst: ["Een woordenboek laat zien welke kenmerken aanstaan. Maar hoe komt het model van de vraag naar het antwoord? Daarvoor volgen onderzoekers de lijnen: welk kenmerk in een vroege laag zette welk kenmerk in een latere laag aan? Zo ontstaat een stroomschema, van de woordstukjes van de vraag tot het woordstukje dat het model kiest. Het lijkt op een spoor van dominostenen terugvolgen.", "A dictionary shows which features are on. But how does the model get from the question to the answer? For that researchers follow the lines: which feature in an early layer switched on which feature in a later layer? That produces a flowchart, from the tokens of the question to the token the model chooses. It is like following a trail of dominoes back."],
      bouwer: ["Een schema voor één zin heeft vaak honderden kenmerken. Onderzoekers snoeien het tot de belangrijkste paden over zijn.", "A chart for one sentence often has hundreds of features. Researchers prune it until the most important paths are left."],
      maker: ["Dit heet een attributiegrafiek (attribution graph). Om lijnen te kunnen trekken, vervangen onderzoekers de voedingsblokken door een vereenvoudigde versie met kenmerken die over lagen heen werkt, en meten ze per verbinding hoeveel die bijdraagt aan het eindantwoord.", "This is called an attribution graph. To be able to draw lines, researchers replace the feed-forward blocks with a simplified version with features that works across layers, and measure per connection how much it contributes to the final answer."]
    },
    {
      kop: ["Twee stappen in één beurt", "Two steps in one turn"],
      tekst: ["Vraag een model: wat is de hoofdstad van de staat waar Dallas ligt? In het schema zie je eerst een kenmerk voor Dallas, dat een kenmerk voor Texas aanzet, en Texas samen met hoofdstad zet het kenmerk voor Austin aan. Het model doet dus echt twee stappen binnen zijn lagen, zonder ze op te schrijven, en zoekt het antwoord niet zomaar op als één vast weetje.", "Ask a model: what is the capital of the state where Dallas is? In the chart you first see a feature for Dallas, which switches on a feature for Texas, and Texas together with capital switches on the feature for Austin. So the model really takes two steps within its layers, without writing them down, and does not just look up the answer as one fixed fact."],
      bouwer: ["Je kunt het testen: verwissel het kenmerk voor Texas door dat voor Californië, en het model zegt Sacramento. Zo’n ingreep laat zien dat het kenmerk echt meedoet aan het antwoord, en niet alleen toevallig tegelijk aangaat.", "You can test it: swap the feature for Texas with the one for California, and the model says Sacramento. Such an intervention shows that the feature really plays a part in the answer, and does not just happen to light up at the same time."],
      maker: ["Zo’n verwisseling heet een ingreep (intervention). Pas als een ingreep het antwoord verandert zoals het schema voorspelt, geloven onderzoekers dat het pad echt gebruikt wordt en niet alleen toevallig meedoet.", "Such a swap is called an intervention. Only when an intervention changes the answer as the chart predicts do researchers believe that the path is really used and does not just happen to take part."]
    },
    {
      kop: ["Vooruit plannen bij een rijm", "Planning ahead in a rhyme"],
      tekst: ["Een taalmodel kiest woord voor woord. Toch plant het soms vooruit. Laat je een model een rijmend gedicht afmaken, dan staat al aan het begin van de nieuwe regel een kenmerk aan voor het rijmwoord dat aan het eind moet komen. De hele regel wordt naar dat woord toe geschreven. Haal je dat kenmerk weg, dan kiest het model een ander rijmwoord en een andere regel.", "A language model chooses word by word. Yet it sometimes plans ahead. If you let a model finish a rhyming poem, already at the start of the new line a feature is on for the rhyme word that must come at the end. The whole line is written towards that word. If you remove that feature, the model chooses another rhyme word and another line."],
      bouwer: ["Dat het model woord voor woord schrijft, betekent dus niet dat het alleen aan het volgende woord denkt. Het leerde dat vanzelf: wie in oefenteksten het volgende woord goed wil raden, heeft er iets aan om te weten waar de zin naartoe gaat.", "So the fact that the model writes word by word does not mean that it only thinks about the next word. It learned this by itself: to guess the next word in practice texts well, it helps to know where the sentence is going."],
      maker: ["Het plankenmerk staat op het laatste woordstukje van de vorige regel, waar het model de nieuwe regel voorbereidt. Via aandacht kunnen alle volgende woordstukjes het lezen. Dit onderzoek uit 2025 was een van de eerste directe bewijzen van plannen binnen één beurt.", "The planning feature sits on the last token of the previous line, where the model prepares the new line. Through attention all following tokens can read it. This research from 2025 was one of the first direct pieces of evidence of planning within one turn."]
    },
    {
      kop: ["Hoe een model echt rekent", "How a model really calculates"],
      tekst: ["Vraag een model hoeveel 36 plus 59 is, en het zegt 95. Vraag hoe het dat deed, en het vertelt de schoolmethode: eerst de eenheden, één onthouden. In het schema zie je iets anders: één pad schat grofweg hoe groot de uitkomst is, en een ander pad rekent precies het laatste cijfer uit. Samen geven ze 95. Wat een model over zichzelf zegt, hoeft dus niet te kloppen.", "Ask a model what 36 plus 59 is, and it says 95. Ask how it did that, and it describes the school method: first the units, carry the one. In the chart you see something else: one path roughly estimates how big the result is, and another path works out exactly the last digit. Together they give 95. So what a model says about itself does not have to be true."],
      bouwer: ["De uitleg die het geeft, leerde het van mensen die uitleggen hoe zij rekenen. Het eigen trucje kent het niet. Dat geldt ook voor de denkstappen die een model opschrijft: ze zijn vaak nuttig, maar geen verslag van wat er binnenin gebeurde.", "The explanation it gives it learned from people explaining how they calculate. It does not know its own trick. The same goes for the thinking steps a model writes down: they are often useful, but not a report of what happened inside."],
      maker: ["Dit sluit aan bij onderzoek naar denkmodellen: de opgeschreven gedachtegang is niet altijd een getrouw verslag van de berekening. Doorlichten is een manier om dat na te gaan zonder op de eigen uitleg van het model te vertrouwen.", "This fits with research into reasoning models: the written chain of thought is not always a faithful report of the computation. Interpretability is a way to check that without relying on the model’s own explanation."]
    },
    {
      kop: ["Wat het schema niet ziet", "What the chart does not see"],
      tekst: ["Zo’n stroomschema is nuttig, maar onvolledig. Onderzoekers schatten dat ze voor maar een deel van de zinnen een helder schema vinden. Het schema laat vooral de voedingsblokken zien en minder hoe aandacht informatie verplaatst. En per zin kost het een mens al gauw een paar uur om het schema te begrijpen. Zie het als een kaart met witte vlekken.", "Such a flowchart is useful, but incomplete. Researchers estimate that they only find a clear chart for part of the sentences. The chart mainly shows the feed-forward blocks and less how attention moves information. And per sentence it easily costs a person a few hours to understand the chart. See it as a map with blank areas."],
      bouwer: ["Het is daarom nog geen knop waarmee je elk antwoord kunt uitleggen, wel een microscoop voor losse gevallen. Het schema komt bovendien uit een nagebouwde versie van het model, met kenmerken in plaats van neuronen. Wat daar geldt, moet je in het echte model nog controleren.", "So it is not yet a button that explains every answer, but it is a microscope for individual cases. The diagram also comes from a rebuilt version of the model, with features instead of neurons. What holds there still has to be checked in the real model."],
      maker: ["Een snellere, ruwe blik krijg je door de binnentoestand van tussenlagen direct om te zetten in woordkansen. Dan zie je welk antwoord het model in elke laag al overweegt, zonder woordenboek. Die methode is goedkoop, maar zegt weinig over het waarom.", "A faster, rough look comes from turning the inner state of intermediate layers directly into word probabilities. Then you see which answer the model is already considering in each layer, without a dictionary. That method is cheap, but says little about the why."]
    }
  ],
  proef: {
    w: "ai-binnen-p-gedachte",
    kop: ["Het pad naar Austin", "The path to Austin"],
    tekst: ["De vraag is: wat is de hoofdstad van de staat waar Dallas ligt? Zet de stappen in het schema in de goede volgorde.", "The question is: what is the capital of the state where Dallas is? Put the steps in the chart in the right order."],
    opdracht: ["Zet alle stappen goed.", "Get all the steps right."]
  },
  vragen: [
    {
      q: ["Hoe weten onderzoekers dat het pad via Texas echt gebruikt wordt?", "How do researchers know the path via Texas is really used?"],
      opts: [
        ["Als ze Texas verwisselen, verandert het antwoord", "When they swap Texas, the answer changes"],
        ["Het model zegt het zelf", "The model says so itself"],
        ["Het pad heeft de dikste lijn", "The path has the thickest line"],
        ["Ze geloven het schema zonder het te testen", "They believe the chart without testing it"]
      ],
      a: 0,
      why: ["Een ingreep die het antwoord verandert zoals voorspeld, is het bewijs.", "An intervention that changes the answer as predicted is the evidence."]
    },
    {
      q: ["Wat zag men bij het afmaken van een rijmend gedicht?", "What was seen when finishing a rhyming poem?"],
      opts: [
        ["Het rijmwoord was al aan het begin van de regel gepland", "The rhyme word was planned at the start of the line"],
        ["Het model koos het rijmwoord pas aan het eind", "The model only chose the rhyme word at the end"],
        ["Het model kon helemaal niet rijmen", "The model could not rhyme at all"],
        ["Het model kopieerde altijd een bestaand gedicht", "The model always copied an existing poem"]
      ],
      a: 0,
      why: ["Er staat al vroeg een kenmerk aan voor het woord aan het eind.", "A feature for the word at the end is already on early."]
    },
    {
      q: ["Wat leert de som 36 plus 59 over de uitleg van een model?", "What does the sum 36 plus 59 teach about a model’s explanation?"],
      opts: [
        ["Zijn uitleg kan anders zijn dan wat het deed", "Its explanation need not match what it did"],
        ["Het rekent altijd met de schoolmethode", "It always calculates with the school method"],
        ["Het kan helemaal niet optellen zonder rekenmachine", "It cannot add at all without a calculator"],
        ["De uitleg is altijd precies het schema", "The explanation is always exactly the chart"]
      ],
      a: 0,
      why: ["Het rekent met twee paden, maar vertelt de schoolmethode.", "It calculates with two paths, but describes the school method."]
    }
  ],
  kern: [
    ["Een attributiegrafiek volgt welk kenmerk welk ander kenmerk aanzet.", "An attribution graph follows which feature switches on which other."],
    ["Zo zie je dat een model vooruit plant en in stappen redeneert.", "That shows that a model plans ahead and reasons in steps."],
    ["Wat een model over zichzelf zegt, kan anders zijn dan wat het doet.", "What a model says about itself can differ from what it does."]
  ]
});
