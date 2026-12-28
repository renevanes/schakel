import { les } from '../../les.ts';

export default les({
  slug: "app-wrijving-en-lucht",
  titel: ["Wrijving en wind tegen", "Friction and air resistance"],
  doel: ["Ontdek waarom wrijving je remt en ook vooruithelpt, en waarom twee keer zo hard rijden veel meer dan twee keer zoveel kost.", "Discover why friction slows you down and also helps you forward, and why going twice as fast costs much more than twice as much."],
  leer: ["Wrijving maakt van beweging warmte. Zonder wrijving zou je nooit stoppen, maar ook nooit vertrekken. Bij hoge snelheid wordt de lucht de baas: twee keer zo snel is vier keer zoveel tegenkracht. Daarom hebben treinen en auto’s een ronde neus.", "Friction turns motion into heat. Without friction you would never stop, but never get going either. At high speed the air takes over: twice as fast is four times as much resistance. That is why trains and cars have a rounded nose."],
  kaarten: [
    {
      kop: ["Ruw op ruw", "Rough on rough"],
      tekst: ["Wrijf je handen hard tegen elkaar. Ze worden warm. Hoe glad een oppervlak ook lijkt, van heel dichtbij zitten er bobbels op die in elkaar haken. Schuif je ze over elkaar, dan kost dat kracht, en die kracht wordt warmte. In een machine wil je dat meestal niet: het kost energie en onderdelen slijten. Een druppel olie tussen de bobbels helpt al, want dan glijden ze over een laagje vloeistof in plaats van over elkaar.", "Rub your hands together hard. They get warm. However smooth a surface looks, from very close up it has bumps that hook into each other. If you slide them across each other, that takes force, and that force becomes heat. In a machine you usually do not want that: it costs energy and parts wear out. A drop of oil between the bumps already helps, because then they slide over a layer of liquid instead of over each other."],
      bouwer: ["Rollen kost veel minder dan schuiven. Daarom zitten er in bijna elk draaiend apparaat kogellagers: kleine stalen balletjes tussen twee ringen. Je vindt ze in een fietswiel, een wasmachine en een ventilator.", "Rolling costs much less than sliding. That is why almost every rotating device contains ball bearings: little steel balls between two rings. You find them in a bicycle wheel, a washing machine and a fan."],
      maker: ["De wrijvingskracht is ongeveer F = μ × N, met N de kracht waarmee de vlakken op elkaar drukken. Rubber op droog asfalt heeft μ rond 0,8, staal op staal met olie rond 0,1. Opvallend: hoe groot het raakvlak is, maakt in deze regel niet uit.", "The friction force is roughly F = μ × N, with N the force pressing the surfaces together. Rubber on dry asphalt has μ around 0.8, steel on steel with oil around 0.1. Remarkably, the size of the contact area does not matter in this rule."]
    },
    {
      kop: ["Zonder wrijving kom je nergens", "Without friction you get nowhere"],
      tekst: ["Wrijving heeft een slechte naam, maar je kunt niet zonder. Je schoen heeft houvast nodig om je af te zetten, en een band om te trekken, te remmen en een bocht te maken. Op ijs is die houvast bijna weg, en dan doet een sterke motor niets meer: de wielen slippen. Ook een schroef, een knoop in een touw en een potlood op papier werken alleen door wrijving. Techniek is dus kiezen: hier veel, daar juist weinig.", "Friction has a bad name, but you cannot do without it. Your shoe needs grip to push off, and a tyre needs it to pull, to brake and to take a bend. On ice that grip is almost gone, and then a strong engine does nothing any more: the wheels spin. A screw, a knot in a rope and a pencil on paper also only work because of friction. So technology is choosing: a lot here, very little there."],
      bouwer: ["Een band heeft één voorraad grip voor alles samen. Gebruik je hem helemaal op om te remmen, dan is er niets over om te sturen. Daarom rem je beter vóór een bocht dan erin.", "A tyre has one supply of grip for everything together. If you use it all up on braking, nothing is left for steering. That is why it is better to brake before a bend than in it."],
      maker: ["Met μ = 0,8 en een auto van 1.000 kilo is de grens 0,8 × 1.000 × 9,81 = 7.848 newton. De sterkste remming is dan 7,8 meter per seconde in het kwadraat. De massa valt weg: een zware auto remt met dezelfde banden even snel als een lichte.", "With μ = 0.8 and a car of 1,000 kilos the limit is 0.8 × 1,000 × 9.81 = 7,848 newtons. The strongest braking is then 7.8 metres per second squared. The mass drops out: with the same tyres a heavy car brakes as quickly as a light one."]
    },
    {
      kop: ["De lucht duwt terug", "The air pushes back"],
      tekst: ["Steek op de fiets je hand uit. Bij langzaam fietsen voel je bijna niets, bij een afdaling duwt de lucht er flink tegen. Dat heeft twee redenen. Ga je twee keer zo snel, dan bots je elke seconde tegen twee keer zoveel lucht. En die lucht moet ook nog twee keer zo snel opzij. Samen is dat vier keer zoveel tegenkracht. Drie keer zo snel is zelfs negen keer. Daarom merk je bij een slakkengang niets van de lucht, en in een trein alles.", "Stick out your hand on your bike. When cycling slowly you feel almost nothing, on a downhill the air pushes hard against it. There are two reasons for that. If you go twice as fast, you hit twice as much air every second. And that air also has to move aside twice as fast. Together that is four times as much resistance. Three times as fast is even nine times. That is why at a snail’s pace you notice nothing of the air, and in a train everything."],
      bouwer: ["Dit heet een kwadratisch verband: de kracht groeit met de snelheid keer zichzelf. Het verklaart ook waarom wielrenners achter elkaar rijden. In de luwte van een ander scheelt het zomaar een derde van het werk.", "This is called a quadratic relationship: the force grows with the speed times itself. It also explains why racing cyclists ride behind each other. In someone else’s shelter it can easily save a third of the work."],
      maker: ["In formule: F = ½ × ρ × C × A × v², met ρ de dichtheid van de lucht, C de luchtweerstandswaarde en A de voorkant in vierkante meter. Voor een auto met C × A = 0,6 en ρ = 1,2 geeft 100 kilometer per uur (27,8 meter per seconde) 278 newton. Bij 130 is dat 469 newton: 1,69 keer zoveel, want (130 ÷ 100)² = 1,69.", "As a formula: F = ½ × ρ × C × A × v², with ρ the density of the air, C the drag coefficient and A the front in square metres. For a car with C × A = 0.6 and ρ = 1.2, 100 kilometres per hour (27.8 metres per second) gives 278 newtons. At 130 it is 469 newtons: 1.69 times as much, because (130 ÷ 100)² = 1.69."]
    },
    {
      kop: ["De vorm maakt het verschil", "The shape makes the difference"],
      tekst: ["Een vrachtwagen met een platte voorkant duwt de lucht als een muur voor zich uit. Een druppelvorm laat de lucht rustig opzij glijden en achter zich weer sluiten. Vooral dat laatste is belangrijk. Achter een plat ding ontstaan wervels, en die zuigen het naar achteren. Daarom heeft een snelle trein een lange neus en ook een lange staart, en zitten er steeds vaker flappen achter op een vrachtwagen.", "A lorry with a flat front pushes the air ahead of it like a wall. A drop shape lets the air slide gently aside and close again behind it. That last part matters most. Behind a flat thing swirls appear, and they suck it backwards. That is why a fast train has a long nose and a long tail too, and why lorries increasingly have flaps at the back."],
      bouwer: ["Hoe goed een vorm door de lucht glijdt, staat in één getal: de luchtweerstandswaarde (cw-waarde). Een gewone auto zit rond 0,3, een blok rond 1 en een druppel onder 0,1. Ingenieurs meten hem in een windtunnel of rekenen hem uit.", "How well a shape slides through the air is put in one number: the drag coefficient. An ordinary car is around 0.3, a block around 1 and a drop below 0.1. Engineers measure it in a wind tunnel or calculate it."],
      maker: ["De stroming laat los waar de lucht tegen oplopende druk in moet. Een golfbal heeft daarom putjes: die maken het dunne luchtlaagje onrustig, zodat het langer blijft plakken en het zog smaller wordt. De bal vliegt er ongeveer twee keer zo ver door.", "The flow separates where the air has to move against rising pressure. That is why a golf ball has dimples: they make the thin layer of air restless, so that it sticks longer and the wake gets narrower. It makes the ball fly about twice as far."]
    },
    {
      kop: ["Waarom topsnelheid zo duur is", "Why top speed is so expensive"],
      tekst: ["Elke fiets, auto en trein heeft een topsnelheid. Dat is het punt waarop de motor precies even hard duwt als de lucht remt. Wil je dan nog iets sneller, dan heb je veel meer vermogen nodig. Twee keer zo snel vraagt vier keer zoveel kracht, en je legt die weg ook nog in de helft van de tijd af. Samen is dat acht keer zoveel vermogen. Rustig rijden is daarom de makkelijkste manier om energie te sparen.", "Every bike, car and train has a top speed. That is the point where the engine pushes exactly as hard as the air brakes. If you then want to go a little faster, you need much more power. Twice as fast asks for four times as much force, and you also cover the distance in half the time. Together that is eight times as much power. That is why driving gently is the easiest way to save energy."],
      bouwer: ["Een elektrische auto komt daarom op de snelweg minder ver dan in de stad, terwijl het bij een benzineauto vaak andersom is. In de stad wint de elektrische auto bij elke keer remmen een deel van de energie terug.", "That is why an electric car gets less far on the motorway than in town, while for a petrol car it is often the other way round. In town the electric car wins back part of the energy every time it brakes."],
      maker: ["Vermogen is kracht × snelheid. Alleen tegen de lucht: 278 × 27,8 = 7,7 kilowatt bij 100 en 469 × 36,1 = 16,9 kilowatt bij 130. Per kilometer telt alleen de kracht, dus daar scheelt het 1,69 keer. Rolweerstand komt er in beide gevallen nog bij.", "Power is force × speed. Against the air alone: 278 × 27.8 = 7.7 kilowatts at 100 and 469 × 36.1 = 16.9 kilowatts at 130. Per kilometre only the force counts, so there it differs by 1.69 times. Rolling resistance is added in both cases."]
    }
  ],
  proef: {
    w: "app-wrijving-en-lucht-p",
    kop: ["Proefje: veel of weinig wrijving?", "Try it: a lot of friction or a little?"],
    tekst: ["Soms wil je grip, soms wil je glijden.", "Sometimes you want grip, sometimes you want to slide."],
    opdracht: ["Kies wat een ontwerper hier wil.", "Choose what a designer wants here."]
  },
  vragen: [
    {
      q: ["Je fietst drie keer zo snel. Hoeveel keer zoveel kracht heeft de lucht dan?", "You cycle three times as fast. How many times as much force does the air have then?"],
      opts: [
        ["9 keer", "9 times"],
        ["3 keer", "3 times"],
        ["6 keer", "6 times"],
        ["27 keer", "27 times"]
      ],
      a: 0,
      why: ["De luchtweerstand groeit met de snelheid keer zichzelf: 3 × 3 = 9.", "Air resistance grows with the speed times itself: 3 × 3 = 9."]
    },
    {
      q: ["Waarom heeft een snelle trein ook een lange staart?", "Why does a fast train also have a long tail?"],
      opts: [
        ["Dan ontstaan er achter hem minder wervels", "Then fewer swirls appear behind it"],
        ["Dan passen er meer reizigers in de laatste wagon", "Then more passengers fit into the last carriage"],
        ["Dan wordt de trein zwaarder en stabieler", "Then the train gets heavier and steadier"],
        ["Dan kan de motor er beter in", "Then the motor fits in better"]
      ],
      a: 0,
      why: ["Wervels achter een plat ding zuigen het naar achteren.", "Swirls behind a flat thing suck it backwards."]
    },
    {
      q: ["Wat is er aan de hand bij de topsnelheid van een auto?", "What is going on at a car’s top speed?"],
      opts: [
        ["De motor duwt even hard als de weerstand", "The engine pushes as hard as the resistance"],
        ["De motor geeft op dat moment helemaal geen duw meer", "The engine gives no push at all at that moment"],
        ["De weerstand is dan precies nul", "The resistance is exactly zero then"],
        ["De banden raken de weg niet meer", "The tyres no longer touch the road"]
      ],
      a: 0,
      why: ["De krachten zijn in balans, dus de snelheid verandert niet meer.", "The forces are balanced, so the speed no longer changes."]
    }
  ],
  kern: [
    ["Wrijving maakt van beweging warmte, maar zonder kom je niet vooruit.", "Friction turns motion into heat, but without it you do not get anywhere."],
    ["Twee keer zo snel is vier keer zoveel luchtweerstand.", "Twice as fast is four times as much air resistance."],
    ["Bij de topsnelheid zijn duw en weerstand even groot.", "At top speed push and resistance are equally large."]
  ]
});
