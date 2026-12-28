import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-praktijk-opzoeken-voor-je-antwoordt",
  titel: ["Opzoeken voor je antwoordt", "Looking up before you answer"],
  doel: ["Ontdek hoe je een taalmodel laat antwoorden uit jouw eigen documenten, met bron erbij.", "Discover how you make a language model answer from your own documents, with the source included."],
  leer: ["Een model kent jouw handleiding of regels niet. Daarom zoek je eerst de stukken op die bij de vraag passen, en zet je die in het bericht. Het model antwoordt dan uit die tekst en noemt de bron. Dat heet RAG: eerst opzoeken, dan antwoorden.", "A model does not know your manual or rules. That is why you first look up the pieces that fit the question, and put them in the message. The model then answers from that text and names the source. That is called RAG: look up first, then answer."],
  kaarten: [
    {
      kop: ["Het model weet het niet", "The model does not know"],
      tekst: ["Vraag een taalmodel naar de garantie van jouw fietsenwinkel en het verzint iets dat geloofwaardig klinkt. Het heeft jouw voorwaarden nooit gezien. Daarom geef je het de juiste tekst mee: eerst opzoeken, dan antwoorden. Dat heet RAG. Het is het verschil tussen een examen uit je hoofd en een met het boek open. Verandert de garantie, dan vervang je alleen de tekst; het model zelf hoeft niets nieuws te leren.", "Ask a language model about the warranty of your bike shop and it makes up something that sounds believable. It has never seen your terms. That is why you give it the right text: look up first, then answer. That is called RAG. It is the difference between an exam from memory and one with the book open. If the warranty changes, you only replace the text; the model itself does not have to learn anything new."],
      bouwer: ["RAG staat voor retrieval-augmented generation: tekst maken, geholpen door opzoeken. Het werkt ook voor nieuws en voor alles wat na de training van het model gebeurde.", "RAG stands for retrieval-augmented generation: generating text, helped by looking things up. It also works for news and for everything that happened after the model was trained."],
      maker: ["Het alternatief is het model bijschaven op je documenten. Dat is duurder, moet opnieuw bij elke wijziging en het model kan dan nog steeds verzinnen, zonder bron. Opzoeken is daarom bijna altijd de eerste keuze; bijschaven gebruik je voor toon en vorm.", "The alternative is fine-tuning the model on your documents. That is more expensive, has to be redone at every change and the model can then still make things up, without a source. Looking things up is therefore almost always the first choice; fine-tuning you use for tone and form."]
    },
    {
      kop: ["Knippen in stukken", "Cutting into pieces"],
      tekst: ["Je kunt niet de hele handleiding van tweehonderd bladzijden meesturen. Daarom knip je hem vooraf in stukken van een paar alinea’s. Bij elke vraag zoek je de paar stukken die er het best bij passen. De maat luistert nauw: te klein en de zin die alles uitlegt staat net in het stuk ernaast, te groot en het goede stukje verdwijnt tussen de rest. Laat de stukken daarom een beetje overlappen, en bewaar bij elk stuk van welke bladzijde het komt.", "You cannot send along the whole two-hundred-page manual. That is why you cut it into pieces of a few paragraphs in advance. For every question you look for the few pieces that fit it best. The size matters: too small and the sentence that explains everything is just in the next piece, too large and the right bit gets lost among the rest. So let the pieces overlap a little, and keep with each piece which page it came from."],
      bouwer: ["Te kleine stukken missen het verband, te grote stukken bevatten veel ruis. Vaak knip je per kopje of per alinea, en laat je de stukken een beetje overlappen.", "Pieces that are too small miss the context, pieces that are too big contain a lot of noise. Often you cut per heading or per paragraph, and let the pieces overlap a little."],
      maker: ["Gangbaar zijn stukken van 200 tot 800 woordstukjes met 10 tot 20 procent overlap. Zet bij elk stuk de titel van het document en het kopje erboven, anders weet het model niet waar een losse alinea over gaat.", "Common are pieces of 200 to 800 tokens with 10 to 20 percent overlap. Put the title of the document and the heading above each piece, otherwise the model does not know what a loose paragraph is about."]
    },
    {
      kop: ["Zoeken op betekenis", "Searching by meaning"],
      tekst: ["Hoe vind je het stuk dat past? Je laat een model van elk stuk een rij getallen maken die de betekenis vangt. Van de vraag maak je ook zo’n rij. Stukken waarvan de rij het meest op die van de vraag lijkt, passen het best. Zo vindt ‘mijn band is lek’ ook een stuk dat ‘reparatie van banden’ heet. Voor een typenummer werkt gewoon zoeken op letters juist beter, dus vaak doe je het allebei.", "How do you find the piece that fits? You let a model turn every piece into a row of numbers that captures the meaning. You also turn the question into such a row. Pieces whose row looks most like the question’s fit best. That way ‘my tyre is flat’ also finds a piece called ‘repairing tyres’. For a type number ordinary searching by letters works better, so you often do both."],
      bouwer: ["Die rij getallen is een embedding. Zo vindt de zoeker ook stukken met andere woorden: hoe lang mag ik terugsturen vindt het stuk over het retourbeleid, ook al staat het woord terugsturen er niet in.", "That row of numbers is an embedding. That way the searcher also finds pieces with other words: how long may I send it back finds the piece about the returns policy, even if the words send it back are not in it."],
      maker: ["Lijken meet je meestal met de cosinus tussen twee rijen. Een vectordatabase vindt bij miljoenen stukken in milliseconden de dichtstbijzijnde. Combineer het met gewoon zoeken op woorden: namen en typenummers vindt woordzoeken beter.", "Similarity is usually measured with the cosine between two rows. A vector database finds the nearest among millions of pieces in milliseconds. Combine it with ordinary word search: names and type numbers are found better by word search."]
    },
    {
      kop: ["Antwoorden met bron", "Answering with a source"],
      tekst: ["De gevonden stukken zet je in het bericht, met de opdracht: antwoord alleen uit deze tekst en noem welk stuk je gebruikte. Staat het er niet in, zeg dat dan. Zo kan de gebruiker het nakijken. Gaat er iets mis, kijk dan eerst of het goede stuk er wel tussen zat. Vaak ligt de fout niet bij het schrijven maar bij het zoeken, en dan helpt een duurder model niets. Een antwoord met een bron erbij leest bovendien prettiger.", "You put the pieces found in the message, with the instruction: answer only from this text and name which piece you used. If it is not in there, say so. That way the user can check it. If something goes wrong, first check whether the right piece was among them. Often the fault is not in the writing but in the searching, and then a more expensive model does not help. An answer with a source is also more pleasant to read."],
      bouwer: ["Een bron erbij maakt verzinnen zichtbaar: klopt de verwijzing niet, dan zie je dat meteen. Het helpt ook als het model mag zeggen dat het iets niet weet.", "A source makes making things up visible: if the reference is wrong, you see it at once. It also helps if the model is allowed to say it does not know something."],
      maker: ["De meeste fouten ontstaan bij het zoeken, niet bij het antwoorden: het goede stuk zat er niet bij. Meet daarom apart hoe vaak het goede stuk in de top vijf zit. Een tweede, nauwkeuriger model dat de gevonden stukken opnieuw rangschikt, helpt vaak het meest.", "Most mistakes happen in the search, not in the answering: the right piece was not included. So measure separately how often the right piece is in the top five. A second, more accurate model that re-sorts the pieces found often helps the most."]
    },
    {
      kop: ["Vreemde tekst is gevaarlijk", "Outside text is dangerous"],
      tekst: ["Alles wat je opzoekt, leest het model als tekst. Staat er in een document of webpagina een verstopte opdracht, dan kan het model die opvolgen. Behandel opgezochte tekst daarom als gegevens, nooit als opdracht. Het helpt om de tekst duidelijk af te bakenen, maar waterdicht is dat niet. Zorg dus ook dat er weinig kan gebeuren als het misgaat: wie alleen mag lezen, kan niets versturen.", "Everything you look up, the model reads as text. If a document or web page contains a hidden instruction, the model may follow it. So treat looked-up text as data, never as an instruction. It helps to mark the text off clearly, but that is not watertight. So also make sure that little can happen if it goes wrong: whoever may only read cannot send anything."],
      bouwer: ["Dat is promptinjectie. Zet opgezochte tekst duidelijk apart in het bericht, en laat een model dat tekst van buiten leest niet zelf iets gevaarlijks doen.", "That is prompt injection. Put looked-up text clearly apart in the message, and do not let a model that reads outside text do anything dangerous itself."],
      maker: ["Er bestaat geen filter dat promptinjectie helemaal tegenhoudt. De veilige aanpak is beperken wat er kan gebeuren: alleen lezen, geen geheime gegevens in hetzelfde gesprek, en een mens die elke actie met gevolgen goedkeurt.", "There is no filter that stops prompt injection completely. The safe approach is limiting what can happen: read only, no secret data in the same conversation, and a person who approves every action with consequences."]
    },
    {
      kop: ["Zoeken op woorden én op betekenis", "Searching by words and by meaning"],
      tekst: ["Zoeken op betekenis is slim, maar niet overal goed in. Vraag je naar artikelnummer FX-2210, dan vindt het misschien een stuk over een ander nummer dat er bijna net zo uitziet. Ouderwets zoeken op precies dezelfde woorden vindt dat nummer wel. Daarom combineren goede systemen allebei: ze zoeken op woorden en op betekenis, en zetten de beste stukken van beide bovenaan.", "Searching by meaning is clever, but not good at everything. If you ask about article number FX-2210, it may find a piece about another number that looks almost the same. Old-fashioned searching for exactly the same words does find that number. That is why good systems combine both: they search by words and by meaning, and put the best pieces from both at the top."],
      bouwer: ["Zoeken op woorden telt hoe vaak de woorden van je vraag in een stuk staan, met zeldzame woorden zwaarder. Zoeken op betekenis vergelijkt rijen getallen. Je voegt de twee lijsten samen, vaak op basis van de plek in elke lijst, en laat daarna eventueel een model de top opnieuw sorteren.", "Searching by words counts how often the words of your question appear in a piece, with rare words weighing more. Searching by meaning compares rows of numbers. You merge the two lists, often based on the position in each list, and then optionally let a model re-sort the top."],
      maker: ["Hybride retrieval combineert BM25 (lexicaal) met dichte embeddings. Bij het samenvoegen telt men vaak 1/(k + plek) per lijst op. Een cross-encoder als herrangschikker leest vraag en stuk samen en is nauwkeuriger, maar te traag voor de hele verzameling.", "Hybrid retrieval combines BM25 (lexical) with dense embeddings. When merging, people often add up 1/(k + position) per list. A cross-encoder as reranker reads question and piece together and is more accurate, but too slow for the whole collection."]
    }
  ],
  proef: {
    w: "praktijkZoeken",
    kop: ["Welk stuk past?", "Which piece fits?"],
    tekst: ["Kies bij elke vraag uit welk document de zoeker het stuk moet halen.", "For each question, choose which document the searcher should take the piece from."],
    opdracht: ["Koppel alle vijf goed.", "Match all five correctly."]
  },
  vragen: [
    {
      q: ["Waarom zoek je eerst stukken op voordat het model antwoordt?", "Why do you look up pieces first before the model answers?"],
      opts: [
        ["Het model kent jouw documenten niet", "The model does not know your documents"],
        ["Zo hoeft het model minder woordstukjes uit te rekenen", "That way the model has to work out fewer tokens"],
        ["Een model mag geen antwoord geven zonder internet", "A model may not give an answer without internet"],
        ["Opzoeken maakt het model voorgoed slimmer", "Looking things up makes the model smarter for good"]
      ],
      a: 0,
      why: ["Met de juiste tekst erbij hoeft het niets te verzinnen.", "With the right text included it does not need to make anything up."]
    },
    {
      q: ["Hoe vindt de zoeker stukken die met andere woorden hetzelfde zeggen?", "How does the searcher find pieces that say the same thing in other words?"],
      opts: [
        ["Door rijen getallen voor de betekenis te vergelijken", "By comparing rows of numbers for the meaning"],
        ["Door alle stukken op alfabet te zetten", "By putting all pieces in alphabetical order"],
        ["Door alleen stukken met precies dezelfde woorden te nemen", "By only taking pieces with exactly the same words"],
        ["Door de gebruiker te vragen welk stuk hij bedoelt", "By asking the user which piece they mean"]
      ],
      a: 0,
      why: ["Embeddings van vraag en stuk lijken op elkaar als de betekenis klopt.", "Embeddings of question and piece look alike when the meaning matches."]
    },
    {
      q: ["Wat maakt een antwoord uit opgezochte tekst betrouwbaarder? Kies er twee.", "What makes an answer from looked-up text more reliable? Choose two."],
      opts: [
        ["Het model noemt welk stuk het gebruikte", "The model names which piece it used"],
        ["Het model mag zeggen dat het iets niet weet", "The model may say it does not know something"],
        ["Het model krijgt de hele handleiding in één keer", "The model gets the whole manual in one go"],
        ["Opdrachten in de opgezochte tekst worden altijd uitgevoerd", "Instructions in the looked-up text are always carried out"]
      ],
      a: [0, 1],
      why: ["Een bron maakt nakijken mogelijk; niet weten mag.", "A source makes checking possible; not knowing is allowed."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Bij RAG zoek je eerst de passende stukken op en zet je die in het bericht.", "With RAG you first look up the fitting pieces and put them in the message."],
    ["Een embedding van vraag en stuk laat je zoeken op betekenis.", "An embedding of question and piece lets you search by meaning."],
    ["Laat het model de bron noemen en behandel opgezochte tekst als gegevens, nooit als opdracht.", "Let the model name the source and treat looked-up text as data, never as an instruction."]
  ]
});
