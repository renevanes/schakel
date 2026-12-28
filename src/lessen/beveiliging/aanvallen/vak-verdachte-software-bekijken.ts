import { les } from '../../les.ts';

export default les({
  slug: "net-vak-verdachte-software-bekijken",
  titel: ["Verdachte software veilig bekijken", "Looking at suspicious software safely"],
  doel: ["Ontdek hoe onderzoekers een verdacht bestand bekijken zonder zelf besmet te raken, en welke sporen ze eruit halen.", "Discover how researchers examine a suspicious file without getting infected themselves, and which traces they get out of it."],
  leer: ["Een verdacht bestand open je nooit gewoon op je gewone computer. Onderzoekers kijken eerst van buiten: de vingerafdruk, de leesbare tekst erin en wat het programma van het besturingssysteem vraagt. Daarna laten ze het draaien in een afgesloten testomgeving, een zandbak, en kijken ze wat het doet. De sporen die ze vinden, delen ze, zodat anderen dezelfde aanval herkennen.", "You never simply open a suspicious file on your own computer. Researchers first look from outside: the fingerprint, the readable text inside and what the program asks of the operating system. Then they let it run in a sealed-off test environment, a sandbox, and watch what it does. They share the traces they find, so others recognise the same attack."],
  kaarten: [
    {
      kop: ["Nooit gewoon openen", "Never simply open it"],
      tekst: ["Een bijlage heet factuur.pdf, maar is misschien een programma. Dubbelklikken is genoeg om het te starten. Daarom bekijken onderzoekers zo’n bestand op een aparte computer die er niet toe doet, zonder verbinding met de rest. Zo’n plek heet een zandbak. Wat er ook misgaat, het blijft binnen de randen, en na afloop zet je hem met één klik terug in de oude stand. Doe dit niet thuis op je eigen laptop: stuur het liever door aan mensen die er spullen voor hebben.", "An attachment is called invoice.pdf, but may be a program. Double-clicking is enough to start it. That is why researchers examine such a file on a separate computer that does not matter, with no connection to the rest. Such a place is called a sandbox. Whatever goes wrong, it stays within the edges, and afterwards you put it back to its old state with one click. Do not do this at home on your own laptop: rather pass it on to people who have the equipment."],
      bouwer: ["Zo’n afgesloten testomgeving heet een zandbak (sandbox): een nagebootste computer zonder echte gegevens, die je na elke test terugzet naar een schone stand. Het netwerk is afgeschermd of nagespeeld, zodat het programma niemand anders kan raken.", "Such a sealed-off test environment is called a sandbox: an imitated computer without real data, which you reset to a clean state after every test. The network is walled off or simulated, so the program cannot reach anyone else."],
      maker: ["Ook de naam kan liegen: factuur.pdf.exe toont Windows vaak als factuur.pdf. Onderzoekers kijken daarom naar de eerste bytes van het bestand: MZ betekent een Windows-programma, %PDF een echte pdf. Sommige kwaadaardige software merkt een zandbak op en doet dan expres niets.", "The name can lie too: invoice.pdf.exe is often shown by Windows as invoice.pdf. That is why researchers look at the first bytes of the file: MZ means a Windows program, %PDF a real pdf. Some malicious software notices a sandbox and then deliberately does nothing."]
    },
    {
      kop: ["Eerst van buiten kijken", "First looking from outside"],
      tekst: ["Zonder het te starten zie je al veel. Je berekent de vingerafdruk van het bestand en zoekt die op: is dit al bekend? Je kijkt welke stukjes leesbare tekst erin staan, zoals adressen van websites of rare meldingen. Vaak ben je dan al klaar. Is het bestand helemaal niet bekend, dan is dat ook een aanwijzing, zeker als het zegt een gewone factuur te zijn. Upload geen bestand met privégegevens naar zo’n zoekdienst.", "Without starting it you already see a lot. You compute the fingerprint of the file and look it up: is this already known? You look at which bits of readable text are inside, such as website addresses or strange messages. Often you are then already done. If the file is completely unknown, that is a clue too, especially if it claims to be an ordinary invoice. Do not upload a file with private data to such a search service."],
      bouwer: ["Dit heet statische analyse. Met de vingerafdruk (SHA-256) zoek je in verzamelingen bekende kwaadaardige software. Leesbare tekst haal je eruit met een programma als strings. Je ziet ook welke functies van het besturingssysteem het programma wil gebruiken, zoals toetsaanslagen lezen.", "This is called static analysis. With the fingerprint (SHA-256) you search collections of known malicious software. Readable text you pull out with a program such as strings. You also see which operating system functions the program wants to use, such as reading keystrokes."],
      maker: ["Let op met openbare scandiensten zoals VirusTotal: wat je uploadt, kunnen anderen inzien. Upload dus nooit een bestand met gegevens van klanten; zoek alleen de vingerafdruk op. Ingepakte (packed) software verbergt haar echte code, zodat statische analyse weinig ziet.", "Be careful with public scanning services such as VirusTotal: what you upload, others can see. So never upload a file with customer data; only look up the fingerprint. Packed software hides its real code, so static analysis sees little."]
    },
    {
      kop: ["Laten draaien en kijken", "Letting it run and watching"],
      tekst: ["Dan start je het in de zandbak en kijk je mee. Welke bestanden maakt het? Probeert het een website te bereiken? Zet het zichzelf in de lijst met programma’s die bij het opstarten starten? Zo zie je wat het eigenlijk wil. Soms doet het eerst helemaal niets, omdat het merkt dat het bekeken wordt. Dan zet je de klok vooruit of doe je alsof er iemand met de muis beweegt.", "Then you start it in the sandbox and watch. Which files does it make? Does it try to reach a website? Does it put itself in the list of programs that start at startup? That way you see what it really wants. Sometimes it does nothing at all at first, because it notices that it is being watched. You then set the clock ahead or pretend that someone is moving the mouse."],
      bouwer: ["Dat heet dynamische analyse. Een procesmonitor laat zien welke bestanden en instellingen veranderen, een netwerkopname welke adressen het programma probeert te bereiken. Vaak zoekt kwaadaardige software contact met een besturingsserver om opdrachten op te halen.", "That is called dynamic analysis. A process monitor shows which files and settings change, a network capture which addresses the program tries to reach. Malicious software often seeks contact with a control server to fetch orders."],
      maker: ["Die besturingsserver heet command and control (C2). Onderzoekers laten het programma soms een nagespeeld internet zien, zodat het zijn verzoeken toont zonder iets echts te bereiken. Zichzelf vastzetten in het opstarten heet persistentie.", "That control server is called command and control (C2). Researchers sometimes show the program a simulated internet, so it reveals its requests without reaching anything real. Fixing itself into startup is called persistence."]
    },
    {
      kop: ["Sporen die anderen helpen", "Traces that help others"],
      tekst: ["Wat je vindt, deel je: de vingerafdruk, de adressen die het programma bereikt en de namen van bestanden die het maakt. Andere organisaties zoeken daarmee in hun eigen logboeken of zij hetzelfde binnen hebben. Zulke sporen heten indicators of compromise. Zo is één bedrijf dat goed oplet, een waarschuwing voor honderd andere. Delen kost niets en scheelt veel.", "What you find, you share: the fingerprint, the addresses the program reaches and the names of files it makes. Other organisations use them to search their own logs for whether they have the same thing inside. Such traces are called indicators of compromise. That way one company that pays attention is a warning for a hundred others. Sharing costs nothing and saves a lot."],
      bouwer: ["Zulke sporen heten indicators of compromise (IoC). Ze worden gedeeld via het Nationaal Cyber Security Centrum en via platforms als MISP. Blokkeer je het adres van de besturingsserver, dan ligt een hele besmetting soms in één keer stil.", "Such traces are called indicators of compromise (IoC). They are shared through national security centres and platforms such as MISP. If you block the address of the control server, a whole infection is sometimes stopped at once."],
      maker: ["Vingerafdrukken en adressen veranderen makkelijk: de aanvaller past één byte aan of neemt een nieuw domein. Beter zijn regels die naar patronen kijken, zoals YARA-regels, die stukjes code of tekst herkennen die in alle varianten terugkomen.", "Fingerprints and addresses change easily: the attacker changes one byte or takes a new domain. Rules that look at patterns are better, such as YARA rules, which recognise pieces of code or text that come back in all variants."]
    },
    {
      kop: ["Een voorbeeld: de valse factuur", "An example: the fake invoice"],
      tekst: ["Een medewerker krijgt factuur.zip. Erin zit een bestand dat op een pdf lijkt. In de zandbak blijkt het een programma dat zich bij het opstarten laat starten en elke minuut een vreemd adres bereikt. Het team blokkeert dat adres voor iedereen. Daarna zoeken ze wie dat adres de afgelopen week al bereikte. Bij twee laptops is het raak, en die gaan van het netwerk af.", "An employee gets invoice.zip. Inside is a file that looks like a pdf. In the sandbox it turns out to be a program that makes itself start at startup and reaches a strange address every minute. The team blocks that address for everyone. Then they look for who already reached that address in the past week. Two laptops did, and those are taken off the network."],
      bouwer: ["Daarna zoekt het team in alle logboeken of andere computers hetzelfde adres bereikten. Twee laptops blijken het ook te doen: die worden geïsoleerd en opnieuw geïnstalleerd. Zo groeit één verdachte mail uit tot een kleine afhandeling van een aanval.", "Then the team searches all logs for whether other computers reached the same address. Two laptops turn out to do it too: they are isolated and reinstalled. That way one suspicious email grows into a small handling of an attack."],
      maker: ["De tijdlijn telt: wanneer kwam de mail, wanneer werd de bijlage geopend, wanneer werd dat adres voor het eerst bereikt? Daarmee zie je of de aanvaller al verder kwam, bijvoorbeeld door opgeslagen wachtwoorden uit de browser te lezen. Dan worden die wachtwoorden ook vervangen.", "The timeline counts: when did the email arrive, when was the attachment opened, when was that address first reached? With that you see whether the attacker got further, for example by reading saved passwords from the browser. Then those passwords are replaced too."]
    },
    {
      kop: ["Het programma terugvertalen", "Translating the program back"],
      tekst: ["Een programma op je computer is een lange rij getallen: opdrachten voor de processor. Onderzoekers gebruiken een vertaalprogramma dat die getallen terugzet in leesbare opdrachten, en soms zelfs in iets wat op de oorspronkelijke code lijkt. Zo lezen ze precies wat het verdachte programma kan doen, ook wat het in de zandbak niet liet zien. Dat kost wel dagen werk.", "A program on your computer is a long row of numbers: instructions for the processor. Researchers use a translation program that turns those numbers back into readable instructions, and sometimes even into something resembling the original code. That way they read exactly what the suspicious program can do, including what it did not show in the sandbox. That does take days of work."],
      bouwer: ["Makers van kwaadaardige software maken dat lastig. Ze pakken hun programma in, zodat het zich pas bij het starten uitpakt. Ze voegen nutteloze omwegen toe, of versleutelen hun teksten. Het terugvertalen is daarom geduldwerk, soms dagen voor één programma. Het mooie: een van de beste vertaalprogramma’s is gratis, gemaakt door een geheime dienst.", "Makers of malicious software make that hard. They pack their program, so it only unpacks itself when started. They add useless detours, or encrypt their texts. Translating back is therefore patient work, sometimes days for one program. The nice part: one of the best translation programs is free, made by a secret service."],
      maker: ["Statische reverse engineering met een disassembler en decompiler (Ghidra, door de NSA in 2019 open source gemaakt, of IDA) reconstrueert control flow en functies. Obfuscatie: packers (UPX of eigen), control-flow flattening, string-encryptie, API hashing. Analisten unpacken dynamisch, dumpen het geheugen en schrijven YARA-regels op stabiele kenmerken.", "Static reverse engineering with a disassembler and decompiler (Ghidra, made open source by the NSA in 2019, or IDA) reconstructs control flow and functions. Obfuscation: packers (UPX or custom), control-flow flattening, string encryption, API hashing. Analysts unpack dynamically, dump the memory and write YARA rules on stable features."]
    }
  ],
  proef: {
    w: "zandbak",
    kop: ["Proefje: veilig of gevaarlijk?", "Try it: safe or dangerous?"],
    tekst: ["Je hebt een verdacht bestand. Zeg bij elke aanpak of die veilig is.", "You have a suspicious file. Say for each approach whether it is safe."],
    opdracht: ["Zeg bij elke aanpak of die veilig is.", "Say for each approach whether it is safe."]
  },
  vragen: [
    {
      q: ["Waarom open je een verdacht bestand niet op je gewone computer?", "Why do you not open a suspicious file on your own computer?"],
      opts: [
        ["Openen kan het programma al laten starten", "Opening it can already start the program"],
        ["Het bestand wordt dan veel groter", "The file then becomes much bigger"],
        ["Je computer kan alleen pdf’s openen", "Your computer can only open pdfs"],
        ["De bijlage verdwijnt na één keer openen", "The attachment disappears after one opening"]
      ],
      a: 0,
      why: ["Daarom gebruik je een zandbak.", "That is why you use a sandbox."]
    },
    {
      q: ["Waarom upload je een bestand met klantgegevens niet naar een openbare scandienst?", "Why do you not upload a file with customer data to a public scanning service?"],
      opts: [
        ["Anderen kunnen wat je uploadt inzien", "Others can see what you upload"],
        ["De dienst rekent er veel geld voor", "The service charges a lot for it"],
        ["Uploaden versleutelt het bestand", "Uploading encrypts the file"],
        ["Daarna klopt de vingerafdruk niet meer", "Afterwards the fingerprint no longer matches"]
      ],
      a: 0,
      why: ["Zoek alleen de vingerafdruk op.", "Only look up the fingerprint."]
    },
    {
      q: ["Welke sporen helpen andere organisaties?", "Which traces help other organisations?"],
      opts: [
        ["De vingerafdruk van het bestand", "The fingerprint of the file"],
        ["Het adres dat het programma bereikt", "The address the program reaches"],
        ["Bestandsnamen die het programma maakt", "File names the program makes"],
        ["De naam van wie op de bijlage klikte", "The name of whoever clicked the attachment"]
      ],
      a: [0, 1, 2],
      why: ["Sporen gaan over de aanval, niet over de medewerker.", "Traces are about the attack, not about the employee."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een verdacht bestand bekijk je van buiten of in een afgesloten zandbak, nooit op je gewone computer.", "You examine a suspicious file from outside or in a sealed-off sandbox, never on your own computer."],
    ["Statisch kijk je naar vingerafdruk en tekst; dynamisch zie je wat het programma doet en waar het contact zoekt.", "Statically you look at fingerprint and text; dynamically you see what the program does and where it seeks contact."],
    ["Gedeelde sporen laten andere organisaties dezelfde aanval herkennen.", "Shared traces let other organisations recognise the same attack."]
  ]
});
