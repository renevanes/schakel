import { les } from '../../les';

export default les({
  slug: "ai-vak-praktijk-meten-of-het-werkt",
  titel: ["Meten of het werkt", "Measuring whether it works"],
  doel: ["Ontdek hoe je meet of je AI-toepassing goede antwoorden geeft, en of een wijziging hem beter of slechter maakt.", "Discover how you measure whether your AI application gives good answers, and whether a change makes it better or worse."],
  leer: ["Een paar keer proberen en denken dat het goed gaat, is niet genoeg. Je maakt een testset: vragen met wat een goed antwoord is. Na elke wijziging aan instructie, model of zoeker draai je de hele set opnieuw en vergelijk je de score.", "Trying a few times and thinking it goes well is not enough. You make a test set: questions with what a good answer is. After every change to instruction, model or searcher you run the whole set again and compare the score."],
  kaarten: [
    {
      kop: ["Een testset met vragen", "A test set with questions"],
      tekst: ["Verzamel veertig tot honderd echte vragen die je toepassing moet kunnen. Zet bij elke vraag wat een goed antwoord is, of waar het in moet staan. Neem ook lastige vragen mee, en vragen waarop het juiste antwoord is: dat weet ik niet.", "Collect forty to a hundred real questions your application must handle. Put next to each question what a good answer is, or what it must contain. Include tricky questions too, and questions where the right answer is: I do not know."],
      bouwer: ["De beste vragen komen van echte gebruikers en uit fouten die al gemaakt zijn. Elke fout die je vindt, wordt een nieuwe testvraag, zodat hij niet terugkomt.", "The best questions come from real users and from mistakes that were already made. Every mistake you find becomes a new test question, so it does not come back."],
      maker: ["Houd de testset apart van alles waarmee je de toepassing bijstelt, net als bij het eerlijk meten van een model. Wie zijn instructie net zo lang aanpast tot deze veertig vragen goed gaan, meet daarna vooral hoe goed hij deze veertig kent.", "Keep the test set apart from everything you use to adjust the application, just like when fairly measuring a model. Whoever adjusts their instruction until these forty questions go right mostly measures afterwards how well they know these forty."]
    },
    {
      kop: ["Automatisch nakijken", "Checking automatically"],
      tekst: ["Sommige antwoorden kijk je met gewone code na: staat het juiste getal erin, noemt het de goede bron, is het korter dan honderd woorden. Dat gaat snel en is altijd hetzelfde.", "Some answers you check with ordinary code: is the right number in it, does it name the right source, is it shorter than a hundred words. That is fast and always the same."],
      bouwer: ["Een score is het aantal goede antwoorden gedeeld door het totaal. 34 van de 40 goed is 85 procent.", "A score is the number of right answers divided by the total. 34 out of 40 right is 85 percent."],
      maker: ["Met 40 vragen is het verschil tussen 85 en 90 procent maar twee vragen: dat kan toeval zijn. Draai elke vraag een paar keer, omdat een model niet altijd hetzelfde antwoordt, en kijk naar de vragen die veranderden in plaats van alleen naar het totaal.", "With 40 questions the difference between 85 and 90 percent is only two questions: that can be chance. Run each question a few times, because a model does not always answer the same, and look at the questions that changed instead of only at the total."]
    },
    {
      kop: ["Een model als nakijker", "A model as checker"],
      tekst: ["Of een antwoord vriendelijk is of de vraag echt beantwoordt, kun je niet met een simpele regel nakijken. Dan laat je een tweede taalmodel nakijken, met een duidelijke lijst: wat telt als goed, wat als fout.", "Whether an answer is friendly or really answers the question, you cannot check with a simple rule. Then you let a second language model check it, with a clear list: what counts as right, what as wrong."],
      bouwer: ["Zo’n nakijker is snel en goedkoop, maar niet perfect. Kijk daarom zelf een deel na en vergelijk: zijn jij en de nakijker het meestal eens?", "Such a checker is fast and cheap, but not perfect. So check a part yourself and compare: do you and the checker usually agree?"],
      maker: ["Modellen als nakijker hebben bekende voorkeuren: ze vinden langere antwoorden beter, hun eigen soort antwoorden beter en het eerste van twee antwoorden vaak beter. Vraag liever om goed of fout per punt dan om een cijfer van 1 tot 10, en wissel de volgorde bij vergelijken.", "Models as checkers have known preferences: they find longer answers better, their own kind of answers better and often the first of two answers better. Rather ask for right or wrong per point than for a mark from 1 to 10, and swap the order when comparing."]
    },
    {
      kop: ["Elke wijziging opnieuw meten", "Measuring every change again"],
      tekst: ["Je past de instructie aan om één fout op te lossen. Is alles nu beter? Niet altijd: soms gaan er twee andere vragen juist mis. Daarom draai je na elke wijziging de hele testset opnieuw.", "You adjust the instruction to fix one mistake. Is everything better now? Not always: sometimes two other questions go wrong instead. That is why you run the whole test set again after every change."],
      bouwer: ["Dat geldt ook als de aanbieder een nieuwe versie van het model uitbrengt. Een nieuw model is gemiddeld beter, maar kan net jouw vragen anders aanpakken.", "That also applies when the provider releases a new version of the model. A new model is better on average, but may handle exactly your questions differently."],
      maker: ["Zet de testset in je bouwstraat, net als gewone tests: een wijziging die de score meer dan een paar procent laat zakken, gaat niet live. Bewaar per run de antwoorden, zodat je kunt zien welke vragen omvielen.", "Put the test set in your build pipeline, just like ordinary tests: a change that drops the score by more than a few percent does not go live. Keep the answers per run, so you can see which questions toppled over."]
    },
    {
      kop: ["Blijven kijken na de start", "Keep watching after launch"],
      tekst: ["Ook als je toepassing live staat, blijf je meten. Laat gebruikers met een duim aangeven of een antwoord hielp, en lees regelmatig een paar gesprekken na. Zo vind je vragen waar je testset nog niets van wist.", "Even when your application is live, you keep measuring. Let users show with a thumb whether an answer helped, and regularly read through a few conversations. That way you find questions your test set did not know about yet."],
      bouwer: ["Let op privacy: gesprekken bevatten vaak persoonlijke dingen. Lees alleen na wat gebruikers goedvonden, en haal namen en nummers eruit.", "Mind privacy: conversations often contain personal things. Only read through what users agreed to, and take out names and numbers."],
      maker: ["Meet naast goed of fout ook hoe lang een antwoord duurt, hoeveel het kost en hoe vaak het model weigert terwijl het had moeten helpen. Een toepassing die nooit iets fout zegt omdat hij bijna alles weigert, scoort op juistheid goed en is toch onbruikbaar.", "Besides right or wrong, also measure how long an answer takes, how much it costs and how often the model refuses when it should have helped. An application that never says anything wrong because it refuses almost everything scores well on correctness and is still useless."]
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
