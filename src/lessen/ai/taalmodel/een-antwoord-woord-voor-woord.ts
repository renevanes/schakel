import { les } from '../../les.ts';

export default les({
  slug: "ai-een-antwoord-woord-voor-woord",
  titel: ["Een antwoord, stukje voor stukje", "An answer, piece by piece"],
  doel: ["Volg hoe een chatbot een heel antwoord maakt door steeds één stukje te kiezen en dat achter de tekst te zetten.", "Follow how a chatbot makes a whole answer by picking one piece at a time and putting it after the text."],
  leer: ["Een chatbot schrijft niet in één keer. Hij kiest steeds één stukje, plakt het erachter en leest alles opnieuw.", "A chatbot does not write in one go. It picks one piece at a time, sticks it on the end and reads everything again."],
  kaarten: [
    {
      kop: ["Wat de chatbot echt krijgt", "What the chatbot really gets"],
      tekst: ["Als jij een vraag typt (je prompt), krijgt het model niet alleen je vraag. Er staat een stukje tekst voor, zoals Je bent een behulpzame assistent, en daarna je vraag en het woord Antwoord:. Voor het model is dat één lange tekst. Zijn enige taak is: wat is het volgende stukje? Zet je er iets voor, zoals ‘leg het uit in gewone woorden’, dan verandert dus de tekst die het moet afmaken, en daarmee het antwoord.", "When you type a question (your prompt), the model does not get only your question. There is some text in front of it, like You are a helpful assistant, then your question and the word Answer:. For the model that is one long text. Its only job is: what is the next piece? So if you put something in front, such as ‘explain it in plain words’, the text it has to finish changes, and with it the answer."],
      bouwer: ["De invoer bestaat uit een systeemtekst (de instructies van de makers), het gesprek tot nu toe en jouw nieuwe vraag. Samen heet dat de prompt. Het model ziet het als één rij tokens.", "The input consists of a system text (the instructions from the makers), the conversation so far and your new question. Together that is called the prompt. The model sees it as one row of tokens."],
      maker: ["Chatmodellen gebruiken een vast sjabloon met speciale tokens die rollen markeren, zoals begin systeem, begin gebruiker en begin assistent. Het model leerde bij het bijtrainen dat na begin assistent een behulpzaam antwoord volgt.", "Chat models use a fixed template with special tokens that mark roles, like start system, start user and start assistant. During fine-tuning the model learned that a helpful answer follows start assistant."]
    },
    {
      kop: ["Stap 1: alle kansen", "Step 1: all chances"],
      tekst: ["Bij de vraag Waarom is de lucht blauw? rekent het model voor elk stukje dat het kent een kans uit. Zonlicht krijgt 46 procent, Omdat 31 procent en De 12 procent. Duizenden andere stukjes krijgen samen de rest. Het model kiest hier het stukje met de grootste kans: Zonlicht. Had het Omdat gekozen, dan was er een andere zin uitgekomen die ook goed was. Zo hangt een heel antwoord soms af van een klein verschil bij het eerste stukje.", "For the question Why is the sky blue? the model works out a chance for every piece it knows. Sunlight gets 46 percent, Because 31 percent and The 12 percent. Thousands of other pieces share the rest. Here the model picks the piece with the biggest chance: Sunlight. Had it chosen Omdat, a different sentence would have come out that was also fine. So a whole answer sometimes depends on a small difference at the first piece."],
      bouwer: ["Eén keer de hele prompt door het netwerk sturen geeft één kansverdeling over de woordenschat. Daaruit kiest het model één token. Dit hele rondje heet één stap van het genereren.", "Sending the whole prompt through the network once gives one probability distribution over the vocabulary. From that the model picks one token. This whole round is called one step of generating."],
      maker: ["Eén forward pass geeft p(xₜ | x₁…xₜ₋₁). Het model is autoregressief: het modelleert een tekst als een product van zulke voorwaardelijke kansen. Met een vaste keuze (greedy) is de uitvoer deterministisch.", "One forward pass gives p(xₜ | x₁…xₜ₋₁). The model is autoregressive: it models a text as a product of such conditional probabilities. With a fixed choice (greedy) the output is deterministic."]
    },
    {
      kop: ["Stap 2: erachter plakken en opnieuw", "Step 2: stick it on and again"],
      tekst: ["Het gekozen stukje komt achter de tekst: Antwoord: Zonlicht. Nu begint alles opnieuw. Het model leest de hele tekst, met Zonlicht erbij, en rekent weer kansen uit. Nu wint bevat. Dan alle, dan kleuren. Zo groeit het antwoord stukje voor stukje, net als een ketting waaraan je steeds één kraal rijgt. Dat heet genereren. Steeds dezelfde vraag, steeds een langere tekst.", "The chosen piece goes after the text: Answer: Sunlight. Now everything starts again. The model reads the whole text, with Sunlight added, and works out chances again. Now contains wins. Then all, then colours. That way the answer grows piece by piece, like a chain on which you thread one bead at a time. This is called generating. The same question each time, a longer text each time."],
      bouwer: ["Elk gekozen token wordt deel van de invoer voor de volgende stap. Een antwoord van 300 tokens kost dus 300 stappen. Om niet alles opnieuw te rekenen, bewaart het model tussenresultaten van de eerdere tokens.", "Each chosen token becomes part of the input for the next step. So an answer of 300 tokens costs 300 steps. To avoid recalculating everything, the model keeps intermediate results of the earlier tokens."],
      maker: ["Die tussenresultaten heten de KV-cache: de keys en values van elk eerder token in elke aandachtslaag. Daardoor kost elke nieuwe stap maar één token aan nieuw rekenwerk, maar groeit het geheugengebruik met de lengte van het gesprek.", "Those intermediate results are called the KV cache: the keys and values of every earlier token in every attention layer. That way each new step costs only one token of new calculation, but memory use grows with the length of the conversation."]
    },
    {
      kop: ["Geen plan vooraf", "No plan in advance"],
      tekst: ["Het model weet bij Zonlicht nog niet precies hoe de zin afloopt. Het heeft geen uitgeschreven antwoord ergens klaarliggen. Wel kan het, door wat het geleerd heeft, al rekening houden met wat er logisch na kan komen. Maar elk gekozen stukje ligt vast. Kiest het een verkeerd woord, dan bouwt de rest daarop verder. Vraag het gerust om opnieuw te beginnen als het begin al niet klopt.", "At Sunlight the model does not yet know exactly how the sentence will end. There is no written-out answer lying ready somewhere. Through what it learned, it can already take into account what could logically come next. But every chosen piece is fixed. If it picks a wrong word, the rest builds on it. Feel free to ask it to start again if the beginning is already wrong."],
      bouwer: ["Gekozen tokens worden niet meer veranderd. Een fout vroeg in het antwoord werkt door. Daarom helpt het soms om een model eerst zijn stappen te laten uitschrijven, voordat het een antwoord geeft.", "Chosen tokens are never changed. A mistake early in the answer carries through. That is why it sometimes helps to let a model write out its steps first, before it gives an answer."],
      maker: ["Onderzoek naar de binnenkant van modellen laat zien dat ze soms een paar tokens vooruit plannen, bijvoorbeeld een rijmwoord. Toch kan het model eerder gekozen tokens niet terugnemen. Denkmodellen schrijven daarom eerst een lange tussenredenering, die je zelf niet altijd ziet.", "Research into the inside of models shows they sometimes plan a few tokens ahead, for example a rhyming word. Still, the model cannot take back tokens it already chose. Reasoning models therefore first write a long intermediate line of thought, which you do not always see."]
    },
    {
      kop: ["Wanneer stopt het?", "When does it stop?"],
      tekst: ["Het model kent ook een speciaal stukje dat betekent: klaar. Als dat stukje de grootste kans krijgt, stopt het schrijven. Er is ook een grens: na een vast aantal stukjes stopt het altijd. Daarom houdt een heel lang antwoord soms halverwege een zin op. Jij ziet het antwoord vaak al verschijnen terwijl het nog bezig is, stukje voor stukje. Typ dan gewoon: ga verder.", "The model also knows a special piece that means: done. When that piece gets the biggest chance, the writing stops. There is also a limit: after a fixed number of pieces it always stops. That is why a very long answer sometimes ends in the middle of a sentence. You often see the answer appear while it is still busy, piece by piece. Then simply type: go on."],
      bouwer: ["Het stopstukje heet het einde-token. Daarnaast stellen de makers een maximum aantal tokens in. Dat je de tekst ziet groeien, heet streamen: elk token wordt meteen naar je scherm gestuurd.", "The stop piece is called the end token. On top of that the makers set a maximum number of tokens. Seeing the text grow is called streaming: every token is sent to your screen straight away."],
      maker: ["Generatie stopt bij het EOS-token, een stopreeks of max_tokens. De snelheid meet men in tokens per seconde; de wachttijd tot het eerste token (time to first token) hangt vooral af van de lengte van de prompt.", "Generation stops at the EOS token, a stop sequence or max_tokens. Speed is measured in tokens per second; the wait until the first token (time to first token) depends mostly on the length of the prompt."]
    },
    {
      kop: ["Hoe snel gaat dat?", "How fast is that?"],
      tekst: ["Een chatbot schrijft vaak zo’n 50 tot 100 stukjes per seconde, sneller dan jij leest. Voor elk stukje rekent hij door het hele netwerk. Om niet alles steeds opnieuw te doen, bewaart het model wat het voor de vorige stukjes al uitrekende. Alleen het nieuwe stukje moet echt van voren af aan. Bij een lang gesprek is er meer om op terug te kijken, en dan gaat het vaak wat trager. Dat merk je aan een haperend begin.", "A chatbot often writes about 50 to 100 pieces per second, faster than you read. For every piece it calculates through the whole network. So as not to redo everything each time, the model keeps what it already calculated for the previous pieces. Only the new piece really has to start from scratch. In a long conversation there is more to look back on, and then it is often a bit slower. You notice it in a halting start."],
      bouwer: ["Voor elk nieuw stukje moeten alle gewichten één keer uit het geheugen naar de rekenkernen. Bij een model van 140 gigabyte is dat per stukje 140 gigabyte verplaatsen. Daarom bepaalt de snelheid van het geheugen hoe vlot een chatbot schrijft.", "For every new piece all weights have to go from memory to the compute cores once. With a model of 140 gigabytes that is moving 140 gigabytes per piece. That is why the speed of the memory determines how smoothly a chatbot writes."],
      maker: ["De bewaarde tussenresultaten heten de KV-cache: per laag de sleutels en waarden van alle eerdere tokens. Die groeit met de lengte van het gesprek. Doordat servers veel gebruikers tegelijk bedienen, worden de gewichten één keer gelezen voor allemaal.", "The stored intermediate results are called the KV cache: per layer the keys and values of all earlier tokens. It grows with the length of the conversation. Because servers serve many users at once, the weights are read once for all of them."]
    },
    {
      kop: ["Hardop rekenen helpt", "Calculating out loud helps"],
      tekst: ["Voor elk stukje rekent het model precies even lang, of de vraag nu makkelijk of moeilijk is. Een moeilijke som in één stukje beantwoorden lukt dus vaak niet. Schrijft het model eerst de tussenstappen op, dan krijgt het voor elke stap een nieuwe ronde rekenwerk, en kan het verder bouwen op wat er al staat. Je doet het zelf ook bij een lange staartdeling.", "For every piece the model calculates exactly as long, whether the question is easy or hard. So answering a hard sum in one piece often does not work. If the model first writes out the intermediate steps, it gets a new round of calculation for every step, and can build on what is already there. You do it yourself too with a long division."],
      bouwer: ["Daarom werkt het vaak beter als je vraagt: reken het stap voor stap uit. Nieuwere modellen doen dat vanzelf, en denken eerst een tijdje na voordat ze antwoorden.", "That is why it often works better if you ask: work it out step by step. Newer models do this by themselves, and think for a while before they answer."],
      maker: ["Een transformer heeft per token een vaste diepte aan rekenwerk. Een gedachtegang (chain of thought) voegt tokens toe en daarmee rekenstappen, en de tussenuitkomsten staan als tekst in de context. Daarover gaat het hoofdstuk Nadenken voor je antwoordt.", "A transformer has a fixed depth of computation per token. A chain of thought adds tokens and with them calculation steps, and the intermediate results sit in the context as text. The chapter about thinking before answering is about this."]
    }
  ],
  proef: {
    w: "woordvoorwoord",
    kop: ["Proefje: schrijf mee met de chatbot", "Try it: write along with the chatbot"],
    tekst: ["Druk op Volgend woord. Je ziet de drie beste kandidaten met hun kans. Het model kiest steeds de bovenste en zet die achter de tekst.", "Press Next word. You see the three best candidates with their chance. The model always picks the top one and puts it after the text."],
    opdracht: ["Laat het model het hele antwoord schrijven, tot de laatste punt.", "Let the model write the whole answer, up to the last full stop."]
  },
  vragen: [
    {
      q: ["Zet op volgorde hoe een chatbot één stukje van zijn antwoord maakt.", "Put in order how a chatbot makes one piece of its answer."],
      opts: [
        ["Het model leest de hele tekst tot nu toe", "The model reads the whole text so far"],
        ["Het rekent voor elk stukje dat het kent een kans uit", "It works out a chance for every piece it knows"],
        ["Het kiest een stukje, vaak dat met de grootste kans", "It picks a piece, often the one with the biggest chance"],
        ["Het plakt dat stukje achter de tekst en begint opnieuw", "It sticks that piece after the text and starts again"]
      ],
      why: ["Zo groeit een antwoord stukje voor stukje. Het model heeft geen kant-en-klaar antwoord klaarliggen.", "That is how an answer grows piece by piece. The model has no ready-made answer waiting."],
      kind: "order"
    },
    {
      q: ["Wat leest het model als het het derde stukje kiest?", "What does the model read when it picks the third piece?"],
      opts: [
        ["De hele tekst, met de twee gekozen stukjes erbij", "The whole text, with the two chosen pieces added"],
        ["Alleen het tweede stukje, want dat kwam het laatst", "Only the second piece, because it came last"],
        ["Alleen jouw vraag, zonder de gekozen stukjes", "Only your question, without the chosen pieces"],
        ["Alleen het laatste woord van je vraag", "Only the last word of your question"]
      ],
      a: 0,
      why: ["Bij elke stap leest het alles wat er al staat.", "At every step it reads everything that is already there."]
    },
    {
      q: ["Waarom stopt een heel lang antwoord soms midden in een zin?", "Why does a very long answer sometimes stop in the middle of a sentence?"],
      opts: [
        ["Het bereikte het maximum aantal stukjes", "It reached the maximum number of pieces"],
        ["Het model werd moe", "The model got tired"],
        ["Het wist het antwoord niet meer", "It forgot the answer"],
        ["Het stopstukje kwam per ongeluk twee keer", "The stop piece came twice by accident"]
      ],
      a: 0,
      why: ["Er is een vaste grens aan hoeveel stukjes een antwoord mag hebben.", "There is a fixed limit to how many pieces an answer may have."]
    },
    {
      q: ["Het model kiest vroeg in het antwoord een verkeerd woord. Wat gebeurt er?", "Early in the answer the model picks a wrong word. What happens?"],
      opts: [
        ["De rest bouwt daarop verder", "The rest builds on it"],
        ["Het model gumt het woord meteen uit", "The model rubs the word out straight away"],
        ["Het antwoord begint vanzelf opnieuw", "The answer starts over by itself"],
        ["Het woord wordt onzichtbaar", "The word becomes invisible"]
      ],
      a: 0,
      why: ["Gekozen stukjes liggen vast. Daarom kan één fout het hele antwoord sturen.", "Chosen pieces are fixed. That is why one mistake can steer the whole answer."]
    }
  ],
  kern: [
    ["Een chatbot krijgt je vraag (prompt) met een stukje tekst ervoor.", "A chatbot gets your question (prompt) with a piece of text in front of it."],
    ["Hij kiest één stukje, plakt het erachter en rekent alles opnieuw.", "It picks one piece, adds it to the end and calculates everything again."],
    ["Er is geen plan vooraf; een speciaal stukje betekent klaar.", "There is no plan in advance; a special piece means done."]
  ]
});
