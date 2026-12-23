import { les } from '../../les';

export default les({
  slug: "verhaal-apparaten-van-golf-naar-getallen",
  titel: ["Van golf naar getallen", "From wave to numbers"],
  doel: ["Ontdek waarom bijna elk apparaat een golf omzet in getallen, en hoe het die getallen aan het eind weer terugmaakt.", "Discover why almost every device turns a wave into numbers, and how it turns those numbers back at the end."],
  leer: ["Een golf in de lucht verandert vloeiend: dat heet analoog. Een apparaat meet hem heel vaak en schrijft elke meting op als getal: digitaal. Getallen kun je zonder verlies kopiëren, versturen en bewerken.", "A wave in the air changes smoothly: that is called analogue. A device measures it very often and writes each measurement down as a number: digital. Numbers can be copied, sent and edited without loss."],
  kaarten: [
    {
      kop: ["Vloeiend of in stapjes", "Smooth or in steps"],
      tekst: ["Een golf in de lucht verandert vloeiend, zonder stapjes. Zo’n signaal heet analoog. Een computer kan alleen met getallen werken. Daarom meet een apparaat de golf heel vaak, wel duizenden keren per seconde, en schrijft elke meting op als getal. Dat heet digitaal. Vergelijk het met een helling en een trap: op de helling kun je op elke hoogte staan, op de trap alleen op een tree. Maak de treden klein genoeg, en je voelt het verschil niet meer.", "A wave in the air changes smoothly, without steps. Such a signal is called analogue. A computer can only work with numbers. That is why a device measures the wave very often, thousands of times per second, and writes each measurement down as a number. That is called digital. Compare it with a slope and a staircase: on the slope you can stand at any height, on the stairs only on a step. Make the steps small enough, and you no longer feel the difference."],
      bouwer: ["Een analoog signaal kan elke waarde hebben, op elk moment. Een digitaal signaal is een rij getallen: metingen op vaste momenten, elk afgerond op een vast aantal stapjes. Een omzetter van golf naar getallen (ADC) doet dat meten.", "An analogue signal can have any value at any moment. A digital signal is a row of numbers: measurements at fixed moments, each rounded to a fixed number of steps. A converter from wave to numbers (ADC) does that measuring."],
      maker: ["Digitaliseren heeft twee stappen: bemonsteren in de tijd, met een vaste meetfrequentie, en afronden in waarde op 2ⁿ niveaus bij n bits. Beide geven een kleine fout. Met genoeg metingen en bits valt die weg onder wat je hoort of ziet.", "Digitising has two steps: sampling in time, at a fixed measuring frequency, and rounding in value to 2ⁿ levels with n bits. Both give a small error. With enough measurements and bits it drops below what you can hear or see."]
    },
    {
      kop: ["Waarom getallen?", "Why numbers?"],
      tekst: ["Een cassettebandje klinkt na veel keer kopiëren steeds slechter: elke kopie voegt een beetje ruis toe. Getallen kun je eindeloos kopiëren zonder dat er iets verandert. Ze passen in een geheugen, gaan over internet, en een computer kan ermee rekenen, bijvoorbeeld om een foto scherper te maken. Klopt er onderweg één getal niet, dan kan een apparaat dat vaak zelfs merken en herstellen.", "A cassette tape sounds worse and worse after copying it many times: every copy adds a little noise. Numbers can be copied endlessly without anything changing. They fit in a memory, travel over the internet, and a computer can calculate with them, for example to make a photo sharper. If one number goes wrong on the way, a device can often even notice and repair it."],
      bouwer: ["Bij een digitaal signaal hoeft de ontvanger alleen te weten of een bit 0 of 1 is. Een beetje ruis maakt dan niets uit. Met foutcontrole kan een apparaat zelfs kapotte bits herstellen. Daarom is bijna alle radio, tv en muziek nu digitaal.", "With a digital signal the receiver only needs to know whether a bit is 0 or 1. A bit of noise then makes no difference. With error checking a device can even repair broken bits. That is why almost all radio, TV and music is now digital."],
      maker: ["Digitale signalen kun je opnieuw opwekken: elke tussenstap leest de bits af en stuurt ze schoon verder, zodat ruis zich niet opstapelt. Ook kun je ze inpakken door weg te laten wat je niet hoort of ziet, en versleutelen.", "Digital signals can be regenerated: every stage in between reads the bits and sends them on cleanly, so noise does not pile up. You can also pack them by leaving out what you cannot hear or see, and encrypt them."]
    },
    {
      kop: ["En weer terug", "And back again"],
      tekst: ["Aan het eind wil je geen getallen, maar geluid en beeld. Dus zet een apparaat de getallen weer om. Een omzetter (DAC) maakt er een spanning van die de luidspreker laat trillen. Een scherm laat elk puntje oplichten in de kleur die het getal zegt. Je oren en ogen maken de rest af: die zien en horen geen losse getallen, maar een stem of een gezicht. Van golf naar getal en weer terug, dat gebeurt in bijna elk apparaat om je heen.", "In the end you do not want numbers, but sound and pictures. So a device converts the numbers back. A converter (DAC) turns them into a voltage that makes the loudspeaker vibrate. A screen makes each dot light up in the colour the number says. Your ears and eyes do the rest: they do not see or hear separate numbers, but a voice or a face. From wave to number and back again, that happens in almost every device around you."],
      heel: ['bouwer'], bouwer: ["De omzetter terug heet een DAC: van getallen naar spanning. Hij maakt eerst een trapjesvorm, die een filter gladstrijkt tot een vloeiende golf. Bij een scherm stuurt elk getal de helderheid van één beeldpuntje.", "The converter back is called a DAC: from numbers to voltage. It first makes a staircase shape, which a filter smooths into a flowing wave. In a screen every number drives the brightness of one picture dot."],
      maker: ["Een DAC zet elk getal op het goede moment om in een spanning; een filter haalt de scherpe trapjes eruit. De golf komt precies terug als je meer dan twee keer zo vaak meet als de hoogste toon erin. Daarom meet een cd 44 100 keer per seconde: net boven twee keer de 20 000 hertz die je nog hoort.", "A DAC turns each number into a voltage at the right moment; a filter removes the sharp steps. The wave comes back exactly if you measure more than twice as often as the highest tone in it. That is why a CD measures 44,100 times per second: just above twice the 20,000 hertz you can still hear."]
    },
    {
      kop: ["Een voorbeeld: muziek op je telefoon", "An example: music on your phone"],
      tekst: ["Een muziekbestand meet de geluidsgolf 44 100 keer per seconde. Elke meting wordt een getal tussen −32 768 en 32 767. Voor één minuut stereo zijn dat ruim vijf miljoen getallen. Een app pakt die zo slim in dat je het verschil bijna niet hoort, terwijl het bestand wel tien keer kleiner wordt. Ze laat vooral weg wat je oor toch niet opmerkt.", "A music file measures the sound wave 44,100 times a second. Every reading becomes a number between −32,768 and 32,767. For one minute of stereo that is more than five million numbers. An app packs them so cleverly that you hardly hear the difference, while the file becomes ten times smaller. It mainly leaves out what your ear does not notice anyway."],
      bouwer: ["Het aantal metingen per seconde heet de meetfrequentie: 44,1 kilohertz. Elke meting krijgt 16 bits, dus 65 536 mogelijke getallen. Een minuut stereo kost zo ruim 10 megabyte zonder inpakken.", "The number of readings per second is called the sampling rate: 44.1 kilohertz. Every reading gets 16 bits, so 65,536 possible numbers. One minute of stereo takes more than 10 megabytes like that without packing."],
      maker: ["Inpakmethoden zoals AAC en MP3 laten weg wat je oor niet hoort: een zachte toon vlak naast een harde toon valt weg achter de harde. Zo gaat het van 1411 kilobit per seconde naar ongeveer 128 tot 256 kilobit per seconde.", "Packing methods such as AAC and MP3 leave out what your ear does not hear: a quiet tone right next to a loud tone is hidden behind the loud one. That takes it from 1411 kilobits per second to about 128 to 256 kilobits per second."]
    },
    {
      kop: ["Hoe fijn moet het?", "How fine does it need to be?"],
      tekst: ["Hoe vaker je meet en hoe meer stapjes je gebruikt, hoe beter het klinkt, maar hoe groter het bestand. Een telefoongesprek meet maar 8000 keer per seconde: genoeg voor een stem, te weinig voor muziek. Een cd meet 44 100 keer: genoeg voor alles wat een mens kan horen. Bij foto’s is het net zo: meer puntjes geven een scherper beeld, maar vullen je telefoon ook sneller. Je kiest dus wat goed genoeg is.", "The more often you measure and the more steps you use, the better it sounds, but the bigger the file. A phone call measures only 8000 times a second: enough for a voice, too little for music. A CD measures 44,100 times: enough for everything a person can hear. It is the same with photos: more dots give a sharper picture, but also fill your phone faster. So you choose what is good enough."],
      bouwer: ["Je moet minstens twee keer zo vaak meten als de hoogste toon die je wilt houden. Mensen horen tot ongeveer 20 000 trillingen per seconde, dus 44 100 metingen is net genoeg. Bellen houdt alleen tonen tot zo’n 3400 trillingen per seconde.", "You have to measure at least twice as often as the highest tone you want to keep. People hear up to about 20,000 vibrations per second, so 44,100 readings is just enough. A phone call only keeps tones up to about 3400 vibrations per second."],
      maker: ["Vóór het meten haalt een filter tonen boven de helft van de meetfrequentie weg, anders komen ze terug als valse lage tonen. Meer bits per meting verlagen de ruis: elke bit erbij geeft ongeveer 6 decibel minder ruis.", "Before measuring, a filter removes tones above half the sampling rate, otherwise they come back as false low tones. More bits per reading lower the noise: every extra bit gives about 6 decibels less noise."]
    }
  ],
  proef: {
    w: "pv-app-keten",
    kop: ["Je stem door de telefoon", "Your voice through the phone"],
    tekst: ["Je belt met iemand. Tik de stappen aan in de volgorde waarin je stem bij de ander komt.", "You call someone. Tap the steps in the order in which your voice reaches the other person."],
    opdracht: ["Zet alle zes stappen op volgorde.", "Put all six steps in order."]
  },
  vragen: [
    {
      q: ["Wat betekent het dat een signaal digitaal is?", "What does it mean that a signal is digital?"],
      opts: [
        ["Het is een rij getallen, gemeten op vaste momenten", "It is a row of numbers, measured at fixed moments"],
        ["Het verandert vloeiend, zonder stapjes ertussen", "It changes smoothly, without any steps in between"],
        ["Het gaat alleen over een draad en niet door de lucht", "It only travels over a wire and not through the air"],
        ["Het is altijd luider dan een gewoon signaal", "It is always louder than an ordinary signal"]
      ],
      a: 0,
      why: ["Digitaal is meten en opschrijven als getal. Vloeiend veranderen is juist analoog.", "Digital means measuring and writing down as a number. Changing smoothly is analogue."]
    },
    {
      q: ["Waarom klinkt een digitale kopie van een liedje net zo goed als het origineel?", "Why does a digital copy of a song sound just as good as the original?"],
      opts: [
        ["Een getal blijft bij kopiëren precies hetzelfde getal", "A number stays exactly the same number when copied"],
        ["Digitale muziek staat altijd harder, dus hoor je geen ruis", "Digital music is always louder, so you hear no noise"],
        ["Een computer maakt elke kopie een beetje mooier", "A computer makes every copy a little nicer"],
        ["In een kopie zit alleen de melodie, niet het geluid", "A copy holds only the tune, not the sound"]
      ],
      a: 0,
      why: ["Bij een analoge kopie komt er ruis bij. Bij getallen hoeft alleen 0 of 1 herkend te worden.", "An analogue copy picks up noise. With numbers only 0 or 1 has to be recognised."]
    },
    {
      q: ["Je hoort tonen tot ongeveer 20 000 hertz. Waarom meet een cd 44 100 keer per seconde?", "You hear tones up to about 20,000 hertz. Why does a CD measure 44,100 times per second?"],
      opts: [
        ["Je moet meer dan twee keer zo vaak meten als de hoogste toon", "You must measure more than twice as often as the highest tone"],
        ["Omdat er op een cd precies 44 100 liedjes kunnen staan", "Because a CD can hold exactly 44,100 songs"],
        ["Omdat dat de snelheid van geluid is, in meters per seconde", "Because that is the speed of sound, in metres per second"],
        ["Dat getal is toevallig gekozen en had ook 1000 kunnen zijn", "That number was chosen by chance and could have been 1000"]
      ],
      a: 0,
      why: ["Met meer dan twee metingen per trilling komt de golf precies terug. 2 × 20 000 = 40 000, plus een beetje marge.", "With more than two measurements per vibration the wave comes back exactly. 2 × 20,000 = 40,000, plus a little margin."]
    }
  ],
  kern: [
    ["Analoog verandert vloeiend, digitaal is een rij metingen als getallen.", "Analogue changes smoothly, digital is a row of measurements as numbers."],
    ["Getallen kun je zonder verlies kopiëren, versturen en bewerken.", "Numbers can be copied, sent and edited without loss."],
    ["Meet je meer dan twee keer zo vaak als de hoogste toon, dan komt de golf precies terug.", "If you measure more than twice as often as the highest tone, the wave comes back exactly."]
  ]
});
