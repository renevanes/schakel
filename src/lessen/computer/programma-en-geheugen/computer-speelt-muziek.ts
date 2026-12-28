import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-computer-speelt-muziek",
  titel: ["Een computer speelt muziek", "A computer plays music"],
  doel: ["Maak een hogere toon door dezelfde tikken sneller te herhalen.", "Make a higher tone by repeating the same pulses more quickly."],
  leer: ["Bij vroege computermuziek schreef je geen geluidsbestand: je liet het programma de tikken op tijd maken.", "Early computer music did not use an audio file: the program made the pulses on time."],
  kaarten: [
    {
      kop: ["Muziek in Sydney", "Music in Sydney"],
      tekst: ["In 1951 speelde een vroege Australische computer, later CSIRAC genoemd (de automatische computer van de Australische onderzoeksorganisatie), muziek op een bijeenkomst in Sydney. De computer was gebouwd om te rekenen en speelde nu ook korte deuntjes. Een programmeur die ook van muziek hield, Geoff Hill, had dat voor elkaar gekregen. Zo’n deuntje was geen doel op zich: het liet zien dat een rekenmachine meer kon dan sommen maken.", "In 1951 an early Australian computer, later named CSIRAC (the automatic computer of Australia’s research organisation), played music at a meeting in Sydney. The machine was built for calculations and now played short tunes as well. A programmer who also loved music, Geoff Hill, had made it happen. Such a tune was not a goal in itself: it showed that a calculating machine could do more than sums."],
      bouwer: ["Geoff Hill schreef programma’s om muziek te maken. De luidspreker was er al om de bediener iets te laten horen.", "Geoff Hill wrote programs to make music. The speaker was already there to provide signals for the operator."],
      maker: ["Het gebeurde in ongeveer dezelfde tijd als vroege computermuziek in Manchester, Engeland. Het jaartal zegt wanneer de computer muziek maakte in Sydney, niet wie overal als eerste was.", "It happened around the same time as early computer music in Manchester, England. The year tells us when the computer made music in Sydney, not who was first everywhere."]
    },
    {
      kop: ["Een korte tik", "A short pulse"],
      tekst: ["Een korte stroomstoot laat een luidspreker even bewegen. Dat hoor je als een tik. De computer kan zo’n stroomstootje geven door één draadje heel even aan en weer uit te zetten. Die luidspreker zat er al: hij tikte tijdens het rekenen mee, zodat de mensen konden horen of het programma nog liep. Bleef het stil, dan was er iets mis. Van dat hulpje maakte iemand een muziekinstrument.", "A short pulse of current makes a loudspeaker move for a moment. You hear it as a click. The computer can give such a pulse by switching one wire on and off again for a moment. That speaker was already there: it ticked along during calculations, so that people could hear whether the program was still running. If it fell silent, something was wrong. Someone turned that little aid into a musical instrument."],
      bouwer: ["De computer stuurde korte elektrische signalen naar een versterker en een luidspreker. Er is dus geen geluidskaart: het programma bepaalt zelf elk tikje. Eén bit aan of uit is genoeg, en harder of zachter kan nog niet.", "The computer sent brief electrical pulses to an amplifier and a loudspeaker. So there is no sound card: the program itself decides every click. One bit on or off is enough, and louder or softer is not possible yet."],
      maker: ["Het was geen opname. De getallen en opdrachten in de computer bepaalden wanneer de korte signalen vertrokken.", "No recording was played back. The numbers and instructions inside the computer set the time of each pulse."]
    },
    {
      kop: ["Tikken worden een toon", "Pulses become a tone"],
      tekst: ["Tikken die snel genoeg komen, hoor je samen als een toon. Kortere tijd tussen de tikken geeft een hogere toon. Komen er 440 tikken per seconde, dan hoor je de A waarop een orkest stemt. Met een kaartje tussen de spaken van een fiets hoor je hetzelfde: langzaam zijn het losse tikken, en rijd je harder, dan wordt het gezoem. Hoe harder je fietst, hoe hoger het klinkt. Voor een lage toon moet de computer dus langer wachten tussen twee tikken.", "Pulses that repeat quickly enough sound like a tone. Less time between pulses gives a higher pitch. If 440 pulses come per second, you hear the A that an orchestra tunes to. With a card between the spokes of a bicycle you hear the same: slowly they are separate ticks, and if you ride faster it becomes a hum. The faster you cycle, the higher it sounds. So for a low note the computer has to wait longer between two ticks."],
      bouwer: ["Hoeveel tikken er in één seconde komen heet de frequentie. Die meet je in hertz. Een hertz is één keer per seconde. Verdubbel je de frequentie van 440 naar 880, dan klinkt dezelfde noot een octaaf hoger.", "The number of pulses per second is called frequency. It is measured in hertz. One hertz is once per second. If you double the frequency from 440 to 880, the same note sounds an octave higher."],
      maker: ["Eén tik per 4 milliseconden geeft 250 hertz. Maak de tijd half zo lang, 2 milliseconden, en de frequentie verdubbelt naar 500 hertz.", "One pulse every 4 milliseconds gives 250 hertz. Halve the wait to 2 milliseconds and the frequency doubles to 500 hertz."]
    },
    {
      kop: ["Tel de tijd", "Count the time"],
      tekst: ["Na een tik wacht het programma even. Dan geeft het de volgende tik. Het moet steeds even lang wachten voor een vaste toonhoogte. Wacht het de ene keer iets langer dan de andere keer, dan klinkt de toon vals of ruw. In die oude machine kwamen getallen niet altijd even snel uit het geheugen. De programmeur moest dus precies uitzoeken hoe lang elke opdracht duurde, en de rest opvullen met opdrachten die niets doen.", "After a pulse the program waits briefly. Then it sends another pulse. It must wait the same time each round for a steady pitch. If it waits slightly longer one time than another, the tone sounds out of tune or rough. In that old machine numbers did not always come out of memory equally fast. So the programmer had to work out exactly how long each instruction took, and fill up the rest with instructions that do nothing."],
      bouwer: ["Een programma kan herhalen en een vast aantal stappen gebruiken als wachttijd. Zo’n wachtlus reken je vooraf uit: de wachttijd is het aantal rondes maal de tijd per ronde. Voor 440 hertz moet er elke 2,3 milliseconde een tik komen.", "A program can repeat and use a fixed number of steps as a delay. You work out such a waiting loop beforehand: the wait is the number of rounds times the time per round. For 440 hertz a click is needed every 2.3 milliseconds."],
      maker: ["Tel ook de tijd mee voor de opdrachten die de tik maken. De proef tekent alleen wanneer de tikken komen, niet precies hoe de echte tik klonk.", "The gap also counts the time for the instructions that create a pulse. The experiment draws timings, not the exact sound of the real pulses."]
    },
    {
      kop: ["Een noot is meer dan hoogte", "A note is more than pitch"],
      tekst: ["Je kunt dezelfde toon kort of lang maken: houd de afstand tussen tikken gelijk, maar ga korter of langer door. Zo maak je met alleen tikken en wachten een hele melodie: welke toon, en hoe lang. Het programma heeft dus een lijstje nodig met twee getallen per noot. Een speelgoedpiano of een deurbel met een muziekje werkt nog steeds zo. Een echt instrument klinkt voller, omdat daar veel tonen tegelijk meetrillen.", "You can make the same pitch short or long: leave the space between pulses the same, but keep repeating them for less or more time. That way you make a whole melody with only pulses and waiting: which tone, and for how long. So the program needs a list with two numbers per note. A toy piano or a doorbell with a tune still works this way. A real instrument sounds fuller, because many tones vibrate along at the same time."],
      bouwer: ["De toonhoogte hangt af van de tijd tussen twee tikken. De lengte van de noot hangt af van hoelang de reeks duurt.", "Pitch depends on the time between two pulses. The note duration depends on how long the sequence lasts."],
      maker: ["De vorm van één puls maakt ook uit voor de klank. Twee reeksen met dezelfde frequentie hoeven daarom niet hetzelfde te klinken.", "The shape of one pulse also affects the sound quality. Two sequences with the same frequency do not have to sound identical."]
    },
    {
      kop: ["De oudste opname", "The oldest recording"],
      tekst: ["Ook in Engeland speelde een computer in 1951 muziek. De BBC nam het op in Manchester: de Ferranti Mark 1 speelde het volkslied, een kinderliedje en een stukje jazz. Het klinkt wat vals en haperig, want de computer kon niet elke toonhoogte precies maken. Het is de oudste bewaarde opname van muziek uit een computer, en je kunt hem nu nog beluisteren.", "A computer also played music in England in 1951. The BBC recorded it in Manchester: the Ferranti Mark 1 played the national anthem, a nursery rhyme and a bit of jazz. It sounds somewhat off-key and halting, because the computer could not make every pitch precisely. It is the oldest surviving recording of music from a computer, and you can still listen to it now."],
      bouwer: ["Het programma kwam van Christopher Strachey, die eigenlijk een damprogramma schreef. De computer had een opdracht om de luidspreker een tik te geven. Een toon maak je door die opdracht in een vaste maat te herhalen. Omdat de wachttijd alleen in hele stappen van de machine kon, lagen sommige tonen net naast de goede: daarom klinkt het vals.", "The program came from Christopher Strachey, who was actually writing a draughts program. The computer had an instruction to give the speaker a click. You make a tone by repeating that instruction at a fixed pace. Because the waiting time could only be in whole steps of the machine, some tones were just off the right ones: that is why it sounds off-key."],
      maker: ["De Mark 1 had een hoot-instructie die één puls naar de luidspreker stuurde. De toonhoogte volgde uit de lusduur, een veelvoud van de basiscyclus van circa 240 microseconden, wat alleen een discrete reeks frequenties toeliet. De BBC-opname uit de herfst van 1951 werd in 2016 door de Universiteit van Canterbury gerestaureerd door de afspeelsnelheid te corrigeren.", "The Mark 1 had a hoot instruction that sent one pulse to the speaker. The pitch followed from the loop duration, a multiple of the basic cycle of about 240 microseconds, which only allowed a discrete set of frequencies. The BBC recording from autumn 1951 was restored in 2016 by the University of Canterbury by correcting the playback speed."]
    }
  ],
  proef: {
    w: "muziekWereld",
    kop: ["Maak 500 hertz", "Make 500 hertz"],
    tekst: ["Kies hoeveel tijd er tussen twee tikken zit. De tekening houdt telkens hetzelfde stukje tijd in beeld.", "Choose the time between pulses. The drawing always shows the same time span."],
    opdracht: ["Maak 500 tikken per seconde.", "Make 500 pulses per second."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er als je minder lang wacht tussen tikken?", "What happens when you wait less between pulses?"],
      opts: [
        ["De toon wordt hoger", "The pitch rises"],
        ["De toon wordt lager", "The pitch falls"],
        ["De toon stopt altijd", "The tone always stops"],
        ["De computer speelt een opname af", "The computer plays a recording"]
      ],
      a: 0,
      why: ["In dezelfde tijd passen meer tikken.", "More pulses fit into the same time."]
    },
    {
      q: ["Hoe maak je dezelfde toon langer?", "How do you make the same pitch last longer?"],
      opts: [
        ["Herhaal de tikken langer met dezelfde tussenruimte", "Repeat pulses for longer at the same spacing"],
        ["Wacht langer tussen iedere tik en de volgende", "Wait longer between each pulse and the next"],
        ["Verdubbel de frequentie van de tikken", "Double the frequency of the pulses"],
        ["Geef één tik, maar dan veel harder", "Send one pulse, but much louder"]
      ],
      a: 0,
      why: ["Lengte en toonhoogte kun je los van elkaar veranderen.", "Duration and pitch can be changed independently."]
    },
    {
      q: ["Wat deed de vroege Australische computer met de luidspreker?", "What did the early Australian computer do with the speaker?"],
      opts: [
        ["Hij stuurde elektrische tikken op de goede momenten", "It sent electrical pulses at the right times"],
        ["Hij speelde een opgenomen geluidsbestand af", "It played back a recorded audio file"],
        ["Hij draaide een plaat onder een naald rond", "It turned a record round under a needle"],
        ["Hij nam de stem van de bediener op en speelde die", "It recorded the operator’s voice and played it"]
      ],
      a: 0,
      why: ["Het programma vormde de toon terwijl het liep.", "The program formed the tone while it ran."]
    }
  ],
  kern: [
    ["De Australische computer maakte muziek door tikken naar een luidspreker te sturen.", "The Australian computer made music by sending pulses to a speaker."],
    ["Kortere tijd tussen de tikken geeft een hogere toon.", "Less time between pulses produces a higher pitch."],
    ["Meer tikken met dezelfde tussenruimte maakt dezelfde noot langer.", "More pulses at the same spacing make the same note longer."]
  ],
  gebouwd: {
    slug: "de-tikker",
    wat: ["De tikker maakt zelf een gelijk ritme. Korte tikken die snel genoeg terugkomen, kunnen samen als één toon klinken.", "The ticker produces a steady rhythm. Short pulses repeated fast enough can sound like one tone."]
  }
});
