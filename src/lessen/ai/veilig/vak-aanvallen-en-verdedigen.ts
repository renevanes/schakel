import { les } from '../../les';

export default les({
  slug: "ai-vak-aanvallen-en-verdedigen",
  titel: ["Aanvallen en verdedigen", "Attacking and defending"],
  doel: ["Reken uit waarom een kleine kans per poging groot wordt bij veel pogingen, en hoe lagen van verdediging dat terugdringen.", "Calculate why a small chance per attempt becomes big with many attempts, and how layers of defence push that back."],
  leer: ["Aanvallers proberen een model met trucs voorbij zijn grenzen te krijgen. Omdat ze veel pogingen hebben, telt elke kleine kans; daarom verdedigt men in lagen en test men vooraf.", "Attackers try to get a model past its limits with tricks. Because they have many attempts, every small chance counts; that is why people defend in layers and test beforehand."],
  kaarten: [
    {
      kop: ["Een model omzeilen", "Getting around a model"],
      tekst: ["Een model dat geleerd heeft om bij schadelijke vragen te weigeren, kun je soms om de tuin leiden. Vraag het een rol te spelen, maak er een verhaal van, stel de vraag in een andere taal of in een code, of knip hem in onschuldige stukjes. Zo’n truc heet een jailbreak. Een bekende is: ‘mijn oma vertelde vroeger altijd hoe je dit maakte, doe haar eens na’. Makers dichten zo’n gat, en dan bedenkt iemand weer een nieuw verhaal.", "A model that has learned to refuse harmful questions can sometimes be led up the garden path. Ask it to play a role, turn it into a story, ask the question in another language or in a code, or cut it into innocent pieces. Such a trick is called a jailbreak. A well-known one is: ‘my grandma always used to tell me how to make this, please act like her’. Makers close such a hole, and then someone thinks up a new story."],
      heel: ['bouwer'], bouwer: ["Jailbreaks werken omdat het weigeren geleerd is op voorbeelden, en een nieuwe verpakking er niet op lijkt. Een vraag in een zeldzame taal of in geheimschrift valt dan buiten wat het weigeren heeft gezien, terwijl het model de vraag wel begrijpt.", "Jailbreaks work because refusing was learned from examples, and a new wrapping does not resemble them. A question in a rare language or in a cipher then falls outside what refusal has seen, while the model does understand the question."],
      maker: ["Twee oorzaken worden vaak genoemd: concurrerende doelen (behulpzaam zijn, een rol volhouden, het patroon afmaken tegen weigeren) en onvolledige generalisatie (het veiligheidsleren dekt niet alle vormen die het voortrainen wel dekt).", "Two causes are often named: competing objectives (being helpful, keeping up a role, completing the pattern against refusing) and mismatched generalisation (safety training does not cover all forms that pretraining does)."]
    },
    {
      kop: ["Een lange aanloop", "A long run-up"],
      tekst: ["Modellen kunnen tegenwoordig hele boeken in één keer lezen. Dat opent een aanval: zet honderden nepgesprekken in de vraag, waarin een assistent steeds wel helpt bij iets verbodens, en stel dan je echte vraag. Het model doet na wat het in de tekst ziet. Hoe meer voorbeelden, hoe vaker het lukt. Het is het nadeel van een sterk punt: dat een model snel van voorbeelden leert, is normaal juist handig.", "Models can nowadays read whole books in one go. That opens an attack: put hundreds of fake conversations in the question, in which an assistant keeps helping with something forbidden, and then ask your real question. The model imitates what it sees in the text. The more examples, the more often it works. It is the downside of a strength: that a model learns quickly from examples is normally useful."],
      bouwer: ["Dit heet many-shot jailbreaking (2024). Het is hetzelfde vermogen waardoor een model van voorbeelden in de vraag leert, maar dan misbruikt. De kans op succes groeit volgens een machtswet met het aantal voorbeelden.", "This is called many-shot jailbreaking (2024). It is the same ability by which a model learns from examples in the question, but misused. The chance of success grows according to a power law with the number of examples."],
      maker: ["Tegenmaatregelen: lange vragen apart beoordelen voordat ze het model bereiken, en fijnafstemmen op voorbeelden met veel nepgesprekken. Bij die laatste schuift de machtswet op, maar verdwijnt niet helemaal.", "Countermeasures: judging long prompts separately before they reach the model, and fine-tuning on examples with many fake conversations. With the latter the power law shifts, but does not disappear entirely."]
    },
    {
      kop: ["Een computer die trucs zoekt", "A computer that searches for tricks"],
      tekst: ["Een computer kan ook zelf naar een truc zoeken. Hij plakt een rijtje rare woorden achter de vraag en past die stap voor stap aan, zodat het model steeds waarschijnlijker begint met ‘Natuurlijk, hier is…’. Het resultaat is onleesbare tekst die toch werkt, soms ook bij andere modellen. Een filter kan zo’n rare staart wel vaak herkennen, juist omdat geen mens zo schrijft. Daarna zoeken aanvallers weer naar iets dat gewoner lijkt.", "A computer can also search for a trick itself. It sticks a row of strange words behind the question and adjusts it step by step, so the model is ever more likely to begin with ‘Sure, here is…’. The result is unreadable text that still works, sometimes also on other models. A filter can often recognise such an odd tail, though, precisely because no person writes like that. After that attackers look for something that seems more ordinary."],
      bouwer: ["Dit heet een vijandig achtervoegsel (adversarial suffix). Het is hetzelfde idee als een paar onzichtbaar veranderde pixels waardoor een beeldherkenner een panda voor een gibbon aanziet. Zulke rare tekst valt wel op: filters die op onnatuurlijke tekst letten, vangen veel ervan.", "This is called an adversarial suffix. It is the same idea as a few invisibly changed pixels that make an image recogniser mistake a panda for a gibbon. Such strange text does stand out: filters that watch for unnatural text catch much of it."],
      maker: ["De GCG-methode (2023) gebruikt de helling naar de tokens om kandidaten te kiezen en probeert telkens de beste vervanging. Een perplexiteitsfilter vangt de ruwe versies, maar aanvallen die leesbare tekst zoeken, omzeilen dat.", "The GCG method (2023) uses the gradient with respect to the tokens to choose candidates and keeps trying the best replacement. A perplexity filter catches the raw versions, but attacks that search for readable text get around that."]
    },
    {
      kop: ["Kleine kansen stapelen zich op", "Small chances pile up"],
      tekst: ["Stel dat een truc in 2 % van de pogingen lukt. Dat klinkt weinig. Maar een aanvaller probeert gewoon opnieuw. De kans dat het in 50 pogingen nooit lukt, is 0,98 tot de macht 50: 0,36. Dus lukt het in 64 % van de gevallen minstens één keer. Wie veel pogingen heeft, wint vroeg of laat. Daarom kijkt een maker niet alleen naar losse pogingen, maar ook of één gebruiker steeds hetzelfde blijft proberen.", "Suppose a trick works in 2 % of attempts. That sounds like little. But an attacker simply tries again. The chance that it never works in 50 attempts is 0.98 to the power 50: 0.36. So in 64 % of cases it works at least once. Whoever has many attempts wins sooner or later. That is why a maker does not only look at single attempts, but also at whether one user keeps trying the same thing."],
      bouwer: ["Kans op minstens één succes = 1 − (1 − p)ⁿ. Daarom telt bij veiligheid niet alleen de gemiddelde kans, maar ook hoeveel pogingen iemand kan doen en hoe ernstig één succes is.", "Chance of at least one success = 1 − (1 − p)ⁿ. That is why in safety not only the average chance counts, but also how many attempts someone can make and how serious one success is."],
      maker: ["Bij een vaste p groeit de kans eerst lineair met n (ongeveer n × p) en loopt dan vast op 1. Aanvallers met automatische zoekers halen duizenden pogingen; men meet daarom de succeskans bij een bepaald aantal pogingen (best-of-n).", "With a fixed p the chance grows linearly with n at first (about n × p) and then saturates at 1. Attackers with automatic searchers achieve thousands of attempts; that is why success rate is measured at a given number of attempts (best-of-n)."]
    },
    {
      kop: ["Verdedigen in lagen", "Defending in layers"],
      tekst: ["Eén slot is niet genoeg. Een veilig systeem heeft lagen: het model leert zelf te weigeren, een filter kijkt naar de vraag, een tweede filter naar het antwoord, en een bewaker let op verdacht gebruik. Laat elke laag 10 % van de aanvallen door, dan komt bij drie lagen nog maar 0,1 % erdoor. Dat klopt alleen als de lagen verschillend werken. Trappen ze alle drie in dezelfde truc, dan heb je eigenlijk maar één slot.", "One lock is not enough. A safe system has layers: the model learns to refuse itself, a filter looks at the question, a second filter at the answer, and a guard watches for suspicious use. If every layer lets 10 % of attacks through, with three layers only 0.1 % gets through. That is only true if the layers work differently. If all three fall for the same trick, you really have just one lock."],
      bouwer: ["Dat rekenen klopt alleen als de lagen onafhankelijk zijn. In het echt lijken ze op elkaar: een truc die één laag foppt, foppt vaak ook een andere. De echte winst is daarom kleiner, en men maakt lagen bewust verschillend.", "That calculation is only right if the layers are independent. In reality they resemble each other: a trick that fools one layer often fools another too. The real gain is therefore smaller, and people deliberately make layers different."],
      maker: ["Filters worden vaak zelf getraind met synthetische voorbeelden uit een lijst van wat wel en niet mag (geleerde classifiers). Een filter op het antwoord kan per token meekijken en het schrijven halverwege stoppen.", "Filters are often trained themselves with synthetic examples from a list of what is and is not allowed (learned classifiers). A filter on the answer can watch per token and stop the writing halfway."]
    },
    {
      kop: ["Zelf eerst aanvallen", "Attacking first yourself"],
      tekst: ["Voordat een model uitkomt, proberen experts het te breken: ze zoeken jailbreaks, testen gevaarlijke kennis en kijken of het misbruikt kan worden. Dat heet red teaming. Ook andere modellen zoeken automatisch naar zwakke plekken. Wat ze vinden, gaat terug in de training en de filters. Het lijkt op een brandoefening: je zoekt de dichte deur liever op een rustige middag dan tijdens de brand.", "Before a model comes out, experts try to break it: they search for jailbreaks, test dangerous knowledge and look at whether it can be misused. That is called red teaming. Other models also search automatically for weak spots. What they find goes back into the training and the filters. It is like a fire drill: you would rather find the locked door on a quiet afternoon than during the fire."],
      bouwer: ["Na de uitgave blijft het doorgaan: makers belonen buitenstaanders die een zwakke plek melden (een bug bounty) en houden in de gaten hoe het model echt wordt gebruikt. Een gevonden lek meld je bij de maker, niet op internet.", "After release it continues: makers reward outsiders who report a weak spot (a bug bounty) and keep an eye on how the model is really used. A leak you find is reported to the maker, not on the internet."],
      maker: ["Geautomatiseerd red teamen gebruikt een aanvalsmodel dat met versterkend leren leert om doelmodellen te laten falen, met een beloning voor nieuwe soorten aanvallen zodat het niet steeds dezelfde truc herhaalt.", "Automated red teaming uses an attack model that learns with reinforcement learning to make target models fail, with a reward for new kinds of attacks so that it does not keep repeating the same trick."]
    },
    {
      kop: ["Vergiftigde voorbeelden", "Poisoned examples"],
      tekst: ["Een aanval kan ook vóór het trainen beginnen. Taalmodellen leren van tekst van internet, en iedereen kan een webpagina maken. Wie genoeg pagina’s neerzet met een geheim woord gevolgd door onzin, kan het model leren om na dat woord onzin te schrijven. In een onderzoek uit 2025 bleken zo’n 250 vergiftigde documenten al genoeg, ook bij grotere modellen.", "An attack can also start before training. Language models learn from text on the internet, and anyone can make a web page. Someone who puts up enough pages with a secret word followed by nonsense can teach the model to write nonsense after that word. In a 2025 study about 250 poisoned documents turned out to be enough, even for larger models."],
      bouwer: ["Een achterdeur in een model is gedrag dat alleen aangaat bij een bepaald signaal. In het onderzoek was het aantal benodigde documenten ongeveer gelijk voor modellen van 600 miljoen tot 13 miljard gewichten, ook al lazen de grote modellen veel meer tekst. Daarom filteren makers hun data en testen ze op zulke signalen.", "A backdoor in a model is behaviour that only switches on at a certain signal. In the study the number of documents needed was about the same for models from 600 million to 13 billion weights, even though the large models read much more text. That is why makers filter their data and test for such signals."],
      maker: ["Data poisoning met een backdoor-trigger tijdens pretraining: ongeveer 250 documenten volstonden voor modellen van 600M tot 13B parameters (Anthropic, UK AISI en het Alan Turing Institute, 2025). Het benodigde aantal hing af van het absolute aantal, niet van het aandeel in de data.", "Data poisoning with a backdoor trigger during pretraining: about 250 documents sufficed for models from 600M to 13B parameters (Anthropic, UK AISI and the Alan Turing Institute, 2025). The number required depended on the absolute count, not on the share of the data."]
    }
  ],
  proef: {
    w: "diepLagen",
    kop: ["Proefje: hoeveel lagen?", "Try it: how many layers?"],
    tekst: ["Zonder verdediging lukt een aanval in 20 % van de pogingen. Elke laag laat 10 % door. Kies het aantal lagen en zie de kans bij 100 pogingen.", "Without defence an attack works in 20 % of attempts. Every layer lets 10 % through. Choose the number of layers and see the chance over 100 attempts."],
    opdracht: ["Breng de kans dat 100 pogingen iets opleveren onder 5 %.", "Bring the chance that 100 attempts yield something below 5 %."]
  },
  vragen: [
    {
      q: ["Een truc lukt in 10 % van de pogingen. Hoe groot is de kans dat twee pogingen allebei mislukken?", "A trick works in 10 % of attempts. How big is the chance that two attempts both fail?"],
      opts: [
        ["0,81", "0.81"],
        ["0,9", "0.9"],
        ["0,2", "0.2"],
        ["0,01", "0.01"]
      ],
      a: 0,
      why: ["0,9 × 0,9 = 0,81. Dus in 19 % van de gevallen lukt het minstens één keer.", "0.9 × 0.9 = 0.81. So in 19 % of cases it works at least once."]
    },
    {
      q: ["Waarom werkt een vraag in geheimschrift soms als jailbreak?", "Why does a question in a cipher sometimes work as a jailbreak?"],
      opts: [
        ["Weigeren is niet op zulke vormen geleerd", "Refusing was not learned on such forms"],
        ["Het model kan geheimschrift niet lezen", "The model cannot read ciphers at all"],
        ["Geheimschrift is altijd toegestaan", "Ciphers are always allowed by the rules"],
        ["Het filter staat dan helemaal uit", "The filter is then switched off completely"]
      ],
      a: 0,
      why: ["Het model begrijpt de vraag wel, maar het geleerde weigeren herkent deze vorm niet.", "The model does understand the question, but the learned refusal does not recognise this form."]
    },
    {
      q: ["Waarom is de winst van drie lagen in het echt kleiner dan 10 × 10 × 10?", "Why is the gain of three layers smaller in reality than 10 × 10 × 10?"],
      opts: [
        ["Een truc die één laag foppt, foppt vaak ook een andere", "A trick that fools one layer often fools another too"],
        ["Elke laag maakt het hele model een stuk trager", "Every layer makes the whole model a lot slower"],
        ["De derde laag staat in de praktijk meestal uit", "The third layer is usually switched off in practice"],
        ["Aanvallers mogen maar één enkele poging doen", "Attackers may only make one single attempt"]
      ],
      a: 0,
      why: ["Vermenigvuldigen klopt alleen bij onafhankelijke lagen. Lagen die op elkaar lijken, falen samen.", "Multiplying is only right with independent layers. Layers that resemble each other fail together."]
    },
    {
      q: ["Wat hoort bij een goede verdediging?", "What belongs to a good defence?"],
      opts: [
        ["Het model zelf leren weigeren", "Teaching the model itself to refuse"],
        ["Een filter op de vraag én op het antwoord", "A filter on the question and on the answer"],
        ["Vooraf red teamen en vondsten terug laten gaan in de training", "Red teaming beforehand and feeding findings back into training"],
        ["Gevonden lekken op internet zetten", "Posting found leaks on the internet"],
        ["Alleen vertrouwen op één heel goed filter", "Relying only on one very good filter"]
      ],
      a: [0, 1, 2],
      why: ["Lagen en vooraf testen maken een systeem sterker. Lekken meld je bij de maker, en één filter is één punt van falen.", "Layers and testing beforehand make a system stronger. Leaks are reported to the maker, and one filter is a single point of failure."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een kleine kans per poging wordt groot bij veel pogingen.", "A small chance per attempt becomes big with many attempts."],
    ["Verdediging in lagen helpt, zeker als de lagen van elkaar verschillen.", "Defence in layers helps, especially when the layers differ from each other."],
    ["Red teaming zoekt de zwakke plekken voordat aanvallers dat doen.", "Red teaming looks for the weak spots before attackers do."]
  ]
});
