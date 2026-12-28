import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-ruis-toevoegen-uitgerekend",
  titel: ["Ruis toevoegen, uitgerekend", "Adding noise, calculated"],
  doel: ["Reken uit hoe een plaatje stap voor stap in ruis verandert, en wat een netwerk daarvan leert.", "Calculate how a picture turns into noise step by step, and what a network learns from that."],
  leer: ["Een diffusiemodel leert bij elke hoeveelheid ruis te raden welke ruis erop zit. Met een vast schema weet je precies hoeveel beeld en hoeveel ruis er in elke stap zit.", "A diffusion model learns to guess at every amount of noise which noise is on it. With a fixed schedule you know exactly how much picture and how much noise there is in every step."],
  kaarten: [
    {
      kop: ["Kapotmaken is makkelijk", "Breaking is easy"],
      tekst: ["Een plaatje is een tabel met getallen. Tel je bij elk getal een klein beetje toeval op, dan wordt het plaatje iets korreliger. Doe dat duizend keer, dan is er niets meer van over: alleen nog sneeuw. Die kant op is het makkelijk. Een diffusiemodel leert de weg terug. Omdat je zelf weet wat je erbij gooide, kun je achteraf precies nakijken of het goed raadde. Zo heb je onbeperkt oefenstof, zonder dat iemand iets hoeft te beschrijven.", "A picture is a table of numbers. If you add a little bit of chance to every number, the picture gets a little grainier. Do that a thousand times, and nothing is left of it: only snow. That direction is easy. A diffusion model learns the way back. Because you know yourself what you threw in, you can check exactly afterwards whether it guessed right. That gives you unlimited practice material, without anyone having to describe anything."],
      bouwer: ["De ruis is normaal verdeeld: meestal klein, soms groot, gemiddeld 0. Elke stap maakt het plaatje ook een heel klein beetje zwakker, zodat het totaal niet steeds groter wordt. Na 1000 stappen is elke pixel gewoon een toevalsgetal.", "The noise is normally distributed: usually small, sometimes large, 0 on average. Every step also makes the picture a tiny bit weaker, so the total does not keep growing. After 1000 steps every pixel is just a random number."],
      maker: ["Per stap: xₜ = √(1 − βₜ) × xₜ₋₁ + √βₜ × ε, met ε uit N(0, 1) en een kleine βₜ. De variantie blijft dan 1 als het plaatje met variantie 1 begon. Zo beschreven in het DDPM-artikel uit 2020.", "Per step: xₜ = √(1 − βₜ) × xₜ₋₁ + √βₜ × ε, with ε from N(0, 1) and a small βₜ. The variance then stays 1 if the picture started with variance 1. Described this way in the DDPM paper from 2020."]
    },
    {
      kop: ["In één keer naar stap t", "To step t in one go"],
      tekst: ["Je hoeft die duizend stappen niet echt te doen. Je mengt beeld en ruis in één keer. Hoeveel van het beeld over is, heet ᾱ (alfa-streep). Neem ᾱ = 0,5: half beeld, half ruis. Je vermenigvuldigt niet met 0,5 maar met de wortel ervan, 0,71. Zo blijft de pixel gemiddeld even sterk, want 0,71 × 0,71 + 0,71 × 0,71 is weer 1. Een pixel van 0,8 met ruis −0,5 wordt dan 0,71 × 0,8 + 0,71 × −0,5 = 0,21. Dat scheelt enorm: anders moest je voor elk oefenplaatje honderden keren rekenen.", "You do not really have to do those thousand steps. You mix picture and noise in one go. How much of the picture is left is called ᾱ (alpha bar). Take ᾱ = 0.5: half picture, half noise. You do not multiply by 0.5 but by its square root, 0.71. That way the pixel stays equally strong on average, because 0.71 × 0.71 + 0.71 × 0.71 is 1 again. A pixel of 0.8 with noise −0.5 then becomes 0.71 × 0.8 + 0.71 × −0.5 = 0.21. That saves a great deal: otherwise you would have to calculate hundreds of times for each practice picture."],
      bouwer: ["ᾱ is het product van alle (1 − β) tot en met stap t. Omdat het optellen van normale ruis weer normale ruis geeft, kun je alle kleine stapjes samennemen tot één. Zo kun je bij het oefenen elke stap meteen maken.", "ᾱ is the product of all (1 − β) up to step t. Because adding normal noise gives normal noise again, you can combine all the small steps into one. That way you can make any step immediately when practising."],
      maker: ["q(xₜ | x₀) = N(√ᾱₜ × x₀, (1 − ᾱₜ) × I). De kwadraten van de twee factoren tellen op tot 1, dus de spreiding blijft gelijk. Dat is waarom het √ is en niet gewoon ᾱ.", "q(xₜ | x₀) = N(√ᾱₜ × x₀, (1 − ᾱₜ) × I). The squares of the two factors add up to 1, so the spread stays the same. That is why it is √ and not simply ᾱ."]
    },
    {
      kop: ["Het schema", "The schedule"],
      tekst: ["Hoe snel het beeld verdwijnt, ligt vast in een schema. Een veelgebruikt schema gebruikt een cosinus. Dat is de hoogte van een wijzer die van rechtop naar plat draait: rechtop is 1, plat is 0. In duizend stappen draait de wijzer 90 graden, en ᾱ is zijn hoogte keer zichzelf. Halverwege, bij stap 500, staat hij schuin op 45 graden: hoogte 0,71, dus ᾱ = 0,71 × 0,71 = 0,5. Beeld en ruis zijn dan even sterk. In het begin zakt de wijzer nauwelijks, dus verdwijnt het beeld langzaam. In het midden gaat het sneller.", "How fast the picture disappears is fixed in a schedule. A common schedule uses a cosine. That is the height of a hand that turns from upright to flat: upright is 1, flat is 0. In a thousand steps the hand turns 90 degrees, and ᾱ is its height times itself. Halfway, at step 500, it is slanted at 45 degrees: height 0.71, so ᾱ = 0.71 × 0.71 = 0.5. Picture and noise are then equally strong. At the start the hand hardly drops, so the picture disappears slowly. In the middle it goes faster."],
      bouwer: ["Als formule: ᾱ = cos²(90° × t ÷ 1000). De verhouding ᾱ ÷ (1 − ᾱ) heet de signaal-ruisverhouding. Bij stap 400 is die 1,9, bij 500 precies 1 en bij 600 nog 0,53. Het eerste schema was recht (lineair) en maakte de plaatjes te snel kapot, zodat de laatste honderden stappen bijna niets meer leerden.", "As a formula: ᾱ = cos²(90° × t ÷ 1000). The ratio ᾱ ÷ (1 − ᾱ) is called the signal-to-noise ratio. At step 400 it is 1.9, at 500 exactly 1 and at 600 still 0.53. The first schedule was straight (linear) and broke the pictures too fast, so that the last hundreds of steps taught almost nothing."],
      maker: ["Men tekent schema’s vaak als de logaritme van de signaal-ruisverhouding tegen t. Grotere plaatjes hebben meer ruis nodig om echt onherkenbaar te worden, omdat naburige pixels samen het beeld nog verraden. Daarom schuift men het schema op bij hogere resolutie.", "Schedules are often drawn as the logarithm of the signal-to-noise ratio against t. Bigger pictures need more noise to become truly unrecognisable, because neighbouring pixels together still give the picture away. That is why the schedule is shifted at higher resolution."]
    },
    {
      kop: ["Wat het netwerk oefent", "What the network practises"],
      tekst: ["De oefening gaat zo: neem een echt plaatje, kies een willekeurige stap t, trek ruis en maak het ruizige plaatje met de formule. Geef het netwerk het ruizige plaatje en het getal t. Het moet de ruis raden die je erop deed. De fout is het verschil in het kwadraat. Dat gaat miljoenen keren zo door, met steeds een ander plaatje en een andere stap. Meer trucs zitten er in het oefenen niet.", "The exercise goes like this: take a real picture, pick a random step t, draw noise and make the noisy picture with the formula. Give the network the noisy picture and the number t. It has to guess the noise you put on it. The error is the difference squared. That goes on millions of times, each time with a different picture and a different step. There are no more tricks to the training."],
      bouwer: ["Omdat je de ruis zelf maakte, ken je het goede antwoord altijd. Er zijn dus geen labels van mensen nodig, alleen veel plaatjes. Elk plaatje levert duizend verschillende oefeningen op, één per stap.", "Because you made the noise yourself, you always know the right answer. So no labels from people are needed, only many pictures. Every picture yields a thousand different exercises, one per step."],
      maker: ["L = ‖ε − ε_θ(xₜ, t)‖². Gelijkwaardig kun je het schone beeld of een mengsel (v = √ᾱ × ε − √(1 − ᾱ) × x₀) laten voorspellen; dat laatste is stabieler bij veel ruis. Het gewicht per stap bepaalt waar het netwerk het hardst op let.", "L = ‖ε − ε_θ(xₜ, t)‖². Equivalently you can let it predict the clean picture or a mix (v = √ᾱ × ε − √(1 − ᾱ) × x₀); the latter is more stable with lots of noise. The weight per step determines what the network pays most attention to."]
    },
    {
      kop: ["Terugrekenen", "Calculating back"],
      tekst: ["Weet je de ruis, dan draai je de som gewoon om. De pixel werd 0,71 × beeld + 0,71 × ruis = 0,21, met ruis −0,5. Haal eerst de ruis eraf: 0,21 + 0,71 × 0,5 is ongeveer 0,57. Deel dan door 0,71 en je hebt het beeld terug: 0,8. Maar de gok van het netwerk is nooit perfect. Bij veel ruis is er weinig beeld over en deel je door een klein getal. Een kleine fout in de ruis wordt dan een grote fout in het beeld. Daarom ga je in kleine stappen terug, en gok je onderweg steeds opnieuw.", "If you know the noise, you simply turn the sum around. The pixel became 0.71 × picture + 0.71 × noise = 0.21, with noise −0.5. First take the noise off: 0.21 + 0.71 × 0.5 is about 0.57. Then divide by 0.71 and you have the picture back: 0.8. But the network’s guess is never perfect. With lots of noise little of the picture is left and you divide by a small number. A small error in the noise then becomes a large error in the picture. That is why you go back in small steps, and guess again each time on the way."],
      bouwer: ["Bij ᾱ = 0,01 deel je door 0,1: een fout van 0,1 in de ruis wordt bijna 1 in het beeld. Daarom haal je bij het maken niet alles in één keer weg, maar telkens een beetje, en kijk je dan opnieuw.", "At ᾱ = 0.01 you divide by 0.1: an error of 0.1 in the noise becomes almost 1 in the picture. That is why when generating you do not remove everything at once, but a little each time, and then look again."],
      maker: ["De schatting van x₀ in één keer is wazig: het gemiddelde van alle plaatjes die bij deze ruis passen. Kleine stappen laten het netwerk die keuze geleidelijk maken. De voorspelde ruis is ook een schatting van de score ∇ log p(xₜ).", "The one-shot estimate of x₀ is blurry: the average of all pictures that fit this noise. Small steps let the network make that choice gradually. The predicted noise is also an estimate of the score ∇ log p(xₜ)."]
    },
    {
      kop: ["Welk netwerk raadt de ruis?", "Which network guesses the noise?"],
      tekst: ["Lang was het een U-vormig netwerk: eerst steeds kleiner en grover, dan weer groter en fijner, met bruggetjes tussen dezelfde maten. Zo ziet het zowel het grote geheel als de kleine korrels. Nieuwere beeldmakers gebruiken een transformer die het plaatje in stukjes leest, net als een taalmodel woorden. Welk stapnummer het is, krijgt het er altijd bij.", "For a long time it was a U-shaped network: first smaller and coarser, then bigger and finer again, with little bridges between the same sizes. That way it sees both the big picture and the small grains. Newer image makers use a transformer that reads the picture in pieces, just like a language model reads words. It is always told which step number it is."],
      bouwer: ["Het U-vormige netwerk heet U-Net. Het stapgetal t gaat er als rij getallen in, zodat het weet hoeveel ruis het moet verwachten. De transformer-versie heet een diffusietransformer en groeit beter mee met meer rekenkracht.", "The U-shaped network is called a U-Net. The step number t goes in as a row of numbers, so it knows how much noise to expect. The transformer version is called a diffusion transformer and scales better with more computing power."],
      maker: ["t wordt een sinusvormige embedding die de normalisatie per laag bijstelt (schaal en verschuiving). Bij een diffusietransformer zijn het stukjes van 2 × 2 in een gecomprimeerde ruimte, zodat het aantal stukjes klein blijft.", "t becomes a sinusoidal embedding that adjusts the normalisation per layer (scale and shift). In a diffusion transformer the pieces are 2 × 2 in a compressed space, so the number of pieces stays small."]
    },
    {
      kop: ["Reken het na: één pixel", "Work it out: one pixel"],
      tekst: ["Neem een pixel met waarde 1, en een stap waar nog 0,64 van het beeld over is. Dan telt het beeld mee met de wortel van 0,64, dat is 0,8. De ruis telt mee met de wortel van 1 − 0,64, dat is 0,6. Trek je als ruis 0,5, dan wordt de pixel 0,8 × 1 + 0,6 × 0,5 = 1,1. Het netwerk ziet alleen 1,1 en moet raden welk deel ruis was. Met alle pixels samen lukt dat.", "Take a pixel with value 1, and a step where 0.64 of the image is left. Then the image counts with the square root of 0.64, which is 0.8. The noise counts with the square root of 1 − 0.64, which is 0.6. If you draw 0.5 as noise, the pixel becomes 0.8 × 1 + 0.6 × 0.5 = 1.1. The network only sees 1.1 and has to guess which part was noise. With all the pixels together it can."],
      bouwer: ["De pixel is √ᾱ × beeld + √(1 − ᾱ) × ruis. Met ᾱ = 0,64 is dat 0,8 × 1 + 0,6 × 0,5 = 1,1. Raadt het netwerk de ruis 0,5 goed, dan rekent het terug: (1,1 − 0,6 × 0,5) ÷ 0,8 = 1. Dat is het oorspronkelijke beeld.", "The pixel is √ᾱ × image + √(1 − ᾱ) × noise. With ᾱ = 0.64 that is 0.8 × 1 + 0.6 × 0.5 = 1.1. If the network guesses the noise 0.5 correctly, it calculates back: (1.1 − 0.6 × 0.5) ÷ 0.8 = 1. That is the original image."],
      maker: ["x_t = √ᾱ_t · x₀ + √(1 − ᾱ_t) · ε. Omdat 0,8² + 0,6² = 1 blijft de variantie gelijk (variance preserving). De signaal-ruisverhouding is ᾱ/(1 − ᾱ) = 0,64/0,36 ≈ 1,78; schema’s worden vaak beschreven met de logaritme van die verhouding.", "x_t = √ᾱ_t · x₀ + √(1 − ᾱ_t) · ε. Because 0.8² + 0.6² = 1 the variance stays the same (variance preserving). The signal-to-noise ratio is ᾱ/(1 − ᾱ) = 0.64/0.36 ≈ 1.78; schedules are often described with the logarithm of that ratio."]
    }
  ],
  proef: {
    w: "diepRuis",
    kop: ["Proefje: hoeveel ruis is het?", "Try it: how much noise is it?"],
    tekst: ["Een plaatje van 8 bij 8 met steeds meer ruis volgens het cosinusschema. Schuif de stap en kijk hoe sterk het beeld nog is tegenover de ruis.", "A picture of 8 by 8 with more and more noise according to the cosine schedule. Slide the step and see how strong the picture still is compared to the noise."],
    opdracht: ["Zoek de stap waarbij beeld en ruis even sterk zijn.", "Find the step at which picture and noise are equally strong."]
  },
  vragen: [
    {
      q: ["Een pixel van 1 krijgt ruis 0 bij ᾱ = 0,25. Wat wordt de pixel?", "A pixel of 1 gets noise 0 at ᾱ = 0.25. What does the pixel become?"],
      opts: [
        ["0,5", "0.5"],
        ["0,25", "0.25"],
        ["1", "1"],
        ["0,75", "0.75"]
      ],
      a: 0,
      why: ["√0,25 × 1 + √0,75 × 0 = 0,5. Het beeld telt met de wortel van ᾱ.", "√0.25 × 1 + √0.75 × 0 = 0.5. The picture counts with the square root of ᾱ."]
    },
    {
      q: ["Wat moet het netwerk bij het oefenen raden?", "What does the network have to guess when practising?"],
      opts: [
        ["De ruis die op het plaatje gezet is", "The noise that was put on the picture"],
        ["Welk woord er onder het plaatje stond", "Which word was under the picture"],
        ["Hoeveel stappen er nog komen", "How many steps are still to come"],
        ["Of het plaatje echt of nep is", "Whether the picture is real or fake"]
      ],
      a: 0,
      why: ["Het krijgt het ruizige plaatje en de stap, en raadt de ruis. Die ken je zelf, dus er zijn geen labels nodig.", "It gets the noisy picture and the step, and guesses the noise. You know it yourself, so no labels are needed."]
    },
    {
      q: ["Waarom haal je de ruis niet in één keer weg?", "Why do you not remove the noise in one go?"],
      opts: [
        ["Een kleine gokfout wordt bij veel ruis groot", "A small guessing error grows big with lots of noise"],
        ["Het netwerk mag maar één pixel per stap veranderen", "The network may only change one pixel per step"],
        ["De formule werkt alleen bij stap 500", "The formula only works at step 500"],
        ["Dan wordt het plaatje te groot voor het geheugen", "Then the picture becomes too big for the memory"]
      ],
      a: 0,
      why: ["Je deelt door √ᾱ, en dat is klein bij veel ruis. Kleine stappen houden de fout klein.", "You divide by √ᾱ, and that is small with lots of noise. Small steps keep the error small."]
    },
    {
      q: ["Zet één oefenstap van een diffusiemodel in de goede volgorde.", "Put one practice step of a diffusion model in the right order."],
      opts: [
        ["Neem een echt plaatje en kies een stap t", "Take a real picture and choose a step t"],
        ["Trek ruis en maak het ruizige plaatje", "Draw noise and make the noisy picture"],
        ["Laat het netwerk de ruis raden", "Let the network guess the noise"],
        ["Stel de gewichten bij met het verschil", "Adjust the weights with the difference"]
      ],
      why: ["Eerst het voorbeeld maken, dan raden, dan bijstellen met de fout.", "First make the example, then guess, then adjust with the error."],
      kind: "order"
    }
  ],
  kern: [
    ["Na t stappen is een pixel √ᾱ keer het beeld plus √(1 − ᾱ) keer ruis.", "After t steps a pixel is √ᾱ times the picture plus √(1 − ᾱ) times noise."],
    ["Het netwerk oefent door bij elke hoeveelheid ruis de ruis te raden.", "The network practises by guessing the noise at every amount of noise."],
    ["Bij veel ruis wordt een kleine gokfout groot, dus je haalt de ruis in stapjes weg.", "With lots of noise a small guessing error becomes big, so you remove the noise in steps."]
  ]
});
