import { les } from '../../les.ts';

export default les({
  slug: "net-wat-een-cookie-onthoudt",
  titel: ["Wat een cookie onthoudt", "What a cookie remembers"],
  doel: ["Ontdek waarom een website zonder cookies niet weet dat jij het bent, en hoe advertentiebedrijven dezelfde truc gebruiken om je te volgen.", "Discover why a website without cookies does not know it is you, and how advertising companies use the same trick to follow you."],
  leer: ["Een server vergeet je na elke vraag. Een cookie lost dat op: een klein briefje dat de site in je browser zet, en dat je browser bij elke volgende vraag meestuurt. Zo blijft je winkelmandje gevuld en blijf je ingelogd. Maar een advertentiebedrijf dat op veel sites een stukje heeft, kan met hetzelfde briefje zien welke sites jij bezoekt. Daarom moet een site je toestemming vragen voor cookies die je volgen.", "A server forgets you after every request. A cookie solves that: a small note the site puts in your browser, which your browser sends along with every next request. That way your shopping basket stays full and you stay logged in. But an advertising company that has a piece on many sites can use the same note to see which sites you visit. That is why a site must ask your permission for cookies that follow you."],
  kaarten: [
    {
      kop: ["Een server met een slecht geheugen", "A server with a bad memory"],
      tekst: ["Elke vraag aan een server staat op zichzelf. De server weet niet dat jij het bent die net ook al iets vroeg. Zonder iets extra’s zou je winkelmandje bij elke klik leeg zijn, en zou je na elke pagina opnieuw moeten inloggen. Stel je een winkelier voor die na elke zin vergeet wie je bent. Je moet dan steeds opnieuw vertellen wat je al had uitgezocht.", "Every request to a server stands on its own. The server does not know it is you who just asked something too. Without something extra your shopping basket would be empty at every click, and you would have to log in again after every page. Imagine a shopkeeper who forgets who you are after every sentence. You would keep having to say again what you had already picked out."],
      bouwer: ["HTTP heet daarom staatloos (stateless): elke vraag is los. Dat maakt servers eenvoudig en schaalbaar, want elke server kan elke vraag beantwoorden. Maar voor een mandje of een inlog moet er toch iets onthouden worden.", "That is why HTTP is called stateless: each request is separate. That makes servers simple and scalable, because any server can answer any request. But for a basket or a login something has to be remembered after all."],
      maker: ["De oplossing is een sessie: de server maakt een willekeurig nummer, bewaart wat bij dat nummer hoort in zijn eigen database, en geeft jou alleen het nummer. Wie dat nummer heeft, is voor de server jou; daarom moet het lang en onraadbaar zijn.", "The solution is a session: the server makes a random number, keeps what belongs to that number in its own database, and gives you only the number. Whoever has that number is you as far as the server knows; that is why it must be long and unguessable."]
    },
    {
      kop: ["Een briefje in je browser", "A note in your browser"],
      tekst: ["Bij het eerste antwoord geeft de site een klein briefje mee: een cookie, met bijvoorbeeld mandje=8f3a. Je browser bewaart het en stuurt het bij elke volgende vraag aan die site mee. Zo herkent de site je weer. Het lijkt op een garderobenummer: op het briefje zelf staat niets over je jas, maar bij de balie weten ze er precies de goede bij te vinden.", "With the first answer the site hands over a small note: a cookie, with for example basket=8f3a. Your browser keeps it and sends it with every next request to that site. That way the site recognises you again. It is like a cloakroom ticket: the ticket itself says nothing about your coat, but at the desk they know exactly which one belongs to it."],
      bouwer: ["De server zet een cookie met de kopregel Set-Cookie, de browser stuurt hem terug met Cookie. Een cookie hoort bij één domein, en de browser stuurt hem alleen naar dat domein. Hij kan na het sluiten van de browser verdwijnen, of een vaste vervaldatum hebben.", "The server sets a cookie with the Set-Cookie header, the browser sends it back with Cookie. A cookie belongs to one domain, and the browser only sends it to that domain. It can disappear when the browser closes, or have a fixed expiry date."],
      maker: ["Een cookie is hooguit zo’n 4 kilobyte. Extra vlaggen beschermen hem: Secure (alleen over https), HttpOnly (scripts op de pagina kunnen hem niet lezen) en SameSite (niet meesturen als een andere site de vraag start). Andere opslag in de browser, zoals localStorage, gaat nooit vanzelf mee.", "A cookie is at most about 4 kilobytes. Extra flags protect it: Secure (only over https), HttpOnly (scripts on the page cannot read it) and SameSite (not sent along when another site starts the request). Other storage in the browser, such as localStorage, never goes along by itself."]
    },
    {
      kop: ["Cookies die je volgen", "Cookies that follow you"],
      tekst: ["Op veel sites staat een stukje van hetzelfde advertentiebedrijf. Dat stukje zet zijn eigen cookie. Bezoek je tien van die sites, dan stuurt je browser tien keer hetzelfde cookie naar dat bedrijf, met de naam van de site erbij. Zo ziet het waar je komt. Na een paar weken weet het zo dat jij van fietsen houdt, een huis zoekt en vaak ’s nachts leest, zonder je naam te kennen.", "Many sites contain a piece from the same advertising company. That piece sets its own cookie. If you visit ten of those sites, your browser sends the same cookie to that company ten times, with the site’s name along with it. That way it sees where you go. After a few weeks it knows that you like cycling, are looking for a house and often read at night, without knowing your name."],
      bouwer: ["Een cookie van de site zelf heet een first-party cookie, een cookie van een ander bedrijf op die pagina een third-party cookie. Zo’n stukje hoeft niet zichtbaar te zijn: vaak is het een plaatje van één beeldpunt, dat alleen bestaat om je browser het cookie te laten sturen.", "A cookie from the site itself is called a first-party cookie, a cookie from another company on that page a third-party cookie. Such a piece need not be visible: often it is a picture of a single pixel, which only exists to make your browser send the cookie."],
      maker: ["Zonder cookies proberen sommige bedrijven je te herkennen aan je apparaat: schermmaat, lettertypes, tijdzone en de manier waarop je browser tekent (fingerprinting). Daar helpt een cookiebanner niet tegen; browsers maken die kenmerken daarom bewust minder uniek.", "Without cookies some companies try to recognise you by your device: screen size, fonts, time zone and the way your browser draws (fingerprinting). A cookie banner does not help against that; that is why browsers deliberately make those features less unique."]
    },
    {
      kop: ["De vraag om toestemming", "The request for permission"],
      tekst: ["Voor cookies die nodig zijn, zoals je mandje of je inlog, hoeft een site niets te vragen. Voor cookies die je volgen wel. Daarom zie je die balk met Accepteren en Weigeren, en weigeren moet net zo makkelijk zijn als accepteren. Weigeren heeft geen nadeel: de site werkt daarna gewoon. Je ziet nog steeds reclame, alleen is die niet meer op jou uitgezocht.", "For cookies that are needed, such as your basket or your login, a site does not need to ask anything. For cookies that follow you it does. That is why you see that bar with Accept and Refuse, and refusing must be just as easy as accepting. Refusing has no downside: the site simply works afterwards. You still see adverts, only they are no longer picked for you."],
      bouwer: ["Die regel komt uit de Telecommunicatiewet en de Europese privacywet (AVG). De Autoriteit Persoonsgegevens controleert erop. Een vooraf aangevinkt vakje of een site die je pas binnenlaat na Accepteren, mag niet.", "That rule comes from the Dutch Telecommunications Act and the European privacy law (GDPR). The Dutch Data Protection Authority checks it. A box ticked in advance, or a site that only lets you in after Accept, is not allowed."],
      maker: ["Cookies voor anonieme bezoekerstellingen met weinig gevolgen voor je privacy mogen in Nederland zonder toestemming. Schakel telt bezoeken zonder cookies. Of een site zich aan je keuze houdt, zie je in de ontwikkelhulp onder Opslag: welke cookies er na Weigeren toch staan.", "In the Netherlands, cookies for anonymous visitor counts with little impact on your privacy are allowed without permission. Schakel counts visits without cookies. Whether a site respects your choice you can see in the developer tools under Storage: which cookies are still there after Refuse."]
    },
    {
      kop: ["Een voorbeeld: schoenen die je volgen", "An example: shoes that follow you"],
      tekst: ["Je bekijkt schoenen in een webwinkel. Een uur later zie je dezelfde schoenen in een advertentie op een nieuwssite. Dat komt doordat beide sites een stukje van hetzelfde advertentiebedrijf hebben, dat je via zijn cookie herkende. Het voelt alsof er iemand meekeek, of alsof je telefoon meeluistert. Maar er is niets geheims aan: het is alleen een briefje dat op twee plekken herkend wordt.", "You look at shoes in a web shop. An hour later you see the same shoes in an advert on a news site. That is because both sites have a piece from the same advertising company, which recognised you through its cookie. It feels as if someone was watching, or as if your phone is listening in. But there is nothing secret about it: it is only a note that is recognised in two places."],
      bouwer: ["Wis je je cookies, of weigerde je ze bij de winkel, dan herkent het bedrijf je niet en zie je een willekeurige advertentie. Je mandje bij de winkel ben je dan wel kwijt, want ook dat stond in een cookie.", "If you clear your cookies, or refused them at the shop, the company does not recognise you and you see a random advert. You do lose your basket at the shop, because that was in a cookie too."],
      maker: ["Het tonen van zo’n advertentie gaat via een veiling die in een fractie van een seconde plaatsvindt (real-time bidding): adverteerders bieden op jouw blik, met wat ze over je weten. Daarbij gaan gegevens over jou langs tientallen bedrijven.", "Showing such an advert goes through an auction that happens in a fraction of a second (real-time bidding): advertisers bid on your view, with what they know about you. Data about you passes dozens of companies in the process."]
    },
    {
      kop: ["Een cookie met een einddatum", "A cookie with an end date"],
      tekst: ["Sommige cookies zijn weg zodra je de browser sluit. Die zijn handig voor een winkelmandje tijdens één bezoek. Andere krijgen een einddatum mee, bijvoorbeeld over een maand. Daarom blijf je op sommige sites wekenlang ingelogd. Een site kan ook zeggen dat zijn cookie alleen over een beveiligde verbinding mag. Log dus uit op een computer die niet van jou is.", "Some cookies are gone as soon as you close the browser. They are handy for a shopping basket during one visit. Others get an end date, for example in a month. That is why you stay logged in on some sites for weeks. A site can also say that its cookie may only travel over a secure connection. So log out on a computer that is not yours."],
      bouwer: ["Een inlogcookie is eigenlijk een sleutel: wie hem heeft, is voor de site jou. Daarom zet een goede site er een paar regels bij. Het cookie mag niet door programmaatjes op de pagina gelezen worden, en het gaat niet mee als een andere site jouw browser stiekem iets laat vragen. Uitloggen wist het cookie aan beide kanten.", "A login cookie is really a key: whoever has it is you, as far as the site is concerned. That is why a good site adds a few rules. The cookie may not be read by little programs on the page, and it does not go along when another site secretly makes your browser ask for something. Logging out erases the cookie on both sides."],
      maker: ["Sessiecookies hebben geen Expires of Max-Age; blijvende wel. Kiest een site niets, dan zet Chrome de vlag SameSite zelf op Lax. Met Secure gaat een cookie alleen over https, met HttpOnly kan code op de pagina er niet bij. Lax houdt hem tegen bij de meeste verzoeken vanaf andere sites.", "Session cookies have no Expires or Max-Age; persistent ones do. If a site chooses nothing, Chrome sets the SameSite flag to Lax itself. With Secure a cookie only travels over https, with HttpOnly code on the page cannot reach it. Lax holds it back for most requests from other sites."]
    },
    {
      kop: ["Browsers die volgcookies tegenhouden", "Browsers that block tracking cookies"],
      tekst: ["Safari en Firefox houden cookies van advertentiebedrijven op andere sites al jaren tegen, of geven elke site een eigen apart potje. Het advertentiebedrijf ziet dan niet meer dat jij op tien sites dezelfde bent. Chrome, de meest gebruikte browser, wilde dat ook doen, maar koos er uiteindelijk voor om ze niet standaard te blokkeren. Welke browser je kiest, maakt dus uit.", "Safari and Firefox have blocked cookies from advertising companies on other sites for years, or give every site its own separate jar. The advertising company then no longer sees that you are the same person on ten sites. Chrome, the most used browser, wanted to do that too, but in the end chose not to block them by default. So it matters which browser you choose."],
      bouwer: ["Volgers zoeken daarom andere wegen. Ze vragen je in te loggen of je e-mailadres te geven, zodat ze je op elke site herkennen. Of ze laten de site zelf de gegevens doorsturen, buiten je browser om. Een volgcookie tegenhouden helpt dus, maar is niet het hele verhaal.", "So trackers look for other ways. They ask you to log in or give your email address, so they recognise you on every site. Or they have the site itself pass on the data, bypassing your browser. Blocking a tracking cookie helps, but it is not the whole story."],
      maker: ["Safari heeft Intelligent Tracking Prevention, Firefox Total Cookie Protection (cookie-opslag per bovenliggende site, partitionering). Google trok in 2024 en 2025 zijn plan terug om cookies van derden uit Chrome te halen. Alternatieven voor volgers zijn server-side tagging en gehashte e-mailadressen als vaste sleutel over sites heen.", "Safari has Intelligent Tracking Prevention, Firefox Total Cookie Protection (cookie storage per top-level site, partitioning). In 2024 and 2025 Google withdrew its plan to remove third-party cookies from Chrome. Alternatives for trackers are server-side tagging and hashed email addresses as a fixed key across sites."]
    }
  ],
  proef: {
    w: "cookies",
    kop: ["Proefje: nodig of volgen?", "Try it: needed or following?"],
    tekst: ["Zeg bij elk cookie of het nodig is voor de site of dat het je volgt.", "Say for each cookie whether it is needed for the site or whether it follows you."],
    opdracht: ["Zeg bij elk cookie of het nodig is of je volgt.", "Say for each cookie whether it is needed or follows you."]
  },
  vragen: [
    {
      q: ["Waarom heeft een website cookies nodig om je ingelogd te houden?", "Why does a website need cookies to keep you logged in?"],
      opts: [
        ["De server vergeet je na elke vraag", "The server forgets you after every request"],
        ["Zonder cookies werkt je wachtwoord niet", "Without cookies your password does not work"],
        ["Cookies maken de verbinding sneller", "Cookies make the connection faster"],
        ["De browser kan anders geen plaatjes tonen", "Otherwise the browser cannot show pictures"]
      ],
      a: 0,
      why: ["Elke vraag staat op zichzelf; het cookie zegt wie je bent.", "Every request stands on its own; the cookie says who you are."]
    },
    {
      q: ["Hoe kan een advertentiebedrijf zien welke sites je bezoekt?", "How can an advertising company see which sites you visit?"],
      opts: [
        ["Het heeft een stukje op al die sites, met één eigen cookie", "It has a piece on all those sites, with one cookie of its own"],
        ["Het leest de cookies van alle andere sites", "It reads the cookies of all other sites"],
        ["Het vraagt je provider elke dag om een lijst met al je bezoeken", "It asks your provider every day for a list of all your visits"],
        ["Het leest mee via de wifi in de huizen van alle bezoekers", "It reads along through the wifi in the homes of all visitors"]
      ],
      a: 0,
      why: ["Je browser stuurt het cookie mee naar dat bedrijf, op elke site waar het staat.", "Your browser sends the cookie along to that company, on every site where it appears."]
    },
    {
      q: ["Waarvoor hoeft een site geen toestemming te vragen?", "What does a site not need to ask permission for?"],
      opts: [
        ["Een cookie voor je winkelmandje", "A cookie for your shopping basket"],
        ["Een cookie dat je ingelogd houdt", "A cookie that keeps you logged in"],
        ["Een cookie dat je op andere sites volgt", "A cookie that follows you on other sites"],
        ["Een cookie voor gerichte advertenties", "A cookie for targeted adverts"]
      ],
      a: [0, 1],
      why: ["Wat nodig is voor de site mag; volgen vraagt toestemming.", "What is needed for the site is allowed; following needs permission."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een cookie is een briefje dat de site in je browser zet, en dat je browser bij elke vraag meestuurt.", "A cookie is a note the site puts in your browser, which your browser sends along with every request."],
    ["Zo blijft je winkelmandje gevuld en blijf je ingelogd.", "That way your shopping basket stays full and you stay logged in."],
    ["Cookies van andere bedrijven kunnen je over veel sites volgen; die mag je weigeren.", "Cookies from other companies can follow you across many sites; you may refuse those."]
  ]
});
