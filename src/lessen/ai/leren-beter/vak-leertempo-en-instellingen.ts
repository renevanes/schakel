import { les } from '../../les';

export default les({
  slug: "ai-vak-leertempo-en-instellingen",
  titel: ["Het leertempo plannen en instellingen zoeken", "Planning the learning rate and searching settings"],
  doel: ["Zie waarom het leertempo eerst oploopt en daarna daalt, en hoe je met weinig pogingen goede instellingen vindt.", "See why the learning rate first rises and then falls, and how you find good settings with few attempts."],
  leer: ["Begin voorzichtig, leer dan snel en eindig rustig. Zoek instellingen willekeurig in plaats van in een rooster, want maar een paar instellingen doen er echt toe.", "Start carefully, then learn fast and finish calmly. Search settings at random instead of in a grid, because only a few settings really matter."],
  kaarten: [
    {
      kop: ["Eerst opwarmen", "Warming up first"],
      tekst: ["Aan het begin zijn de gewichten willekeurig en de hellingen groot en rommelig. Als je dan meteen grote stappen zet, kan het leren ontsporen. Daarom laat je het leertempo de eerste paar duizend stappen langzaam oplopen van 0 naar zijn hoogste waarde. Je doet hetzelfde als je in een vreemde auto stapt: de eerste bochten neem je rustig, tot je voelt hoe hij reageert. Zonder opwarmen moet je een training soms helemaal opnieuw beginnen.", "At the start the weights are random and the slopes are big and messy. If you take big steps straight away, learning can derail. That is why you let the learning rate rise slowly from 0 to its highest value over the first few thousand steps. You do the same when you get into an unfamiliar car: you take the first bends calmly, until you feel how it responds. Without warming up you sometimes have to start a training run all over again."],
      bouwer: ["Dit heet warm-up. Bij Adam is het extra nuttig, omdat de schatting van de gemiddelde helling in het kwadraat aan het begin nog op heel weinig stappen berust en daardoor onbetrouwbaar is.", "This is called warm-up. With Adam it is extra useful, because the estimate of the average squared slope at the start is still based on very few steps and is therefore unreliable."],
      maker: ["Een lineaire warm-up over 1 tot 2 procent van de stappen is gangbaar: η(t) = η_max × t ÷ T_warm. Bij post-norm-transformers was warm-up noodzakelijk; met pre-norm kan het korter, maar het blijft een goedkope verzekering.", "A linear warm-up over 1 to 2 percent of the steps is common: η(t) = η_max × t ÷ T_warm. For post-norm transformers warm-up was essential; with pre-norm it can be shorter, but it remains a cheap insurance."]
    },
    {
      kop: ["Daarna langzaam afbouwen", "Then slowly winding down"],
      tekst: ["Grote stappen brengen je snel in de buurt van het dal, maar daar stuiter je heen en weer. Kleinere stappen laten je rustig naar de bodem zakken. Daarom laat je het leertempo na het opwarmen geleidelijk dalen, tot bijna 0 aan het eind. De fout zakt dan op het laatst nog flink. Zo parkeer je ook: vlot de straat in, en de laatste meter heel langzaam.", "Big steps bring you close to the valley fast, but there you bounce back and forth. Smaller steps let you sink calmly to the bottom. That is why you let the learning rate fall gradually after the warm-up, to almost 0 at the end. The error then still drops a lot at the very end. That is also how you park: briskly into the street, and the last metre very slowly."],
      bouwer: ["Dit heet een leertempo-schema (learning rate schedule). Een veelgebruikt schema volgt een halve cosinus: eerst daalt het langzaam, in het midden sneller en aan het eind weer langzaam.", "This is called a learning rate schedule. A widely used schedule follows half a cosine: first it falls slowly, faster in the middle and slowly again at the end."],
      maker: ["Cosinus: η(t) = η_min + ½(η_max − η_min)(1 + cos(π × t ÷ T)). Een nadeel is dat je T vooraf moet weten. Warm-up-stable-decay houdt het tempo lang gelijk en bouwt pas de laatste 10 tot 20 procent af; dan kun je vanaf een tussenpunt verder trainen.", "Cosine: η(t) = η_min + ½(η_max − η_min)(1 + cos(π × t ÷ T)). A drawback is that you have to know T in advance. Warm-up-stable-decay keeps the rate constant for a long time and only winds down in the last 10 to 20 percent; then you can continue training from an intermediate point."]
    },
    {
      kop: ["Het hoogste leertempo vinden", "Finding the highest learning rate"],
      tekst: ["Hoe hoog mag het leertempo worden? Een snelle test: leer een paar honderd stappen en laat het tempo daarbij steeds een beetje groter worden, van heel klein tot heel groot. Kijk waar de fout het snelst daalt, en waar hij ontploft. Kies een tempo net onder die ontploffing. Die test kost maar een paar minuten en bespaart je vaak dagen aan mislukte pogingen.", "How high may the learning rate go? A quick test: learn for a few hundred steps and make the rate a little bigger each time, from very small to very large. See where the error drops fastest, and where it explodes. Choose a rate just below that explosion. That test takes only a few minutes and often saves you days of failed attempts."],
      bouwer: ["Dit heet een leertempo-test (learning rate range test). Omdat leertempo’s over vele groottes verschillen, zet je ze op een logaritmische schaal: 0,0001, 0,001, 0,01, 0,1.", "This is called a learning rate range test. Because learning rates differ over many orders of magnitude, you put them on a logarithmic scale: 0.0001, 0.001, 0.01, 0.1."],
      maker: ["Het beste leertempo hangt af van de breedte van het netwerk. Met een aangepaste parametrisering (µP) blijft het optimale tempo gelijk als je het model breder maakt. Dan zoek je het op een klein model en neem je het over voor het grote, wat veel rekentijd scheelt.", "The best learning rate depends on the width of the network. With an adjusted parametrisation (µP) the optimal rate stays the same when you make the model wider. Then you search for it on a small model and carry it over to the big one, which saves a lot of compute."]
    },
    {
      kop: ["Rooster of willekeurig?", "Grid or random?"],
      tekst: ["Stel je hebt negen pogingen voor twee instellingen: het leertempo en hoeveel je weglaat. In een rooster van 3 bij 3 probeer je maar drie verschillende leertempo’s. Kies je negen punten willekeurig, dan probeer je negen verschillende leertempo’s. Omdat het leertempo veel meer uitmaakt dan het weglaten, vind je zo meestal een beter punt. Toeval wint hier van netjes.", "Suppose you have nine attempts for two settings: the learning rate and how much you leave out. In a 3 by 3 grid you try only three different learning rates. If you choose nine points at random, you try nine different learning rates. Because the learning rate matters much more than the dropping out, you usually find a better point that way. Chance beats neatness here."],
      bouwer: ["Dit is grid search tegenover random search. Bij instellingen die er weinig toe doen, verspil je in een rooster pogingen aan dingen die niets veranderen. Willekeurig zoeken bekijkt elke instelling op veel meer waarden.", "This is grid search versus random search. With settings that matter little, a grid wastes attempts on things that change nothing. Random search looks at every setting at many more values."],
      maker: ["Bergstra en Bengio lieten in 2012 zien dat willekeurig zoeken meestal wint, omdat de score vaak maar van een paar instellingen sterk afhangt (lage effectieve dimensie). Slimmere methoden leren van eerdere pogingen waar het goed gaat (bayesiaanse optimalisatie) of stoppen slechte pogingen vroeg (successive halving).", "Bergstra and Bengio showed in 2012 that random search usually wins, because the score often depends strongly on only a few settings (low effective dimension). Smarter methods learn from earlier attempts where things go well (Bayesian optimisation) or stop poor attempts early (successive halving)."]
    },
    {
      kop: ["Eerlijk vergelijken", "Comparing fairly"],
      tekst: ["Elke poging kies je op de aparte stapel voorbeelden, nooit op de toets. En één poging is toeval: met een ander zaadje voor het toeval kan dezelfde instelling een procent beter of slechter uitvallen. Vind je een verbetering van een half procent, train dan een paar keer opnieuw voor je het gelooft. Zo leer je ook niets uit één keer gooien met een dobbelsteen.", "You choose every attempt on the separate pile of examples, never on the test. And one attempt is chance: with a different seed for the randomness the same setting can come out a percent better or worse. If you find an improvement of half a percent, train a few more times before you believe it. You learn nothing from one throw of a dice either."],
      bouwer: ["Hyperparameters kies je op de validatieset. Pas helemaal aan het eind meet je één keer op de testset. Draai elke instelling met drie tot vijf verschillende seeds en kijk naar het gemiddelde en de spreiding.", "You choose hyperparameters on the validation set. Only right at the end do you measure once on the test set. Run every setting with three to five different seeds and look at the average and the spread."],
      maker: ["Als je honderd instellingen probeert, is de beste op de validatieset deels geluk: hij is optimistisch geschat. Hoe meer je zoekt, hoe groter dat effect. Rapporteer daarom ook hoeveel je gezocht hebt, en vergelijk methoden met evenveel zoekwerk.", "If you try a hundred settings, the best on the validation set is partly luck: its estimate is optimistic. The more you search, the bigger that effect. So also report how much you searched, and compare methods with the same amount of search effort."]
    },
    {
      kop: ["Wat je bijhoudt tijdens het leren", "What you track during learning"],
      tekst: ["Tijdens het leren houd je een paar getallen in de gaten: de oefenfout, de fout op de aparte stapel, het leertempo en hoe groot de hellingen zijn. Daalt de fout niet, dan is het tempo vaak te laag. Springt hij op en neer, dan te hoog. Zo zie je vroeg of een poging de moeite waard is. Een mislukte poging stop je dan na een uur, in plaats van na drie dagen.", "During learning you keep an eye on a few numbers: the practice error, the error on the separate pile, the learning rate and how big the slopes are. If the error does not drop, the rate is often too low. If it jumps up and down, too high. That way you see early on whether an attempt is worth it. You then stop a failed attempt after an hour, instead of after three days."],
      bouwer: ["Men zet deze getallen in grafieken die tijdens het trainen bijwerken. Een gladde, dalende oefenfout en een validatiefout die meedaalt, is wat je wilt zien. Een kloof die groeit, wijst op overfitting.", "These numbers are put in charts that update during training. A smooth, falling training error and a validation error that falls along with it is what you want to see. A gap that grows points to overfitting."],
      maker: ["Bij grote modellen voorspellen schaalwetten de eindfout uit kleine proefruns. Wijkt een grote run in de eerste procenten af van die voorspelling, dan klopt er vaak iets niet aan de data of de instellingen, en stopt men liever vroeg dan dat men maanden rekentijd verspilt.", "For large models, scaling laws predict the final error from small trial runs. If a large run deviates from that prediction in the first few percent, something is often wrong with the data or the settings, and it is better to stop early than to waste months of compute."]
    },
    {
      kop: ["Groter model, kleiner tempo", "Bigger model, smaller rate"],
      tekst: ["Een leertempo dat bij een klein model goed werkt, is bij een groot model vaak te hoog. Elk gewicht krijgt dan meer ingangen, en kleine duwtjes tellen samen hard op. Instellingen zoeken op een groot model is duur. Daarom schalen makers de beginwaarden en het leertempo zo mee met de breedte, dat het beste tempo op een klein model ook bij het grote past.", "A learning rate that works well for a small model is often too high for a large one. Each weight then gets more inputs, and small pushes add up hard. Searching for settings on a large model is expensive. That is why makers scale the starting values and the learning rate with the width, so that the best rate on a small model also fits the large one."],
      heel: ['bouwer'], bouwer: ["Hoe breder een laag, hoe meer kleine veranderingen er samen in één uitkomst terechtkomen. Met een vaste regel voor hoe het leertempo per laag krimpt als de laag breder wordt, kun je instellingen op een klein model zoeken en overzetten naar het grote.", "The wider a layer, the more small changes end up together in one output. With a fixed rule for how the learning rate per layer shrinks as the layer gets wider, you can search for settings on a small model and transfer them to the large one."],
      maker: ["Met standaard parametrisatie schuift het optimale leertempo met de breedte. μP (maximal update parametrization) schaalt initialisatie en leertempo per laag zodat de optimale hyperparameters breedte-onafhankelijk worden. Dat heet μTransfer: afstemmen op een klein model, toepassen op een groot.", "With standard parametrisation the optimal learning rate shifts with width. μP (maximal update parametrization) scales initialisation and learning rate per layer so that the optimal hyperparameters become independent of width. That is called μTransfer: tune on a small model, apply to a large one."]
    }
  ],
  proef: {
    w: "diepZoeken",
    kop: ["Proefje: negen pogingen", "Try it: nine attempts"],
    tekst: ["De score hangt vooral af van het leertempo en een beetje van hoeveel je weglaat. Je mag negen pogingen doen. Kies of je in een rooster zoekt of willekeurig, en kijk welke beste score je vindt.", "The score depends mostly on the learning rate and a little on how much you leave out. You may make nine attempts. Choose whether you search in a grid or at random, and see which best score you find."],
    opdracht: ["Vind met negen pogingen een score van minstens 0,9.", "Find a score of at least 0.9 with nine attempts."]
  },
  vragen: [
    {
      q: ["Waarom laat je het leertempo aan het begin langzaam oplopen?", "Why do you let the learning rate rise slowly at the start?"],
      opts: [
        ["De hellingen zijn dan nog groot en rommelig", "The slopes are still big and messy then"],
        ["Aan het begin is de fout al bijna 0", "At the start the error is already almost 0"],
        ["Dan hoeft het netwerk minder rondes te leren", "Then the network needs fewer rounds of learning"],
        ["Een hoog tempo kost aan het begin meer geheugen", "A high rate costs more memory at the start"]
      ],
      a: 0,
      why: ["Met willekeurige gewichten kunnen grote stappen het leren laten ontsporen.", "With random weights, big steps can make learning derail."]
    },
    {
      q: ["Je hebt negen pogingen in een rooster van 3 bij 3. Hoeveel verschillende leertempo’s probeer je?", "You have nine attempts in a 3 by 3 grid. How many different learning rates do you try?"],
      opts: [
        ["3", "3"],
        ["9", "9"],
        ["6", "6"],
        ["1", "1"]
      ],
      a: 0,
      why: ["Elk leertempo komt drie keer terug, met een andere tweede instelling.", "Every learning rate comes back three times, with a different second setting."]
    },
    {
      q: ["Een nieuwe instelling scoort een half procent beter in één poging. Wat doe je?", "A new setting scores half a percent better in one attempt. What do you do?"],
      opts: [
        ["Een paar keer opnieuw trainen met ander toeval", "Train a few more times with different randomness"],
        ["Meteen meten op de testset", "Measure on the test set straight away"],
        ["Het leertempo verdubbelen en nog eens kijken", "Double the learning rate and look again"],
        ["Aannemen dat het beter is en doorgaan", "Assume it is better and carry on"]
      ],
      a: 0,
      why: ["Een half procent kan toeval zijn; met meerdere seeds zie je of het echt is.", "Half a percent can be chance; with several seeds you see whether it is real."]
    },
    {
      q: ["Zet het leertempo tijdens een training in de goede volgorde.", "Put the learning rate during a training run in the right order."],
      opts: [
        ["Bijna 0 bij de start", "Almost 0 at the start"],
        ["Langzaam oplopen", "Rising slowly"],
        ["Hoogste waarde", "Highest value"],
        ["Geleidelijk dalen", "Falling gradually"],
        ["Bijna 0 aan het eind", "Almost 0 at the end"]
      ],
      why: ["Eerst opwarmen tot het hoogste tempo, dan afbouwen tot bijna niets.", "First warm up to the highest rate, then wind down to almost nothing."],
      kind: "order"
    }
  ],
  kern: [
    ["Het leertempo warmt eerst op en bouwt daarna geleidelijk af tot bijna 0.", "The learning rate first warms up and then gradually winds down to almost 0."],
    ["Willekeurig zoeken probeert meer waarden van de instelling die er echt toe doet.", "Random search tries more values of the setting that really matters."],
    ["Een kleine verbetering geloof je pas na een paar runs met ander toeval.", "You only believe a small improvement after a few runs with different randomness."]
  ]
});
