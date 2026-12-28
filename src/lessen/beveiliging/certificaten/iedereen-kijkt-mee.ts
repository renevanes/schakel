import { les } from '../../les.ts';

export default les({
  slug: "bev-iedereen-kijkt-mee",
  titel: ["Iedereen kijkt mee", "Everyone watches"],
  doel: ["Ontdek hoe openbare logboeken van certificaten een nepcertificaat zichtbaar maken.", "Discover how public logs of certificates make a fake certificate visible."],
  leer: ["Sinds 2018 accepteert Chrome alleen certificaten die in minstens twee openbare logboeken staan, en Apple doet hetzelfde. Iedereen kan meelezen. Krijgt iemand een certificaat voor jouw naam, dan zie jij dat in het logboek. De logboeken kunnen niets wissen zonder dat het opvalt, omdat ze een boom van vingerafdrukken gebruiken.", "Since 2018 Chrome only accepts certificates that are in at least two public logs, and Apple does the same. Anyone can read along. If someone gets a certificate for your name, you see it in the log. The logs cannot delete anything without it showing, because they use a tree of fingerprints."],
  kaarten: [
    {
      kop: ["Alles in het openbaar", "Everything in public"],
      tekst: ["Stel dat elke uitgever elk certificaat dat hij maakt in een openbaar schrift moet zetten. Dan kan iedere eigenaar kijken of er voor zijn naam iets is gemaakt dat hij niet aanvroeg. Dat schrift bestaat echt en heet Certificate Transparency. Het is als een geboorteregister dat iedereen mag inzien: het voorkomt niet dat iemand liegt, maar wel dat het onopgemerkt blijft. Een certificaat dat er niet in staat, wordt door je browser geweigerd.", "Suppose every issuer has to write every certificate it makes in a public book. Then every owner can check whether something was made for their name that they did not request. That book really exists and is called Certificate Transparency. It is like a register of births that everyone may view: it does not stop someone lying, but it does stop it going unnoticed. Your browser refuses a certificate that is not in it."],
      bouwer: ["Dat systeem heet Certificate Transparency (CT). De uitgever stuurt een certificaat naar een paar logboeken, krijgt van elk een ondertekend bonnetje (SCT), en zet die bonnetjes in het certificaat. Zonder genoeg bonnetjes weigert de browser het.", "That system is called Certificate Transparency (CT). The issuer sends a certificate to a few logs, gets a signed receipt (SCT) from each, and puts those receipts in the certificate. Without enough receipts the browser refuses it."],
      maker: ["Een SCT is een belofte van het logboek om het certificaat binnen 24 uur op te nemen. Chrome eist bonnetjes van verschillende logboekbeheerders. Er zijn nu miljarden certificaten gelogd; het logboek is daarmee ook een openbare lijst van bijna alle websitenamen.", "An SCT is a promise from the log to include the certificate within 24 hours. Chrome demands receipts from different log operators. Billions of certificates have now been logged; the log is therefore also a public list of almost every website name."]
    },
    {
      kop: ["Een boom van vingerafdrukken", "A tree of fingerprints"],
      tekst: ["Hoe weet je dat een logboek niet stiekem iets weghaalt? Het logboek maakt een vingerafdruk van elk certificaat, dan van elk paar vingerafdrukken, en zo verder tot er één vingerafdruk bovenaan staat. Haal je iets weg, dan verandert die bovenste. Iedereen die de bovenste bewaarde, merkt dat meteen. Zo hoef je het logboek zelf niet te vertrouwen, je kunt het narekenen.", "How do you know a log does not secretly remove something? The log makes a fingerprint of every certificate, then of every pair of fingerprints, and so on until there is one fingerprint at the top. Remove something and that top one changes. Anyone who kept the top one notices at once. So you do not have to trust the log itself, you can check it."],
      bouwer: ["Die opbouw heet een Merkle-boom en de bovenste vingerafdruk de wortel (root hash). Het logboek ondertekent regelmatig de wortel met de grootte van de boom. Controleurs (monitors en auditors) vergelijken die wortels over de tijd.", "That structure is called a Merkle tree and the top fingerprint the root hash. The log regularly signs the root with the size of the tree. Checkers (monitors and auditors) compare those roots over time."],
      maker: ["Met een bewijs van opname (inclusion proof) van log2(n) vingerafdrukken laat het logboek zien dat een certificaat in de boom zit. Met een bewijs van samenhang (consistency proof) laat het zien dat de nieuwe boom de oude ongewijzigd bevat. Bij een miljard certificaten zijn dat ongeveer 30 vingerafdrukken.", "With an inclusion proof of log2(n) fingerprints the log shows a certificate is in the tree. With a consistency proof it shows the new tree contains the old one unchanged. With a billion certificates that is about 30 fingerprints."]
    },
    {
      kop: ["Wie kijkt er mee?", "Who is watching?"],
      tekst: ["Grote bedrijven en beveiligers lezen de logboeken de hele dag. Ze krijgen een melding zodra er een certificaat verschijnt voor een van hun namen, of voor een naam die erop lijkt. Zo zien ze ook oplichters aankomen: een naam als mijnbank-inloggen verschijnt vaak al in het logboek voordat de eerste nepmail verstuurd is. Voor je eigen kleine site kun je zo’n melding ook gratis aanzetten.", "Large companies and security people read the logs all day. They get an alert as soon as a certificate appears for one of their names, or for a name that looks like it. This is also how they see scammers coming: a name like mybank-login often appears in the log before the first fake email has been sent. For your own small site you can switch on such an alert for free too."],
      bouwer: ["Iedereen kan zoeken op crt.sh of vergelijkbare sites. Je ziet dan elk certificaat voor een naam, met datum en uitgever. Beveiligers vinden zo ook nepwinkels en phishing, zoals bank-nl-inloggen.com.", "Anyone can search on crt.sh or similar sites. You then see every certificate for a name, with date and issuer. Security people also find fake shops and phishing that way, such as bank-nl-login.com."],
      maker: ["Het nadeel: interne namen zoals vpn.intern.bank.nl worden openbaar zodra je er een publiek certificaat voor haalt. Aanvallers lezen de logboeken ook, en vallen nieuwe servers soms binnen minuten na het verschijnen van hun certificaat aan, nog voordat ze helemaal zijn ingericht.", "The downside: internal names such as vpn.internal.bank.nl become public as soon as you get a public certificate for them. Attackers read the logs too, and sometimes attack new servers within minutes of their certificate appearing, before they are fully set up."]
    },
    {
      kop: ["Wat het oplevert", "What it delivers"],
      tekst: ["Sinds alle certificaten openbaar zijn, zijn er fouten van uitgevers ontdekt die anders onopgemerkt waren gebleven. Een uitgever die stiekem een certificaat voor google.com maakt, wordt nu binnen een dag betrapt. Er is ook een nadeel: wat je aanvraagt, is meteen voor iedereen zichtbaar. Noem een geheim project dus niet in de naam van je website, want nieuwsgierigen lezen mee.", "Since all certificates are public, issuers’ mistakes have been found that would otherwise have gone unnoticed. An issuer that secretly makes a certificate for google.com is now caught within a day. There is a drawback too: what you request is visible to everyone at once. So do not mention a secret project in the name of your website, because curious people read along."],
      bouwer: ["In 2015 ontdekte Google via de logboeken dat Symantec testcertificaten voor google.com had gemaakt zonder het te vragen. Dat was het begin van het einde van Symantec als uitgever.", "In 2015 Google discovered through the logs that Symantec had made test certificates for google.com without asking. That was the beginning of the end of Symantec as an issuer."],
      maker: ["CT voorkomt geen nepcertificaat, maar maakt het zichtbaar. Het werkt alleen als de eigenaar ook kijkt. Daarom zijn er gratis diensten die je per e-mail waarschuwen, en zetten grote CA’s eigen monitors op hun uitgifte.", "CT does not prevent a fake certificate, but makes it visible. It only works if the owner also looks. That is why there are free services that warn you by email, and large CAs run their own monitors on their issuance."]
    },
    {
      kop: ["Een voorbeeld: zoek de indringer", "An example: find the intruder"],
      tekst: ["Je beheert de website van een bakkerij, bakkerij.nl. In het logboek zie je drie certificaten van Let’s Encrypt die je server zelf aanvroeg, en ineens één van een uitgever die je niet kent. Dat is reden voor alarm. Vraag eerst rond of een collega het misschien deed. Zo niet, laat het dan intrekken en kijk hoe iemand kon bewijzen dat de naam van hem was. Meestal is dat een gekaapt account bij de naambeheerder.", "You run the website of a bakery, bakery.nl. In the log you see three certificates from Let’s Encrypt that your server requested itself, and suddenly one from an issuer you do not know. That is a reason for alarm. First ask around whether a colleague perhaps did it. If not, have it withdrawn and find out how someone could prove that the name was theirs. Usually that means a hijacked account with the domain registrar."],
      bouwer: ["Je meldt het bij die uitgever. Die moet onderzoeken hoe hij de naam heeft gecontroleerd en het certificaat binnen 24 uur intrekken als het onterecht is. Daarna zet je een CAA-regel in de DNS, zodat alleen Let’s Encrypt nog voor je naam mag uitgeven.", "You report it to that issuer. It has to investigate how it checked the name and revoke the certificate within 24 hours if it was wrong. Then you put a CAA record in DNS, so only Let’s Encrypt may issue for your name."],
      maker: ["Een CAA-regel ziet er zo uit: bakkerij.nl. CAA 0 issue \"letsencrypt.org\". Met iodef kun je er een adres bij zetten waar uitgevers geweigerde aanvragen melden. CA’s moeten CAA controleren vlak voordat ze uitgeven.", "A CAA record looks like this: bakery.nl. CAA 0 issue \"letsencrypt.org\". With iodef you can add an address where issuers report refused requests. CAs must check CAA just before they issue."]
    },
    {
      kop: ["Een bonnetje in het certificaat", "A receipt in the certificate"],
      tekst: ["Hoe weet je browser dat een certificaat echt in een openbaar logboek staat? Het logboek geeft de uitgever een ondertekend bonnetje: dit certificaat staat bij ons. De uitgever zet die bonnetjes in het certificaat zelf. Je browser kijkt of er genoeg bonnetjes van verschillende logboeken in zitten. Zonder bonnetjes weigert hij het certificaat, ook als het verder klopt.", "How does your browser know a certificate really is in a public logbook? The logbook gives the issuer a signed receipt: this certificate is with us. The issuer puts those receipts in the certificate itself. Your browser checks that there are enough receipts from different logbooks in it. Without receipts it refuses the certificate, even if everything else is right."],
      bouwer: ["Het bonnetje is een belofte: het logboek belooft het certificaat binnen een dag openbaar te maken. Omdat de bonnetjes van verschillende logboeken moeten komen, kan één logboek dat liegt het niet alleen verbergen. Browsermakers houden zelf een lijst bij met logboeken die ze vertrouwen, en zetten een logboek eruit als het zijn beloftes breekt of te vaak niet bereikbaar is.", "The receipt is a promise: the logbook promises to make the certificate public within a day. Because the receipts must come from different logbooks, one logbook that lies cannot hide it on its own. Browser makers keep their own list of logbooks they trust, and remove a logbook if it breaks its promises or is unreachable too often."],
      maker: ["Een Signed Certificate Timestamp (SCT, RFC 6962) belooft opname binnen de Maximum Merge Delay van 24 uur. CA’s embedden SCT’s via een precertificaat in een X.509-extensie; ze kunnen ook via TLS of OCSP worden geleverd. Chrome en Safari eisen afhankelijk van de geldigheid twee of meer SCT’s van verschillende operators. Static CT API-logs (2024-2025) vervangen geleidelijk RFC 6962-logs.", "A Signed Certificate Timestamp (SCT, RFC 6962) promises inclusion within the Maximum Merge Delay of 24 hours. CAs embed SCTs via a precertificate in an X.509 extension; they can also be delivered via TLS or OCSP. Chrome and Safari require two or more SCTs from different operators, depending on validity. Static CT API logs (2024-2025) are gradually replacing RFC 6962 logs."]
    },
    {
      kop: ["Ook aanvallers lezen mee", "Attackers read along too"],
      tekst: ["De openbare logboeken zijn voor iedereen te doorzoeken. Tik je de naam van een bedrijf in op een zoeksite voor certificaten, dan zie je alle namen waarvoor het ooit een certificaat had: test.bedrijf.nl, nieuwe-app.bedrijf.nl. Aanvallers gebruiken dat om vergeten testservers te vinden. Zet daarom geen geheime projectnamen in een certificaat, en ruim oude servers op.", "The public logbooks can be searched by anyone. Type a company name into a search site for certificates, and you see all names it ever had a certificate for: test.company.com, new-app.company.com. Attackers use that to find forgotten test servers. So do not put secret project names in a certificate, and clean up old servers."],
      bouwer: ["Aanvallers kijken zelfs live mee. Zodra iemand een nieuwe website opzet en een certificaat haalt, verschijnt de naam binnen minuten in de logboeken. Programma’s die de logboeken volgen, gaan dan meteen bij die nieuwe site kijken, vaak nog voordat de eigenaar zijn beheerwachtwoord heeft veranderd. Een nieuwe server is dus nooit onopgemerkt, ook niet in de eerste minuten.", "Attackers even watch live. As soon as someone sets up a new website and gets a certificate, the name appears in the logbooks within minutes. Programs that follow the logbooks then go and look at that new site straight away, often before the owner has changed the admin password. So a new server is never unnoticed, not even in its first minutes."],
      maker: ["CT-logs zijn via crt.sh en vergelijkbare diensten doorzoekbaar en een standaardbron voor subdomeinenumeratie bij verkenning. Monitors volgen de logs via de get-entries-API of certstream-feeds en scannen nieuwe hosts binnen minuten, bijvoorbeeld voor onbeveiligde installatiewizards van CMS’en. Wildcardcertificaten of een interne CA beperken wat via CT uitlekt.", "CT logs can be searched via crt.sh and similar services and are a standard source for subdomain enumeration during reconnaissance. Monitors follow the logs via the get-entries API or certstream feeds and scan new hosts within minutes, for example for unprotected installation wizards of CMSes. Wildcard certificates or an internal CA limit what leaks via CT."]
    }
  ],
  proef: {
    w: "ctlog",
    kop: ["Proefje: zoek het nepcertificaat", "Try it: find the fake certificate"],
    tekst: ["Dit zijn de certificaten voor bakkerij.nl in het openbare logboek. De bakkerij gebruikt alleen Let’s Encrypt. Zeg bij elk certificaat of het past of verdacht is.", "These are the certificates for bakery.nl in the public log. The bakery only uses Let’s Encrypt. Say for each certificate whether it fits or is suspicious."],
    opdracht: ["Zeg bij elk certificaat of het past of verdacht is.", "Say for each certificate whether it fits or is suspicious."]
  },
  vragen: [
    {
      q: ["Wat doen openbare logboeken van certificaten?", "What do public logs of certificates do?"],
      opts: [
        ["Ze maken elk certificaat zichtbaar voor iedereen", "They make every certificate visible to everyone"],
        ["Ze voorkomen dat een uitgever ooit een fout maakt", "They prevent an issuer from ever making a mistake"],
        ["Ze versleutelen certificaten zodat niemand ze kan lezen", "They encrypt certificates so nobody can read them"],
        ["Ze bewaren de geheime sleutels van websites", "They store the secret keys of websites"]
      ],
      a: 0,
      why: ["Zichtbaar, niet voorkomen.", "Visible, not prevented."]
    },
    {
      q: ["Hoe merk je dat een logboek stiekem iets heeft weggehaald?", "How do you notice that a log has secretly removed something?"],
      opts: [
        ["De bovenste vingerafdruk klopt niet meer", "The top fingerprint no longer matches"],
        ["Het logboek wordt ineens veel sneller", "The log suddenly gets much faster"],
        ["Je browser toont een rood slotje", "Your browser shows a red padlock"],
        ["De uitgever stuurt een e-mail", "The issuer sends an email"]
      ],
      a: 0,
      why: ["Elke verandering werkt door tot in de wortel van de boom.", "Every change works its way up to the root of the tree."]
    },
    {
      q: ["Wat kan een aanvaller uit de openbare logboeken halen?", "What can an attacker get from the public logs?"],
      opts: [
        ["Namen van interne servers", "Names of internal servers"],
        ["Welke nieuwe servers net online komen", "Which new servers are just coming online"],
        ["De geheime sleutels van websites", "The secret keys of websites"],
        ["De wachtwoorden van bezoekers", "The passwords of visitors"]
      ],
      a: [0, 1],
      why: ["Openbare certificaten bevatten geen geheimen, wel namen.", "Public certificates contain no secrets, but they do contain names."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Elk certificaat moet in openbare logboeken staan, anders weigert je browser het.", "Every certificate must be in public logs, or your browser refuses it."],
    ["Een boom van vingerafdrukken zorgt dat een logboek niets ongemerkt kan weghalen.", "A tree of fingerprints makes sure a log cannot remove anything unnoticed."],
    ["Een eigenaar ziet zo meteen als iemand anders een certificaat voor zijn naam krijgt.", "That way an owner sees at once when someone else gets a certificate for their name."]
  ]
});
