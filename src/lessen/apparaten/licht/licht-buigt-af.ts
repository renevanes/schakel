import { les } from '../../les.ts';

export default les({
  slug: "app-licht-buigt-af",
  titel: ["Licht buigt af", "Light bends"],
  doel: ["Ontdek waarom een rietje in water geknikt lijkt, hoe licht in een glasvezel opgesloten blijft en hoe een regenboog ontstaat.", "Discover why a straw in water looks bent, how light stays trapped inside a glass fibre and how a rainbow forms."],
  leer: ["In water en glas gaat licht langzamer. Komt het er schuin in, dan maakt het een knik. Dat heet lichtbreking. Komt het er te schuin weer uit, dan kan het niet weg en blijft het binnen: zo reist licht door een glasvezel.", "In water and glass light goes more slowly. If it enters at a slant, it makes a turn. That is called refraction. If it tries to leave at too great a slant, it cannot get out and stays inside: that is how light travels through a glass fibre."],
  kaarten: [
    {
      kop: ["Het geknikte rietje", "The bent straw"],
      tekst: ["Zet een rietje in een glas water en kijk schuin van opzij. Precies bij het wateroppervlak lijkt het geknikt. Het rietje is natuurlijk recht. Het licht dat uit het water komt, maakt een knik op de grens met de lucht, en jouw ogen denken dat het rechtdoor kwam. Dit heet lichtbreking. Een zwembad lijkt daardoor ook ondieper dan het is. Wie een munt van de bodem wil pakken, grijpt er de eerste keer vaak net overheen.", "Put a straw in a glass of water and look at a slant from the side. Exactly at the water’s surface it seems bent. The straw is straight of course. The light coming out of the water makes a turn at the border with the air, and your eyes think it came in a straight line. This is called refraction. It also makes a swimming pool look shallower than it is. If you want to grab a coin from the bottom, you often reach just over it the first time."],
      bouwer: ["Vogels die op vis jagen hebben hier last van. Een reiger mikt daarom lager dan waar hij de vis ziet. Recht van boven is er geen knik, en daarom duikt een ijsvogel het liefst bijna loodrecht.", "Birds that hunt fish are bothered by this. That is why a heron aims lower than where it sees the fish. Straight from above there is no turn, and so a kingfisher prefers to dive almost vertically."],
      maker: ["Recht van boven gezien deel je de diepte door de brekingsindex van water, 1,33. Een bad van 2 meter diep lijkt dus 2 ÷ 1,33 = 1,5 meter. Kijk je schuin, dan lijkt het nog ondieper.", "Seen straight from above you divide the depth by the refractive index of water, 1.33. So a pool 2 metres deep looks 2 ÷ 1.33 = 1.5 metres deep. If you look at a slant, it seems shallower still."]
    },
    {
      kop: ["Waarom het een knik maakt", "Why it makes a turn"],
      tekst: ["Stel je een skelter voor die schuin van het asfalt het zand in rijdt. Eén wiel raakt het zand als eerste en gaat trager, terwijl het andere nog snel rijdt. De skelter draait daardoor vanzelf een stukje. Zo gaat het ook met licht. In water gaat het een kwart langzamer dan in lucht, in glas een derde langzamer. Komt het er schuin in, dan draait het. Rijd je er recht op af, dan raken beide wielen het zand tegelijk en is er geen knik.", "Imagine a go-kart driving at a slant from tarmac into sand. One wheel hits the sand first and slows down, while the other is still going fast. That makes the go-kart turn a little by itself. The same happens with light. In water it goes a quarter more slowly than in air, in glass a third more slowly. If it enters at a slant, it turns. If you drive straight at it, both wheels hit the sand together and there is no turn."],
      bouwer: ["Hoeveel trager licht in een stof gaat, heet de brekingsindex. Lucht heeft 1, water 1,33 en glas ongeveer 1,5. Hoe groter het verschil tussen twee stoffen, hoe scherper de knik.", "How much slower light goes in a material is called the refractive index. Air has 1, water 1.33 and glass about 1.5. The greater the difference between two materials, the sharper the turn."],
      maker: ["De regel is n₁ × sin(hoek₁) = n₂ × sin(hoek₂), gevonden door Snellius in Leiden in 1621. Van lucht naar glas onder 45 graden: sin 45° ÷ 1,5 = 0,471, dus de straal gaat verder onder 28 graden.", "The rule is n₁ × sin(angle₁) = n₂ × sin(angle₂), found by Snellius in Leiden in 1621. From air to glass at 45 degrees: sin 45° ÷ 1.5 = 0.471, so the ray continues at 28 degrees."]
    },
    {
      kop: ["Opgesloten in glas", "Trapped in glass"],
      tekst: ["Kijk onder water schuin omhoog en je ziet geen lucht, maar een spiegel. Komt licht namelijk van binnen heel schuin bij de rand, dan zou de knik zo groot worden dat het er niet meer uit kan. Alles kaatst dan terug. Dat heet totale terugkaatsing. Het is een betere spiegel dan een echte, want er gaat niets verloren. Een diamant is zo geslepen dat het licht er een paar keer in rondkaatst voor het naar buiten komt, en daarom schittert hij.", "Look up at a slant under water and you see no air, but a mirror. If light reaches the edge from inside at a great slant, the turn would become so large that it can no longer get out. Everything then bounces back. That is called total internal reflection. It is a better mirror than a real one, because nothing is lost. A diamond is cut so that light bounces around inside a few times before it comes out, and that is why it sparkles."],
      bouwer: ["De grens tussen wel en niet ontsnappen ligt voor elke stof ergens anders. Hoe hoger de brekingsindex, hoe eerder het licht gevangen zit. Diamant heeft een heel hoge, en daarom is een nepsteen van glas zo dof.", "The border between escaping and not escaping is different for each material. The higher the refractive index, the sooner the light is trapped. Diamond has a very high one, and that is why a fake stone made of glass is so dull."],
      maker: ["De grenshoek volgt uit sin(hoek) = 1 ÷ n. Voor glas met n = 1,5 is dat 42 graden, voor diamant met n = 2,42 maar 24 graden. Die hoek meet je vanaf de lijn haaks op de rand. Elke straal die schuiner aankomt, kaatst volledig terug.", "The critical angle follows from sin(angle) = 1 ÷ n. For glass with n = 1.5 that is 42 degrees, for diamond with n = 2.42 only 24 degrees. Every ray arriving at a greater slant, measured from the right-angled line, bounces back completely."]
    },
    {
      kop: ["Licht door een haardun draadje", "Light through a hair-thin thread"],
      tekst: ["Een glasvezel is een draadje glas, ongeveer zo dun als een haar. Het licht dat er aan de ene kant in gaat, raakt de rand steeds heel schuin en kaatst dus telkens terug. Zo volgt het de vezel door elke bocht, ook onder de zee door. Een laser aan het begin gaat miljarden keren per seconde aan en uit, en aan het eind leest een lichtsensor dat als enen en nullen. Een arts kijkt met een bundel van zulke draadjes in je maag.", "A glass fibre is a thread of glass, about as thin as a hair. Light that goes in at one end always hits the edge at a great slant, so it bounces back every time. That way it follows the fibre round every bend, even under the sea. A laser at the start goes on and off billions of times a second, and at the end a light sensor reads that as ones and zeros. A doctor uses a bundle of such threads to look into your stomach."],
      bouwer: ["Een vezel heeft een kern en een mantel eromheen met een net iets lagere brekingsindex. Zo kaatst het licht al op de grens binnenin, en maakt vuil of een kras aan de buitenkant niets uit. Buig je hem te scherp, dan lekt er wel licht weg.", "A fibre has a core and a cladding around it with a slightly lower refractive index. That way the light already bounces at the border inside, and dirt or a scratch on the outside does not matter. If you bend it too sharply, light does leak out."],
      maker: ["Met een kern van 1,468 en een mantel van 1,463 is de grenshoek 85 graden: alleen bijna evenwijdig licht blijft binnen. Goed glas verliest 0,2 decibel per kilometer. Na 50 kilometer is dat 10 decibel, en is er nog een tiende van het licht over.", "With a core of 1.468 and a cladding of 1.463 the critical angle is 85 degrees: only almost parallel light stays inside. Good glass loses 0.2 decibels per kilometre. After 50 kilometres that is 10 decibels, and a tenth of the light is left."]
    },
    {
      kop: ["Wit licht uit elkaar", "White light pulled apart"],
      tekst: ["Wit licht is een mengsel van alle kleuren. In glas en water gaat blauw net iets langzamer dan rood, en daarom maakt het een scherpere knik. Een prisma trekt de kleuren zo uit elkaar. Een regenboog doet hetzelfde met miljoenen druppels. In elke druppel gaat het licht erin, kaatst het tegen de achterkant en komt het er weer uit, met de kleuren gescheiden. Daarom staat de zon altijd achter je als je een regenboog ziet.", "White light is a mix of all colours. In glass and water blue goes slightly more slowly than red, and so it makes a sharper turn. That is how a prism pulls the colours apart. A rainbow does the same with millions of drops. In every drop the light goes in, bounces off the back and comes out again, with the colours separated. That is why the Sun is always behind you when you see a rainbow."],
      bouwer: ["In een cameralens is dit effect juist lastig: elke kleur valt dan net op een andere plek scherp, en je ziet paarse randjes. Makers lossen het op met meer lenzen van verschillende soorten glas achter elkaar.", "In a camera lens this effect is a nuisance: every colour then comes into focus in a slightly different place, and you see purple edges. Makers solve it with several lenses of different kinds of glass in a row."],
      maker: ["Rood komt onder 42 graden uit de druppel, violet onder 40 graden, gemeten vanaf het punt recht tegenover de zon. Daardoor staat rood altijd aan de buitenkant van de boog. Staat de zon hoger dan 42 graden, dan zie je vanaf de grond geen regenboog.", "Red leaves the drop at 42 degrees, violet at 40 degrees, measured from the point directly opposite the Sun. That is why red is always on the outside of the bow. If the Sun is higher than 42 degrees, you see no rainbow from the ground."]
    }
  ],
  proef: {
    w: "app-licht-buigt-af-p",
    kop: ["Proefje: kaatsen of afbuigen?", "Try it: bounce or bend?"],
    tekst: ["Gaat het licht erdoorheen, of komt het terug?", "Does the light pass through, or does it come back?"],
    opdracht: ["Kies wat het licht hier doet.", "Choose what the light does here."]
  },
  vragen: [
    {
      q: ["Waardoor maakt licht een knik als het schuin in glas komt?", "What makes light turn when it enters glass at a slant?"],
      opts: [
        ["Licht gaat in glas langzamer", "Light goes more slowly in glass"],
        ["Glas trekt licht aan als een magneet", "Glass attracts light like a magnet"],
        ["Licht wordt in glas zwaarder", "Light gets heavier in glass"],
        ["Het glas is van binnen altijd een beetje krom geslepen", "Glass is always ground slightly crooked inside"]
      ],
      a: 0,
      why: ["Eén kant van de bundel remt eerst, en daardoor draait hij.", "One side of the beam slows down first, and that makes it turn."]
    },
    {
      q: ["Waarom lekt het licht niet uit een glasvezel?", "Why does light not leak out of a glass fibre?"],
      opts: [
        ["Het raakt de rand zo schuin dat alles terugkaatst", "It hits the edge at too great a slant to escape"],
        ["De binnenkant is met een laagje zilver bekleed", "The inside is coated with a thin layer of silver"],
        ["De vezel wordt met een lamp verlicht", "The fibre is lit by a lamp"],
        ["Licht is te dik voor de wand van het glas", "Light is too thick for the wall of the glass"]
      ],
      a: 0,
      why: ["Dat heet totale terugkaatsing. Er gaat bijna niets verloren.", "That is called total internal reflection. Almost nothing is lost."]
    },
    {
      q: ["Welke twee dingen kloppen?", "Which two things are true?"],
      opts: [
        ["In een regenboog staat rood buitenaan", "In a rainbow red is on the outside"],
        ["Je ziet een regenboog met de zon achter je", "You see a rainbow with the Sun behind you"],
        ["Een prisma voegt kleuren toe aan het licht", "A prism adds colours to the light"],
        ["Recht van boven maakt licht de scherpste knik", "Straight from above light makes the sharpest turn"]
      ],
      a: [0, 1],
      why: ["De kleuren zaten al in het witte licht. Recht van boven is er helemaal geen knik.", "The colours were already in the white light. Straight from above there is no turn at all."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Licht maakt een knik als het schuin van de ene stof in de andere gaat.", "Light makes a turn when it goes at a slant from one material into another."],
    ["Komt licht te schuin bij de rand, dan blijft het binnen, zoals in een glasvezel.", "If light reaches the edge at too great a slant, it stays inside, as in a glass fibre."],
    ["Elke kleur buigt iets anders af, en zo ontstaat een regenboog.", "Every colour bends slightly differently, and that makes a rainbow."]
  ]
});
