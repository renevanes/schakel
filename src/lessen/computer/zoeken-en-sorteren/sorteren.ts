import { les } from '../../les.ts';

export default les({
  slug: "idee-sorteren",
  titel: ["Sorteren", "Sorting"],
  doel: ["Ontdek hoe een computer een rij op volgorde zet, en waarom de ene manier veel sneller is dan de andere.", "Discover how a computer puts a row in order, and why one way is much faster than another."],
  leer: ["Sorteren kan door steeds buren te wisselen, maar slimme manieren delen de rij op en zijn bij lange rijen veel sneller.", "You can sort by swapping neighbours again and again, but clever ways split the row up and are much faster for long rows."],
  kaarten: [
    {
      kop: ["Waarom sorteren?", "Why sort?"],
      tekst: ["Een computer sorteert de hele dag: berichten op tijd, liedjes op naam, producten op prijs. In een gesorteerde lijst vind je ook veel sneller iets terug, zoals in een woordenboek. Jij doet het ook: een hand kaarten schik je op volgorde zonder erbij na te denken. Voor een computer moet je precies opschrijven hoe dat gaat, en dan blijkt dat er veel manieren zijn, waarvan sommige duizenden keren sneller zijn.", "A computer sorts all day long: messages by time, songs by name, products by price. In a sorted list you also find something again much faster, like in a dictionary. You do it too: you arrange a hand of cards in order without thinking. For a computer you have to write down exactly how that goes, and then there turn out to be many ways, some of them thousands of times faster."],
      bouwer: ["Sorteren is een van de meest uitgevoerde algoritmes ter wereld. Gesorteerde gegevens maken zoeken, samenvoegen en dubbelen vinden veel sneller.", "Sorting is one of the most executed algorithms in the world. Sorted data makes searching, merging and finding duplicates much faster."],
      maker: ["Databanken houden indexen gesorteerd in B-bomen, zodat opzoeken en bereikvragen in log n stappen gaan. Sorteren is daar vaak de stap die bepaalt hoe snel een vraag is.", "Databases keep indexes sorted in B-trees, so lookups and range queries take log n steps. Sorting is often the step there that decides how fast a query is."]
    },
    {
      kop: ["Buren wisselen", "Swapping neighbours"],
      tekst: ["De eenvoudigste manier: loop de rij langs en vergelijk steeds twee buren. Staan ze verkeerd om, wissel ze. Doe dat tot er niets meer te wisselen valt. De grote getallen borrelen zo naar het eind, daarom heet dit bubbelsorteren (bubble sort). Wordt er een hele ronde lang niets gewisseld, dan weet je zeker dat je klaar bent. Dat maakt het een goed eerste plan om te begrijpen.", "The simplest way: walk along the row and keep comparing two neighbours. If they are the wrong way round, swap them. Do that until there is nothing left to swap. The big numbers bubble to the end like this, which is why it is called bubble sort. If nothing is swapped for a whole round, you know for sure that you are done. That makes it a good first plan to understand."],
      bouwer: ["Bubbelsorteren doet herhaald een ronde vergelijk-en-wissel over de rij. Na elke ronde staat het grootste overgebleven getal achteraan.", "Bubble sort repeats a pass of compare-and-swap over the row. After every pass the largest remaining number is at the end."],
      maker: ["Het aantal wissels is precies het aantal inversies: paren i < j met a[i] > a[j]. Elke wissel van buren haalt er precies één weg, daarom kan het met buren wisselen niet sneller.", "The number of swaps is exactly the number of inversions: pairs i < j with a[i] > a[j]. Every neighbour swap removes exactly one, which is why swapping neighbours cannot be faster."]
    },
    {
      kop: ["Te veel werk bij lange rijen", "Too much work for long rows"],
      tekst: ["Bij buren wisselen vergelijk je bijna elk getal met elk ander getal. Bij 10 getallen zijn dat zo’n 50 vergelijkingen, bij duizend getallen al een half miljoen. Twee keer zo lang is vier keer zoveel werk. Dat merk je pas als het groeit: met tien berichten gaat het prima, met een miljoen staat je telefoon uren te rekenen. Een plan dat klein goed werkt, kan groot dus toch onbruikbaar zijn.", "When swapping neighbours you compare almost every number with every other number. For 10 numbers that is about 50 comparisons, for a thousand numbers already half a million. Twice as long is four times as much work. You only notice when it grows: with ten messages it is fine, with a million your phone would calculate for hours. So a plan that works well when small can still be useless when large."],
      bouwer: ["Het werk groeit met het kwadraat van de lengte: n × n. Dat heet kwadratische tijd. Snellere methoden splitsen de lijst steeds in tweeën en zitten rond n × log n. Bij een miljoen getallen scheelt dat ongeveer een factor vijftigduizend.", "The work grows with the square of the length: n × n. That is called quadratic time. Faster methods keep splitting the list in two and take about n × log n. For a million numbers that saves a factor of about fifty thousand."],
      maker: ["Bubbelsorteren kost in het slechtste geval n(n − 1)/2 vergelijkingen, dus O(n²). Voor een miljoen elementen zijn dat 5 × 10¹¹ vergelijkingen, minuten werk in plaats van een fractie van een seconde.", "Bubble sort costs n(n − 1)/2 comparisons in the worst case, so O(n²). For a million elements that is 5 × 10¹¹ comparisons, minutes of work instead of a fraction of a second."]
    },
    {
      kop: ["Slim: splitsen en samenvoegen", "Clever: split and merge"],
      tekst: ["Een slimmere manier knipt de rij in tweeën, sorteert elke helft en voegt de twee gesorteerde helften samen, zoals twee stapels kaarten die je ritst. Bij duizend getallen kost dat zo’n tienduizend stappen in plaats van een half miljoen. Je telefoon gebruikt zo’n slimme manier (merge sort). Twee stapels die al goed liggen, voeg je heel snel samen: je hoeft steeds alleen de bovenste twee te vergelijken.", "A cleverer way cuts the row in two, sorts each half and merges the two sorted halves, like zipping two piles of cards together. For a thousand numbers that takes about ten thousand steps instead of half a million. Your phone uses such a clever way (merge sort). Two piles that are already in order are merged very quickly: you only ever have to compare the top two."],
      bouwer: ["Merge sort splitst de rij steeds in tweeën en voegt gesorteerde stukken samen. Het werk is ongeveer n keer het aantal keer halveren.", "Merge sort keeps splitting the row in two and merges sorted pieces. The work is about n times the number of halvings."],
      maker: ["Merge sort kost O(n log n) vergelijkingen, en dat is voor sorteren met vergelijkingen ook de ondergrens: er zijn n! volgordes en elke vergelijking halveert ze hooguit. Talen gebruiken meestal Timsort, een mengvorm die al gesorteerde stukken benut.", "Merge sort costs O(n log n) comparisons, which is also the lower bound for comparison sorting: there are n! orders and every comparison halves them at most. Languages usually use Timsort, a hybrid that exploits already sorted runs."]
    },
    {
      kop: ["Reken het na: buren wisselen met vier kaarten", "Work it out: swapping neighbours with four cards"],
      tekst: ["Begin met 4, 3, 2, 1. Eerste ronde: 4 en 3 wisselen, dan 4 en 2, dan 4 en 1. Nu staat 4 achteraan: 3, 2, 1, 4. Tweede ronde zet de 3 op zijn plek, de derde ronde de 2. Na drie rondes en zes wissels staat er 1, 2, 3, 4. Dit was het slechtste geval: alles stond precies verkeerd om. Is de rij al bijna goed, dan is dit simpele plan juist heel vlot klaar.", "Start with 4, 3, 2, 1. First round: 4 and 3 swap, then 4 and 2, then 4 and 1. Now 4 is at the end: 3, 2, 1, 4. The second round puts 3 in place, the third round 2. After three rounds and six swaps you have 1, 2, 3, 4. This was the worst case: everything was exactly the wrong way round. If the row is already almost right, this simple plan is actually finished very quickly."],
      bouwer: ["Een rij die al bijna op volgorde staat, is met buren wisselen juist snel klaar. Een rij die precies verkeerd om staat, zoals hier, is het meeste werk.", "A row that is already almost in order is actually done quickly with swapping neighbours. A row that is exactly the wrong way round, like this one, is the most work."],
      maker: ["Bij n getallen kost bubbelsorteren in het slechtste geval n × (n − 1) ÷ 2 vergelijkingen: bij 4 is dat 6. Merge sort kost ongeveer n × log₂(n): bij duizend getallen zo’n 10 000.", "With n numbers bubble sort takes n × (n − 1) ÷ 2 comparisons in the worst case: with 4 that is 6. Merge sort takes about n × log₂(n): with a thousand numbers about 10,000."]
    },
    {
      kop: ["Sorteren zonder te vergelijken", "Sorting without comparing"],
      tekst: ["Bij de post sorteren ze miljoenen brieven op postcode zonder ze met elkaar te vergelijken. Je kijkt naar één cijfer en legt elke brief in een van tien bakjes. Dan pak je de bakjes op volgorde weer op en doet hetzelfde met het volgende cijfer. Na een ronde per cijfer liggen alle brieven op volgorde. Dit heet sorteren per cijfer (radix sort).", "At the post office they sort millions of letters by postcode without comparing them with each other. You look at one digit and put each letter into one of ten trays. Then you pick the trays up again in order and do the same with the next digit. After one round per digit, all letters are in order. This is called radix sort."],
      bouwer: ["Je begint bij het laatste cijfer en werkt naar voren. Belangrijk is dat je de volgorde binnen een bakje bewaart; daardoor blijft wat een vorige ronde al goed zette goed staan. Het werk groeit gewoon mee met het aantal brieven, keer het aantal cijfers. Oude machines voor ponskaarten sorteerden precies zo: één kolom per ronde, met een bakje voor elk gaatje.", "You start at the last digit and work forwards. What matters is that you keep the order within a tray; that way what an earlier round already put right stays right. The work simply grows with the number of letters, times the number of digits. Old punched card machines sorted exactly like this: one column per round, with a tray for each hole."],
      maker: ["Radix sort (LSD) sorteert n sleutels van k cijfers in basis b in O(k·(n + b)) stappen, met per ronde een stabiele telsortering. Vergelijkende sorteermethoden hebben in het slechtste geval minstens ongeveer n·log₂ n vergelijkingen nodig; radix sort ontloopt die grens omdat het niet vergelijkt, maar het werkt alleen voor sleutels met een vaste opbouw, zoals getallen of codes van gelijke lengte.", "Radix sort (LSD) sorts n keys of k digits in base b in O(k·(n + b)) steps, using a stable counting sort per round. Comparison sorts need at least about n·log₂ n comparisons in the worst case; radix sort escapes that limit because it does not compare, but it only works for keys with a fixed structure, such as numbers or codes of equal length."]
    }
  ],
  proef: {
    w: "sorteren",
    kop: ["Proefje: wissel de buren", "Try it: swap the neighbours"],
    tekst: ["Tik op een getal om het te wisselen met zijn buurman rechts. Tel hoe vaak je wisselt.", "Tap a number to swap it with its neighbour on the right. Count how often you swap."],
    opdracht: ["Zet de rij van klein naar groot.", "Put the row from small to large."]
  },
  vragen: [
    {
      q: ["Hoe werkt bubbelsorteren?", "How does bubble sort work?"],
      opts: [
        ["Steeds twee buren vergelijken en wisselen als ze verkeerd staan", "Keep comparing two neighbours and swap them if they are wrong"],
        ["Alle getallen in één keer tegelijk op hun goede plek zetten", "Put all the numbers in their right place at once, in one go"],
        ["De rij omdraaien, zodat het grootste getal vooraan komt", "Turn the row round, so the biggest number comes first"],
        ["Steeds het grootste getal weggooien tot er één over is", "Keep throwing away the biggest number until one is left"]
      ],
      a: 0,
      why: ["Zo borrelen de grote getallen naar het eind.", "That way the big numbers bubble to the end."]
    },
    {
      q: ["De rij wordt twee keer zo lang. Hoeveel meer werk is buren wisselen?", "The row gets twice as long. How much more work is swapping neighbours?"],
      opts: [
        ["Ongeveer vier keer zoveel", "About four times as much"],
        ["Precies twee keer zoveel", "Exactly twice as much"],
        ["Evenveel", "The same"],
        ["De helft", "Half"]
      ],
      a: 0,
      why: ["Je vergelijkt bijna elk getal met elk ander getal.", "You compare almost every number with every other number."]
    },
    {
      q: ["Waarom is splitsen en samenvoegen sneller bij lange rijen?", "Why is split and merge faster for long rows?"],
      opts: [
        ["Samenvoegen van twee gesorteerde helften kost weinig vergelijkingen", "Merging two sorted halves takes few comparisons"],
        ["Het slaat getallen over die al ongeveer op de goede plek staan", "It skips numbers that are already roughly in the right place"],
        ["Het gebruikt twee computers tegelijk, voor elke helft één", "It uses two computers at once, one for each half"],
        ["Het sorteert alleen de eerste helft, de rest staat dan vanzelf goed", "It only sorts the first half, the rest then falls into place by itself"]
      ],
      a: 0,
      why: ["Je hoeft steeds alleen de bovenste kaarten van twee stapels te vergelijken.", "You only ever need to compare the top cards of two piles."]
    }
  ],
  kern: [
    ["Buren wisselen tot alles op volgorde staat heet bubbelsorteren.", "Swapping neighbours until everything is in order is called bubble sort."],
    ["Bij buren wisselen is twee keer zo lang vier keer zoveel werk.", "With swapping neighbours twice as long is four times as much work."],
    ["Splitsen, elke helft sorteren en samenvoegen is bij lange rijen veel sneller.", "Splitting, sorting each half and merging is much faster for long rows."]
  ]
});
