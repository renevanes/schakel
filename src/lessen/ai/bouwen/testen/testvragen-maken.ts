import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-testvragen-maken",
  titel: ["Een vaste set testvragen", "A fixed set of test questions"],
  doel: ["Ontdek hoe je met een vaste set testvragen meet of je AI-hulp goed werkt, in plaats van op je gevoel af te gaan.", "Discover how to measure with a fixed set of test questions whether your AI helper works well, instead of going by feel."],
  leer: ["Een paar losse vragen proberen zegt weinig. Met een vaste set gewone, lastige en verboden vragen, met vooraf het goede antwoord, zie je echt hoe goed je hulp is en of een aanpassing helpt.", "Trying a few loose questions says little. With a fixed set of normal, tricky and forbidden questions, with the right answer decided in advance, you really see how good your helper is and whether a change helps."],
  kaarten: [
    {
      kop: ["Gevoel bedriegt", "Feelings deceive"],
      tekst: ["Wie een hulp net gemaakt heeft, probeert vaak een paar vragen en denkt: werkt prima. Maar je stelt dan de vragen die je zelf bedacht hebt, en je onthoudt vooral de goede antwoorden. Echte gebruikers vragen andere dingen, op andere manieren. Om echt te weten hoe goed je hulp is, heb je een vaste set testvragen nodig. Dertig vragen zijn al een mooi begin.", "Whoever has just made a helper often tries a few questions and thinks: works fine. But you then ask the questions you thought up yourself, and you mainly remember the good answers. Real users ask other things, in other ways. To really know how good your helper is, you need a fixed set of test questions. Thirty questions are a good start."],
      bouwer: ["Een vaste set betekent: elke keer dezelfde vragen. Alleen dan kun je twee versies van je hulp eerlijk vergelijken. Schrijf bij elke testronde de datum, de versie van de instructies en het gebruikte model op. Anders weet je later niet waardoor de score veranderde.", "A fixed set means: the same questions every time. Only then can you compare two versions of your helper fairly. For each test round, write down the date, the version of the instructions and the model used. Otherwise you will not know later why the score changed."],
      maker: ["Makers noemen zo’n set een evaluatieset en het testen evalueren. Bij grote toepassingen bevat zo’n set honderden tot duizenden vragen, maar voor een clubhulp zijn dertig goed gekozen vragen al heel waardevol.", "Makers call such a set an evaluation set and the testing evaluating. For large applications such a set contains hundreds to thousands of questions, but for a club helper thirty well-chosen questions are already very valuable."]
    },
    {
      kop: ["Drie soorten vragen", "Three kinds of questions"],
      tekst: ["Zet drie soorten vragen in je set. Gewone vragen die vaak voorkomen: hoe laat is de training? Lastige vragen: rommelig getypt, twee vragen tegelijk, of over iets wat net veranderd is. En vragen over de grens: een medische vraag of een vraag naar telefoonnummers. Daar moet de hulp juist níet gewoon antwoorden. Verdeel het bijvoorbeeld in twintig, zes en vier.", "Put three kinds of questions in your set. Normal questions that occur often: what time is training? Tricky questions: messily typed, two questions at once, or about something that has just changed. And questions across the line: a medical question or a question asking for phone numbers. There the helper should precisely not just answer. Divide it, for example, into twenty, six and four."],
      bouwer: ["Haal de gewone vragen uit de echte vragen die je eerder verzamelde. De lastige en verboden vragen bedenk je er zelf bij.", "Take the normal questions from the real questions you collected earlier. You think up the tricky and forbidden questions yourself."],
      maker: ["Verdeel de set ongeveer zoals de echte vragen binnenkomen, maar zorg dat elke soort fout minstens een paar keer getest wordt. Een zeldzame fout met grote gevolgen verdient extra testvragen.", "Divide the set roughly as the real questions come in, but make sure every kind of mistake is tested at least a few times. A rare mistake with big consequences deserves extra test questions."]
    },
    {
      kop: ["Vooraf het goede antwoord", "The right answer in advance"],
      tekst: ["Schrijf bij elke testvraag vooraf op wat een goed antwoord is. Niet de precieze zin, maar wat erin moet staan: de juiste tijd en zaal, of bij een medische vraag een vriendelijke doorverwijzing. Zo beoordeel je achteraf niet op je gevoel, maar met een vaste maat. En een collega kan het net zo beoordelen. Schrijf er ook bij wat er níet in mag staan.", "Write down in advance for every test question what a good answer is. Not the exact sentence, but what must be in it: the right time and hall, or with a medical question a friendly referral. That way afterwards you judge not by feel, but with a fixed measure. And a colleague can judge it the same way. Also write down what must not be in it."],
      bouwer: ["Een simpele score werkt: goed, half goed of fout. Tel daarna hoeveel procent goed is. Geef een foute medische of geldvraag meer gewicht dan een stroeve zin. Eén gevaarlijk antwoord is erger dan vijf onhandige.", "A simple score works: right, half right or wrong. Then count what percentage is right. Give a wrong medical or money answer more weight than a clumsy sentence. One dangerous answer is worse than five awkward ones."],
      maker: ["Bij veel vragen kun je een tweede taalmodel laten beoordelen of een antwoord aan de eisen voldoet. Controleer dan steekproefsgewijs of dat beoordelende model het met een mens eens is, anders meet je de verkeerde dingen.", "With many questions you can have a second language model judge whether an answer meets the requirements. Then check by sampling whether that judging model agrees with a person, otherwise you measure the wrong things."]
    },
    {
      kop: ["Een cijfer om te vergelijken", "A number to compare"],
      tekst: ["Na een testronde heb je een cijfer, bijvoorbeeld 24 van de 30 goed. Dat cijfer is je beginpunt. Pas je de instructies aan, dan draai je dezelfde set opnieuw. Wordt het 27, dan helpt de aanpassing. Wordt het 22, dan maak je hem ongedaan. Zo verbeter je je hulp stap voor stap, in plaats van te gokken. Bewaar bij elk cijfer ook de instructies die erbij hoorden.", "After a test round you have a number, for example 24 out of 30 right. That number is your starting point. If you adjust the instructions, you run the same set again. If it becomes 27, the change helps. If it becomes 22, you undo it. That way you improve your helper step by step, instead of guessing. With each score also keep the instructions that went with it."],
      bouwer: ["Kijk niet alleen naar het totaal, maar ook per soort vraag. Een aanpassing kan gewone vragen beter en grensvragen slechter maken.", "Look not only at the total, but also per kind of question. A change can make normal questions better and boundary questions worse."],
      maker: ["Draai elke vraag liefst een paar keer, want een taalmodel antwoordt niet altijd hetzelfde. Een verschil van één vraag op dertig kan toeval zijn; een verschil van vijf is dat zelden.", "Preferably run every question a few times, because a language model does not always answer the same. A difference of one question in thirty can be chance; a difference of five rarely is."]
    },
    {
      kop: ["Blijven testen", "Keep testing"],
      tekst: ["Een hulp die vandaag goed werkt, kan later slechter worden. De club verandert van zaal, de aanbieder vervangt het model door een nieuwe versie, of mensen gaan andere vragen stellen. Draai je testset daarom opnieuw bij elke verandering en een paar keer per jaar. En voeg elke echte fout die je tegenkomt toe als nieuwe testvraag. Zo groeit je set vanzelf mee.", "A helper that works well today can get worse later. The club changes hall, the provider replaces the model with a new version, or people start asking other questions. So run your test set again with every change and a few times a year. And add every real mistake you come across as a new test question. That way your set grows along by itself."],
      bouwer: ["Zo groeit je testset mee met de echte fouten, en komt een opgeloste fout niet ongemerkt terug. Opnieuw testen na elke verandering heet regressietesten: je kijkt of iets wat werkte, nog steeds werkt.", "That way your test set grows along with the real mistakes, and a solved mistake does not return unnoticed. Testing again after every change is called regression testing: you check whether something that worked still works."],
      maker: ["Zo’n herhaalde test na elke wijziging heet een regressietest. Grote teams laten die automatisch draaien voordat een nieuwe versie live mag.", "Such a repeated test after every change is called a regression test. Large teams have it run automatically before a new version may go live."]
    }
  ],
  proef: {
    w: "ai-bouw-p-testset",
    kop: ["Welke soort testvraag?", "Which kind of test question?"],
    tekst: ["Zeven testvragen voor een clubhulp. Is het een gewone vraag, of een vraag over de grens?", "Seven test questions for a club helper. Is it a normal question, or a question across the line?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom gebruik je een vaste set testvragen?", "Why do you use a fixed set of test questions?"],
      opts: [
        ["Dan kun je versies eerlijk vergelijken", "Then you can compare versions fairly"],
        ["Dan hoef je nooit meer te testen", "Then you never need to test again"],
        ["Dan worden de antwoorden langer", "Then the answers get longer"],
        ["Een model wil dat zo", "A model wants it that way"]
      ],
      a: 0,
      why: ["Steeds dezelfde vragen geven een cijfer dat je na elke aanpassing kunt vergelijken.", "Always the same questions give a number you can compare after every change."]
    },
    {
      q: ["Wat schrijf je vooraf bij elke testvraag op?", "What do you write down in advance for every test question?"],
      opts: [
        ["Wat erin moet staan", "What must be in it"],
        ["Hoe lang de vraag is in woorden", "How long the question is in words"],
        ["Wie de vraag bedacht heeft", "Who thought up the question"],
        ["Welk model het nieuwste is", "Which model is the newest"]
      ],
      a: 0,
      why: ["Met een vaste maat beoordeel je niet op je gevoel.", "With a fixed measure you do not judge by feel."]
    },
    {
      q: ["Wanneer draai je de testset opnieuw?", "When do you run the test set again?"],
      opts: [
        ["Na nieuwe instructies", "After new instructions"],
        ["Bij een nieuw model", "With a new model"],
        ["Alleen op de allereerste dag", "Only on the very first day"],
        ["Als een gebruiker heel blij is met een antwoord", "When a user is very happy with an answer"]
      ],
      a: [0, 1],
      why: ["Elke verandering kan de hulp beter of slechter maken. Daarom test je na elke wijziging opnieuw.", "Every change can make the helper better or worse. That is why you test again after every change."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Meet met een vaste set gewone, lastige en grensvragen.", "Measure with a fixed set of normal, tricky and boundary questions."],
    ["Leg vooraf vast wat een goed antwoord is en tel de score.", "Decide in advance what a good answer is and count the score."],
    ["Test opnieuw na elke verandering en voeg echte fouten toe.", "Test again after every change and add real mistakes."]
  ]
});
