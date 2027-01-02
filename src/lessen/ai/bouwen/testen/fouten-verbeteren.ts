import { les } from '../../../les.ts';

export default les({
  slug: "ai-bouw-fouten-verbeteren",
  titel: ["Fouten vinden en verbeteren", "Finding and fixing mistakes"],
  doel: ["Ontdek hoe je de fouten van je AI-hulp sorteert, de oorzaak vindt en één ding tegelijk verbetert.", "Discover how to sort your AI helper’s mistakes, find the cause and improve one thing at a time."],
  leer: ["Bekijk de foute antwoorden en zoek per fout de oorzaak: ontbrekende of verkeerde informatie, onduidelijke instructies of een grens die niet werkt. Verander één ding tegelijk en test opnieuw.", "Look at the wrong answers and find the cause for each mistake: missing or wrong information, unclear instructions or a limit that does not work. Change one thing at a time and test again."],
  kaarten: [
    {
      kop: ["Kijk naar de foute antwoorden", "Look at the wrong answers"],
      tekst: ["Na een testronde heb je een lijstje foute antwoorden. Lees ze allemaal, rustig. Vaak zie je dan patronen: de hulp noemt bij vragen over het weekend steeds de doordeweekse tijden, of hij geeft bij vragen over geld een te lang antwoord. Eén patroon oplossen verhelpt meestal meteen meerdere fouten. Neem er een halfuur voor, met een pen erbij, en zet achter elke fout één woord: tijd, toon, bron.", "After a test round you have a short list of wrong answers. Read them all, calmly. You then often see patterns: with questions about the weekend the helper keeps naming the weekday times, or with questions about money it gives too long an answer. Solving one pattern usually fixes several mistakes at once. Take half an hour for it, with a pen, and put one word after each mistake: time, tone, source."],
      bouwer: ["Zet de fouten in groepjes met dezelfde soort fout. Begin bij het grootste groepje. Verander daarna één ding tegelijk en test opnieuw. Pas je vijf dingen aan, dan weet je niet welke hielp en welke het erger maakte.", "Put the mistakes in small groups with the same kind of mistake. Start with the biggest group. Then change one thing at a time and test again. If you change five things, you do not know which one helped and which made it worse."],
      maker: ["Dit heet foutenanalyse. Geef elke fout een label en tel: van 20 fouten op 100 vragen gaan er 11 over tijd, 6 over de bron en 3 over de toon. Los je alle tijdfouten op, dan stijgt de score van 80 naar hooguit 91. Zo ken je vooraf het plafond van elke verbetering, en weet je dat sleutelen aan de toon nooit meer dan 3 punten oplevert.", "This is called error analysis. Give every mistake a label and count: of 20 mistakes in 100 questions, 11 are about time, 6 about the source and 3 about tone. If you fix all the time mistakes, the score rises from 80 to 91 at most. That way you know the ceiling of every improvement beforehand, and you know that tinkering with the tone never yields more than 3 points."]
    },
    {
      kop: ["Vier soorten oorzaken", "Four kinds of causes"],
      tekst: ["De meeste fouten hebben een van vier oorzaken. De informatie ontbreekt: het weekendschema stond nergens. De informatie is fout of oud: er stond nog een schema van vorig jaar tussen. De instructies zijn onduidelijk: er staat nergens dat de hulp moet vragen welke groep iemand bedoelt. Of de hulp vond het goede stuk niet bij het opzoeken. Zet dus eerst de oorzaak erbij.", "Most mistakes have one of four causes. The information is missing: the weekend schedule was nowhere. The information is wrong or old: there was still last year’s schedule among it. The instructions are unclear: nowhere does it say the helper must ask which group someone means. Or the helper did not find the right piece when looking up. So write down the cause first."],
      bouwer: ["Kijk bij een fout eerst welk stuk tekst de hulp gebruikte. Stond het goede antwoord erin, dan ligt het aan de instructies; zo niet, dan aan de documenten of het zoeken.", "With a mistake first check which piece of text the helper used. If the right answer was in it, the instructions are to blame; if not, the documents or the search."],
      maker: ["Meet het zoeken en het antwoorden apart. Recall bij 5 is het deel van de vragen waarbij het goede stuk bij de eerste 5 zoekresultaten zat. Is dat 70 procent, dan kan het model bij 30 procent alleen maar gokken. Geef het daarna met de hand het goede stuk. Gaat het dan nog steeds fout, dan ligt het aan de instructies of aan het model.", "Measure the searching and the answering separately. Recall at 5 is the share of questions for which the right piece was among the first 5 search results. If that is 70 percent, the model can only guess for the other 30 percent. Then give it the right piece by hand. If it still goes wrong, the cause is the instructions or the model."]
    },
    {
      kop: ["Eén ding tegelijk", "One thing at a time"],
      tekst: ["Het is verleidelijk om meteen vijf dingen te veranderen. Maar dan weet je niet welke verandering hielp en welke iets anders slechter maakte. Verander daarom één ding, draai de testset opnieuw, en kijk naar het cijfer. Beter? Dan houd je het. Slechter of gelijk? Dan draai je het terug en probeer je iets anders. Zo zoek je ook welke lamp de stop laat doorslaan.", "It is tempting to change five things at once. But then you do not know which change helped and which made something else worse. So change one thing, run the test set again, and look at the number. Better? Then you keep it. Worse or the same? Then you undo it and try something else. That is also how you find which lamp blows the fuse."],
      bouwer: ["Schrijf bij elke poging op wat je veranderde en wat het cijfer werd. Dat lijstje voorkomt dat je hetzelfde twee keer probeert.", "Write down with every attempt what you changed and what the number became. That short list prevents you trying the same thing twice."],
      maker: ["Let op toeval. Bij 30 vragen is één vraag al ruim 3 procentpunt, dus van 24 naar 25 goed zegt bijna niets. Kijk daarom per vraag welke omsloeg van fout naar goed, en welke andersom. Houd ook een tweede testset apart waar je nooit op bijstelt. Anders maak je de hulp goed in precies deze 30 vragen, en dat heet overfitting.", "Watch out for chance. With 30 questions a single question is already over 3 percentage points, so going from 24 to 25 right says almost nothing. So look question by question at which flipped from wrong to right, and which the other way. Also keep a second test set aside that you never tune on. Otherwise you make the helper good at exactly these 30 questions, and that is called overfitting."]
    },
    {
      kop: ["Eerst de makkelijke oplossingen", "First the easy solutions"],
      tekst: ["Vaak is de oplossing eenvoudiger dan je denkt. Een ontbrekend document toevoegen, een oud schema weggooien, of één zin aan de instructies toevoegen lost veel op. Pas als dat niet helpt, ga je verder kijken, zoals een ander model proberen. Een duurder of nieuwer model is zelden het eerste antwoord op een fout. Kijk ook of de fout morgen vanzelf terugkomt.", "Often the solution is simpler than you think. Adding a missing document, throwing away an old schedule, or adding one sentence to the instructions solves a lot. Only when that does not help do you look further, like trying another model. A more expensive or newer model is rarely the first answer to a mistake. Also check whether the mistake will come back tomorrow."],
      bouwer: ["Goede documenten en duidelijke instructies doen meer dan een slimmer model. Kijk eerst of het goede stuk tekst wel gevonden werd. Was dat er niet bij, dan had ook het slimste model moeten gokken.", "Good documents and clear instructions do more than a cleverer model. First check whether the right piece of text was found at all. If it was not there, even the smartest model would have had to guess."],
      maker: ["Bijtrainen (fine-tuning) verandert de gewichten zelf en leert vooral vorm: toon, indeling en vaste woorden. Losse feiten, zoals een rooster, gaan er slecht in en verouderen; die horen in het contextvenster. Van goedkoop naar duur is de volgorde: document, instructie, voorbeelden in de prompt, beter zoeken, ander model, en pas daarna bijtrainen met honderden voorbeelden.", "Fine-tuning changes the weights themselves and mainly teaches form: tone, layout and fixed words. Separate facts, such as a timetable, go in badly and become outdated; those belong in the context window. From cheap to expensive the order is: document, instruction, examples in the prompt, better search, a different model, and only then fine-tuning with hundreds of examples."]
    },
    {
      kop: ["Wanneer het goed genoeg is", "When it is good enough"],
      tekst: ["Een hulp wordt nooit perfect. Spreek daarom vooraf af wanneer hij goed genoeg is om te gebruiken. Bijvoorbeeld: minstens 27 van de 30 gewone vragen goed, en álle grensvragen goed afgehandeld. Bij grensvragen mag niets misgaan, bij gewone vragen is een enkele fout te herstellen omdat de bron erbij staat. Zonder die afspraak blijf je eeuwig sleutelen.", "A helper is never perfect. So agree in advance when it is good enough to use. For example: at least 27 out of 30 normal questions right, and all boundary questions handled well. With boundary questions nothing may go wrong; with normal questions an occasional mistake can be fixed because the source is included. Without that agreement you keep tinkering forever."],
      bouwer: ["Vergelijk ook met hoe het nu gaat. Als de secretaris soms een mail vergeet, kan een hulp met af en toe een foutje toch een verbetering zijn.", "Also compare with how it goes now. If the secretary sometimes forgets an email, a helper with an occasional little mistake can still be an improvement."],
      maker: ["Ook een drempel heeft een foutmarge. 27 van de 30 goed is 90 procent, maar met zo weinig vragen kan de echte score ergens tussen 74 en 97 procent liggen. Wil je het op ongeveer 5 procentpunt nauwkeurig weten, dan heb je zo’n 140 vragen nodig. Kies de drempel voordat je de cijfers ziet, anders schuift hij ongemerkt mee.", "A threshold has a margin of error too. 27 out of 30 right is 90 percent, but with so few questions the real score can lie anywhere between 74 and 97 percent. If you want to know it to within about 5 percentage points, you need about 140 questions. Choose the threshold before you see the numbers, otherwise it shifts along unnoticed."]
    }
  ],
  proef: {
    w: "ai-bouw-p-fouten",
    kop: ["Verbeter in de goede volgorde", "Improve in the right order"],
    tekst: ["Zo pak je de fouten van je hulp aan. Zet de stappen in de goede volgorde.", "This is how you tackle your helper’s mistakes. Put the steps in the right order."],
    opdracht: ["Zet alle stappen op hun plek.", "Put all steps in their place."]
  },
  vragen: [
    {
      q: ["De hulp gebruikte het goede stuk tekst, maar gaf toch een fout antwoord. Waar ligt het aan?", "The helper used the right piece of text, but still gave a wrong answer. What is to blame?"],
      opts: [
        ["Aan de instructies", "The instructions"],
        ["Aan het zoeken", "The search"],
        ["Aan de internetverbinding", "The internet connection"],
        ["Aan de gebruiker", "The user"]
      ],
      a: 0,
      why: ["Het goede stuk was er, dus het zoeken werkte. Dan moet je de instructies verbeteren.", "The right piece was there, so the search worked. Then you need to improve the instructions."]
    },
    {
      q: ["Waarom verander je één ding tegelijk?", "Why do you change one thing at a time?"],
      opts: [
        ["Dan weet je wat hielp", "Then you know what helped"],
        ["Een model kan maar één regel aan", "A model can only handle one rule"],
        ["Meer veranderen is verboden", "Changing more is forbidden"],
        ["Dan hoef je niet te testen", "Then you do not need to test"]
      ],
      a: 0,
      why: ["Met vijf veranderingen tegelijk weet je niet welke hielp en welke iets slechter maakte.", "With five changes at once you do not know which helped and which made something worse."]
    },
    {
      q: ["Wat probeer je eerst bij een fout?", "What do you try first with a mistake?"],
      opts: [
        ["Een document toevoegen", "Adding a document"],
        ["Een zin toevoegen", "Adding a sentence"],
        ["Het model zelf bijtrainen op eigen voorbeelden", "Fine-tuning the model itself on own examples"],
        ["Het allerduurste model kopen", "Buying the most expensive model of all"]
      ],
      a: [0, 1],
      why: ["Eenvoudige oplossingen eerst. Bijtrainen of een duurder model komt pas veel later.", "Simple solutions first. Fine-tuning or a more expensive model only comes much later."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Zoek patronen in de foute antwoorden en de oorzaak per fout.", "Look for patterns in the wrong answers and the cause per mistake."],
    ["Verander één ding tegelijk en test opnieuw.", "Change one thing at a time and test again."],
    ["Begin bij eenvoudige oplossingen en spreek af wanneer het goed genoeg is.", "Start with simple solutions and agree when it is good enough."]
  ]
});
