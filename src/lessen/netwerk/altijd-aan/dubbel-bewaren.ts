import { les } from '../../les.ts';

export default les({
  slug: "net-dubbel-bewaren",
  titel: ["Dubbel bewaren", "Storing it twice"],
  doel: ["Ontdek hoe een datacenter niets kwijtraakt, ook als er elke dag schijven kapotgaan.", "Discover how a data centre loses nothing, even when disks break every day."],
  leer: ["Een schijf gaat ooit kapot. Daarom bewaart een datacenter alles minstens twee keer. De simpelste manier is alles op twee schijven zetten. Slimmer is een controleschijf: daarmee reken je een kapotte schijf terug. En een kopie op een andere plek beschermt tegen brand en per ongeluk wissen.", "Sooner or later every disk breaks. That is why a data centre stores everything at least twice. The simplest way is to put everything on two disks. Smarter is a check disk: with it you can rebuild a broken disk. And a copy in another place protects against fire and deleting by accident."],
  kaarten: [
    {
      kop: ["Schijven gaan kapot", "Disks break"],
      tekst: ["In een groot datacenter draaien honderdduizenden schijven. Ook als een schijf jaren meegaat, is er dan elke dag wel ergens een kapot. Kapot is dus gewoon, en het systeem moet daartegen kunnen. Bij jou thuis is het andersom: met één schijf gaat het jaren goed, en dan ineens niet meer. Juist omdat het zo zelden gebeurt, denkt bijna niemand er vooraf aan.", "In a big data centre hundreds of thousands of disks are running. Even if a disk lasts for years, one breaks somewhere every day. Broken is normal, and the system has to cope with it. At home it is the other way round: with one drive all goes well for years, and then suddenly not. Precisely because it happens so rarely, hardly anyone thinks of it beforehand."],
      bouwer: ["Een harde schijf heeft een draaiende plaat en een armpje dat erover beweegt; dat slijt. Een SSD slijt doordat dezelfde geheugencellen steeds opnieuw beschreven worden.", "A hard disk has a spinning platter and a little arm that moves over it; that wears out. An SSD wears out because the same memory cells are written again and again."],
      maker: ["Datacenters houden bij hoeveel procent van hun schijven per jaar uitvalt, vaak 1 tot 2 procent. Bij 100 000 schijven zijn dat er een paar per dag.", "Data centres keep track of what percentage of their disks fails each year, often 1 to 2 percent. With 100,000 disks that is a few per day."]
    },
    {
      kop: ["Twee keer hetzelfde", "The same thing twice"],
      tekst: ["De simpelste manier: schrijf alles op twee schijven tegelijk. Gaat er één kapot, dan staat alles nog op de andere. Je zet er een nieuwe schijf naast, en die wordt weer gevuld. Je werkt al die tijd gewoon door. Het nadeel is de prijs: je koopt twee schijven en kunt er maar één vullen. Voor een klein bedrijf of thuis is dat vaak toch de beste keuze, omdat het zo eenvoudig is.", "The simplest way: write everything to two disks at once. If one breaks, everything is still on the other. You put a new disk next to it, and that gets filled again. You simply keep working all that time. The drawback is the price: you buy two drives and can only fill one. For a small business or at home it is often still the best choice, because it is so simple."],
      bouwer: ["Dit heet spiegelen (RAID 1). Het kost wel twee keer zoveel schijven voor dezelfde gegevens. Lezen kan er wel sneller door: de server haalt het ene stuk van de ene schijf en het andere stuk tegelijk van de andere.", "This is called mirroring (RAID 1). It does cost twice as many disks for the same data. Reading can become faster, though: the server gets one part from one drive and another part from the other drive at the same time."],
      maker: ["Lezen gaat er zelfs sneller door: de computer leest de ene helft van de ene schijf en de andere helft van de andere.", "Reading even gets faster: the computer reads one half from one disk and the other half from the other."]
    },
    {
      kop: ["Een controleschijf", "A check disk"],
      tekst: ["Slimmer is een extra schijf met controlebits. Voor elke plek telt die de enen op de andere schijven. Is dat aantal oneven, dan zet hij een 1, anders een 0. Zo is het aantal enen op elke plek altijd even. Valt één schijf uit, dan reken je zijn bits terug. Zo heb je voor vier schijven maar één extra nodig. Vallen er twee tegelijk uit, dan lukt het niet meer. Schijven die zo samenwerken heten RAID.", "Smarter is an extra disk with check bits. For every position it counts the ones on the other disks. If that number is odd, it writes a 1, otherwise a 0. That way the number of ones at every position is always even. If one disk fails, you work its bits out again. That way you only need one extra for four drives. If two fail at once, it no longer works. Drives that work together like this are called RAID."],
      bouwer: ["Zo’n controlebit heet een pariteitsbit. Je rekent het uit met de ANDERS (XOR)-poort: de ANDERS van alle bits op dezelfde plek.", "Such a check bit is called a parity bit. You work it out with the XOR gatekeeper: the XOR of all the bits at the same position."],
      maker: ["Met drie gegevensschijven en één controleschijf kost de bescherming maar een derde extra in plaats van het dubbele. Dit heet RAID 5; RAID 6 heeft twee controleschijven en overleeft er twee tegelijk.", "With three data disks and one check disk the protection costs only a third extra instead of double. This is called RAID 5; RAID 6 has two check disks and survives two at once."]
    },
    {
      kop: ["Een kopie ver weg", "A copy far away"],
      tekst: ["Twee schijven in één server helpen niet bij brand, bij gijzelsoftware of als je zelf per ongeluk iets wist: dan is het op allebei weg. Daarom maak je ook een reservekopie op een andere plek. Een fotoapp die synchroniseert is dat niet: wis je een foto op je telefoon, dan is hij ook op je laptop en in de cloud weg. Haal zo’n kopie ook eens echt terug, want pas dan weet je of hij het doet.", "Two disks in one server do not help against fire, against ransomware or if you delete something by accident yourself: then it is gone from both. That is why you also make a backup in another place. A photo app that syncs is not one: if you delete a photo on your phone, it is also gone from your laptop and the cloud. Restore such a copy for real sometimes too, because only then do you know that it works."],
      bouwer: ["Een vuistregel is drie-twee-één: drie kopieën, op twee soorten opslag, en één ergens anders. Laat minstens één kopie losgekoppeld van het netwerk, of zo dat je hem niet kunt aanpassen. Dan kan gijzelsoftware er ook niet bij.", "A rule of thumb is three-two-one: three copies, on two kinds of storage, and one somewhere else. Keep at least one copy disconnected from the network, or in a form that cannot be changed. Then ransomware cannot reach it either."],
      maker: ["Datacenters bewaren reservekopieën soms op tape: banden die los in een kast liggen, zonder stroom en zonder netwerk. Daar kan geen aanval bij.", "Data centres sometimes keep backups on tape: reels that lie loose in a cabinet, without power and without network. No attack can reach them."]
    },
    {
      kop: ["Reken het na: één schijf terugrekenen", "Work it out: rebuilding one disk"],
      tekst: ["Drie schijven hebben op één plek de bits 1, 0 en 1. Dat zijn twee enen: even, dus de controleschijf krijgt een 0. Nu gaat de tweede schijf kapot. Je ziet nog 1, ?, 1 en controle 0. Er moet een even aantal enen zijn, en er zijn er al twee. Dus was het vraagteken een 0. De computer doet dit voor elke plek op de schijf, miljarden keren achter elkaar, en daarna is alles er weer.", "Three disks hold the bits 1, 0 and 1 in one place. That is two ones: even, so the check disk gets a 0. Now the second disk breaks. You still see 1, ?, 1 and check 0. There must be an even number of ones, and there are already two. So the question mark was a 0. The computer does this for every place on the drive, billions of times in a row, and then everything is back."],
      bouwer: ["Met één controleschijf kun je precies één kapotte schijf terugrekenen. Gaan er twee tegelijk stuk, dan lukt het niet meer. Daarom gebruiken grote systemen twee controleschijven.", "With one check disk you can rebuild exactly one broken disk. If two break at the same time, it no longer works. That is why big systems use two check disks."],
      maker: ["Dit is RAID 5: de controlebits zijn de ANDERS (XOR) van alle andere schijven. RAID 6 heeft twee soorten controle en overleeft twee kapotte schijven. Grote clouds verdelen stukjes en controle over veel servers (erasure coding).", "This is RAID 5: the check bits are the XOR of all other disks. RAID 6 has two kinds of check and survives two broken disks. Big clouds spread pieces and checks over many servers (erasure coding)."]
    },
    {
      kop: ["Een paar stukjes extra", "A few extra pieces"],
      tekst: ["Alles twee keer bewaren is veilig, maar kost twee keer zoveel schijven. Grote opslagdiensten doen het slimmer. Ze knippen een bestand in tien stukjes en rekenen er vier extra stukjes bij. Die veertien stukjes komen elk op een andere schijf, liefst in verschillende rekken. Uit tien willekeurige stukjes is het bestand weer te maken, dus er mogen er vier kwijtraken.", "Storing everything twice is safe, but costs twice as many disks. Big storage services do it more cleverly. They cut a file into ten pieces and calculate four extra pieces. Those fourteen pieces each go on a different disk, preferably in different racks. The file can be rebuilt from any ten pieces, so four may be lost."],
      bouwer: ["Met elke tien van de veertien stukjes kun je het hele bestand weer uitrekenen. Er mogen dus vier schijven tegelijk kapotgaan. Toch kost het maar veertig procent extra ruimte in plaats van honderd. Het nadeel: bij een kapotte schijf moet je tien stukjes ophalen om er één terug te rekenen, en dat kost tijd.", "With any ten of the fourteen pieces you can calculate the whole file again. So four disks may fail at the same time. Yet it only costs forty percent extra space instead of a hundred. The drawback: with a broken disk you have to fetch ten pieces to calculate one back, and that takes time."],
      maker: ["Dit heet erasure coding, vaak met Reed-Solomon-codes: k gegevensstukken plus m pariteitsstukken, elke k uit k+m volstaan. Een 10+4-schema heeft een overhead van 1,4 en overleeft 4 uitvallers. RAID 5 en 6 zijn de kleine varianten met 1 of 2 pariteitsschijven. Herstel vraagt veel netwerkverkeer.", "This is called erasure coding, often with Reed-Solomon codes: k data pieces plus m parity pieces, any k out of k+m suffice. A 10+4 scheme has an overhead of 1.4 and survives 4 failures. RAID 5 and 6 are the small variants with 1 or 2 parity disks. Repair requires a lot of network traffic."]
    },
    {
      kop: ["Stilletjes verkeerd", "Silently wrong"],
      tekst: ["Een schijf kan ook kapotgaan zonder dat hij het zegt. Na jaren kan een enkel bitje omvallen, door slijtage of een stralingsdeeltje. De schijf geeft het bestand gewoon terug, maar er zit een fout in. Bij een foto zie je een streep, bij een programma werkt ineens iets niet meer. Daarom leest een goed systeem alles af en toe na, en vergelijkt het met een controlegetal van vroeger.", "A disk can also fail without saying so. After years a single bit can flip, through wear or a radiation particle. The disk simply returns the file, but there is a mistake in it. In a photo you see a stripe, in a program something suddenly stops working. That is why a good system rereads everything now and then, and compares it with a check number from before."],
      bouwer: ["Daarom bewaren goede opslagsystemen bij elk blok een vingerafdruk. Bij elk lezen rekenen ze die opnieuw uit. Klopt hij niet, dan halen ze het blok van de andere kopie en repareren ze de foute. En ’s nachts lopen ze alles langs, ook wat niemand leest, om fouten te vinden voordat de tweede kopie ook stukgaat.", "That is why good storage systems keep a fingerprint with every block. On every read they calculate it again. If it does not match, they fetch the block from the other copy and repair the faulty one. And at night they go through everything, even what nobody reads, to find faults before the second copy breaks too."],
      maker: ["Dit verschijnsel heet bitrot of silent data corruption. Bestandssystemen als ZFS en Btrfs slaan per blok een checksum op (bijvoorbeeld SHA-256 of fletcher4) en herstellen bij lezen uit een spiegel of pariteit. Een periodieke scrub leest alle blokken. Servergeheugen gebruikt ECC (error-correcting code) tegen omvallende bits in het werkgeheugen.", "This phenomenon is called bitrot or silent data corruption. File systems such as ZFS and Btrfs store a checksum per block (for example SHA-256 or fletcher4) and repair on read from a mirror or parity. A periodic scrub reads all blocks. Server memory uses ECC (error-correcting code) against flipped bits in working memory."]
    }
  ],
  proef: {
    w: "raid",
    kop: ["Proefje: herstel de schijf", "Try it: repair the disk"],
    tekst: ["Eén schijf is kapot. Tik zijn bits aan tot het aantal enen op elke plek weer even is.", "One disk is broken. Tap its bits until the number of ones at every position is even again."],
    opdracht: ["Herstel alle drie de kapotte schijven.", "Repair all three broken disks."]
  },
  vragen: [
    {
      q: ["Waarom bewaart een datacenter alles minstens twee keer?", "Why does a data centre store everything at least twice?"],
      opts: [
        ["Er gaan elke dag wel ergens schijven kapot", "Disks break somewhere every day"],
        ["Zo wordt alles sneller", "That makes everything faster"],
        ["Dat moet van de stroomleverancier", "The power company requires it"],
        ["Eén schijf is te klein voor een bestand", "One disk is too small for a file"]
      ],
      a: 0,
      why: ["Bij honderdduizenden schijven is kapot gewoon.", "With hundreds of thousands of disks, broken is normal."]
    },
    {
      q: ["Op een plek heeft schijf 1 een 1 en schijf 2 een 0. Wat zet de controleschijf daar?", "At one position disk 1 has a 1 and disk 2 a 0. What does the check disk put there?"],
      opts: [
        ["1, zodat het aantal enen even is", "1, so the number of ones is even"],
        ["0, omdat er al een 0 staat", "0, because there is already a 0"],
        ["2, het aantal enen", "2, the number of ones"],
        ["Niets, alleen bij twee enen", "Nothing, only with two ones"]
      ],
      a: 0,
      why: ["Eén en één: twee enen, even.", "One and one: two ones, even."]
    },
    {
      q: ["Waartegen helpt een tweede schijf in dezelfde server niet?", "What does a second disk in the same server not protect against?"],
      opts: [
        ["Brand in het datacenter", "A fire in the data centre"],
        ["Iets per ongeluk wissen", "Deleting something by accident"],
        ["Een schijf die opeens kapotgaat", "A disk that suddenly breaks"],
        ["Een schijf die na jaren versleten is", "A disk that is worn out after years"]
      ],
      a: [0, 1],
      why: ["Brand raakt beide schijven tegelijk, en wat je wist, wordt op allebei gewist. Daarom bewaren datacenters ook een kopie op een andere plek. Tegen een kapotte of versleten schijf helpt de tweede wel.", "A fire hits both disks at once, and what you delete is deleted on both. That is why data centres also keep a copy somewhere else. Against a broken or worn-out disk the second one does help."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een datacenter bewaart alles minstens twee keer, want schijven gaan kapot.", "A data centre stores everything at least twice, because disks break."],
    ["Met een controleschijf reken je een kapotte schijf terug.", "With a check disk you work out a broken disk again."],
    ["Een kopie ergens anders beschermt tegen brand en per ongeluk wissen.", "A copy somewhere else protects against fire and deleting by accident."]
  ]
});
