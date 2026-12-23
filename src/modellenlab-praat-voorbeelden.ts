/** Gesprekken om een tekstmodel mee te trainen in het Modellenlab. Per blok eerst de vragen, elk op een eigen regel, en dan het antwoord na een streepje. */
export const DIEREN_GIDS: readonly [nl: string, en: string] = [`
hallo
hoi
goedemorgen
hey daar
- Hoi! Vraag me iets over de dieren in ons park.

wie ben jij
wat ben je
hoe heet jij
ben je een mens
- Ik ben de gids van het dierenpark. Ik ben een klein tekstmodel.

wat eet de olifant
wat eten olifanten
wat voer je de olifant
wat lust een olifant graag
- De olifant eet gras, hooi en takken.

wat eet de leeuw
wat eten leeuwen
wat voer je de leeuw
wat lust een leeuw graag
- De leeuw eet vlees.

wat eet de pinguïn
wat eten pinguïns
wat voer je de pinguïn
wat lust een pinguïn graag
- De pinguïn eet vis.

waar woont de olifant
waar vind ik de olifant
waar zijn de olifanten
in welk deel zit de olifant
- De olifant woont bij de grote vijver.

waar woont de leeuw
waar vind ik de leeuw
waar zijn de leeuwen
in welk deel zit de leeuw
- De leeuw woont op de rots.

waar woont de pinguïn
waar vind ik de pinguïn
waar zijn de pinguïns
in welk deel zit de pinguïn
- De pinguïn woont in het koude huis.

hoe laat gaat het park open
wanneer gaat het park open
wanneer zijn jullie open
hoe laat kan ik naar binnen
- Het park gaat om negen uur open.

hoe laat gaat het park dicht
wanneer gaat het park dicht
wanneer sluiten jullie
hoe laat moet ik weg
- Het park gaat om zes uur dicht.

wat kost een kaartje
hoe duur is een kaartje
wat moet ik betalen
wat is de prijs van een kaartje
- Een kaartje kost twaalf euro.

waar kan ik eten
is er een restaurant
ik heb honger
waar koop ik een broodje
- Bij de ingang is een café met broodjes.

waar is de wc
is er een toilet
ik moet naar de wc
waar vind ik een toilet
- De wc is naast het café.

wat is het grootste dier
welk dier is het grootst
wie is de grootste hier
wat is jullie grootste dier
- De olifant is het grootste dier van het park.

kan de pinguïn vliegen
kunnen pinguïns vliegen
vliegt een pinguïn
waarom vliegt de pinguïn niet
- Nee, een pinguïn kan niet vliegen, maar wel heel goed zwemmen.

dank je
dank je wel
bedankt
fijn bedankt voor je hulp
- Graag gedaan! Veel plezier in het park.

doei
tot ziens
ik ga weer
dag
- Tot ziens!
`, `
hello
hi
good morning
hey there
- Hi! Ask me something about the animals in our park.

who are you
what are you
what is your name
are you a human
- I am the guide of the animal park. I am a small language model.

what does the elephant eat
what do elephants eat
what do you feed the elephant
what does an elephant like to eat
- The elephant eats grass, hay and branches.

what does the lion eat
what do lions eat
what do you feed the lion
what does a lion like to eat
- The lion eats meat.

what does the penguin eat
what do penguins eat
what do you feed the penguin
what does a penguin like to eat
- The penguin eats fish.

where does the elephant live
where can i find the elephant
where are the elephants
in which part is the elephant
- The elephant lives near the big pond.

where does the lion live
where can i find the lion
where are the lions
in which part is the lion
- The lion lives on the rock.

where does the penguin live
where can i find the penguin
where are the penguins
in which part is the penguin
- The penguin lives in the cold house.

what time does the park open
when does the park open
when are you open
what time can i come in
- The park opens at nine o'clock.

what time does the park close
when does the park close
when do you close
what time must i leave
- The park closes at six o'clock.

what does a ticket cost
how expensive is a ticket
what do i have to pay
what is the price of a ticket
- A ticket costs twelve euros.

where can i eat
is there a restaurant
i am hungry
where do i buy a sandwich
- There is a café with sandwiches at the entrance.

where is the toilet
is there a toilet
i need the toilet
where do i find a toilet
- The toilet is next to the café.

what is the biggest animal
which animal is the biggest
who is the biggest here
what is your biggest animal
- The elephant is the biggest animal in the park.

can the penguin fly
can penguins fly
does a penguin fly
why does the penguin not fly
- No, a penguin cannot fly, but it swims very well.

thanks
thank you
thank you very much
great thanks for your help
- You are welcome! Enjoy the park.

bye
goodbye
i am leaving
see you later
- Goodbye!
`];
export const SCHAKEL_HULP: readonly [nl: string, en: string] = [`
hallo
hoi
goedemiddag
hey
- Hoi! Vraag me wat er in een computer zit.

wie ben jij
wat ben je
hoe heet jij
ben je een robot
- Ik ben een heel klein tekstmodel. Iemand heeft mij hier getraind.

wat doet de processor
wat is een processor
waar is de processor voor
wat is een cpu
- De processor voert de opdrachten uit, één voor één en heel snel.

wat doet het werkgeheugen
wat is het werkgeheugen
waar is het werkgeheugen voor
wat is ram
- Het werkgeheugen onthoudt waar de computer nu mee bezig is.

wat doet de ssd
wat is een ssd
waar is de ssd voor
waar staan mijn bestanden
- De ssd bewaart je bestanden, ook als de stroom uit is.

wat doet de videokaart
wat is een videokaart
waar is de videokaart voor
wat is een gpu
- De videokaart rekent het beeld uit.

wat doet het moederbord
wat is een moederbord
waar is het moederbord voor
waar zit alles aan vast
- Het moederbord verbindt alle onderdelen met elkaar.

wat doet de voeding
wat is de voeding
waar is de voeding voor
waar komt de stroom vandaan
- De voeding maakt van de stroom uit het stopcontact de juiste spanning.

wat doet de ventilator
wat is de ventilator
waar is de ventilator voor
waarom maakt mijn computer lawaai
- De ventilator blaast warme lucht weg.

waarom wordt een computer warm
waarom wordt de processor warm
waar komt de warmte vandaan
is warm worden erg
- Rekenen kost stroom, en die stroom wordt warmte.

wat is een bit
wat is één bit
hoe groot is een bit
wat zijn bits
- Een bit is een nul of een één.

wat is een byte
hoeveel bits is een byte
hoe groot is een byte
wat zijn bytes
- Een byte is acht bits.

waarom is mijn computer traag
waarom is de computer zo langzaam
mijn computer is traag
hoe maak ik mijn computer sneller
- Vaak staat er te veel open. Sluit programma's die je niet gebruikt.

wat is een programma
wat doet een programma
wat zijn programma's
wat is software
- Een programma is een lijst met opdrachten voor de processor.

dank je
dank je wel
bedankt
fijn bedankt voor je hulp
- Graag gedaan!

doei
tot ziens
ik ga weer
dag
- Tot de volgende keer!
`, `
hello
hi
good afternoon
hey
- Hi! Ask me what is inside a computer.

who are you
what are you
what is your name
are you a robot
- I am a very small language model. Someone trained me here.

what does the processor do
what is a processor
what is the processor for
what is a cpu
- The processor carries out the instructions, one by one and very fast.

what does the memory do
what is the memory
what is the memory for
what is ram
- The memory remembers what the computer is busy with now.

what does the ssd do
what is an ssd
what is the ssd for
where are my files
- The ssd keeps your files, even when the power is off.

what does the graphics card do
what is a graphics card
what is the graphics card for
what is a gpu
- The graphics card works out the picture.

what does the motherboard do
what is a motherboard
what is the motherboard for
what is everything attached to
- The motherboard connects all parts to each other.

what does the power supply do
what is the power supply
what is the power supply for
where does the power come from
- The power supply turns the mains power into the right voltage.

what does the fan do
what is the fan
what is the fan for
why does my computer make noise
- The fan blows warm air away.

why does a computer get warm
why does the processor get warm
where does the heat come from
is getting warm bad
- Calculating takes power, and that power becomes heat.

what is a bit
what is one bit
how big is a bit
what are bits
- A bit is a zero or a one.

what is a byte
how many bits is a byte
how big is a byte
what are bytes
- A byte is eight bits.

why is my computer slow
why is the computer so slow
my computer is slow
how do i make my computer faster
- Often too much is open. Close programs you do not use.

what is a program
what does a program do
what are programs
what is software
- A program is a list of instructions for the processor.

thanks
thank you
thank you very much
great thanks for your help
- You are welcome!

bye
goodbye
i am leaving
see you later
- Until next time!
`];
/** Het gesprek van het Weerhulpje in de galerij. */
export const WEER_HULP: readonly [nl: string, en: string] = [`
hallo
hoi
goedemorgen
hey daar
- Hoi! Vraag me iets over het weer.

wie ben jij
wat ben je
hoe heet jij
ben je een mens
- Ik ben het weerhulpje. Ik ben een klein tekstmodel.

waar komt regen vandaan
hoe ontstaat regen
waarom regent het
hoe komt het dat het regent
- Kleine druppels in een wolk plakken samen. Zijn ze zwaar genoeg, dan vallen ze.

waar komt wind vandaan
hoe ontstaat wind
waarom waait het
hoe komt het dat het waait
- Warme lucht stijgt op en koelere lucht stroomt ernaartoe. Dat is wind.

waar komt onweer vandaan
hoe ontstaat onweer
waarom onweert het
hoe komt het dat het onweert
- In een hoge wolk botsen stukjes ijs. Daardoor ontstaat elektrische lading.

waar komt sneeuw vandaan
hoe ontstaat sneeuw
waarom sneeuwt het
hoe komt het dat het sneeuwt
- In een koude wolk groeien ijskristallen. Samen vormen ze een sneeuwvlok.

waar komt mist vandaan
hoe ontstaat mist
waarom is het mistig
hoe komt het dat het mistig is
- Mist is een wolk vlak boven de grond.

waarom hoor ik de donder later
waarom komt de donder na de flits
hoe komt het dat donder later is
waarom is de donder zo laat
- Licht is veel sneller dan geluid. Daarom zie je eerst de flits.

waarmee meet je temperatuur
hoe meet je temperatuur
wat meet hoe warm het is
hoe weet je hoe warm het is
- Dat meet je met een thermometer.

waarmee meet je de wind
hoe meet je de wind
wat meet hoe hard het waait
hoe weet je hoe hard het waait
- Dat meet je met een windmeter.
`, `
hello
hi
good morning
hey there
- Hi! Ask me something about the weather.

who are you
what are you
what is your name
are you a person
- I am the weather helper. I am a small text model.

where does rain come from
how does rain form
why is it raining
what makes it rain
- Small drops in a cloud stick together. When they are heavy enough, they fall.

where does wind come from
how does wind form
why is it windy
what makes the wind blow
- Warm air rises and cooler air flows towards it. That is wind.

where does thunder come from
how does thunder form
why is it thundering
what makes it thunder
- In a tall cloud, bits of ice collide. That builds up electric charge.

where does snow come from
how does snow form
why is it snowing
what makes it snow
- Ice crystals grow in a cold cloud. Together they form a snowflake.

where does fog come from
how does fog form
why is it foggy
what makes it foggy
- Fog is a cloud just above the ground.

why do i hear thunder later
why does thunder come after the flash
why is the thunder after lightning
why is the thunder so late
- Light is much faster than sound. That is why you see the flash first.

what measures temperature
how do you measure temperature
what tells you how warm it is
how do you know how warm it is
- You measure that with a thermometer.

what measures the wind
how do you measure the wind
what tells you how windy it is
how do you know how windy it is
- You measure that with a wind gauge.
`];
