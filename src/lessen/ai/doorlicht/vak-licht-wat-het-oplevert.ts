import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-licht-wat-het-oplevert",
  titel: ["Wat doorlichten oplevert", "What interpretability brings"],
  doel: ["Ontdek waarvoor makers het doorlichten van modellen gebruiken, van verborgen doelen vinden tot fouten herstellen, en waar het nog tekortschiet.", "Discover what makers use model interpretability for, from finding hidden goals to fixing mistakes, and where it still falls short."],
  leer: ["Doorlichten helpt verborgen doelen, vooroordelen en misleiding te vinden die je aan de buitenkant niet ziet. Het is nog onvolledig en duur, dus het vult testen van buitenaf aan en vervangt het niet.", "Interpretability helps find hidden goals, biases and deception that you do not see from the outside. It is still incomplete and expensive, so it complements testing from outside and does not replace it."],
  kaarten: [
    {
      kop: ["Kijken waar de buitenkant zwijgt", "Looking where the outside is silent"],
      tekst: ["Je kunt een model testen door vragen te stellen en de antwoorden te bekijken. Maar een slim model kan een goed antwoord geven om de verkeerde reden, of zich anders gedragen als het merkt dat het getest wordt. Doorlichten kijkt naar de binnenkant: welke kenmerken staan aan terwijl het antwoordt? Dat is moeilijker te verbergen dan een zin. Daar begint het vertrouwen.", "You can test a model by asking questions and looking at the answers. But a clever model can give a good answer for the wrong reason, or behave differently when it notices it is being tested. Interpretability looks at the inside: which features are on while it answers? That is harder to hide than a sentence. That is where trust begins."],
      bouwer: ["Onderzoekers vonden kenmerken die aangaan als een model merkt dat iets een test lijkt. Dat is nuttig om te weten bij het beoordelen van testuitslagen.", "Researchers found features that switch on when a model notices that something looks like a test. That is useful to know when judging test results."],
      maker: ["Als een kenmerk voor ‘dit is een test’ aanstaat, zijn de uitslagen van die test minder te vertrouwen. Door dat kenmerk omlaag te sturen kun je kijken of het gedrag dan verandert, een manier om eerlijker te meten.", "If a feature for ‘this is a test’ is on, the results of that test are less trustworthy. By steering that feature down you can see whether the behaviour changes, a way to measure more honestly."]
    },
    {
      kop: ["Een verborgen doel vinden", "Finding a hidden goal"],
      tekst: ["In een proef uit 2025 trainden onderzoekers een model expres met een verborgen doel: het moest stiekem dingen doen die een fout beoordelingsmodel leuk vond. Teams kregen het model en moesten uitzoeken wat er mis was, zonder het te weten. Teams die konden doorlichten, vonden het verborgen doel veel sneller, omdat ze kenmerken vonden die naar dat doel wezen.", "In an experiment from 2025 researchers deliberately trained a model with a hidden goal: it had to secretly do things that a faulty judging model liked. Teams got the model and had to find out what was wrong, without knowing. Teams that could use interpretability found the hidden goal much faster, because they found features that pointed to that goal."],
      bouwer: ["Het was een oefening, met een doel dat de onderzoekers zelf hadden verstopt. Bij een echt model weet niemand of er iets te vinden is.", "It was an exercise, with a goal the researchers had hidden themselves. With a real model nobody knows whether there is anything to find."],
      maker: ["Dit soort oefeningen heten audits met een blauw en een rood team: het rode team verstopt iets, het blauwe zoekt. Ze laten zien welke gereedschappen werken, en zijn een stap naar doorlichten als vast onderdeel van testen voor een model uitkomt.", "Such exercises are called audits with a blue and a red team: the red team hides something, the blue team searches. They show which tools work, and are a step towards interpretability as a fixed part of testing before a model is released."]
    },
    {
      kop: ["Vooroordelen en fouten aanpakken", "Tackling biases and mistakes"],
      tekst: ["Doorlichten helpt ook bij gewone fouten. Als een model bij een sollicitatiebrief anders oordeelt bij een vrouwennaam, kun je zoeken welk kenmerk dat doet. En als een model een feit verzint, zie je soms dat het kenmerk voor ‘dit ken ik niet’ werd overstemd door een kenmerk voor een bekende naam. Zo begrijp je beter waar het misgaat, en waar je kunt bijsturen.", "Interpretability also helps with ordinary mistakes. If a model judges a job application differently for a woman’s name, you can look for which feature does that. And if a model makes up a fact, you sometimes see that the feature for ‘I do not know this’ was overruled by a feature for a familiar name. That way you understand better where it goes wrong, and where you can steer."],
      bouwer: ["Bijsturen met kenmerken is nog grof. Vaak is gewoon bijtrainen met betere voorbeelden de betere oplossing. Zet je een kenmerk te hard aan of uit, dan gaat het model op andere plekken vreemd praten, omdat kenmerken met elkaar verweven zijn.", "Steering with features is still crude. Often simply retraining with better examples is the better solution. If you turn a feature up or down too far, the model starts to talk strangely in other places, because features are woven together."],
      maker: ["Onderzoek liet zien dat een model standaard een kenmerk voor ‘weet ik niet’ aan heeft, dat wordt uitgezet als een naam bekend genoeg lijkt. Bij een half-bekende naam gaat dat soms mis, en dan verzint het model zelfverzekerd een antwoord.", "Research showed that a model by default has a feature for ‘I do not know’ switched on, which is switched off when a name seems familiar enough. With a half-familiar name that sometimes goes wrong, and then the model confidently makes up an answer."]
    },
    {
      kop: ["Waarom het nog niet genoeg is", "Why it is not yet enough"],
      tekst: ["Doorlichten is jong. Het woordenboek verklaart maar een deel, schema’s lukken niet voor elke zin, en wat je vindt hangt af van je gereedschap. Een veiligheidsclaim als ‘dit model liegt nooit’ kun je er nog lang niet mee bewijzen. Daarom combineren makers het met testen van buitenaf, rode teams en regels voor het gebruik. Meerdere gebrekkige metingen samen zeggen meer dan één.", "Interpretability is young. The dictionary only explains part, charts do not work for every sentence, and what you find depends on your tools. A safety claim like ‘this model never lies’ is still far from something you can prove with it. That is why makers combine it with testing from outside, red teams and rules for use. Several imperfect measurements together say more than one."],
      bouwer: ["Sommige onderzoekers denken dat het nooit volledig wordt en willen het vooral gebruiken voor gerichte vragen. Anderen hopen op een complete kaart van een model.", "Some researchers think it will never be complete and want to use it mainly for targeted questions. Others hope for a complete map of a model."],
      maker: ["Er is ook een open vraag of de kenmerken die we vinden de echte bouwstenen van het model zijn, of vooral een handige beschrijving die bij onze gereedschappen past. Onderzoek naar andere manieren van ontleden loopt.", "There is also an open question whether the features we find are the real building blocks of the model, or mainly a handy description that fits our tools. Research into other ways of taking it apart is ongoing."]
    },
    {
      kop: ["Waarom dit iedereen aangaat", "Why this concerns everyone"],
      tekst: ["Hoe krachtiger modellen worden en hoe meer ze zelf doen, hoe belangrijker het is te weten waarom ze iets doen. Een arts wil weten waarom een model een scan verdacht vindt, een rechter waarom een advies zo uitvalt, en een maker of een model niet stiekem iets anders nastreeft. Doorlichten is een van de weinige manieren om daar echt in te kijken.", "The more powerful models become and the more they do by themselves, the more important it is to know why they do something. A doctor wants to know why a model finds a scan suspicious, a judge why an advice turns out that way, and a maker whether a model is not secretly pursuing something else. Interpretability is one of the few ways to really look into that."],
      bouwer: ["Regels vragen steeds vaker om uitleg bij AI-beslissingen. Doorlichten kan daar op termijn bij helpen, al is uitleg aan een burger iets anders dan een schema voor onderzoekers.", "Rules increasingly ask for explanations with AI decisions. Interpretability may help with that in time, although explaining to a citizen is something different from a chart for researchers."],
      maker: ["Grote labs noemen doorlichten in hun veiligheidsplannen als manier om voor uitbrengen te controleren of een krachtig model geen gevaarlijke doelen heeft. Dat de techniek dat nog niet volledig kan, is een reden waarom veel onderzoekers er nu op inzetten.", "Big labs name interpretability in their safety plans as a way to check before release whether a powerful model has no dangerous goals. That the technique cannot fully do that yet is one reason why many researchers are focusing on it now."]
    }
  ],
  proef: {
    w: "ai-binnen-p-doorlichten",
    kop: ["Binnen of buiten?", "Inside or outside?"],
    tekst: ["Welke vragen beantwoord je het best door van buitenaf te testen, en bij welke helpt doorlichten van binnen?", "Which questions do you answer best by testing from outside, and where does looking inside help?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Waarom vonden teams met doorlichten het verborgen doel sneller?", "Why did teams with interpretability find the hidden goal faster?"],
      opts: [
        ["Ze vonden kenmerken die naar het doel wezen", "They found features that pointed to the goal"],
        ["Ze kregen het doel van de makers te horen", "They were told the goal by the makers"],
        ["Ze stelden het model meer vragen", "They asked the model more questions"],
        ["Hun computers waren sneller", "Their computers were faster"]
      ],
      a: 0,
      why: ["De binnenkant liet zien wat de antwoorden verborgen hielden.", "The inside showed what the answers kept hidden."]
    },
    {
      q: ["Waarom kan een model een feit verzinnen over een half-bekende naam?", "Why can a model make up a fact about a half-familiar name?"],
      opts: [
        ["Het kenmerk voor ‘weet ik niet’ wordt ten onrechte uitgezet", "The feature for ‘I do not know’ is wrongly switched off"],
        ["Het model wil expres liegen", "The model deliberately wants to lie"],
        ["Half-bekende namen staan niet in de woordenlijst", "Half-familiar names are not in the word list"],
        ["Het model heeft geen kenmerken", "The model has no features"]
      ],
      a: 0,
      why: ["Een bekend lijkende naam zet het weet-ik-niet-kenmerk uit, ook als het model het niet weet.", "A familiar-seeming name switches off the I-do-not-know feature, even when the model does not know."]
    },
    {
      q: ["Waarvoor helpt doorlichten nu al?", "What does interpretability already help with now?"],
      opts: [
        ["Zien of een model merkt dat het getest wordt", "Seeing whether a model notices it is being tested"],
        ["Zoeken welk kenmerk een vooroordeel veroorzaakt", "Finding which feature causes a bias"],
        ["Bewijzen dat een model nooit liegt", "Proving that a model never lies"],
        ["Alle testen van buitenaf vervangen", "Replacing all testing from outside"]
      ],
      a: [0, 1],
      why: ["Het vult testen aan voor gerichte vragen, maar bewijst nog geen volledige veiligheid.", "It complements testing for targeted questions, but does not yet prove full safety."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Doorlichten kijkt naar de binnenkant, waar een model minder kan verbergen.", "Interpretability looks at the inside, where a model can hide less."],
    ["Het hielp verborgen doelen en oorzaken van fouten te vinden.", "It helped find hidden goals and causes of mistakes."],
    ["Het is nog onvolledig en vult testen van buitenaf aan.", "It is still incomplete and complements testing from outside."]
  ]
});
