import { les } from '../../les.ts';

export default les({
  slug: "net-wifi-veilig",
  titel: ["Wifi veilig maken", "Making wifi safe"],
  doel: ["Ontdek waarom wifi door de muren gaat, en hoe je je netwerk thuis toch dicht houdt.", "Discover why wifi goes through walls, and how you still keep your home network closed."],
  leer: ["Wifi versleutelt alles in de lucht; met een sterk wachtwoord, updates en een gastennetwerk houd je het veilig.", "Wifi encrypts everything in the air; with a strong password, updates and a guest network you keep it safe."],
  kaarten: [
    {
      kop: ["Radio door de muren", "Radio through the walls"],
      tekst: ["Wifi is radio. De golven gaan door muren heen, tot bij de buren en op straat. Iedereen in de buurt kan de signalen opvangen. Daarom moet alles wat in de lucht gaat versleuteld zijn. Op openbare wifi kun je een VPN gebruiken: een versleutelde tunnel naar een vaste server, zodat niemand op dat netwerk meeleest. Bij een slotje in je browser is dat trouwens al zo.", "Wifi is radio. The waves go through walls, to the neighbours and onto the street. Anyone nearby can pick up the signals. That is why everything that goes through the air must be encrypted. On public wifi you can use a VPN: an encrypted tunnel to a fixed server, so nobody on that network can read along. With a padlock in your browser that is already the case, by the way."],
      bouwer: ["Wifi gebruikt radiogolven van 2,4, 5 of 6 gigahertz. Hoe lager de frequentie, hoe beter het signaal door muren gaat. Een gewone router reikt binnen zo’n 30 meter, en buiten met een goede antenne nog veel verder.", "Wifi uses radio waves of 2.4, 5 or 6 gigahertz. The lower the frequency, the better the signal goes through walls. An ordinary router reaches about 30 metres indoors, and much further outside with a good antenna."],
      maker: ["Met een richtantenne kan iemand een wifisignaal van honderden meters ver opvangen. Daarom gaat versleuteling ervan uit dat iedereen alles opneemt. Wat telt, is dat niemand de opname kan lezen of er iets aan kan veranderen.", "With a directional antenna someone can pick up a wifi signal from hundreds of metres away. That is why encryption assumes that everyone records everything. What counts is that nobody can read the recording or change anything in it."]
    },
    {
      kop: ["Versleuteld met je wifi-wachtwoord", "Encrypted with your wifi password"],
      tekst: ["Een goed ingesteld netwerk gebruikt WPA3 of WPA2: afspraken om alles tussen je apparaat en de router te versleutelen. Het wifi-wachtwoord is het begin van die sleutel. Is het kort of bekend, dan kan iemand het raden en meelezen of je netwerk gebruiken. Zie je in de instellingen nog WEP of open staan, dan is er in feite geen slot. Kies minstens vier woorden, en zet het op een briefje in de meterkast.", "A well set-up network uses WPA3 or WPA2: rules for encrypting everything between your device and the router. The wifi password is the start of that key. If it is short or well known, someone can guess it and read along or use your network. If you still see WEP or open in the settings, there is in effect no lock. Choose at least four words, and put them on a note in the meter cupboard."],
      bouwer: ["WPA2 en WPA3 versleutelen elk pakketje met AES. Bij WPA2 kan iemand die het begin van een verbinding opneemt, thuis rustig je wachtwoord proberen te raden. WPA3 voorkomt dat: elke gok moet dan live bij de router.", "WPA2 and WPA3 encrypt every packet with AES. With WPA2, someone who records the start of a connection can quietly try to guess your password at home. WPA3 prevents that: every guess then has to be made live at the router."],
      maker: ["Bij WPA3 spreken apparaat en router met een wiskundige afspraak een sleutel af, waarbij het wachtwoord nooit in de lucht komt, ook niet als vingerafdruk. Elk apparaat krijgt bovendien een eigen sleutel, zodat buren met hetzelfde wachtwoord elkaars verkeer niet kunnen lezen.", "With WPA3 device and router agree a key with a mathematical agreement, in which the password never goes into the air, not even as a fingerprint. Every device also gets its own key, so that neighbours with the same password cannot read each other’s traffic."]
    },
    {
      kop: ["Twee wachtwoorden in de router", "Two passwords in the router"],
      tekst: ["Je router heeft er twee: het wifi-wachtwoord en het beheerwachtwoord waarmee je de router instelt. Dat tweede staat bij nieuwe routers soms op admin. Wie dat weet, kan je hele router omzetten. Verander het dus altijd. Iemand op jouw wifi kan dan bijvoorbeeld bepalen dat mijnbank.nl naar een andere computer wijst, en jij ziet alleen een gewone pagina. Het duurt twee minuten, en je hoeft het maar één keer te doen.", "Your router has two: the wifi password and the admin password you use to set up the router. On new routers that second one is sometimes admin. Whoever knows it can change your whole router. So always change it. Someone on your wifi can then, for example, make mybank.nl point to another computer, and you only see an ordinary page. It takes two minutes, and you only have to do it once."],
      bouwer: ["Met het beheerwachtwoord kom je bij de instellingen van de router: welke DNS-server je gebruikt, welke poorten open staan en welke apparaten erop mogen. Een aanvaller die dat verandert, kan je naar nepwebsites sturen zonder dat je het merkt.", "With the admin password you reach the router’s settings: which DNS server you use, which ports are open and which devices may join. An attacker who changes that can send you to fake websites without you noticing."],
      maker: ["Het beheerscherm van de router open je meestal door 192.168.1.1 in je browser te typen. Zet beheer op afstand, vanaf internet, uit. Dan kan alleen iemand in je eigen huis de instellingen aanpassen.", "You usually open the router’s admin screen by typing 192.168.1.1 in your browser. Switch off remote admin, from the internet. Then only someone in your own home can change the settings."]
    },
    {
      kop: ["Gasten en oude kastjes", "Guests and old boxes"],
      tekst: ["Een gastennetwerk is een apart stukje van je thuisnetwerk. Het geeft bezoek internet zonder dat ze bij je laptop of printer kunnen. Slimme lampjes en camera’s kun je daar ook op zetten. En een router zonder updates houdt oude lekken open: zet automatische updates aan of vervang hem als de maker stopt. Je merkt er zelf niets van, en dat is het mooie.", "A guest network is a separate part of your home network. It gives visitors internet without letting them reach your laptop or printer. You can put smart lights and cameras there too. And a router without updates keeps old holes open: switch on automatic updates or replace it when the maker stops. You notice nothing of it yourself, and that is the beauty."],
      bouwer: ["Technisch zijn het twee netwerken op één kastje. De router laat apparaten op het gastennetwerk wel naar internet, maar houdt pakketjes naar je eigen netwerk tegen. Vaak kunnen gasten ook elkaar niet zien. Raakt een slimme lamp besmet, dan zit de aanvaller dus vast in dat ene stukje.", "Technically it is two networks on one box. The router lets devices on the guest network go to the internet, but blocks packets towards your own network. Often guests cannot see each other either. If a smart lamp gets infected, the attacker is stuck in that one part."],
      maker: ["Een gastennetwerk heeft vaak een eigen reeks adressen, zoals 192.168.2.x, met firewallregels ertussen. Bedrijven delen hun netwerk zo op in veel losse stukken, zodat een gekaapte camera niet bij de boekhouding kan.", "A guest network often has its own range of addresses, such as 192.168.2.x, with firewall rules in between. Companies divide their network into many separate pieces like this, so that a hijacked camera cannot reach the accounts."]
    },
    {
      kop: ["Een voorbeeld: een nieuwe router instellen", "An example: setting up a new router"],
      tekst: ["Je haalt een nieuwe router in huis. Eerst verander je het beheerwachtwoord. Dan kies je WPA3 en een wifi-wachtwoord van vier woorden. Je zet een gastennetwerk aan voor bezoek en voor je slimme lamp. En je zet automatische updates aan. Een kwartier werk, en je netwerk is een stuk veiliger. Zet daarna op je kalender dat je volgend jaar even kijkt of hij nog updates krijgt.", "You bring a new router home. First you change the admin password. Then you choose WPA3 and a wifi password of four words. You switch on a guest network for visitors and for your smart lamp. And you switch on automatic updates. A quarter of an hour’s work, and your network is a lot safer. Then put a note in your calendar to check next year whether it still gets updates."],
      bouwer: ["Zie je in de lijst van je router een apparaat dat je niet kent? Blokkeer het en verander het wifi-wachtwoord. Dan moeten al je eigen apparaten opnieuw verbinden, maar de indringer ook, en die kent het nieuwe wachtwoord niet.", "Do you see a device in your router’s list that you do not recognise? Block it and change the wifi password. Then all your own devices have to connect again, but so does the intruder, who does not know the new password."],
      maker: ["Kan een oud apparaat geen WPA3, dan kiest de router vaak een stand met WPA2 en WPA3 tegelijk. Dat werkt, maar een aanvaller kan een nieuw apparaat dan naar het zwakkere WPA2 lokken. Zet zulke oude apparaten liever apart op het gastennetwerk.", "If an old device cannot do WPA3, the router often chooses a mode with WPA2 and WPA3 at once. That works, but an attacker can then lure a new device to the weaker WPA2. Better put such old devices separately on the guest network."]
    },
    {
      kop: ["Wifi onderweg", "Wifi on the go"],
      tekst: ["In een café of op een station is de wifi vaak open, zonder wachtwoord. Daar kan iedereen in de buurt meekijken naar wat er in de lucht gaat. Gelukkig zijn de meeste websites en apps zelf al versleuteld, met het slotje. Let wel op nepnetwerken: iemand kan een netwerk maken met de naam Gratis Station Wifi. Twijfel je, gebruik dan liever het internet van je telefoon.", "In a café or at a station the wifi is often open, without a password. Anyone nearby can watch what goes through the air there. Fortunately most websites and apps are already encrypted themselves, with the padlock. Do watch out for fake networks: someone can make a network called Free Station Wifi. If in doubt, use your phone’s own internet instead."],
      bouwer: ["Een nepnetwerk met dezelfde naam als een echt netwerk heet een boze tweeling. Je telefoon maakt er soms vanzelf verbinding mee, omdat hij de naam kent. Daarna kan de eigenaar je naar nepsites sturen of kijken welke sites je bezoekt. Het slotje beschermt de inhoud nog steeds, maar de namen van de websites zijn vaak te zien. Vergeet daarom oude openbare netwerken in je instellingen.", "A fake network with the same name as a real one is called an evil twin. Your phone sometimes connects to it by itself, because it knows the name. After that the owner can send you to fake sites or see which sites you visit. The padlock still protects the content, but the names of the websites can often be seen. So forget old public networks in your settings."],
      maker: ["Open netwerken zonder versleuteling laten alles op de radiolaag zien; Wi-Fi Enhanced Open (OWE) versleutelt per apparaat zonder wachtwoord, maar zonder authenticatie van het toegangspunt. Een evil twin zendt hetzelfde SSID uit, eventueel met deauthenticatie om clients om te leiden. TLS beschermt de inhoud; DNS-verzoeken en de SNI-servernaam lekken nog, tenzij DoH en Encrypted Client Hello gebruikt worden.", "Open networks without encryption show everything at the radio layer; Wi-Fi Enhanced Open (OWE) encrypts per device without a password, but without authenticating the access point. An evil twin broadcasts the same SSID, possibly with deauthentication to redirect clients. TLS protects the content; DNS requests and the SNI server name still leak, unless DoH and Encrypted Client Hello are used."]
    },
    {
      kop: ["Het knopje dat je beter uitzet", "The button you had better turn off"],
      tekst: ["Veel routers hebben een knopje of een code van acht cijfers om snel een apparaat te koppelen, zonder het wifi-wachtwoord te typen. Handig, maar die code bleek in 2011 heel makkelijk te raden. Een aanvaller in de buurt had hem binnen een paar uur, en daarmee ook je wifi-wachtwoord. Kijk in de instellingen van je router en zet die snelkoppeling met de code uit.", "Many routers have a button or an eight-digit code to quickly connect a device, without typing the wifi password. Handy, but in 2011 that code turned out to be very easy to guess. An attacker nearby had it within a few hours, and with it your wifi password too. Check your router’s settings and turn that shortcut with the code off."],
      bouwer: ["Acht cijfers lijken honderd miljoen mogelijkheden. Maar het laatste cijfer is een controlecijfer, en de router zegt na de eerste vier al of die goed zijn. Dan hoef je maar tienduizend keer te raden voor de eerste helft en duizend keer voor de tweede: elfduizend pogingen in totaal. Bij sommige routers was de code ook nog te voorspellen uit het netwerkadres.", "Eight digits look like a hundred million possibilities. But the last digit is a check digit, and the router already says after the first four whether they are right. Then you only need to guess ten thousand times for the first half and a thousand times for the second: eleven thousand attempts in total. On some routers the code could also be predicted from the network address."],
      maker: ["De WPS-pinmethode valideert de pin in twee helften (M4/M6-berichten), en het achtste cijfer is een checksum: maximaal 10⁴ + 10³ = 11 000 pogingen (Viehböck, 2011). Tools als Reaver doen dat online in uren; de Pixie Dust-aanval (2014) kraakt zwakke implementaties offline in seconden door voorspelbare nonces. WPS staat bij veel routers standaard aan.", "The WPS PIN method validates the PIN in two halves (M4/M6 messages), and the eighth digit is a checksum: at most 10⁴ + 10³ = 11,000 attempts (Viehböck, 2011). Tools such as Reaver do this online in hours; the Pixie Dust attack (2014) cracks weak implementations offline in seconds through predictable nonces. WPS is on by default on many routers."]
    }
  ],
  proef: {
    w: "wifiveilig",
    kop: ["Proefje: veilig of niet?", "Try it: safe or not?"],
    tekst: ["Kijk naar zes instellingen van een wifi-netwerk thuis.", "Look at six settings of a home wifi network."],
    opdracht: ["Beoordeel alle zes instellingen goed.", "Judge all six settings correctly."]
  },
  vragen: [
    {
      q: ["Waarom moet wifi versleuteld zijn?", "Why must wifi be encrypted?"],
      opts: [
        ["De radiogolven komen ook bij de buren en op straat", "The radio waves also reach the neighbours and the street"],
        ["Anders werkt de router niet en krijg je geen internet", "Otherwise the router does not work and you get no internet"],
        ["Versleutelen maakt wifi sneller, want er gaat minder door", "Encryption makes wifi faster, as less goes through"],
        ["Anders gaat de batterij van je telefoon sneller leeg", "Otherwise your phone battery runs flat faster"]
      ],
      a: 0,
      why: ["Iedereen in de buurt kan de signalen opvangen.", "Anyone nearby can pick up the signals."]
    },
    {
      q: ["Waarvoor dient het beheerwachtwoord van je router?", "What is the admin password of your router for?"],
      opts: [
        ["Om de instellingen van de router te veranderen", "To change the router’s settings"],
        ["Om met een nieuw apparaat op de wifi te komen", "To get a new device onto the wifi"],
        ["Om websites te openen die de router tegenhoudt", "To open websites that the router blocks"],
        ["Om de router weer aan te zetten na een stroomstoring", "To switch the router back on after a power cut"]
      ],
      a: 0,
      why: ["Wie het weet, kan bijvoorbeeld deuren openzetten of de firewall uitzetten.", "Whoever knows it can, for example, open doors or switch off the firewall."]
    },
    {
      q: ["Waarom zet je slimme lampjes op het gastennetwerk?", "Why put smart lights on the guest network?"],
      opts: [
        ["Heeft een lampje een lek, dan kan het niet bij je laptop", "If a light has a hole, it cannot reach your laptop"],
        ["Dan branden ze feller, want het gastennetwerk is rustiger", "Then they shine brighter, as the guest network is quieter"],
        ["Dan kunnen je gasten ze ook aan- en uitzetten", "Then your guests can switch them on and off too"],
        ["Anders werken ze niet, want lampjes kennen geen wachtwoord", "Otherwise they do not work, as lights know no passwords"]
      ],
      a: 0,
      why: ["Het gastennetwerk is afgeschermd van je eigen apparaten.", "The guest network is shielded from your own devices."]
    }
  ],
  kern: [
    ["Wifi is radio die door muren gaat, dus alles in de lucht moet versleuteld zijn.", "Wifi is radio that goes through walls, so everything in the air must be encrypted."],
    ["Verander het beheerwachtwoord van je router en kies een lang wifi-wachtwoord.", "Change your router’s admin password and choose a long wifi password."],
    ["Een gastennetwerk houdt bezoek en slimme apparaten weg bij je eigen laptop en telefoon.", "A guest network keeps visitors and smart devices away from your own laptop and phone."]
  ]
});
