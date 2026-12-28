import { les } from '../../les.ts';

export default les({
  slug: "bev-kerberos",
  titel: ["Kerberos: kaartjes in plaats van wachtwoorden", "Kerberos: tickets instead of passwords"],
  doel: ["Volg hoe je laptop op kantoor met kaartjes bij servers binnenkomt, zonder je wachtwoord over het netwerk te sturen.", "Follow how your laptop at the office gets into servers with tickets, without sending your password over the network."],
  leer: ["Kerberos werkt als een kaartjesloket. Bij het inloggen haalt je laptop één keer een dagkaart bij het loket, met een sleutel die uit je wachtwoord is gemaakt. Wil je een server gebruiken, dan ruilt je laptop de dagkaart in voor een kaartje voor die server. De server controleert het kaartje met zijn eigen sleutel. Je wachtwoord gaat nooit over het netwerk.", "Kerberos works like a ticket office. When you log in, your laptop fetches a day pass from the office once, with a key made from your password. To use a server, your laptop exchanges the day pass for a ticket for that server. The server checks the ticket with its own key. Your password never crosses the network."],
  kaarten: [
    {
      kop: ["Een loket met kaartjes", "An office with tickets"],
      tekst: ["Stel je een pretpark voor. Bij de ingang laat je één keer je legitimatie zien en krijg je een dagkaart. Bij elke attractie ruil je die dagkaart aan een loketje in voor een ritkaartje. De attractie kijkt alleen naar het ritkaartje, en kent jou verder niet. Zo hoef je je legitimatie niet bij elke draaimolen uit je tas te halen, en kan niemand hem daar kopiëren. Aan het eind van de dag is alles verlopen.", "Imagine a theme park. At the entrance you show your ID once and get a day pass. At each ride you exchange that day pass at a booth for a ride ticket. The ride only looks at the ride ticket, and does not otherwise know you. That way you need not take your ID out of your bag at every ride, and nobody there can copy it. At the end of the day everything has expired."],
      bouwer: ["Kerberos werkt zo. Het loket heet het sleuteluitgiftecentrum (Key Distribution Center, KDC); in Windows draait het op elke domeincontroller. De dagkaart heet kaartje voor kaartjes (ticket-granting ticket, TGT), het ritkaartje een dienstkaartje (service ticket).", "Kerberos works like that. The office is called the Key Distribution Center (KDC); in Windows it runs on every domain controller. The day pass is called the ticket-granting ticket (TGT), the ride ticket a service ticket."],
      maker: ["Kerberos komt van MIT uit de jaren tachtig; versie 5 is van 1993 en zit sinds Windows 2000 in Active Directory. Alles werkt met gedeelde geheime sleutels: het KDC kent de sleutel van elke gebruiker en elke dienst, afgeleid van hun wachtwoord.", "Kerberos comes from MIT in the 1980s; version 5 dates from 1993 and has been in Active Directory since Windows 2000. Everything works with shared secret keys: the KDC knows the key of every user and every service, derived from their password."]
    },
    {
      kop: ["De dagkaart", "The day pass"],
      tekst: ["Als je inlogt, vraagt je laptop het loket om een dagkaart. Het loket stuurt die terug in een doosje dat op slot zit met een sleutel die uit jouw wachtwoord is gemaakt. Alleen wie het wachtwoord kent, krijgt het doosje open. Zo gaat je wachtwoord zelf nooit over het netwerk, ook niet versleuteld. Is het doosje open, dan heb je bewezen dat je het kent zonder het te zeggen.", "When you log in, your laptop asks the office for a day pass. The office sends it back in a box locked with a key made from your password. Only whoever knows the password can open the box. That way your password itself never crosses the network, not even encrypted. If the box is open, you have proved that you know it without saying it."],
      bouwer: ["In het doosje zit een sessiesleutel voor jou en de dagkaart zelf. De dagkaart is versleuteld met de sleutel van het KDC, dus jij kunt hem niet lezen of veranderen. Hij is meestal tien uur geldig. Je laptop bewaart beide in het geheugen.", "In the box is a session key for you and the day pass itself. The day pass is encrypted with the KDC’s key, so you cannot read or change it. It is usually valid for ten hours. Your laptop keeps both in memory."],
      maker: ["Om te voorkomen dat iedereen een doosje voor jou kan opvragen en thuis kraken, eist het KDC eerst een bewijs: een tijdstempel versleuteld met jouw sleutel (pre-authentication). Bij accounts zonder die eis kan een aanvaller het doosje vragen en offline je wachtwoord raden (AS-REP roasting).", "To stop anyone from requesting a box for you and cracking it at home, the KDC first demands proof: a timestamp encrypted with your key (pre-authentication). For accounts without that requirement an attacker can request the box and guess your password offline (AS-REP roasting)."]
    },
    {
      kop: ["Het dienstkaartje", "The service ticket"],
      tekst: ["Open je een map op de bestandsserver, dan laat je laptop de dagkaart aan het loket zien en vraagt een kaartje voor die server. Het loket geeft een kaartje dat op slot zit met de sleutel van de bestandsserver. Je laptop geeft het door, en de server opent het. De bestandsserver hoeft daarvoor niets aan het loket te vragen: dat hij het open krijgt, is het bewijs.", "If you open a folder on the file server, your laptop shows the day pass at the office and asks for a ticket for that server. The office gives a ticket locked with the file server’s key. Your laptop passes it on, and the server opens it. The file server does not have to ask the counter anything: the fact that it can open the ticket is the proof."],
      bouwer: ["In het dienstkaartje staat wie je bent, je groepen en een nieuwe sessiesleutel voor jou en de server. De server hoeft het loket niet te bellen: kan hij het kaartje openen, dan kwam het van het loket. Een tijdstempel erbij voorkomt dat een afgeluisterd kaartje later opnieuw wordt gebruikt.", "The service ticket says who you are, your groups and a new session key for you and the server. The server does not need to call the office: if it can open the ticket, it came from the office. A timestamp with it stops an intercepted ticket from being reused later."],
      maker: ["Daarom moeten alle klokken in een Kerberos-netwerk gelijk lopen; standaard mag het verschil hooguit vijf minuten zijn. Elke dienst heeft een naam (service principal name, SPN), zoals cifs/bestanden.werk.nl, waarmee het loket de juiste sleutel kiest.", "That is why all clocks in a Kerberos network must agree; by default the difference may be at most five minutes. Each service has a name (service principal name, SPN), such as cifs/files.work.nl, which the office uses to pick the right key."]
    },
    {
      kop: ["Aanvallen op de kaartjes", "Attacks on the tickets"],
      tekst: ["Omdat alles om sleutels draait, is de sleutel van het loket zelf de belangrijkste van de hele organisatie. Wie die heeft, kan zelf dagkaarten maken voor elke naam, met elke groep erin. Dat heet een gouden kaartje. De server waar die sleutel op staat, wordt daarom bewaakt als een kluis: niemand leest er zijn mail op, en er draait niets anders. Is hij toch gelekt, dan moet de sleutel twee keer achter elkaar worden vervangen.", "Because everything revolves around keys, the office’s own key is the most important one in the whole organisation. Whoever has it can make day passes themselves for any name, with any group in them. This is called a golden ticket. So the server holding that key is guarded like a vault: nobody reads their email on it, and nothing else runs there. If it does leak, the key has to be replaced twice in a row."],
      bouwer: ["Zo’n zelfgemaakte dagkaart heet een golden ticket. Het loket controleert alleen of de dagkaart met zijn sleutel is gemaakt. Na zo’n inbraak moet die sleutel (van het account krbtgt) twee keer vervangen worden, omdat het loket de vorige ook nog accepteert.", "Such a self-made day pass is called a golden ticket. The office only checks whether the day pass was made with its key. After such a breach that key (of the krbtgt account) must be replaced twice, because the office also still accepts the previous one."],
      maker: ["Andere bekende aanvallen: kerberoasting (een dienstkaartje opvragen en offline het wachtwoord van het dienstaccount raden, dus geef dienstaccounts lange willekeurige wachtwoorden) en pass-the-hash bij het oudere NTLM, waarbij de hash van een wachtwoord genoeg is om in te loggen.", "Other well-known attacks: kerberoasting (requesting a service ticket and guessing the service account’s password offline, so give service accounts long random passwords) and pass-the-hash with the older NTLM, where the hash of a password is enough to log in."]
    },
    {
      kop: ["Een voorbeeld: maandagochtend", "An example: Monday morning"],
      tekst: ["Je klapt je laptop open en logt in. Je laptop haalt een dagkaart. Je opent je mail, de gedeelde map en de printer: drie keer haalt je laptop stilletjes een dienstkaartje, en je tikt geen enkele keer opnieuw je wachtwoord in. Pas na een uur of tien is de dagkaart op. Loopt de klok van je laptop meer dan vijf minuten verkeerd, dan weigert het loket, want dan is niet te zien of een kaartje nog geldig is.", "You open your laptop and log in. Your laptop fetches a day pass. You open your mail, the shared folder and the printer: three times your laptop quietly fetches a service ticket, and you do not type your password again once. Only after about ten hours does the day ticket run out. If your laptop’s clock is more than five minutes off, the counter refuses, because it cannot tell whether a ticket is still valid."],
      bouwer: ["Met het commando klist zie je in Windows welke kaartjes je laptop nu heeft, met naam van de dienst en hoe lang ze nog geldig zijn. Na tien uur verloopt de dagkaart, en vraagt je laptop een nieuwe, vaak zonder dat je het merkt.", "With the command klist you see in Windows which tickets your laptop has now, with the service name and how long they remain valid. After ten hours the day pass expires, and your laptop requests a new one, often without you noticing."],
      maker: ["Werkt Kerberos niet, bijvoorbeeld omdat je via een IP-adres in plaats van een naam verbindt, dan valt Windows stil terug op NTLM. Dat is zwakker en kan worden doorgestuurd naar een andere server (NTLM relay). Daarom zetten organisaties NTLM steeds vaker helemaal uit.", "If Kerberos does not work, for example because you connect via an IP address instead of a name, Windows silently falls back to NTLM. That is weaker and can be relayed to another server (NTLM relay). That is why organisations increasingly switch NTLM off entirely."]
    },
    {
      kop: ["Kaartjes stelen en raden", "Stealing and guessing tickets"],
      tekst: ["Elk gewoon account mag het loket om een kaartje voor een dienst vragen. Dat kaartje zit op slot met de sleutel van die dienst, en die sleutel is soms gemaakt van een wachtwoord dat een mens ooit heeft bedacht. Een aanvaller vraagt dus netjes een kaartje, neemt het mee naar huis en probeert daar rustig miljoenen wachtwoorden tot het slot opengaat.", "Every ordinary account may ask the ticket office for a ticket to a service. That ticket is locked with the key of that service, and that key is sometimes made from a password a person once made up. So an attacker politely asks for a ticket, takes it home and calmly tries millions of passwords there until the lock opens."],
      bouwer: ["Dit heet Kerberoasting. Het dienstkaartje is versleuteld met een sleutel die van het wachtwoord van het dienstaccount is afgeleid. Is dat wachtwoord kort of oud, dan raadt een aanvaller het offline, zonder dat iemand iets merkt: het loket ziet alleen een gewone aanvraag. Daarom krijgen dienstaccounts lange, willekeurige wachtwoorden die vanzelf veranderen.", "This is called Kerberoasting. The service ticket is encrypted with a key derived from the password of the service account. If that password is short or old, an attacker guesses it offline without anyone noticing: the ticket office only sees an ordinary request. That is why service accounts get long, random passwords that change by themselves."],
      maker: ["Kerberoasting vraagt via TGS-REQ een service ticket aan voor een account met een SPN. Het ticket is versleuteld met de sleutel van dat account; bij RC4 is dat direct de NT-hash, die offline met hashcat te kraken is. Verdediging: AES-only afdwingen, beheerde dienstaccounts (120 tekens, automatisch geroteerd), en alarm bij veel TGS-aanvragen met RC4 in korte tijd.", "Kerberoasting requests a service ticket via TGS-REQ for an account with an SPN. The ticket is encrypted with that account’s key; with RC4 that is directly the NT hash, which can be cracked offline with hashcat. Defence: enforce AES only, use managed service accounts (120 characters, rotated automatically), and alert on many TGS requests with RC4 in a short time."]
    },
    {
      kop: ["Klokken moeten gelijk lopen", "Clocks must agree"],
      tekst: ["Op elk kaartje staat een tijd: vanaf wanneer het geldig is en tot wanneer. Bovendien stopt je laptop bij elke aanvraag de huidige tijd in het doosje. Loopt de klok van je laptop een kwartier achter, dan denkt het loket dat het een oud, afgeluisterd bericht is, en weigert het. Inloggen lukt dan opeens niet meer, ook al klopt je wachtwoord.", "Every ticket carries a time: from when it is valid and until when. Also, with every request your laptop puts the current time inside the box. If your laptop clock runs a quarter of an hour behind, the ticket office thinks it is an old, overheard message and refuses it. Logging in suddenly fails, even though your password is right."],
      bouwer: ["Die tijd in het doosje is een bescherming tegen herhalen. Een aanvaller die een aanvraag afluistert, kan hem niet later opnieuw afspelen, want dan is de tijd te oud. Daarom halen alle computers in een organisatie hun tijd van dezelfde bron, meestal van het loket zelf.", "That time in the box protects against replay. An attacker who overhears a request cannot play it again later, because then the time is too old. That is why all computers in an organisation take their time from the same source, usually from the ticket office itself."],
      maker: ["De authenticator in AS-REQ en AP-REQ bevat een tijdstempel, versleuteld met de sessiesleutel. De KDC en diensten accepteren een afwijking van standaard 5 minuten (MaxClockSkew) en houden een replay-cache bij. Bij grotere afwijking volgt KRB_AP_ERR_SKEW. In een domein synchroniseren clients via NTP met de domeincontroller; de PDC-emulator haalt tijd van een externe bron.", "The authenticator in AS-REQ and AP-REQ contains a timestamp encrypted with the session key. The KDC and services accept a skew of 5 minutes by default (MaxClockSkew) and keep a replay cache. A larger skew gives KRB_AP_ERR_SKEW. In a domain, clients synchronise via NTP with the domain controller; the PDC emulator takes its time from an external source."]
    }
  ],
  proef: {
    w: "kerberos",
    kop: ["Proefje: haal een kaartje en gebruik het", "Try it: fetch a ticket and use it"],
    tekst: ["Zet de stappen van inloggen tot het openen van een map op de bestandsserver in de goede volgorde.", "Put the steps from logging in to opening a folder on the file server in the right order."],
    opdracht: ["Zet de stappen van Kerberos in de goede volgorde.", "Put the Kerberos steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom gaat je wachtwoord bij Kerberos niet over het netwerk?", "Why does your password not cross the network with Kerberos?"],
      opts: [
        ["Alleen wie het kent, kan het doosje met de dagkaart openen", "Only whoever knows it can open the box with the day pass"],
        ["Het wachtwoord staat al van tevoren in elke server", "The password is already stored in every server beforehand"],
        ["Kerberos gebruikt helemaal geen wachtwoorden meer", "Kerberos does not use passwords at all any more"],
        ["Het wachtwoord gaat apart per post naar het loket", "The password goes separately to the office by post"]
      ],
      a: 0,
      why: ["Het loket sluit het antwoord af met een sleutel uit je wachtwoord.", "The office locks the answer with a key made from your password."]
    },
    {
      q: ["Zet de kaartjes van Kerberos op volgorde.", "Put the Kerberos tickets in order."],
      opts: [
        ["Dagkaart halen bij het loket", "Fetch day pass from the office"],
        ["Dagkaart tonen voor een dienstkaartje", "Show day pass for a service ticket"],
        ["Dienstkaartje aan de server geven", "Give service ticket to the server"],
        ["Server opent het kaartje met zijn sleutel", "Server opens the ticket with its key"]
      ],
      why: ["Eerst de dagkaart, dan het dienstkaartje, dan opent de server het.", "First the day pass, then the service ticket, then the server opens it."],
      kind: "order"
    },
    {
      q: ["Wat kan iemand met de sleutel van het loket zelf?", "What can someone do with the office’s own key?"],
      opts: [
        ["Zelf dagkaarten maken voor elke naam", "Make day passes for any name themselves"],
        ["Alleen de klok van het hele netwerk verzetten", "Only change the clock of the whole network"],
        ["Alleen de printers op kantoor uitzetten", "Only switch off the printers in the office"],
        ["Niets, want die sleutel is openbaar", "Nothing, because that key is public"]
      ],
      a: 0,
      why: ["Dat heet een golden ticket.", "That is called a golden ticket."]
    }
  ],
  kern: [
    ["Bij Kerberos haal je één dagkaart en ruil je die in voor kaartjes per server.", "With Kerberos you fetch one day pass and exchange it for tickets per server."],
    ["Je wachtwoord gaat niet over het netwerk; het opent alleen het doosje met de dagkaart.", "Your password does not cross the network; it only opens the box with the day pass."],
    ["Met de sleutel van het loket kun je zelf dagkaarten maken: een golden ticket.", "With the office’s key you can make day passes yourself: a golden ticket."]
  ]
});
