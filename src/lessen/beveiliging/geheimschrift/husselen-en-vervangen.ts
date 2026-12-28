import { les } from '../../les.ts';

export default les({
  slug: "bev-husselen-en-vervangen",
  titel: ["Husselen en vervangen", "Shuffling and swapping"],
  doel: ["Ontdek waarom goede versleuteling bits vervangt én verplaatst, en waarom één bit anders de helft van de uitkomst verandert.", "Discover why good encryption swaps bits and moves them, and why one changed bit changes half of the result."],
  leer: ["Een blokcijfer doet in elke ronde twee dingen. Vervangen maakt het verband tussen sleutel en geheimtekst ingewikkeld. Verplaatsen verspreidt elke verandering over het hele blok. Na een paar rondes verandert één bit van het bericht ongeveer de helft van alle bits van de geheimtekst: het lawine-effect.", "A block cipher does two things in every round. Swapping makes the link between key and secret text complicated. Moving spreads every change over the whole block. After a few rounds one bit of the message changes about half of all bits of the secret text: the avalanche effect."],
  kaarten: [
    {
      kop: ["Twee gereedschappen", "Two tools"],
      tekst: ["Claude Shannon zei in 1949 dat een goed geheimschrift twee dingen moet doen. Het moet verwarren: aan de geheimtekst mag je niet zien hoe de sleutel eruitziet. En het moet verspreiden: elk stukje van het bericht moet over de hele geheimtekst uitgesmeerd worden. Het is als deeg: roer je maar kort, dan vind je de klontjes suiker nog terug. Kneed je lang genoeg, dan zit alles overal.", "In 1949 Claude Shannon said a good cipher must do two things. It must confuse: you must not be able to see from the secret text what the key looks like. And it must spread: every bit of the message must be smeared out over the whole secret text. It is like dough: if you only stir briefly, you can still find the lumps of sugar. Knead long enough, and everything is everywhere."],
      bouwer: ["In het Engels heten die twee confusion en diffusion. Vervangtabellen (S-boxen) zorgen voor de verwarring, het door elkaar zetten van bits (een P-box, permutatie) zorgt voor de verspreiding. Samen heet dat een substitutie-permutatienetwerk.", "In English the two are called confusion and diffusion. Swap tables (S-boxes) provide the confusion, rearranging bits (a P-box, permutation) provides the spreading. Together that is called a substitution-permutation network."],
      maker: ["Eén ronde is zwak: een vervangtabel werkt op een paar bits tegelijk. Pas als de verplaatsing de uitgang van de ene tabel naar de ingang van veel andere tabellen in de volgende ronde stuurt, raakt alles met alles verweven. Daarom heeft elk blokcijfer meerdere rondes.", "One round is weak: a swap table works on a few bits at a time. Only when the moving sends the output of one table to the inputs of many other tables in the next round does everything get tangled with everything. That is why every block cipher has several rounds."]
    },
    {
      kop: ["Vervangen", "Swapping"],
      tekst: ["Een vervangtabel is een vaste lijst: bij 0000 hoort 1110, bij 0001 hoort 0100, en zo verder. Er zit geen simpele regel achter. Daardoor kun je niet uitrekenen wat er gebeurt als je de ingang een beetje verandert: je moet het opzoeken. Daarom is die tabel met veel zorg uitgezocht: lijkt hij toch op een eenvoudige som, dan is het hele slot met wat rekenen open te krijgen.", "A swap table is a fixed list: 0000 goes with 1110, 0001 goes with 0100, and so on. There is no simple rule behind it. So you cannot work out what happens if you change the input a little: you have to look it up. That is why that table has been chosen with great care: if it does resemble a simple sum, the whole lock can be opened with a bit of maths."],
      bouwer: ["Was alles in een blokcijfer optellen en ANDERS, dan kon je het hele cijfer schrijven als een stelsel van sommen, en die los je op met gewone algebra. De vervangtabel is het niet-lineaire deel dat dat onmogelijk maakt.", "If everything in a block cipher were addition and XOR, you could write the whole cipher as a system of equations, and you solve those with ordinary algebra. The swap table is the non-linear part that makes that impossible."],
      maker: ["Ontwerpers meten hoe goed een tabel is. Bij elk verschil in de ingang mag geen enkel verschil in de uitgang vaak voorkomen, en geen uitgangsbit mag op een simpele som van ingangsbits lijken. Zo houden ze differentiële en lineaire cryptanalyse buiten.", "Designers measure how good a table is. For every difference in the input, no single difference in the output may occur often, and no output bit may look like a simple sum of input bits. That keeps differential and linear cryptanalysis out."]
    },
    {
      kop: ["Verplaatsen", "Moving"],
      tekst: ["Na het vervangen worden de bits door elkaar gezet: het eerste bit van groepje 1 gaat naar groepje 2, het tweede naar groepje 3, enzovoort. In de volgende ronde zit elke verandering zo in meer groepjes tegelijk. Op zichzelf is dit niet moeilijk terug te draaien, en vervangen op zichzelf ook niet. Pas om en om, een keer of tien, worden ze sterk. Het is het verschil tussen één keer vouwen en een vel papier tot een prop maken.", "After swapping, the bits are rearranged: the first bit of group 1 goes to group 2, the second to group 3, and so on. In the next round every change thus sits in several groups at once. On its own this is not hard to undo, and neither is replacing. Only in turn, ten times or so, do they become strong. It is the difference between one fold and crumpling a sheet of paper into a ball."],
      bouwer: ["Denk aan een druppel inkt in water. Vervangen kleurt één plek heel donker, verplaatsen roert. Na genoeg keer roeren is het hele glas even donker, en kun je niet meer zien waar de druppel viel.", "Think of a drop of ink in water. Swapping colours one spot very dark, moving stirs. After enough stirring the whole glass is evenly dark, and you can no longer see where the drop fell."],
      maker: ["Ontwerpers tellen het aantal actieve vervangtabellen: hoeveel tabellen een verschil minstens raakt over een paar rondes. AES haalt na vier rondes al minstens 25 actieve tabellen, en daarmee is elke differentiële aanval te duur.", "Designers count the number of active swap tables: how many tables a difference touches at least over a few rounds. AES reaches at least 25 active tables after four rounds, and that makes every differential attack too expensive."]
    },
    {
      kop: ["De lawine", "The avalanche"],
      tekst: ["Verander één bit van het bericht. Na één ronde zijn maar een paar bits van de uitkomst anders. Na twee rondes al meer. Na vier rondes is ongeveer de helft van alle bits omgeslagen, en kun je niet meer zien welk bit je veranderde. Zo hoort het ook: bij meer of minder dan de helft zou je alsnog een verband kunnen zien. Daarom is het een van de eerste dingen die men bij een nieuw ontwerp test.", "Change one bit of the message. After one round only a few bits of the result differ. After two rounds more. After four rounds about half of all bits have flipped, and you can no longer see which bit you changed. That is how it should be: with more or less than half you could still see a connection. So it is one of the first things people test in a new design."],
      bouwer: ["Dat heet het lawine-effect: een klein steentje dat de hele berg laat schuiven. Precies de helft is het doel. Minder betekent dat er iets van het bericht doorschemert, meer betekent dat je de uitkomst bijna kunt raden door alles om te keren.", "That is called the avalanche effect: a small stone that sets the whole mountain sliding. Exactly half is the goal. Less means something of the message shows through, more means you can almost guess the result by flipping everything."],
      maker: ["Het strenge criterium: elk uitgangsbit moet met kans precies een half omslaan als één willekeurig ingangsbit omslaat. Ook een vingerafdruk (hash) moet hieraan voldoen. Ontwerpers testen het door miljoenen paren te versleutelen en te tellen.", "The strict criterion: every output bit must flip with probability exactly one half when one random input bit flips. A fingerprint (hash) must meet this too. Designers test it by encrypting millions of pairs and counting."]
    },
    {
      kop: ["Een voorbeeld: één bit anders", "An example: one bit different"],
      tekst: ["Versleutel 0001 0010 0011 0100 met een klein blokcijfer van vier rondes. Verander alleen het laatste bit: 0001 0010 0011 0101. In de uitkomst blijken nu 8 van de 16 bits anders, verspreid over alle vier groepjes. Iemand die beide uitkomsten naast elkaar legt, ziet dus niet dat de berichten bijna gelijk waren. In het proefje kun je zelf een bit omzetten en de ronden één voor één volgen.", "Encrypt 0001 0010 0011 0100 with a small block cipher of four rounds. Change only the last bit: 0001 0010 0011 0101. In the result 8 of the 16 bits now turn out different, spread over all four groups. So someone who puts both outcomes side by side cannot see that the messages were almost the same. In the experiment you can flip a bit yourself and follow the rounds one by one."],
      bouwer: ["Met maar één ronde verandert alleen het groepje waar dat bit in zat: 2 of 3 bits, allemaal op dezelfde plek. Dat verraadt welk deel van het bericht anders was.", "With only one round, just the group that bit was in changes: 2 or 3 bits, all in the same place. That gives away which part of the message was different."],
      maker: ["In een echt blokcijfer meet je dit gemiddelde over alle ingangen. Bij 1 ronde van dit kleine cijfer is het 2,25 bits, bij 2 rondes 5,3, bij 3 en 4 rondes ongeveer 8. Na drie rondes is de lawine dus al compleet; de extra rondes zijn veiligheidsmarge.", "In a real block cipher you measure this average over all inputs. With 1 round of this small cipher it is 2.25 bits, with 2 rounds 5.3, with 3 and 4 rounds about 8. So after three rounds the avalanche is already complete; the extra rounds are a safety margin."]
    },
    {
      kop: ["Een goede vervangtabel kiezen", "Choosing a good substitution table"],
      tekst: ["Niet elke vervangtabel is even goed. Een slechte tabel heeft een patroon: verander je één bit aan de ingang, dan verandert aan de uitgang vaak hetzelfde bit. Een aanvaller merkt zo’n patroon op door veel berichten te vergelijken. Een goede tabel laat geen enkel verband zien. De makers van AES rekenden hun tabel daarom niet uit de lucht, maar met wiskunde die zo’n patroon uitsluit.", "Not every substitution table is equally good. A bad table has a pattern: change one bit at the input, and the same bit often changes at the output. An attacker spots such a pattern by comparing many messages. A good table shows no link at all. That is why the makers of AES did not pull their table out of thin air, but used mathematics that rules out such a pattern."],
      bouwer: ["Voor elke tabel kun je precies uitrekenen hoe vaak een bepaald verschil aan de ingang een bepaald verschil aan de uitgang geeft. Bij een perfecte tabel zou dat bij elke combinatie even vaak zijn, maar dat kan niet helemaal. De tabel van AES komt er heel dicht bij: geen enkel verschil gaat vaker dan 4 van de 256 keer goed. Over vele rondes wordt die kans zo klein dat aanvallen onmogelijk worden.", "For each table you can calculate exactly how often a certain difference at the input gives a certain difference at the output. In a perfect table that would be equally often for every combination, but that is not quite possible. The AES table comes very close: no difference succeeds more often than 4 out of 256 times. Over many rounds that chance becomes so small that attacks become impossible."],
      maker: ["De AES-S-box is x ↦ x⁻¹ in GF(2⁸) gevolgd door een affiene afbeelding; de maximale differentiële kans is 4/256 = 2⁻⁶ en de maximale lineaire bias 2⁻⁴. Het wide-trail-ontwerp garandeert minstens 25 actieve S-boxen over vier rondes, dus elk differentieel pad over vier rondes heeft kans ≤ 2⁻¹⁵⁰. Zo bewijst het ontwerp weerstand tegen differentiële en lineaire cryptanalyse.", "The AES S-box is x ↦ x⁻¹ in GF(2⁸) followed by an affine map; the maximum differential probability is 4/256 = 2⁻⁶ and the maximum linear bias 2⁻⁴. The wide-trail design guarantees at least 25 active S-boxes over four rounds, so any differential trail over four rounds has probability ≤ 2⁻¹⁵⁰. That way the design proves resistance to differential and linear cryptanalysis."]
    },
    {
      kop: ["Twee bouwplannen", "Two building plans"],
      tekst: ["Er zijn twee bekende bouwplannen voor een blokcijfer. Bij het ene knip je het blok in twee helften. Je husselt de ene helft met de sleutel en doet het resultaat met ANDERS over de andere. Dan wissel je de helften om. DES werkt zo. Bij het andere bouwplan bewerk je steeds het hele blok tegelijk: vervangen, verplaatsen, sleutel erover. AES werkt zo.", "There are two well-known building plans for a block cipher. In one you cut the block into two halves. You shuffle one half with the key and put the result over the other with XOR. Then you swap the halves. DES works like that. In the other building plan you always work on the whole block at once: substitute, move, key over it. AES works like that."],
      bouwer: ["Het eerste plan heeft een groot voordeel: je husselstap hoeft niet terug te kunnen, want terugrekenen gaat vanzelf. Daardoor mag de husselstap alles zijn. Het nadeel is dat je meer rondes nodig hebt, omdat elke ronde maar de helft verandert. Het tweede plan verandert in elke ronde alles, maar dan moet elke stap wel om te keren zijn, ook de vervangtabel.", "The first plan has a big advantage: your shuffle step does not have to be reversible, because calculating back happens by itself. So the shuffle step can be anything. The drawback is that you need more rounds, because each round changes only half. The second plan changes everything in every round, but then every step must be reversible, including the substitution table."],
      maker: ["Een Feistelnetwerk (DES, Blowfish, Camellia) berekent L′ = R, R′ = L ⊕ F(R, K); decryptie gebruikt dezelfde structuur met omgekeerde sleutelvolgorde, ongeacht of F inverteerbaar is. Luby en Rackoff bewezen dat vier rondes met pseudowillekeurige F een sterke pseudowillekeurige permutatie geven. Een substitutie-permutatienetwerk (AES, Serpent) vraagt inverteerbare lagen, maar bereikt volledige diffusie in minder rondes.", "A Feistel network (DES, Blowfish, Camellia) computes L′ = R, R′ = L ⊕ F(R, K); decryption uses the same structure with reversed key order, whether or not F is invertible. Luby and Rackoff proved that four rounds with pseudorandom F give a strong pseudorandom permutation. A substitution-permutation network (AES, Serpent) needs invertible layers, but reaches full diffusion in fewer rounds."]
    }
  ],
  proef: {
    w: "lawine",
    kop: ["Proefje: zet één bit om", "Try it: flip one bit"],
    tekst: ["Een klein blokcijfer versleutelt 16 bits. Tik een bit van het bericht aan en tel hoeveel bits van de uitkomst omslaan. Probeer het met één ronde en met vier rondes.", "A small block cipher encrypts 16 bits. Tap a bit of the message and count how many bits of the result flip. Try it with one round and with four rounds."],
    opdracht: ["Zet een bit om met één ronde en met vier rondes.", "Flip a bit with one round and with four rounds."]
  },
  vragen: [
    {
      q: ["Wat doet een vervangtabel (S-box) in een blokcijfer?", "What does a swap table (S-box) do in a block cipher?"],
      opts: [
        ["Hij maakt het verband tussen sleutel en uitkomst ingewikkeld", "It makes the link between key and result complicated"],
        ["Hij maakt het blok twee keer zo lang als het bericht", "It makes the block twice as long as the message"],
        ["Hij bewaart de sleutel zodat de ontvanger hem kan lezen", "It stores the key so the receiver can read it"],
        ["Hij telt hoeveel bits er in het bericht aan staan", "It counts how many bits in the message are on"]
      ],
      a: 0,
      why: ["Zonder vervangtabel is het hele cijfer een stelsel sommen dat je kunt oplossen.", "Without a swap table the whole cipher is a system of equations you can solve."]
    },
    {
      q: ["Je verandert één bit van het bericht. Hoeveel bits van de uitkomst veranderen bij een goed blokcijfer?", "You change one bit of the message. How many bits of the result change with a good block cipher?"],
      opts: [
        ["Ongeveer de helft", "About half"],
        ["Precies één, op dezelfde plek", "Exactly one, in the same place"],
        ["Allemaal, elk bit slaat om", "All of them, every bit flips"],
        ["Geen enkel, de uitkomst blijft gelijk", "None, the result stays the same"]
      ],
      a: 0,
      why: ["De helft is het doel: dan schemert er niets door.", "Half is the goal: then nothing shows through."]
    },
    {
      q: ["Waarom heeft een blokcijfer meer dan één ronde?", "Why does a block cipher have more than one round?"],
      opts: [
        ["Pas na een paar rondes raakt elk bit met elk bit verweven", "Only after a few rounds does every bit get tangled with every bit"],
        ["Elke ronde voegt een letter aan het bericht toe", "Every round adds a letter to the message"],
        ["Met één ronde past het bericht niet in het blok", "With one round the message does not fit in the block"],
        ["De ontvanger heeft per ronde een andere computer nodig", "The receiver needs a different computer for each round"]
      ],
      a: 0,
      why: ["Eén ronde verandert alleen het groepje waar het bit zat.", "One round only changes the group the bit was in."]
    }
  ],
  kern: [
    ["Een goed blokcijfer verwart met vervangtabellen en verspreidt door bits te verplaatsen.", "A good block cipher confuses with replacement tables and spreads by moving bits."],
    ["Na genoeg rondes verandert één bit van het bericht ongeveer de helft van de uitkomst.", "After enough rounds one bit of the message changes about half of the result."],
    ["Dat lawine-effect zorgt dat je aan de geheimtekst niet kunt zien wat er in het bericht veranderde.", "That avalanche effect means you cannot see from the secret text what changed in the message."]
  ]
});
