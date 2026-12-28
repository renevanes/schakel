import { les } from '../../les.ts';

export default les({
  slug: "vak-chips-die-met-elkaar-praten",
  titel: ["Hoe chips met elkaar praten", "How chips talk to each other"],
  doel: ["Begrijp hoe chips bits na elkaar over een paar draden sturen, en reken uit hoe snel dat gaat.", "Understand how chips send bits one after another over a few wires, and work out how fast that goes."],
  leer: ["Chips sturen bits na elkaar volgens afspraken: UART met start- en stopbit, I2C met adressen op twee draden en SPI met een klok en een kiesdraad.", "Chips send bits one after another by agreement: UART with start and stop bit, I2C with addresses on two wires and SPI with a clock and a select wire."],
  kaarten: [
    {
      kop: ["Bits na elkaar over één draad", "Bits one after another over one wire"],
      tekst: ["Je computer stuurt een byte over acht draden tegelijk. Tussen chips op een printplaat of naar een ander apparaat is dat te veel draad. Daarom sturen ze de bits na elkaar over één draad, net als bij het berichtje over de draad. Zender en ontvanger moeten wel afspreken hoe snel en in welke volgorde. Een snelle draad na elkaar haalt trouwens vaak meer dan acht trage naast elkaar, omdat die acht precies gelijk moeten blijven lopen.", "Your computer sends a byte over eight wires at once. Between chips on a board or to another device that is too much wire. That is why they send the bits one after another over one wire, just like with the message over the wire. Sender and receiver do have to agree how fast and in which order. One fast wire in sequence, by the way, often achieves more than eight slow ones side by side, because those eight have to stay exactly in step."],
      bouwer: ["Acht draden tegelijk heet parallel, na elkaar heet serieel. Zo’n vaste afspraak heet een protocol. Serieel lijkt trager, maar bij hoge snelheden lopen parallelle draden uit de pas, en met één draad kun je juist veel sneller tikken.", "Eight wires at once is called parallel, one after another is called serial. Such a fixed agreement is called a protocol. Serial seems slower, but at high speeds parallel wires get out of step, and with one wire you can tick much faster."],
      maker: ["Bij parallelle bussen moet elk bit binnen hetzelfde klokvenster aankomen; verschil in looptijd (skew) beperkt de snelheid. Moderne verbindingen zoals PCIe gebruiken daarom seriële banen van vele gigabits per seconde, met de klok verwerkt in het signaal zelf.", "With parallel buses every bit must arrive within the same clock window; difference in travel time (skew) limits the speed. Modern links like PCIe therefore use serial lanes of many gigabits per second, with the clock built into the signal itself."]
    },
    {
      kop: ["Een startbit en een stopbit", "A start bit and a stop bit"],
      tekst: ["Zonder klokdraad moet de ontvanger weten wanneer een byte begint. Daarom is de draad in rust 1. Een 0 betekent: let op, nu komt er iets. Dan volgen acht bits, de kleinste eerst, en een 1 als slot. De letter S is 83, in bits 01010011, en gaat over de draad als 0, 1 1 0 0 1 0 1 0, 1. Samen zijn dat tien tikken voor acht bits, dus een vijfde gaat op aan het begin en het eind. Dat is de prijs voor een draad minder.", "Without a clock wire the receiver must know when a byte starts. That is why the wire is 1 at rest. A 0 means: watch out, something is coming. Then eight bits follow, the smallest first, and a 1 to close. The letter S is 83, in bits 01010011, and goes over the wire as 0, 1 1 0 0 1 0 1 0, 1. Together that is ten ticks for eight bits, so a fifth goes on the start and the end. That is the price for one wire less."],
      bouwer: ["Dit heet UART (universal asynchronous receiver-transmitter). Beide kanten stellen dezelfde snelheid in, bijvoorbeeld 9600 bits per seconde (baud). Elke byte kost 10 bits, dus gaan er 960 bytes per seconde over. Zender en ontvanger hebben elk een eigen klok.", "This is called UART (universal asynchronous receiver-transmitter). Both sides set the same speed, for example 9600 bits per second (baud). Every byte costs 10 bits, so 960 bytes per second go across. Sender and receiver each have their own clock."],
      maker: ["De ontvanger start bij de dalende flank van het startbit een teller op 16 keer de baudsnelheid en bemonstert elk bit in het midden. De klokken mogen zo samen ongeveer 4 procent verschillen voordat het laatste bit verkeerd valt. Een stopbit dat 0 is, meldt de ontvanger als framefout.", "The receiver starts a counter at 16 times the baud rate on the falling edge of the start bit and samples every bit in the middle. The clocks may differ by about 4 percent together before the last bit falls wrong. A stop bit that is 0 is reported by the receiver as a framing error."]
    },
    {
      kop: ["Twee draden, veel chips", "Two wires, many chips"],
      tekst: ["Met twee draden praat één baas met wel honderd chips. De ene draad tikt de maat, de andere draagt de bits. Elke chip heeft een eigen adres, zoals een huisnummer. De baas noemt eerst het adres, en alleen die chip luistert verder en zegt na elke byte: ontvangen. Deze manier heet I2C. Ideaal voor een thermometer, een klokje en een schermpje samen op twee pootjes. Snel is hij niet: hebben twee chips hetzelfde adres, of is de draad lang, dan loopt het spaak.", "With two wires one boss talks to as many as a hundred chips. One wire beats the time, the other carries the bits. Every chip has its own address, like a house number. The boss names the address first, and only that chip keeps listening and says after every byte: received. This way is called I2C. Ideal for a thermometer, a clock and a small display together on two legs. Fast it is not: if two chips have the same address, or the wire is long, it goes wrong."],
      bouwer: ["Dit is I2C (inter-integrated circuit) met de draden SDA (data) en SCL (klok). Adressen zijn 7 bits, dus 128 mogelijkheden. Na elke byte trekt de ontvanger de datadraad laag als bevestiging (ACK). Gangbare snelheden zijn 100 en 400 kilobit per seconde.", "This is I2C (inter-integrated circuit) with the wires SDA (data) and SCL (clock). Addresses are 7 bits, so 128 possibilities. After every byte the receiver pulls the data wire low as acknowledgement (ACK). Common speeds are 100 and 400 kilobits per second."],
      maker: ["Chips trekken de lijnen alleen naar de min (open drain); stroomremmen van bijvoorbeeld 4,7 kΩ trekken ze weer naar de plus. Daardoor kunnen twee chips tegelijk zenden zonder kortsluiting: wie een 0 stuurt, wint (arbitrage). De stroomrem en de capaciteit van de draden bepalen samen hoe snel de lijn stijgt.", "Chips only pull the lines to minus (open drain); brakes of for example 4.7 kΩ pull them back to plus. That way two chips can send at once without a short circuit: whoever sends a 0 wins (arbitration). The brake and the capacitance of the wires together decide how fast the line rises."]
    },
    {
      kop: ["Snel met een kiesdraad", "Fast with a select wire"],
      tekst: ["Moet het sneller, dan gebruik je vier draden: een klok, een draad heen, een draad terug en een kiesdraad. De baas maakt de kiesdraad van één chip laag, en dan praten ze tegelijk heen en terug. Geen adressen, geen bevestiging, en daardoor tientallen miljoenen bits per seconde, bijvoorbeeld naar een geheugenkaart of een schermpje. Deze manier heet SPI. Per extra chip kost het wel een draad.", "If it has to be faster, you use four wires: a clock, a wire there, a wire back and a select wire. The boss makes the select wire of one chip low, and then they talk there and back at the same time. No addresses, no acknowledgement, and so tens of millions of bits per second, for example to a memory card or a small screen. This way is called SPI. Each extra chip does cost a wire."],
      bouwer: ["Dit is SPI (serial peripheral interface). De draden heten SCK (klok), MOSI of COPI (naar de chip), MISO of CIPO (van de chip) en CS (chip select). Elke extra chip kost een eigen kiesdraad. Bij elke kloktik schuift er een bit heen én een bit terug.", "This is SPI (serial peripheral interface). The wires are called SCK (clock), MOSI or COPI (to the chip), MISO or CIPO (from the chip) and CS (chip select). Every extra chip costs its own select wire. At every clock tick one bit shifts there and one bit back."],
      maker: ["SPI kent vier modi: welke kant van de klok rust is en op welke flank je bemonstert. Zender en ontvanger moeten dezelfde modus gebruiken. Bij flashgeheugen gebruikt men vier datadraden tegelijk (quad SPI) voor vier keer de snelheid.", "SPI has four modes: which side of the clock is at rest and on which edge you sample. Sender and receiver must use the same mode. With flash memory four data wires are used at once (quad SPI) for four times the speed."]
    },
    {
      kop: ["Fouten ontdekken", "Detecting errors"],
      tekst: ["Storing kan een bit omdraaien. Een eenvoudige controle is een extra bit dat zegt of het aantal enen even of oneven is. De letter S heeft vier enen, dus het extra bit is 0. Komt er een byte binnen met vijf enen, dan weet de ontvanger: hier ging iets mis, stuur nog eens. Vallen er twee bits tegelijk om, dan merkt deze controle niets, want het aantal klopt dan weer. Voor belangrijke berichten rekent een chip daarom een langer controlegetal uit over het hele bericht.", "Interference can flip a bit. A simple check is an extra bit that says whether the number of ones is even or odd. The letter S has four ones, so the extra bit is 0. If a byte arrives with five ones, the receiver knows: something went wrong here, send it again. If two bits flip at once, this check notices nothing, because the count is then right again. So for important messages a chip calculates a longer check number over the whole message."],
      bouwer: ["Dat extra bit heet het pariteitsbit. Het ziet één omgedraaid bit, maar twee niet. Daarom sturen langere berichten een controlegetal mee dat uit alle bytes is berekend (checksum of CRC). Klopt het niet, dan vraagt de ontvanger het opnieuw.", "That extra bit is called the parity bit. It sees one flipped bit, but not two. That is why longer messages send a check number calculated from all bytes (checksum or CRC). If it does not match, the receiver asks for it again."],
      maker: ["Een CRC deelt het bericht als veelterm door een vaste generatorveelterm en stuurt de rest mee. CRC-32, gebruikt in Ethernet en zip, vangt alle fouten tot 3 bits en elke foutreeks tot 32 bits lang. Foutcorrigerende codes zoals Hamming of Reed-Solomon kunnen fouten zelfs herstellen.", "A CRC divides the message as a polynomial by a fixed generator polynomial and sends the remainder along. CRC-32, used in Ethernet and zip, catches all errors up to 3 bits and every error burst up to 32 bits long. Error-correcting codes like Hamming or Reed-Solomon can even repair errors."]
    },
    {
      kop: ["Verder en sneller", "Further and faster"],
      tekst: ["Voor langere kabels en hogere snelheden stuur je elk bit over twee draden tegelijk, de ene omhoog en de andere omlaag. Storing raakt beide draden even hard, en de ontvanger kijkt alleen naar het verschil. Zo werken een USB-kabel en een netwerkkabel, met honderden miljoenen bits per seconde. De twee draden zijn vaak om elkaar gedraaid, zodat ze allebei dezelfde storing opvangen. Trek je ze los, dan werkt het trucje minder goed.", "For longer cables and higher speeds you send every bit over two wires at once, one going up and the other going down. Interference hits both wires equally hard, and the receiver only looks at the difference. That is how a USB cable and a network cable work, with hundreds of millions of bits per second. The two wires are often twisted round each other, so that both pick up the same interference. Pull them apart, and the trick works less well."],
      bouwer: ["Dit heet een differentieel paar. USB 2.0 haalt 480 megabit per seconde over één paar; een netwerkkabel heeft vier paren. Zulke verbindingen hebben lagen van afspraken: de bits op de draad, pakketjes met adres en controlegetal, en daarboven het bericht zelf.", "This is called a differential pair. USB 2.0 reaches 480 megabits per second over one pair; a network cable has four pairs. Such links have layers of agreements: the bits on the wire, packets with address and check number, and on top of that the message itself."],
      maker: ["Snelle seriële verbindingen coderen de bits zo dat er genoeg wisselingen zijn om de klok uit het signaal terug te halen (bijvoorbeeld 8b/10b of 128b/130b). De ontvanger heeft een egalisatie die de demping van de kabel ongedaan maakt. Bij 10 Gbit/s duurt één bit 0,1 ns.", "Fast serial links encode the bits so there are enough transitions to recover the clock from the signal (for example 8b/10b or 128b/130b). The receiver has an equalizer that undoes the damping of the cable. At 10 Gbit/s one bit lasts 0.1 ns."]
    },
    {
      kop: ["Een voorbeeld: een thermometer uitlezen", "An example: reading a thermometer"],
      tekst: ["Een kleine thermometerchip hangt aan de twee draden. De baas zegt eerst: let op. Dan noemt hij het nummer van de thermometer en dat hij iets wil lezen. De thermometer antwoordt met een klein seintje: ik ben er. Daarna stuurt hij twee bytes met de temperatuur, en de baas zegt: klaar. Alle andere chips aan dezelfde draden horen hun nummer niet en doen niets.", "A small thermometer chip hangs on the two wires. The boss first says: attention. Then it names the thermometer’s number and that it wants to read something. The thermometer answers with a small signal: I am here. After that it sends two bytes with the temperature, and the boss says: done. All other chips on the same wires do not hear their number and do nothing."],
      bouwer: ["Dit is I2C. De baas maakt een startsignaal: de datadraad gaat omlaag terwijl de klok hoog is. Dan stuurt hij 7 bits adres en 1 bit voor lezen. De chip met dat adres trekt de datadraad één tik omlaag als bevestiging. Daarna volgen de bytes, elk met een bevestiging, en een stopsignaal: de datadraad gaat omhoog terwijl de klok hoog is.", "This is I2C. The boss makes a start condition: the data wire goes low while the clock is high. Then it sends 7 bits of address and 1 bit for reading. The chip with that address pulls the data wire low for one tick as acknowledgement. Then the bytes follow, each with an acknowledgement, and a stop condition: the data wire goes high while the clock is high."],
      maker: ["Een TMP102 op adres 0x48: START, 0x91 (adres 1001000, R=1), ACK, MSB, ACK van de master, LSB, NACK, STOP. De temperatuur staat in de bovenste 12 bits als tweecomplement met 0,0625 °C per stap. Beide lijnen zijn open-drain met pull-ups; de stijgtijd door buscapaciteit begrenst de snelheid tot 100 kHz, 400 kHz of 1 MHz.", "A TMP102 at address 0x48: START, 0x91 (address 1001000, R=1), ACK, MSB, ACK from the master, LSB, NACK, STOP. The temperature is in the top 12 bits as two’s complement at 0.0625 °C per step. Both lines are open-drain with pull-ups; the rise time due to bus capacitance limits the speed to 100 kHz, 400 kHz or 1 MHz."]
    }
  ],
  proef: {
    w: "uart",
    kop: ["Proefje: stuur een letter over de draad", "Try it: send a letter over the wire"],
    tekst: ["Het startbit en het stopbit staan vast. Tik de acht databits aan, de kleinste eerst, en kijk welk getal en welke letter de ontvanger leest.", "The start bit and stop bit are fixed. Tap the eight data bits, the smallest first, and see which number and which letter the receiver reads."],
    opdracht: ["Stuur de letter S (83).", "Send the letter S (83)."]
  },
  vragen: [
    {
      q: ["Wat klopt er over UART, I2C en SPI?", "What is true about UART, I2C and SPI?"],
      opts: [
        ["UART heeft geen aparte draad voor de maat", "UART has no separate wire for the beat"],
        ["I2C deelt twee draden met veel chips", "I2C shares two wires with many chips"],
        ["SPI kiest een chip met een eigen draad", "SPI picks a chip with its own wire"],
        ["I2C heeft voor elke chip vier draden nodig", "I2C needs four wires for every chip"],
        ["SPI werkt zonder een draad voor de maat", "SPI works without a wire for the beat"]
      ],
      a: [0, 1, 2],
      why: ["UART spreekt vooraf een snelheid af, I2C geeft elke chip een adres op twee gedeelde draden, en SPI heeft een maatdraad en per chip een kiesdraad.", "UART agrees a speed in advance, I2C gives every chip an address on two shared wires, and SPI has a beat wire and a select wire per chip."],
      kind: "multiple"
    },
    {
      q: ["Een UART-verbinding loopt op 9600 bits per seconde, met 10 bits per byte. Hoeveel bytes per seconde gaan er over?", "A UART link runs at 9600 bits per second, with 10 bits per byte. How many bytes per second go across?"],
      opts: [
        ["960", "960"],
        ["1200", "1200"],
        ["9600", "9600"],
        ["96", "96"]
      ],
      a: 0,
      why: ["Startbit, acht databits en stopbit zijn 10 bits: 9600 ÷ 10 = 960.", "Start bit, eight data bits and stop bit are 10 bits: 9600 ÷ 10 = 960."]
    },
    {
      q: ["Hoe weet een chip op een I2C-lijn dat een bericht voor hem is?", "How does a chip on an I2C line know that a message is for it?"],
      opts: [
        ["De baas noemt eerst zijn adres", "The boss names its address first"],
        ["Hij heeft een eigen draad", "It has its own wire"],
        ["Hij luistert naar alles en kiest zelf", "It listens to everything and chooses itself"],
        ["Het bericht is in zijn kleur", "The message is in its colour"]
      ],
      a: 0,
      why: ["Elke chip heeft een eigen adres van 7 bits. Alleen de chip met dat adres luistert verder.", "Every chip has its own 7-bit address. Only the chip with that address keeps listening."]
    },
    {
      q: ["De letter A is 65, in bits 01000001. Welk databit gaat als eerste over de draad, na het startbit?", "The letter A is 65, in bits 01000001. Which data bit goes over the wire first, after the start bit?"],
      opts: [
        ["1", "1"],
        ["0", "0"],
        ["65", "65"],
        ["Het stopbit", "The stop bit"]
      ],
      a: 0,
      why: ["De kleinste eerst: het laatste bit van 01000001 is een 1.", "The smallest first: the last bit of 01000001 is a 1."]
    },
    {
      q: ["Een byte komt binnen met vijf enen, maar het pariteitsbit zegt: even. Wat weet de ontvanger?", "A byte arrives with five ones, but the parity bit says: even. What does the receiver know?"],
      opts: [
        ["Er is een bit omgedraaid, hij vraagt het opnieuw", "A bit has flipped, it asks again"],
        ["Welk bit fout is, en hij draait dat bit zelf terug", "Which bit is wrong, and it flips that bit back itself"],
        ["Dat alles goed is, want vijf enen is precies genoeg", "That everything is fine, because five ones is just right"],
        ["Dat er precies twee bits fout zijn", "That exactly two bits are wrong"]
      ],
      a: 0,
      why: ["Vijf is oneven, dus klopt het niet: er ging iets mis. Welk bit, dat zegt één pariteitsbit niet.", "Five is odd, so it does not match: something went wrong. Which bit, a single parity bit does not tell."]
    }
  ],
  kern: [
    ["Chips sturen bits vaak na elkaar over één draad, volgens afspraken.", "Chips often send bits one after another over a single wire, following agreements."],
    ["UART gebruikt een startbit en een stopbit; I2C praat met adressen over twee draden.", "UART uses a start bit and a stop bit; I2C talks with addresses over two wires."],
    ["SPI is sneller met een klok en een kiesdraad, en een extra bit kan fouten ontdekken.", "SPI is faster with a clock and a select wire, and an extra bit can detect errors."]
  ],
  gebouwd: {
    slug: "het-berichtje-over-de-draad",
    wat: ["Bij het berichtje over de draad schoof je bits één voor één over een draad. Nu leer je de afspraken die echte chips daarvoor gebruiken.", "With the message over the wire you shifted bits one at a time over a wire. Now you learn the agreements real chips use for that."]
  }
});
