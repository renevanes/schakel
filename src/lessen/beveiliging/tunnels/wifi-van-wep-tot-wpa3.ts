import { les } from '../../les.ts';

export default les({
  slug: "bev-wifi-van-wep-tot-wpa3",
  titel: ["Wifi van WEP tot WPA3", "Wifi from WEP to WPA3"],
  doel: ["Volg hoe wifi-beveiliging steeds opnieuw brak en verbeterde, van WEP via WPA2 tot WPA3.", "Follow how wifi security broke and improved again and again, from WEP via WPA2 to WPA3."],
  leer: ["Wifi is radio: iedereen in de buurt vangt je pakketjes op. Daarom moet alles versleuteld zijn. De eerste poging, WEP, was na een paar jaar in minuten te kraken. WPA2 hield het lang vol, maar wie de handdruk opving kon thuis het wachtwoord raden. WPA3 maakt van elk wachtwoord een sleutelafspraak waarbij raden alleen live kan, één poging per keer.", "Wifi is radio: everyone nearby catches your packets. That is why everything must be encrypted. The first attempt, WEP, could be cracked in minutes after a few years. WPA2 held out for a long time, but whoever caught the handshake could guess the password at home. WPA3 turns every password into a key agreement in which guessing can only happen live, one attempt at a time."],
  kaarten: [
    {
      kop: ["WEP: een sleutel die zich herhaalt", "WEP: a key that repeats"],
      tekst: ["De eerste wifi-beveiliging heette WEP. Hij gebruikte een stroomcijfer met een vaste sleutel plus een klein willekeurig getal per pakketje. Dat getal was zo klein dat het zich na een paar duizend pakketjes herhaalde, en dan valt de versleuteling uit elkaar. In 2001 lieten onderzoekers dat zien, en een paar jaar later duurde het kraken nog maar een paar minuten met een gewone laptop.", "The first wifi security was called WEP. It used a stream cipher with a fixed key plus a small random number per packet. That number was so small that it repeated after a few thousand packets, and then the encryption falls apart. Researchers showed this in 2001, and a few years later cracking it took only a few minutes with an ordinary laptop."],
      bouwer: ["WEP (Wired Equivalent Privacy, 1999) gebruikte RC4 met een startwaarde (IV) van 24 bits. Twee pakketjes met dezelfde startwaarde gebruiken dezelfde sleutelrij, net als het kladblok dat je twee keer gebruikt. Vanaf 2001 werd hij gebroken, en in 2007 kon het in een minuut.", "WEP (Wired Equivalent Privacy, 1999) used RC4 with a starting value (IV) of 24 bits. Two packets with the same starting value use the same key stream, just like the notepad used twice. From 2001 it was broken, and by 2007 it could be done in a minute."],
      maker: ["Erger: de startwaarde stond leesbaar in het pakketje, en bepaalde eerste bytes van RC4 lekten informatie over de sleutel (de aanval van Fluhrer, Mantin en Shamir). Ook de controle op veranderingen (CRC-32) was lineair, zodat je bits kon omzetten zonder dat het opviel. Elke les uit het deel Geheimschrift ging hier mis.", "Worse: the starting value was readable in the packet, and certain first bytes of RC4 leaked information about the key (the Fluhrer, Mantin and Shamir attack). The check for changes (CRC-32) was also linear, so you could flip bits without anyone noticing. Every lesson from the Secret writing part went wrong here."]
    },
    {
      kop: ["WPA2: sterk, met een zwakke plek", "WPA2: strong, with a weak spot"],
      tekst: ["WPA2 gebruikt AES en geeft elk apparaat bij het verbinden een eigen sleutel. Dat is sterk. Maar die sleutel wordt afgeleid uit het wifi-wachtwoord, en wie de begroeting tussen apparaat en router opvangt, kan thuis wachtwoorden proberen. Dat kan hij dan miljoenen keren per seconde doen, zonder dat jij er iets van merkt. Met een lang wachtwoord van een paar woorden houd je dat goed tegen.", "WPA2 uses AES and gives each device its own key when connecting. That is strong. But that key is derived from the wifi password, and whoever catches the greeting between device and router can try passwords at home. They can then do that millions of times per second, without you noticing anything. A long password of a few words is a good defence."],
      bouwer: ["De begroeting heet de vierwegshanddruk (4-way handshake). Uit het wachtwoord en de netwerknaam komt een hoofdsleutel (PMK), en daaruit met twee willekeurige getallen een sessiesleutel. Wie de handdruk opvangt, kan per gok narekenen of de berichten kloppen: een woordenboekaanval buiten het netwerk.", "The greeting is called the 4-way handshake. From the password and the network name comes a master key (PMK), and from that with two random numbers a session key. Whoever captures the handshake can check per guess whether the messages match: a dictionary attack outside the network."],
      maker: ["In 2017 kwam KRACK: door een bericht uit de handdruk opnieuw te sturen, liet een aanvaller apparaten een al gebruikte sleutel met dezelfde teller opnieuw instellen, met hergebruik van de sleutelrij als gevolg. Updates repareerden het. Een wifi-wachtwoord van minstens twaalf willekeurige tekens maakt raden na het opvangen onbegonnen werk.", "In 2017 came KRACK: by resending a message from the handshake, an attacker made devices reinstall an already used key with the same counter, causing key stream reuse. Updates fixed it. A wifi password of at least twelve random characters makes guessing after capture a hopeless task."]
    },
    {
      kop: ["WPA3: raden alleen live", "WPA3: guessing only live"],
      tekst: ["WPA3 verandert de begroeting. Apparaat en router spreken een sleutel af waar het wachtwoord in zit, maar zonder dat iemand die meeluistert er iets mee kan. Wil een aanvaller raden, dan moet hij het per poging bij de router zelf proberen, en dat valt op. Wat iemand gisteren opnam, blijft bovendien geheim, ook als het wachtwoord morgen uitlekt.", "WPA3 changes the greeting. Device and router agree a key that includes the password, but without anyone listening in being able to do anything with it. If an attacker wants to guess, they must try each attempt at the router itself, and that stands out. What someone recorded yesterday also stays secret, even if the password leaks tomorrow."],
      bouwer: ["De nieuwe begroeting heet SAE (Simultaneous Authentication of Equals), een wachtwoord-sleutelafspraak op een elliptische kromme. Elke verbinding krijgt een eigen, verse sleutel, dus ook voorwaartse geheimhouding: wie later het wachtwoord leert, kan oude opnames niet lezen.", "The new greeting is called SAE (Simultaneous Authentication of Equals), a password key agreement on an elliptic curve. Each connection gets its own fresh key, so also forward secrecy: whoever learns the password later cannot read old recordings."],
      maker: ["Ook WPA3 had kinderziektes: Dragonblood (2019) lekte via tijd en geheugen iets over het wachtwoord, en een terugvalstand naar WPA2 liet aanvallers het oude probleem terughalen. Nieuwere versies gebruiken een vaste manier om het wachtwoord op de kromme te zetten (hash-to-element). Wi-Fi 7 en de 6-GHz-band eisen WPA3.", "WPA3 had teething troubles too: Dragonblood (2019) leaked something about the password via time and memory, and a fallback mode to WPA2 let attackers bring back the old problem. Newer versions use a fixed way to put the password on the curve (hash-to-element). Wi-Fi 7 and the 6 GHz band require WPA3."]
    },
    {
      kop: ["Open wifi en gastnetwerken", "Open wifi and guest networks"],
      tekst: ["Op een open wifi in een café was vroeger alles leesbaar voor iedereen. Nu versleutelen de meeste websites zelf met https, maar het netwerk zelf blijft open. Een gastnetwerk thuis houdt bezoek en slimme apparaten apart van je eigen laptop. Geef je gasten dus gerust een eigen naam en wachtwoord: ze kunnen internetten, maar komen niet bij je printer of je foto’s.", "On open café wifi everything used to be readable for everyone. Now most websites encrypt themselves with https, but the network itself stays open. A guest network at home keeps visitors and smart devices separate from your own laptop. So feel free to give your guests their own name and password: they can go online, but cannot reach your printer or your photos."],
      bouwer: ["Met Enhanced Open (OWE) versleutelt ook een open netwerk zonder wachtwoord elk apparaat apart, met een sleutelafspraak. Je weet dan nog steeds niet of je met het echte café praat, maar wie naast je zit kan niet meer meelezen.", "With Enhanced Open (OWE) even an open network without a password encrypts each device separately, with a key agreement. You still do not know whether you are talking to the real café, but whoever sits next to you can no longer read along."],
      maker: ["Een gastnetwerk is een apart netwerkdeel (vaak een VLAN) met eigen regels in de router: wel internet, geen toegang tot je printer of NAS. Slimme lampen en camera’s krijgen zelden updates, en horen daarom op zo’n apart deel.", "A guest network is a separate part of the network (often a VLAN) with its own rules in the router: internet yes, no access to your printer or NAS. Smart lamps and cameras rarely get updates, and therefore belong on such a separate part."]
    },
    {
      kop: ["Een voorbeeld: twintig jaar wifi", "An example: twenty years of wifi"],
      tekst: ["Een router uit 2003 sprak alleen WEP, een uit 2010 WPA2, een nieuwe router WPA3. Staat je router nog op WEP of WPA (de tussenversie), dan kan iemand op straat binnen. Kies in de instellingen WPA3, of WPA2/WPA3 als oude apparaten het anders niet doen. Wil een oud apparaat echt niet mee, zet dat dan op het gastnetwerk in plaats van de hele wifi zwakker te maken.", "A router from 2003 only spoke WEP, one from 2010 WPA2, a new router WPA3. If your router is still on WEP or WPA (the in-between version), someone on the street can get in. Choose WPA3 in the settings, or WPA2/WPA3 if old devices do not work otherwise. If an old device really cannot keep up, put it on the guest network instead of weakening the whole wifi."],
      bouwer: ["De tussenversie WPA (2003) gebruikte TKIP: een lap op WEP die op dezelfde chips kon draaien. Ook TKIP is nu gebroken en uitgefaseerd. In de gemengde stand WPA2/WPA3 kiest elk apparaat het beste wat het kan, maar een aanvaller kan een apparaat soms naar WPA2 terugduwen.", "The in-between version WPA (2003) used TKIP: a patch on WEP that could run on the same chips. TKIP is now broken and phased out too. In the mixed WPA2/WPA3 mode each device picks the best it can, but an attacker can sometimes push a device back to WPA2."],
      maker: ["Netwerkbeheerframes, zoals het bericht om een apparaat los te koppelen, waren tot WPA3 niet beveiligd. Daardoor kon iedereen apparaten van het netwerk gooien (deauth-aanval), bijvoorbeeld om een handdruk op te vangen. Met beveiligde beheerframes (PMF, 802.11w), verplicht bij WPA3, kan dat niet meer.", "Network management frames, such as the message to disconnect a device, were not protected until WPA3. That let anyone throw devices off the network (deauth attack), for example to capture a handshake. With protected management frames (PMF, 802.11w), mandatory with WPA3, that is no longer possible."]
    },
    {
      kop: ["Een sleutel twee keer gebruiken", "Using a key twice"],
      tekst: ["In 2017 vond een Belgische onderzoeker een fout in de begroeting van WPA2 zelf, niet in één merk. Door een bericht van de begroeting opnieuw af te spelen, kon de onderzoeker een apparaat dwingen een sleutel opnieuw in te stellen, met de teller weer op nul. Zo werd dezelfde sleutelstroom twee keer gebruikt, en dat is precies wat bij versleutelen nooit mag.", "In 2017 a Belgian researcher found a flaw in the greeting of WPA2 itself, not in one brand. By replaying a message of the greeting, the researcher could force a device to install a key again, with the counter back at zero. So the same key stream was used twice, and that is exactly what must never happen in encryption."],
      bouwer: ["Omdat de fout in de afspraak zat, waren bijna alle wifi-apparaten ter wereld kwetsbaar. De makers konden het wel oplossen met een update, zonder dat de afspraak hoefde te veranderen: een apparaat weigert gewoon een sleutel die al is ingesteld. Het laat zien waarom updates voor je telefoon, laptop en router ertoe doen, ook als alles goed lijkt te werken.", "Because the flaw was in the agreement, almost all wifi devices in the world were vulnerable. The makers could still fix it with an update, without changing the agreement: a device simply refuses a key that is already installed. It shows why updates for your phone, laptop and router matter, even when everything seems to work fine."],
      maker: ["KRACK (Vanhoef en Piessens, KU Leuven, 2017) is een key reinstallation attack op de 4-way handshake: door bericht 3 opnieuw te sturen herinstalleert de supplicant de PTK en reset de nonce. Bij CCMP geeft nonce-hergebruik keystream-hergebruik; bij GCMP ook vervalsing. Een bekende wpa_supplicant-versie installeerde zelfs een sleutel van nullen.", "KRACK (Vanhoef and Piessens, KU Leuven, 2017) is a key reinstallation attack on the 4-way handshake: by resending message 3 the supplicant reinstalls the PTK and resets the nonce. With CCMP nonce reuse means keystream reuse; with GCMP also forgery. One known wpa_supplicant version even installed an all-zero key."]
    },
    {
      kop: ["Iemand van het netwerk gooien", "Throwing someone off the network"],
      tekst: ["Bij oudere wifi kon iedereen in de buurt een nepbericht sturen: verbreek de verbinding. Het apparaat geloofde dat zonder vragen, want zulke beheerberichten waren niet beveiligd. Aanvallers gebruikten dat om apparaten steeds van het netwerk te gooien. Of ze lieten ze opnieuw verbinden, om de begroeting op te vangen en het wachtwoord te raden.", "With older wifi anyone nearby could send a fake message: break the connection. The device believed it without question, because such management messages were not protected. Attackers used that to keep throwing devices off the network. Or they made them reconnect, to catch the greeting and guess the password."],
      bouwer: ["Bij WPA3 moeten die beheerberichten ondertekend zijn met de sleutel van het netwerk. Een nepbericht van buiten wordt dan genegeerd. Dat helpt bijvoorbeeld voor draadloze camera’s, die een inbreker anders zo even van het netwerk kon halen. Tegen een stoorzender die het hele kanaal volschreeuwt, helpt het niet: wifi blijft radio.", "With WPA3 those management messages must be signed with the network key. A fake message from outside is then ignored. That helps, for example, for wireless cameras, which a burglar could otherwise take off the network in a moment. Against a jammer that shouts over the whole channel it does not help: wifi is still radio."],
      maker: ["Deauthentication- en disassociation-frames waren in 802.11 onbeveiligd. Protected Management Frames (802.11w) beschermen unicast-beheerframes met de PTK en broadcast met de IGTK (BIP), plus SA Query tegen vervalste verbindingsverbrekingen. PMF is verplicht bij WPA3 en Wi-Fi 6E. Fysieke jamming blijft mogelijk.", "Deauthentication and disassociation frames were unprotected in 802.11. Protected Management Frames (802.11w) protect unicast management frames with the PTK and broadcast with the IGTK (BIP), plus SA Query against forged disconnections. PMF is mandatory with WPA3 and Wi-Fi 6E. Physical jamming remains possible."]
    }
  ],
  proef: {
    w: "wifitijd",
    kop: ["Proefje: twintig jaar wifi-beveiliging", "Try it: twenty years of wifi security"],
    tekst: ["Zet de gebeurtenissen in de goede volgorde, van oud naar nieuw.", "Put the events in the right order, from old to new."],
    opdracht: ["Zet de geschiedenis van wifi-beveiliging op volgorde.", "Put the history of wifi security in order."]
  },
  vragen: [
    {
      q: ["Waarom was WEP zo snel te kraken?", "Why could WEP be cracked so quickly?"],
      opts: [
        ["Zijn startwaarde van 24 bits herhaalde zich snel", "Its 24-bit starting value repeated quickly"],
        ["Hij gebruikte helemaal geen versleuteling", "It used no encryption at all"],
        ["Het wachtwoord werd elke minuut rondgestuurd", "The password was broadcast every minute"],
        ["Hij werkte alleen met hele korte wachtwoorden", "It only worked with very short passwords"]
      ],
      a: 0,
      why: ["Dezelfde sleutelrij twee keer is net als het kladblok twee keer gebruiken.", "The same key stream twice is like using the notepad twice."]
    },
    {
      q: ["Wat kan een aanvaller met een opgevangen WPA2-handdruk?", "What can an attacker do with a captured WPA2 handshake?"],
      opts: [
        ["Thuis wachtwoorden proberen tot er een klopt", "Try passwords at home until one matches"],
        ["Meteen alle oude pakketjes lezen zonder te raden", "Immediately read all old packets without guessing"],
        ["De router op afstand uitzetten", "Switch off the router remotely"],
        ["Niets, de handdruk is versleuteld", "Nothing, the handshake is encrypted"]
      ],
      a: 0,
      why: ["Per gok kan hij narekenen of de berichten kloppen.", "Per guess they can check whether the messages match."]
    },
    {
      q: ["Wat maakt WPA3 sterker dan WPA2?", "What makes WPA3 stronger than WPA2?"],
      opts: [
        ["Raden kan alleen live bij de router, één poging per keer", "Guessing can only be done live at the router, one attempt at a time"],
        ["Het wifi-wachtwoord moet langer dan twintig tekens zijn", "The wifi password must be longer than twenty characters"],
        ["Er is geen wachtwoord meer nodig", "No password is needed any more"],
        ["Het werkt alleen binnenshuis", "It only works indoors"]
      ],
      a: 0,
      why: ["Een opname zonder live contact levert niets op.", "A recording without live contact yields nothing."]
    }
  ],
  kern: [
    ["WEP was gebroken omdat zijn startwaarde te klein was en zich herhaalde.", "WEP was broken because its starting value was too small and repeated."],
    ["Bij WPA2 kan wie de begroeting opvangt thuis het wachtwoord raden.", "With WPA2 whoever captures the greeting can guess the password at home."],
    ["Bij WPA3 kan raden alleen nog live bij de router, en dat valt op.", "With WPA3 guessing only works live at the router, and that stands out."]
  ]
});
