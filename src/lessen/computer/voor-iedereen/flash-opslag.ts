import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-flash-opslag",
  titel: ["Flash: schrijven zonder wiel", "Flash: writing without a wheel"],
  doel: ["Verplaats gegevens zonder de andere gegevens in hetzelfde blok te verliezen.", "Move data without losing other data in the same block."],
  leer: ["Flash leest en schrijft in kleine groepen, maar wist in grotere blokken.", "Flash reads and writes in small groups but erases in larger blocks."],
  kaarten: [
    {
      kop: ["Een idee uit Japan", "An idea from Japan"],
      tekst: ["Een team van Toshiba in Japan presenteerde in 1987 een type flashgeheugen dat NAND-flash heet. Het onthoudt gegevens zonder stroom en heeft geen draaiende trommel. Bedenker Fujio Masuoka zag jaren eerder al dat zoiets handig was, maar het duurde lang voor iemand hem geloofde. Een collega vond dat het wissen in één klap op een flits van een camera leek, en zo kwam het aan de naam flash.", "A team at Toshiba in Japan presented a type of flash memory called NAND flash in 1987. It holds data without power and has no spinning drum. Its inventor Fujio Masuoka saw years earlier that such a thing would be useful, but it took a long time before anyone believed him. A colleague thought that erasing everything at once looked like a camera flash, and that is how it got its name."],
      bouwer: ["Het team van Fujio Masuoka kon veel cellen dicht bij elkaar zetten. Later kwam het idee terug in kleine kaarten met geheugen, telefoons en opslag zonder motor.", "Fujio Masuoka’s team could put many cells close together. The idea later appeared in memory cards, phones and storage with no motor."],
      maker: ["Deze geschiedenis gaat over het verschil tussen lezen, schrijven en wissen. Het aantal bits dat één cel kan bewaren is bij latere soorten flash veranderd.", "This history is about the difference between reading, writing and erasing. Later flash types changed how many bits one cell can hold."]
    },
    {
      kop: ["Lading die blijft", "Charge that stays"],
      tekst: ["Een geheugencel is één klein deel van het geheugen. In flash kan er lading in zo’n deel vast blijven zitten, ook als je de stekker eruit haalt. Daardoor onthoudt een USB-stick of telefoon je foto’s zonder batterij, soms jarenlang. Oneindig is het niet: na jaren in een la lekt er toch iets weg. Voor foto’s die je echt wilt houden, is één stick dus te weinig, en maak je een tweede kopie.", "A memory cell is one small part of memory. Flash can trap charge in such a part even when power is removed. That is why a USB stick or phone remembers your photos without a battery, sometimes for years. It is not endless: after years in a drawer something does leak away. So for photos you really want to keep, one stick is not enough, and you make a second copy."],
      bouwer: ["De lading bepaalt hoe makkelijk er stroom door de cel kan gaan. Door dat te meten leest de chip wat er staat.", "The charge controls how easily current passes through the cell. The chip reads the stored value by measuring that."],
      maker: ["Er wordt bij het lezen getest bij welke spanning de cel stroom doorlaat. Een cel met meer dan twee mogelijke standen kan meerdere bits dragen.", "Reading checks which voltage makes the cell pass current. A cell with more than two possible states can carry several bits."]
    },
    {
      kop: ["Een pagina en een blok", "A page and a block"],
      tekst: ["Een pagina is een groep vakjes die bij elkaar hoort. Een blok bevat meerdere pagina’s. Lezen en schrijven kan per pagina; wissen doet alle pagina’s van een blok tegelijk. Vergelijk het met een schrift waarin je per regel mag schrijven, maar alleen hele bladen kunt uitgummen. Even één woord verbeteren kan dan niet zomaar: je moet eerst weten wat er verder nog op dat blad staat.", "A page is a group of slots that belong together. A block holds several pages. Reading and writing are done by page; erasing affects all pages in a block at once. Compare it with a notebook in which you may write line by line, but can only rub out whole sheets. Then you cannot simply correct one word: you first have to know what else is on that sheet."],
      bouwer: ["Je kunt een nieuwe pagina gebruiken zolang die nog leeg is. Een volle pagina in het model kun je niet gewoon op de plek zelf opnieuw schrijven.", "You can use a new page if it is still empty. A used page cannot simply be written again in place in the model."],
      maker: ["Het echte aantal pagina’s verschilt per chip. Onze twee vakjes per blok maken zichtbaar waarom een enkele wijziging andere gegevens kan raken.", "The real number of pages varies by chip. Our two slots per block show why changing one item can change other data."]
    },
    {
      kop: ["Eerst veilig kopiëren", "Copy safely first"],
      tekst: ["Schrijf de nieuwe versie op een lege plek. Kopieer ook de gegevens die je wilt houden. Wis pas het oude blok als alles wat je nodig hebt ergens anders staat. Doe je het andersom en valt de stroom uit, dan ben je alles kwijt. Het is als verhuizen: je zegt je oude huis pas op als de dozen in het nieuwe staan. Daarom trek je een stick er ook niet zomaar uit terwijl hij nog bezig is.", "Write the new version into an empty slot. Copy the data you still need. Erase the old block only when everything you need is elsewhere. If you do it the other way round and the power fails, you lose everything. It is like moving house: you only give up the old place once the boxes are in the new one. That is also why you do not just pull out a stick while it is still busy."],
      bouwer: ["Een tabel kan voor elk bestand bijhouden welke plek de laatste versie heeft. Zo’n tabel verwijst van het nummer dat de computer kent naar de echte plek op de chip. Pas als de nieuwe versie klopt, wijst de tabel daarnaar.", "A table can track which location holds the newest version of each file. Such a table points from the number the computer knows to the real place on the chip. Only when the new version is right does the table point to it."],
      maker: ["Echte opslag heeft een besturingschip die pagina’s verplaatst en oude blokken weer vrijmaakt. In het proefje kies je die volgorde zelf.", "Real storage has a controller chip that moves pages and makes old blocks free again. In the experiment you choose that order yourself."]
    },
    {
      kop: ["Niet eindeloos wissen", "Erasing has a limit"],
      tekst: ["Een blok kan niet eindeloos opnieuw worden gewist. Het kan dus slim zijn liever een ander blok te kiezen als je telkens nieuwe gegevens toevoegt. Een SSD verdeelt het schrijven daarom zelf over alle blokken, zodat ze ongeveer even snel slijten. Bij gewoon gebruik merk je er jarenlang niets van, en is de computer vaak eerder oud dan de schijf.", "A block cannot be erased over and over without end. So it can be wise to use a different block when adding new data repeatedly. An SSD therefore spreads the writing over all blocks itself, so that they wear out at about the same rate. With ordinary use you notice nothing for years, and the computer is often old before the disk is."],
      bouwer: ["De besturingschip spreidt het werk over het geheugen zodat niet steeds hetzelfde blok slijt. Dat heet wear leveling. Een SSD houdt ook reserveblokken achter de hand, die een versleten blok kunnen vervangen zonder dat je het merkt.", "The controller spreads work across memory so the same block does not keep wearing out. That is called wear leveling. An SSD also keeps spare blocks at hand, which can replace a worn block without you noticing."],
      maker: ["Extra vrije ruimte geeft de besturing meer plekken om gegevens tijdelijk neer te zetten. Dat kan het werk bij veel wijzigingen verlichten.", "Extra free space gives the controller more places to hold data temporarily. That can make the work easier when changes are frequent."]
    },
    {
      kop: ["Van stick tot SSD", "From stick to SSD"],
      tekst: ["Rond 2000 kwamen de eerste usb-sticks in de winkel. Er paste maar 8 megabyte op: een paar foto’s. Maar ze waren klein, stil en gingen niet kapot als je ze liet vallen. Daarna werd flash elk jaar goedkoper. Rond 2008 kwamen er laptops met flash in plaats van een draaiende schijf. Nu heeft bijna elke laptop een SSD, en de draaiende schijf zit vooral nog in rekencentra.", "Around 2000 the first USB sticks appeared in shops. Only 8 megabytes fit on them: a few photos. But they were small, silent and did not break if you dropped them. After that flash became cheaper every year. Around 2008 laptops appeared with flash instead of a spinning disk. Now almost every laptop has an SSD, and the spinning disk is mainly still found in data centres."],
      bouwer: ["De eerste usb-sticks uit 2000 hadden 8 megabyte. Flash werd goedkoper door kleinere cellen, meer bits per cel en later door cellen in tientallen lagen op elkaar te stapelen. Een SSD is veel sneller dan een harde schijf, vooral bij kleine stukjes op willekeurige plekken: daar hoeft geen kop te bewegen. Harde schijven blijven goedkoper per byte voor heel veel gegevens.", "The first USB sticks from 2000 had 8 megabytes. Flash became cheaper through smaller cells, more bits per cell and later by stacking cells in dozens of layers. An SSD is much faster than a hard disk, especially for small pieces at random places: no head has to move there. Hard disks remain cheaper per byte for very large amounts of data."],
      maker: ["Rond 2000 verschenen USB-flashdrives van 8 MB. 3D NAND (Samsung, 2013) stapelde cellen verticaal en ontkoppelde dichtheid van verkleining. Een NVMe-SSD haalt honderdduizenden willekeurige leesoperaties van 4 KiB per seconde, een harde schijf circa 100 tot 200, beperkt door zoektijd en rotatielatentie. Per terabyte blijft een HDD enkele keren goedkoper.", "Around 2000 USB flash drives of 8 MB appeared. 3D NAND (Samsung, 2013) stacked cells vertically and decoupled density from shrinking. An NVMe SSD reaches hundreds of thousands of random 4 KiB reads per second, a hard disk about 100 to 200, limited by seek time and rotational latency. Per terabyte an HDD remains several times cheaper."]
    }
  ],
  proef: {
    w: "flashWereld",
    kop: ["Verplaats en wis", "Move and erase"],
    tekst: ["In oud blok staan foto A en tekst B. Schrijf A2 naar het nieuwe blok, kopieer tekst B en wis het oude blok. Je kunt opnieuw beginnen als je te vroeg wist.", "The old block contains photo A and text B. Write A2 to the new block, copy text B and erase the old block. You can restart if you erase too soon."],
    opdracht: ["Bewaar A2 en B en maak het oude blok leeg.", "Keep A2 and B and empty the old block."]
  },
  vragen: [
    {
      q: ["Wat wist flash in één keer?", "What does flash erase at once?"],
      opts: [
        ["Een heel blok", "A whole block"],
        ["Alleen één letter", "One letter only"],
        ["Altijd alle blokken", "Always every block"],
        ["Alleen de laatste pagina van het bestand", "Only the last page of the file"]
      ],
      a: 0,
      why: ["Een blok bevat meerdere pagina’s die samen worden gewist.", "A block contains multiple pages that are erased together."]
    },
    {
      q: ["Wat doe je voordat je een blok met nog nodige gegevens wist?", "What do you do before erasing a block if you still need some of its data?"],
      opts: [
        ["Kopieer wat nodig is naar vrije ruimte", "Copy what is needed to free space"],
        ["Zet de stroom uit zodat wissen veilig wordt", "Switch off the power to make erasing safe"],
        ["Lees de gegevens één keer", "Read the data once"],
        ["Wis eerst alle andere blokken", "Erase every other block first"]
      ],
      a: 0,
      why: ["Lezen alleen maakt geen blijvende kopie.", "Reading alone does not make a lasting copy."]
    },
    {
      q: ["Waarom spreidt een besturingschip het wissen over blokken?", "Why does a controller spread erasures across blocks?"],
      opts: [
        ["Om slijtage niet op één blok te laten samenkomen", "To avoid concentrating wear on one block"],
        ["Om een draaiende trommel sneller te krijgen", "To make a spinning drum spin faster"],
        ["Zodat het wissen minder stroom kost", "So that erasing costs less power"],
        ["Zodat de chip alles tegelijk kan wissen", "So the chip can erase everything at once"]
      ],
      a: 0,
      why: ["Blokken kunnen maar een beperkt aantal wisrondes aan.", "Blocks can only handle a limited number of erase cycles."]
    }
  ],
  kern: [
    ["Flash onthoudt lading als de stroom uit is.", "Flash retains charge when the power is off."],
    ["Lezen en schrijven kan per pagina; wissen gaat per blok.", "Reading and writing work by page; erasing works by block."],
    ["Kopieer gegevens die je nog nodig hebt voordat je hun blok wist.", "Copy data you still need before erasing its block."]
  ],
  gebouwd: {
    slug: "de-geheugenchip",
    wat: ["De geheugenchip die je bouwde kan één plek overschrijven. Bij flash is wissen van één plek juist niet genoeg.", "The memory chip you built can overwrite one location. Erasing just one location is not enough in flash."]
  }
});
