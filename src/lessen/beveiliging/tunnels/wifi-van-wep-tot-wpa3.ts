import { les } from '../../les';

export default les({
  slug: "bev-wifi-van-wep-tot-wpa3",
  titel: ["Wifi van WEP tot WPA3", "Wifi from WEP to WPA3"],
  doel: ["Volg hoe wifi-beveiliging steeds opnieuw brak en verbeterde, van WEP via WPA2 tot WPA3.", "Follow how wifi security broke and improved again and again, from WEP via WPA2 to WPA3."],
  leer: ["Wifi is radio: iedereen in de buurt vangt je pakketjes op. Daarom moet alles versleuteld zijn. De eerste poging, WEP, was na een paar jaar in minuten te kraken. WPA2 hield het lang vol, maar wie de handdruk opving kon thuis het wachtwoord raden. WPA3 maakt van elk wachtwoord een sleutelafspraak waarbij raden alleen live kan, één poging per keer.", "Wifi is radio: everyone nearby catches your packets. That is why everything must be encrypted. The first attempt, WEP, could be cracked in minutes after a few years. WPA2 held out for a long time, but whoever caught the handshake could guess the password at home. WPA3 turns every password into a key agreement in which guessing can only happen live, one attempt at a time."],
  kaarten: [
    {
      kop: ["WEP: een sleutel die zich herhaalt", "WEP: a key that repeats"],
      tekst: ["De eerste wifi-beveiliging heette WEP. Hij gebruikte een stroomcijfer met een vaste sleutel plus een klein willekeurig getal per pakketje. Dat getal was zo klein dat het zich na een paar duizend pakketjes herhaalde, en dan valt de versleuteling uit elkaar.", "The first wifi security was called WEP. It used a stream cipher with a fixed key plus a small random number per packet. That number was so small that it repeated after a few thousand packets, and then the encryption falls apart."],
      bouwer: ["WEP (Wired Equivalent Privacy, 1999) gebruikte RC4 met een startwaarde (IV) van 24 bits. Twee pakketjes met dezelfde startwaarde gebruiken dezelfde sleutelrij, net als het kladblok dat je twee keer gebruikt. Vanaf 2001 werd hij gebroken, en in 2007 kon het in een minuut.", "WEP (Wired Equivalent Privacy, 1999) used RC4 with a starting value (IV) of 24 bits. Two packets with the same starting value use the same key stream, just like the notepad used twice. From 2001 it was broken, and by 2007 it could be done in a minute."],
      maker: ["Erger: de startwaarde stond leesbaar in het pakketje, en bepaalde eerste bytes van RC4 lekten informatie over de sleutel (de aanval van Fluhrer, Mantin en Shamir). Ook de controle op veranderingen (CRC-32) was lineair, zodat je bits kon omzetten zonder dat het opviel. Elke les uit het deel Geheimschrift ging hier mis.", "Worse: the starting value was readable in the packet, and certain first bytes of RC4 leaked information about the key (the Fluhrer, Mantin and Shamir attack). The check for changes (CRC-32) was also linear, so you could flip bits without anyone noticing. Every lesson from the Secret writing part went wrong here."]
    },
    {
      kop: ["WPA2: sterk, met een zwakke plek", "WPA2: strong, with a weak spot"],
      tekst: ["WPA2 gebruikt AES en geeft elk apparaat bij het verbinden een eigen sleutel. Dat is sterk. Maar die sleutel wordt afgeleid uit het wifi-wachtwoord, en wie de begroeting tussen apparaat en router opvangt, kan thuis wachtwoorden proberen.", "WPA2 uses AES and gives each device its own key when connecting. That is strong. But that key is derived from the wifi password, and whoever catches the greeting between device and router can try passwords at home."],
      bouwer: ["De begroeting heet de vierwegshanddruk (4-way handshake). Uit het wachtwoord en de netwerknaam komt een hoofdsleutel (PMK), en daaruit met twee willekeurige getallen een sessiesleutel. Wie de handdruk opvangt, kan per gok narekenen of de berichten kloppen: een woordenboekaanval buiten het netwerk.", "The greeting is called the 4-way handshake. From the password and the network name comes a master key (PMK), and from that with two random numbers a session key. Whoever captures the handshake can check per guess whether the messages match: a dictionary attack outside the network."],
      maker: ["In 2017 kwam KRACK: door een bericht uit de handdruk opnieuw te sturen, liet een aanvaller apparaten een al gebruikte sleutel met dezelfde teller opnieuw instellen, met hergebruik van de sleutelrij als gevolg. Updates repareerden het. Een wifi-wachtwoord van minstens twaalf willekeurige tekens maakt raden na het opvangen onbegonnen werk.", "In 2017 came KRACK: by resending a message from the handshake, an attacker made devices reinstall an already used key with the same counter, causing key stream reuse. Updates fixed it. A wifi password of at least twelve random characters makes guessing after capture a hopeless task."]
    },
    {
      kop: ["WPA3: raden alleen live", "WPA3: guessing only live"],
      tekst: ["WPA3 verandert de begroeting. Apparaat en router spreken een sleutel af waar het wachtwoord in zit, maar zonder dat iemand die meeluistert er iets mee kan. Wil een aanvaller raden, dan moet hij het per poging bij de router zelf proberen, en dat valt op.", "WPA3 changes the greeting. Device and router agree a key that includes the password, but without anyone listening in being able to do anything with it. If an attacker wants to guess, they must try each attempt at the router itself, and that stands out."],
      bouwer: ["De nieuwe begroeting heet SAE (Simultaneous Authentication of Equals), een wachtwoord-sleutelafspraak op een elliptische kromme. Elke verbinding krijgt een eigen, verse sleutel, dus ook voorwaartse geheimhouding: wie later het wachtwoord leert, kan oude opnames niet lezen.", "The new greeting is called SAE (Simultaneous Authentication of Equals), a password key agreement on an elliptic curve. Each connection gets its own fresh key, so also forward secrecy: whoever learns the password later cannot read old recordings."],
      maker: ["Ook WPA3 had kinderziektes: Dragonblood (2019) lekte via tijd en geheugen iets over het wachtwoord, en een terugvalstand naar WPA2 liet aanvallers het oude probleem terughalen. Nieuwere versies gebruiken een vaste manier om het wachtwoord op de kromme te zetten (hash-to-element). Wi-Fi 7 en de 6-GHz-band eisen WPA3.", "WPA3 had teething troubles too: Dragonblood (2019) leaked something about the password via time and memory, and a fallback mode to WPA2 let attackers bring back the old problem. Newer versions use a fixed way to put the password on the curve (hash-to-element). Wi-Fi 7 and the 6 GHz band require WPA3."]
    },
    {
      kop: ["Open wifi en gastnetwerken", "Open wifi and guest networks"],
      tekst: ["Op een open wifi in een café was vroeger alles leesbaar voor iedereen. Nu versleutelen de meeste websites zelf met https, maar het netwerk zelf blijft open. Een gastnetwerk thuis houdt bezoek en slimme apparaten apart van je eigen laptop.", "On open café wifi everything used to be readable for everyone. Now most websites encrypt themselves with https, but the network itself stays open. A guest network at home keeps visitors and smart devices separate from your own laptop."],
      bouwer: ["Met Enhanced Open (OWE) versleutelt ook een open netwerk zonder wachtwoord elk apparaat apart, met een sleutelafspraak. Je weet dan nog steeds niet of je met het echte café praat, maar wie naast je zit kan niet meer meelezen.", "With Enhanced Open (OWE) even an open network without a password encrypts each device separately, with a key agreement. You still do not know whether you are talking to the real café, but whoever sits next to you can no longer read along."],
      maker: ["Een gastnetwerk is een apart netwerkdeel (vaak een VLAN) met eigen regels in de router: wel internet, geen toegang tot je printer of NAS. Slimme lampen en camera’s krijgen zelden updates, en horen daarom op zo’n apart deel.", "A guest network is a separate part of the network (often a VLAN) with its own rules in the router: internet yes, no access to your printer or NAS. Smart lamps and cameras rarely get updates, and therefore belong on such a separate part."]
    },
    {
      kop: ["Een voorbeeld: twintig jaar wifi", "An example: twenty years of wifi"],
      tekst: ["Een router uit 2003 sprak alleen WEP, een uit 2010 WPA2, een nieuwe router WPA3. Staat je router nog op WEP of WPA (de tussenversie), dan kan iemand op straat binnen. Kies in de instellingen WPA3, of WPA2/WPA3 als oude apparaten het anders niet doen.", "A router from 2003 only spoke WEP, one from 2010 WPA2, a new router WPA3. If your router is still on WEP or WPA (the in-between version), someone on the street can get in. Choose WPA3 in the settings, or WPA2/WPA3 if old devices do not work otherwise."],
      bouwer: ["De tussenversie WPA (2003) gebruikte TKIP: een lap op WEP die op dezelfde chips kon draaien. Ook TKIP is nu gebroken en uitgefaseerd. In de gemengde stand WPA2/WPA3 kiest elk apparaat het beste wat het kan, maar een aanvaller kan een apparaat soms naar WPA2 terugduwen.", "The in-between version WPA (2003) used TKIP: a patch on WEP that could run on the same chips. TKIP is now broken and phased out too. In the mixed WPA2/WPA3 mode each device picks the best it can, but an attacker can sometimes push a device back to WPA2."],
      maker: ["Netwerkbeheerframes, zoals het bericht om een apparaat los te koppelen, waren tot WPA3 niet beveiligd. Daardoor kon iedereen apparaten van het netwerk gooien (deauth-aanval), bijvoorbeeld om een handdruk op te vangen. Met beveiligde beheerframes (PMF, 802.11w), verplicht bij WPA3, kan dat niet meer.", "Network management frames, such as the message to disconnect a device, were not protected until WPA3. That let anyone throw devices off the network (deauth attack), for example to capture a handshake. With protected management frames (PMF, 802.11w), mandatory with WPA3, that is no longer possible."]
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
