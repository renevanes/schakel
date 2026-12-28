import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-de-fotowedstrijd",
  titel: ["De fotowedstrijd die alles veranderde", "The photo contest that changed everything"],
  doel: ["Ontdek hoe miljoenen foto’s, duizenden thuiswerkers en een chip voor games samen zorgden voor de doorbraak van 2012.", "Discover how millions of photos, thousands of home workers and a chip for games together caused the breakthrough of 2012."],
  leer: ["De doorbraak van 2012 kwam niet door één geniaal idee. Drie dingen kwamen samen: een enorme verzameling foto’s met namen, videokaarten die snel rekenen, en een oud soort netwerk dat eindelijk genoeg te eten kreeg.", "The breakthrough of 2012 did not come from one brilliant idea. Three things came together: a huge collection of photos with names, graphics cards that calculate fast, and an old kind of network that finally got enough to eat."],
  kaarten: [
    {
      kop: ["Meer plaatjes, niet slimmere regels", "More pictures, not smarter rules"],
      tekst: ["Rond 2006 probeerden bijna alle onderzoekers een beter programma te maken om foto’s te herkennen. Ze oefenden met een paar duizend plaatjes in twintig soorten. Fei-Fei Li dacht andersom. Een kind ziet in zijn eerste jaren miljoenen beelden, dus misschien ligt het niet aan het programma, maar aan de voorbeelden. Zij wilde een foto-verzameling van bijna alles op de wereld. Veel collega’s vonden dat zonde van haar tijd, en geld krijgen lukte nauwelijks.", "Around 2006 almost all researchers were trying to make a better program for recognising photos. They practised with a few thousand pictures in twenty kinds. Fei-Fei Li thought the other way round. A child sees millions of images in its first years, so perhaps the problem is not the program, but the examples. She wanted a photo collection of almost everything in the world. Many colleagues thought it a waste of her time, and getting money hardly worked."],
      bouwer: ["Als lijst van wat er allemaal bestaat gebruikte ze WordNet, een woordenboek waarin woorden in een boom staan. Een poedel is een hond, een hond is een dier. Zo kreeg elke soort foto zijn eigen plek.", "As a list of what exists she used WordNet, a dictionary in which words are arranged in a tree. A poodle is a dog, a dog is an animal. That gave every kind of photo its own place."],
      maker: ["Met weinig data leert een groot netwerk de voorbeelden uit zijn hoofd: overleren (overfitting). Met veel data kan dat niet meer, en moet het wel een patroon vinden. Meer voorbeelden maken grotere modellen dus pas nuttig.", "With little data a large network learns the examples by heart: overfitting. With a lot of data it cannot do that any more, and has to find a pattern. So more examples are what makes larger models useful."]
    },
    {
      kop: ["Negentig jaar werk in twee jaar", "Ninety years of work in two years"],
      tekst: ["Van internet kon het team genoeg foto’s halen, maar iemand moest nakijken wat erop stond. Met studenten zou dat negentig jaar duren. Toen hoorde Li over een website waar mensen thuis kleine klusjes doen voor een paar cent. Zo keken 49 duizend mensen uit 167 landen naar 160 miljoen foto’s: staat hier een poedel op, ja of nee? In 2009 was ImageNet klaar om te laten zien. Het kreeg alleen een poster in een hoek van een congres.", "The team could get enough photos from the internet, but someone had to check what was in them. With students that would take ninety years. Then Li heard about a website where people do small jobs at home for a few cents. That way 49 thousand people from 167 countries looked at 160 million photos: is there a poodle in this one, yes or no? In 2009 ImageNet was ready to be shown. It only got a poster in a corner of a conference."],
      bouwer: ["Achter slimme AI zit dus veel mensenwerk dat je niet ziet. Dat is nog steeds zo: mensen beoordelen ook antwoorden van chatbots. Hoeveel ze verdienen en wat ze te zien krijgen, is een eerlijke vraag.", "So behind smart AI there is a lot of human work you do not see. That is still the case: people also judge answers from chatbots. How much they earn and what they get to see is a fair question."],
      maker: ["Meer mensen beoordeelden dezelfde foto. Bij een makkelijk woord waren er minder stemmen nodig dan bij een lastig hondenras, en dat aantal schatte het team per soort. Het eindresultaat was 14 miljoen foto’s in ruim 20 duizend soorten.", "Several people judged the same photo. An easy word needed fewer votes than a difficult dog breed, and the team estimated that number per kind. The final result was 14 million photos in over 20 thousand kinds."]
    },
    {
      kop: ["Een chip voor spelletjes", "A chip for games"],
      tekst: ["Een spel moet zestig keer per seconde miljoenen puntjes kleuren. Een gewone processor doet dat een voor een, veel te traag. Daarom heeft een videokaart duizenden kleine rekenaars die allemaal tegelijk een simpele som doen. En laat een neuraal netwerk nu net uit miljoenen simpele sommen bestaan. Vanaf 2007 kon je zo’n kaart ook voor iets anders programmeren. In 2009 trainde een groep er netwerken mee die tot zeventig keer sneller leerden.", "A game has to colour millions of dots sixty times a second. An ordinary processor does that one by one, far too slowly. That is why a graphics card has thousands of small calculators that all do a simple sum at the same time. And a neural network happens to consist of millions of simple sums. From 2007 you could also program such a card for something else. In 2009 a group used them to train networks that learned up to seventy times faster."],
      bouwer: ["De chip heet een gpu. Wat eerst een week duurde, was nu in een paar uur klaar. Dat is meer dan gemak: je kunt veel meer ideeën uitproberen, en je merkt eerder wat niet werkt.", "The chip is called a GPU. What first took a week was now finished in a few hours. That is more than convenience: you can try out many more ideas, and you notice sooner what does not work."],
      maker: ["Een laag van een netwerk is één grote matrixvermenigvuldiging, en elk getal van de uitkomst staat los van de andere. Dat verdeel je dus makkelijk. Nvidia maakte dit mogelijk met CUDA, uit 2007.", "One layer of a network is one large matrix multiplication, and each number of the result is independent of the others. So it is easy to divide up. Nvidia made this possible with CUDA, from 2007."]
    },
    {
      kop: ["2012: de grote sprong", "2012: the big leap"],
      tekst: ["Vanaf 2010 kon iedereen meedoen aan een wedstrijd met 1.000 soorten foto’s. Het beste programma zat in een kwart van de gevallen fout, ook als het vijf keer mocht raden. In 2012 kwam een team uit Toronto: Alex Krizhevsky, Ilya Sutskever en hun leraar Geoffrey Hinton. Hun netwerk rekende op twee videokaarten voor games en maakte 15 procent fouten. De nummer twee zat op 26. Zo’n sprong was in dit vak nog nooit vertoond.", "From 2010 anyone could take part in a contest with 1,000 kinds of photos. The best program was wrong in a quarter of the cases, even if it was allowed five guesses. In 2012 came a team from Toronto: Alex Krizhevsky, Ilya Sutskever and their teacher Geoffrey Hinton. Their network ran on two graphics cards for games and made 15 percent mistakes. The runner-up was at 26. Such a leap had never been seen in this field."],
      bouwer: ["Een jaar later gebruikte bijna iedereen een diep netwerk. Grote bedrijven kochten hele onderzoeksgroepen op. Sutskever hielp later mee OpenAI oprichten, het bedrijf achter ChatGPT. Eén wedstrijd veranderde zo een heel vak.", "A year later almost everyone used a deep network. Large companies bought up entire research groups. Sutskever later helped found OpenAI, the company behind ChatGPT. That is how one contest changed a whole field."],
      maker: ["AlexNet trainde vijf tot zes dagen op twee kaarten met elk 3 GB geheugen. De bouw leek op LeNet van LeCun. Nieuw waren vooral ReLU als activatie, dropout tegen overleren en veel extra foto’s door spiegelen en verschuiven.", "AlexNet trained for five to six days on two cards with 3 GB of memory each. The design resembled LeCun’s LeNet. New were mainly ReLU as activation, dropout against overfitting and many extra photos made by mirroring and shifting."]
    },
    {
      kop: ["De wedstrijd is uitgespeeld", "The contest is played out"],
      tekst: ["Daarna ging het hard. In 2015 zat een netwerk nog maar in 3,6 procent van de gevallen fout, beter dan een mens die het had geprobeerd. In 2017 stopte de wedstrijd, want er viel niets meer te winnen. Was zien daarmee opgelost? Nee. Zet een koe op het strand en sommige netwerken herkennen haar niet meer, omdat ze koeien alleen kenden met gras. Een meetlat die vol is, betekent dat je een nieuwe nodig hebt, niet dat het werk klaar is.", "After that it went fast. In 2015 a network was wrong in only 3.6 percent of the cases, better than a person who had tried it. In 2017 the contest stopped, because there was nothing left to win. Did that mean seeing was solved? No. Put a cow on the beach and some networks no longer recognise her, because they only knew cows with grass. A yardstick that is full means you need a new one, not that the work is done."],
      bouwer: ["Ook bleek dat de verzameling zelf niet eerlijk was. Bij foto’s van mensen stonden soms beledigende woorden, en rijke landen kwamen veel vaker voor. In 2019 haalde het team honderdduizenden van die foto’s weg.", "The collection itself also turned out not to be fair. Photos of people sometimes had insulting words with them, and rich countries appeared much more often. In 2019 the team removed hundreds of thousands of those photos."],
      maker: ["De winnaar van 2015, ResNet, had 152 lagen. Omwegen langs elke laag hielden het leersignaal in stand. Zulke omwegen zitten nu in elke transformer. Het artikel hoort bij de meest aangehaalde van deze eeuw.", "The 2015 winner, ResNet, had 152 layers. Bypasses around each layer kept the learning signal alive. Such bypasses are now in every transformer. The paper is among the most cited of this century."]
    }
  ],
  proef: {
    w: "ai-hist-de-fotowedstrijd-p",
    kop: ["Proefje: de weg naar de doorbraak", "Try it: the road to the breakthrough"],
    tekst: ["Vijf stappen tussen een idee en een vol geworden meetlat.", "Five steps between an idea and a yardstick that is full."],
    opdracht: ["Zet de stappen op volgorde, van eerst naar laatst.", "Put the steps in order, from first to last."]
  },
  vragen: [
    {
      q: ["Wat was het andere idee van Fei-Fei Li?", "What was Fei-Fei Li’s different idea?"],
      opts: [
        ["Niet het programma verbeteren, maar de voorbeelden", "Not improving the program, but the examples"],
        ["Foto’s laten herkennen door regels van ervaren fotografen", "Having photos recognised by rules from experienced photographers"],
        ["Alleen foto’s van katten en honden gebruiken", "Using only photos of cats and dogs"],
        ["Een wedstrijd zonder computers houden", "Holding a contest without computers"]
      ],
      a: 0,
      why: ["Een kind ziet miljoenen beelden. Een programma kreeg er maar een paar duizend.", "A child sees millions of images. A program only got a few thousand."]
    },
    {
      q: ["Welke dingen kwamen samen in 2012?", "Which things came together in 2012?"],
      opts: [
        ["Miljoenen foto’s met de juiste naam erbij", "Millions of photos with the right name attached"],
        ["Videokaarten die heel veel sommen tegelijk doen", "Graphics cards that do a great many sums at once"],
        ["Een regelboek van artsen en schakers", "A rulebook by doctors and chess players"],
        ["Een computer die zelf ging nadenken over foto’s", "A computer that began to think about photos by itself"]
      ],
      a: [0, 1],
      why: ["Het derde stuk was een oud soort netwerk, dat van LeCun uit 1989.", "The third piece was an old kind of network, LeCun’s from 1989."],
      kind: "multiple"
    },
    {
      q: ["Een netwerk herkent een koe op het strand niet. Hoe kan dat?", "A network does not recognise a cow on the beach. How is that possible?"],
      opts: [
        ["In de voorbeelden stonden koeien bijna altijd in gras", "In the examples cows were almost always in grass"],
        ["Koeien zien er op het strand heel anders uit dan in een wei", "Cows look very different on the beach than in a field"],
        ["Het netwerk heeft nog nooit een koe gezien", "The network has never seen a cow"],
        ["Zand is te licht voor een camera", "Sand is too bright for a camera"]
      ],
      a: 0,
      why: ["Het had het gras meegeleerd als aanwijzing. Een hoge score op een toets laat dat niet zien.", "It had learned the grass as a clue. A high score on a test does not show that."]
    }
  ],
  kern: [
    ["ImageNet draaide het om: meer voorbeelden in plaats van slimmere regels.", "ImageNet turned it round: more examples instead of smarter rules."],
    ["Videokaarten voor games bleken precies goed voor neurale netwerken.", "Graphics cards for games turned out to be just right for neural networks."],
    ["Een volle meetlat betekent niet dat het probleem is opgelost.", "A yardstick that is full does not mean the problem is solved."]
  ]
});
