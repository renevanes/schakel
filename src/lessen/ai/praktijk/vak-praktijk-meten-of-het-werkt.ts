import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-praktijk-meten-of-het-werkt",
  titel: ["Meten of het werkt", "Measuring whether it works"],
  doel: ["Ontdek hoe je meet of je AI-toepassing goede antwoorden geeft, en of een wijziging hem beter of slechter maakt.", "Discover how you measure whether your AI application gives good answers, and whether a change makes it better or worse."],
  leer: ["Een paar keer proberen en denken dat het goed gaat, is niet genoeg. Je maakt een testset: vragen met wat een goed antwoord is. Na elke wijziging aan instructie, model of zoeker draai je de hele set opnieuw en vergelijk je de score.", "Trying a few times and thinking it goes well is not enough. You make a test set: questions with what a good answer is. After every change to instruction, model or searcher you run the whole set again and compare the score."],
  kaarten: [
    {
      kop: ["Een testset met vragen", "A test set with questions"],
      tekst: ["Verzamel veertig tot honderd echte vragen die je toepassing moet kunnen. Zet bij elke vraag wat een goed antwoord is, of waar het in moet staan. Neem ook lastige vragen mee, en vragen waarop het juiste antwoord is: dat weet ik niet. Verzin ze niet zelf achter je bureau: haal ze uit echte mails of gesprekken, met de typefouten erin. Mensen vragen dingen anders dan jij denkt, en juist die vormen wil je testen.", "Collect forty to a hundred real questions your application must handle. Put next to each question what a good answer is, or what it must contain. Include tricky questions too, and questions where the right answer is: I do not know. Do not make them up at your desk: take them from real emails or conversations, typing errors included. People ask things differently from what you think, and those are exactly the forms you want to test."],
      bouwer: ["De beste vragen komen van echte gebruikers en uit fouten die al gemaakt zijn. Elke fout die je vindt, wordt een nieuwe testvraag, zodat hij niet terugkomt.", "The best questions come from real users and from mistakes that were already made. Every mistake you find becomes a new test question, so it does not come back."],
      maker: ["Houd de testset apart van alles waarmee je de toepassing bijstelt, net als bij het eerlijk meten van een model. Wie zijn instructie net zo lang aanpast tot deze veertig vragen goed gaan, meet daarna vooral hoe goed hij deze veertig kent.", "Keep the test set apart from everything you use to adjust the application, just like when fairly measuring a model. Whoever adjusts their instruction until these forty questions go right mostly measures afterwards how well they know these forty."]
    },
    {
      kop: ["Automatisch nakijken", "Checking automatically"],
      tekst: ["Sommige antwoorden kijk je met gewone code na: staat het juiste getal erin, noemt het de goede bron, is het korter dan honderd woorden. Dat gaat snel en is altijd hetzelfde. Begin hier altijd mee, want elke vraag die je zo kunt toetsen, hoeft niemand meer te lezen. Let wel op flauwe missers: ‘€ 12,50’ en ‘twaalf euro vijftig’ zijn allebei goed, en je code moet dat ook vinden. Een simpele controle die altijd draait, is meer waard dan een slimme die je vergeet.", "Some answers you check with ordinary code: is the right number in it, does it name the right source, is it shorter than a hundred words. That is fast and always the same. Always start with this, because nobody has to read a question you can test this way. Do watch out for silly misses: ‘€12.50’ and ‘twelve euros fifty’ are both right, and your code has to agree. A simple check that always runs is worth more than a clever one you forget."],
      bouwer: ["Een score is het aantal goede antwoorden gedeeld door het totaal. 34 van de 40 goed is 85 procent. Schrijf ook het aantal vragen erbij. Met 40 vragen kan één toevalstreffer al ruim twee procent schelen, dus een klein verschil zegt nog niets.", "A score is the number of right answers divided by the total. 34 out of 40 right is 85 percent. Also write down the number of questions. With 40 questions a single lucky hit already makes over two percent difference, so a small gap means nothing yet."],
      maker: ["Met 40 vragen is het verschil tussen 85 en 90 procent maar twee vragen: dat kan toeval zijn. Draai elke vraag een paar keer, omdat een model niet altijd hetzelfde antwoordt, en kijk naar de vragen die veranderden in plaats van alleen naar het totaal.", "With 40 questions the difference between 85 and 90 percent is only two questions: that can be chance. Run each question a few times, because a model does not always answer the same, and look at the questions that changed instead of only at the total."]
    },
    {
      kop: ["Een model als nakijker", "A model as checker"],
      tekst: ["Of een antwoord vriendelijk is of de vraag echt beantwoordt, kun je niet met een simpele regel nakijken. Dan laat je een tweede taalmodel nakijken, met een duidelijke lijst: wat telt als goed, wat als fout. Vertrouw die nakijker niet blind: kijk er eerst zelf dertig na en vergelijk. Zijn jullie het vaak oneens, dan is de lijst niet duidelijk genoeg. Een model vindt lange antwoorden ook al snel beter.", "Whether an answer is friendly or really answers the question, you cannot check with a simple rule. Then you let a second language model check it, with a clear list: what counts as right, what as wrong. Do not trust that marker blindly: first mark thirty yourself and compare. If you often disagree, the list is not clear enough. A model also tends to prefer long answers."],
      bouwer: ["Zo’n nakijker is snel en goedkoop, maar niet perfect. Kijk daarom zelf een deel na en vergelijk: zijn jij en de nakijker het meestal eens?", "Such a checker is fast and cheap, but not perfect. So check a part yourself and compare: do you and the checker usually agree?"],
      maker: ["Modellen als nakijker hebben bekende voorkeuren: ze vinden langere antwoorden beter, hun eigen soort antwoorden beter en het eerste van twee antwoorden vaak beter. Vraag liever om goed of fout per punt dan om een cijfer van 1 tot 10, en wissel de volgorde bij vergelijken.", "Models as checkers have known preferences: they find longer answers better, their own kind of answers better and often the first of two answers better. Rather ask for right or wrong per point than for a mark from 1 to 10, and swap the order when comparing."]
    },
    {
      kop: ["Elke wijziging opnieuw meten", "Measuring every change again"],
      tekst: ["Je past de instructie aan om één fout op te lossen. Is alles nu beter? Niet altijd: soms gaan er twee andere vragen juist mis. Daarom draai je na elke wijziging de hele testset opnieuw. Schrijf er elke keer bij wat je veranderde en wat de score werd, al is het in een simpel lijstje. Zo zie je na een maand welke ideeën echt hielpen, en kun je terug naar een oude versie als een nieuwe tegenvalt.", "You adjust the instruction to fix one mistake. Is everything better now? Not always: sometimes two other questions go wrong instead. That is why you run the whole test set again after every change. Each time write down what you changed and what the score became, even if it is just a simple list. After a month you then see which ideas really helped, and you can go back to an old version if a new one disappoints."],
      bouwer: ["Dat geldt ook als de aanbieder een nieuwe versie van het model uitbrengt. Een nieuw model is gemiddeld beter, maar kan net jouw vragen anders aanpakken.", "That also applies when the provider releases a new version of the model. A new model is better on average, but may handle exactly your questions differently."],
      maker: ["Zet de testset in je bouwstraat, net als gewone tests: een wijziging die de score meer dan een paar procent laat zakken, gaat niet live. Bewaar per run de antwoorden, zodat je kunt zien welke vragen omvielen.", "Put the test set in your build pipeline, just like ordinary tests: a change that drops the score by more than a few percent does not go live. Keep the answers per run, so you can see which questions toppled over."]
    },
    {
      kop: ["Blijven kijken na de start", "Keep watching after launch"],
      tekst: ["Ook als je toepassing live staat, blijf je meten. Laat gebruikers met een duim aangeven of een antwoord hielp, en lees regelmatig een paar gesprekken na. Zo vind je vragen waar je testset nog niets van wist. Voeg elke nieuwe misser toe aan de set, dan maak je dezelfde fout nooit ongemerkt twee keer. Vraag gebruikers wel of je mag meelezen, en haal namen eruit.", "Even when your application is live, you keep measuring. Let users show with a thumb whether an answer helped, and regularly read through a few conversations. That way you find questions your test set did not know about yet. Add every new miss to the set, and you never make the same mistake twice unnoticed. Do ask users whether you may read along, and take out names."],
      bouwer: ["Let op privacy: gesprekken bevatten vaak persoonlijke dingen. Lees alleen na wat gebruikers goedvonden, en haal namen en nummers eruit.", "Mind privacy: conversations often contain personal things. Only read through what users agreed to, and take out names and numbers."],
      maker: ["Meet naast goed of fout ook hoe lang een antwoord duurt, hoeveel het kost en hoe vaak het model weigert terwijl het had moeten helpen. Een toepassing die nooit iets fout zegt omdat hij bijna alles weigert, scoort op juistheid goed en is toch onbruikbaar.", "Besides right or wrong, also measure how long an answer takes, how much it costs and how often the model refuses when it should have helped. An application that never says anything wrong because it refuses almost everything scores well on correctness and is still useless."]
    },
    {
      kop: ["Een voorbeeld: van 72 naar 82 procent", "An example: from 72 to 82 per cent"],
      tekst: ["Een testset heeft 50 vragen. De toepassing doet er 36 goed: 72 procent. Je past de instructie aan. Nu gaan 7 vragen goed die eerst fout gingen, maar 2 vragen die goed waren, gaan nu fout. Dat geeft 41 goed: 82 procent. Beter, maar kijk wel naar die twee. Bij 50 vragen telt elke vraag voor 2 procent. Een verschil van één of twee kan dus ook gewoon toeval zijn.", "A test set has 50 questions. The application gets 36 right: 72 per cent. You change the instruction. Now 7 questions that went wrong go right, but 2 questions that were right now go wrong. That gives 41 right: 82 per cent. Better, but do look at those two. With 50 questions each question counts for 2 per cent. So a difference of one or two may simply be chance."],
      bouwer: ["Houd een tabel bij met elke vraag en per versie goed of fout. Dan zie je niet alleen het totaal, maar ook welke vragen omvielen. Die twee kunnen juist de belangrijkste vragen zijn.", "Keep a table with every question and, per version, right or wrong. Then you see not just the total but also which questions flipped. Those two may be the most important questions of all."],
      maker: ["Weeg vragen als ze niet even zwaar zijn: een fout antwoord over medicijnen telt zwaarder dan een te lang antwoord. Rapporteer naast de score het aantal verbeterd en het aantal achteruit, zodat een netto plus geen ernstige achteruitgang verbergt.", "Weight questions if they are not equally important: a wrong answer about medicines counts more than an answer that is too long. Report the number improved and the number worse next to the score, so a net gain does not hide a serious step back."]
    },
    {
      kop: ["Fouten in soorten", "Mistakes in kinds"],
      tekst: ["Een score zegt hoeveel er misgaat, maar niet wat. Lees daarom de foute antwoorden en zet ze in groepjes. Klopte een feit niet? Werd de goede tekst niet gevonden? Weigerde het model? Was het antwoord te lang? Het grootste groepje laat zien wat je als eerste moet verbeteren. Vaak blijkt dan dat de helft van de fouten dezelfde oorzaak heeft. Dat is goed nieuws: één verbetering, en je bent er in één keer een heleboel kwijt.", "A score says how much goes wrong, but not what. So read the wrong answers and sort them into groups. Was a fact wrong? Was the right text not found? Did the model refuse? Was the answer too long? The biggest group shows what to improve first. Often half the errors then turn out to have the same cause. That is good news: one improvement, and you get rid of a whole lot at once."],
      bouwer: ["Gaat het mis omdat de zoeker de goede tekst niet vond, dan helpt een betere instructie niet. Dan moet je de zoeker verbeteren. Meet daarom ook apart: stond het antwoord in de gevonden teksten?", "If it goes wrong because the search did not find the right text, a better instruction does not help. Then you have to improve the search. So also measure separately: was the answer in the texts that were found?"],
      maker: ["Meet elk deel van de keten apart: de zoeker op vindbaarheid (zat de goede tekst bij de beste vijf?), het model op trouw aan de gevonden tekst. Zo weet je welk deel de fout maakt, in plaats van alleen dat het eindantwoord fout was.", "Measure every part of the chain separately: the search on recall (was the right text among the top five?), the model on faithfulness to the text found. That way you know which part makes the mistake, instead of only that the final answer was wrong."]
    },
    {
      kop: ["Waarmee vergelijk je?", "What do you compare with?"],
      tekst: ["Is 82 procent goed? Dat hangt ervan af. Laat ook een paar mensen dezelfde testvragen beantwoorden, bijvoorbeeld collega’s die de vragen nu met de hand doen. Halen zij 80 procent, dan is 82 al een flinke hulp. Halen ze 98, dan nog niet. Kijk ook wat er bij een fout gebeurt: een collega zegt ‘dat zoek ik even uit’, terwijl een model soms rustig iets verzint. Dezelfde score kan dus toch meer schade doen.", "Is 82 per cent good? That depends. Let a few people answer the same test questions too, for example colleagues who now handle the questions by hand. If they get 80 per cent, 82 is already a real help. If they get 98, it is not yet. Also look at what happens when it goes wrong: a colleague says ‘let me find out’, while a model sometimes calmly makes something up. So the same score can still do more harm."],
      bouwer: ["Kijk ook naar wat een fout kost. Bij een tip voor een recept is een fout niet erg. Bij een vraag over een rekening wel. Daar laat je de toepassing liever zeggen dat hij het niet weet, of een mens meekijken.", "Also look at what a mistake costs. With a tip for a recipe a mistake does not matter much. With a question about a bill it does. There you would rather let the application say it does not know, or let a person check."],
      maker: ["Een eenvoudige vergelijking is ook nuttig: wat haalt het kaal model zonder zoeker, of een gewone zoekfunctie zonder model? Als je ingewikkelde opzet maar een paar procent beter scoort dan zo’n eenvoudige versie, is de extra moeite misschien niet waard.", "A simple comparison is useful too: what does the bare model score without search, or an ordinary search function without a model? If your complicated set-up scores only a few per cent better than such a simple version, the extra effort may not be worth it."]
    }
  ],
  proef: {
    w: "praktijkMeten",
    kop: ["Hoeveel procent?", "What percentage?"],
    tekst: ["Kies de score van de toepassing op de testset.", "Choose the score of the application on the test set."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom draai je na elke wijziging de hele testset opnieuw?", "Why do you run the whole test set again after every change?"],
      opts: [
        ["Een verbetering op één vraag kan andere vragen breken", "An improvement on one question can break other questions"],
        ["Een testset verloopt na één keer gebruiken", "A test set expires after being used once"],
        ["Het model onthoudt de testvragen anders niet", "Otherwise the model does not remember the test questions"],
        ["De aanbieder verplicht het bij elke aanroep", "The provider requires it with every call"]
      ],
      a: 0,
      why: ["Alleen de hele set laat zien of het netto beter is.", "Only the whole set shows whether it is better overall."]
    },
    {
      q: ["Van 50 testvragen gaan er 45 goed. Wat is de score?", "Out of 50 test questions 45 go right. What is the score?"],
      opts: [
        ["90 procent", "90 percent"],
        ["45 procent", "45 percent"],
        ["95 procent", "95 percent"],
        ["85 procent", "85 percent"]
      ],
      a: 0,
      why: ["45 / 50 = 0,9.", "45 / 50 = 0.9."]
    },
    {
      q: ["Waar let je op als een model antwoorden nakijkt? Kies er twee.", "What do you watch for when a model checks answers? Choose two."],
      opts: [
        ["Het vindt langere antwoorden vaak beter", "It often finds longer answers better"],
        ["Je kijkt zelf een deel na om te vergelijken", "You check a part yourself to compare"],
        ["Het is altijd precies even streng als een mens", "It is always exactly as strict as a person"],
        ["Het mag de testvragen zelf bedenken en nakijken", "It may invent and check the test questions itself"]
      ],
      a: [0, 1],
      why: ["Een nakijker heeft voorkeuren; vergelijk met je eigen oordeel.", "A checker has preferences; compare with your own judgement."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een testset met echte vragen en goede antwoorden laat zien of je toepassing werkt.", "A test set with real questions and good answers shows whether your application works."],
    ["Draai na elke wijziging de hele set opnieuw en kijk welke vragen veranderden.", "Run the whole set again after every change and look at which questions changed."],
    ["Een model als nakijker is handig, maar vergelijk het met je eigen oordeel.", "A model as checker is handy, but compare it with your own judgement."]
  ]
});
