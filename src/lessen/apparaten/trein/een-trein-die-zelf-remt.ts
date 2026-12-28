import { les } from '../../les.ts';

export default les({
  slug: "app-een-trein-die-zelf-remt",
  titel: ["Een trein die zelf remt", "A train that brakes by itself"],
  doel: ["Ontdek hoe een trein ingrijpt als de machinist een sein mist, en waarom Europa naar één systeem wil.", "Discover how a train steps in when the driver misses a signal, and why Europe wants one system."],
  leer: ["Ook een goede machinist kan een sein missen. Daarom kijkt de trein mee. Het spoor stuurt een code naar de trein: zo hard mag je hier. Rijd je te hard en rem je niet, dan remt de trein zelf. Een nieuw Europees systeem rekent de hele remweg uit en laat de seinen in de cabine zien.", "Even a good driver can miss a signal. That is why the train watches too. The track sends a code to the train: this is how fast you may go here. If you go too fast and do not brake, the train brakes by itself. A new European system calculates the whole braking distance and shows the signals in the cab."],
  kaarten: [
    {
      kop: ["Een mistige ochtend in 1962", "A foggy morning in 1962"],
      tekst: ["Op 8 januari 1962 reed er bij Harmelen een trein door dichte mist. De machinist miste waarschijnlijk een geel sein. Toen hij het rode zag, was het te laat. Twee treinen botsten en 93 mensen kwamen om. Daarna kwam er automatische treinbeïnvloeding: een trein die zelf ingrijpt. Het is als iemand die naast je zit en aan de handrem trekt als jij het stoplicht niet ziet. Meestal merk je er niets van.", "On 8 January 1962 a train was running through thick fog near Harmelen in the Netherlands. The driver probably missed a yellow signal. By the time he saw the red one, it was too late. Two trains collided and 93 people died. After that came automatic train protection: a train that steps in by itself. It is like someone sitting next to you who pulls the handbrake if you do not see the traffic light. Most of the time you notice nothing."],
      bouwer: ["Er was niets stuk. Het sein werkte, het spoor werkte, en de machinist was geen slechte machinist. Mensen missen nu eenmaal soms iets. Een systeem is pas veilig als één gemist lichtje niet meteen een ramp is. Dat idee zie je overal terug: in vliegtuigen, ziekenhuizen en fabrieken.", "Nothing was broken. The signal worked, the track worked, and the driver was not a bad driver. People simply miss something now and then. A system is only safe if one missed light is not immediately a disaster. You see that idea everywhere: in aircraft, hospitals and factories."],
      maker: ["Reken mee: 1.000 seinen per dag, en één fout op de 100.000 keer kijken. Dat is voor één mens heel goed, maar met 2.000 machinisten zijn het 20 gemiste seinen per dag. Zet er een techniek naast die 99,9 procent daarvan opvangt, en het wordt er één per 50 dagen. Twee onafhankelijke lagen vermenigvuldigen hun kansen.", "Work it out: 1,000 signals per day, and one error per 100,000 looks. That is very good for one person, but with 2,000 drivers it is 20 missed signals per day. Put a technology beside it that catches 99.9 percent of those, and it becomes one per 50 days. Two independent layers multiply their chances."]
    },
    {
      kop: ["Het spoor praat met de trein", "The track talks to the train"],
      tekst: ["Het spoor stuurt een stroompje door de rails dat heel snel aan en uit gaat, in een vast ritme. Voorop de trein hangen spoelen die dat ritme voelen. Elk ritme betekent een snelheid. Rijd je harder, dan klinkt er een bel. Rem je dan niet snel, dan doet de trein het zelf. De machinist hoort het dus eerst zelf en krijgt een paar tellen om te reageren. Alleen als dat niet gebeurt, neemt de trein het over.", "The track sends a current through the rails that switches on and off very quickly, in a fixed rhythm. At the front of the train hang coils that feel that rhythm. Each rhythm means a speed. If you go faster, a bell rings. If you then do not brake quickly, the train does it by itself. So the driver hears it first and gets a few seconds to react. Only if that does not happen does the train take over."],
      bouwer: ["Dit heet automatische treinbeïnvloeding (ATB). De snelheden zijn 40, 60, 80, 130 en 140 kilometer per uur. Komt er geen code binnen, dan denkt de trein aan het veiligste: hooguit 40. De machinist blijft zelf rijden; het systeem kijkt alleen mee over de schouder.", "This is called automatic train protection (ATB in Dutch). The speeds are 40, 60, 80, 130 and 140 kilometres per hour. If no code comes in, the train assumes the safest: at most 40. The driver keeps driving; the system only looks over their shoulder."],
      maker: ["Het signaal is een wisselstroom van 75 hertz die 75 tot 270 keer per minuut wordt onderbroken; elk ritme hoort bij een snelheid. Een spoel vangt via inductie een paar millivolt op. De zwakke plek: het systeem kijkt óf je remt, niet of je hard genoeg remt, en onder 40 kilometer per uur grijpt het niet in, ook niet bij rood.", "The signal is an alternating current of 75 hertz that is interrupted 75 to 270 times per minute; each rhythm belongs to a speed. A coil picks up a few millivolts by induction. The weak spot: the system checks whether you brake, not whether you brake hard enough, and below 40 kilometres per hour it does not step in, not even at red."]
    },
    {
      kop: ["Bakens vlak voor rood", "Beacons just before red"],
      tekst: ["Het oude systeem had een gat. Reed je langzamer dan 40, dan greep het niet in. Maar ook met 35 kun je door rood rijden. Daarom liggen er nu bij veel seinen kastjes tussen de rails. Die vertellen de trein: het is nog zo ver tot rood. Gaat het niet lukken, dan volgt een noodstop. Zo’n systeem maak je dus nooit in één keer af: na elk ongeluk kijkt men welk gat er nog zat.", "The old system had a gap. If you went slower than 40, it did not step in. But even at 35 you can run a red signal. So now at many signals there are boxes between the rails. They tell the train: this is how far it still is to red. If you are not going to make it, an emergency stop follows. So such a system is never finished in one go: after every accident people look at which gap was left."],
      bouwer: ["Zo’n kastje heet een baken. Er liggen er drie: op 120, 30 en 3 meter voor het sein. Bij elk baken vergelijkt de trein zijn snelheid met wat daar nog mag. Deze verbetering (ATB-Vv) kwam vooral bij seinen waar een vergissing het gevaarlijkst is.", "Such a box is called a beacon. There are three: at 120, 30 and 3 metres before the signal. At each beacon the train compares its speed with what is still allowed there. This improvement (ATB-Vv) came mainly at signals where a mistake is most dangerous."],
      maker: ["Welke snelheid mag nog? v = √(2 × a × s). Met een noodrem van 1 meter per seconde in het kwadraat is dat op 120 meter 15,5 meter per seconde (56 kilometer per uur), op 30 meter 28 en op 3 meter nog geen 9. Zwijgt een baken door een defect, dan merkt de trein dat niet: dit deel is dus niet fail-safe.", "What speed is still allowed? v = √(2 × a × s). With an emergency brake of 1 metre per second squared, that is 15.5 metres per second (56 kilometres per hour) at 120 metres, 28 at 30 metres and just under 9 at 3 metres. If a beacon is silent because of a fault, the train does not notice: so this part is not fail-safe."]
    },
    {
      kop: ["Een remweg op je scherm", "A braking distance on your screen"],
      tekst: ["Elk land bedacht zijn eigen systeem. Een trein van Amsterdam naar Parijs moet er dus meerdere aan boord hebben. Daarom komt er één Europees systeem. De machinist ziet op een scherm hoe ver hij mag en hoe hard. De trein weet hoe zwaar hij is en rekent zelf uit wanneer hij moet remmen. Is het spoor nat of gaat het naar beneden, dan begint hij eerder.", "Every country came up with its own system. So a train from Amsterdam to Paris must have several on board. That is why one European system is coming. On a screen the driver sees how far they may go and how fast. The train knows how heavy it is and works out by itself when it must brake. If the track is wet or goes downhill, it starts earlier."],
      bouwer: ["Het heet ERTMS, het Europese systeem voor veilige treinen. Tussen de rails liggen bakens (balises) die de trein vertellen waar hij is. Via radio komt de toestemming om verder te rijden. Op de hogesnelheidslijn en de Betuweroute werkt het al. In de rest van Nederland komt het stap voor stap, en een einddatum is er nog niet.", "It is called ERTMS, the European rail traffic management system. Between the rails lie beacons (balises) that tell the train where it is. Permission to go on arrives by radio. On the high-speed line and the freight line to Germany it already works. In the rest of the Netherlands it is coming step by step, and there is no end date yet."],
      maker: ["De trein bewaakt voortdurend een kromme: v(s) = √(2 × a × s), met a voor zijn eigen gewicht, helling en remmen. Eerst waarschuwt hij, dan remt hij. Tussen twee balises telt hij wielomwentelingen; een slippend wiel geeft een fout van een paar procent, dus rekent hij met de ongunstigste plek. Bij het volgende baken staat de fout weer op nul.", "The train constantly guards a curve: v(s) = √(2 × a × s), with a for its own weight, slope and brakes. First it warns, then it brakes. Between two balises it counts wheel turns; a slipping wheel gives an error of a few percent, so it assumes the least favourable position. At the next beacon the error is back to zero."]
    },
    {
      kop: ["Zonder machinist?", "Without a driver?"],
      tekst: ["Sommige metro’s rijden al helemaal zonder machinist. Dat kan, omdat de tunnel afgesloten is en er deuren op het perron staan. Op een gewoon spoor kan er een boom liggen, of iemand oversteken. Dan heb je ogen nodig die snappen wat ze zien. Daarom zit er voorlopig een mens voorin. Wel nemen computers steeds meer over, zoals precies op tijd remmen en optrekken.", "Some metros already run entirely without a driver. That is possible because the tunnel is closed off and there are doors on the platform. On an ordinary track a tree may be lying there, or someone may cross. Then you need eyes that understand what they see. So for now there is a person at the front. Computers do take over more and more, such as braking and pulling away exactly on time."],
      bouwer: ["Er zijn stappen tussenin. De computer trekt op en remt, en de mens let op en sluit de deuren. Dat rijdt vaak zuiniger, want de computer weet precies wanneer hij kan uitrollen. NS werkt aan een advies op het scherm: nu uitrollen, dan ben je op tijd en spaar je stroom.", "There are steps in between. The computer pulls away and brakes, and the person watches and closes the doors. That often saves energy, because the computer knows exactly when it can coast. The Dutch railway company NS is working on advice on the screen: coast now, and you will be on time and save power."],
      maker: ["De schaal voor automatisch rijden (GoA) loopt van GoA 1 (de mens rijdt, het systeem bewaakt) tot GoA 4 (niemand aan boord nodig). Tussen 2 en 3 zit de grote sprong: wie ziet het obstakel? Bij 38,9 meter per seconde en 945 meter remweg moet een camera een mens op bijna een kilometer herkennen, ook in mist. Dat lukt nog niet betrouwbaar.", "The scale of automation (GoA) runs from GoA 1 (the person drives, the system guards) to GoA 4 (nobody needed on board). The big leap is between 2 and 3: who sees the obstacle? At 38.9 metres per second and a braking distance of 945 metres, a camera must recognise a person almost a kilometre away, even in fog. That does not work reliably yet."]
    }
  ],
  proef: {
    w: "app-een-trein-die-zelf-remt-p",
    kop: ["Proefje: grijpt de trein in?", "Try it: does the train step in?"],
    tekst: ["Je rijdt met een trein die meekijkt. Lees wat er gebeurt.", "You drive a train that watches along. Read what happens."],
    opdracht: ["Kies of de trein zelf remt.", "Choose whether the train brakes by itself."]
  },
  vragen: [
    {
      q: ["Waarom kijkt de trein mee, ook al is de machinist goed opgeleid?", "Why does the train watch along, even though the driver is well trained?"],
      opts: [
        ["Iedereen mist wel eens een sein", "Everyone misses a signal now and then"],
        ["De machinist mag zelf niet meer remmen", "The driver may no longer brake"],
        ["Een computer rijdt altijd veel sneller", "A computer always drives much faster"],
        ["Zo hoeven er langs het spoor geen seinen te staan", "That way no signals are needed beside the track"]
      ],
      a: 0,
      why: ["Een tweede laag vangt de fout van de eerste op. Dat is veiliger dan van één laag eisen dat hij nooit faalt.", "A second layer catches the mistake of the first. That is safer than demanding that one layer never fails."]
    },
    {
      q: ["Waarom wil Europa één systeem voor alle treinen?", "Why does Europe want one system for all trains?"],
      opts: [
        ["Dan kan een trein zo de grens over", "Then a train can simply cross the border"],
        ["Dan zien alle stations er hetzelfde uit", "Then all stations look the same"],
        ["Dan hoeven treinen nooit meer te remmen", "Then trains never have to brake again"],
        ["Dan passen er meer mensen in een wagon", "Then more people fit in a carriage"]
      ],
      a: 0,
      why: ["Nu moet een trein die door drie landen rijdt, soms drie systemen aan boord hebben.", "Now a train that runs through three countries sometimes needs three systems on board."]
    },
    {
      q: ["Welke twee dingen moet een trein weten om zijn remweg uit te rekenen?", "Which two things must a train know to work out its braking distance?"],
      opts: [
        ["Hoe hard hij rijdt", "How fast it is going"],
        ["Hoe goed zijn remmen werken", "How well its brakes work"],
        ["Hoe laat het precies is", "Exactly what time it is"],
        ["Hoeveel stations er nog komen", "How many stations are still to come"]
      ],
      a: [0, 1],
      why: ["Twee keer zo snel geeft vier keer zo’n lange remweg. Ook gewicht en helling tellen mee.", "Twice as fast gives a braking distance four times as long. Weight and slope count too."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een trein remt zelf als de machinist te hard rijdt en niets doet.", "A train brakes by itself if the driver goes too fast and does nothing."],
    ["Het spoor geeft de snelheid door met een ritme, bakens of radio.", "The track passes on the speed with a rhythm, beacons or radio."],
    ["Twee lagen zijn veiliger dan één die nooit mag falen.", "Two layers are safer than one that may never fail."]
  ]
});
