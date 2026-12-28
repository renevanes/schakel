import { les } from '../../les.ts';

export default les({
  slug: "bev-wifi-op-het-werk",
  titel: ["Wifi op het werk", "Wifi at work"],
  doel: ["Ontdek hoe je op het werk of op een universiteit met je eigen account op wifi komt, zonder gedeeld wachtwoord.", "Discover how at work or at a university you get onto wifi with your own account, without a shared password."],
  leer: ["Thuis deelt iedereen één wifi-wachtwoord. Op het werk kan dat niet: als één persoon vertrekt, moet iedereen een nieuw wachtwoord. Daarom log je daar in met je eigen account of een certificaat op je laptop. Het toegangspunt geeft je inlog door aan een centrale server, die controleert wie je bent. Pas dan krijg je een eigen sleutel voor de wifi.", "At home everyone shares one wifi password. At work that does not work: if one person leaves, everyone needs a new password. That is why there you log in with your own account or a certificate on your laptop. The access point passes your login on to a central server, which checks who you are. Only then do you get your own key for the wifi."],
  kaarten: [
    {
      kop: ["Geen gedeeld wachtwoord", "No shared password"],
      tekst: ["Met één gedeeld wachtwoord weet je niet wie er op het netwerk zit, en kun je één persoon niet buitensluiten. Op het werk log je daarom op de wifi in met je eigen naam en wachtwoord, of je laptop laat vanzelf een certificaat zien. Vergelijk het met een kantoor waar iedereen dezelfde sleutel heeft: gaat er één weg, dan moeten alle sloten om. Met een eigen pasje zet je er gewoon één uit.", "With one shared password you do not know who is on the network, and you cannot shut out one person. At work you therefore log in to the wifi with your own name and password, or your laptop shows a certificate automatically. Compare it with an office where everyone has the same key: if one person leaves, all the locks have to change. With personal passes you simply switch one off."],
      bouwer: ["Dit heet WPA2- of WPA3-Enterprise, tegenover Personal met een gedeeld wachtwoord. Elk apparaat krijgt na het inloggen een eigen hoofdsleutel. Gaat iemand weg, dan zet je alleen zijn account uit, zoals bij komen, wisselen en gaan.", "This is called WPA2 or WPA3 Enterprise, as opposed to Personal with a shared password. Each device gets its own master key after logging in. If someone leaves, you only disable their account, as with joining, moving and leaving."],
      maker: ["Een bekend voorbeeld is eduroam: studenten en onderzoekers loggen met hun eigen account in op de wifi van elke aangesloten universiteit ter wereld. Het verzoek gaat via een keten van servers terug naar de eigen instelling, die controleert wie je bent.", "A well-known example is eduroam: students and researchers log in with their own account to the wifi of every connected university in the world. The request goes via a chain of servers back to their own institution, which checks who they are."]
    },
    {
      kop: ["Drie rollen", "Three roles"],
      tekst: ["Er zijn drie partijen. Je laptop wil verbinden. Het toegangspunt aan het plafond bewaakt de deur, maar beslist niets. En een server in het datacenter controleert wie je bent en zegt ja of nee. Zo hoeft het toegangspunt geen wachtwoorden te kennen. Wordt er een gestolen van het plafond, dan staat er niets bruikbaars in. En komt er een nieuwe medewerker, dan pas je alleen die ene server aan.", "There are three parties. Your laptop wants to connect. The access point on the ceiling guards the door, but decides nothing. And a server in the data centre checks who you are and says yes or no. That way the access point need not know any passwords. If one is stolen from the ceiling, there is nothing useful in it. And if a new employee joins, you only change that one server."],
      bouwer: ["De afspraak heet 802.1X. De laptop heet de supplicant, het toegangspunt de authenticator, de server de authenticatieserver, meestal een RADIUS-server. Tot de server ja zegt, laat het toegangspunt alleen inlogverkeer door.", "The standard is called 802.1X. The laptop is called the supplicant, the access point the authenticator, the server the authentication server, usually a RADIUS server. Until the server says yes, the access point only lets login traffic through."],
      maker: ["Het inloggen zelf gaat met EAP, een verpakking voor allerlei inlogmethoden. Het toegangspunt pakt EAP over wifi uit en stuurt het in RADIUS door. Bij ja stuurt de server een sleutel mee naar het toegangspunt, en daaruit maken laptop en toegangspunt met de vierwegshanddruk de sessiesleutel.", "The login itself uses EAP, a wrapper for all kinds of login methods. The access point unpacks EAP over wifi and forwards it in RADIUS. On yes the server sends a key along to the access point, and from that laptop and access point make the session key with the 4-way handshake."]
    },
    {
      kop: ["Met wachtwoord of met certificaat", "With password or with certificate"],
      tekst: ["Je kunt op twee manieren inloggen. Met je gebruikersnaam en wachtwoord, binnen een versleutelde tunnel naar de server. Of zonder wachtwoord, met een certificaat dat de organisatie op je laptop heeft gezet. Dat laatste is sterker. Er valt dan niets te raden of af te kijken. Wel moet je laptop nagaan of het de echte server is, anders geef je je wachtwoord aan een namaakpunt op de parkeerplaats.", "You can log in in two ways. With your username and password, inside an encrypted tunnel to the server. Or without a password, with a certificate the organisation put on your laptop. The latter is stronger. There is then nothing to guess or spy on. Your laptop does have to check that it is the real server, or you give your password to a fake access point in the car park."],
      bouwer: ["De wachtwoordmethode heet PEAP of EAP-TTLS: eerst een TLS-tunnel naar de server, daarbinnen je wachtwoord. De certificaatmethode heet EAP-TLS: laptop en server laten elkaar een certificaat zien, zoals wederzijdse TLS. Er gaat dan geen wachtwoord over de lucht.", "The password method is called PEAP or EAP-TTLS: first a TLS tunnel to the server, inside it your password. The certificate method is called EAP-TLS: laptop and server show each other a certificate, like mutual TLS. No password then goes over the air."],
      maker: ["Bij de wachtwoordmethode moet de laptop het certificaat van de server controleren. Doet hij dat niet, dan kan een nep-toegangspunt met dezelfde netwerknaam zich voordoen als de server en je wachtwoord (of een hash ervan) opvangen. Dat is precies de man in het midden uit het deel Certificaten.", "With the password method the laptop must check the server’s certificate. If it does not, a fake access point with the same network name can pose as the server and capture your password (or a hash of it). That is exactly the man in the middle from the Certificates part."]
    },
    {
      kop: ["Ook de kabel", "The cable too"],
      tekst: ["Hetzelfde werkt met een netwerkkabel. Steek je een laptop in een netwerkaansluiting in de vergaderzaal, dan laat de switch pas verkeer door als je laptop zich heeft aangemeld. Zo kan een bezoeker niet zomaar een eigen apparaat inpluggen. Tot die tijd lijkt het of de aansluiting dood is. Is er een gastnetwerk, dan komt de bezoeker daar terecht: wel internet, geen mappen.", "The same works with a network cable. If you plug a laptop into a network socket in the meeting room, the switch only lets traffic through once your laptop has signed in. That way a visitor cannot just plug in their own device. Until then the socket seems dead. If there is a guest network, the visitor ends up there: internet, but no folders."],
      bouwer: ["Op de switch heet dat poortbeveiliging met 802.1X. Afhankelijk van wie je bent, zet de server je in een ander netwerkdeel (VLAN): medewerkers in het kantoornetwerk, gasten alleen naar internet, printers in een eigen deel.", "On the switch that is called port security with 802.1X. Depending on who you are, the server puts you in another part of the network (VLAN): employees in the office network, guests only to the internet, printers in a separate part."],
      maker: ["Printers en camera’s kunnen vaak geen 802.1X. Die laat de switch toe op hun MAC-adres (MAB), wat zwak is: een MAC-adres is na te maken. Daarom komen zulke apparaten in een streng afgeschermd deel, en kijkt men of hun verkeer past bij wat een printer doet.", "Printers and cameras often cannot do 802.1X. The switch admits those by their MAC address (MAB), which is weak: a MAC address can be faked. That is why such devices go into a strictly separated part, and their traffic is checked against what a printer does."]
    },
    {
      kop: ["Een voorbeeld: de eerste werkdag", "An example: the first working day"],
      tekst: ["Je krijgt op je eerste werkdag een laptop. Die kent de bedrijfswifi al: het beheer heeft er een certificaat op gezet. Je klapt hem open en hij verbindt vanzelf. Je telefoon kun je met je eigen account aanmelden. Vertrek je later weer, dan trekt het beheer dat ene certificaat in, en is het meteen klaar. Raak je je laptop kwijt, meld het dan dus direct, ook als het zondagavond is.", "You get a laptop on your first working day. It already knows the company wifi: management put a certificate on it. You open it and it connects by itself. Your phone you can sign in with your own account. If you leave later, the IT team withdraws that one certificate, and it is done at once. So if you lose your laptop, report it straight away, even on a Sunday evening."],
      bouwer: ["Op de achtergrond: laptop en server tonen elkaar een certificaat, de server kijkt in het adresboek of je account actief is en in welke groep je zit, en zet je in het netwerkdeel voor medewerkers. Vertrek je, dan trekt het beheer het certificaat in en verbindt de laptop niet meer.", "In the background: laptop and server show each other a certificate, the server looks in the address book whether your account is active and which group you are in, and puts you in the network part for employees. If you leave, management revokes the certificate and the laptop no longer connects."],
      maker: ["Een server voor netwerktoegang (NAC) kan meer controleren: is de laptop bijgewerkt, draait de virusscanner, is de schijf versleuteld. Voldoet hij niet, dan komt hij in een quarantainedeel met alleen toegang tot de updateserver. Dat is zero trust op netwerkniveau.", "A network access control server (NAC) can check more: is the laptop updated, is the virus scanner running, is the disk encrypted. If it does not comply, it goes into a quarantine part with access only to the update server. That is zero trust at network level."]
    },
    {
      kop: ["Een nep-toegangspunt", "A fake access point"],
      tekst: ["Een aanvaller kan een eigen toegangspunt meenemen met dezelfde netwerknaam als het bedrijf. Je laptop ziet een bekende naam en probeert in te loggen. Logt je laptop in met gebruikersnaam en wachtwoord, en controleert hij niet wie aan de andere kant zit, dan geeft hij zijn inloggegevens aan de aanvaller. Die kan het wachtwoord daarna rustig proberen te kraken.", "An attacker can bring their own access point with the same network name as the company. Your laptop sees a familiar name and tries to log in. If your laptop logs in with username and password, and does not check who is on the other side, it gives its login details to the attacker. The attacker can then calmly try to crack the password."],
      bouwer: ["Daarom moet de laptop het certificaat van de inlogserver controleren, net zoals je browser dat bij een website doet. Staat dat niet goed ingesteld, dan accepteert de laptop elke server. Nog beter is inloggen met een certificaat in plaats van een wachtwoord: dan valt er bij een nep-toegangspunt niets te stelen.", "That is why the laptop must check the certificate of the login server, just as your browser does for a website. If that is not set up properly, the laptop accepts any server. Even better is logging in with a certificate instead of a password: then there is nothing to steal at a fake access point."],
      maker: ["Een evil twin met hostapd-wpe vangt bij PEAP-MSCHAPv2 de challenge-response op als de supplicant het servercertificaat niet valideert; MSCHAPv2 is daarna offline te kraken. Mitigatie: servercertificaatvalidatie met vaste CA en servernaam via MDM-profiel, of EAP-TLS met clientcertificaten. Microsoft Credential Guard blokkeert MSCHAPv2 met opgeslagen inloggegevens.", "An evil twin with hostapd-wpe captures the challenge-response with PEAP-MSCHAPv2 if the supplicant does not validate the server certificate; MSCHAPv2 can then be cracked offline. Mitigation: server certificate validation with a fixed CA and server name via an MDM profile, or EAP-TLS with client certificates. Microsoft Credential Guard blocks MSCHAPv2 with saved credentials."]
    },
    {
      kop: ["Printers en gasten", "Printers and guests"],
      tekst: ["Niet alles op kantoor kan inloggen. Een printer of een slimme koffieautomaat heeft geen gebruikersnaam. Zulke apparaten worden vaak herkend aan hun vaste apparaatnummer. Maar dat nummer kun je namaken: steek de kabel van de printer in je eigen laptop, geef de laptop het nummer van de printer, en je bent binnen. Daarom staan ze op een apart stuk netwerk.", "Not everything in the office can log in. A printer or a smart coffee machine has no username. Such devices are often recognised by their fixed device number. But that number can be faked: plug the printer’s cable into your own laptop, give the laptop the printer’s number, and you are in. That is why they are on a separate part of the network."],
      bouwer: ["Daarom zetten organisaties zulke apparaten in een eigen afgeschermd netwerkje, waar ze alleen bij wat ze nodig hebben. Een printer mag bij de printserver, verder nergens. Gasten krijgen een eigen wifi die alleen naar internet gaat. Zo maakt het niet veel uit als iemand zich als printer of gast voordoet: daar valt weinig te halen.", "That is why organisations put such devices in their own shielded small network, where they only reach what they need. A printer may reach the print server, nothing else. Guests get their own wifi that only goes to the internet. So it matters little if someone pretends to be a printer or guest: there is little to gain there."],
      maker: ["Apparaten zonder 802.1X-supplicant vallen terug op MAC Authentication Bypass (MAB); MAC-adressen zijn triviaal te spoofen. Mitigatie: MAB-apparaten via de RADIUS-server in een eigen VLAN met strikte ACL’s, profiling op DHCP- en CDP-kenmerken, en waar mogelijk certificaten op het apparaat zelf. Gastverkeer gaat via een aparte SSID naar een geïsoleerd segment.", "Devices without an 802.1X supplicant fall back on MAC Authentication Bypass (MAB); MAC addresses are trivial to spoof. Mitigation: MAB devices via the RADIUS server in their own VLAN with strict ACLs, profiling on DHCP and CDP features, and certificates on the device itself where possible. Guest traffic goes via a separate SSID to an isolated segment."]
    }
  ],
  proef: {
    w: "dot1x",
    kop: ["Proefje: wie doet wat?", "Try it: who does what?"],
    tekst: ["Bij wifi op het werk spelen drie partijen mee: je laptop, het toegangspunt en de server. Zeg wie elke taak doet.", "Three parties take part in wifi at work: your laptop, the access point and the server. Say who does each task."],
    opdracht: ["Zeg bij elke taak wie hem doet.", "Say for each task who does it."]
  },
  vragen: [
    {
      q: ["Waarom gebruikt een organisatie geen gedeeld wifi-wachtwoord?", "Why does an organisation not use a shared wifi password?"],
      opts: [
        ["Bij vertrek moet iedereen een nieuw wachtwoord", "When someone leaves, everyone needs a new password"],
        ["Gedeelde wachtwoorden werken niet op laptops", "Shared passwords do not work on laptops"],
        ["Een gedeeld wachtwoord maakt de wifi trager", "A shared password makes the wifi slower"],
        ["Het is verboden om wachtwoorden te delen", "It is forbidden to share passwords"]
      ],
      a: 0,
      why: ["Met eigen accounts zet je één persoon uit.", "With own accounts you disable one person."]
    },
    {
      q: ["Wat doet het toegangspunt bij 802.1X?", "What does the access point do with 802.1X?"],
      opts: [
        ["Inlog doorgeven aan de server en pas na ja verkeer doorlaten", "Pass the login to the server and only let traffic through after yes"],
        ["Zelf je wachtwoord controleren in een lijst die op het toegangspunt staat", "Check your password itself in a list stored on the access point"],
        ["Je laptop een nieuw certificaat geven", "Give your laptop a new certificate"],
        ["De schijf van je laptop versleutelen", "Encrypt your laptop’s disk"]
      ],
      a: 0,
      why: ["Het toegangspunt bewaakt de deur, de server beslist.", "The access point guards the door, the server decides."]
    },
    {
      q: ["Waarom moet de laptop bij inloggen met wachtwoord het certificaat van de server controleren?", "Why must the laptop check the server’s certificate when logging in with a password?"],
      opts: [
        ["Anders kan een nep-toegangspunt je wachtwoord opvangen", "Otherwise a fake access point can capture your password"],
        ["Anders werkt de wifi alleen op 2,4 GHz", "Otherwise the wifi only works on 2.4 GHz"],
        ["Omdat de server anders geen adres krijgt", "Because the server otherwise gets no address"],
        ["Omdat het certificaat de wifi sneller maakt", "Because the certificate makes the wifi faster"]
      ],
      a: 0,
      why: ["Het is de man in het midden, maar dan op wifi.", "It is the man in the middle, but on wifi."]
    }
  ],
  kern: [
    ["Op het werk log je op de wifi in met je eigen account of een certificaat, niet met een gedeeld wachtwoord.", "At work you log in to the wifi with your own account or a certificate, not a shared password."],
    ["Het toegangspunt bewaakt de deur, de server beslist.", "The access point guards the door, the server decides."],
    ["Hetzelfde kan met een netwerkkabel, zodat een vreemd apparaat er niet zomaar op komt.", "The same works with a network cable, so a strange device cannot simply get on."]
  ]
});
