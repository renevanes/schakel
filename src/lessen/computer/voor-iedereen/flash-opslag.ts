import { les } from '../../les';

export default les({
  slug: "geschiedenis-flash-opslag",
  titel: ["Flash: schrijven zonder wiel", "Flash: writing without a wheel"],
  doel: ["Verplaats gegevens zonder de andere gegevens in hetzelfde blok te verliezen.", "Move data without losing other data in the same block."],
  leer: ["Flash leest en schrijft in kleine groepen, maar wist in grotere blokken.", "Flash reads and writes in small groups but erases in larger blocks."],
  kaarten: [
    {
      kop: ["Een idee uit Japan", "An idea from Japan"],
      tekst: ["Een team van Toshiba in Japan presenteerde in 1987 een type flashgeheugen dat NAND-flash heet. Het onthoudt gegevens zonder stroom en heeft geen draaiende trommel.", "A team at Toshiba in Japan presented a type of flash memory called NAND flash in 1987. It holds data without power and has no spinning drum."],
      bouwer: ["Het team van Fujio Masuoka kon veel cellen dicht bij elkaar zetten. Later kwam het idee terug in kleine kaarten met geheugen, telefoons en opslag zonder motor.", "Fujio Masuoka’s team could put many cells close together. The idea later appeared in memory cards, phones and storage with no motor."],
      maker: ["Deze geschiedenis gaat over het verschil tussen lezen, schrijven en wissen. Het aantal bits dat één cel kan bewaren is bij latere soorten flash veranderd.", "This history is about the difference between reading, writing and erasing. Later flash types changed how many bits one cell can hold."]
    },
    {
      kop: ["Lading die blijft", "Charge that stays"],
      tekst: ["Een geheugencel is één klein deel van het geheugen. In flash kan er lading in zo’n deel vast blijven zitten, ook als je de stekker eruit haalt. Daardoor onthoudt een USB-stick of telefoon je foto’s zonder batterij, soms jarenlang.", "A memory cell is one small part of memory. Flash can trap charge in such a part even when power is removed. That is why a USB stick or phone remembers your photos without a battery, sometimes for years."],
      bouwer: ["De lading bepaalt hoe makkelijk er stroom door de cel kan gaan. Door dat te meten leest de chip wat er staat.", "The charge controls how easily current passes through the cell. The chip reads the stored value by measuring that."],
      maker: ["Er wordt bij het lezen getest bij welke spanning de cel stroom doorlaat. Een cel met meer dan twee mogelijke standen kan meerdere bits dragen.", "Reading checks which voltage makes the cell pass current. A cell with more than two possible states can carry several bits."]
    },
    {
      kop: ["Een pagina en een blok", "A page and a block"],
      tekst: ["Een pagina is een groep vakjes die bij elkaar hoort. Een blok bevat meerdere pagina’s. Lezen en schrijven kan per pagina; wissen doet alle pagina’s van een blok tegelijk.", "A page is a group of slots that belong together. A block holds several pages. Reading and writing are done by page; erasing affects all pages in a block at once."],
      bouwer: ["Je kunt een nieuwe pagina gebruiken zolang die nog leeg is. Een volle pagina in het model kun je niet gewoon op de plek zelf opnieuw schrijven.", "You can use a new page if it is still empty. A used page cannot simply be written again in place in the model."],
      maker: ["Het echte aantal pagina’s verschilt per chip. Onze twee vakjes per blok maken zichtbaar waarom een enkele wijziging andere gegevens kan raken.", "The real number of pages varies by chip. Our two slots per block show why changing one item can change other data."]
    },
    {
      kop: ["Eerst veilig kopiëren", "Copy safely first"],
      tekst: ["Schrijf de nieuwe versie op een lege plek. Kopieer ook de gegevens die je wilt houden. Wis pas het oude blok als alles wat je nodig hebt ergens anders staat.", "Write the new version into an empty slot. Copy the data you still need. Erase the old block only when everything you need is elsewhere."],
      bouwer: ["Een tabel kan voor elk bestand bijhouden welke plek de laatste versie heeft.", "A table can track which location holds the newest version of each file."],
      maker: ["Echte opslag heeft een besturingschip die pagina’s verplaatst en oude blokken weer vrijmaakt. In het proefje kies je die volgorde zelf.", "Real storage has a controller chip that moves pages and makes old blocks free again. In the experiment you choose that order yourself."]
    },
    {
      kop: ["Niet eindeloos wissen", "Erasing has a limit"],
      tekst: ["Een blok kan niet eindeloos opnieuw worden gewist. Het kan dus slim zijn liever een ander blok te kiezen als je telkens nieuwe gegevens toevoegt. Een SSD verdeelt het schrijven daarom zelf over alle blokken, zodat ze ongeveer even snel slijten.", "A block cannot be erased over and over without end. So it can be wise to use a different block when adding new data repeatedly. An SSD therefore spreads the writing over all blocks itself, so that they wear out at about the same rate."],
      bouwer: ["De besturingschip spreidt het werk over het geheugen zodat niet steeds hetzelfde blok slijt.", "The controller spreads work across memory so the same block does not keep wearing out."],
      maker: ["Extra vrije ruimte geeft de besturing meer plekken om gegevens tijdelijk neer te zetten. Dat kan het werk bij veel wijzigingen verlichten.", "Extra free space gives the controller more places to hold data temporarily. That can make the work easier when changes are frequent."]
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
