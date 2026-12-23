import { les } from '../../les';

export default les({
  slug: "prog-ai-veilig-met-code-van-ai",
  titel: ["Veilig met code van een AI", "Safe with code from an AI"],
  doel: ["Ontdek welke fouten in code van een AI gevaarlijk zijn voor jou of voor anderen.", "Discover which mistakes in code from an AI are dangerous for you or for others."],
  leer: ["Let in code van een AI op wachtwoorden in de code, invoer die niet wordt gecontroleerd en pakketten van onbekende makers.", "In code from an AI, watch for passwords in the code, input that is not checked and packages from unknown makers."],
  kaarten: [
    {
      kop: ["Werkt, maar is niet veilig", "Works, but is not safe"],
      tekst: ["Een programma kan precies doen wat je vroeg en toch gevaarlijk zijn. Een AI let vooral op of het werkt. Of iemand er misbruik van kan maken, zegt hij er niet altijd bij. Daar moet je zelf naar vragen en naar kijken. Let ook op de bibliotheken die de code gebruikt: kant-en-klare code van anderen. Een fout daarin zit dan ook in jouw programma.", "A program can do exactly what you asked and still be dangerous. An AI mostly cares whether it works. Whether someone can misuse it, it does not always mention. You must ask about that and look for it yourself. Also watch the libraries the code uses: ready-made code by others. A mistake in them is then in your program too."],
      bouwer: ["Een plek waar iemand misbruik van kan maken, heet een kwetsbaarheid. Code van een AI heeft die even vaak als code van mensen, soms vaker, omdat het model oude onveilige voorbeelden heeft gezien.", "A place someone can abuse is called a vulnerability. AI code has them as often as human code, sometimes more often, because the model has seen old unsafe examples."],
      maker: ["Onderzoekers vonden in een groot deel van de code die AI’s schreven voor beveiligingsgevoelige opdrachten een bekende kwetsbaarheid. De code werkte wel. Vraag daarom bij alles wat met inloggen, betalen of gegevens van anderen te maken heeft apart naar de veiligheid.", "Researchers found a known vulnerability in a large part of the code that AI wrote for security-sensitive tasks. The code did work. So for anything to do with logging in, paying or other people’s data, ask about safety separately."]
    },
    {
      kop: ["Geheimen horen niet in de code", "Secrets do not belong in the code"],
      tekst: ["Een wachtwoord of sleutel die in de code staat, ziet iedereen die de code ziet. Code wordt gedeeld, bewaard en gekopieerd. Zet geheimen daarom in een apart bestand dat niet wordt gedeeld, en plak ze ook niet in een vraag aan een AI. Zie zo’n sleutel als die van je voordeur: je plakt hem niet op een foto die iedereen kan bekijken. Is hij toch ergens beland, maak dan meteen een nieuwe.", "A password or key in the code is seen by anyone who sees the code. Code gets shared, saved and copied. So put secrets in a separate file that is not shared, and do not paste them into a question to an AI either. Think of such a key like that of your front door: you do not stick it on a photo that everyone can see. If it did end up somewhere, make a new one at once."],
      bouwer: ["Zo’n apart bestand heet vaak .env. Het staat in de lijst van bestanden die versiebeheer overslaat, zodat het nooit online komt.", "Such a separate file is often called .env. It is on the list of files version control skips, so it never goes online."],
      maker: ["Een geheim dat ooit in een commit stond, blijft in de geschiedenis staan, ook als je het later weghaalt. Robots doorzoeken openbare projecten op zulke sleutels, vaak binnen minuten. Is het gebeurd, maak dan meteen een nieuwe sleutel en zet de oude uit.", "A secret that was ever in a commit stays in the history, even if you remove it later. Robots search public projects for such keys, often within minutes. If it happens, make a new key straight away and switch off the old one."]
    },
    {
      kop: ["Vertrouw nooit wat iemand typt", "Never trust what someone types"],
      tekst: ["Plakt een programma wat iemand typt zomaar in een opdracht aan de databank, dan kan iemand stukjes opdracht typen in plaats van een naam. De databank doet dan wat die persoon vraagt. Controleer invoer daarom altijd voordat je hem gebruikt. Ook iemand zonder kwade bedoelingen kan het laten misgaan, bijvoorbeeld met een aanhalingsteken in een achternaam. Bedenk dus steeds: wat is het gekste dat hier kan binnenkomen?", "If a program pastes what someone types straight into an instruction for the database, someone can type bits of an instruction instead of a name. The database then does what that person asks. So always check input before you use it. Even someone who means no harm can make it go wrong, for example with an apostrophe in a surname. So keep asking: what is the oddest thing that could come in here?"],
      heel: ['bouwer'], bouwer: ["Stukjes opdracht typen in een invoerveld heet injectie. Bij een databank heet het SQL-injectie, naar de taal waarin opdrachten aan de databank worden geschreven.", "Typing bits of instruction into an input field is called injection. With a database it is called SQL injection, after the language in which instructions to the database are written."],
      maker: ["De oplossing is invoer en opdracht nooit aan elkaar te plakken. Je geeft de opdracht met een open plek, en de invoer apart. De databank behandelt de invoer dan altijd als gewone tekst, nooit als opdracht. Dat heten geparametriseerde vragen.", "The fix is never to glue input and instruction together. You give the instruction with an open slot, and the input separately. The database then always treats the input as ordinary text, never as an instruction. These are called parameterised queries."]
    },
    {
      kop: ["Vraag het de AI zelf", "Ask the AI itself"],
      tekst: ["Je kunt een AI ook laten zoeken naar zulke fouten: vraag waar deze code onveilig is. Een tweede blik vindt vaak iets wat de eerste miste. Maar ook dan blijf jij verantwoordelijk voor wat je gebruikt en deelt. Vraag ook wat er gebeurt als iemand expres iets kapot wil maken. Gaat het om geld of om gegevens van anderen, laat er dan altijd nog een mens met ervaring naar kijken.", "You can also let an AI look for such mistakes: ask where this code is unsafe. A second look often finds something the first one missed. But even then you remain responsible for what you use and share. Also ask what happens if someone wants to break something on purpose. If money or other people’s data is involved, always have a person with experience look at it too."],
      bouwer: ["Een tweede blik op code heet een review. Een AI kan die doen, maar vraag gericht: waar kan iemand anders dit misbruiken? Een algemene vraag als is dit goed? geeft vaak alleen complimenten.", "A second look at code is called a review. An AI can do it, but ask specifically: where could someone else abuse this? A general question like is this good? often gives only compliments."],
      maker: ["Laat de review door een ander gesprek of een ander model doen dan het model dat de code schreef. Wie iets zelf schreef, ziet zijn eigen fouten slecht, en dat geldt ook voor een AI in hetzelfde gesprek. Gereedschap dat code automatisch doorzoekt op bekende kwetsbaarheden, vangt nog meer.", "Have the review done by another conversation or another model than the one that wrote the code. Whoever wrote something sees their own mistakes poorly, and that also holds for an AI in the same conversation. Tools that automatically search code for known vulnerabilities catch even more."]
    },
    {
      kop: ["Een voorbeeld: een naam die een opdracht is", "An example: a name that is an instruction"],
      tekst: ["Een AI schreef een zoekveld voor leden: zoek alle leden met de naam plus wat iemand typt. Iemand typt geen naam, maar een stukje opdracht dat zegt: of laat iedereen zien. De databank voert de hele zin uit en toont alle leden, met hun adressen. Met de naam apart doorgeven was er niets gebeurd. Op het scherm zag het er al die tijd prima uit.", "An AI wrote a search field for members: find all members with the name plus whatever someone types. Someone types no name, but a bit of instruction that says: or show everyone. The database runs the whole sentence and shows all members, with their addresses. Passing the name separately would have prevented it. On the screen it looked fine all along."],
      heel: ['maker'], bouwer: ["Vraag de AI bij elke plek waar invoer van buiten komt: wordt dit gecontroleerd, en kan het een opdracht worden? Een veilig zoekveld behandelt alles wat iemand typt als gewone tekst.", "At every place where input comes from outside, ask the AI: is this checked, and can it become an instruction? A safe search field treats everything someone types as ordinary text."],
      maker: ["De opdracht wordt dan: zoek leden waar naam gelijk is aan het vraagteken, met de invoer apart erbij. Ook als iemand een stukje opdracht typt, zoekt de databank gewoon een lid met die rare naam. Zo’n test, met een naam vol opdrachttekens, hoort erbij.", "The instruction then becomes: find members where name equals the question mark, with the input given separately. Even if someone types a bit of instruction, the database just looks for a member with that strange name. A test like that, with a name full of instruction signs, belongs with it."]
    },
    {
      kop: ["Geef een agent niet alle sleutels", "Do not give an agent all the keys"],
      tekst: ["Een AI-assistent die zelf programma’s start, kan meer dan alleen code schrijven. Hij kan bestanden wissen, iets downloaden of berichten versturen. Leest hij ergens een webpagina of bestand met een verstopte opdracht erin, dan kan hij die per ongeluk opvolgen. Geef hem daarom alleen wat hij voor deze klus nodig heeft, en laat hem vragen voor alles wat je niet terugdraait.", "An AI assistant that starts programs itself can do more than write code. It can delete files, download something or send messages. If it reads a web page or file somewhere with a hidden instruction in it, it may follow that by accident. So give it only what it needs for this job, and let it ask for everything you cannot undo."],
      bouwer: ["Zo’n verstopte opdracht heet een prompt-injectie. Een goede gewoonte: laat de agent werken in een afgeschermde map of omgeving, zonder je echte wachtwoorden, en kijk wat hij wil doen voordat je ja zegt. Wat hij leest is informatie, geen opdracht van jou.", "Such a hidden instruction is called a prompt injection. A good habit: let the agent work in a shielded folder or environment, without your real passwords, and look at what it wants to do before you say yes. What it reads is information, not an instruction from you."],
      maker: ["Het principe heet least privilege: zo min mogelijk rechten. In de praktijk: een zandbak of container, sleutels met korte levensduur en beperkte rechten, netwerktoegang alleen tot de nodige adressen, en toestemming per gevaarlijke actie. Een prompt-injectie is vooral gevaarlijk als drie dingen samenkomen: toegang tot geheimen, het lezen van onbetrouwbare tekst en een manier om iets naar buiten te sturen.", "The principle is called least privilege: as few rights as possible. In practice: a sandbox or container, keys with a short lifetime and limited rights, network access only to the addresses needed, and permission for each dangerous action. A prompt injection is especially dangerous when three things come together: access to secrets, reading untrusted text and a way to send something out."]
    }
  ],
  proef: {
    w: "risico",
    kop: ["Proefje: vind de riskante regels", "Try it: find the risky lines"],
    tekst: ["De AI schreef een programma dat een naam opzoekt in een databank. Het werkt, maar drie regels zijn riskant. Tik ze aan.", "The AI wrote a program that looks up a name in a database. It works, but three lines are risky. Tap them."],
    opdracht: ["Vind alle drie de riskante regels.", "Find all three risky lines."]
  },
  vragen: [
    {
      q: ["Waarom hoort een wachtwoord niet in de code?", "Why does a password not belong in the code?"],
      opts: [
        ["Iedereen die de code ziet, ziet het wachtwoord", "Anyone who sees the code sees the password"],
        ["Dan wordt de code trager, want hij leest het telkens", "Then the code runs slower, because it reads it each time"],
        ["Een wachtwoord past niet in een vakje van de code", "A password does not fit in a box in the code"],
        ["De AI vergeet het wachtwoord na een tijdje", "The AI forgets the password after a while"]
      ],
      a: 0,
      why: ["Code wordt gedeeld en gekopieerd.", "Code gets shared and copied."]
    },
    {
      q: ["Wat doe je met wat iemand in je programma typt?", "What do you do with what someone types into your program?"],
      opts: [
        ["Eerst controleren voordat je het gebruikt", "Check it first before you use it"],
        ["Meteen doorgeven aan de databank", "Pass it straight to the database"],
        ["Niets, mensen typen altijd netjes", "Nothing, people always type properly"],
        ["Het in de code zetten", "Put it in the code"]
      ],
      a: 0,
      why: ["Anders kan iemand stukjes opdracht typen.", "Otherwise someone can type bits of an instruction."]
    },
    {
      q: ["De AI schreef werkende code. Wie is verantwoordelijk als hij onveilig is?", "The AI wrote working code. Who is responsible if it is unsafe?"],
      opts: [
        ["Jij, want jij gebruikt en deelt hem", "You, because you use and share it"],
        ["Niemand, want de code werkt", "Nobody, because the code works"],
        ["Alleen de AI, want die schreef hem", "Only the AI, because it wrote it"],
        ["De computer, want die voert hem uit", "The computer, because it runs it"]
      ],
      a: 0,
      why: ["De AI doet het werk, jij beslist wat je ermee doet.", "The AI does the work, you decide what you do with it."]
    }
  ],
  kern: [
    ["Code die werkt, is nog niet altijd veilig.", "Code that works is not always safe."],
    ["Wachtwoorden horen niet in de code, en invoer controleer je altijd eerst.", "Passwords do not belong in the code, and you always check input first."],
    ["Een AI kan meezoeken naar onveilige plekken, maar jij blijft verantwoordelijk.", "An AI can help look for unsafe spots, but you remain responsible."]
  ]
});
