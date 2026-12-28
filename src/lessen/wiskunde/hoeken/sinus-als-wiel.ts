import { les } from '../../les.ts';

export default les({
  slug: "wis-sinus-als-wiel",
  titel: ["Sinus: een draaiend wiel", "Sine: a turning wheel"],
  doel: ["Ontdek dat een sinus gewoon de hoogte van een punt op een draaiend wiel is, en waarom geluid, stroom en spellen er vol mee zitten.", "Discover that a sine is simply the height of a point on a turning wheel, and why sound, electricity and games are full of it."],
  leer: ["Volg een punt op een draaiend wiel: hoe hoog het zit heet de sinus, hoe ver opzij de cosinus. Teken je die hoogte in de tijd, dan krijg je een golf. Zo hangen draaien en golven samen, en zo weet een spel waar je heen loopt.", "Follow a point on a turning wheel: how high it is is called the sine, how far sideways the cosine. If you draw that height over time, you get a wave. That is how turning and waves are connected, and how a game knows where you are walking."],
  kaarten: [
    {
      kop: ["Hoe hoog zit het bakje?", "How high is the cabin?"],
      tekst: ["Stel je een reuzenrad voor met een straal van precies 1. Jij stapt in op dezelfde hoogte als de as en gaat omhoog. Hoe hoog zit je na een stukje draaien? Eerst gaat het snel, dan steeds langzamer, en na een kwart draai zit je bovenin op 1. Daarna zak je weer, tot onder de as. Die hoogte heeft een naam: de sinus van de hoek. Er zit dus niets geheimzinnigs achter dat knopje op de rekenmachine.", "Imagine a Ferris wheel with a radius of exactly 1. You get in at the same height as the axle and go up. How high are you after turning a little? At first it goes fast, then ever more slowly, and after a quarter turn you are at the top, at 1. After that you go down again, to below the axle. That height has a name: the sine of the angle. So there is nothing mysterious behind that button on the calculator."],
      bouwer: ["Hoe ver je opzij van de as zit, heet de cosinus. Aan het begin is die 1 en de sinus 0, bovenin is het precies andersom. Samen geven ze de plek van elk punt op de cirkel.", "How far you are sideways from the axle is called the cosine. At the start it is 1 and the sine 0, at the top it is exactly the other way round. Together they give the place of every point on the circle."],
      maker: ["Vaste waarden om te onthouden: sin 0° = 0, sin 30° = 0,5, sin 45° = 0,707, sin 90° = 1. Omdat het punt op afstand 1 ligt, volgt uit Pythagoras altijd sin² + cos² = 1.", "Fixed values to remember: sin 0° = 0, sin 30° = 0.5, sin 45° = 0.707, sin 90° = 1. Because the point is at distance 1, Pythagoras always gives sin² + cos² = 1."]
    },
    {
      kop: ["Van wiel naar golf", "From wheel to wave"],
      tekst: ["Schrijf nu elke seconde op hoe hoog je bakje zit, en zet die hoogtes naast elkaar. Er verschijnt een vloeiende golf die omhooggaat, omkeert, daalt en opnieuw begint. Eén ronde van het wiel is één golf. Draait het wiel sneller, dan komen de toppen dichter bij elkaar. Is het wiel groter, dan worden ze hoger. Zo teken je een zuivere toon, want ook een stemvork gaat precies zo heen en weer.", "Now write down every second how high your cabin is, and put those heights next to each other. A smooth wave appears that rises, turns, falls and starts again. One turn of the wheel is one wave. If the wheel turns faster, the crests get closer together. If the wheel is larger, they get higher. That is how you draw a pure tone, because a tuning fork goes back and forth in exactly this way."],
      bouwer: ["De hoogte van de golf heet de amplitude en het aantal rondes per seconde de frequentie. Begint een tweede rad een stukje later, dan loopt zijn golf achter. Dat verschil heet de fase.", "The height of the wave is called the amplitude and the number of turns per second the frequency. If a second wheel starts a little later, its wave lags behind. That difference is called the phase."],
      maker: ["y(t) = A × sin(360° × f × t + fase). Een toon van 440 hertz is dus een wiel dat 440 keer per seconde rondgaat. Een geluidschip slaat vaak één ronde op als tabel en leest die sneller of langzamer uit.", "y(t) = A × sin(360° × f × t + phase). So a tone of 440 hertz is a wheel that goes round 440 times a second. A sound chip often stores one turn as a table and reads it out faster or more slowly."]
    },
    {
      kop: ["Stroom die draait", "Electricity that turns"],
      tekst: ["In een dynamo draait echt een wiel: een magneet gaat rond langs een spoel. Staat hij de ene kant op, dan duwt hij de stroom vooruit, een halve draai later achteruit. De spanning uit je stopcontact is daarom geen vast getal, maar een sinus. Vijftig keer per seconde gaat hij heen en weer. Drie spoelen op een derde draai van elkaar geven drie golven na elkaar, en zo komt stroom van een centrale naar de stad.", "In a dynamo there really is a wheel turning: a magnet goes round past a coil. When it faces one way, it pushes the current forwards, half a turn later backwards. So the voltage from your socket is not a fixed number, but a sine. Fifty times a second it goes back and forth. Three coils a third of a turn apart give three waves one after another, and that is how electricity gets from a power station to the city."],
      bouwer: ["De drie golven zijn samen altijd precies nul. Daardoor kan een grote motor er heel gelijkmatig op draaien, en is er voor de terugweg maar een dunne draad nodig.", "The three waves together are always exactly zero. That lets a large motor run on them very evenly, and only a thin wire is needed for the way back."],
      maker: ["Het stopcontact geeft 230 volt als gemiddelde werking. De top van de sinus ligt √2 keer hoger, dus op 325 volt. Reken na: sin 0° + sin 120° + sin 240° = 0 + 0,866 − 0,866 = 0.", "The socket gives 230 volts as its average effect. The peak of the sine is √2 times higher, so at 325 volts. Check: sin 0° + sin 120° + sin 240° = 0 + 0.866 − 0.866 = 0."]
    },
    {
      kop: ["Een stap in een schuine richting", "A step in a slanted direction"],
      tekst: ["In een spel duw je de stick schuin omhoog. Het figuurtje moet 10 stappen zetten, onder een hoek van 30 graden. Maar het scherm kent alleen opzij en omhoog. Dus vraagt het spel aan de cirkel: hoe hoog en hoe ver opzij is een punt op 30 graden? Dat is een halve omhoog en bijna negen tiende opzij. Keer 10 wordt dat 5 omhoog en 8,7 opzij. Zo loopt het figuurtje in elke richting precies even hard.", "In a game you push the stick up at a slant. The character must take 10 steps, at an angle of 30 degrees. But the screen only knows sideways and up. So the game asks the circle: how high and how far sideways is a point at 30 degrees? That is a half up and almost nine tenths sideways. Times 10 that becomes 5 up and 8.7 sideways. That way the character walks exactly equally fast in every direction."],
      bouwer: ["Vergeet een maker dit, dan gaat het mis. Tel je bij schuin lopen gewoon 10 opzij en 10 omhoog op, dan ga je schuin ruim 14 stappen. In oude spellen kon je daardoor schuin sneller rennen dan rechtdoor.", "If a maker forgets this, it goes wrong. If you simply add 10 sideways and 10 up when walking at a slant, you go over 14 steps. In old games you could therefore run faster diagonally than straight ahead."],
      maker: ["Δx = v × cos(h) en Δy = v × sin(h). Voor v = 10 en h = 30° is dat 8,66 en 5. Een drone gebruikt het andersom: uit Δx en Δy vindt hij met de functie atan2(Δy, Δx) welke kant hij op moet.", "Δx = v × cos(h) and Δy = v × sin(h). For v = 10 and h = 30° that is 8.66 and 5. A drone uses it the other way round: from Δx and Δy the function atan2(Δy, Δx) tells it which way to go."]
    },
    {
      kop: ["Elk geluid is een stapel wielen", "Every sound is a stack of wheels"],
      tekst: ["Een viool klinkt anders dan een fluit, ook op dezelfde toon. De golf heeft een andere vorm, met bobbels en scherpe randjes. Nu komt het mooie: elke golf die zich herhaalt, is na te maken door genoeg gewone sinussen op te tellen. Een groot wiel, daarop een kleiner dat sneller draait, en zo verder. Andersom kun je van een geluid uitzoeken welke wielen erin zitten. Dat is precies wat je telefoon doet als hij muziek herkent.", "A violin sounds different from a flute, even on the same note. The wave has a different shape, with bumps and sharp edges. Now comes the beautiful part: every wave that repeats can be copied by adding up enough ordinary sines. A large wheel, on top of it a smaller one that turns faster, and so on. The other way round you can find out which wheels are inside a sound. That is exactly what your phone does when it recognises music."],
      bouwer: ["Dit is het idee van Joseph Fourier, die er begin negentiende eeuw warmte mee uitrekende. MP3, JPEG, wifi en een MRI-scanner gebruiken het allemaal: eerst uit elkaar halen in golven, dan pas rekenen.", "This is the idea of Joseph Fourier, who used it to calculate heat in the early nineteenth century. MP3, JPEG, wifi and an MRI scanner all use it: first take it apart into waves, and only then calculate."],
      maker: ["Een blokgolf is sin(x) + sin(3x) ÷ 3 + sin(5x) ÷ 5 en zo verder. Op de top, bij 90 graden, geven drie termen 1 − 0,333 + 0,2 = 0,867. Met oneindig veel termen wordt dat π ÷ 4 = 0,785.", "A square wave is sin(x) + sin(3x) ÷ 3 + sin(5x) ÷ 5 and so on. At the top, at 90 degrees, three terms give 1 − 0.333 + 0.2 = 0.867. With infinitely many terms that becomes π ÷ 4 = 0.785."]
    }
  ],
  proef: {
    w: "wis-sinus-als-wiel-p",
    kop: ["Proefje: hoogte op het wiel", "Try it: height on the wheel"],
    tekst: ["Je begint rechts, naast de as, en draait omhoog. Hoe hoog zit je?", "You start on the right, beside the axle, and turn upwards. How high are you?"],
    opdracht: ["Kies of het punt boven, op of onder de hoogte van de as zit.", "Choose whether the point is above, at or below the height of the axle."]
  },
  vragen: [
    {
      q: ["Wat is de sinus van een hoek?", "What is the sine of an angle?"],
      opts: [
        ["De hoogte van een punt op een wiel met straal 1", "The height of a point on a wheel with radius 1"],
        ["Het aantal graden dat er in een hele cirkel past", "The number of degrees that fit into a full circle"],
        ["De omtrek van een wiel gedeeld door pi", "The circumference of a wheel divided by pi"],
        ["De tijd die een wiel nodig heeft voor een draai", "The time a wheel needs for one turn"]
      ],
      a: 0,
      why: ["Hoever het punt opzij zit, is de cosinus.", "How far the point is sideways is the cosine."]
    },
    {
      q: ["Een reuzenrad draait twee keer zo snel. Wat gebeurt er met de golf die je tekent?", "A Ferris wheel turns twice as fast. What happens to the wave you draw?"],
      opts: [
        ["De toppen komen dichter bij elkaar", "The crests get closer together"],
        ["De toppen worden twee keer zo hoog", "The crests get twice as high"],
        ["De golf wordt een rechte lijn", "The wave becomes a straight line"],
        ["Er verandert helemaal niets aan de golf", "Nothing changes about the wave at all"]
      ],
      a: 0,
      why: ["Eén draai is één golf. De hoogte hangt van de grootte van het wiel af.", "One turn is one wave. The height depends on the size of the wheel."]
    },
    {
      q: ["Een figuur in een spel loopt schuin, 10 opzij en 10 omhoog per tel. Wat klopt er?", "A character in a game walks diagonally, 10 sideways and 10 up per tick. What is true?"],
      opts: [
        ["Hij gaat sneller dan rechtdoor met 10", "It goes faster than straight ahead at 10"],
        ["Hij gaat precies even snel als rechtdoor", "It goes exactly as fast as straight ahead"],
        ["Hij gaat langzamer dan rechtdoor met 10", "It goes more slowly than straight ahead at 10"],
        ["Hij staat stil, want de stappen heffen elkaar op", "It stands still, because the steps cancel out"]
      ],
      a: 0,
      why: ["De schuine afstand is de wortel van 200, dus ruim 14.", "The slanted distance is the square root of 200, so over 14."]
    }
  ],
  kern: [
    ["De sinus is de hoogte van een punt op een draaiend wiel.", "The sine is the height of a point on a turning wheel."],
    ["Een draaiend wiel in de tijd getekend is een golf.", "A turning wheel drawn over time is a wave."],
    ["Met sinus en cosinus splits je een schuine stap in opzij en omhoog.", "With sine and cosine you split a slanted step into sideways and up."]
  ]
});
