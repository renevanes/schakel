import { les } from '../../les.ts';

export default les({
  slug: "net-vak-inbreken-met-toestemming",
  titel: ["Inbreken met toestemming", "Breaking in with permission"],
  doel: ["Ontdek hoe beveiligers met toestemming inbreken om lekken te vinden, welke afspraken daarbij horen en hoe je een lek netjes meldt.", "Discover how security people break in with permission to find holes, which agreements go with it and how to report a hole properly."],
  leer: ["Een organisatie kan beveiligers inhuren om haar eigen systemen aan te vallen, zoals een echte inbreker zou doen. Vooraf staat op papier wat getest mag worden, wanneer en hoe ver. De tester verkent, zoekt zwakke plekken, bewijst dat ze werken en schrijft alles op in een rapport. Vind je zonder opdracht een lek, dan meld je het bij de eigenaar, kijk je niet verder dan nodig en geef je tijd om het te dichten.", "An organisation can hire security people to attack its own systems, the way a real intruder would. Beforehand it is written down what may be tested, when and how far. The tester explores, looks for weak spots, proves they work and writes everything down in a report. If you find a hole without an assignment, you report it to the owner, look no further than needed and give time to close it."],
  kaarten: [
    {
      kop: ["Aanvallen om te verdedigen", "Attacking to defend"],
      tekst: ["Je weet pas of een slot goed is als iemand het probeert open te krijgen. Daarom huren organisaties beveiligers in die hun systemen aanvallen, zoals een echte inbreker. Alleen schrijven die beveiligers daarna op wat ze vonden, zodat het gat dicht kan. Dat heet een pentest. Een goede tester is dus vooral netjes: hij breekt niets, en ruimt zijn sporen op.", "You only know whether a lock is good when someone tries to open it. That is why organisations hire security people who attack their systems, like a real intruder. The difference is that these people write down afterwards what they found, so the hole can be closed. That is called a pentest. So a good tester is above all tidy: they break nothing, and clear up after themselves."],
      bouwer: ["Dat heet een penetratietest (pentest), en wie hem doet een ethische hacker. Een pentest richt zich op één ding, zoals een website of een app. Een red team gaat breder: het probeert met alle middelen binnen te komen, ook met nepmails of door een gebouw in te lopen, terwijl de verdedigers (blue team) het niet weten.", "That is called a penetration test (pentest), and whoever does it an ethical hacker. A pentest focuses on one thing, such as a website or an app. A red team goes broader: it tries to get in by every means, including fake emails or walking into a building, while the defenders (blue team) do not know."],
      maker: ["Een pentest volgt vaak een vaste aanpak, zoals de OWASP Testing Guide voor websites. Er zijn drie smaken: black box (de tester weet niets), grey box (met een gewoon account) en white box (met de broncode erbij). White box vindt meer per uur; black box lijkt meer op een echte aanval van buiten.", "A pentest often follows a fixed approach, such as the OWASP Testing Guide for websites. There are three flavours: black box (the tester knows nothing), grey box (with an ordinary account) and white box (with the source code too). White box finds more per hour; black box is more like a real attack from outside."]
    },
    {
      kop: ["Eerst de afspraken", "First the agreements"],
      tekst: ["Zonder toestemming inbreken is strafbaar, ook met goede bedoelingen. Daarom tekenen beide kanten vooraf een opdracht: welke systemen, welke dagen, welke trucs wel en niet, en wie de tester belt als er iets misgaat. Ook wie de baas is over zo’n systeem telt: staat het bij een ander bedrijf, dan moet dat bedrijf het ook goed vinden. Is het niet op papier gezet, dan is het niet afgesproken, hoe aardig de klant ook is.", "Breaking in without permission is a crime, even with good intentions. That is why both sides sign an assignment beforehand: which systems, which days, which tricks are and are not allowed, and who the tester calls if something goes wrong. It also matters who is in charge of such a system: if it is run by another company, that company has to agree too. If it is not in writing, it is not agreed, however nice the client may be."],
      bouwer: ["Die afspraken heten de scope en de spelregels (rules of engagement). Buiten de scope testen mag niet, ook niet als een systeem van dezelfde organisatie lijkt. Er staat meestal ook in dat de tester niets kapotmaakt en geen echte klantgegevens meeneemt.", "Those agreements are called the scope and the rules of engagement. Testing outside the scope is not allowed, even if a system seems to belong to the same organisation. Usually it also says that the tester breaks nothing and takes no real customer data."],
      maker: ["In Nederland is binnendringen zonder toestemming computervredebreuk (artikel 138ab van het Wetboek van Strafrecht). De getekende opdracht is je bescherming. Draait iets bij een cloudaanbieder, dan moet ook die het toestaan; grote aanbieders hebben daar vaste regels voor.", "In the Netherlands, intruding without permission is computer trespass (article 138ab of the Criminal Code). The signed assignment is your protection. If something runs at a cloud provider, that provider must allow it too; big providers have fixed rules for this."]
    },
    {
      kop: ["Zo gaat een test", "How a test goes"],
      tekst: ["Eerst verkennen: welke systemen zijn er en wat draait erop? Dan zoeken naar zwakke plekken, en proberen of ze echt te misbruiken zijn. Lukt dat, dan kijk je hoe ver je komt. Alles wat je doet, schrijf je op met de tijd erbij. Vaak is het geen knap trucje, maar een oud wachtwoord of een vergeten testcomputer. Kom je bij echte klantgegevens, dan stop je daar en maak je alleen een aantekening.", "First explore: which systems are there and what runs on them? Then look for weak spots, and try whether they can really be misused. If that works, you see how far you get. Everything you do, you write down with the time. It is often not a clever trick, but an old password or a forgotten test computer. If you reach real customer data, you stop there and only make a note."],
      bouwer: ["De stappen heten verkennen (reconnaissance), scannen, misbruiken (exploitatie) en verder komen (laterale beweging). Een lek telt pas als je laat zien dat het werkt. Maar je stopt zodra het bewezen is, zonder meer schade te doen dan nodig.", "The steps are called reconnaissance, scanning, exploitation and lateral movement. A hole only counts once you show it works. But you stop as soon as it is proven, without doing more damage than needed."],
      maker: ["Gereedschap: Nmap om poorten en diensten te vinden, Burp Suite om webverkeer te onderscheppen en aan te passen, en eigen scripts. Een automatische scanner vindt bekende lekken. De waarde van een mens zit in het combineren van kleine fouten tot één echte aanval, zoals een te praatgrage foutmelding plus een zwak wachtwoord.", "Tools: Nmap to find ports and services, Burp Suite to intercept and change web traffic, and your own scripts. An automatic scanner finds known holes. The value of a person lies in combining small mistakes into one real attack, such as a too talkative error message plus a weak password."]
    },
    {
      kop: ["Het rapport", "The report"],
      tekst: ["Aan het eind schrijft de tester een rapport: wat hij vond, hoe erg het is en hoe je het oplost. Bovenaan staat het belangrijkste in gewone woorden, voor wie moet beslissen. Daarna komen de details voor de mensen die het moeten repareren. Een goed rapport zegt ook wat er wél klopte. Na een paar maanden kijkt iemand nog een keer of alles is opgelost, want anders was het vooral een dure la vol papier.", "At the end the tester writes a report: what they found, how bad it is and how to fix it. At the top is the most important part in plain words, for whoever has to decide. Then come the details for the people who have to repair it. A good report also says what was right. After a few months someone checks once more whether everything has been fixed, or it was mainly an expensive drawer full of paper."],
      bouwer: ["Elke bevinding krijgt een ernst, zoals laag, middel, hoog of kritiek, met stappen om het na te doen. Na het repareren volgt vaak een hertest: de tester kijkt of het gat echt dicht is, en niet alleen op die ene plek.", "Every finding gets a severity, such as low, medium, high or critical, with steps to reproduce it. After the repair there is often a retest: the tester checks whether the hole is really closed, and not just in that one place."],
      maker: ["De ernst wordt vaak uitgedrukt in CVSS, een score van 0 tot 10 die kijkt naar hoe makkelijk misbruik is en hoe groot de schade. Lekken in software die iedereen gebruikt krijgen een CVE-nummer, zodat de hele wereld over hetzelfde lek praat.", "Severity is often expressed in CVSS, a score from 0 to 10 that looks at how easy misuse is and how big the damage. Holes in software that everyone uses get a CVE number, so the whole world talks about the same hole."]
    },
    {
      kop: ["Een lek gevonden zonder opdracht", "A hole found without an assignment"],
      tekst: ["Zie je per ongeluk een lek op een website, meld het dan bij de eigenaar en vertel het niemand anders tot het dicht is. Kijk niet verder dan nodig, en kopieer of verander geen gegevens. Veel organisaties hebben een pagina waar je zo’n melding kunt doen. Dat heet gecoördineerd melden. Geef de eigenaar een redelijke tijd om het op te lossen, vaak een paar weken.", "If you happen to see a hole on a website, report it to the owner and tell nobody else until it is closed. Look no further than needed, and copy or change no data. Many organisations have a page where you can make such a report. That is called coordinated vulnerability disclosure. Give the owner a reasonable time to fix it, often a few weeks."],
      bouwer: ["Dat heet gecoördineerd melden (coordinated vulnerability disclosure). Het Nationaal Cyber Security Centrum heeft er een richtlijn voor. Organisaties zetten vaak een bestandje security.txt op hun website met het adres voor meldingen. Sommige geven een beloning: een bug bounty.", "That is called coordinated vulnerability disclosure. The Dutch National Cyber Security Centre has a guideline for it. Organisations often put a small file security.txt on their website with the address for reports. Some give a reward: a bug bounty."],
      maker: ["Bij gecoördineerd melden spreek je een termijn af, vaak 60 tot 90 dagen, waarna het lek openbaar mag. Het Openbaar Ministerie weegt redelijke bedoelingen mee, maar alleen als je niet verder ging dan nodig om het lek te laten zien. Bewijs met zo weinig mogelijk: één regel gegevens, niet alles.", "With coordinated disclosure you agree a deadline, often 60 to 90 days, after which the hole may be made public. Dutch prosecutors weigh reasonable intentions, but only if you went no further than needed to show the hole. Prove it with as little as possible: one line of data, not everything."]
    },
    {
      kop: ["Een beloning voor een lek", "A reward for a flaw"],
      tekst: ["Veel organisaties zeggen vooraf: vind je een lek bij ons, meld het dan, dan doen we geen aangifte. Sommige betalen zelfs een beloning, afhankelijk van hoe ernstig het lek is. Zo zoeken duizenden mensen over de hele wereld mee naar zwakke plekken. Voor de organisatie is dat goedkoper dan wachten tot een aanvaller het lek vindt. Lees wel eerst precies wat er mag.", "Many organisations say in advance: if you find a flaw with us, report it, and we will not press charges. Some even pay a reward, depending on how serious the flaw is. That way thousands of people around the world help search for weak spots. For the organisation that is cheaper than waiting for an attacker to find the flaw. Do read exactly what is allowed first."],
      bouwer: ["De regels staan op de website van de organisatie: wat mag je testen, wat niet, en hoe meld je het. Wie zich aan die regels houdt, is beschermd. In Nederland hebben veel organisaties zo’n meldregeling, en de overheid heeft er zelf ook een. Wie een lek meldt bij een organisatie zonder regeling, kan ook terecht bij een landelijk meldpunt.", "The rules are on the organisation’s website: what you may test, what not, and how to report it. Whoever keeps to those rules is protected. In the Netherlands many organisations have such a reporting scheme, and the government has one itself too. Whoever reports a flaw to an organisation without a scheme can also go to a national reporting point."],
      maker: ["Coordinated vulnerability disclosure (CVD) legt scope, safe harbour en termijnen vast; een security.txt (RFC 9116) wijst het meldadres aan. Bug bounty-programma’s via platforms betalen per bevinding op basis van CVSS-ernst. Het NCSC hanteert zelf een CVD-beleid en bemiddelt bij meldingen; de NIS2-richtlijn vraagt lidstaten om een CVD-coördinator.", "Coordinated vulnerability disclosure (CVD) sets scope, safe harbour and time limits; a security.txt (RFC 9116) points to the reporting address. Bug bounty programmes via platforms pay per finding based on CVSS severity. The NCSC has its own CVD policy and mediates reports; the NIS2 directive asks member states for a CVD coordinator."]
    }
  ],
  proef: {
    w: "pentest",
    kop: ["Proefje: mag het of niet?", "Try it: allowed or not?"],
    tekst: ["Je bent beveiliger. Zeg bij elke situatie of het mag.", "You are a security tester. Say for each situation whether it is allowed."],
    opdracht: ["Zeg bij elke situatie of het mag.", "Say for each situation whether it is allowed."]
  },
  vragen: [
    {
      q: ["Wat maakt het verschil tussen een pentest en een inbraak?", "What makes the difference between a pentest and a break-in?"],
      opts: [
        ["Een getekende opdracht met afspraken vooraf", "A signed assignment with agreements beforehand"],
        ["De tester gebruikt betere programma’s", "The tester uses better programs"],
        ["Het gebeurt overdag en niet ’s nachts", "It happens during the day and not at night"],
        ["De tester maakt nooit een fout", "The tester never makes a mistake"]
      ],
      a: 0,
      why: ["Zonder toestemming is het strafbaar.", "Without permission it is a crime."]
    },
    {
      q: ["Je ziet per ongeluk dat een webwinkel klantgegevens laat zien. Wat doe je?", "You happen to see that a web shop shows customer data. What do you do?"],
      opts: [
        ["Melden bij de winkel en verder niets ophalen", "Report it to the shop and fetch nothing more"],
        ["Alles downloaden als bewijs voor de krant", "Download everything as proof for the newspaper"],
        ["Het online zetten zodat de winkel opschiet", "Put it online so the shop hurries up"],
        ["Verder zoeken naar meer lekken bij de winkel", "Keep looking for more holes at the shop"]
      ],
      a: 0,
      why: ["Melden, niet verder kijken dan nodig, en tijd geven.", "Report it, look no further than needed, and give time."]
    },
    {
      q: ["Wat staat er in de afspraken vooraf?", "What is in the agreements beforehand?"],
      opts: [
        ["Welke systemen getest mogen worden", "Which systems may be tested"],
        ["Op welke dagen er getest wordt", "On which days testing happens"],
        ["Wie de tester belt als er iets misgaat", "Who the tester calls if something goes wrong"],
        ["Welke klantgegevens de tester mag houden", "Which customer data the tester may keep"]
      ],
      a: [0, 1, 2],
      why: ["Echte klantgegevens neemt een tester niet mee.", "A tester takes no real customer data."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Bij een pentest valt een beveiliger systemen aan met toestemming, om lekken te vinden voordat een inbreker dat doet.", "In a pentest a security tester attacks systems with permission, to find holes before an intruder does."],
    ["Vooraf staat vast wat getest mag worden, wanneer en hoe ver; daarbuiten is het strafbaar.", "Beforehand it is fixed what may be tested, when and how far; outside that it is a crime."],
    ["Een lek zonder opdracht meld je bij de eigenaar, zonder verder te kijken dan nodig.", "A hole found without an assignment you report to the owner, without looking further than needed."]
  ]
});
