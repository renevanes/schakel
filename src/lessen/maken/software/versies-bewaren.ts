import { les } from '../../les.ts';

export default les({
  slug: "prog-versies-bewaren",
  titel: ["Versies bewaren", "Keeping versions"],
  doel: ["Ontdek hoe programmeurs elke stap bewaren, zodat ze altijd terug kunnen naar een versie die werkte.", "Discover how programmers save every step, so they can always go back to a version that worked."],
  leer: ["Versiebeheer bewaart elke wijziging met een beschrijving; zo zie je wat er veranderde en ga je terug als iets stukgaat.", "Version control saves every change with a description; that way you see what changed and go back when something breaks."],
  kaarten: [
    {
      kop: ["Opslaan als… definitief", "Save as… final"],
      tekst: ["Wie een werkstuk maakt, kent het: verslag, verslag-nieuw, verslag-definitief, verslag-echt-definitief. Bij een programma met duizenden bestanden werkt dat niet. Daar bewaart een speciaal programma elke stap voor je. Je hoeft dan geen namen meer te verzinnen: er is steeds één map, en de hele geschiedenis zit er onzichtbaar achter. Ook na een jaar kun je nog zien hoe het op een bepaalde dag was.", "Anyone who writes an essay knows it: report, report-new, report-final, report-really-final. For a program with thousands of files that does not work. There a special program saves every step for you. You then no longer have to invent names: there is always one folder, with the whole history invisibly behind it. Even after a year you can still see what it was like on a certain day."],
      bouwer: ["Elk bestand opnieuw opslaan met een nieuwe naam is versiebeheer met de hand. Het mist wat je eigenlijk wilt weten: wat er veranderde tussen twee versies, en waarom.", "Saving every file again under a new name is version control by hand. It misses what you really want to know: what changed between two versions, and why."],
      maker: ["Git bewaart bij elke stap de stand van het hele project, maar een bestand dat niet veranderde slaat het niet opnieuw op, en gelijke stukken perst het samen. Daardoor blijft zelfs een geschiedenis van tienduizenden stappen klein. Met één opdracht zie je het verschil tussen twee willekeurige versies, regel voor regel.", "At every step Git keeps the state of the whole project, but it does not store a file again if it did not change, and it squeezes identical pieces together. That way even a history of tens of thousands of steps stays small. With one command you see the difference between any two versions, line by line."]
    },
    {
      kop: ["Elke stap met een briefje", "Every step with a note"],
      tekst: ["Zo’n programma heet versiebeheer. Het bekendste heet Git. Bij elke stap bewaar je wat er veranderde, met een kort briefje erbij: ‘knop Opslaan toegevoegd’. Later zie je precies wie wat wanneer veranderde, en waarom. Schrijf zo’n briefje voor iemand die er niet bij was, want over een half jaar ben jij dat zelf. Schrijf dus niet ‘dingen aangepast’, maar wat je aanpaste en waarom.", "Such a program is called version control. The best known is called Git. With every step you save what changed, with a short note: ‘Save button added’. Later you see exactly who changed what, when, and why. Write such a note for someone who was not there, because in six months that will be you. So do not write ‘changed things’, but what you changed and why."],
      bouwer: ["Zo’n bewaarde stap heet een commit, en het briefje heet het commitbericht. Elke commit krijgt een unieke code, een vingerafdruk van de inhoud, zodat niemand hem stiekem kan veranderen.", "Such a saved step is called a commit, and the note is called the commit message. Every commit gets a unique code, a fingerprint of the contents, so nobody can change it secretly."],
      maker: ["Git berekent die code met een hashfunctie over de inhoud, het briefje en de code van de vorige commit. Daardoor hangen alle commits als een ketting aan elkaar: verander je iets in een oude commit, dan veranderen de codes van alle commits erna.", "Git calculates that code with a hash function over the contents, the note and the code of the previous commit. That way all commits hang together like a chain: change something in an old commit, and the codes of all later commits change."]
    },
    {
      kop: ["Terug naar wat werkte", "Back to what worked"],
      tekst: ["Gaat er iets stuk, dan ga je terug naar de laatste versie die werkte en kijk je wat er daarna veranderde. Daar zit de fout. Zo durf je ook iets uit te proberen: je kunt altijd terug. Het is als een opslagpunt in een spel: vlak voor iets moeilijks leg je er een vast. Hoe kleiner de stappen, hoe makkelijker je straks ziet welke het was. Bewaar dus vaak, en niet pas aan het eind van de dag.", "If something breaks, you go back to the last version that worked and look at what changed after that. That is where the mistake is. That also lets you dare to try something: you can always go back. It is like a save point in a game: you make one just before something difficult. The smaller the steps, the easier it is to see later which one it was. So save often, and not only at the end of the day."],
      bouwer: ["Teruggaan heet terugdraaien (revert): je maakt een nieuwe commit die de wijziging ongedaan maakt. De geschiedenis blijft dus bewaard, ook de fout.", "Going back is called reverting: you make a new commit that undoes the change. So the history is kept, including the mistake."],
      maker: ["Met git bisect zoekt Git de foute commit door te halveren. Jij zegt bij een oude versie dat hij goed was en bij de nieuwe dat hij fout is. Git kiest steeds een commit in het midden en vraagt goed of fout. Bij duizend commits weet je in een stap of tien welke het was.", "With git bisect Git finds the bad commit by halving. You say an old version was good and the new one is bad. Git keeps picking a commit in the middle and asks good or bad. With a thousand commits you know in about ten steps which one it was."]
    },
    {
      kop: ["Samen aan één programma", "Together on one program"],
      tekst: ["Met versiebeheer werken honderden mensen tegelijk aan hetzelfde programma. Elk werkt op een eigen zijtak en voegt die samen als hij klaar en getest is. Schakel wordt ook zo gemaakt: elke wijziging staat in Git, met een briefje erbij. Hebben twee mensen dezelfde regel veranderd, dan vraagt het programma welke het moet worden. Zo gaat er van niemand werk verloren.", "With version control hundreds of people work on the same program at once. Each works on their own side branch and merges it when it is finished and tested. Schakel is made like this too: every change is in Git, with a note. If two people changed the same line, the program asks which one it should be. That way nobody’s work gets lost."],
      bouwer: ["Zo’n zijtak heet een branch. Samenvoegen heet mergen. Op GitHub vraag je dat aan met een pull request, zodat anderen je wijziging eerst kunnen bekijken.", "Such a side branch is called a branch. Joining it is called merging. On GitHub you ask for that with a pull request, so others can look at your change first."],
      maker: ["Bij een pull request draaien vaak eerst vanzelf alle tests, en daarna leest een collega de wijziging na (code review). Pas als beide goed zijn, gaat hij naar de gezamenlijke versie, meestal main genoemd. Een tak die weken apart blijft, raakt steeds verder achter op die versie. Daarom voegen teams liever elke dag iets kleins samen.", "With a pull request all the tests often run by themselves first, and then a colleague reads the change (code review). Only when both are fine does it go to the main branch, usually simply called main. A branch that stays apart for weeks falls further and further behind that main branch. That is why teams prefer to merge something small every day."]
    },
    {
      kop: ["Een voorbeeld: de knop deed het gisteren nog", "An example: the button still worked yesterday"],
      tekst: ["Gisteren werkte de knop Opslaan. Vandaag niet. In de geschiedenis staan drie commits van vandaag: ‘kleuren aangepast’, ‘knop verplaatst’ en ‘teksten vertaald’. Je gaat terug naar vlak voor ‘knop verplaatst’: dan werkt de knop. Vlak erna werkt hij niet. Het verschil van die ene commit laat zien dat er een regel wegviel. In drie stappen was het gevonden, zonder te gokken.", "Yesterday the Save button worked. Today it does not. The history has three commits from today: ‘colours changed’, ‘button moved’ and ‘texts translated’. You go back to just before ‘button moved’: the button works. Just after it, it does not. The difference of that one commit shows a line went missing. It was found in three steps, without guessing."],
      bouwer: ["Het verschil toont weggehaalde regels met een min en nieuwe regels met een plus. Zo zie je in één oogopslag dat de regel die de knop aan het opslaan koppelt, bij het verplaatsen is weggevallen.", "The difference shows removed lines with a minus and new lines with a plus. That way you see at a glance that the line connecting the button to saving fell away during the move."],
      maker: ["Daarom zijn kleine commits handig: elk doet één ding met een duidelijk briefje. Had alles in één commit gezeten, dan had je in honderden veranderde regels moeten zoeken. Met een test voor de knop was de fout bovendien nooit in de geschiedenis gekomen.", "That is why small commits are handy: each does one thing with a clear note. If everything had been in one commit, you would have had to search through hundreds of changed lines. With a test for the button the mistake would never have got into the history at all."]
    },
    {
      kop: ["Twee mensen, dezelfde regel", "Two people, the same line"],
      tekst: ["Werken twee mensen aan hetzelfde programma, dan veranderen ze meestal verschillende stukken. Versiebeheer voegt dat dan vanzelf samen. Maar soms veranderen ze precies dezelfde regel, ieder op een andere manier. De een maakt de knop blauw, de ander groen. Dan kan het programma niet zelf kiezen. Het laat beide versies zien en vraagt een mens om te beslissen welke blijft.", "When two people work on the same program, they usually change different pieces. Version control then joins them by itself. But sometimes they change exactly the same line, each in a different way. One makes the button blue, the other green. Then the program cannot choose by itself. It shows both versions and asks a person to decide which one stays."],
      bouwer: ["Zo’n botsing heet een conflict. Git zet dan beide versies in het bestand, met strepen ertussen, en wacht. Jij kiest, of je maakt een mix van de twee, en bewaart het resultaat. Kleine, korte stappen en vaak samenvoegen maken de kans op conflicten veel kleiner.", "Such a clash is called a conflict. Git then puts both versions in the file, with lines between them, and waits. You choose, or you make a mix of the two, and save the result. Small, short steps and joining often make conflicts much less likely."],
      maker: ["Git vergelijkt beide kanten met hun gezamenlijke voorouder: de commit waar de twee takken uit elkaar gingen. Wat maar aan één kant veranderde, neemt hij zonder vragen over. Alleen waar beide kanten hetzelfde stuk anders aanpasten, ontstaat een conflict. Dat heet een three-way merge. Een conflict oplossen is ook een wijziging die je test, want twee goede stukken kunnen samen toch fout zijn.", "Git compares both sides with their common ancestor: the commit where the two branches split. What changed on only one side it takes over without asking. Only where both sides changed the same piece differently does a conflict arise. That is called a three-way merge. Resolving a conflict is also a change you test, because two good pieces can still be wrong together."]
    }
  ],
  proef: {
    w: "versies",
    kop: ["Proefje: terug naar wat werkte", "Try it: back to what worked"],
    tekst: ["Na een paar versies werkt afvinken niet meer in je lijstjes-app. Naar welke versie ga je terug?", "After a few versions ticking off no longer works in your list app. Which version do you go back to?"],
    opdracht: ["Kies de laatste versie die nog werkte.", "Choose the last version that still worked."]
  },
  vragen: [
    {
      q: ["Wat doet versiebeheer?", "What does version control do?"],
      opts: [
        ["Het bewaart elke wijziging met een beschrijving", "It saves every change with a description"],
        ["Het maakt een programma sneller bij elke versie", "It makes a program faster with every version"],
        ["Het schrijft de code voor je, stap voor stap", "It writes the code for you, step by step"],
        ["Het wist oude bestanden zodat er ruimte vrijkomt", "It deletes old files to free up space"]
      ],
      a: 0,
      why: ["Zo zie je wat er veranderde en kun je terug.", "That way you see what changed and can go back."]
    },
    {
      q: ["In versie 3 ging iets stuk. Waar zoek je de fout?", "Something broke in version 3. Where do you look for the mistake?"],
      opts: [
        ["In wat er tussen versie 2 en 3 veranderde", "In what changed between version 2 and 3"],
        ["In versie 1, want daar is alles begonnen", "In version 1, because that is where it all began"],
        ["In alle bestanden tegelijk, regel voor regel", "In all the files at once, line by line"],
        ["In versie 4, want die is het nieuwst", "In version 4, because it is the newest"]
      ],
      a: 0,
      why: ["Versie 2 werkte nog, dus de fout zit in de wijziging daarna.", "Version 2 still worked, so the mistake is in the change after it."]
    },
    {
      q: ["Waarom durf je met versiebeheer meer uit te proberen?", "Why do you dare to try more with version control?"],
      opts: [
        ["Je kunt altijd terug naar een versie die werkte", "You can always go back to a version that worked"],
        ["Versiebeheer herstelt elke fout vanzelf voor je", "Version control fixes every mistake for you"],
        ["Niemand anders kan zien wat je verandert", "Nobody else can see what you change"],
        ["Een programma met versies kan niet meer stuk", "A program with versions can no longer break"]
      ],
      a: 0,
      why: ["Elke stap is bewaard.", "Every step is saved."]
    }
  ],
  kern: [
    ["Versiebeheer bewaart elke wijziging met een kort briefje.", "Version control saves every change with a short note."],
    ["Gaat iets stuk, ga dan terug naar de laatste versie die werkte en kijk wat er daarna veranderde.", "If something breaks, go back to the last version that worked and look at what changed after it."],
    ["Met versiebeheer werken veel mensen tegelijk aan één programma.", "With version control many people work on one program at once."]
  ]
});
