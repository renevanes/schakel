import { les } from '../../les';

export default les({
  slug: "net-te-veel-in-een-vakje",
  titel: ["Te veel in een geheugenvakje", "Too much in a memory box"],
  doel: ["Ontdek hoe een te lange tekst in het geheugen over een grens heen loopt, en hoe een programma dat tegenhoudt.", "Discover how a text that is too long runs over a boundary in memory, and how a program stops that."],
  leer: ["Schrijft een programma meer in een geheugenvak dan erin past, dan overschrijft het wat ernaast ligt; een lengtecontrole voorkomt dat.", "If a program writes more into a memory box than fits, it overwrites what lies next to it; a length check prevents that."],
  kaarten: [
    {
      kop: ["Vakjes naast elkaar", "Boxes side by side"],
      tekst: ["Het geheugen van een computer is een lange rij vakjes, elk met een nummer. Een programma zet voor je naam bijvoorbeeld acht vakjes apart. Direct daarna, in het volgende vakje, bewaart het iets anders: of je de beheerder bent.", "A computer’s memory is a long row of boxes, each with a number. A program sets aside eight boxes for your name, for example. Right after them, in the next box, it keeps something else: whether you are the administrator."],
      bouwer: ["Zo’n rij vakjes voor een naam heet een buffer. In de taal C geef je op hoeveel vakjes hij krijgt, en daarna moet de programmeur zelf opletten. Wat direct daarna in het geheugen staat, hangt af van hoe het programma het geheugen indeelt.", "Such a row of boxes for a name is called a buffer. In the language C you say how many boxes it gets, and after that the programmer has to watch out. What comes directly after it in memory depends on how the program divides up memory."],
      maker: ["De vakjes van een functie staan vaak samen met het adres waar het programma na de functie terug moet. Een buffer die overloopt, kan dat adres overschrijven. Dan springt het programma naar een plek die de aanvaller kiest.", "A function’s boxes are often kept together with the address the program must return to after the function. A buffer that overflows can overwrite that address. Then the program jumps to a place the attacker chooses."]
    },
    {
      kop: ["Het loopt over", "It overflows"],
      tekst: ["Typ je een naam van twaalf letters en kijkt het programma niet hoe lang hij is, dan schrijft het gewoon door. De letters negen tot en met twaalf komen in de vakjes erna terecht. Zo kan een te lange naam het vakje beheerder overschrijven. Dat heet overlopen (buffer overflow).", "If you type a name of twelve letters and the program does not check how long it is, it just keeps writing. Letters nine to twelve land in the boxes after it. So a name that is too long can overwrite the administrator box. This is called overflowing (buffer overflow)."],
      bouwer: ["De naam van twaalf letters past niet in acht vakjes, en de vier letters te veel komen in het vakje beheerder. Staat daar daarna iets anders dan 0, dan denkt het programma dat jij de beheerder bent.", "The twelve-letter name does not fit in eight boxes, and the four extra letters end up in the admin box. If that then holds anything other than 0, the program thinks you are the admin."],
      maker: ["Aanvallers sturen geen letters maar zorgvuldig gekozen bytes: het eind van hun invoer is precies het adres van hun eigen stukje programma. Daarom zetten besturingssystemen het geheugen tegenwoordig op willekeurige plekken, en mag het deel met gegevens niet worden uitgevoerd.", "Attackers send not letters but carefully chosen bytes: the end of their input is exactly the address of their own piece of program. That is why operating systems now put memory in random places, and the part with data may not be run."]
    },
    {
      kop: ["Een van de oudste lekken", "One of the oldest holes"],
      tekst: ["Dit soort fout zit al vijftig jaar in programma’s, en is nog steeds een van de vaakst gevonden lekken. Het gebeurt vooral in talen waarin de programmeur zelf het geheugen regelt, zoals C. Veel updates die je installeert dichten precies zo’n fout.", "This kind of mistake has been in programs for fifty years, and it is still one of the most often found holes. It happens mostly in languages where the programmer manages memory themselves, such as C. Many updates you install close exactly this kind of mistake."],
      bouwer: ["Microsoft en Google zeiden allebei dat ongeveer 70 procent van de ernstige lekken in hun software met geheugenfouten te maken heeft, zoals overlopen. In C kun je buiten een rij vakjes schrijven zonder dat de taal je tegenhoudt.", "Microsoft and Google both said that about 70 percent of the serious holes in their software have to do with memory faults, such as overflowing. In C you can write outside a row of boxes without the language stopping you."],
      maker: ["Het eerste bekende programma dat zichzelf over internet verspreidde, in 1988, gebruikte al zo’n overloop in een programma dat vragen over gebruikers beantwoordde. In een paar uur zat het op duizenden computers.", "The first well-known program that spread itself over the internet, in 1988, already used such an overflow in a program that answered questions about users. Within a few hours it was on thousands of computers."]
    },
    {
      kop: ["Eerst meten, dan schrijven", "Measure first, then write"],
      tekst: ["De oplossing is eenvoudig: kijk eerst hoe lang iets is en weiger wat niet past. Nieuwere programmeertalen zoals Rust doen die controle vanzelf. Daarom stappen grote makers over op zulke talen voor de onderdelen die het meest worden aangevallen.", "The fix is simple: first check how long something is and refuse what does not fit. Newer programming languages such as Rust do that check by themselves. That is why big makers are switching to such languages for the parts that are attacked most."],
      bouwer: ["In talen als Python, Java en Rust controleert de taal bij elke rij vakjes of je er niet buiten schrijft. Gaat het mis, dan stopt het programma met een foutmelding, in plaats van stilletjes iets anders te overschrijven.", "In languages such as Python, Java and Rust the language checks for every row of boxes that you do not write outside it. If it goes wrong, the program stops with an error message, instead of quietly overwriting something else."],
      maker: ["Rust controleert het meeste al voordat het programma draait, zodat het bijna geen extra tijd kost. Daarom komt Rust nu in de kern van Linux, Android en Windows. Oude code in C wordt stukje voor stukje vervangen, te beginnen met de delen die invoer van buiten lezen.", "Rust checks most things before the program runs, so it costs almost no extra time. That is why Rust is now going into the core of Linux, Android and Windows. Old code in C is replaced piece by piece, starting with the parts that read input from outside."]
    },
    {
      kop: ["Een voorbeeld: de naam Bartholomeus", "An example: the name Bartholomeus"],
      tekst: ["Het programma heeft 8 vakjes voor je naam, en direct daarna het vakje beheerder, dat op 0 staat. Je typt Bartholomeus: 12 letters. De eerste 8 passen. De m komt in het vakje beheerder, de rest nog verder. Het vakje is niet meer 0, en het programma denkt dat je beheerder bent.", "The program has 8 boxes for your name, and directly after them the admin box, which is set to 0. You type Bartholomeus: 12 letters. The first 8 fit. The m lands in the admin box, the rest even further. The box is no longer 0, and the program thinks you are the admin."],
      bouwer: ["De oplossing is één regel: is de naam langer dan 8, weiger hem of knip hem af. Een programmeur die het vergeet, maakt het lek. Daarom laten makers programma’s ook duizenden rare invoeren proberen, om zulke fouten te vinden voordat een aanvaller het doet.", "The solution is one rule: if the name is longer than 8, refuse it or cut it off. A programmer who forgets makes the hole. That is why makers also let programs try thousands of strange inputs, to find such faults before an attacker does."],
      maker: ["In C kopieert een oude, veelgebruikte functie tekst door tot het eind, hoe lang die ook is. Veiligere functies krijgen de grootte van het doel mee en stoppen daar. Een programma dat de lengte niet meegeeft, vraagt eigenlijk om een lek.", "In C an old, widely used function copies text right to the end, however long it is. Safer functions are given the size of the destination and stop there. A program that does not pass the length is really asking for a hole."]
    }
  ],
  proef: {
    w: "overloop",
    kop: ["Proefje: acht vakjes voor je naam", "Try it: eight boxes for your name"],
    tekst: ["Typ een naam. Kijk wat er gebeurt met het vakje beheerder als de naam langer is dan acht letters. Zet daarna de lengtecontrole aan.", "Type a name. Watch what happens to the administrator box when the name is longer than eight letters. Then switch on the length check."],
    opdracht: ["Laat een te lange naam weigeren met de lengtecontrole.", "Use the length check to refuse a name that is too long."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er als een programma meer in een vak schrijft dan erin past?", "What happens when a program writes more into a box than fits?"],
      opts: [
        ["Het overschrijft wat ernaast in het geheugen ligt", "It overwrites what lies next to it in memory"],
        ["De rest verdwijnt vanzelf, want die past nergens", "The rest simply disappears, as it fits nowhere"],
        ["Het vak wordt vanzelf groter tot alles erin past", "The box grows by itself until everything fits"],
        ["De computer zet de rest van de tekst in de cloud", "The computer puts the rest of the text in the cloud"]
      ],
      a: 0,
      why: ["Het geheugen is één lange rij: na het laatste vakje komt gewoon het volgende.", "Memory is one long row: after the last box comes simply the next one."]
    },
    {
      q: ["Hoe voorkom je dat een tekst overloopt?", "How do you stop a text from overflowing?"],
      opts: [
        ["Eerst de lengte meten en weigeren wat niet past", "Measure the length first and refuse what does not fit"],
        ["Een langer wachtwoord kiezen, zodat niemand erbij kan", "Choose a longer password, so nobody can get in"],
        ["De computer vaker herstarten, dan wordt het geheugen leeg", "Restart the computer more often, so memory is cleared"],
        ["Alleen hoofdletters gebruiken, want die nemen minder plek", "Use only capital letters, as they take less room"]
      ],
      a: 0,
      why: ["Wat niet past, komt dan nooit in het geheugen terecht.", "What does not fit then never ends up in memory."]
    },
    {
      q: ["Waarom stappen makers over op talen als Rust?", "Why do makers switch to languages like Rust?"],
      opts: [
        ["Die controleren de lengte vanzelf", "They check the length by themselves"],
        ["Die zijn korter om te typen", "Their code is quicker to type"],
        ["Die hebben helemaal geen geheugen nodig", "They need no memory at all"],
        ["Die versleutelen alles in het geheugen", "They encrypt everything in memory"]
      ],
      a: 0,
      why: ["Dan kan een programmeur die controle niet meer vergeten.", "Then a programmer can no longer forget that check."]
    }
  ],
  kern: [
    ["Het geheugen is een rij vakjes: wat niet past, loopt over in het vakje ernaast.", "Memory is a row of boxes: what does not fit runs over into the next box."],
    ["Zo kan een te lange tekst iets belangrijks overschrijven, zoals wie de beheerder is.", "So a text that is too long can overwrite something important, such as who the administrator is."],
    ["Eerst de lengte meten en weigeren wat niet past, voorkomt dit lek.", "Measuring the length first and refusing what does not fit prevents this hole."]
  ]
});
