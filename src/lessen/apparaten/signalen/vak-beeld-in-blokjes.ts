import { les } from '../../les.ts';

export default les({
  slug: "app-vak-beeld-in-blokjes",
  titel: ["Beeld in blokjes", "Pictures in blocks"],
  doel: ["Ontdek hoe een foto tien keer kleiner wordt door hem in blokjes van golfjes te beschrijven.", "Discover how a photo becomes ten times smaller by describing it in blocks of little waves."],
  leer: ["Een foto wordt opgedeeld in blokjes van 8 bij 8 pixels. Elk blokje wordt beschreven als een som van 64 vaste patroontjes: van egaal tot fijne streepjes. In een gewone foto zijn de fijne patroontjes bijna nul. Die rond je af naar nul, en dan schrijf je alleen de paar getallen op die overblijven.", "A photo is divided into blocks of 8 by 8 pixels. Each block is described as a sum of 64 fixed patterns: from flat to fine stripes. In an ordinary photo the fine patterns are almost zero. You round those to zero, and then write down only the few numbers that remain."],
  kaarten: [
    {
      kop: ["Blokjes van 64", "Blocks of 64"],
      tekst: ["Een foto wordt eerst in blokjes van 8 bij 8 pixels geknipt: 64 getallen per blokje. Elk blokje gaat apart door dezelfde rekensom. Daarom zie je bij een te klein gemaakte foto soms vierkantjes. Zo’n klein blokje heeft een voordeel: de kleur is er bijna overal hetzelfde. Een stukje lucht is gewoon blauw, een stukje muur gewoon wit. En iets wat bijna overal gelijk is, kun je met heel weinig getallen opschrijven.", "A photo is first cut into blocks of 8 by 8 pixels: 64 numbers per block. Each block goes separately through the same calculation. That is why you sometimes see little squares in a photo made too small. Such a small block has an advantage: the colour is nearly the same all over. A piece of sky is simply blue, a piece of wall simply white. And something that is nearly the same all over can be written down in very few numbers."],
      bouwer: ["Kleur wordt eerst gesplitst in helderheid en kleur. Je oog ziet scherpte vooral in helderheid, dus de kleur mag op halve scherpte. Dat scheelt al de helft.", "Colour is first split into brightness and colour. Your eye sees sharpness mainly in brightness, so the colour may be at half sharpness. That alone saves half."],
      maker: ["Deze manier van kleiner maken is de basis van JPEG, uit 1992, en van de meeste videoformaten. Nieuwere formaten gebruiken blokjes van verschillende maat.", "This way of making smaller is the basis of JPEG, from 1992, and of most video formats. Newer formats use blocks of different sizes."]
    },
    {
      kop: ["Patroontjes in plaats van pixels", "Patterns instead of pixels"],
      tekst: ["Net zoals een geluid een som van tonen is, is een blokje een som van patroontjes: helemaal egaal, een langzaam verloop, en steeds fijnere streepjes en ruitjes. Met 64 patroontjes kun je elk blokje precies namaken. Voor elk patroontje schrijf je dan alleen op hoe sterk het meedoet. Er is op dat moment nog niets weggegooid: het zijn evenveel getallen als eerst, alleen anders gezegd. De winst komt pas in de volgende stap.", "Just as a sound is a sum of tones, a block is a sum of patterns: completely flat, a slow gradient, and ever finer stripes and checks. With 64 patterns you can recreate any block exactly. For each pattern you then only write down how strongly it takes part. Nothing has been thrown away yet at this point: there are as many numbers as before, just said differently. The gain only comes in the next step."],
      bouwer: ["Je rekent uit hoeveel van elk patroontje erin zit, net zoals bij tonen: blokje en patroon pixel voor pixel vermenigvuldigen en optellen. Dat geeft 64 nieuwe getallen.", "You work out how much of each pattern is in it, just as with tones: multiply block and pattern pixel by pixel and add up. That gives 64 new numbers."],
      maker: ["Die rekensom heet de discrete cosinustransformatie. Het is een fouriertransformatie die alleen cosinussen gebruikt, zodat de randen van het blokje mooi aansluiten.", "That calculation is called the discrete cosine transform. It is a Fourier transform that only uses cosines, so the edges of the block join neatly."]
    },
    {
      kop: ["Bijna nul wordt nul", "Almost zero becomes zero"],
      tekst: ["In een gewone foto verandert de kleur binnen een blokje rustig. De fijne patroontjes zitten er dus bijna niet in. Je deelt elk getal door een vaste maat en rondt af. De meeste fijne getallen worden dan nul. Hier gaat dus echt iets verloren, en dat komt niet meer terug. Je oog mist het bijna niet, behalve bij scherpe randen: rond zwarte letters op wit papier zie je soms een vuil randje. Bewaar tekst daarom liever in een ander formaat.", "In an ordinary photo the colour changes calmly within a block. So the fine patterns are hardly in it. You divide each number by a fixed amount and round. Most fine numbers then become zero. So something is really lost here, and it does not come back. Your eye hardly misses it, except at sharp edges: around black letters on white paper you sometimes see a dirty edge. So it is better to save text in another format."],
      bouwer: ["Voor fijne patroontjes is de deelmaat groter, omdat je oog fijne details minder ziet. De kwaliteitsschuif bij opslaan maakt alle deelmaten groter of kleiner.", "For fine patterns the dividing amount is bigger, because your eye notices fine detail less. The quality slider when saving makes all the dividing amounts bigger or smaller."],
      maker: ["Dat afronden is het enige moment waarop er echt iets verloren gaat. Daarom heet dit soort kleiner maken verliesgevend.", "That rounding is the only moment where something is really lost. That is why this kind of making smaller is called lossy."]
    },
    {
      kop: ["Alleen opschrijven wat overblijft", "Writing down only what remains"],
      tekst: ["Na het afronden staan er in een blokje vaak maar een paar getallen die geen nul zijn. Je schrijft de getallen op in een zigzag van grof naar fijn, en zegt op het eind: de rest is nul. Zo worden 64 getallen er soms maar zes. Een egaal stukje lucht heeft soms zelfs genoeg aan één getal, een struik vol blaadjes heeft er veel meer nodig. Daarom is een foto van een bos groter dan een foto van de zee, ook met evenveel pixels.", "After rounding, a block often has only a few numbers that are not zero. You write the numbers down in a zigzag from coarse to fine, and say at the end: the rest is zero. That way 64 numbers sometimes become only six. An even piece of sky sometimes needs only one number, a bush full of leaves needs many more. That is why a photo of a wood is larger than a photo of the sea, even with the same number of pixels."],
      bouwer: ["Getallen die vaak voorkomen krijgen een korte code, zeldzame een lange, net als in morse. Dat scheelt nog eens een flink stuk.", "Numbers that occur often get a short code, rare ones a long code, just as in Morse. That saves another good chunk."],
      maker: ["Bij video gaat het nog verder: een volgend beeld beschrijf je vooral als het vorige, een stukje verschoven. Alleen het verschil gaat door de blokjesrekensom.", "With video it goes even further: you describe the next picture mainly as the previous one, shifted a little. Only the difference goes through the block calculation."]
    },
    {
      kop: ["Reken het na: hoeveel kleiner?", "Work it out: how much smaller?"],
      tekst: ["Een foto van 4000 bij 3000 pixels heeft 12 miljoen pixels, elk drie bytes: 36 megabyte. Dat zijn 187 500 blokjes van 64 pixels. Blijven er per blokje gemiddeld zo’n zes getallen over in plaats van 64 per kleur, dan wordt de foto ongeveer tien keer kleiner: een paar megabyte. Kijk maar op je eigen telefoon bij de gegevens van een foto: meestal staat daar 2 tot 5 megabyte.", "A photo of 4000 by 3000 pixels has 12 million pixels, three bytes each: 36 megabytes. That is 187,500 blocks of 64 pixels. If about six numbers per block remain on average instead of 64 per colour, the photo becomes about ten times smaller: a few megabytes. Just look at the details of a photo on your own phone: it usually says 2 to 5 megabytes."],
      bouwer: ["Kies je bij opslaan een lagere kwaliteit, dan deel je door een grotere maat. Er worden meer getallen nul, het bestand wordt kleiner, en de blokjes worden zichtbaar.", "If you choose a lower quality when saving, you divide by a bigger measure. More numbers become zero, the file gets smaller, and the blocks become visible."],
      maker: ["JPEG zet ook de kleur om naar helderheid plus twee kleurkanalen, en bewaart die kleurkanalen vaak op halve maat (chroma subsampling). Het oog ziet veel scherper in helderheid dan in kleur, dus dat valt nauwelijks op.", "JPEG also converts colour to brightness plus two colour channels, and often stores those colour channels at half size (chroma subsampling). The eye sees brightness much more sharply than colour, so this is hardly noticeable."]
    },
    {
      kop: ["Zigzag door het blokje", "Zigzag through the block"],
      tekst: ["Na het afronden staan de getallen die overblijven bijna altijd linksboven in het blokje: daar zitten de grove patroontjes. Rechtsonder, bij de fijne patroontjes, staan vooral nullen. De foto loopt het blokje daarom in een zigzag door, van linksboven naar rechtsonder. Zo komen alle nullen achter elkaar aan het eind terecht. Een lange rij nullen kost bijna niets om op te schrijven.", "After rounding, the numbers that remain are almost always at the top left of the block: that is where the coarse patterns sit. At the bottom right, with the fine patterns, there are mostly zeros. So the photo runs through the block in a zigzag, from top left to bottom right. That way all the zeros end up one after another at the end. A long row of zeros costs almost nothing to write down."],
      bouwer: ["Een lange rij nullen schrijf je niet uit, maar kort op: bijvoorbeeld ‘nog twintig nullen’, of meteen ‘vanaf hier alleen nog nullen’. Zo krimpt een blokje van 64 getallen vaak tot een handvol bits.", "You do not write out a long row of zeros, but abbreviate it: for example ‘twenty more zeros’, or straight away ‘only zeros from here’. That way a block of 64 numbers often shrinks to a handful of bits."],
      maker: ["JPEG leest de 8×8 gekwantiseerde DCT-coëfficiënten in zigzagvolgorde, codeert de DC-coëfficiënt differentieel ten opzichte van het vorige blok, en de AC-coëfficiënten als (run, size)-paren met een EOB-symbool voor de resterende nullen. Daarna volgt huffmancodering met standaard- of geoptimaliseerde tabellen.", "JPEG reads the 8×8 quantised DCT coefficients in zigzag order, codes the DC coefficient differentially relative to the previous block, and the AC coefficients as (run, size) pairs with an EOB symbol for the remaining zeros. Then follows Huffman coding with standard or optimised tables."]
    }
  ],
  proef: {
    w: "blokjesKleiner",
    kop: ["Hoeveel keer kleiner?", "How many times smaller?"],
    tekst: ["Een blokje heeft 64 getallen. Na afronden blijven er een paar over die geen nul zijn. Kies hoeveel keer kleiner het blokje wordt.", "A block has 64 numbers. After rounding a few remain that are not zero. Choose how many times smaller the block becomes."],
    opdracht: ["Reken alle drie de blokjes goed uit.", "Work out all three blocks correctly."]
  },
  vragen: [
    {
      q: ["Zet op volgorde hoe een foto kleiner wordt gemaakt.", "Put in order how a photo is made smaller."],
      opts: [
        ["De foto in blokjes van 8 bij 8 pixels knippen", "Cut the photo into blocks of 8 by 8 pixels"],
        ["Elk blokje omrekenen naar patroontjes", "Convert each block into patterns"],
        ["Elk getal delen door een vaste maat en afronden", "Divide each number by a fixed amount and round"],
        ["In een zigzag opschrijven wat geen nul is", "Write down what is not zero in a zigzag"]
      ],
      why: ["Na het afronden zijn de meeste fijne patroontjes nul geworden, dus valt er veel weg te laten.", "After rounding most fine patterns have become zero, so a lot can be left out."],
      kind: "order"
    },
    {
      q: ["Op welk moment gaat er echt iets verloren?", "At what moment is something really lost?"],
      opts: [
        ["Bij het afronden", "When rounding"],
        ["Bij het knippen in blokjes", "When cutting into blocks"],
        ["Bij het omrekenen naar patroontjes", "When converting to patterns"],
        ["Bij het opslaan op de schijf", "When saving to the disk"]
      ],
      a: 0,
      why: ["De rest kun je precies terugrekenen.", "The rest can be calculated back exactly."]
    },
    {
      q: ["Waarom zie je soms vierkantjes in een foto die te klein is gemaakt?", "Why do you sometimes see squares in a photo made too small?"],
      opts: [
        ["Elk blokje van 8 bij 8 is apart afgerond", "Each block of 8 by 8 was rounded separately"],
        ["Het scherm is kapot op die plekken", "The screen is broken in those places"],
        ["De camera had vierkante pixels die je nu ziet", "The camera had square pixels that you now see"],
        ["De foto is te groot voor het scherm", "The photo is too big for the screen"]
      ],
      a: 0,
      why: ["De randen van de blokjes sluiten dan niet meer aan.", "The edges of the blocks then no longer join up."]
    }
  ],
  kern: [
    ["Een foto wordt in blokjes van 8 bij 8 beschreven als patroontjes.", "A photo is described in blocks of 8 by 8 as patterns."],
    ["Fijne patroontjes worden na afronden nul.", "Fine patterns become zero after rounding."],
    ["Alleen het afronden gooit echt iets weg.", "Only the rounding really throws something away."]
  ]
});
