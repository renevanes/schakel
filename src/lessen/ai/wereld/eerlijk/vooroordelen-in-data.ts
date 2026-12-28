import { les } from '../../../les.ts';

export default les({
  slug: "ai-wereld-vooroordelen-in-data",
  titel: ["Vooroordelen in de data", "Bias in the data"],
  doel: ["Ontdek hoe een AI-systeem oneerlijk wordt zonder dat iemand dat wil, en waar je die oneerlijkheid kunt vinden.", "Discover how an AI system becomes unfair without anyone wanting it, and where you can find that unfairness."],
  leer: ["Een model leert van voorbeelden uit het verleden. Zijn die scheef, te eenzijdig of vol oude keuzes, dan wordt het model dat ook. Je vindt het door per groep te meten hoe vaak het systeem fout zit.", "A model learns from examples from the past. If those are skewed, one-sided or full of old choices, the model becomes so too. You find it by measuring per group how often the system is wrong."],
  kaarten: [
    {
      kop: ["Leren van het verleden", "Learning from the past"],
      tekst: ["Stel dat een bedrijf een computer leert welke sollicitanten goed zijn, met de cv’s van mensen die het de afgelopen tien jaar aannam. Nam het bedrijf vooral mannen aan, dan leert de computer dat mannen beter passen. Niemand heeft dat zo bedoeld. Het systeem kopieert gewoon wat er vroeger gebeurde. Het lijkt zelfs eerlijk, want een computer heeft toch geen mening? Juist daardoor valt het minder op dan bij een mens.", "Suppose a company teaches a computer which applicants are good, using the job applications of people it hired over the past ten years. If the company mainly hired men, the computer learns that men fit better. Nobody intended that. The system simply copies what happened in the past. It even seems fair, because a computer has no opinion, does it? That is exactly why it stands out less than with a person."],
      bouwer: ["Dit gebeurde echt: in 2018 werd bekend dat Amazon was gestopt met een sollicitatieprogramma dat cv’s met het woord vrouwen lager beoordeelde.", "This really happened: in 2018 it became known that Amazon had stopped a recruitment program that rated applications containing the word women lower."],
      maker: ["Het model leerde dat woorden die vaker bij vrouwen voorkwamen samenhingen met niet aangenomen worden. Zulke woorden weghalen hielp niet genoeg, omdat andere kenmerken als vervanger dienden: een verschijnsel dat proxyvariabelen heet.", "The model learned that words appearing more often with women were linked to not being hired. Removing such words did not help enough, because other features served as a substitute: a phenomenon called proxy variables."]
    },
    {
      kop: ["Te weinig voorbeelden", "Too few examples"],
      tekst: ["Een systeem dat vooral foto’s van mensen met een lichte huid zag, herkent mensen met een donkere huid slechter. Een spraakherkenner die vooral standaardtaal hoorde, verstaat een dialect of accent minder goed. Wie weinig in de voorbeelden zit, krijgt een slechter werkend systeem. Dat is oneerlijk, ook al was het niet de bedoeling. Meer verschillende voorbeelden helpt vaak meteen.", "A system that mainly saw photos of people with light skin recognises people with dark skin worse. A speech recogniser that mainly heard standard language understands a dialect or accent less well. Whoever is barely in the examples gets a system that works worse. That is unfair, even if it was not intended. More varied examples often help at once."],
      bouwer: ["Dit heet een scheve of niet-representatieve dataset: sommige groepen zitten er veel minder in dan in het echt.", "This is called a skewed or unrepresentative dataset: some groups are in it much less than in reality."],
      maker: ["Onderzoek naar spraakherkenning van grote bedrijven vond in 2020 bijna twee keer zoveel fouten bij zwarte sprekers als bij witte sprekers in de Verenigde Staten. De onderzoekers wezen vooral op te weinig gevarieerde opnames in de trainingsdata.", "Research into speech recognition by large companies found in 2020 almost twice as many errors for black speakers as for white speakers in the United States. The researchers pointed mainly to too little variety in the recordings in the training data."]
    },
    {
      kop: ["Meten per groep", "Measuring per group"],
      tekst: ["Een systeem kan gemiddeld heel goed werken en toch voor één groep slecht. Negentig procent goed klinkt mooi, maar als het voor ouderen maar zestig procent is, merken zij dat elke dag. Daarom kijk je niet alleen naar het gemiddelde. Je meet apart hoe vaak het fout gaat voor mannen, vrouwen, jong, oud en mensen uit verschillende landen. Pas dan zie je wie er buiten valt.", "A system can work very well on average and still badly for one group. Ninety per cent right sounds good, but if it is only sixty per cent for older people, they notice that every day. That is why you do not only look at the average. You measure separately how often it goes wrong for men, women, young, old and people from different countries. Only then do you see who is left out."],
      bouwer: ["Dit heet een biasaudit: een onderzoek naar of een systeem voor alle groepen ongeveer even goed werkt. Eerlijk kun je op meer manieren meten: even vaak goed voor elke groep, of even vaak onterecht verdacht. Allebei tegelijk lukt meestal niet, dus je moet kiezen.", "This is called a bias audit: an investigation of whether a system works roughly equally well for all groups. You can measure fairness in several ways: right equally often for each group, or wrongly suspected equally often. Both at once usually fails, so you have to choose."],
      maker: ["Er bestaan meerdere maten voor eerlijkheid, zoals gelijke foutkansen of gelijke kans op een ja per groep. Die kun je wiskundig niet allemaal tegelijk halen als groepen verschillen; je moet dus kiezen wat je eerlijk vindt.", "There are several measures of fairness, such as equal error rates or equal chance of a yes per group. Mathematically you cannot achieve all of them at once when groups differ; so you have to choose what you consider fair."]
    },
    {
      kop: ["Ook taalmodellen", "Language models too"],
      tekst: ["Ook chatbots leren vooroordelen uit hun teksten. Vraag een beeldmaker om een plaatje van een arts, en je kreeg lange tijd vooral witte mannen. Vraag om een verpleegkundige, en je kreeg vooral vrouwen. Makers sturen daar nu op bij, maar helemaal weg krijgen ze het niet, omdat het in de teksten van de hele wereld zit. Let er zelf eens op bij een plaatje: wie staat erop, en wie nooit?", "Chatbots also learn biases from their texts. Ask an image maker for a picture of a doctor, and for a long time you mainly got white men. Ask for a nurse, and you mainly got women. Makers now steer against this, but they cannot get rid of it completely, because it is in the texts of the whole world. Watch for it yourself in a picture: who is in it, and who never is?"],
      bouwer: ["Makers testen hun modellen met lijsten vragen over groepen mensen en kijken of de antwoorden verschillen. Te hard bijsturen kan ook misgaan, met plaatjes die historisch nergens op slaan.", "Makers test their models with lists of questions about groups of people and see whether the answers differ. Steering too hard can also go wrong, with pictures that make no historical sense."],
      maker: ["In 2024 maakte een beeldmaker historische figuren zo divers dat het feitelijk onjuist werd; de functie werd tijdelijk uitgezet. Bijsturen op eerlijkheid en trouw blijven aan de werkelijkheid moeten dus samen worden afgewogen.", "In 2024 an image maker made historical figures so diverse that it became factually wrong; the feature was temporarily switched off. Steering for fairness and staying true to reality therefore have to be weighed together."]
    },
    {
      kop: ["Wat helpt", "What helps"],
      tekst: ["Oneerlijkheid kun je kleiner maken. Zorg dat alle groepen goed in de voorbeelden zitten. Meet per groep, niet alleen gemiddeld. Laat mensen die het systeem raakt meedenken. Kijk na de start of het in het echt anders uitpakt. En houd een mens bij beslissingen die er echt toe doen. Klaar ben je er nooit mee: de wereld verandert, en de voorbeelden worden vanzelf weer ouder. Zet het dus elk jaar opnieuw in de agenda.", "Unfairness can be reduced. Make sure all groups are well represented in the examples. Measure per group, not only on average. Let people affected by the system take part in the thinking. Check after the start whether it turns out differently in reality. And keep a person involved in decisions that really matter. You are never done with it: the world changes, and the examples grow old by themselves. So put it in the diary again every year."],
      bouwer: ["Organisaties kunnen hun systeem laten toetsen door een buitenstaander. In Nederland helpt het Impact Assessment Mensenrechten en Algoritmes (IAMA) overheden daarbij.", "Organisations can have their system assessed by an outsider. In the Netherlands the Human Rights and Algorithms Impact Assessment (IAMA) helps governments with this."],
      maker: ["De Europese AI-verordening eist voor hoogrisicosystemen dat trainingsdata relevant, representatief en zo foutloos mogelijk is, en dat aanbieders onderzoeken op mogelijke vooringenomenheid.", "The European AI Act requires for high-risk systems that training data is relevant, representative and as error-free as possible, and that providers examine it for possible bias."]
    }
  ],
  proef: {
    w: "ai-wereld-p-bias",
    kop: ["Waar zit het probleem?", "Where is the problem?"],
    tekst: ["Zeven oneerlijke systemen. Komt het door oude keuzes in de data, of doordat een groep te weinig in de voorbeelden zat?", "Seven unfair systems. Is it caused by old choices in the data, or because a group was too rarely in the examples?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom kan een sollicitatieprogramma vrouwen lager beoordelen, zonder dat iemand dat wil?", "Why can a recruitment program rate women lower without anyone wanting it?"],
      opts: [
        ["Het leerde van wie er vroeger werd aangenomen", "It learned from who was hired in the past"],
        ["Het programma kan de namen in een brief niet lezen", "The program cannot read the names in a letter"],
        ["Vrouwen sturen kortere brieven", "Women send shorter letters"],
        ["Het bedrijf zette een knop verkeerd", "The company set a button wrong"]
      ],
      a: 0,
      why: ["Werden er vroeger vooral mannen aangenomen, dan leert het model dat patroon.", "If mainly men were hired in the past, the model learns that pattern."]
    },
    {
      q: ["Een systeem is gemiddeld 90 procent goed. Waarom is dat niet genoeg om te weten of het eerlijk is?", "A system is 90 per cent right on average. Why is that not enough to know whether it is fair?"],
      opts: [
        ["Voor één groep kan het veel slechter werken", "For one group it can work much worse"],
        ["Negentig procent is altijd te weinig", "Ninety per cent is always too little"],
        ["Gemiddelden bestaan niet bij AI", "Averages do not exist with AI"],
        ["Het moet honderd procent zijn", "It must be a hundred per cent"]
      ],
      a: 0,
      why: ["Een goed gemiddelde kan een slechte uitkomst voor een kleinere groep verbergen. Meet daarom per groep.", "A good average can hide a bad outcome for a smaller group. So measure per group."]
    },
    {
      q: ["Wat maakt een systeem eerlijker?", "What makes a system fairer?"],
      opts: [
        ["Alle groepen goed in de voorbeelden", "All groups well in the examples"],
        ["Per groep meten hoe vaak het fout gaat", "Measuring per group how often it errs"],
        ["Het systeem sneller laten rekenen", "Making the system calculate faster"],
        ["Minder mensen laten meekijken naar de uitkomst", "Letting fewer people check the outcome"]
      ],
      a: [0, 1],
      why: ["Goede voorbeelden en meten per groep helpen. Sneller maken of minder controle niet.", "Good examples and measuring per group help. Making it faster or less checking do not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een model leert oude keuzes en scheve voorbeelden gewoon mee.", "A model simply learns old choices and skewed examples along."],
    ["Wie weinig in de voorbeelden zit, krijgt een slechter werkend systeem.", "Whoever is barely in the examples gets a system that works worse."],
    ["Meet per groep, niet alleen gemiddeld, en houd een mens bij belangrijke besluiten.", "Measure per group, not only on average, and keep a person in important decisions."]
  ]
});
