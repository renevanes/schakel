import { les } from '../../les';

export default les({
  slug: "bev-ingelogd-blijven",
  titel: ["Ingelogd blijven", "Staying logged in"],
  doel: ["Ontdek hoe een website onthoudt dat je ingelogd bent, en waarom een gestolen cookie zo waardevol is.", "Discover how a website remembers that you are logged in, and why a stolen cookie is so valuable."],
  leer: ["Een website vergeet je na elke klik. Om je ingelogd te houden geeft hij je na het inloggen een lang willekeurig nummer, dat je browser in een cookie bewaart en bij elke klik meestuurt. Wie dat nummer steelt, is voor de website jou, zonder wachtwoord en zonder tweede stap. Daarom moet een sessie verlopen, en wist uitloggen hem op de server.", "A website forgets you after every click. To keep you logged in it gives you a long random number after you log in, which your browser keeps in a cookie and sends along with every click. Whoever steals that number is you to the website, without password and without second step. That is why a session must expire, and logging out deletes it on the server."],
  kaarten: [
    {
      kop: ["Een website vergeet je", "A website forgets you"],
      tekst: ["Elke klik op een website is een losse vraag. De server weet niet vanzelf dat de vorige vraag ook van jou kwam. Zonder extra trucje zou je bij elke pagina opnieuw moeten inloggen.", "Every click on a website is a separate request. The server does not know by itself that the previous request came from you too. Without an extra trick you would have to log in again on every page."],
      bouwer: ["Het web werkt met HTTP, en HTTP is staatloos: elk verzoek staat op zichzelf. Om toch een gesprek te houden maakt de server na het inloggen een sessie aan: een stukje geheugen met wie je bent, onder een willekeurig sessienummer.", "The web runs on HTTP, and HTTP is stateless: each request stands on its own. To still hold a conversation the server creates a session after login: a bit of memory with who you are, under a random session number."],
      maker: ["Het sessienummer moet onvoorspelbaar zijn, minstens 128 bits uit een goede toevalsmaker. Een oplopend nummer of de tijd in milliseconden kun je raden. Na het inloggen hoort de server een nieuw nummer te geven, zodat een nummer dat een aanvaller je vooraf toespeelde niet blijft werken (session fixation).", "The session number must be unpredictable, at least 128 bits from a good random generator. A counting number or the time in milliseconds can be guessed. After login the server should give a new number, so that a number an attacker slipped you beforehand does not keep working (session fixation)."]
    },
    {
      kop: ["Het nummer in een cookie", "The number in a cookie"],
      tekst: ["Je browser bewaart het sessienummer in een cookie, een klein bestandje van de website. Bij elke klik stuurt hij het mee. De server zoekt het nummer op en weet weer wie je bent.", "Your browser keeps the session number in a cookie, a small file from the website. With every click it sends it along. The server looks up the number and knows again who you are."],
      bouwer: ["Een sessiecookie heeft vlaggen die het beschermen. HttpOnly betekent dat scripts op de pagina het niet kunnen lezen. Met de vlag Secure gaat het alleen over https. SameSite zegt dat het niet meegaat als een andere site een verzoek naar jouw bank laat sturen.", "A session cookie has flags that protect it. HttpOnly means scripts on the page cannot read it. With the Secure flag it only travels over https. SameSite says it does not go along when another site makes your browser send a request to your bank."],
      maker: ["Zonder SameSite kan een kwaadaardige site een formulier naar je bank laten versturen, en je browser stuurt je cookie braaf mee. Dat heet cross-site request forgery (CSRF). Sites beschermen zich daarom ook met een geheim nummer in elk formulier dat een andere site niet kent.", "Without SameSite a malicious site can make a form submit to your bank, and your browser dutifully sends your cookie along. That is called cross-site request forgery (CSRF). Sites therefore also protect themselves with a secret number in each form that another site does not know."]
    },
    {
      kop: ["Een gestolen cookie", "A stolen cookie"],
      tekst: ["Wie jouw sessiecookie heeft, is voor de website jou. Hij hoeft geen wachtwoord te weten en geen code van je telefoon. Daarom proberen dieven tegenwoordig vaak cookies te stelen in plaats van wachtwoorden.", "Whoever has your session cookie is you to the website. They need no password and no code from your phone. That is why thieves nowadays often try to steal cookies instead of passwords."],
      bouwer: ["Dat heet sessiekaping (session hijacking). Cookies worden gestolen door schadelijke software die de cookiebestanden van je browser kopieert (infostealers), of door een nepsite die tussen jou en de echte site in zit en alles doorgeeft, ook de cookie na je tweede stap.", "That is called session hijacking. Cookies are stolen by malware that copies your browser’s cookie files (infostealers), or by a fake site that sits between you and the real site and passes everything on, including the cookie after your second step."],
      maker: ["Browsers werken aan het vastmaken van een sessie aan je apparaat (Device Bound Session Credentials). De browser maakt een sleutelpaar in een beveiligde chip en bewijst steeds dat hij die sleutel heeft. Een gekopieerde cookie werkt dan op een andere computer niet meer.", "Browsers are working on binding a session to your device (Device Bound Session Credentials). The browser makes a key pair in a secure chip and keeps proving it has that key. A copied cookie then no longer works on another computer."]
    },
    {
      kop: ["Verlopen en uitloggen", "Expiring and logging out"],
      tekst: ["Een sessie hoort na een tijd af te lopen, bijvoorbeeld als je een kwartier niets doet. Klik je op Uitloggen, dan moet de server de sessie wissen. Alleen de cookie in je browser weggooien is niet genoeg: een gestolen kopie zou dan blijven werken.", "A session should end after a while, for example if you do nothing for fifteen minutes. If you click Log out, the server must delete the session. Only throwing away the cookie in your browser is not enough: a stolen copy would keep working."],
      bouwer: ["Er zijn twee klokken: een tijdslimiet bij niets doen (idle timeout) en een absolute limiet, waarna je hoe dan ook opnieuw moet inloggen. Bij een bank zijn ze kort, bij een webwinkel langer. Bij wijziging van je wachtwoord horen al je andere sessies te stoppen.", "There are two clocks: an idle timeout and an absolute limit, after which you have to log in again no matter what. At a bank they are short, at a web shop longer. When you change your password all your other sessions should stop."],
      maker: ["Bij grote apps zit de sessie vaak niet in het geheugen van één server maar in een gedeelde opslag, of in een ondertekend inlogbewijs dat de server niet hoeft op te zoeken. Dat laatste is snel, maar lastig in te trekken: het blijft geldig tot het verloopt.", "In big apps the session often is not in one server’s memory but in shared storage, or in a signed login proof the server does not have to look up. The latter is fast, but hard to revoke: it stays valid until it expires."]
    },
    {
      kop: ["Een voorbeeld: de bibliotheekcomputer", "An example: the library computer"],
      tekst: ["Je leest je mail op een computer in de bibliotheek en loopt weg zonder uit te loggen. De volgende bezoeker opent de browser, en je mail staat nog open. Je wachtwoord was niet nodig: de cookie deed het werk.", "You read your mail on a library computer and walk away without logging out. The next visitor opens the browser, and your mail is still open. Your password was not needed: the cookie did the work."],
      bouwer: ["Op een gedeelde computer gebruik je daarom een privévenster, dat alle cookies weggooit als je het sluit, en log je altijd uit. Bij Blijf ingelogd zet de site een cookie die weken geldig is: handig thuis, riskant op een gedeelde computer.", "On a shared computer you therefore use a private window, which throws away all cookies when you close it, and always log out. With Stay logged in the site sets a cookie that is valid for weeks: handy at home, risky on a shared computer."],
      maker: ["In je accountinstellingen zie je bij veel diensten een lijst met actieve sessies: apparaat, plaats en tijd. Daar kun je een sessie op afstand beëindigen. De server wist dan dat sessienummer, en wie het nog heeft wordt bij de volgende klik naar de inlogpagina gestuurd.", "In your account settings many services show a list of active sessions: device, place and time. There you can end a session remotely. The server then deletes that session number, and whoever still has it is sent to the login page on the next click."]
    }
  ],
  proef: {
    w: "sessie",
    kop: ["Proefje: komt de dief erin?", "Try it: does the thief get in?"],
    tekst: ["Iemand heeft een kopie van je sessiecookie. Zeg bij elke situatie of hij daarmee in je account komt.", "Someone has a copy of your session cookie. Say for each situation whether that gets them into your account."],
    opdracht: ["Zeg bij elke situatie of de dief erin komt.", "Say for each situation whether the thief gets in."]
  },
  vragen: [
    {
      q: ["Waarom is een gestolen sessiecookie zo waardevol voor een dief?", "Why is a stolen session cookie so valuable to a thief?"],
      opts: [
        ["Hij is ermee ingelogd zonder wachtwoord of tweede stap", "It logs them in without password or second step"],
        ["Er staat je wachtwoord in leesbare tekst in", "It contains your password in readable text"],
        ["Hij kan er je hele computer mee overnemen", "They can take over your whole computer with it"],
        ["Hij kan er je wachtwoord mee veranderen zonder dat het opvalt", "They can change your password with it unnoticed"]
      ],
      a: 0,
      why: ["De server kijkt bij elke klik alleen naar het sessienummer.", "At every click the server only looks at the session number."]
    },
    {
      q: ["Wat moet er gebeuren als je op Uitloggen klikt?", "What must happen when you click Log out?"],
      opts: [
        ["De server wist de sessie", "The server deletes the session"],
        ["Alleen de browser gooit de cookie weg", "Only the browser throws away the cookie"],
        ["Het wachtwoord wordt opnieuw ingesteld", "The password is reset"],
        ["De pagina wordt opnieuw geladen", "The page is reloaded"]
      ],
      a: 0,
      why: ["Anders blijft een gestolen kopie van de cookie werken.", "Otherwise a stolen copy of the cookie keeps working."]
    },
    {
      q: ["Wat beschermt een sessiecookie?", "What protects a session cookie?"],
      opts: [
        ["De vlag HttpOnly", "The HttpOnly flag"],
        ["Een korte tijdslimiet", "A short time limit"],
        ["Een sessienummer dat oploopt", "A session number that counts up"],
        ["Het sessienummer in het adres zetten", "Putting the session number in the address"]
      ],
      a: [0, 1],
      why: ["Een oplopend nummer kun je raden, en een adres wordt gedeeld en opgeslagen.", "A counting number can be guessed, and an address gets shared and stored."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Na het inloggen stuurt je browser bij elke klik een sessienummer in een cookie mee.", "After logging in your browser sends a session number in a cookie with every click."],
    ["Wie de sessiecookie steelt, is binnen zonder wachtwoord of tweede stap.", "Whoever steals the session cookie is inside without password or second step."],
    ["Een sessie moet verlopen, en uitloggen wist hem op de server.", "A session must expire, and logging out deletes it on the server."]
  ]
});
