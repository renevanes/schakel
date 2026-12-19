import { les } from '../../les';

export default les({
  slug: "app-de-ontvanger",
  titel: ["De ontvanger", "The receiver"],
  doel: ["Volg een radiogolf door de ontvanger, van antenne tot luidspreker.", "Follow a radio wave through the receiver, from antenna to loudspeaker."],
  leer: ["Een ontvanger stemt af, versterkt het piepkleine signaal, haalt het geluid van de draaggolf af en versterkt dat geluid voor de luidspreker. Wat er overblijft van verre bliksems en elektronica hoor je als ruis.", "A receiver tunes, amplifies the tiny signal, takes the sound off the carrier and amplifies that sound for the loudspeaker. What remains of distant lightning and electronics you hear as noise."],
  kaarten: [
    {
      kop: ["Een piepklein stroompje", "A tiny current"],
      tekst: ["De spanning die een radiogolf in je antenne maakt, is minder dan een miljoenste volt. Daarom begint elke ontvanger met afstemmen en versterken: eerst de goede zender eruit halen, dan die zender duizenden keren sterker maken.", "The voltage a radio wave makes in your antenna is less than a millionth of a volt. That is why every receiver starts with tuning and amplifying: first get the right station out, then make that station thousands of times stronger."],
      bouwer: ["De eerste versterker zit vlak achter de antenne en moet zelf heel weinig ruis maken, anders verdrinkt het zwakke signaal meteen. Hij versterkt alleen het stukje rond de gekozen zender.", "The first amplifier sits right behind the antenna and must make very little noise itself, otherwise the weak signal drowns straight away. It only amplifies the piece around the chosen station."],
      maker: ["Een radio heeft vaak een automatische versterkingsregeling: bij een sterke zender draait hij de versterking terug, bij een zwakke omhoog. Zo klinken alle zenders even hard, ook als je met de auto onder een brug door rijdt.", "A radio often has automatic gain control: with a strong station it turns the gain down, with a weak one up. That way all stations sound equally loud, even when you drive under a bridge."]
    },
    {
      kop: ["Het geluid eraf halen", "Taking the sound off"],
      tekst: ["Na het versterken zit het geluid nog op de draaggolf. Bij AM volgt een diode de buitenkant van de golf: hij laat alleen de toppen door, en een emmertje strijkt de draaggolf weg. Wat overblijft, is het geluid.", "After amplifying, the sound is still on the carrier. With AM a diode follows the outline of the wave: it only lets the peaks through, and a bucket smooths the carrier away. What remains is the sound."],
      bouwer: ["Het geluid van de draaggolf halen heet demoduleren, het omgekeerde van moduleren. Bij FM is het lastiger: de ontvanger moet meten hoe snel de golf trilt en dat omzetten in een spanning.", "Taking the sound off the carrier is called demodulating, the reverse of modulating. With FM it is trickier: the receiver has to measure how fast the wave vibrates and turn that into a voltage."],
      maker: ["Een AM-detector is niets meer dan een diode en een condensator. Een FM-detector vergelijkt de golf met een kopie die een beetje vertraagd is: hoe meer de twee verschuiven, hoe hoger de uitgang.", "An AM detector is nothing more than a diode and a capacitor. An FM detector compares the wave with a copy that is slightly delayed: the more the two shift, the higher the output."]
    },
    {
      kop: ["De keten", "The chain"],
      tekst: ["Zet je de stappen op een rij, dan heb je een hele radio: antenne, afstemmen, versterken, geluid eraf halen, nog eens versterken, luidspreker. De laatste stappen ken je al: dat is de versterker die een luidspreker laat bewegen.", "Put the steps in a row and you have a whole radio: antenna, tuning, amplifying, taking the sound off, amplifying again, loudspeaker. You already know the last steps: that is the amplifier that makes a loudspeaker move."],
      bouwer: ["Zo’n rij blokjes heet een blokschema. Elk blok doet één ding met het signaal. Wie een kapotte radio repareert, volgt het signaal blok voor blok tot het ergens verdwijnt.", "Such a row of blocks is called a block diagram. Each block does one thing with the signal. Anyone repairing a broken radio follows the signal block by block until it disappears somewhere."],
      maker: ["Bijna elke radio sinds de jaren dertig mengt het signaal eerst naar een vaste tussenfrequentie, bij FM 10,7 MHz. Dan zitten de scherpe filters en de meeste versterking op één vaste plek.", "Almost every radio since the 1930s first mixes the signal to a fixed intermediate frequency, 10.7 MHz for FM. Then the sharp filters and most of the gain sit in one fixed place."]
    },
    {
      kop: ["Ruis", "Noise"],
      tekst: ["Draai je tussen twee zenders, dan hoor je geruis. Dat komt van verre bliksems, van de zon, van apparaten in huis en zelfs van de warmte in de draadjes van de radio zelf. Is een zender zwak, dan hoor je dat geruis eronder.", "Tune between two stations and you hear hiss. That comes from distant lightning, from the sun, from appliances at home and even from the warmth in the wires of the radio itself. If a station is weak, you hear that hiss underneath."],
      bouwer: ["Hoeveel sterker het signaal is dan de ruis, heet de signaal-ruisverhouding. Daarboven klinkt een zender helder, daaronder verdwijnt hij in de ruis. Een grotere antenne vangt meer signaal en helpt dus.", "How much stronger the signal is than the noise is called the signal-to-noise ratio. Above it a station sounds clear, below it the station disappears into the noise. A bigger antenna catches more signal and so helps."],
      maker: ["Een klein deel van de ruis tussen tv-kanalen in komt van de oerknal: het nagloeien van het begin van het heelal, dat nog steeds uit alle richtingen komt.", "A small part of the noise between TV channels comes from the Big Bang: the afterglow of the beginning of the universe, which still comes from every direction."]
    },
    {
      kop: ["Een radio op één chip", "A radio on one chip"],
      tekst: ["Vroeger was een radio een kast vol buizen, spoelen en draden. Nu zit een hele ontvanger op een chipje kleiner dan je nagel, in elke telefoon en elke auto. Alleen de antenne en een kristal zitten er nog naast.", "A radio used to be a cabinet full of vacuum tubes, coils and wires. Now a whole receiver sits on a chip smaller than your fingernail, in every phone and every car. Only the antenna and a crystal still sit beside it."],
      bouwer: ["Zo’n chip zet het signaal zo vroeg mogelijk om in getallen. Afstemmen en het geluid eraf halen gebeurt dan met rekenwerk in plaats van met spoelen en condensatoren.", "Such a chip turns the signal into numbers as early as possible. Tuning and taking the sound off are then done with calculation instead of with coils and capacitors."],
      maker: ["Dat heet software-radio. Met een goedkope ontvanger van een paar tientjes en een laptop kun je zo vliegtuigen, weersatellieten en schepen afluisteren; zelf uitzenden mag alleen met een vergunning.", "That is called software radio. With a cheap receiver of a few tens of euros and a laptop you can listen to aircraft, weather satellites and ships; transmitting yourself is only allowed with a licence."]
    }
  ],
  proef: {
    w: "ontvangerKeten",
    kop: ["Bouw de ontvanger", "Build the receiver"],
    tekst: ["Zet de blokken van de ontvanger in de volgorde waarin de radiogolf ze doorloopt.", "Put the blocks of the receiver in the order in which the radio wave passes through them."],
    opdracht: ["Zet alle zes de blokken in de goede volgorde.", "Put all six blocks in the right order."]
  },
  vragen: [
    {
      q: ["Waarom versterkt een ontvanger meteen na het afstemmen?", "Why does a receiver amplify straight after tuning?"],
      opts: [
        ["Het signaal uit de antenne is piepklein, minder dan een miljoenste volt", "The signal from the antenna is tiny, less than a millionth of a volt"],
        ["Om de draaggolf weg te halen voordat het geluid de luidspreker bereikt", "To remove the carrier before the sound can reach the loudspeaker"],
        ["Om de zender te kiezen: de sterkste zender wint dan vanzelf", "To choose the station: the strongest one then wins by itself"],
        ["Omdat de antenne anders te veel stroom krijgt en heet wordt", "Because otherwise the antenna gets too much current and heats up"]
      ],
      a: 0,
      why: ["Eerst moet het zwakke signaal groot genoeg worden om mee te werken.", "First the weak signal must get big enough to work with."]
    },
    {
      q: ["Wat doet de diode in een AM-ontvanger?", "What does the diode in an AM receiver do?"],
      opts: [
        ["Hij volgt de buitenkant van de golf, zodat het geluid overblijft", "It follows the outline of the wave, so the sound remains"],
        ["Hij kiest de zender door alleen de sterkste golf door te laten", "It chooses the station by letting only the strongest wave through"],
        ["Hij maakt de draaggolf, zodat het geluid ergens op kan rijden", "It makes the carrier, so the sound has something to ride on"],
        ["Hij zet het geluid om in radiogolven voor de luidspreker", "It turns the sound into radio waves for the loudspeaker"]
      ],
      a: 0,
      why: ["Een diode en een emmertje halen bij AM het geluid van de draaggolf.", "With AM a diode and a bucket take the sound off the carrier."]
    },
    {
      q: ["Waar komt het geruis tussen twee zenders vandaan?", "Where does the hiss between two stations come from?"],
      opts: [
        ["Van bliksems, de zon, apparaten en de warmte in de radio zelf", "From lightning, the sun, appliances and the warmth in the radio itself"],
        ["Van een aparte zender die ruis uitzendt om de stilte te vullen", "From a separate station that broadcasts noise to fill the silence"],
        ["Van de batterij, die leeg raakt als er geen zender is", "From the battery, which runs down when there is no station"],
        ["Van de luidspreker, die trilt als er geen geluid binnenkomt", "From the loudspeaker, which shakes when no sound comes in"]
      ],
      a: 0,
      why: ["Zonder zender versterkt de radio alles wat er is: dat is ruis.", "Without a station the radio amplifies everything there is: that is noise."]
    }
  ],
  kern: [
    ["Een ontvanger stemt af, versterkt, haalt het geluid eraf en versterkt het opnieuw.", "A receiver tunes, amplifies, takes the sound off and amplifies it again."],
    ["Bij AM halen een diode en een emmertje het geluid van de draaggolf.", "With AM a diode and a bucket take the sound off the carrier."],
    ["Ruis komt van bliksems, de zon, apparaten en de radio zelf.", "Noise comes from lightning, the sun, appliances and the radio itself."]
  ]
});
