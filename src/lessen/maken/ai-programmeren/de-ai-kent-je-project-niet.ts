import { les } from '../../les.ts';

export default les({
  slug: "prog-ai-de-ai-kent-je-project-niet",
  titel: ["De AI kent je project niet", "The AI does not know your project"],
  doel: ["Ontdek wat een AI moet weten over jouw programma om er iets aan toe te voegen dat past.", "Discover what an AI needs to know about your program to add something that fits."],
  leer: ["Een AI ziet alleen wat je hem geeft; vertel welke stukken er al zijn, welke afspraken gelden en geef voorbeelden.", "An AI only sees what you give it; say which pieces already exist, which agreements apply and give examples."],
  kaarten: [
    {
      kop: ["Hij begint elke keer blanco", "It starts blank every time"],
      tekst: ["Een AI weet niets van jouw programma, behalve wat je hem laat zien. Hij weet niet welke functies er al zijn, hoe jullie dingen noemen of wat er vorige week is afgesproken. Wat hij niet weet, vult hij in met wat gebruikelijk is. Denk aan een invaller op de eerste werkdag: die kan het vak prima, maar weet niet waar de spullen liggen. Vertel dus eerst waar het over gaat, en stel daarna pas je vraag.", "An AI knows nothing about your program, except what you show it. It does not know which functions already exist, what you call things or what was agreed last week. What it does not know, it fills in with what is usual. Think of a temp on their first day at work: they know the trade perfectly well, but not where things are kept. So first explain what it is about, and only then ask your question."],
      bouwer: ["Wat de AI ziet, heet zijn context: de vraag, de bestanden en het gesprek tot nu toe. Na het gesprek is het weer weg. Een nieuw gesprek begint dus echt weer bij nul.", "What the AI sees is called its context: the question, the files and the conversation so far. After the conversation it is gone again. So a new conversation really starts from zero."],
      maker: ["Het model zelf leert niet van jouw gesprek: zijn parameters veranderen niet. Wat op geheugen lijkt, is een assistent die stukjes uit oude gesprekken of bestanden opzoekt en weer in de context zet. Wat niet in de context staat, gebruikt het model niet.", "The model itself does not learn from your conversation: its parameters do not change. What looks like memory is an assistant that looks up bits of old conversations or files and puts them back in the context. What is not in the context, the model does not use."]
    },
    {
      kop: ["Laat zien wat er al is", "Show what is already there"],
      tekst: ["Geef de AI de bestanden die ertoe doen. Ziet hij dat er al een functie is om meldingen te tonen, dan gebruikt hij die. Ziet hij dat niet, dan maakt hij er een tweede bij. Zo groeit een programma vol dubbele stukjes die net anders werken. Je hoeft niet alles te geven. Twee goede bestanden helpen meer dan twintig die er half mee te maken hebben, want dan raakt het belangrijkste zoek.", "Give the AI the files that matter. If it sees there is already a function to show messages, it uses it. If it does not see that, it adds a second one. That way a program fills up with double pieces that work slightly differently. You do not have to give everything. Two good files help more than twenty that are only half related, because then the important part gets lost."],
      bouwer: ["Dezelfde functie twee keer, net anders, heet dubbele code. Herstel je een fout in de ene, dan blijft hij in de andere zitten. Vraag de AI daarom eerst te zoeken of iets al bestaat.", "The same function twice, slightly different, is called duplicate code. Fix a mistake in one, and it stays in the other. So ask the AI to search first whether something already exists."],
      maker: ["Een assistent die zelf in je project kan zoeken, vindt zulke functies vaak, maar alleen als hij weet waar hij moet kijken. Een duidelijke naam helpt: toonMelding vindt hij, iets met de naam helper2 niet. Vraag hem na afloop welke bestaande stukken hij gebruikt heeft.", "An assistant that can search your project itself often finds such functions, but only if it knows where to look. A clear name helps: showMessage it finds, something called helper2 it does not. Ask it afterwards which existing pieces it used."]
    },
    {
      kop: ["Afspraken op één plek", "Agreements in one place"],
      tekst: ["Veel teams zetten hun afspraken in een bestand dat de AI elke keer leest: in welke taal de teksten zijn, hoe knoppen heten, wat nooit mag. Schakel heeft zo’n bestand ook. Zo hoef je niet elke keer opnieuw te zeggen hoe het moet. Houd dat bestand wel kort en bij de tijd. Een regel die niet meer klopt is erger dan geen regel, want de AI houdt zich er netjes aan.", "Many teams put their agreements in a file the AI reads every time: which language the texts are in, what buttons are called, what is never allowed. Schakel has such a file too. That way you do not have to say every time how it should be done. Do keep that file short and up to date. A rule that is no longer right is worse than no rule, because the AI sticks to it neatly."],
      bouwer: ["Zo’n bestand met afspraken heet vaak AGENTS.md. Het staat bovenaan in het project, en de assistent leest het bij elke opdracht, nog voor jouw vraag.", "Such a file with agreements is often called AGENTS.md. It sits at the top of the project, and the assistant reads it with every task, even before your question."],
      maker: ["Een afspraak werkt het best als een test hem ook bewaakt. Het bestand van Schakel zegt bijvoorbeeld dat een knop hooguit vier woorden heeft, en een test keurt een langere knop af. Zo hoeft niemand te hopen dat de AI de afspraak onthoudt: de computer controleert het.", "An agreement works best when a test guards it too. Schakel’s file says for example that a button has at most four words, and a test rejects a longer button. That way nobody has to hope the AI remembers the agreement: the computer checks it."]
    },
    {
      kop: ["Een voorbeeld zegt meer", "An example says more"],
      tekst: ["Een voorbeeld met invoer en uitkomst is duidelijker dan een lange uitleg. De zin ‘een naam van alleen spaties telt ook als leeg’ vertelt de AI precies welk geval jij in je hoofd had. Zulke voorbeelden kun je daarna meteen als test gebruiken. Kies liefst een gewoon geval en een raar geval. Zo leg je aan een mens ook een spelregel uit: door er één ronde van te spelen.", "An example with input and outcome is clearer than a long explanation. The sentence ‘a name of only spaces also counts as empty’ tells the AI exactly which case you had in mind. You can use such examples straight away as a test afterwards. Preferably choose an ordinary case and an odd one. That is also how you explain a rule of a game to a person: by playing one round of it."],
      bouwer: ["Een paar voorbeelden met invoer en uitkomst heet few-shot. Een AI volgt een voorbeeld vaak beter dan een regel, omdat het voorbeeld laat zien hoe het eruit moet zien.", "A few examples with input and outcome is called few-shot. An AI often follows an example better than a rule, because the example shows what it should look like."],
      maker: ["Kies voorbeelden die het lastige geval laten zien: een naam van alleen spaties, een lege lijst, een heel lang woord. Eén gewoon voorbeeld leert de AI weinig, want het gewone geval had hij al goed. Zet de voorbeelden daarna in een test, dan blijft het goed.", "Choose examples that show the tricky case: a name of only spaces, an empty list, a very long word. One ordinary example teaches the AI little, because it already had the ordinary case right. Then put the examples in a test, and it stays right."]
    },
    {
      kop: ["Een voorbeeld: een melding bij opslaan", "An example: a message when saving"],
      tekst: ["Je vraagt: laat een melding zien als opslaan gelukt is. De AI schrijft een nieuwe functie met een groen balkje bovenaan. Maar het project heeft al toonMelding, met een balkje onderaan in de huisstijl. Nu heeft de app twee soorten meldingen. Met het bestand erbij had de AI toonMelding gebruikt. Eén zin of één bestand extra had dat dus voorkomen.", "You ask: show a message when saving worked. The AI writes a new function with a green bar at the top. But the project already has showMessage, with a bar at the bottom in the house style. Now the app has two kinds of messages. With the file included, the AI would have used showMessage. So one extra sentence or file would have prevented that."],
      bouwer: ["Beter is: gebruik toonMelding uit meldingen.ts om na het opslaan ‘Opgeslagen’ te tonen. Nu weet de AI welke functie, uit welk bestand en met welke tekst.", "Better is: use showMessage from messages.ts to show ‘Saved’ after saving. Now the AI knows which function, from which file and with which text."],
      maker: ["Een assistent die zelf zoekt, had met het woord melding de functie kunnen vinden. Zet daarom in het afsprakenbestand: gebruik voor meldingen altijd toonMelding. Dan geldt het ook voor het volgende gesprek, en voor iedereen in het team.", "An assistant that searches itself could have found the function with the word message. So put in the agreements file: always use showMessage for messages. Then it also holds for the next conversation, and for everyone on the team."]
    },
    {
      kop: ["Te veel is ook niet goed", "Too much is not good either"],
      tekst: ["Je zou denken: dan geef ik de AI gewoon alle bestanden. Maar de AI kan maar een beperkte hoeveelheid tekst tegelijk lezen. En hoe meer er tussen staat, hoe makkelijker hij het belangrijke stukje mist. Net als iemand die een heel archief krijgt terwijl hij één brief zoekt. Kies dus de bestanden die ertoe doen, en zeg erbij waar hij vooral op moet letten.", "You might think: then I simply give the AI all the files. But the AI can only read a limited amount of text at once. And the more there is in between, the easier it misses the important piece. Just like someone who gets a whole archive while looking for one letter. So choose the files that matter, and say where it should pay most attention."],
      bouwer: ["Veel AI-assistenten zoeken tegenwoordig zelf: ze kijken in welke bestanden een naam voorkomt en lezen alleen die. Dat werkt goed als namen duidelijk zijn. Heet alles data of ding, dan vindt de AI de goede plek veel moeilijker, net als een mens.", "Many AI assistants nowadays search for themselves: they look in which files a name appears and read only those. That works well when names are clear. If everything is called data or thing, the AI finds the right place much harder, just like a person."],
      maker: ["Ook met een groot contextvenster neemt de aandacht voor details in het midden van een lange tekst vaak af; dat is gemeten bij veel modellen. Assistenten werken daarom met zoeken, korte samenvattingen van wat er al besproken is, en een vast afsprakenbestand. Lange gesprekken worden ingekort, en wat daarbij wegvalt weet de AI daarna echt niet meer.", "Even with a large context window, attention to details in the middle of a long text often drops; that has been measured in many models. Assistants therefore work with searching, short summaries of what was already discussed, and a fixed file of agreements. Long conversations get shortened, and what falls away there the AI really no longer knows afterwards."]
    }
  ],
  proef: {
    w: "context",
    kop: ["Proefje: vertel de AI meer", "Try it: tell the AI more"],
    tekst: ["Je vraagt: laat een melding zien als de naam leeg is. Zet aan wat je de AI erbij vertelt, en kijk hoe de code verandert.", "You ask: show a message when the name is empty. Switch on what you tell the AI as well, and watch how the code changes."],
    opdracht: ["Geef de AI alle drie de stukjes uitleg.", "Give the AI all three pieces of context."]
  },
  vragen: [
    {
      q: ["Wat weet een AI van jouw programma als je niets laat zien?", "What does an AI know about your program if you show it nothing?"],
      opts: [
        ["Niets, hij vult het in met wat gebruikelijk is", "Nothing, it fills it in with what is usual"],
        ["Alles, hij kan in je computer kijken", "Everything, it can look into your computer"],
        ["Alleen de namen van de bestanden", "Only the names of the files"],
        ["Wat je vorige week vroeg", "What you asked last week"]
      ],
      a: 0,
      why: ["De AI ziet alleen wat je hem geeft.", "The AI only sees what you give it."]
    },
    {
      q: ["Waarom laat je de AI de functies zien die er al zijn?", "Why show the AI the functions that already exist?"],
      opts: [
        ["Dan gebruikt hij die en maakt hij er geen tweede bij", "Then it uses them, instead of adding a second one"],
        ["Dan schrijft hij sneller, want hij hoeft minder te lezen", "Then it writes faster, because it has less to read"],
        ["Anders mag de AI niet aan jouw programma werken", "Otherwise the AI is not allowed to work on your program"],
        ["Dan hoef je zijn code daarna niet meer te testen", "Then you no longer need to test its code afterwards"]
      ],
      a: 0,
      why: ["Dubbele stukjes die net anders werken, geven later fouten.", "Double pieces that work slightly differently cause bugs later."]
    },
    {
      q: ["Wat is het voordeel van een voorbeeld met invoer en uitkomst?", "What is the advantage of an example with input and outcome?"],
      opts: [
        ["Het zegt precies wat je bedoelt, en je kunt het als test gebruiken", "It says exactly what you mean, and you can use it as a test"],
        ["Het maakt de code korter, want de AI hoeft minder uit te leggen", "It makes the code shorter, because the AI explains less"],
        ["De AI hoeft dan niet meer te lezen wat je verder schrijft", "The AI then no longer needs to read the rest of what you write"],
        ["De AI kopieert het voorbeeld en is dan meteen klaar", "The AI copies the example and is then done straight away"]
      ],
      a: 0,
      why: ["Een voorbeeld laat geen ruimte om te raden.", "An example leaves no room for guessing."]
    }
  ],
  kern: [
    ["Een AI ziet alleen wat je hem geeft en vult de rest in met wat gebruikelijk is.", "An AI only sees what you give it and fills in the rest with what is usual."],
    ["Laat de stukken zien die er al zijn, zodat hij geen tweede maakt.", "Show the pieces that already exist, so it does not make a second one."],
    ["Afspraken in één bestand en voorbeelden met een uitkomst zeggen precies wat je wilt.", "Agreements in one file and examples with an outcome say exactly what you want."]
  ]
});
