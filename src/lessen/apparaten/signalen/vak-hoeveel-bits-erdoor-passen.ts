import { les } from '../../les.ts';

export default les({
  slug: "app-vak-hoeveel-bits-erdoor-passen",
  titel: ["Hoeveel bits erdoor passen", "How many bits fit through"],
  doel: ["Reken uit hoe vaak je moet meten om niets te missen, en hoeveel bits er hooguit door een verbinding passen.", "Work out how often you must measure to miss nothing, and how many bits at most fit through a connection."],
  leer: ["Twee regels bepalen wat digitaal kan. De eerste: om een toon te vangen moet je minstens twee keer per trilling meten. De tweede, van Claude Shannon: door een strookje van een bepaalde breedte passen hooguit zoveel bits per seconde, afhankelijk van hoe sterk het signaal boven de ruis uitkomt. Geen slimmigheid komt daar overheen.", "Two rules decide what digital can do. The first: to catch a tone you must measure at least twice per vibration. The second, from Claude Shannon: through a strip of a certain width fit at most so many bits per second, depending on how far the signal rises above the noise. No cleverness gets past that."],
  kaarten: [
    {
      kop: ["Twee keer per trilling", "Twice per vibration"],
      tekst: ["Meet je een golf te weinig, dan mis je de bergen en dalen. Je hebt minstens twee metingen per trilling nodig. Daarom meet een cd 44 100 keer per seconde: dan vang je tonen tot 22 050, net boven wat je hoort. Meet je te weinig, dan krijg je geen gat maar een verkeerde toon, zoals een wiel in een film dat achteruit lijkt te draaien. Van spraak hoef je minder te vangen, dus een gewoon telefoongesprek komt met veel minder metingen toe.", "If you measure a wave too rarely, you miss the peaks and troughs. You need at least two measurements per vibration. That is why a CD measures 44,100 times per second: then you catch tones up to 22,050, just above what you hear. If you measure too little, you do not get a gap but a wrong tone, like a wheel in a film that seems to turn backwards. For speech you need to catch less, so an ordinary phone call gets by with far fewer measurements."],
      bouwer: ["Meet je te weinig, dan doet een hoge toon zich voor als een lagere. Dat is hetzelfde als een wiel in een film dat achteruit lijkt te draaien.", "If you measure too rarely, a high tone pretends to be a lower one. That is the same as a wheel in a film that seems to turn backwards."],
      maker: ["Dit heet de bemonsteringsstelling van Nyquist en Shannon. De helft van de meetsnelheid heet de nyquistfrequentie.", "This is called the sampling theorem of Nyquist and Shannon. Half the measuring rate is called the Nyquist frequency."]
    },
    {
      kop: ["Ruis zet de grens", "Noise sets the limit"],
      tekst: ["Als er geen ruis was, kon je in één meting oneindig veel bits stoppen: gewoon heel precieze getallen. Maar ruis maakt kleine verschillen onzichtbaar. Hoe sterker het signaal boven de ruis uitkomt, hoe meer niveaus je uit elkaar kunt houden. Op een stil plein kun je iemand laten fluisteren en toch elk woord verstaan; op een feest moet hij roepen en hou je het simpel. Zo doet je telefoon het ook.", "If there were no noise, you could fit infinitely many bits in one measurement: just very precise numbers. But noise makes small differences invisible. The further the signal rises above the noise, the more levels you can tell apart. On a quiet square someone can whisper and you still catch every word; at a party they have to shout and you keep it simple. Your phone does the same."],
      bouwer: ["De verhouding tussen het vermogen van het signaal en dat van de ruis heet de signaal-ruisverhouding. Je zegt hem vaak in decibel.", "The ratio between the power of the signal and that of the noise is called the signal-to-noise ratio. You often give it in decibels."],
      maker: ["Is het signaal even sterk als de ruis, dan kun je per meting nog net één bit overbrengen. Elke keer dat de verhouding twee keer zo groot wordt, komt er ongeveer één bit bij.", "If the signal is as strong as the noise, you can still just get one bit across per measurement. Every time the ratio becomes twice as big, about one bit is added."]
    },
    {
      kop: ["De formule van Shannon", "Shannon’s formula"],
      tekst: ["In 1948 schreef Claude Shannon op hoeveel bits er hooguit door een verbinding passen: de breedte van het strookje maal de logaritme met grondtal 2 van 1 plus de signaal-ruisverhouding. Een strookje van een miljoen breed met een signaal drie keer zo sterk als de ruis geeft 2 miljoen bits per seconde. Er zijn dus maar twee knoppen: meer breedte of een sterker signaal. En breedte helpt het meest.", "In 1948 Claude Shannon wrote down how many bits at most fit through a connection: the width of the strip times the base-2 logarithm of 1 plus the signal-to-noise ratio. A strip a million wide with a signal three times as strong as the noise gives 2 million bits per second. So there are only two knobs: more width or a stronger signal. And width helps the most."],
      bouwer: ["De logaritme met grondtal 2 zegt hoeveel keer je 2 met zichzelf moet vermenigvuldigen. Van 4 is dat 2, van 16 is dat 4.", "The base-2 logarithm says how many times you have to multiply 2 by itself. For 4 that is 2, for 16 it is 4."],
      maker: ["Een breder strookje helpt evenredig, een sterker signaal maar een beetje: twee keer de breedte is twee keer zoveel bits, maar twee keer het vermogen geeft maar één bit per meting erbij.", "A wider strip helps proportionally, a stronger signal only a little: twice the width is twice as many bits, but twice the power gives only one bit per measurement more."]
    },
    {
      kop: ["Dicht bij de grens", "Close to the limit"],
      tekst: ["Shannon zei wel hoeveel er kan, maar niet hoe. Het duurde vijftig jaar voordat slimme manieren om extra bits mee te sturen (foutcorrectie) zo dicht bij de grens kwamen. Nu halen 4G, 5G en wifi bijna wat Shannon voorspelde. Het is als een wereldrecord dat al vooraf is uitgerekend: je weet hoe snel het ooit kan, maar iemand moet het nog lopen. Wie nu sneller wil, moet dus meer ruimte of meer antennes gebruiken.", "Shannon said how much is possible, but not how. It took fifty years before clever ways of sending extra bits along (error correction) got that close to the limit. Now 4G, 5G and wifi almost reach what Shannon predicted. It is like a world record worked out in advance: you know how fast it could ever be, but someone still has to run it. So whoever wants to go faster now has to use more space or more antennas."],
      bouwer: ["Die extra bits heten foutcorrectie. Ze laten de ontvanger fouten vinden en herstellen, zonder dat de zender het opnieuw hoeft te sturen.", "Those extra bits are called error correction. They let the receiver find and repair errors, without the transmitter having to send again."],
      maker: ["Shannon gebruikte in hetzelfde stuk als eerste het woord bit in druk (zijn collega John Tukey had het bedacht), en bedacht de maat voor informatie: hoeveel bits je minstens nodig hebt om een bericht door te geven.", "In the same paper Shannon was the first to use the word bit in print (his colleague John Tukey had coined it), and he devised the measure of information: how many bits you need at least to pass on a message."]
    },
    {
      kop: ["Reken het na: hoeveel past er door wifi?", "Work it out: how much fits through wifi?"],
      tekst: ["Een wifikanaal is 20 miljoen trillingen per seconde breed. Is het signaal 1000 keer zo sterk als de ruis, dan is log₂(1 + 1000) bijna 10. 20 miljoen maal 10 is 200 miljoen bits per seconde. Sterker kan het niet, hoe slim je ook bent. Een breder kanaal of meer antennes geeft wel meer. Zit er een muur tussen, dan zakt het signaal en dus ook dat getal.", "A wifi channel is 20 million vibrations per second wide. If the signal is 1,000 times as strong as the noise, then log₂(1 + 1000) is almost 10. 20 million times 10 is 200 million bits per second. You cannot do better than that, however clever you are. A wider channel or more antennas does give more. If there is a wall in between, the signal drops, and so does that number."],
      bouwer: ["Ga je verder van de router, dan wordt het signaal zwakker en daalt de snelheid. Ruimte maken in de lucht helpt meer dan een sterker signaal: twee keer zo sterk geeft maar één bit per tik extra.", "If you move further from the router, the signal gets weaker and the speed drops. Making room in the air helps more than a stronger signal: twice as strong gives only one extra bit per tick."],
      maker: ["Met meerdere antennes zendt wifi verschillende stromen tegelijk door dezelfde lucht (MIMO). Met vier stromen vermenigvuldig je de grens van Shannon bijna met vier, als de kamer genoeg weerkaatsingen heeft om ze uit elkaar te houden.", "With several antennas wifi sends different streams through the same air at once (MIMO). With four streams you almost multiply Shannon’s limit by four, if the room has enough reflections to keep them apart."]
    },
    {
      kop: ["Meer antennes, meer wegen", "More antennas, more paths"],
      tekst: ["De formule van Shannon gaat over één weg door de lucht. Met meerdere antennes aan beide kanten heb je meerdere wegen tegelijk, doordat de golven elk anders door de kamer kaatsen. Elke weg kan apart bits dragen. Met vier antennes aan elke kant kan er in het beste geval bijna vier keer zoveel door hetzelfde kanaal. In een kale zaal zonder weerkaatsing werkt dit juist minder goed.", "Shannon’s formula is about one route through the air. With several antennas on both sides you have several routes at once, because the waves each bounce through the room differently. Every route can carry bits separately. With four antennas on each side, in the best case almost four times as much can go through the same channel. In a bare hall without reflections this actually works less well."],
      bouwer: ["Dat lukt alleen als de wegen echt verschillen. In een lege weide, waar de golven nergens tegen kaatsen, lijken alle wegen op elkaar en win je weinig. In een huis vol muren en meubels juist veel. Het aantal wegen wordt beperkt door de kant met de minste antennes: een telefoon met twee antennes haalt dus hooguit het dubbele.", "That only works if the paths really differ. In an empty meadow, where the waves bounce off nothing, all paths look alike and you gain little. In a house full of walls and furniture you gain a lot. The number of paths is limited by the side with the fewest antennas: so a phone with two antennas gets at most double."],
      maker: ["MIMO-capaciteit: C = Σ log2(1 + SNR · λi / N_t) over de eigenwaarden λi van H·Hᴴ, met hooguit min(N_t, N_r) termen. Bij hoge SNR en rijke scattering groeit C ruwweg lineair met min(N_t, N_r). Bij line-of-sight heeft H vrijwel maar één onafhankelijke richting en levert MIMO vooral beamforming-winst op.", "MIMO capacity: C = Σ log2(1 + SNR · λi / N_t) over the eigenvalues λi of H·Hᴴ, with at most min(N_t, N_r) terms. At high SNR and with rich scattering, C grows roughly linearly with min(N_t, N_r). With line of sight H has almost only one independent direction and MIMO mainly yields beamforming gain."]
    }
  ],
  proef: {
    w: "shannonRekenen",
    kop: ["Hoeveel bits passen erdoor?", "How many bits fit through?"],
    tekst: ["Het strookje is een miljoen breed. Het maximum is de breedte maal de logaritme met grondtal 2 van 1 plus de signaal-ruisverhouding. Kies het aantal miljoen bits per seconde.", "The strip is a million wide. The maximum is the width times the base-2 logarithm of 1 plus the signal-to-noise ratio. Choose the number of million bits per second."],
    opdracht: ["Reken alle drie de verbindingen goed uit.", "Work out all three connections correctly."]
  },
  vragen: [
    {
      q: ["Hoe vaak moet je minstens meten om een toon te vangen?", "How often must you measure at least to catch a tone?"],
      opts: [
        ["Twee keer per trilling", "Twice per vibration"],
        ["Eén keer per trilling", "Once per vibration"],
        ["Tien keer per seconde", "Ten times per second"],
        ["Eén keer per seconde", "Once per second"]
      ],
      a: 0,
      why: ["Anders lijkt een hoge toon een lage.", "Otherwise a high tone looks like a low one."]
    },
    {
      q: ["Waarom kun je niet oneindig veel bits in één meting stoppen?", "Why can you not fit infinitely many bits into one measurement?"],
      opts: [
        ["Ruis maakt kleine verschillen onzichtbaar", "Noise makes small differences invisible"],
        ["Er bestaat een grootste getal dat je kunt opschrijven", "There is a biggest number you can write down"],
        ["De draad is te dun voor zoveel bits", "The wire is too thin for so many bits"],
        ["Elke bit neemt ruimte in en de meting is vol", "Each bit takes up room and the measurement is full"]
      ],
      a: 0,
      why: ["Hoe sterker boven de ruis, hoe meer niveaus.", "The stronger above the noise, the more levels."]
    },
    {
      q: ["Wat helpt het meest voor meer bits per seconde?", "What helps most for more bits per second?"],
      opts: [
        ["Een breder strookje", "A wider strip"],
        ["Twee keer zoveel vermogen", "Twice as much power"],
        ["Een langere antenne", "A longer antenna"],
        ["Een snellere chip", "A faster chip"]
      ],
      a: 0,
      why: ["Breedte telt evenredig, vermogen maar een beetje.", "Width counts proportionally, power only a little."]
    }
  ],
  kern: [
    ["Meet minstens twee keer per trilling.", "Measure at least twice per vibration."],
    ["Ruis bepaalt hoeveel niveaus je uit elkaar houdt.", "Noise decides how many levels you can tell apart."],
    ["Hooguit breedte maal log2 van 1 plus de signaal-ruisverhouding.", "At most width times log2 of 1 plus the signal-to-noise ratio."]
  ]
});
