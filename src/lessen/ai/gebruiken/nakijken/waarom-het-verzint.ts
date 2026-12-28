import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-waarom-het-verzint",
  titel: ["Waarom een chatbot verzint", "Why a chatbot makes things up"],
  doel: ["Ontdek waarom een chatbot soms iets verzint dat heel echt klinkt, en bij welke vragen dat het vaakst gebeurt.", "Discover why a chatbot sometimes makes up something that sounds very real, and with which questions that happens most often."],
  leer: ["Een chatbot maakt een tekst die goed klinkt, niet een tekst die gecontroleerd is. Bij zeldzame feiten, precieze getallen en bronnen gaat het daardoor het vaakst mis.", "A chatbot produces a text that sounds right, not a text that has been checked. That is why things go wrong most often with rare facts, exact numbers and sources."],
  kaarten: [
    {
      kop: ["Het klinkt echt", "It sounds real"],
      tekst: ["Vraag een chatbot naar een boek over je dorp, en hij noemt misschien een titel, een schrijver en een jaartal. Alles klinkt geloofwaardig, maar het boek bestaat niet. De chatbot liegt niet met opzet. Hij maakt gewoon een antwoord dat lijkt op wat een goed antwoord zou zijn. Voor hem is er geen verschil tussen een zin die klopt en een zin die alleen mooi loopt. Dat verschil moet jij dus maken.", "Ask a chatbot for a book about your village, and it may name a title, an author and a year. Everything sounds believable, but the book does not exist. The chatbot is not lying on purpose. It simply makes an answer that looks like what a good answer would be. To it there is no difference between a sentence that is right and one that merely sounds good. So you have to make that difference."],
      bouwer: ["Zo’n verzonnen antwoord heet een hallucinatie. Het model heeft geen lijst met feiten om in te kijken; het rekent uit welke woorden waarschijnlijk volgen.", "Such a made-up answer is called a hallucination. The model has no list of facts to look in; it calculates which words are likely to follow."],
      maker: ["Het model leert patronen van tekst, niet een database met feiten. Bij een vraag waarvan het antwoord nergens vaak stond, vult het het patroon toch in: titels die klinken als titels, namen die klinken als namen.", "The model learns patterns of text, not a database of facts. With a question whose answer did not appear often anywhere, it still fills in the pattern: titles that sound like titles, names that sound like names."]
    },
    {
      kop: ["Waar het vaak misgaat", "Where it often goes wrong"],
      tekst: ["Hoe zeldzamer het feit, hoe groter de kans op een fout. Wie de hoofdstad van Frankrijk is, weet elke chatbot. Wie in 1987 burgemeester van een klein dorp was, of het telefoonnummer van een kapper, gaat vaak mis. Ook bronnen, citaten, wetsartikelen en precieze getallen worden vaak verzonnen. Vraag je naar je eigen straat, dan weet je het zelf en zie je hoe overtuigend zo’n fout klinkt.", "The rarer the fact, the greater the chance of a mistake. Every chatbot knows the capital of France. Who was mayor of a small village in 1987, or a hairdresser’s phone number, often goes wrong. Sources, quotes, law articles and exact numbers are also often made up. If you ask about your own street, you know the answer yourself and see how convincing such a mistake sounds."],
      bouwer: ["Feiten die heel vaak in de trainingsteksten stonden, zitten stevig in het model. Feiten die er maar een paar keer in stonden, zijn vaag en worden makkelijk aangevuld.", "Facts that appeared very often in the training texts are firmly in the model. Facts that appeared only a few times are vague and easily filled in."],
      maker: ["Onderzoek laat zien dat de kans op een hallucinatie sterk samenhangt met hoe vaak een feit in de trainingsdata voorkwam. Modellen worden ook beloond voor een antwoord geven, wat raden aanmoedigt boven ‘ik weet het niet’ zeggen.", "Research shows that the chance of a hallucination is strongly linked to how often a fact appeared in the training data. Models are also rewarded for giving an answer, which encourages guessing over saying ‘I do not know’."]
    },
    {
      kop: ["Echte gevolgen", "Real consequences"],
      tekst: ["In 2023 diende een advocaat in New York stukken in bij de rechter met uitspraken die een chatbot had verzonnen. Ze bestonden niet. De rechter gaf een boete. Sindsdien zijn er honderden van zulke zaken gevonden, ook in Europa. Wie een antwoord overneemt, is er zelf verantwoordelijk voor. ‘De computer zei het’ helpt daar niet, net zomin als bij een foute belastingaangifte.", "In 2023 a lawyer in New York filed documents with the court citing rulings that a chatbot had made up. They did not exist. The judge imposed a fine. Since then hundreds of such cases have been found, also in Europe. Anyone who copies an answer is responsible for it themselves. ‘The computer said so’ does not help there, any more than with a wrong tax return."],
      bouwer: ["De advocaat had de chatbot zelfs gevraagd of de zaken echt waren, en kreeg ‘ja’ te horen. Een chatbot vragen of hij gelijk heeft, is dus geen controle.", "The lawyer had even asked the chatbot whether the cases were real, and was told ‘yes’. Asking a chatbot whether it is right is therefore not a check."],
      maker: ["De zaak heet Mata tegen Avianca. Rechtbanken in meerdere landen eisen nu dat advocaten melden of ze AI gebruikten en de verwijzingen zelf controleren.", "The case is called Mata v. Avianca. Courts in several countries now require lawyers to state whether they used AI and to check the references themselves."]
    },
    {
      kop: ["Opzoeken helpt, maar niet altijd", "Looking things up helps, but not always"],
      tekst: ["Chatbots die eerst op internet zoeken, verzinnen minder. Ze zetten er dan vaak links bij. Maar ook dan kan het misgaan: de chatbot kan een bron verkeerd samenvatten, een link noemen die over iets anders gaat, of een slechte website gebruiken. Klik daarom op de link en lees zelf even mee. Vaak ben je er in een halve minuut achter of het echt klopt.", "Chatbots that search the internet first make up less. They then often add links. But even then it can go wrong: the chatbot can summarise a source wrongly, name a link that is about something else, or use a poor website. So click the link and read along yourself for a moment. Often you find out within half a minute whether it is really right."],
      bouwer: ["Een link onder een antwoord bewijst niet dat het antwoord klopt. Het bewijst alleen dat er een pagina is. Kijk of die pagina echt zegt wat de chatbot zegt.", "A link under an answer does not prove that the answer is right. It only proves that there is a page. Check whether that page really says what the chatbot says."],
      maker: ["Bij opzoeken wordt de kans op verzinnen kleiner, maar er komen nieuwe fouten bij: verkeerde bron gekozen, zin uit zijn verband gehaald, of verschillende bronnen door elkaar. Onderzoek vond bij AI-zoekmachines vaak foute bronvermeldingen.", "When looking things up the chance of making things up gets smaller, but new mistakes appear: the wrong source chosen, a sentence taken out of context, or different sources mixed up. Research often found wrong citations in AI search engines."]
    },
    {
      kop: ["Hoe je het merkt", "How to notice it"],
      tekst: ["Een paar signalen helpen. Heel precieze getallen zonder bron. Een naam, titel of citaat die je nergens anders vindt. Een antwoord dat verandert als je opnieuw vraagt. En vooral: een antwoord dat precies zegt wat je hoopte. Bij die signalen ga je zelf zoeken, in een bron die je vertrouwt. Twijfel is hier geen wantrouwen, maar gewoon goed gebruik.", "A few signals help. Very precise numbers without a source. A name, title or quote you cannot find anywhere else. An answer that changes when you ask again. And above all: an answer that says exactly what you were hoping. With those signals you search yourself, in a source you trust. Doubt is not distrust here, but simply good use."],
      bouwer: ["Vraag dezelfde vraag eens in een nieuw gesprek. Krijg je twee verschillende antwoorden, dan weet het model het waarschijnlijk niet zeker.", "Ask the same question again in a new conversation. If you get two different answers, the model probably does not know for sure."],
      maker: ["Dat werkt omdat een model bij een stevig feit steeds hetzelfde kiest; bij een gok verschuift de keuze. Sommige onderzoekers gebruiken precies dat om hallucinaties automatisch op te sporen.", "That works because a model keeps choosing the same thing for a solid fact; with a guess the choice shifts. Some researchers use exactly that to detect hallucinations automatically."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-verzint",
    kop: ["Grote kans of kleine kans?", "Big chance or small chance?"],
    tekst: ["Zeven vragen aan een chatbot. Is de kans op een verzonnen antwoord groot of klein?", "Seven questions to a chatbot. Is the chance of a made-up answer big or small?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom verzint een chatbot soms een boek dat niet bestaat?", "Why does a chatbot sometimes make up a book that does not exist?"],
      opts: [
        ["Hij maakt wat goed klinkt, niet wat klopt", "It makes what sounds right, not what is true"],
        ["Hij wil je met opzet voor de gek houden", "It wants to fool you on purpose"],
        ["Iemand heeft een fout in zijn lijst met boeken gezet", "Someone put a mistake in its list of books"],
        ["Hij leest het boek op dat moment verkeerd", "It is reading the book wrongly at that moment"]
      ],
      a: 0,
      why: ["Het model heeft geen lijst met feiten. Het vult een patroon in dat op een antwoord lijkt.", "The model has no list of facts. It fills in a pattern that looks like an answer."]
    },
    {
      q: ["Bij welke vraag is de kans op een verzonnen antwoord het grootst?", "With which question is the chance of a made-up answer greatest?"],
      opts: [
        ["Welk wetsartikel gaat over mijn huurcontract?", "Which law article is about my rental contract?"],
        ["Wat is de hoofdstad van Spanje?", "What is the capital of Spain?"],
        ["Hoeveel poten heeft een spin?", "How many legs does a spider have?"],
        ["Welke kleur krijg je met blauw en geel?", "What colour do you get from blue and yellow?"]
      ],
      a: 0,
      why: ["Precieze wetsartikelen zijn een bekende plek waar chatbots verzinnen. Veelvoorkomende feiten kennen ze goed.", "Exact law articles are a well-known place where chatbots make things up. Common facts they know well."]
    },
    {
      q: ["Welke signalen wijzen op een mogelijk verzonnen antwoord?", "Which signals point to a possibly made-up answer?"],
      opts: [
        ["Een heel precies getal zonder bron", "A very precise number without a source"],
        ["Een ander antwoord bij opnieuw vragen", "A different answer when you ask again"],
        ["Een antwoord in nette zinnen", "An answer in neat sentences"],
        ["Een antwoord met een kopje erboven", "An answer with a heading above it"]
      ],
      a: [0, 1],
      why: ["Precieze getallen zonder bron en wisselende antwoorden zijn waarschuwingen. Nette zinnen zegt niets: dat doet een chatbot altijd.", "Precise numbers without a source and changing answers are warnings. Neat sentences say nothing: a chatbot always writes those."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een chatbot maakt tekst die goed klinkt, niet tekst die gecontroleerd is.", "A chatbot makes text that sounds right, not text that has been checked."],
    ["Zeldzame feiten, precieze getallen, bronnen en citaten gaan het vaakst mis.", "Rare facts, exact numbers, sources and quotes go wrong most often."],
    ["Een chatbot vragen of hij gelijk heeft is geen controle; zoek het zelf na.", "Asking a chatbot whether it is right is no check; look it up yourself."]
  ]
});
