import { les } from '../../les.ts';

export default les({
  slug: "ai-robots-die-leren",
  titel: ["Robots die leren", "Robots that learn"],
  doel: ["Ontdek waarom iets pakken voor een robot moeilijker is dan schaken, en hoe robots nu leren door te oefenen en na te doen.", "Discover why picking something up is harder for a robot than chess, and how robots now learn by practising and imitating."],
  leer: ["Wat voor ons makkelijk is, zoals een kopje pakken, is voor een robot heel moeilijk. Robots leren nu door te oefenen in een nagemaakte wereld, door mensen na te doen en met taalmodellen die opdrachten begrijpen. Toch zijn handige huishoudrobots er nog niet.", "What is easy for us, like picking up a cup, is very hard for a robot. Robots now learn by practising in a simulated world, by imitating people and with language models that understand instructions. Still, handy household robots are not here yet."],
  kaarten: [
    {
      kop: ["Makkelijk voor jou, moeilijk voor een robot", "Easy for you, hard for a robot"],
      tekst: ["Een computer verslaat je met schaken, maar een robot die een kopje uit een volle kast pakt, is nog steeds knap werk. Jij hebt jaren geoefend met grijpen, voelen en je evenwicht houden, en je doet het zonder na te denken. Een robot moet elk gewricht precies sturen, voelen hoe hard hij knijpt en rekening houden met dingen die verschuiven. En dat voor één kopje.", "A computer beats you at chess, but a robot that takes a cup from a full cupboard is still clever work. You have practised grasping, feeling and keeping your balance for years, and you do it without thinking. A robot must steer every joint precisely, feel how hard it squeezes and take account of things that shift. And all that for one cup."],
      bouwer: ["Onderzoekers merkten dit al lang geleden: denkwerk dat wij moeilijk vinden is voor computers vaak makkelijk, en andersom.", "Researchers noticed this long ago: thinking work we find hard is often easy for computers, and the other way round."],
      maker: ["Dit heet de paradox van Moravec. Een schaakprogramma kiest in een stelling uit gemiddeld zo’n 35 zetten, en weet precies waar elk stuk staat. Een arm met 7 gewrichten stuurt zijn motoren honderden keren per seconde bij, met metingen die steeds iets afwijken. De grijper zoekt daarbij de kracht waarmee het kopje niet glijdt en ook niet breekt.", "This is called Moravec’s paradox. In a position a chess program chooses from about 35 moves on average, and knows exactly where every piece is. An arm with 7 joints adjusts its motors hundreds of times per second, with measurements that are always slightly off. Meanwhile the gripper looks for the force at which the cup does not slip and does not break either."]
    },
    {
      kop: ["Oefenen in een nagemaakte wereld", "Practising in a simulated world"],
      tekst: ["Een echte robot die duizend keer valt, gaat kapot. Daarom oefenen robots eerst in een computerwereld waarin zwaartekracht en botsingen zijn nagemaakt. Daar kunnen duizenden robots tegelijk oefenen, sneller dan de echte tijd, met leren door te proberen. Een robothond leert zo in een paar uur lopen, ook over trappen en losse stenen. Vallen kost daar niets.", "A real robot that falls a thousand times breaks. That is why robots first practise in a computer world in which gravity and collisions are simulated. There thousands of robots can practise at once, faster than real time, with learning by trying. A robot dog learns to walk that way in a few hours, even over stairs and loose stones. Falling costs nothing there."],
      bouwer: ["Het lastige is de overstap naar het echte werk: de echte wereld is net anders dan de nagemaakte. Makers veranderen daarom steeds iets in de nagemaakte wereld, zoals de gladheid van de vloer. Dan schrikt de robot minder van verrassingen.", "The tricky part is the move to the real thing: the real world is slightly different from the simulated one. So makers keep changing something in the simulated world, such as how slippery the floor is. Then the robot is less upset by surprises."],
      maker: ["De kloof heet sim-to-real, de aanpak domain randomisation. Per oefenronde kiest de computer willekeurige waarden, bijvoorbeeld een wrijving tussen 0,4 en 1,2 en een gewicht dat tot 20 procent afwijkt. Lukt het bij al die waarden, dan lukt het meestal ook op een echte vloer die er ergens tussenin zit. Met 4000 robots tegelijk levert één minuut bijna drie dagen oefentijd op.", "The gap is called sim-to-real, the approach domain randomisation. For each practice round the computer picks random values, for example a friction between 0.4 and 1.2 and a weight that is up to 20 percent off. If it works for all those values, it usually also works on a real floor that lies somewhere in between. With 4000 robots at once, one minute yields almost three days of practice."]
    },
    {
      kop: ["Mensen nadoen", "Imitating people"],
      tekst: ["Een andere manier: laat een mens het voordoen. Iemand bestuurt de robotarm op afstand en vouwt bijvoorbeeld een handdoek. Dat gebeurt honderden keren, en de robot leert van al die opnames welke beweging bij welk beeld hoort. Zo leren robots klussen die moeilijk in punten te vangen zijn, zoals een veter strikken of een tafel afruimen. Goed voordoen is dan alles.", "Another way: let a person demonstrate it. Someone controls the robot arm remotely and, for example, folds a towel. That happens hundreds of times, and the robot learns from all those recordings which movement belongs with which image. That is how robots learn jobs that are hard to capture in points, such as tying a shoelace or clearing a table. Showing it well is then everything."],
      bouwer: ["Het nadeel: voordoen kost veel mensenwerk, en een robot kan alleen wat hij vaak genoeg gezien heeft. Ligt de handdoek net anders dan in alle opnames, dan weet hij soms niet meer wat hij moet doen. Daarom doen mensen het expres steeds iets anders voor.", "The drawback: showing it costs a lot of human work, and a robot can only do what it has seen often enough. If the towel lies slightly differently from all the recordings, it sometimes no longer knows what to do. So people deliberately demonstrate it a little differently each time."],
      maker: ["Dit heet imitatieleren: het model leert van paren, het camerabeeld erin en de beweging eruit. Het zwakke punt is dat fouten zich opstapelen. Wijkt de arm een klein beetje af, dan ziet hij een beeld dat niet in de opnames zit, en wijkt hij bij de volgende stap verder af. Daarom voorspellen veel modellen een reeks van tientallen kleine bewegingen in één keer.", "This is called imitation learning: the model learns from pairs, the camera image in and the movement out. The weak point is that errors pile up. If the arm is off by a little, it sees an image that is not in the recordings, and at the next step it is off by more. That is why many models predict a series of dozens of small movements in one go."]
    },
    {
      kop: ["Een taalmodel in een robot", "A language model in a robot"],
      tekst: ["Nieuwe robots krijgen een model dat beelden ziet, taal begrijpt en bewegingen kiest. Je zegt: leg het fruit in de schaal. Het model herkent wat fruit is, ook een vrucht die het bij het oefenen nooit zag, en zet de opdracht om in bewegingen. De kennis uit miljoenen teksten en plaatjes helpt de robot zo om dingen te snappen die nooit zijn voorgedaan.", "New robots get a model that sees images, understands language and chooses movements. You say: put the fruit in the bowl. The model recognises what fruit is, even a fruit it never saw during practice, and turns the instruction into movements. The knowledge from millions of texts and pictures thus helps the robot understand things that were never demonstrated."],
      bouwer: ["Het model plant in grote stappen; een snellere regelaar zorgt dat de arm soepel en veilig beweegt. Dat verdeelt het werk: nadenken mag een halve seconde duren, maar bijsturen moet honderden keren per seconde.", "The model plans in big steps; a faster controller makes sure the arm moves smoothly and safely. That splits the work: thinking may take half a second, but correcting has to happen hundreds of times per second."],
      maker: ["Zulke modellen heten vision-language-action, kortweg VLA. Ze knippen elke beweging in stukjes, bijvoorbeeld 256 standen per as, zodat het model een stand kan voorspellen zoals een taalmodel een token voorspelt. Het grote model geeft een paar keer per seconde een nieuw doel. Een snelle regelaar maakt daar honderden kleine stappen per seconde van.", "Such models are called vision-language-action, VLA for short. They cut every movement into pieces, for example 256 positions per axis, so that the model can predict a position just as a language model predicts a token. The large model gives a new target a few times per second. A fast controller turns that into hundreds of small steps per second."]
    },
    {
      kop: ["Waar robots nu staan", "Where robots are now"],
      tekst: ["In fabrieken en magazijnen werken al heel veel robots, vaak achter een hek en met steeds dezelfde beweging. Robots die met mensen samenwerken en verschillende klussen doen, komen langzaam op. Een robot die bij jou thuis de was opvouwt, de vaatwasser uitruimt en de trap op loopt, bestaat als proef, maar is nog traag, duur en niet betrouwbaar genoeg.", "In factories and warehouses many robots already work, often behind a fence and with the same movement every time. Robots that work together with people and do different jobs are slowly emerging. A robot that folds the laundry at your home, empties the dishwasher and climbs the stairs exists as a trial, but is still slow, expensive and not reliable enough."],
      bouwer: ["Veiligheid weegt zwaar: een fout van een chatbot is een verkeerde zin, een fout van een robot kan iemand raken. Daarom krijgen zulke robots een noodstop, begrensde kracht en sensoren die merken dat er iemand te dichtbij komt.", "Safety weighs heavily: a mistake by a chatbot is a wrong sentence, a mistake by a robot can hit someone. That is why such robots get an emergency stop, limited force and sensors that notice when someone comes too close."],
      maker: ["Betrouwbaarheid is streng rekenwerk. Lukt een greep in 99 procent van de gevallen, dan gaat het bij 500 grepen per dag nog 5 keer mis, en steeds moet er iemand bij komen. Bij 99,9 procent is dat eens in de twee dagen. De vorm telt ook mee: een robot op twee benen gebruikt al stroom om overeind te blijven, een robot op wielen bijna niet.", "Reliability is strict arithmetic. If a grip succeeds in 99 percent of cases, it still goes wrong 5 times at 500 grips a day, and each time someone has to come over. At 99.9 percent that is once every two days. Shape matters too: a robot on two legs already uses power to stay upright, a robot on wheels hardly any."]
    }
  ],
  proef: {
    w: "ai-kern-p-robot",
    kop: ["Wat is moeilijk voor een robot?", "What is hard for a robot?"],
    tekst: ["Sommige dingen zijn voor een computer makkelijk en voor een robot moeilijk. Sorteer de klussen.", "Some things are easy for a computer and hard for a robot. Sort the jobs."],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Waarom oefenen robots eerst in een computerwereld?", "Why do robots first practise in a computer world?"],
      opts: [
        ["Daar mogen ze vallen", "There they can fall without breaking"],
        ["De echte wereld is te klein om in te oefenen", "The real world is too small"],
        ["Robots mogen niet buiten komen", "Robots are not allowed outside"],
        ["Daar hoeven ze niets te leren", "There they do not need to learn anything"]
      ],
      a: 0,
      why: ["Duizenden robots kunnen er tegelijk en snel oefenen, zonder schade.", "Thousands of robots can practise there at once and quickly, without damage."]
    },
    {
      q: ["Hoe leert een robot een handdoek vouwen?", "How does a robot learn to fold a towel?"],
      opts: [
        ["Een mens doet het honderden keren voor", "A person demonstrates it hundreds of times"],
        ["Het leest een handleiding over vouwen", "It reads a manual about folding"],
        ["Het krijgt één filmpje te zien", "It is shown one video"],
        ["Het vouwt de handdoek met regels die een programmeur schreef", "It folds the towel with rules a programmer wrote"]
      ],
      a: 0,
      why: ["Van al die opnames leert de robot welke beweging bij welk beeld hoort.", "From all those recordings the robot learns which movement goes with which image."]
    },
    {
      q: ["Zet de stappen in de goede volgorde: een robot met een taalmodel krijgt een opdracht.", "Put the steps in the right order: a robot with a language model gets an instruction."],
      opts: [
        ["Je zegt: leg het fruit in de schaal", "You say: put the fruit in the bowl"],
        ["Het model herkent het fruit op het camerabeeld", "The model recognises the fruit in the camera image"],
        ["Het kiest de bewegingen in grote stappen", "It chooses the movements in big steps"],
        ["Een regelaar laat de arm soepel bewegen", "A controller makes the arm move smoothly"]
      ],
      why: ["Van opdracht naar herkennen, plannen en dan precies bewegen.", "From instruction to recognising, planning and then moving precisely."],
      kind: "order"
    }
  ],
  kern: [
    ["Grijpen en bewegen is voor een robot moeilijker dan schaken.", "Grasping and moving is harder for a robot than chess."],
    ["Robots leren door te oefenen in een computerwereld en mensen na te doen.", "Robots learn by practising in a computer world and imitating people."],
    ["Een taalmodel helpt een robot opdrachten en nieuwe dingen te begrijpen.", "A language model helps a robot understand instructions and new things."]
  ]
});
