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
      maker: ["Dit heet de paradox van Moravec. Bewegen in een rommelige echte wereld vraagt snel reageren op onzekere metingen, met weinig ruimte voor fouten: een te harde greep breekt het kopje.", "This is called Moravec’s paradox. Moving in a messy real world requires reacting quickly to uncertain measurements, with little room for mistakes: too hard a grip breaks the cup."]
    },
    {
      kop: ["Oefenen in een nagemaakte wereld", "Practising in a simulated world"],
      tekst: ["Een echte robot die duizend keer valt, gaat kapot. Daarom oefenen robots eerst in een computerwereld waarin zwaartekracht en botsingen zijn nagemaakt. Daar kunnen duizenden robots tegelijk oefenen, sneller dan de echte tijd, met leren door te proberen. Een robothond leert zo in een paar uur lopen, ook over trappen en losse stenen. Vallen kost daar niets.", "A real robot that falls a thousand times breaks. That is why robots first practise in a computer world in which gravity and collisions are simulated. There thousands of robots can practise at once, faster than real time, with learning by trying. A robot dog learns to walk that way in a few hours, even over stairs and loose stones. Falling costs nothing there."],
      bouwer: ["Het lastige is de overstap naar het echte werk: de echte wereld is net anders dan de nagemaakte. Makers veranderen daarom steeds iets in de nagemaakte wereld, zoals de gladheid van de vloer. Dan schrikt de robot minder van verrassingen.", "The tricky part is the move to the real thing: the real world is slightly different from the simulated one. So makers keep changing something in the simulated world, such as how slippery the floor is. Then the robot is less upset by surprises."],
      maker: ["Om die kloof te verkleinen, varieert de computerwereld steeds: andere wrijving, ander gewicht, ander licht. Een robot die met al die varianten overweg kan, kan vaak ook met de echte wereld overweg.", "To close that gap, the computer world keeps varying: different friction, different weight, different light. A robot that can cope with all those variants can often cope with the real world too."]
    },
    {
      kop: ["Mensen nadoen", "Imitating people"],
      tekst: ["Een andere manier: laat een mens het voordoen. Iemand bestuurt de robotarm op afstand en vouwt bijvoorbeeld een handdoek. Dat gebeurt honderden keren, en de robot leert van al die opnames welke beweging bij welk beeld hoort. Zo leren robots klussen die moeilijk in punten te vangen zijn, zoals een veter strikken of een tafel afruimen. Goed voordoen is dan alles.", "Another way: let a person demonstrate it. Someone controls the robot arm remotely and, for example, folds a towel. That happens hundreds of times, and the robot learns from all those recordings which movement belongs with which image. That is how robots learn jobs that are hard to capture in points, such as tying a shoelace or clearing a table. Showing it well is then everything."],
      bouwer: ["Het nadeel: voordoen kost veel mensenwerk, en een robot kan alleen wat hij vaak genoeg gezien heeft. Ligt de handdoek net anders dan in alle opnames, dan weet hij soms niet meer wat hij moet doen. Daarom doen mensen het expres steeds iets anders voor.", "The drawback: showing it costs a lot of human work, and a robot can only do what it has seen often enough. If the towel lies slightly differently from all the recordings, it sometimes no longer knows what to do. So people deliberately demonstrate it a little differently each time."],
      maker: ["Labs delen hun opnames nu in grote verzamelingen met miljoenen bewegingen van veel soorten robots. Een model dat op al die robots samen leert, blijkt nieuwe klussen sneller op te pakken dan een model voor één robot.", "Labs now share their recordings in large collections with millions of movements from many kinds of robots. A model that learns on all those robots together turns out to pick up new jobs faster than a model for one robot."]
    },
    {
      kop: ["Een taalmodel in een robot", "A language model in a robot"],
      tekst: ["Nieuwe robots krijgen een model dat beelden ziet, taal begrijpt en bewegingen kiest. Je zegt: leg het fruit in de schaal. Het model herkent wat fruit is, ook een vrucht die het bij het oefenen nooit zag, en zet de opdracht om in bewegingen. De kennis uit miljoenen teksten en plaatjes helpt de robot zo om dingen te snappen die nooit zijn voorgedaan.", "New robots get a model that sees images, understands language and chooses movements. You say: put the fruit in the bowl. The model recognises what fruit is, even a fruit it never saw during practice, and turns the instruction into movements. The knowledge from millions of texts and pictures thus helps the robot understand things that were never demonstrated."],
      bouwer: ["Het model plant in grote stappen; een snellere regelaar zorgt dat de arm soepel en veilig beweegt. Dat verdeelt het werk: nadenken mag een halve seconde duren, maar bijsturen moet honderden keren per seconde.", "The model plans in big steps; a faster controller makes sure the arm moves smoothly and safely. That splits the work: thinking may take half a second, but correcting has to happen hundreds of times per second."],
      maker: ["Makers noemen zulke modellen beeld, taal en actie in één. Ze voorspellen bewegingen als een soort woorden, net zoals een taalmodel het volgende woord voorspelt, en worden bijgeschaafd op opnames van robots.", "Makers call such models vision, language and action in one. They predict movements as a kind of words, just as a language model predicts the next word, and are fine-tuned on robot recordings."]
    },
    {
      kop: ["Waar robots nu staan", "Where robots are now"],
      tekst: ["In fabrieken en magazijnen werken al heel veel robots, vaak achter een hek en met steeds dezelfde beweging. Robots die met mensen samenwerken en verschillende klussen doen, komen langzaam op. Een robot die bij jou thuis de was opvouwt, de vaatwasser uitruimt en de trap op loopt, bestaat als proef, maar is nog traag, duur en niet betrouwbaar genoeg.", "In factories and warehouses many robots already work, often behind a fence and with the same movement every time. Robots that work together with people and do different jobs are slowly emerging. A robot that folds the laundry at your home, empties the dishwasher and climbs the stairs exists as a trial, but is still slow, expensive and not reliable enough."],
      bouwer: ["Veiligheid weegt zwaar: een fout van een chatbot is een verkeerde zin, een fout van een robot kan iemand raken. Daarom krijgen zulke robots een noodstop, begrensde kracht en sensoren die merken dat er iemand te dichtbij komt.", "Safety weighs heavily: a mistake by a chatbot is a wrong sentence, a mistake by a robot can hit someone. That is why such robots get an emergency stop, limited force and sensors that notice when someone comes too close."],
      maker: ["Bedrijven bouwen robots in de vorm van een mens, omdat huizen en fabrieken voor mensen gemaakt zijn. Critici vinden wielen en simpele armen vaak handiger. Welke vorm wint, is nog open.", "Companies build robots in the shape of a person, because homes and factories are made for people. Critics often find wheels and simple arms more practical. Which shape wins is still open."]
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
