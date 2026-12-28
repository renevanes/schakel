import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-evalueren",
  titel: ["Een model eerlijk meten", "Measuring a model fairly"],
  doel: ["Meet hoe goed een model echt is, met cijfers die niet liegen: precisie, vangst en een foutmarge.", "Measure how good a model really is, with numbers that do not lie: precision, recall and a margin of error."],
  leer: ["Je meet een model op voorbeelden die het nooit zag, telt vier soorten uitkomsten en kiest een drempel die past bij wat een fout kost.", "You measure a model on examples it never saw, count four kinds of outcomes and choose a threshold that fits what a mistake costs."],
  kaarten: [
    {
      kop: ["Nooit nakijken met je oefenstof", "Never check with your practice material"],
      tekst: ["Een model dat zijn voorbeelden uit het hoofd leert, scoort daarop perfect en kan toch niets nieuws. Daarom verdeel je je voorbeelden vooraf. Van 10 000 mails gebruik je er 8000 om te leren, 1000 om instellingen te kiezen en 1000 voor de eindtoets. Die laatste bekijk je pas helemaal aan het eind. Kijk je er vaker in, dan ga je er ongemerkt je keuzes op aanpassen, en is het geen eerlijke toets meer.", "A model that learns its examples by heart scores perfectly on them and still cannot do anything new. That is why you split your examples in advance. Of 10,000 emails you use 8000 to learn, 1000 to choose settings and 1000 for the final test. You look at that last group only at the very end. If you look at them more often, you start adjusting your choices to them without noticing, and it is no longer a fair test."],
      bouwer: ["De drie groepen heten trainingsset, validatieset en testset. Met de validatieset kies je bijvoorbeeld de leersnelheid of het aantal lagen. Kijk je te vaak naar de testset, dan pas je je keuzes er ongemerkt op aan en wordt de score te mooi.", "The three groups are called training set, validation set and test set. With the validation set you choose, for example, the learning rate or the number of layers. If you look at the test set too often, you quietly tune your choices to it and the score becomes too good."],
      maker: ["Bij weinig gegevens gebruik je k-voudige kruisvalidatie: verdeel in k stukken, train k keer op k − 1 stukken en meet op het overgebleven stuk, en neem het gemiddelde. Let op lekken: dezelfde klant of dezelfde dag in train en test maakt de score te optimistisch. Bij tijdreeksen splits je op tijd.", "With little data you use k-fold cross-validation: split into k parts, train k times on k − 1 parts and measure on the remaining part, and take the average. Watch for data leakage: the same customer or the same day in train and test makes the score too optimistic. With time series you split by time."]
    },
    {
      kop: ["Vier soorten uitkomsten", "Four kinds of outcomes"],
      tekst: ["Een spamfilter kan op vier manieren uitkomen. Het vangt echte spam, het geeft vals alarm bij een gewone mail, het mist spam, of het laat een gewone mail terecht door. Bij twintig mails en een drempel van 0,5 tel je: 8 gevangen, 3 vals alarm, 1 gemist en 8 terecht doorgelaten. Samen is dat weer twintig. Teken het als een vakje van twee bij twee: links wat het was, boven wat het filter zei.", "A spam filter can turn out in four ways. It catches real spam, it raises a false alarm on an ordinary email, it misses spam, or it rightly lets an ordinary email through. With twenty emails and a threshold of 0.5 you count: 8 caught, 3 false alarms, 1 missed and 8 rightly let through. Together that is twenty again. Draw it as a box of two by two: on the left what it was, on top what the filter said."],
      bouwer: ["Dit heet de verwarringstabel (confusion matrix), met terecht positief, vals positief, vals negatief en terecht negatief. Uit deze vier getallen reken je alle andere maten uit. Bij meer dan twee klassen wordt het een tabel van klassen bij klassen.", "This is called the confusion matrix, with true positive, false positive, false negative and true negative. From these four numbers you calculate all other measures. With more than two classes it becomes a table of classes by classes."],
      maker: ["Afkortingen: TP, FP, FN en TN. Bij veel klassen bereken je de maten per klasse en middel je ze: macro (elke klasse even zwaar) of micro (elk voorbeeld even zwaar). Macro laat zien of zeldzame klassen slecht gaan, micro wordt gedomineerd door de grote klassen.", "Abbreviations: TP, FP, FN and TN. With many classes you calculate the measures per class and average them: macro (every class equally heavy) or micro (every example equally heavy). Macro shows whether rare classes go badly, micro is dominated by the large classes."]
    },
    {
      kop: ["Precisie en vangst", "Precision and recall"],
      tekst: ["Precisie zegt: van alles wat het filter spam noemt, hoeveel is echt spam? Hier 8 van 11, dus 0,73. Vangst zegt: van alle echte spam, hoeveel heeft het filter gevonden? Hier 8 van 9, dus 0,89. Een goed filter scoort op allebei hoog. Alleen op de ene letten is makkelijk vals spelen: noem je alles spam, dan is de vangst perfect, maar ben je al je gewone mail kwijt. Daarom horen die twee altijd samen genoemd te worden.", "Precision says: of everything the filter calls spam, how much is really spam? Here 8 of 11, so 0.73. Recall says: of all real spam, how much did the filter find? Here 8 of 9, so 0.89. A good filter scores high on both. Watching only one makes cheating easy: call everything spam and the recall is perfect, but you have lost all your ordinary email. That is why the two should always be given together."],
      bouwer: ["Precisie = TP ÷ (TP + FP) en vangst (recall) = TP ÷ (TP + FN). Eén getal dat beide combineert is de F1-score: het harmonisch gemiddelde 2 × P × R ÷ (P + R). Hier 2 × 0,73 × 0,89 ÷ 1,62 ≈ 0,80.", "Precision = TP ÷ (TP + FP) and recall = TP ÷ (TP + FN). One number that combines both is the F1 score: the harmonic mean 2 × P × R ÷ (P + R). Here 2 × 0.73 × 0.89 ÷ 1.62 ≈ 0.80."],
      maker: ["Het harmonisch gemiddelde straft een lage waarde zwaar: P = 1 en R = 0,1 geeft F1 ≈ 0,18, niet 0,55. Met F-beta weeg je vangst β keer zo zwaar. In de geneeskunde heet vangst gevoeligheid (sensitiviteit) en heet TN ÷ (TN + FP) specificiteit.", "The harmonic mean punishes a low value hard: P = 1 and R = 0.1 gives F1 ≈ 0.18, not 0.55. With F-beta you weigh recall β times as heavy. In medicine recall is called sensitivity and TN ÷ (TN + FP) is called specificity."]
    },
    {
      kop: ["De valkuil van een hoog percentage", "The trap of a high percentage"],
      tekst: ["Stel dat 95 van de 100 mails gewoon zijn. Een filter dat altijd zegt geen spam heeft dan 95 procent goed. Dat klinkt mooi, maar het vangt geen enkele spammail. Zeg dus nooit alleen hoeveel procent goed is. Vergelijk met zo’n dom model en kijk naar precisie en vangst. Bij een zeldzame ziekte speelt precies hetzelfde: ‘niemand is ziek’ klopt bijna altijd, en je hebt er niets aan.", "Suppose 95 of 100 emails are ordinary. A filter that always says not spam then gets 95 percent right. That sounds nice, but it catches not a single spam email. So never just say what percentage is right. Compare with such a dumb model and look at precision and recall. With a rare disease exactly the same thing happens: ‘nobody is ill’ is nearly always right, and it is no use to you."],
      bouwer: ["Het percentage goed heet nauwkeurigheid (accuracy). Bij scheve klassen is die misleidend. Het domme model dat altijd de grootste klasse kiest, heet de basislijn (baseline). Een echt model moet daar duidelijk boven zitten.", "The percentage right is called accuracy. With skewed classes it is misleading. The dumb model that always picks the biggest class is called the baseline. A real model must be clearly above it."],
      maker: ["Bij zeldzame gevallen, zoals fraude bij 1 op de 1000, zegt zelfs een goede vangst weinig over de precisie: 1 procent vals alarm geeft bij 1000 gewone gevallen 10 valse meldingen tegen 1 echte. Gebruik dan de precisie-vangstkromme en de oppervlakte eronder (PR-AUC).", "With rare cases, like fraud at 1 in 1000, even a good recall says little about precision: 1 percent false alarms gives 10 false reports against 1 real one per 1000 ordinary cases. Then use the precision-recall curve and the area under it (PR-AUC)."]
    },
    {
      kop: ["Waar leg je de drempel?", "Where do you put the threshold?"],
      tekst: ["Het model geeft elke mail een score van 0 tot 1. Jij kiest vanaf welke score het spam heet. Een hoge drempel geeft weinig vals alarm, maar je mist meer spam. Een lage drempel vangt bijna alles, maar gooit ook gewone mail weg. Wat beter is, hangt af van wat een fout kost. Bij spam mis je liever een keer niets belangrijks; bij een rookmelder heb je liever eens loos alarm.", "The model gives every email a score from 0 to 1. You choose from which score it is called spam. A high threshold gives few false alarms, but you miss more spam. A low threshold catches almost everything, but also throws away ordinary email. What is better depends on what a mistake costs. With spam you would rather not lose anything important; with a smoke alarm you would rather have a false alarm now and then."],
      bouwer: ["Zet je voor elke drempel de vangst uit tegen het deel vals alarm, dan krijg je de ROC-kromme. De oppervlakte eronder (AUC) is 1 voor een perfect model en 0,5 voor gokken. Een gemiste tumor is erger dan een extra controle, dus daar kies je een lage drempel.", "If you plot recall against the false alarm rate for every threshold, you get the ROC curve. The area under it (AUC) is 1 for a perfect model and 0.5 for guessing. A missed tumour is worse than an extra check, so there you choose a low threshold."],
      maker: ["Kosten maken de keuze exact: kies de drempel die FP × kosten_FP + FN × kosten_FN zo klein mogelijk maakt. Controleer ook of de scores als kans kloppen (kalibratie): van alle mails met score 0,8 moet ongeveer 80 procent spam zijn. Een betrouwbaarheidsdiagram laat dat zien.", "Costs make the choice exact: choose the threshold that makes FP × cost_FP + FN × cost_FN as small as possible. Also check whether the scores are right as probabilities (calibration): of all emails with score 0.8, about 80 percent should be spam. A reliability diagram shows that."]
    },
    {
      kop: ["Hoe zeker is je meting?", "How sure is your measurement?"],
      tekst: ["Een model haalt 90 procent goed op 100 testvoorbeelden. Met andere 100 voorbeelden was het misschien 87 of 93 geweest. De foutmarge reken je uit met de wortel van 0,9 × 0,1 ÷ 100 = 0,03. Twee keer die marge, 6 procentpunt, is een veilige grens. Bij 10 000 voorbeelden is het nog maar 0,6. Wint een nieuw model met één punt op honderd voorbeelden, dan zegt dat dus nog niets.", "A model gets 90 percent right on 100 test examples. With another 100 examples it might have been 87 or 93. You work out the margin of error with the square root of 0.9 × 0.1 ÷ 100 = 0.03. Twice that margin, 6 percentage points, is a safe limit. With 10,000 examples it is only 0.6. So if a new model wins by one point on a hundred examples, that says nothing yet."],
      bouwer: ["Die 0,03 is de standaardfout √(p × (1 − p) ÷ n). Een 95%-betrouwbaarheidsinterval is ongeveer p ± 2 standaardfouten. Verschillen twee modellen 1 procentpunt op 100 voorbeelden, dan weet je dus nog niets.", "That 0.03 is the standard error √(p × (1 − p) ÷ n). A 95% confidence interval is about p ± 2 standard errors. So if two models differ by 1 percentage point on 100 examples, you still know nothing."],
      maker: ["Vergelijk twee modellen op dezelfde testset met een gepaarde toets, zoals McNemar, die alleen kijkt naar voorbeelden waar ze het oneens zijn. Bootstrappen (steeds opnieuw trekken uit de testset) geeft een interval voor elke maat, ook F1. Train ook met meerdere startwaarden: de spreiding is vaak groter dan het verschil.", "Compare two models on the same test set with a paired test, like McNemar, which looks only at examples where they disagree. Bootstrapping (repeatedly drawing from the test set) gives an interval for any measure, F1 too. Also train with several seeds: the spread is often bigger than the difference."]
    },
    {
      kop: ["Taalmodellen meten", "Measuring language models"],
      tekst: ["Een taalmodel meet je met grote vragenlijsten, bijvoorbeeld duizenden examenvragen of programmeeropdrachten. Maar als die vragen op internet staan, heeft het model ze misschien al gelezen. Dan meet je geheugen, geen begrip. Daarom maken onderzoekers steeds nieuwe, geheime vragen. Een hoge score op een oude, bekende toets zegt daarom steeds minder. Probeer een model liever uit op je eigen vragen.", "You measure a language model with large question sets, for example thousands of exam questions or programming tasks. But if those questions are on the internet, the model may have already read them. Then you measure memory, not understanding. That is why researchers keep making new, secret questions. So a high score on an old, well-known test says less and less. It is better to try a model on your own questions."],
      bouwer: ["Zo’n vaste vragenlijst heet een benchmark. Het lekken van testvragen in de trainingsgegevens heet besmetting (contamination). Voor open antwoorden laat men mensen of een ander taalmodel kiezen welk antwoord beter is, en telt men de winsten.", "Such a fixed question set is called a benchmark. Test questions leaking into the training data is called contamination. For open answers, people or another language model choose which answer is better, and the wins are counted."],
      maker: ["Paarsgewijze voorkeuren worden met een Elo- of Bradley-Terry-model omgerekend naar één score per model. Een taalmodel als beoordelaar heeft eigen voorkeuren: voor lange antwoorden, voor de eerste positie en voor zichzelf. Wissel daarom de volgorde en controleer een steekproef met mensen.", "Pairwise preferences are converted into one score per model with an Elo or Bradley-Terry model. A language model as judge has its own preferences: for long answers, for the first position and for itself. So swap the order and check a sample with people."]
    },
    {
      kop: ["Mensen als scheidsrechter", "People as referees"],
      tekst: ["Bij een open vraag, zoals schrijf een gedicht, is er geen goed antwoord om mee te vergelijken. Dan laat je twee modellen dezelfde vraag beantwoorden, zonder te zeggen welk model wat schreef. Een mens kiest het betere antwoord. Na duizenden zulke keuzes krijg je een ranglijst, zoals bij schaken. Soms laat men een ander taalmodel kiezen, maar dat heeft eigen voorkeuren.", "With an open question, such as write a poem, there is no right answer to compare with. Then you let two models answer the same question, without saying which model wrote what. A person picks the better answer. After thousands of such choices you get a ranking, like in chess. Sometimes another language model is asked to choose, but it has preferences of its own."],
      bouwer: ["Paarsgewijs vergelijken werkt beter dan een cijfer geven: mensen zien sneller welk van twee beter is. Uit de winst en het verlies volgt een score per model. Een taalmodel als beoordelaar is goedkoop, maar kiest vaak het langste antwoord of het eerste dat het las.", "Comparing in pairs works better than giving a mark: people see faster which of two is better. A score per model follows from the wins and losses. A language model as a judge is cheap, but often picks the longest answer or the first one it read."],
      maker: ["Paarsgewijze voorkeuren worden met een Bradley-Terry- of Elo-model omgezet in een rangorde. LLM-as-a-judge heeft bekende vertekeningen: positie, lengte en voorkeur voor eigen stijl. Je controleert dat met verwisselde volgorde en een steekproef van menselijke oordelen.", "Pairwise preferences are turned into a ranking with a Bradley-Terry or Elo model. LLM-as-a-judge has known biases: position, length and preference for its own style. You check that with swapped order and a sample of human judgements."]
    }
  ],
  proef: {
    w: "drempel",
    kop: ["Proefje: kies de drempel van een spamfilter", "Try it: choose the threshold of a spam filter"],
    tekst: ["Twintig mails hebben een score van het model. Rood is echte spam, grijs is gewone mail. Schuif de drempel en kijk hoe vangst en precisie veranderen.", "Twenty emails have a score from the model. Red is real spam, grey is ordinary email. Slide the threshold and see how recall and precision change."],
    opdracht: ["Vang minstens 85 procent van de spam, met een precisie van minstens 0,70.", "Catch at least 85 percent of the spam, with a precision of at least 0.70."]
  },
  vragen: [
    {
      q: ["Een filter noemt 10 mails spam. Daarvan zijn er 8 echt spam. Wat is de precisie?", "A filter calls 10 emails spam. Of those, 8 are really spam. What is the precision?"],
      opts: [
        ["0,8", "0.8"],
        ["0,2", "0.2"],
        ["8", "8"],
        ["1,25", "1.25"]
      ],
      a: 0,
      why: ["Precisie is 8 goed van de 10 gemelde: 8 ÷ 10 = 0,8.", "Precision is 8 right out of the 10 reported: 8 ÷ 10 = 0.8."]
    },
    {
      q: ["Er zitten 20 spammails tussen. Het filter vindt er 15. Wat is de vangst?", "There are 20 spam emails among them. The filter finds 15. What is the recall?"],
      opts: [
        ["0,75", "0.75"],
        ["0,25", "0.25"],
        ["1,33", "1.33"],
        ["15", "15"]
      ],
      a: 0,
      why: ["Vangst is 15 gevonden van de 20 echte: 15 ÷ 20 = 0,75.", "Recall is 15 found out of the 20 real ones: 15 ÷ 20 = 0.75."]
    },
    {
      q: ["95 procent van de mails is gewoon. Een filter zegt altijd geen spam. Wat klopt?", "95 percent of the emails are ordinary. A filter always says not spam. What is true?"],
      opts: [
        ["Het heeft 95 procent goed, maar vangt geen spam", "It gets 95 percent right, but catches no spam"],
        ["Het is een goed filter, want 95 procent is hoog", "It is a good filter, because 95 percent is high"],
        ["Het heeft maar 5 procent goed, want het mist alles", "It gets only 5 percent right, because it misses everything"],
        ["Het heeft een hoge vangst van 95 procent", "It has a high recall of 95 percent"]
      ],
      a: 0,
      why: ["Een hoog percentage goed kan komen doordat bijna alles gewoon is. De vangst is 0.", "A high percentage right can come from almost everything being ordinary. The recall is 0."]
    },
    {
      q: ["Waarom meet je een model op voorbeelden die het tijdens het leren nooit zag?", "Why do you measure a model on examples it never saw while learning?"],
      opts: [
        ["Omdat het oefenvoorbeelden uit het hoofd kan leren", "Because it can learn practice examples by heart"],
        ["Omdat dat sneller rekent dan oude voorbeelden", "Because that calculates faster than old examples"],
        ["Omdat nieuwe voorbeelden makkelijker zijn om te scoren", "Because new examples are easier to score well on"],
        ["Omdat het model anders vergeet wat het leerde", "Because otherwise the model forgets what it learned"]
      ],
      a: 0,
      why: ["Op zijn oefenvoorbeelden kan een model perfect scoren zonder iets nieuws te kunnen. Alleen nieuwe voorbeelden laten zien wat het echt kan.", "On its practice examples a model can score perfectly without being able to do anything new. Only new examples show what it can really do."]
    }
  ],
  kern: [
    ["Meet een model op voorbeelden die het nooit zag.", "Measure a model on examples it has never seen."],
    ["Tel vier soorten uitkomsten: goed gevangen, vals alarm, gemist en terecht doorgelaten.", "Count four kinds of outcome: rightly caught, false alarm, missed and rightly let through."],
    ["Kies de drempel naar wat een fout kost; een hoog percentage goed kan misleiden.", "Choose the threshold by what a mistake costs; a high percentage correct can mislead."]
  ]
});
