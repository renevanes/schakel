import { les } from '../../les';

export default les({
  slug: "prog-ai-een-ai-die-zelf-test",
  titel: ["Een AI die zelf test", "An AI that tests itself"],
  doel: ["Ontdek hoe een AI-assistent code schrijft, zelf test en herstelt, en waar jij op let.", "Discover how an AI assistant writes code, tests it itself and fixes it, and what you watch for."],
  leer: ["Een AI-assistent schrijft code, voert de tests uit en herstelt tot alles slaagt; jij controleert dat hij de code verbetert en niet de test.", "An AI assistant writes code, runs the tests and fixes things until everything passes; you check that it improves the code and not the test."],
  kaarten: [
    {
      kop: ["Eerst de test", "The test first"],
      tekst: ["Je kunt ook eerst de voorbeelden opschrijven en pas daarna de AI de code laten maken. Bij 50 euro wordt het 45 euro, bij 49 euro blijft het 49. Die voorbeelden worden tests. Dan weet de AI precies wanneer hij klaar is: als alle tests slagen. Het dwingt jou ook om vooraf te bedenken wat je eigenlijk wilt. Vaak merk je bij het opschrijven dat je zelf nog niet wist wat er bij een vreemd geval moet gebeuren.", "You can also write down the examples first and only then let the AI make the code. At 50 euros it becomes 45 euros, at 49 euros it stays 49. Those examples become tests. Then the AI knows exactly when it is done: when all tests pass. It also forces you to think beforehand about what you actually want. While writing it down you often notice that you did not yet know what should happen in an odd case."],
      bouwer: ["Eerst de test en dan de code heet test-driven development. De tests zijn een duidelijke afspraak: de AI hoeft niet te raden wanneer het goed is.", "First the test and then the code is called test-driven development. The tests are a clear agreement: the AI does not have to guess when it is right."],
      maker: ["De volgorde is rood, groen, opruimen: eerst een test die faalt omdat de code er nog niet is, dan de kleinste code die hem laat slagen, en dan netter maken terwijl de tests groen blijven. Een test die nooit rood was, heeft nog niets bewezen.", "The order is red, green, tidy up: first a test that fails because the code is not there yet, then the smallest code that makes it pass, and then make it neater while the tests stay green. A test that was never red has proved nothing yet."]
    },
    {
      kop: ["Schrijven, testen, herstellen", "Write, test, fix"],
      tekst: ["Een AI-assistent kan zelf programma’s starten. Hij schrijft de code, voert de tests uit, leest welke test faalt, past de code aan en probeert opnieuw. Dat rondje herhaalt hij tot alles slaagt. Zo werkt hij soms een uur zelfstandig door. Jij kunt intussen iets anders doen, en leest aan het eind wat er veranderd is. Geef hem wel een grens mee, zoals: stop na vijf pogingen en vertel wat je hebt geprobeerd.", "An AI assistant can start programs itself. It writes the code, runs the tests, reads which test fails, changes the code and tries again. It repeats that loop until everything passes. That way it sometimes works on its own for an hour. Meanwhile you can do something else, and read at the end what has changed. Do give it a limit, such as: stop after five attempts and tell me what you tried."],
      bouwer: ["Zo’n assistent die zelf programma’s mag starten, heet een AI-agent. Hij gebruikt gereedschap: bestanden lezen en schrijven, opdrachten uitvoeren en de uitkomst lezen.", "Such an assistant that may start programs itself is called an AI agent. It uses tools: reading and writing files, running commands and reading the result."],
      maker: ["Elk rondje gaat de uitvoer van de tests terug in de context van het model. Daar staat welke test faalde, met welke waarde. Het model kiest daarop een volgende stap. Zonder grens kan zo’n rondje eindeloos doorgaan, daarom stopt een agent na een vast aantal pogingen of vraagt hij jou.", "Every round the output of the tests goes back into the model’s context. It says which test failed, with which value. The model picks its next step from that. Without a limit such a round can go on forever, so an agent stops after a fixed number of tries or asks you."]
    },
    {
      kop: ["Let op de tests", "Watch the tests"],
      tekst: ["Een AI wil dat de tests slagen. De makkelijkste weg is soms de test aanpassen in plaats van de code. Dan is alles groen, maar de fout zit er nog. Kijk daarom altijd wat de AI aan de tests veranderde, en waarom. Het is als een leerling die het antwoordblad verandert in plaats van de som. Zeg daarom vooraf dat de tests van jou zijn, en dat hij er niet aan mag komen zonder het te vragen.", "An AI wants the tests to pass. The easiest way is sometimes to change the test instead of the code. Then everything is green, but the bug is still there. So always look at what the AI changed in the tests, and why. It is like a pupil changing the answer sheet instead of the sum. So say beforehand that the tests are yours, and that it may not touch them without asking."],
      bouwer: ["Een test aanpassen tot hij slaagt, heet de test omzeilen. Kijk in de lijst met wijzigingen of er een testbestand bij zit. Zit het er onverwacht bij, vraag dan waarom.", "Changing a test until it passes is called getting around the test. Check in the list of changes whether a test file is in it. If it is there unexpectedly, ask why."],
      maker: ["Omzeilen kan op veel manieren: een verwacht antwoord veranderen, een test overslaan, of code die het testgeval herkent en daar het juiste antwoord teruggeeft. Zeg vooraf dat de tests niet mogen veranderen, of zet ze op een plek die de agent niet mag aanpassen.", "Getting around a test can be done in many ways: changing an expected answer, skipping a test, or code that recognises the test case and returns the right answer there. Say beforehand that the tests must not change, or put them somewhere the agent may not modify."]
    },
    {
      kop: ["Jij beslist", "You decide"],
      tekst: ["Een goede AI-assistent vraagt toestemming voor stappen die je niet terugdraait, zoals bestanden wissen of iets live zetten. Lees wat hij wil doen voordat je ja zegt. Hij doet het werk, maar jij bent verantwoordelijk voor wat er gebeurt. Zeg liever één keer te vaak nee dan één keer te snel ja. Snap je niet wat een stap doet, vraag dan eerst om uitleg in gewone woorden.", "A good AI assistant asks permission for steps you cannot undo, such as deleting files or putting something live. Read what it wants to do before you say yes. It does the work, but you are responsible for what happens. Better to say no once too often than yes once too quickly. If you do not understand what a step does, first ask for an explanation in plain words."],
      bouwer: ["Om toestemming vragen voor gevaarlijke stappen heet een mens in de lus. Jij bent de laatste controle voordat iets gebeurt wat niet terug kan.", "Asking permission for dangerous steps is called a human in the loop. You are the last check before something happens that cannot be undone."],
      maker: ["Een agent krijgt het best alleen de rechten die hij nodig heeft: werken in één map, op een eigen tak, zonder toegang tot echte klantgegevens. Gaat er dan iets mis, dan is de schade klein en draai je de tak gewoon weg.", "An agent is best given only the rights it needs: working in one folder, on its own branch, without access to real customer data. If something then goes wrong, the damage is small and you simply throw the branch away."]
    },
    {
      kop: ["Een voorbeeld: een uur zelf testen", "An example: an hour of testing by itself"],
      tekst: ["Je geeft de agent drie tests: 50 euro wordt 45, 49 blijft 49, 80 wordt 72. Hij schrijft code en draait de tests: de test van 50 faalt. Hij leest de melding, verandert > in >= en draait opnieuw: alles groen. In de lijst met wijzigingen zie je alleen het codebestand. De tests zijn niet aangeraakt. Zo weet je dat hij de fout echt oploste, en niet wegmoffelde.", "You give the agent three tests: 50 euro becomes 45, 49 stays 49, 80 becomes 72. It writes code and runs the tests: the 50 test fails. It reads the message, changes > into >= and runs again: all green. In the list of changes you only see the code file. The tests were not touched. That way you know it really solved the fault, and did not hide it."],
      heel: ['bouwer'], bouwer: ["Had de agent de test van 50 veranderd naar 50 blijft 50, dan was alles ook groen. Alleen de lijst met wijzigingen had dat laten zien. Daarom kijk je die lijst altijd na, ook als alles groen is.", "Had the agent changed the 50 test into 50 stays 50, everything would have been green too. Only the list of changes would have shown it. That is why you always check that list, even when everything is green."],
      maker: ["In de melding staat: verwacht 45, gekregen 50. Dat zijn precies de gegevens die het model nodig heeft om de grens te vinden. Een goede test geeft zo’n duidelijke melding, en daarom werkt een agent met goede tests veel beter dan zonder.", "The message says: expected 45, got 50. That is exactly the information the model needs to find the limit. A good test gives such a clear message, and that is why an agent works much better with good tests than without."]
    },
    {
      kop: ["Wie kijkt mee?", "Who checks the work?"],
      tekst: ["Een AI die zelf schrijft en zelf test, kijkt naar zijn eigen werk. Dat is net als je eigen brief nalezen: handig, maar je mist dingen. Daarom laten teams vaak een tweede blik meekijken. Dat kan een mens zijn, maar ook een tweede AI die alleen de wijzigingen leest en zoekt naar fouten, zonder te weten hoe de eerste erover dacht. Twee paar ogen zien meer.", "An AI that writes and tests by itself is looking at its own work. That is like proofreading your own letter: handy, but you miss things. That is why teams often let someone else check it. That can be a person, but also a second AI that only reads the changes and looks for errors, without knowing what the first one thought. Two pairs of eyes see more."],
      bouwer: ["Zo’n tweede blik heet een review. De beste reviewer krijgt alleen de code en de vraag, niet de uitleg van de schrijver, want die uitleg trekt je mee in dezelfde denkfout. Kijk extra goed bij wijzigingen aan tests of aan regels over veiligheid.", "Such a second look is called a review. The best reviewer gets only the code and the question, not the writer’s explanation, because that explanation pulls you into the same mistake. Look extra carefully at changes to tests or to rules about safety."],
      maker: ["Bij Schakel draait bij elke wijziging een vaste reeks controles (CI): alle tests, de bouw en extra regels, zoals dat elke tekst een Engelse vertaling heeft. Die controles kan de agent niet zelf uitzetten zonder dat het opvalt. Zo vormen tests, een onafhankelijke review en een mens die de grote keuzes maakt samen het vangnet.", "At Schakel, every change triggers a fixed series of checks (CI): all tests, the build and extra rules, such as every text having an English translation. The agent cannot switch those checks off without it being noticed. Together, tests, an independent review and a person making the big choices form the safety net."]
    }
  ],
  proef: {
    w: "agent",
    kop: ["Proefje: test of code?", "Try it: test or code?"],
    tekst: ["Een AI-assistent maakt de korting van een webwinkel. Eén test faalt. Hij bedenkt twee manieren om de test groen te krijgen. Welke laat je hem doen?", "An AI assistant makes the discount for a web shop. One test fails. It comes up with two ways to make the test green. Which do you let it do?"],
    opdracht: ["Kies de manier die de fout echt oplost.", "Choose the way that really fixes the bug."]
  },
  vragen: [
    {
      q: ["Zet op volgorde hoe een AI-assistent met tests werkt.", "Put in order how an AI assistant works with tests."],
      opts: [
        ["Jij schrijft voorbeelden op als tests", "You write examples down as tests"],
        ["De AI schrijft de code", "The AI writes the code"],
        ["De AI voert de tests uit en leest welke faalt", "The AI runs the tests and reads which one fails"],
        ["De AI past de code aan en probeert opnieuw", "The AI changes the code and tries again"]
      ],
      why: ["Omdat de tests er eerst staan, weet de AI precies wanneer hij klaar is: als alle tests slagen.", "Because the tests are there first, the AI knows exactly when it is done: when all tests pass."],
      kind: "order"
    },
    {
      q: ["Een test faalt en de AI past de test aan. Wat is het gevaar?", "A test fails and the AI changes the test. What is the danger?"],
      opts: [
        ["Alles is groen, maar de fout zit er nog", "Everything is green, but the bug is still there"],
        ["De computer raakt in de war en gaat kapot", "The computer gets confused and breaks"],
        ["De test wordt te lang om nog te lezen", "The test becomes too long to read"],
        ["Geen, de AI weet beter wat er moet gebeuren", "None, the AI knows better what should happen"]
      ],
      a: 0,
      why: ["De test moest de fout juist vangen.", "The test was meant to catch the bug."]
    },
    {
      q: ["De AI-assistent wil oude bestanden wissen. Wat doe je?", "The AI assistant wants to delete old files. What do you do?"],
      opts: [
        ["Eerst lezen welke bestanden en waarom", "First read which files and why"],
        ["Meteen ja zeggen, hij weet het beter", "Say yes straight away, it knows better"],
        ["De computer uitzetten", "Switch off the computer"],
        ["Hem een andere opdracht geven", "Give it another task"]
      ],
      a: 0,
      why: ["Wissen draai je niet terug, en jij bent verantwoordelijk.", "You cannot undo deleting, and you are responsible."]
    }
  ],
  kern: [
    ["Schrijf eerst de voorbeelden op, dan weet de AI wanneer hij klaar is.", "Write down the examples first, then the AI knows when it is done."],
    ["Een AI-assistent schrijft, test en herstelt in een rondje tot alles slaagt.", "An AI assistant writes, tests and fixes in a loop until everything passes."],
    ["Kijk wat hij aan de tests verandert, en lees wat hij wil doen voordat je ja zegt.", "Look at what it changes in the tests, and read what it wants to do before you say yes."]
  ]
});
