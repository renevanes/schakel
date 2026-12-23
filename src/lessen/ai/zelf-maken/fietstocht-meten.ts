import { les } from '../../les';

export default les({
  slug: "ai-fiets-meten",
  titel: ["Begin met een vraag en metingen", "Start with a question and measurements"],
  doel: ["Kies een vraag waar een model antwoord op kan geven, verzamel metingen en haal eruit wat niet klopt.", "Choose a question a model can answer, collect measurements and take out what is wrong."],
  leer: ["Een model maken begint niet met rekenen maar met een vraag. Daarna verzamel je metingen met het goede antwoord erbij. Een foute meting haal je eruit of meet je opnieuw, want een model leert ook van fouten in de metingen.", "Making a model does not start with calculating but with a question. Then you collect measurements with the right answer included. A wrong measurement you remove or measure again, because a model also learns from mistakes in the measurements."],
  kaarten: [
    {
      kop: ["Hoe lang duurt mijn fietstocht?", "How long will my bike ride take?"],
      tekst: ["Je wilt op tijd ergens zijn en je weet hoeveel kilometer het is. Hoeveel minuten moet je dan eerder weg? Dat is een goede vraag voor een model: er gaat een getal in, de afstand, en er komt een getal uit, de tijd. In dit hoofdstuk maak je dat model helemaal zelf, van de eerste meting tot de laatste toets. Alles wat je daarbij doet, komt terug bij de grote modellen, alleen kun je het hier nog natellen.", "You want to be somewhere on time and you know how many kilometres it is. How many minutes earlier should you leave? That is a good question for a model: a number goes in, the distance, and a number comes out, the time. In this chapter you make that model entirely yourself, from the first measurement to the last test. Everything you do here comes back in the big models, only here you can still check it by counting."],
      bouwer: ["De invoer is de afstand in kilometers. De uitvoer is de tijd in minuten. Een model dat een getal voorspelt, werkt anders dan een model dat kiest, zoals wel of niet fietsen. Bij een getal kun je er een beetje naast zitten, en dat is vaak goed genoeg.", "The input is the distance in kilometres. The output is the time in minutes. A model that predicts a number works differently from a model that chooses, such as cycling or not cycling. With a number you can be a little off, and that is often good enough."],
      maker: ["Een getal voorspellen heet regressie, een soort kiezen heet classificatie. Hier is het y = f(x), met x de afstand en y de tijd. Kies de vraag zo dat je x kent op het moment dat je y wilt weten, anders heb je in het gebruik niets aan het model.", "Predicting a number is called regression, choosing a kind is called classification. Here it is y = f(x), with x the distance and y the time. Choose the question so that you know x at the moment you want y, otherwise the model is of no use in practice."]
    },
    {
      kop: ["Meten is voorbeelden verzamelen", "Measuring is collecting examples"],
      tekst: ["Een model leert van voorbeelden waar het goede antwoord bij staat. Hier is een voorbeeld gewoon een rit: zo ver, en zo lang duurde het. We gebruiken vijf verzonnen ritten: 1 kilometer in 6 minuten, 2 in 10, 3 in 13, 5 in 22 en 6 in 25. Fiets je zelf, dan kun je straks je eigen ritten invullen. Meer ritten is beter, maar vooral verschillende: tien keer dezelfde rit leert je weinig over een langere.", "A model learns from examples that include the right answer. Here an example is simply a ride: this far, and it took this long. We use five made-up rides: 1 kilometre in 6 minutes, 2 in 10, 3 in 13, 5 in 22 and 6 in 25. If you cycle yourself, you can fill in your own rides later. More rides is better, but above all different ones: ten times the same ride tells you little about a longer one."],
      heel: ['maker'], bouwer: ["Elke rit is één voorbeeld met een invoer (kilometers) en een goed antwoord (minuten), het label. Kies afstanden die ver uit elkaar liggen. Vijf ritten van precies 3 kilometer vertellen niets over wat er gebeurt als je verder gaat.", "Each ride is one example with an input (kilometres) and a right answer (minutes), the label. Choose distances that lie far apart. Five rides of exactly 3 kilometres tell you nothing about what happens when you go further."],
      maker: ["De voorbeelden zijn paren (x, y): (1, 6), (2, 10), (3, 13), (5, 22) en (6, 25). Hoe groter de spreiding in x, hoe nauwkeuriger je de helling van de lijn kunt bepalen. Meer ritten middelen toeval weg, zoals een stoplicht dat net op rood sprong.", "The examples are pairs (x, y): (1, 6), (2, 10), (3, 13), (5, 22) and (6, 25). The greater the spread in x, the more precisely you can determine the slope of the line. More rides average out chance, such as a traffic light that just turned red."]
    },
    {
      kop: ["Kijk eerst naar je metingen", "Look at your measurements first"],
      tekst: ["Bij één rit van 3 kilometer liep de klok door toen de fiets al stil stond. Er staat 45 minuten, terwijl de rit van 5 kilometer maar 22 duurde. Dat kan niet kloppen. Een model ziet dat niet zelf: het probeert ook bij die foute rit te passen. Daarom kijk jij eerst, en meet je de rit opnieuw. Gooi een rit alleen weg als je weet wat er misging, niet omdat hij je niet bevalt.", "On one ride of 3 kilometres the clock kept running after the bike had stopped. It says 45 minutes, while the ride of 5 kilometres took only 22. That cannot be right. A model does not notice this by itself: it tries to fit the wrong ride too. So you look first, and measure that ride again. Only throw out a ride if you know what went wrong, not because you do not like it."],
      bouwer: ["Een punt dat ver van de rest ligt, heet een uitschieter. Reken hem na per kilometer: 45 minuten voor 3 kilometer is 15 minuten per kilometer, terwijl de andere ritten tussen 4 en 6 zitten. Haal een uitschieter alleen weg als je weet dat er iets misging.", "A dot that lies far from the rest is called an outlier. Check it per kilometre: 45 minutes for 3 kilometres is 15 minutes per kilometre, while the other rides are between 4 and 6. Only remove an outlier if you know that something went wrong."],
      maker: ["Met de foute rit erbij wordt de beste lijn 3,1 minuten per kilometer plus 11 vaste minuten, in plaats van 3,9 plus 2. Eén van de vijf punten trekt de lijn dus helemaal scheef. Dat komt doordat de fout in het kwadraat telt. Weghalen omdat een punt niet uitkomt, zonder reden, is vals spelen.", "With the wrong ride included, the best line becomes 3.1 minutes per kilometre plus 11 fixed minutes, instead of 3.9 plus 2. So one of the five dots pulls the line completely crooked. That is because the error counts squared. Removing a dot because it does not suit you, without a reason, is cheating."]
    },
    {
      kop: ["Houd twee ritten achter", "Keep two rides back"],
      tekst: ["Laat het model niet alles zien. Leg een paar ritten apart en gebruik ze pas aan het eind. Daarmee toets je of het model ook klopt voor een rit die het nog nooit zag. Doe je dat niet, dan weet je alleen dat het zijn eigen voorbeelden goed kent. Wij houden een rit van 4 en een van 8 kilometer achter. Het is net een proefwerk: met de antwoorden erbij haalt iedereen een tien.", "Do not show the model everything. Set a few rides aside and use them only at the end. With those you test whether the model is also right for a ride it has never seen. If you do not, you only know that it knows its own examples well. We keep back a ride of 4 and one of 8 kilometres. It is like a test: with the answers beside you, everyone gets full marks."],
      bouwer: ["De ritten om van te leren heten oefenvoorbeelden, de achtergehouden ritten zijn de toets. Kies ze vooraf, voordat je het model ziet. Anders kies je ongemerkt ritten die toevallig goed uitkomen.", "The rides to learn from are called practice examples, the ones kept back are the test. Choose them beforehand, before you see the model. Otherwise you will, without noticing, pick rides that happen to come out well."],
      maker: ["Bij grote verzamelingen gaat vaak zo’n tien tot twintig procent apart. Met zeven ritten is een toets van twee erg klein: één toevallig snelle rit verandert het oordeel. Dan laat je om de beurt één rit weg, train je op de rest en neem je het gemiddelde van alle toetsen.", "With large collections often about ten to twenty percent is set aside. With seven rides a test of two is very small: one ride that happens to be fast changes the verdict. In that case you leave out one ride at a time, train on the rest and take the average of all tests."]
    },
    {
      kop: ["Meet steeds hetzelfde", "Measure the same thing every time"],
      tekst: ["Spreek met jezelf af wat je meet. Begint de tijd als je opstapt, of al als je je jas pakt? Rijd je steeds op dezelfde fiets? Als je dat door elkaar haalt, leert het model een mengsel dat nergens goed bij past. Schrijf het op, dan weet je later ook waar je model voor bedoeld is. Ook grote bedrijven gaan hier de mist in, als twee mensen hetzelfde woord anders invullen.", "Agree with yourself on what you measure. Does the time start when you get on, or already when you grab your coat? Do you always ride the same bike? If you mix that up, the model learns a blend that fits nothing well. Write it down, so later you also know what your model is meant for. Large companies go wrong here too, when two people fill in the same word differently."],
      bouwer: ["In onze ritten loopt de klok van de voordeur tot de fiets op slot staat. Daardoor zit er in elke rit een beetje tijd die niets met de afstand te maken heeft. Onthoud dat, want dat stukje vind je straks terug in het model.", "In our rides the clock runs from the front door until the bike is locked. So every ride contains a little time that has nothing to do with the distance. Remember that, because you will find that bit again in the model."],
      maker: ["Een beschrijving bij de metingen hoort bij vakwerk: wie mat wat, wanneer, waarmee, en waarvoor is het niet bedoeld. Grote verzamelingen voor AI krijgen zo’n beschrijving ook. Zonder die tekst gebruikt iemand jouw fietsritten later misschien voor een voorspelling over lopen.", "A description with the measurements is part of good work: who measured what, when, with what, and what it is not meant for. Large collections for AI get such a description too. Without that text, someone may later use your bike rides for a prediction about walking."]
    }
  ],
  proef: {
    w: "fietsmeten",
    kop: ["Proefje: verzamel goede ritten", "Try it: collect good rides"],
    tekst: ["Hier staan vijf ritten, als punt en als lijst. Bij één rit liep de klok door. Je kunt ook de lijst leegmaken en je eigen ritten invullen.", "Here are five rides, as dots and as a list. On one ride the clock kept running. You can also empty the list and fill in your own rides."],
    opdracht: ["Haal de foute rit weg en zet de nieuwe meting erbij: 3 kilometer in 13 minuten. Of vul vijf eigen ritten in.", "Remove the wrong ride and add the new measurement: 3 kilometres in 13 minutes. Or fill in five rides of your own."]
  },
  vragen: [
    {
      q: ["Waarom meet je ritten van verschillende afstanden?", "Why do you measure rides of different distances?"],
      opts: [
        ["Zo ziet het model wat verder fietsen met de tijd doet", "That way the model sees what cycling further does to the time"],
        ["Zo wordt het model vanzelf sneller in het rekenen", "That way the model automatically calculates faster"],
        ["Omdat een model elke afstand maar één keer mag zien", "Because a model may see each distance only once"],
        ["Omdat korte ritten altijd verkeerd gemeten worden", "Because short rides are always measured wrongly"]
      ],
      a: 0,
      why: ["Zijn alle ritten even lang, dan valt er geen verband te leren tussen afstand en tijd.", "If all rides are equally long, there is no link between distance and time to learn."]
    },
    {
      q: ["In je lijst staat 3 kilometer in 45 minuten. De klok liep door. Wat doe je?", "Your list says 3 kilometres in 45 minutes. The clock kept running. What do you do?"],
      opts: [
        ["De rit opnieuw meten", "Measure the ride again"],
        ["Hem laten staan, het model merkt het wel", "Leave it, the model will notice"],
        ["Alle andere ritten ook langer maken", "Make all other rides longer too"],
        ["Het model twee keer zo lang laten oefenen", "Let the model practise twice as long"]
      ],
      a: 0,
      why: ["Een model past zich ook aan foute metingen aan. Dat moet jij dus voor zijn.", "A model adapts to wrong measurements too. So you have to be ahead of that."]
    },
    {
      q: ["Welke twee dingen horen bij goed meten?", "Which two things are part of good measuring?"],
      opts: [
        ["Steeds op hetzelfde moment de klok starten", "Always starting the clock at the same moment"],
        ["Een paar ritten achterhouden voor de toets", "Keeping a few rides back for the test"],
        ["Alleen ritten bewaren die goed uitkomen", "Only keeping rides that suit you"],
        ["Zo veel mogelijk ritten van dezelfde afstand rijden", "Riding the same distance as often as possible"]
      ],
      a: [0, 1],
      why: ["Ritten weglaten omdat ze niet uitkomen, geeft een model dat te mooi lijkt.", "Leaving out rides because they do not suit you gives a model that looks too good."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een model begint met een vraag: wat gaat erin en wat komt eruit?", "A model starts with a question: what goes in and what comes out?"],
    ["Elk voorbeeld is een meting met het goede antwoord erbij.", "Each example is a measurement with the right answer included."],
    ["Bekijk je metingen zelf, want een model leert ook van foute.", "Look at your measurements yourself, because a model also learns from wrong ones."]
  ]
});
