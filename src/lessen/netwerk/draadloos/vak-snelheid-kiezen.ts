import { les } from '../../les';

export default les({
  slug: "net-vak-snelheid-kiezen",
  titel: ["Hoe snel het kan", "How fast it can go"],
  doel: ["Ontdek hoe een wifi-verbinding uit de signaal-ruisverhouding afleidt hoeveel bits ze per keer kan sturen.", "Discover how a wifi connection works out from the signal-to-noise ratio how many bits it can send at a time."],
  leer: ["Hoe beter het signaal boven de ruis uitkomt, hoe fijner het rooster van punten dat de verbinding kan gebruiken, en hoe meer bits per keer. Verder weg kiest je laptop vanzelf een grover rooster, en dus een lagere snelheid.", "The better the signal stands out above the noise, the finer the grid of points the connection can use, and the more bits at a time. Further away your laptop automatically picks a coarser grid, and so a lower speed."],
  kaarten: [
    {
      kop: ["Punten in een rooster", "Points in a grid"],
      tekst: ["Wifi stuurt bits niet één voor één. Het verandert steeds tegelijk hoe sterk de golf is en wanneer de toppen komen. Elke combinatie is een punt in een rooster, en elk punt staat voor een getal. Met 16 punten kies je uit 16 getallen: dat zijn 4 bits per keer. Met 256 punten zijn het er 8, met 1024 punten 10. Meer punten betekent dus sneller, zonder dat de golf zelf sneller gaat.", "Wifi does not send bits one by one. It keeps changing how strong the wave is and when the peaks come, both at once. Each combination is a point in a grid, and each point stands for a number. With 16 points you choose from 16 numbers: that is 4 bits at a time. With 256 points it is 8, with 1024 points 10. So more points means faster, without the wave itself going faster."],
      bouwer: ["Dit heet QAM. Het aantal bits is hoe vaak je 2 moet vermenigvuldigen om het aantal punten te krijgen: 16 = 2⁴, dus 4 bits. De grofste roosters hebben 2 punten (1 bit) en 4 punten (2 bits). Wifi 6 gaat tot 1024 punten, wifi 7 tot 4096: 12 bits per keer.", "This is called QAM. The number of bits is how often you have to multiply 2 to get the number of points: 16 = 2⁴, so 4 bits. The coarsest grids have 2 points (1 bit) and 4 points (2 bits). Wifi 6 goes up to 1024 points, wifi 7 up to 4096: 12 bits at a time."],
      maker: ["QAM gebruikt twee golven van dezelfde frequentie, een kwart trilling verschoven (I en Q). De sterkte van elk is één as van het rooster. Het rooster heet de constellatie; 256-QAM is 16 × 16 punten.", "QAM uses two waves of the same frequency, shifted by a quarter cycle (I and Q). The strength of each is one axis of the grid. The grid is called the constellation; 256-QAM is 16 × 16 points."]
    },
    {
      kop: ["Ruis schuift de punten", "Noise shifts the points"],
      tekst: ["Onderweg komt er ruis bij, en dan komt een punt net naast zijn plek aan. Zolang het dichter bij zijn eigen plek ligt dan bij een buurpunt, raadt de ontvanger het goed. In een fijn rooster liggen de punten dicht op elkaar, dus is een klein beetje ruis al te veel. Een fijner rooster vraagt dus een schoner signaal. Je router kiest daarom steeds zelf het rooster dat op dat moment past.", "Along the way noise is added, and then a point arrives just next to its place. As long as it is closer to its own place than to a neighbouring point, the receiver guesses it right. In a fine grid the points lie close together, so even a little noise is too much. A finer grid therefore needs a cleaner signal. That is why your router keeps choosing the grid that fits at that moment."],
      bouwer: ["Elke stap naar een rooster met vier keer zoveel punten geeft 2 bits erbij en vraagt zo’n 6 dB meer signaal-ruisverhouding. Een vuistregel: 2 punten vanaf 5 dB, 4 vanaf 10, 16 vanaf 16, 64 vanaf 22, 256 vanaf 29 en 1024 vanaf 35 dB.", "Every step to a grid with four times as many points gives 2 more bits and needs about 6 dB more signal-to-noise ratio. A rule of thumb: 2 points from 5 dB, 4 from 10, 16 from 16, 64 from 22, 256 from 29 and 1024 from 35 dB."],
      maker: ["Die drempels hangen ook af van hoeveel reservebits er meegaan en van de chip; fabrikanten noemen ze de gevoeligheid per snelheid. Voor 4096-QAM is ruim 40 dB nodig, dus werkt het vrijwel alleen op een paar meter in dezelfde kamer.", "Those thresholds also depend on how many spare bits go along and on the chip; manufacturers call them the sensitivity per speed. 4096-QAM needs well over 40 dB, so it only really works a few metres away in the same room."]
    },
    {
      kop: ["Reservebits tegen fouten", "Spare bits against errors"],
      tekst: ["Niet alle bits zijn gegevens. Wifi stuurt er slim gekozen extra bits bij, zodat de ontvanger een paar fouten zelf kan herstellen. Bij een slecht signaal gaat de helft van de bits op aan reserve, bij een goed signaal maar een zesde. Zo hoeft niet elk foutje meteen opnieuw. Het is als je achternaam spellen aan de telefoon: je zegt meer dan strikt nodig is, en juist daardoor komt hij goed over.", "Not all bits are data. Wifi sends cleverly chosen extra bits along, so the receiver can repair a few errors itself. With a poor signal half of the bits go to spares, with a good signal only a sixth. That way not every little error has to be sent again. It is like spelling your surname on the phone: you say more than strictly needed, and that is exactly why it comes across right."],
      bouwer: ["Dit heet foutcorrectie (FEC). Het deel echte gegevens heet de coderate: 1/2, 2/3, 3/4 of 5/6. Moderne wifi gebruikt LDPC-codes, die dicht bij de grens komen van wat er theoretisch kan.", "This is called forward error correction (FEC). The share of real data is called the code rate: 1/2, 2/3, 3/4 or 5/6. Modern wifi uses LDPC codes, which come close to the limit of what is theoretically possible."],
      maker: ["Rooster en coderate samen heten het MCS-nummer. Bij wifi 6 is MCS 0 het grofste (2 punten, rate 1/2) en MCS 11 het fijnste (1024 punten, rate 5/6). Een wifi-app op je laptop laat vaak zien welk MCS-nummer er nu gebruikt wordt.", "Grid and code rate together are called the MCS number. With wifi 6 MCS 0 is the coarsest (2 points, rate 1/2) and MCS 11 the finest (1024 points, rate 5/6). A wifi app on your laptop often shows which MCS number is being used right now."]
    },
    {
      kop: ["Van punten naar megabits", "From points to megabits"],
      tekst: ["Wifi zendt niet op één golf, maar op honderden smalle golfjes naast elkaar, elk met een eigen punt. Op een kanaal van 20 megahertz zijn dat er bij wifi 6 in totaal 234 die gegevens dragen, elk zo’n 73 500 keer per seconde. Met 10 bits per punt, waarvan 5/6 echte gegevens, haal je ruim 143 megabit per seconde. Zo kun je het getal op de doos van een router dus gewoon narekenen.", "Wifi does not send on one wave, but on hundreds of narrow little waves side by side, each with its own point. On a 20 megahertz channel wifi 6 has 234 that carry data, each about 73,500 times per second. With 10 bits per point, of which 5/6 are real data, you get just over 143 megabits per second. So you can simply check the number on a router’s box yourself."],
      heel: ['bouwer'], bouwer: ["Die golfjes heten subdraaggolven (OFDM). Snelheid = aantal golfjes × bits per punt × coderate × punten per seconde: 234 × 10 × 5/6 × 73 500 ≈ 143 megabit per seconde. Een kanaal van 80 megahertz heeft 980 golfjes en haalt zo 600 megabit per seconde.", "Those little waves are called subcarriers (OFDM). Speed = number of subcarriers × bits per point × code rate × points per second: 234 × 10 × 5/6 × 73,500 ≈ 143 megabits per second. An 80 megahertz channel has 980 subcarriers and so reaches 600 megabits per second."],
      maker: ["Eén punt duurt 12,8 microseconden plus een korte pauze tegen weerkaatsingen van 0,8 microseconden: 13,6 in totaal. Met twee antennes aan beide kanten gaan er twee stromen tegelijk (MIMO), dus 1200 megabit per seconde. Wat je echt haalt is een stuk minder, door wachten, bevestigingen en kopjes.", "One point lasts 12.8 microseconds plus a short pause against reflections of 0.8 microseconds: 13.6 in total. With two antennas on both sides two streams go at once (MIMO), so 1200 megabits per second. What you really get is quite a bit less, because of waiting, confirmations and headers."]
    },
    {
      kop: ["Je laptop kiest steeds opnieuw", "Your laptop keeps choosing again"],
      tekst: ["De verbinding probeert steeds wat het snelste is dat nog goed gaat. Komen de bevestigingen netjes terug, dan probeert ze een fijner rooster. Gaan er pakketjes mis, dan kiest ze een grover rooster. Loop je weg van de router, dan zie je de snelheid stap voor stap zakken. Een trage laptop houdt ook anderen op: hij bezet de lucht langer voor dezelfde gegevens.", "The connection keeps trying the fastest thing that still goes well. If the confirmations come back neatly, it tries a finer grid. If packets go wrong, it picks a coarser grid. If you walk away from the router, you see the speed drop step by step. A slow laptop also holds others up: it occupies the air longer for the same data."],
      bouwer: ["Dit heet snelheidsaanpassing (rate adaptation). Linux gebruikt bijvoorbeeld Minstrel: dat probeert af en toe een andere snelheid uit en onthoudt welke het meeste echt overbrengt, niet welke het snelste klinkt.", "This is called rate adaptation. Linux, for example, uses Minstrel: it tries a different speed now and then and remembers which one actually gets the most across, not which one sounds fastest."],
      maker: ["Een apparaat op 6 megabit per seconde bezet de lucht ruim twintig keer zo lang als een apparaat op 143 voor hetzelfde pakketje. Routers verdelen daarom de zendtijd eerlijk (airtime fairness) in plaats van het aantal pakketjes. Een oud apparaat op 2,4 GHz kan zo een heel netwerk vertragen.", "A device at 6 megabits per second occupies the air over twenty times as long as a device at 143 for the same packet. That is why routers share out the sending time fairly (airtime fairness) instead of the number of packets. An old device at 2.4 GHz can slow down a whole network that way."]
    },
    {
      kop: ["Waarom 1200 nooit 1200 is", "Why 1200 is never 1200"],
      tekst: ["Op de doos van een router staat bijvoorbeeld 1200 megabit per seconde. Dat haal je nooit. Dat getal is de snelheid van het zenden zelf, op de best denkbare plek. Maar een deel van de tijd gaat op aan wachten op je beurt, aan bevestigingen en aan kopjes met adressen. Daar gaan geen gegevens over. Reken op ongeveer de helft, en je wordt zelden teleurgesteld.", "The box of a router says, for example, 1200 megabits per second. You never get that. That number is the speed of the transmission itself, at the best possible spot. But part of the time goes on waiting for your turn, on acknowledgements and on headers with addresses. No data goes over during that. Count on about half, and you will rarely be disappointed."],
      bouwer: ["In de praktijk blijft er vaak ongeveer zestig procent van over, dichtbij en zonder buren. Delen meerdere apparaten het kanaal, dan krijgt elk een stuk daarvan. En op de doos tellen ze vaak alle banden bij elkaar op, terwijl je laptop er maar één tegelijk gebruikt. Meet dus liever zelf met een test in de kamer waar je zit.", "In practice often about sixty percent remains, close by and without neighbours. If several devices share the channel, each gets a part of that. And the box often adds all bands together, while your laptop uses only one at a time. So better measure yourself with a test in the room where you are."],
      maker: ["Het getal op de doos is de PHY-rate (fysieke snelheid) bij de hoogste MCS, maximale kanaalbreedte en alle ruimtelijke stromen. MAC-overhead (wachttijden DIFS en backoff, preambule, kopregels, block ack) en TCP-overhead brengen de nuttige doorvoer (goodput) vaak terug tot 50 à 70 procent. AX3000 telt banden op.", "The number on the box is the PHY rate (physical rate) at the highest MCS, maximum channel width and all spatial streams. MAC overhead (DIFS waits and backoff, preamble, headers, block ack) and TCP overhead often bring useful throughput (goodput) down to 50 to 70 percent. AX3000 adds bands together."]
    }
  ],
  proef: {
    w: "snelheid",
    kop: ["Proefje: hoeveel bits per punt?", "Try it: how many bits per point?"],
    tekst: ["Je krijgt het signaal en de ruis in dBm. Trek ze van elkaar af en kies hoeveel bits per punt de verbinding aankan. Vanaf 5 dB 1 bit, vanaf 10 dB 2, 16 dB 4, 22 dB 6, 29 dB 8 en 35 dB 10 bits.", "You get the signal and the noise in dBm. Subtract them and choose how many bits per point the connection can handle. From 5 dB 1 bit, from 10 dB 2, 16 dB 4, 22 dB 6, 29 dB 8 and 35 dB 10 bits."],
    opdracht: ["Kies bij alle vier de plekken het goede aantal bits.", "Choose the right number of bits at all four places."]
  },
  vragen: [
    {
      q: ["Een rooster heeft 256 punten. Hoeveel bits draagt één punt?", "A grid has 256 points. How many bits does one point carry?"],
      opts: [
        ["8", "8"],
        ["256", "256"],
        ["16", "16"],
        ["4", "4"]
      ],
      a: 0,
      why: ["256 = 2⁸, dus kies je met één punt uit 8 bits.", "256 = 2⁸, so one point chooses 8 bits."]
    },
    {
      q: ["Het signaal is −65 dBm en de ruis −95 dBm. Wat is de signaal-ruisverhouding?", "The signal is −65 dBm and the noise −95 dBm. What is the signal-to-noise ratio?"],
      opts: [
        ["30 dB", "30 dB"],
        ["−160 dB", "−160 dB"],
        ["65 dB", "65 dB"],
        ["95 dB", "95 dB"]
      ],
      a: 0,
      why: ["−65 − (−95) = 30: het signaal is 30 dB sterker dan de ruis.", "−65 − (−95) = 30: the signal is 30 dB stronger than the noise."]
    },
    {
      q: ["Waarom wordt wifi trager als je verder van de router zit?", "Why does wifi get slower when you sit further from the router?"],
      opts: [
        ["Minder boven de ruis, dus een grover rooster", "Less above the noise, so a coarser grid"],
        ["De router zet je met opzet trager om anderen voor te laten", "The router slows you down on purpose to let others go first"],
        ["Radiogolven reizen langzamer naarmate ze verder komen", "Radio waves travel slower the further they get"],
        ["De bits worden onderweg kleiner en vallen uit elkaar", "The bits get smaller along the way and fall apart"]
      ],
      a: 0,
      why: ["Minder bits per punt betekent minder megabits per seconde.", "Fewer bits per point means fewer megabits per second."]
    },
    {
      q: ["Waarom houdt een trage laptop ook de andere apparaten op?", "Why does a slow laptop also hold up the other devices?"],
      opts: [
        ["Hij bezet de lucht langer voor dezelfde gegevens", "It occupies the air longer for the same data"],
        ["Hij steelt stiekem hun wachtwoord van het netwerk", "It secretly steals their password from the network"],
        ["Hij zet hun wifi uit zodra hij zelf iets stuurt", "It switches off their wifi as soon as it sends something"],
        ["Hij zendt op een ander kanaal en stoort zo alles", "It sends on another channel and so disturbs everything"]
      ],
      a: 0,
      why: ["Iedereen op het kanaal zendt om de beurt, dus tijd van de één is wachttijd voor de ander.", "Everyone on the channel takes turns, so one device’s time is waiting time for the other."]
    }
  ],
  kern: [
    ["Elk punt in het rooster draagt een paar bits: 16 punten zijn 4 bits, 1024 punten 10 bits.", "Every point in the grid carries a few bits: 16 points are 4 bits, 1024 points 10 bits."],
    ["Een fijner rooster vraagt een betere signaal-ruisverhouding, zo’n 6 dB per stap.", "A finer grid needs a better signal-to-noise ratio, about 6 dB per step."],
    ["Verder weg kiest de verbinding vanzelf een grover rooster, en dus een lagere snelheid.", "Further away the connection automatically picks a coarser grid, and so a lower speed."]
  ]
});
