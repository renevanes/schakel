import { les } from '../../les.ts';

export default les({
  slug: "app-de-mri-scanner",
  titel: ["De MRI-scanner", "The MRI scanner"],
  doel: ["Ontdek hoe een sterke magneet en radiogolven een beeld van zacht weefsel maken, zonder straling.", "Discover how a strong magnet and radio waves make a picture of soft tissue, without radiation."],
  leer: ["In je lichaam zit veel water, en in water zitten waterstofkernen die zich als kleine kompasjes gedragen. In de sterke magneet van een MRI-scanner richten ze zich. Een radiopuls duwt ze even uit hun stand; als de puls stopt, zenden ze een zwak radiosignaal terug. Hoe snel dat gebeurt, verschilt per weefsel. De computer rekent daar plakken van je lichaam uit. Er komt geen röntgenstraling bij, maar metaal mag niet mee naar binnen.", "Your body contains a lot of water, and water contains hydrogen nuclei that behave like tiny compasses. In the strong magnet of an MRI scanner they line up. A radio pulse briefly pushes them out of position; when the pulse stops, they send a weak radio signal back. How fast that happens differs per tissue. The computer works out slices of your body from it. No X-rays are involved, but metal must not go inside."],
  kaarten: [
    {
      kop: ["Een magneet zo groot als een kamer", "A magnet as big as a room"],
      tekst: ["Een MRI-scanner is een buis met een heel sterke magneet. Die is tienduizenden keren sterker dan het magneetveld van de aarde. Om hem zo sterk te maken, loopt er stroom door draden die tot bijna −270 graden gekoeld zijn. Er komt geen röntgenstraling aan te pas: je lichaam wordt nergens door beschadigd. Wel moet je lang stil liggen, soms een half uur, en is het in de buis best krap.", "An MRI scanner is a tube with a very strong magnet. It is tens of thousands of times stronger than the earth’s magnetic field. To make it that strong, current flows through wires cooled to almost −270 degrees. No X-rays are involved: nothing damages your body. You do have to lie still for a long time, sometimes half an hour, and it is rather tight inside the tube."],
      bouwer: ["Bij die kou hebben de draden geen weerstand meer: de stroom loopt rond zonder dat er stroom bij hoeft. De magneet staat daarom altijd aan, ook ’s nachts.", "At that cold the wires have no resistance any more: the current flows round without needing more power. That is why the magnet is always on, even at night."],
      maker: ["Gangbaar is 1,5 of 3 tesla; de aarde haalt zo’n 0,00005 tesla. De draden zijn supergeleidend (niobium-titaan) en liggen in vloeibaar helium van 4 kelvin. Een sterker veld geeft meer signaal en dus een scherper beeld.", "Common is 1.5 or 3 tesla; the earth reaches about 0.00005 tesla. The wires are superconducting (niobium-titanium) and lie in liquid helium at 4 kelvin. A stronger field gives more signal and so a sharper picture."]
    },
    {
      kop: ["Kleine kompasjes in water", "Tiny compasses in water"],
      tekst: ["Je lichaam bestaat voor een groot deel uit water. Elk watermolecuul heeft twee waterstofkernen, en die gedragen zich als piepkleine kompasnaaldjes. In de sterke magneet gaan er net iets meer met het veld mee staan dan ertegenin. Een stoot radiogolven duwt ze even scheef. Houdt die op, dan draaien ze terug en zenden ze zelf een zwak signaal uit, en dat vangt de scanner op.", "Your body is largely water. Every water molecule has two hydrogen nuclei, and they behave like tiny compass needles. In the strong magnet slightly more of them line up with the field than against it. A burst of radio waves pushes them over for a moment. When it stops, they turn back and send out a weak signal themselves, and the scanner picks that up."],
      bouwer: ["Een radiopuls van precies de goede frequentie duwt de kompasjes uit hun stand. Stopt de puls, dan draaien ze terug en zenden daarbij zelf een zwak radiosignaal uit. Dat signaal vangt de scanner op.", "A radio pulse of exactly the right frequency pushes the compasses out of position. When the pulse stops, they turn back and send out a weak radio signal themselves. The scanner picks up that signal."],
      maker: ["De kernen tollen (precessie) met de larmorfrequentie: 42,58 megahertz per tesla, dus 64 MHz bij 1,5 T en 128 MHz bij 3 T. De puls moet precies die frequentie hebben: dat is resonantie, de R van MRI (magnetic resonance imaging).", "The nuclei spin (precession) at the Larmor frequency: 42.58 megahertz per tesla, so 64 MHz at 1.5 T and 128 MHz at 3 T. The pulse must have exactly that frequency: that is resonance, the R in MRI (magnetic resonance imaging)."]
    },
    {
      kop: ["Waar komt het signaal vandaan?", "Where does the signal come from?"],
      tekst: ["Om te weten waar een signaal vandaan komt, maakt de scanner het magneetveld op elke plek net iets anders. Dan zendt elke plek op een iets andere frequentie. De computer haalt die frequenties uit elkaar en weet zo waar elk stukje signaal vandaan kwam. Dat steeds veranderen maakt het harde geklop dat je in zo’n buis hoort: de spoelen schokken er een beetje van. Daarom krijg je een koptelefoon op.", "To know where a signal comes from, the scanner makes the magnetic field slightly different at every place. Then every place sends at a slightly different frequency. The computer separates those frequencies and so knows where every bit of signal came from. That constant changing makes the loud knocking you hear in such a tube: the coils jolt a little. That is why you are given headphones."],
      bouwer: ["Dat verschil maken extra spoelen, die steeds kort aan en uit gaan. Daarbij trillen ze, en dat geeft het harde kloppen en zoemen dat je in een MRI-scanner hoort. Daarom krijg je oordopjes of een koptelefoon.", "Extra coils make that difference, switching on and off briefly all the time. In doing so they vibrate, and that causes the loud knocking and humming you hear in an MRI scanner. That is why you get earplugs or headphones."],
      maker: ["Die gradiëntspoelen geven per richting een veldverloop. De gemeten signalen vullen een rooster van frequenties (k-ruimte); een tweedimensionale Fourier-transformatie maakt daar het beeld van. Daarom duurt een scan minuten: elke rij van de k-ruimte kost een eigen meting.", "Those gradient coils give a field slope per direction. The measured signals fill a grid of frequencies (k-space); a two-dimensional Fourier transform turns that into the picture. That is why a scan takes minutes: every row of k-space costs its own measurement."]
    },
    {
      kop: ["Zacht weefsel goed te zien", "Soft tissue clearly visible"],
      tekst: ["Hoe snel de kompasjes terugdraaien, hangt af van het weefsel om ze heen. In vet gaat het anders dan in spier, in hersenen anders dan in vocht. Daardoor ziet een MRI verschillen in zacht weefsel die een röntgenfoto niet ziet, zoals een gescheurde knieband. Botten laten juist weinig zien. Een arts kiest dus het apparaat bij de vraag: voor een breuk een röntgenfoto, voor een pees of een zenuw een MRI.", "How fast the compasses turn back depends on the tissue around them. In fat it goes differently from muscle, in brain differently from fluid. That is why an MRI sees differences in soft tissue an X-ray does not, such as a torn knee ligament. Bones show little instead. So a doctor picks the machine to fit the question: an X-ray for a fracture, an MRI for a tendon or a nerve."],
      bouwer: ["Door de pulsen anders te kiezen, laat de scanner nu eens vet licht zijn en dan weer vocht. Een scan bestaat daarom uit een paar series van een paar minuten.", "By choosing the pulses differently, the scanner makes fat light one time and fluid the next. A scan therefore consists of a few series of a few minutes each."],
      maker: ["Het terugdraaien kent twee tijden: T1 (terug in de richting van het veld) en T2 (uit de pas raken met elkaar). In een T1-beeld is vet licht, in een T2-beeld vocht. Een contrastmiddel met gadolinium maakt T1 korter op plekken waar het naartoe stroomt.", "Turning back has two times: T1 (back in the direction of the field) and T2 (getting out of step with each other). In a T1 picture fat is light, in a T2 picture fluid. A contrast agent with gadolinium shortens T1 in places where it flows to."]
    },
    {
      kop: ["Een voorbeeld: geen metaal mee", "An example: no metal inside"],
      tekst: ["Voor een MRI-scan vraagt de laborant of je metaal bij je hebt: sleutels, een riem, een pinpas, piercings, een gehoorapparaat. De magneet trekt ijzer met grote kracht naar zich toe, en een pinpas raakt leeg. Hij staat ook altijd aan, ook als er niemand gescand wordt. Daarom mag niemand zomaar die kamer in, zelfs de schoonmaker niet: een gewone emmer kan er al door de lucht vliegen.", "Before an MRI scan the radiographer asks whether you have metal on you: keys, a belt, a bank card, piercings, a hearing aid. The magnet pulls iron towards itself with great force, and a bank card gets wiped. It is always on, even when nobody is being scanned. That is why nobody may just walk into that room, not even the cleaner: an ordinary bucket can fly through the air there."],
      bouwer: ["Een metalen voorwerp kan door de kamer vliegen. Daarom staat de magneet in een eigen kamer, en mag niemand met een rolstoel of zuurstoffles van ijzer naar binnen. Implantaten zoals een pacemaker worden vooraf nagekeken.", "A metal object can fly through the room. That is why the magnet is in a room of its own, and nobody may go in with an iron wheelchair or oxygen bottle. Implants such as a pacemaker are checked beforehand."],
      maker: ["Een moderne pacemaker kan vaak MR-veilig (MR-conditional) zijn: onder voorwaarden mag hij in de scanner. Titanium en de meeste kunstheupen zijn niet magnetisch, maar kunnen wel warm worden door de radiopulsen en het beeld rond zich vervormen.", "A modern pacemaker can often be MR-conditional: under conditions it may go in the scanner. Titanium and most artificial hips are not magnetic, but can get warm from the radio pulses and distort the picture around them."]
    },
    {
      kop: ["Waarom het zo lawaaiig is", "Why it is so noisy"],
      tekst: ["In een MRI-scanner hoor je harde klopgeluiden, zoemen en ratelen. Dat komt van extra spoelen in de wand. Die maken het magneetveld op elke plek een tikje anders, zodat de scanner weet waar een signaal vandaan komt. De scanner zet die spoelen razendsnel aan en uit, en in het sterke veld worden de draden dan heen en weer geduwd. Dat hoor je.", "In an MRI scanner you hear loud knocking, humming and rattling. That comes from extra coils in the wall. They make the magnetic field slightly different at every spot, so the scanner knows where a signal comes from. The scanner switches those coils on and off very fast, and in the strong field the wires are pushed back and forth. That is what you hear."],
      bouwer: ["Het geluid kan zo hard zijn als een drilboor. Daarom krijg je oordopjes of een koptelefoon, vaak met muziek. Elke soort opname klinkt anders, omdat de spoelen dan in een ander ritme schakelen. Zo hoor je dat de scanner overgaat op een nieuwe serie beelden. Er bestaan ook stillere opnames, maar die duren vaak langer.", "The sound can be as loud as a pneumatic drill. That is why you get earplugs or headphones, often with music. Each type of scan sounds different, because the coils then switch in a different rhythm. So you hear the scanner moving on to a new series of images. Quieter scans exist too, but they often take longer."],
      maker: ["De gradiëntspoelen (x, y, z) schakelen stromen van honderden ampère met slew rates tot circa 200 T/m/s. Lorentzkrachten in het hoofdveld van 1,5 of 3 T laten de spoelen mechanisch trillen, met geluidsniveaus tot 110 dB(A). Het spectrum volgt de pulssequentie (EPI is luid); silent sequences gebruiken zachtere gradiëntvormen.", "The gradient coils (x, y, z) switch currents of hundreds of amperes with slew rates up to about 200 T/m/s. Lorentz forces in the main field of 1.5 or 3 T make the coils vibrate mechanically, with sound levels up to 110 dB(A). The spectrum follows the pulse sequence (EPI is loud); silent sequences use gentler gradient shapes."]
    },
    {
      kop: ["Een magneet in een koude bad", "A magnet in a cold bath"],
      tekst: ["De grote magneet van een MRI-scanner is gemaakt van een speciaal draad dat bij extreme kou geen enkele weerstand meer heeft. De stroom loopt er dan rond zonder te verzwakken, jaren achter elkaar, zonder stopcontact. Daarvoor zit de draad in een bad van vloeibaar helium, bij min 269 graden, bijna de koudste temperatuur die bestaat. Raakt dat bad op, dan stopt ook de magneet.", "The big magnet of an MRI scanner is made of a special wire that has no resistance at all in extreme cold. The current then flows round without weakening, for years on end, without a socket. For this the wire sits in a bath of liquid helium, at minus 269 degrees, almost the coldest temperature there is. If that bath runs out, the magnet stops too."],
      bouwer: ["De magneet staat dus altijd aan, ook ’s nachts, en daarom mag er nooit metaal de kamer in. Een ijzeren stoel of zuurstoffles vliegt anders als een kogel naar de buis. Bij nood kan de magneet uitgezet worden door het helium in een paar seconden te laten verdampen. Dat is duur: nieuw helium en dagen werk om de magneet weer op te starten.", "So the magnet is always on, even at night, and that is why metal may never enter the room. An iron chair or oxygen bottle would otherwise fly at the tube like a bullet. In an emergency the magnet can be switched off by letting the helium boil off in a few seconds. That is expensive: new helium and days of work to start the magnet up again."],
      maker: ["De hoofdspoel is van NbTi, supergeleidend onder circa 9 K, gekoeld met vloeibaar helium (4,2 K) en een cryocooler die het verdampte helium hercondenseert. In persistent mode loopt de stroom door een supergeleidende kortsluitschakelaar. Een gecontroleerde quench verwarmt de spoel; het helium wordt via een quench pipe naar buiten afgevoerd.", "The main coil is made of NbTi, superconducting below about 9 K, cooled with liquid helium (4.2 K) and a cryocooler that recondenses evaporated helium. In persistent mode the current flows through a superconducting short-circuit switch. A controlled quench heats the coil; the helium is vented outside via a quench pipe."]
    }
  ],
  proef: {
    w: "mriStappen",
    kop: ["Proefje: van magneet tot beeld", "Try it: from magnet to picture"],
    tekst: ["Zet de stappen van een MRI-scan in de goede volgorde.", "Put the steps of an MRI scan in the right order."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom kloppen en zoemen MRI-scanners zo hard?", "Why do MRI scanners knock and hum so loudly?"],
      opts: [
        ["Extra spoelen gaan steeds aan en uit en trillen daarbij", "Extra coils keep switching on and off and vibrate as they do"],
        ["De koeling met vloeibaar helium kookt hoorbaar", "The cooling with liquid helium boils audibly"],
        ["De röntgenbuis draait snel rond je heen", "The X-ray tube turns very quickly round and round you"],
        ["De computer maakt het beeld met geluid", "The computer makes the picture out of sound waves"]
      ],
      a: 0,
      why: ["De spoelen die de plek aangeven, trillen bij elke schakeling.", "The coils that mark the place vibrate with every switch."]
    },
    {
      q: ["Waarom mag je geen pinpas of sleutels mee de scanner in?", "Why may you not take a bank card or keys into the scanner?"],
      opts: [
        ["De magneet trekt ijzer hard aan en wist de pas", "The magnet pulls iron hard and wipes the card"],
        ["Metaal maakt de radiopuls te zwak", "Metal makes the radio pulse too weak"],
        ["De scanner telt ze als deel van je lichaam", "The scanner counts them as part of your body"],
        ["Ze geven zelf röntgenstraling af", "They give off X-rays themselves"]
      ],
      a: 0,
      why: ["De magneet staat altijd aan en is tienduizenden keren sterker dan die van de aarde.", "The magnet is always on and tens of thousands of times stronger than the earth’s."]
    },
    {
      q: ["Wat klopt over een MRI-scan?", "What is true about an MRI scan?"],
      opts: [
        ["Er komt geen röntgenstraling bij", "No X-rays are involved"],
        ["Hij ziet zacht weefsel goed", "It sees soft tissue well"],
        ["Hij werkt met de waterstof in water", "It works with the hydrogen in water"],
        ["De magneet gaat na elke scan uit", "The magnet switches off after every scan"]
      ],
      a: [0, 1, 2],
      why: ["De magneet blijft aan; de rest klopt.", "The magnet stays on; the rest is true."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een MRI-scanner gebruikt een heel sterke magneet en radiopulsen, geen röntgenstraling.", "An MRI scanner uses a very strong magnet and radio pulses, not X-rays."],
    ["Waterstofkernen in water zenden na een puls een zwak signaal terug, en dat verschilt per weefsel.", "Hydrogen nuclei in water send back a weak signal after a pulse, and that differs per tissue."],
    ["De magneet staat altijd aan, dus metaal mag niet mee naar binnen.", "The magnet is always on, so metal must not go inside."]
  ]
});
