import { les } from '../../les.ts';

export default les({
  slug: "ai-plaatjes-maken-uit-ruis",
  titel: ["Plaatjes maken uit ruis", "Making pictures from noise"],
  doel: ["Ontdek hoe een AI een plaatje maakt dat nog nooit bestond.", "Discover how an AI makes a picture that never existed before."],
  leer: ["Een plaatjesmaker begint met ruis en haalt in kleine stapjes de ruis weg, tot er een plaatje staat.", "A picture maker starts with noise and removes the noise in small steps, until a picture appears."],
  kaarten: [
    {
      kop: ["Ruis toevoegen is makkelijk", "Adding noise is easy"],
      tekst: ["Neem een foto en strooi er een beetje sneeuw overheen, zoals op een oude tv. Nog een beetje, en nog een beetje. Na genoeg stappen zie je alleen nog sneeuw. Dat kan iedereen. Het knappe is de andere kant op: van sneeuw terug naar een plaatje. Een kopje breken kan ook iedereen, het lijmen is de kunst. Toch heb je dat breken nodig: elk plaatje dat je zelf kapotmaakt, is een oefening waarvan je het goede antwoord al kent.", "Take a photo and sprinkle a bit of snow over it, like on an old television. A bit more, and a bit more. After enough steps you only see snow. Anyone can do that. The clever part is the other direction: from snow back to a picture. Anyone can break a cup too; gluing it is the skill. Yet you need the breaking: every picture you spoil yourself is an exercise to which you already know the right answer."],
      bouwer: ["De sneeuw heet ruis: bij elk pixel een willekeurig getal optellen. Het kapotmaken gebeurt in veel kleine stappen, vaak duizend. Omdat je zelf de ruis toevoegt, weet je precies welke getallen dat waren. Dat zijn de labels, dus je hebt geen mens nodig om iets bij de plaatjes te schrijven.", "The snow is called noise: adding a random number to every pixel. The breaking happens in many small steps, often a thousand. Because you add the noise yourself, you know exactly which numbers they were. Those are the labels, so no person has to write anything with the pictures."],
      maker: ["Ruis is hier willekeurige getallen per puntje. Bij stap t is het plaatje xₜ = √ᾱₜ · x₀ + √(1 − ᾱₜ) · ε, met ε ruis en ᾱₜ een getal dat van 1 naar 0 zakt. Dat heet het voorwaartse proces.", "Noise here is random numbers per dot. At step t the picture is xₜ = √ᾱₜ · x₀ + √(1 − ᾱₜ) · ε, with ε noise and ᾱₜ a number that drops from 1 to 0. That is called the forward process."]
    },
    {
      kop: ["Leren ruis weg te halen", "Learning to remove noise"],
      tekst: ["Een netwerk oefent op miljoenen plaatjes met sneeuw erop. Elke keer is de vraag: welke sneeuw zit er bovenop? Na genoeg oefenen kan het in elk sneeuwplaatje een stukje sneeuw aanwijzen en weghalen. Een klein beetje beter, stap na stap. Zo’n netwerk heet een diffusiemodel. Geef je het alleen sneeuw, zonder plaatje eronder, dan haalt het toch steeds iets weg, en ontstaat er vanzelf een beeld dat nog niet bestond.", "A network practises on millions of pictures with snow on them. Each time the question is: which snow is on top? After enough practice it can point out and remove a bit of snow in any snowy picture. A little bit better, step after step. A network like that is called a diffusion model. If you give it only snow, without a picture underneath, it still keeps removing something, and an image that did not exist yet appears by itself."],
      bouwer: ["Het netwerk voorspelt voor elk pixel hoeveel ruis erin zit, en krijgt erbij hoeveel ruis er ongeveer op zit. De fout is het verschil met de echte ruis, in het kwadraat. Bij het maken gaat het vaak in 20 tot 50 stappen van pure ruis naar beeld, veel minder dan bij het oefenen.", "The network predicts for every pixel how much noise is in it, and is told roughly how much noise there is. The error is the difference with the real noise, squared. When making a picture it often takes 20 to 50 steps from pure noise to image, far fewer than in training."],
      maker: ["Het netwerk ε_θ(xₜ, t) voorspelt de ruis; de verliesfunctie is ‖ε − ε_θ(xₜ, t)‖². Bij het maken begin je met pure ruis en trek je in vele stappen telkens een deel van de voorspelde ruis af. Dit is een diffusiemodel.", "The network ε_θ(xₜ, t) predicts the noise; the loss function is ‖ε − ε_θ(xₜ, t)‖². When making, you start with pure noise and subtract part of the predicted noise in many steps. This is a diffusion model."]
    },
    {
      kop: ["Een tekst stuurt de richting", "A text steers the direction"],
      tekst: ["Typ je ‘een kat op de maan’, dan krijgt het netwerk die woorden als getallen mee. Bij elke stap haalt het de sneeuw zo weg dat het meer op een kat op de maan gaat lijken. Andere sneeuw aan het begin geeft een ander plaatje. In dit proefje spiekt de computer: hij weet al welk plaatje het wordt. AI die zo iets nieuws maakt, een plaatje of een tekst, heet generatieve AI.", "If you type ‘a cat on the moon’, the network gets those words as numbers. At each step it removes the snow so that it looks more like a cat on the moon. Different snow at the start gives a different picture. In this experiment the computer cheats: it already knows which picture it will be. AI that makes something new like this, a picture or a text, is called generative AI."],
      bouwer: ["Je tekst wordt eerst een rij embeddings, en via aandacht kijkt elk stukje van het beeld naar die woorden. Het begingetal waarmee de ruis gemaakt wordt heet de seed. Dezelfde seed met dezelfde tekst geeft hetzelfde plaatje. Zo kun je één woord veranderen en de rest bijna gelijk houden.", "Your text first becomes a row of embeddings, and through attention each piece of the image looks at those words. The starting number the noise is made from is called the seed. The same seed with the same text gives the same picture. That way you can change one word and keep the rest almost the same."],
      maker: ["De tekst gaat als embedding het netwerk in, vaak via aandacht (cross-attention). Omdat het model alleen het stappen ruis weghalen leerde, maakt het nieuwe combinaties, maar het kan ook stijlen of stukjes van zijn oefenplaatjes nadoen.", "The text goes into the network as an embedding, often via attention (cross-attention). Because the model only learned the steps of removing noise, it makes new combinations, but it can also imitate styles or bits of its training pictures."]
    },
    {
      kop: ["Stap voor stap", "Step by step"],
      tekst: ["Een diffusiemodel haalt de sneeuw niet in één keer weg, maar in tientallen kleine stappen. Bij elke stap rekent het hele netwerk één keer. Meer stappen geven vaak een mooier plaatje, maar kosten meer tijd. Daarom duurt een plaatje maken langer dan een zin schrijven. Sommige apps laten je meekijken: eerst zie je vage vlekken, dan een vorm, en pas op het laatst krijgt het gezicht ogen. Zo werkt een beeldhouwer ook, van grof naar fijn.", "A diffusion model does not remove the snow in one go, but in dozens of small steps. At every step the whole network calculates once. More steps often give a nicer picture, but take more time. That is why making a picture takes longer than writing a sentence. Some apps let you watch: first you see vague patches, then a shape, and only at the end does the face get eyes. A sculptor works like that too, from rough to fine."],
      bouwer: ["Bij het oefenen gebruikt men vaak 1000 kleine stapjes ruis. Bij het maken van een plaatje slaat een slimme rekenregel er veel over, zodat 20 tot 50 stappen genoeg zijn.", "During practice 1000 small steps of noise are often used. When making a picture, a clever rule skips many of them, so 20 to 50 steps are enough."],
      maker: ["Grote beeldmodellen werken niet op de pixels zelf, maar op een kleinere samenvatting ervan: een plaatje van 1024 bij 1024 wordt bijvoorbeeld 128 bij 128 bij 4 getallen. Dat scheelt veel rekenwerk. Aan het eind maakt een apart netwerk er weer pixels van.", "Large image models do not work on the pixels themselves, but on a smaller summary of them: a 1024 by 1024 picture becomes, for example, 128 by 128 by 4 numbers. That saves a lot of calculation. At the end a separate network turns it back into pixels."]
    },
    {
      kop: ["Echt of gemaakt?", "Real or made?"],
      tekst: ["Gemaakte plaatjes zijn soms niet van echte foto’s te onderscheiden. Vroeger verraadden handen met zes vingers of rare letters een AI-plaatje, maar dat wordt steeds beter. Daarom komen er afspraken om plaatjes te merken: met een onzichtbaar watermerk, of met een label over waar het plaatje vandaan komt. Kijk dus vooral wie het deelt, en of anderen hetzelfde laten zien.", "Made pictures are sometimes impossible to tell from real photos. Hands with six fingers or strange letters used to give away an AI picture, but it keeps getting better. That is why there are agreements to mark pictures: with an invisible watermark, or with a label saying where the picture comes from. So above all look at who shares it, and whether others show the same."],
      bouwer: ["Er zijn twee soorten merken. Een watermerk zit verstopt in de pixels zelf. Gegevens over de herkomst staan naast het plaatje in het bestand. Die gegevens zijn makkelijk kwijt, bijvoorbeeld door een schermafdruk te maken.", "There are two kinds of marks. A watermark is hidden in the pixels themselves. Details about the origin sit next to the picture in the file. Those details are easily lost, for example by taking a screenshot."],
      maker: ["Een open afspraak koppelt een ondertekend bewijs van herkomst aan een bestand. Onzichtbare watermerken overleven bijsnijden en inpakken beter. De Europese AI-verordening verplicht makers van AI die beelden maakt, om die beelden herkenbaar te maken als gemaakt.", "An open standard attaches a signed proof of origin to a file. Invisible watermarks survive cropping and packing better. The European AI Act requires makers of AI that creates images to make those images recognisable as made."]
    },
    {
      kop: ["Rekenen op een klein plaatje", "Calculating on a small picture"],
      tekst: ["Een plaatje van 512 bij 512 puntjes heeft per puntje drie getallen: rood, groen en blauw. Samen zijn dat 512 × 512 × 3 = 786.432 getallen. Al die getallen tientallen keren ontruisen kost veel rekenwerk. Daarom pakt een slimme plaatjesmaker het plaatje eerst in tot een klein raster van 64 bij 64 met 4 getallen per vakje: 16.384 getallen, 48 keer minder. Daarop haalt hij de ruis weg. Aan het eind pakt een ander netwerk het weer uit.", "A picture of 512 by 512 dots has three numbers per dot: red, green and blue. Together that is 512 × 512 × 3 = 786,432 numbers. Denoising all those numbers dozens of times takes a lot of calculation. That is why a clever image maker first packs the picture into a small grid of 64 by 64 with 4 numbers per square: 16,384 numbers, 48 times fewer. It removes the noise on that. At the end another network unpacks it again."],
      bouwer: ["Een inpakker leert een plaatje samen te vatten in een kleine ruimte en terug te zetten. De ruis wordt in die kleine ruimte weggehaald: 64 × 64 × 4 in plaats van 512 × 512 × 3. Dat is 48 keer minder getallen per stap, en het resultaat ziet er bijna even goed uit.", "A packer learns to summarise a picture in a small space and to restore it. The noise is removed in that small space: 64 × 64 × 4 instead of 512 × 512 × 3. That is 48 times fewer numbers per step, and the result looks almost as good."],
      maker: ["Latente diffusie: een variationele autoencoder comprimeert 512 × 512 × 3 naar een latent van 64 × 64 × 4 (factor 8 per zijde). Het ontruisingsnetwerk werkt in die latente ruimte; de decoder zet het resultaat terug naar pixels. Stable Diffusion werkt zo.", "Latent diffusion: a variational autoencoder compresses 512 × 512 × 3 into a latent of 64 × 64 × 4 (factor 8 per side). The denoising network works in that latent space; the decoder turns the result back into pixels. Stable Diffusion works this way."]
    },
    {
      kop: ["Ook filmpjes en geluid", "Videos and sound too"],
      tekst: ["Hetzelfde idee werkt voor filmpjes. Dan begint de maker met ruis voor alle beeldjes tegelijk, en haalt hij de ruis zo weg dat de beeldjes bij elkaar passen. Een bal moet in het volgende beeldje een stukje verder zijn, niet ineens ergens anders. Dat is veel lastiger dan één plaatje, en kost veel meer rekenwerk. Ook muziek en stemmen worden zo gemaakt.", "The same idea works for videos. Then the maker starts with noise for all the frames at once, and removes the noise so that the frames fit together. A ball has to be a bit further along in the next frame, not suddenly somewhere else. That is much harder than one picture, and takes much more calculation. Music and voices are made this way too."],
      bouwer: ["Bij een filmpje ontruist het netwerk een blok van tijd, hoogte en breedte tegelijk. Aandacht over de tijd zorgt dat dingen in het volgende beeldje kloppen met het vorige. Een paar seconden film is al tientallen keren zoveel getallen als één plaatje.", "For a video the network denoises a block of time, height and width at once. Attention across time makes sure things in the next frame match the previous one. A few seconds of film are already dozens of times as many numbers as one picture."],
      maker: ["Videodiffusiemodellen werken op spatiotemporele latenten, vaak verdeeld in patches over tijd en ruimte, met een transformer als ontruiser. Temporele consistentie komt uit aandacht over frames. Voor audio ontruist men spectrogrammen of latenten van een audio-codec.", "Video diffusion models work on spatiotemporal latents, often split into patches over time and space, with a transformer as the denoiser. Temporal consistency comes from attention across frames. For audio people denoise spectrograms or latents of an audio codec."]
    }
  ],
  proef: {
    w: "ruis",
    kop: ["Proefje: haal de ruis weg", "Try it: remove the noise"],
    tekst: ["Kies wat je wilt maken en schuif van stap 0 (alleen ruis) naar stap 10. Met Nieuwe ruis begin je met andere sneeuw.", "Choose what you want to make and slide from step 0 (only noise) to step 10. With New noise you start with different snow."],
    opdracht: ["Maak twee verschillende plaatjes helemaal af.", "Finish two different pictures completely."]
  },
  vragen: [
    {
      q: ["Waar begint een plaatjesmaker mee?", "What does a picture maker start with?"],
      opts: [
        ["Met ruis, zoals sneeuw op een tv", "With noise, like snow on a television"],
        ["Met een foto van internet", "With a photo from the internet"],
        ["Met een wit vel", "With a white sheet"],
        ["Met de meest gebruikte letter uit de tekst", "With the most common letter in the text"]
      ],
      a: 0,
      why: ["Daarna haalt het stap voor stap de ruis weg.", "Then it removes the noise step by step."]
    },
    {
      q: ["Wat heeft het netwerk geleerd?", "What has the network learned?"],
      opts: [
        ["Welke ruis er op een plaatje zit", "Which noise is on a picture"],
        ["Alle plaatjes uit zijn hoofd", "All pictures by heart"],
        ["Hoe je een tv repareert", "How to repair a television"],
        ["Hoe het één vaste kleur aan elk pixelnummer geeft", "How to give one fixed colour to each pixel number"]
      ],
      a: 0,
      why: ["Wie de ruis kan aanwijzen, kan hem weghalen.", "Whoever can point out the noise can remove it."]
    },
    {
      q: ["Waarom geeft dezelfde tekst steeds een ander plaatje?", "Why does the same text give a different picture each time?"],
      opts: [
        ["Het begint elke keer met andere ruis", "It starts with different noise each time"],
        ["Het netwerk is elke keer anders", "The network is different each time"],
        ["Het vergeet de tekst", "It forgets the text"],
        ["Dezelfde ruis maakt altijd verschillende plaatjes, ook met alle instellingen gelijk", "The same noise always makes different pictures even with all settings unchanged"]
      ],
      a: 0,
      why: ["Andere sneeuw aan het begin, ander plaatje aan het eind.", "Different snow at the start, different picture at the end."]
    }
  ],
  kern: [
    ["Een plaatjesmaker begint met ruis, zoals sneeuw op een oude tv.", "An image maker starts with noise, like snow on an old television."],
    ["Het netwerk heeft geleerd in kleine stapjes de ruis weg te halen.", "The network has learned to remove the noise in small steps."],
    ["Jouw tekst stuurt welke kant het plaatje op gaat.", "Your text steers which way the picture goes."]
  ]
});
