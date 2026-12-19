import { les } from '../../les';

export default les({
  slug: "net-slotje",
  titel: ["Het slotje in je browser", "The padlock in your browser"],
  doel: ["Ontdek hoe je browser weet dat een website echt is wie hij zegt.", "Discover how your browser knows a website really is who it says it is."],
  leer: ["Een certificaat is een bewijs dat een open sleutel bij een webadres hoort, ondertekend door een uitgever die je browser vertrouwt.", "A certificate is proof that an open key belongs to a web address, signed by an issuer your browser trusts."],
  kaarten: [
    {
      kop: ["Wiens slot is het?", "Whose lock is it?"],
      tekst: ["Een open sleutel kan iedereen maken, ook een oplichter. Hoe weet je browser dat het hangslot echt van je bank is, en niet van iemand die ertussen zit?", "Anyone can make an open key, including a crook. How does your browser know the padlock really belongs to your bank, and not to someone in between?"],
      bouwer: ["Iemand die tussen jou en de website in zit en alles doorgeeft, heet een man in het midden. Hij geeft jou zijn eigen open sleutel, en praat zelf met de echte website. Zonder controle merk je daar niets van.", "Someone who sits between you and the website and passes everything on is called a man in the middle. He gives you his own public key, and talks to the real website himself. Without a check you notice nothing."],
      maker: ["Op een open wifi-netwerk in een café kan een aanvaller zich voordoen als de router. Al je verkeer loopt dan via zijn laptop. Versleutelen alleen houdt hem niet tegen: je moet ook zeker weten van wie de sleutel is.", "On an open wifi network in a café an attacker can pretend to be the router. All your traffic then runs through his laptop. Encryption alone does not stop him: you must also know for sure whose key it is."]
    },
    {
      kop: ["Een paspoort voor een website", "A passport for a website"],
      tekst: ["Een website laat zijn open sleutel ondertekenen door een uitgever die iedereen kent, zoals een gemeente een paspoort maakt. Dat bewijs heet een certificaat. Er staat in: dit adres hoort bij deze open sleutel, en tot wanneer dat geldt.", "A website has its open key signed by an issuer everyone knows, like a government issues a passport. That proof is called a certificate. It says: this address belongs to this open key, and until when that holds."],
      bouwer: ["De uitgever controleert eerst dat de aanvrager het adres echt beheert, bijvoorbeeld door hem een bestand op de website te laten zetten. Daarna ondertekent hij het certificaat met zijn eigen geheime sleutel.", "The issuer first checks that the applicant really controls the address, for example by having them put a file on the website. Then the issuer signs the certificate with its own private key."],
      maker: ["Een certificaat geldt sinds 2026 hooguit 200 dagen, en vaak maar 90 dagen. In 2029 wordt het maximum 47 dagen. Er zijn gratis uitgevers die een programma op de server het certificaat vanzelf laten vernieuwen. Daardoor heeft bijna elke website nu een slotje.", "Since 2026 a certificate is valid for at most 200 days, and often only 90 days. In 2029 the maximum becomes 47 days. There are free issuers that let a program on the server renew the certificate by itself. That is why almost every website has a padlock now."]
    },
    {
      kop: ["Je browser controleert", "Your browser checks"],
      tekst: ["In je browser zit een lijst met uitgevers die hij vertrouwt. Bij elke website kijkt hij of het certificaat door zo’n uitgever is getekend, of het nog geldig is en of de naam klopt met het adres. Alles goed? Dan zie je het slotje. Iets mis? Dan krijg je een waarschuwing.", "Your browser holds a list of issuers it trusts. For every website it checks whether the certificate was signed by such an issuer, whether it is still valid and whether the name matches the address. All good? Then you see the padlock. Something wrong? Then you get a warning."],
      bouwer: ["Achter het certificaat zit een ketting. Het certificaat van de website is getekend door een tussenuitgever, en die weer door een hoofduitgever in de lijst van je browser. Je browser loopt de ketting na tot hij bij een naam komt die hij vertrouwt.", "Behind the certificate there is a chain. The website’s certificate is signed by an intermediate issuer, and that one by a main issuer in your browser’s list. Your browser follows the chain until it reaches a name it trusts."],
      maker: ["Alle uitgegeven certificaten worden ook in openbare logboeken geschreven. Zo kan een bank zien of iemand ooit een certificaat voor haar naam kreeg zonder dat zij dat vroeg. Een uitgever die fouten maakt, wordt door de browsers uit de lijst gegooid, zoals in 2011 met een Nederlandse uitgever gebeurde.", "All issued certificates are also written into public logs. That way a bank can see whether anyone ever got a certificate for its name without asking. An issuer that makes mistakes is thrown off the list by the browsers, as happened to a Dutch issuer in 2011."]
    },
    {
      kop: ["Wat het slotje níet zegt", "What the padlock does not say"],
      tekst: ["Het slotje zegt alleen dat je echt met dit adres praat en dat niemand meeleest. Een oplichter kan voor mijnbank-inloggen.xyz ook een echt certificaat krijgen. Kijk dus altijd naar het adres zelf, en neem een waarschuwing van je browser serieus.", "The padlock only says you really are talking to this address and nobody is reading along. A crook can also get a real certificate for mybank-login.xyz. So always look at the address itself, and take a warning from your browser seriously."],
      bouwer: ["Bij de meeste certificaten is alleen gecontroleerd dat de aanvrager het adres beheert, niet wie het is. Oplichters gebruiken daarom adressen die op het echte lijken, zoals rnijnbank.nl, met r en n in plaats van m.", "For most certificates it has only been checked that the applicant controls the address, not who they are. That is why scammers use addresses that look like the real one, such as rnybank.com, with r and n instead of m."],
      maker: ["Sommige nepadressen gebruiken letters uit een ander alfabet die er hetzelfde uitzien, zoals een Russische а in plaats van een gewone a. Browsers tonen zo’n adres daarom soms in een vreemde code, zodat je ziet dat er iets niet klopt.", "Some fake addresses use letters from another alphabet that look the same, such as a Russian а instead of an ordinary a. That is why browsers sometimes show such an address in a strange code, so that you see something is wrong."]
    },
    {
      kop: ["Een voorbeeld: inloggen bij je bank", "An example: logging in to your bank"],
      tekst: ["Je typt mijnbank.nl. De server stuurt zijn certificaat: dit adres hoort bij deze open sleutel, getekend door een uitgever. Je browser kijkt of de uitgever bekend is, of het nog geldig is en of de naam klopt. Pas als alle drie goed zijn, spreekt hij een sleutel af en zie je het slotje.", "You type mybank.com. The server sends its certificate: this address belongs to this public key, signed by an issuer. Your browser checks whether the issuer is known, whether it is still valid and whether the name matches. Only when all three are fine does it agree a key and do you see the padlock."],
      bouwer: ["Kom je op mijnbank-inloggen.xyz, dan kan alles kloppen: een echt certificaat, een slotje en een pagina die er net zo uitziet. Alleen het adres verraadt het. Gebruik daarom een bladwijzer of de app van je bank in plaats van een link.", "If you land on mybank-login.xyz, everything can be right: a real certificate, a padlock and a page that looks just the same. Only the address gives it away. So use a bookmark or your bank’s app instead of a link."],
      maker: ["Een wachtwoordbeheerder helpt hier ook: hij vult je wachtwoord alleen in op het echte adres. Vult hij op een pagina die er net zo uitziet als je bank niets in, dan is dat een goed waarschuwingsteken.", "A password manager helps here too: it only fills in your password on the real address. If it fills in nothing on a page that looks just like your bank, that is a good warning sign."]
    }
  ],
  proef: {
    w: "slotje",
    kop: ["Proefje: vertrouw je deze website?", "Try it: do you trust this website?"],
    tekst: ["Kijk bij elke website naar het slotje, het adres en het bewijs.", "For each website, look at the padlock, the address and the proof."],
    opdracht: ["Beoordeel alle vijf de websites goed.", "Judge all five websites correctly."]
  },
  vragen: [
    {
      q: ["Wat controleert je browser bij het certificaat van een website?", "What does your browser check in a website’s certificate?"],
      opts: [
        ["Of een uitgever die hij vertrouwt het tekende", "Whether an issuer it trusts signed it"],
        ["Of het nog geldig is", "Whether it is still valid"],
        ["Of de naam klopt met het adres", "Whether the name matches the address"],
        ["Of de mensen achter de website eerlijk zijn", "Whether the people behind the website are honest"],
        ["Hoe snel de website laadt", "How fast the website loads"]
      ],
      a: [0, 1, 2],
      why: ["Klopt alles, dan zie je het slotje. Of de mensen erachter eerlijk zijn, controleert het certificaat niet: ook een oplichter kan er een krijgen.", "If everything checks out, you see the padlock. The certificate does not check whether the people behind it are honest: a scammer can get one too."],
      kind: "multiple"
    },
    {
      q: ["Een website met een vreemde naam heeft een slotje. Is hij te vertrouwen?", "A website with a strange name has a padlock. Can you trust it?"],
      opts: [
        ["Niet zeker: het slotje zegt niets over wie erachter zit", "Not for sure: a padlock says nothing about the owner"],
        ["Ja, een slotje betekent altijd dat de website echt is", "Yes, a padlock always means the website is real"],
        ["Nee, websites met een slotje zijn altijd nep", "No, websites with a padlock are always fake"],
        ["Ja, als de pagina snel laadt en er netjes uitziet", "Yes, if the page loads quickly and looks neat"]
      ],
      a: 0,
      why: ["Ook een oplichter kan een echt certificaat voor zijn eigen naam krijgen.", "A crook can also get a real certificate for their own name."]
    },
    {
      q: ["Je browser waarschuwt dat het certificaat bij een andere naam hoort. Wat doe je?", "Your browser warns that the certificate belongs to another name. What do you do?"],
      opts: [
        ["Niet verder gaan en geen gegevens invullen", "Do not continue and do not fill in any details"],
        ["De waarschuwing wegklikken", "Click the warning away"],
        ["Je wachtwoord veranderen op die website", "Change your password on that website"],
        ["De pagina opnieuw laden tot de waarschuwing weg is", "Reload the page until the warning is gone"]
      ],
      a: 0,
      why: ["Misschien zit er iemand tussen jou en de echte website.", "Someone may be sitting between you and the real website."]
    }
  ],
  kern: [
    ["Een certificaat bewijst dat een open sleutel bij een webadres hoort, getekend door een bekende uitgever.", "A certificate proves an open key belongs to a web address, signed by a known issuer."],
    ["Je browser controleert uitgever, datum en naam, en toont pas dan het slotje.", "Your browser checks issuer, date and name, and only then shows the padlock."],
    ["Het slotje zegt niets over wie erachter zit, dus kijk altijd naar het adres zelf.", "The padlock says nothing about who is behind it, so always look at the address itself."]
  ]
});
