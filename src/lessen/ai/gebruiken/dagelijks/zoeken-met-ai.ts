import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-zoeken-met-ai",
  titel: ["Zoeken met AI", "Searching with AI"],
  doel: ["Ontdek het verschil tussen een zoekmachine en een chatbot die zoekt, en hoe je een AI-antwoord met bronnen nakijkt.", "Discover the difference between a search engine and a chatbot that searches, and how to check an AI answer with sources."],
  leer: ["Een zoekmachine geeft een lijst met pagina’s; een chatbot die zoekt, leest pagina’s en schrijft er zelf een antwoord van. Dat is handig, maar je ziet minder waar het vandaan komt. Klik daarom de bronnen aan.", "A search engine gives a list of pages; a chatbot that searches reads pages and writes an answer from them itself. That is handy, but you see less of where it comes from. So click the sources."],
  kaarten: [
    {
      kop: ["Twee manieren van zoeken", "Two ways of searching"],
      tekst: ["Een gewone zoekmachine geeft je een lijst met pagina’s. Jij kiest welke je opent en leest zelf het antwoord. Een chatbot die zoekt, doet dat lezen voor je: hij zoekt een paar pagina’s op, leest ze en schrijft één antwoord in gewone zinnen. Steeds meer zoekmachines zetten zo’n AI-antwoord bovenaan de lijst. Dat scheelt tijd, maar je ziet minder van waar het vandaan komt.", "A normal search engine gives you a list of pages. You choose which to open and read the answer yourself. A chatbot that searches does that reading for you: it looks up a few pages, reads them and writes one answer in plain sentences. More and more search engines put such an AI answer at the top of the list. That saves time, but you see less of where it comes from."],
      bouwer: ["Het AI-antwoord is een samenvatting van een paar pagina’s, niet van alles wat er over het onderwerp te vinden is. Staat het beste antwoord op een andere pagina, dan mis je het zonder dat je het merkt.", "The AI answer is a summary of a few pages, not of everything that can be found on the subject. If the best answer is on another page, you miss it without noticing."],
      maker: ["Achter de schermen maakt de chatbot zelf zoekopdrachten, haalt de best scorende pagina’s op en zet die tekst in zijn contextvenster. Het antwoord hangt dus af van welke pagina’s de zoekstap vond, en die kunnen slecht of verouderd zijn.", "Behind the scenes the chatbot makes search queries itself, fetches the best-scoring pages and puts that text in its context window. So the answer depends on which pages the search step found, and they may be poor or out of date."]
    },
    {
      kop: ["Wanneer welke handig is", "When which is handy"],
      tekst: ["Een AI-antwoord is handig als je een uitleg wilt, of informatie uit meerdere pagina’s wilt combineren: wat is het verschil tussen deze twee telefoons? Een gewone zoeklijst is beter als je een bepaalde website zoekt, het laatste nieuws wilt, of zelf wilt kiezen welke bron je vertrouwt. Bij twijfel doe je ze allebei: eerst de uitleg, en daarna zelf een pagina openen om te zien of het klopt.", "An AI answer is handy if you want an explanation, or want to combine information from several pages: what is the difference between these two phones? A normal search list is better if you are looking for a particular website, want the latest news, or want to choose yourself which source you trust. If in doubt, do both: first the explanation, and then open a page yourself to see whether it is right."],
      bouwer: ["Voor een openingstijd of een adres ga je liever naar de website zelf: daar staat het actueel. Een AI-antwoord kan een oudere versie van die pagina gebruiken. Zeker rond feestdagen, als de tijden net anders zijn, gaat dat mis.", "For an opening time or an address you had better go to the website itself: it is up to date there. An AI answer can use an older version of that page. That goes wrong especially around holidays, when the hours are different."],
      maker: ["Onderzoek liet zien dat mensen minder vaak doorklikken naar websites als er een AI-antwoord bovenaan staat. Dat scheelt tijd, maar je ziet minder vaak wie de informatie eigenlijk schreef.", "Research showed that people click through to websites less often when there is an AI answer at the top. That saves time, but you less often see who actually wrote the information."]
    },
    {
      kop: ["Klik de bronnen aan", "Click the sources"],
      tekst: ["Een goede chatbot zet bij zijn antwoord de pagina’s waar het vandaan komt. Klik er minstens één aan. Staat het er echt? Is het een betrouwbare site, zoals een overheid, een ziekenhuis of een bekende krant? Soms staat er iets anders op de pagina dan in het antwoord, of zegt de bron het juist voorzichtiger. Zo ontdek je ook goede sites voor de volgende keer.", "A good chatbot puts the pages it came from next to its answer. Click at least one. Is it really there? Is it a reliable site, like a government, a hospital or a well-known newspaper? Sometimes the page says something different from the answer, or the source says it more cautiously. That is also how you discover good sites for next time."],
      bouwer: ["Een bron noemen is geen bewijs. Het model kan een bron verkeerd samenvatten of twee bronnen door elkaar halen. Zoek in de pagina naar het getal of de naam uit het antwoord. Op een computer doe je dat met Ctrl en F, dan ben je er zo.", "Naming a source is no proof. The model can summarise a source wrongly or mix up two sources. Search the page for the number or name from the answer. On a computer you do that with Ctrl and F, and you are there in no time."],
      maker: ["Let ook op wat er níet staat. Een samenvatting laat altijd iets weg, en dat zijn vaak juist de uitzonderingen en voorwaarden. Bij gezondheid, geld en regels zijn die uitzonderingen belangrijk.", "Also watch for what is not there. A summary always leaves something out, and those are often exactly the exceptions and conditions. With health, money and rules those exceptions matter."]
    },
    {
      kop: ["Grappige en gevaarlijke fouten", "Funny and dangerous mistakes"],
      tekst: ["AI-antwoorden in zoekmachines gingen soms flink mis. Een bekend voorbeeld uit 2024: een zoekmachine raadde aan om lijm op pizza te doen zodat de kaas blijft plakken. Dat kwam van een grap op een forum, die de AI als serieus advies had overgenomen. Grappig, maar bij een vraag over medicijnen is zo’n fout gevaarlijk. Voor een model ziet een grap eruit als elke andere zin.", "AI answers in search engines sometimes went badly wrong. A well-known example from 2024: a search engine advised putting glue on pizza so the cheese sticks. That came from a joke on a forum, which the AI had taken over as serious advice. Funny, but with a question about medicines such a mistake is dangerous. To a model a joke looks like any other sentence."],
      bouwer: ["Een model ziet niet altijd of iets een grap, een mening of een feit is. Daarom kijk je zelf naar de bron. Vooral bij grappen met een serieus gezicht gaat het mis: in de tekst zelf staat nergens dat het niet gemeend is.", "A model does not always see whether something is a joke, an opinion or a fact. That is why you look at the source yourself. It goes wrong especially with deadpan jokes: nowhere in the text itself does it say that it is not meant."],
      maker: ["Na zulke fouten beperkten zoekmachines AI-antwoorden bij gezondheid en nieuws, en gaven ze minder gewicht aan forums en grappensites. Toch blijft het risico bestaan bij vragen waar weinig goede pagina’s over zijn.", "After such mistakes search engines limited AI answers on health and news, and gave less weight to forums and joke sites. Still the risk remains with questions on which few good pages exist."]
    },
    {
      kop: ["Slim zoeken met AI", "Searching smartly with AI"],
      tekst: ["Een paar gewoontes helpen. Vraag om bronnen als die er niet bij staan. Vraag bij nieuws naar de datum. Stel dezelfde vraag eens anders, en kijk of het antwoord hetzelfde blijft. En gebruik voor belangrijke zaken een tweede manier: de website van de instantie zelf, of iemand die er verstand van heeft. Verandert het antwoord steeds, dan weet hij het gewoon niet.", "A few habits help. Ask for sources if they are not included. With news ask for the date. Ask the same question differently once, and see whether the answer stays the same. And for important matters use a second way: the website of the organisation itself, or someone who knows about it. If the answer keeps changing, it simply does not know."],
      bouwer: ["Een antwoord dat verandert als je de vraag anders stelt, is een teken dat het model niet zeker is. Andersom geldt het niet: drie keer hetzelfde antwoord kan ook drie keer dezelfde fout zijn. Een andere bron telt dus zwaarder.", "An answer that changes when you ask the question differently is a sign the model is not sure. The reverse does not hold: the same answer three times can also be the same mistake three times. So a different source counts for more."],
      maker: ["Sommige chatbots hebben een modus voor diepgaand onderzoek: ze zoeken dan minuten lang, lezen tientallen bronnen en schrijven een verslag. Dat is grondiger, maar ook dan kun je fouten vinden in hoe bronnen samengevat zijn.", "Some chatbots have a mode for in-depth research: they then search for minutes, read dozens of sources and write a report. That is more thorough, but even then you can find mistakes in how sources are summarised."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-zoeken",
    kop: ["AI-antwoord of zoeklijst?", "AI answer or search list?"],
    tekst: ["Zeven dingen die je wilt weten. Is een AI-antwoord handig, of ga je liever zelf naar de goede website?", "Seven things you want to know. Is an AI answer handy, or do you rather go to the right website yourself?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat doet een chatbot die zoekt, anders dan een zoekmachine?", "What does a chatbot that searches do differently from a search engine?"],
      opts: [
        ["Hij leest en vat samen", "It reads and summarises"],
        ["Hij laat alleen nog advertenties zien", "It only shows advertisements any more"],
        ["Hij zoekt nooit op internet", "It never searches the internet"],
        ["Hij geeft altijd honderd links", "It always gives a hundred links"]
      ],
      a: 0,
      why: ["Een zoekmachine geeft een lijst; een zoekende chatbot leest en vat samen.", "A search engine gives a list; a searching chatbot reads and summarises."]
    },
    {
      q: ["Waar kwam het advies om lijm op pizza te doen vandaan?", "Where did the advice to put glue on pizza come from?"],
      opts: [
        ["Van een grap op een forum", "From a joke on a forum"],
        ["Van een kookboek", "From a cookbook"],
        ["Van een pizzabakker", "From a pizza maker"],
        ["Van de makers van de AI", "From the makers of the AI"]
      ],
      a: 0,
      why: ["De AI zag niet dat het een grap was en nam het over als advies.", "The AI did not see it was a joke and took it over as advice."]
    },
    {
      q: ["Wat doe je bij een belangrijk AI-antwoord?", "What do you do with an important AI answer?"],
      opts: [
        ["Een bron aanklikken en lezen", "Clicking a source and reading it"],
        ["De vraag eens anders stellen", "Asking the question differently"],
        ["Het meteen doorsturen naar iedereen", "Forwarding it to everyone at once"],
        ["Aannemen dat het klopt als het lang is", "Assuming it is right if it is long"]
      ],
      a: [0, 1],
      why: ["Bronnen bekijken en anders vragen helpen om te zien of het klopt.", "Looking at sources and asking differently help to see whether it is right."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een zoekende chatbot leest pagina’s en schrijft er één antwoord van.", "A searching chatbot reads pages and writes one answer from them."],
    ["Klik de bronnen aan: een bron noemen is geen bewijs.", "Click the sources: naming a source is no proof."],
    ["Voor actuele en belangrijke zaken ga je naar de bron zelf.", "For current and important matters go to the source itself."]
  ]
});
