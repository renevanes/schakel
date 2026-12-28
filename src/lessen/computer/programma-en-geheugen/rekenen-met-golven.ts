import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-rekenen-met-golven",
  titel: ["Rekenen met golven in Japan", "Calculating with waves in Japan"],
  doel: ["Laat drie golfjes stemmen: welke stand wint twee tegen één?", "Let three waves vote: which state wins two to one?"],
  leer: ["Een nul of één kan ook zitten in de timing van een golf, niet alleen in aan of uit.", "A zero or one can lie in the timing of a wave, not just in on or off."],
  kaarten: [
    {
      kop: ["Een ander soort schakelaar", "A different kind of switch"],
      tekst: ["Eiichi Goto ontwikkelde in Japan in 1954 de parametron. In 1958 draaide er in Tokio een computer met veel van deze onderdelen: de PC-1. Transistors waren toen nog duur en onbetrouwbaar. Een parametron was gemaakt van eenvoudige ringetjes en draad, en daarom goedkoop. Goto was toen nog student. Zijn uitvinding werkte zo betrouwbaar dat Japanse bedrijven er een paar jaar lang echte computers van bouwden. Bewegen deed er niets aan, dus slijten ook niet.", "In 1954 Eiichi Goto developed the parametron in Japan. In 1958, a computer with many of these parts worked in Tokyo: the PC-1. Transistors were still expensive and unreliable back then. A parametron was made of simple rings and wire, and was therefore cheap. Goto was still a student then. The invention worked so reliably that Japanese companies built real computers from it for a few years. Nothing in it moved, so nothing wore out either."],
      bouwer: ["Parametron is de naam van dit onderdeel. Het reageert op de stand van een golf, niet op het verschil tussen wel of geen golf.", "Parametron is the name of this part. It reacts to the phase of a wave, not to whether a wave is present."],
      maker: ["Het onderdeel gebruikte een spoel en een emmertje (condensator). Samen kunnen ze een elektrisch signaal laten bewegen alsof het een golfje is.", "The part used a coil and a bucket (capacitor). Together they can make an electrical signal move like a wave."]
    },
    {
      kop: ["Een halve ronde verschil", "Half a cycle apart"],
      tekst: ["Kijk naar twee golven die even snel gaan. Als de ene boven staat terwijl de andere beneden staat, zijn ze precies een halve ronde verschoven. De parametron gebruikte die twee standen als 0 en 1: dezelfde golf, maar een halve ronde verschoven. Denk aan twee kinderschommels naast elkaar: gaan ze gelijk op, of gaat de ene naar voren terwijl de andere naar achteren zwaait? Dat verschil zie je meteen, ook al zwaaien ze allebei even hoog en even snel.", "Look at two waves going at the same speed. If one is up when the other is down, they are shifted by exactly half a cycle. The parametron used those two positions as 0 and 1: the same wave, but shifted by half a cycle. Think of two swings side by side: do they move together, or does one go forward while the other swings back? You see that difference at once, even though both swing equally high and equally fast."],
      bouwer: ["Dat verschil in timing heet fase. In het model krijgt de ene fase nul en de andere één. Je meet fase altijd tegen een vaste golf die meeloopt. Zonder die vergelijking weet je niet welke van de twee standen je ziet.", "That timing difference is called phase. In the model one phase is zero and the other is one. You always measure phase against a fixed wave that runs along. Without that comparison you do not know which of the two positions you are seeing."],
      maker: ["Beide golven kunnen even sterk zijn: het bit zit niet in de hoogte van de golf, maar in de fase ten opzichte van een vaste klok.", "Both waves can be equally strong: the bit is not in the height of the wave but in its phase relative to a fixed clock."]
    },
    {
      kop: ["Twee winnen van één", "Two beat one"],
      tekst: ["Tel drie even sterke golven op. Twee gelijke golven tellen bij elkaar op. Een tegengestelde golf haalt er weer eentje af. Wat overblijft, is een golf zoals de meerderheid. Zo werkt een stemming tussen drie ingangen. Een klein beetje storing maakt ook niets uit: zolang de meerderheid klopt, wordt de uitkomst daarna weer tot een sterke, nette golf gemaakt. Een gelijke stand kan niet, omdat het er altijd drie zijn.", "Add three equally strong waves. Two matching waves add together. One opposite wave cancels one of them out. What is left is a wave like the majority. That is how a vote between three inputs works. A little interference does not matter either: as long as the majority is right, the outcome is then made into a strong, clean wave again. A tie is impossible, because there are always three."],
      bouwer: ["De fase die overblijft heeft de meeste stemmen. Dat heet een meerderheidsfunctie. In een tabel: 0, 0 en 1 geeft 0, en 0, 1 en 1 geeft 1. Dezelfde stemming kom je tegen bij optellen, als je bepaalt of er één doorgaat naar de volgende kolom.", "The phase that remains has the most votes. That is called a majority function. In a table: 0, 0 and 1 gives 0, and 0, 1 and 1 gives 1. You meet the same vote in adding, when deciding whether one is carried to the next column."],
      maker: ["Denk aan drie bijdragen van +1 of −1. Bij +1, +1 en −1 is de som +1. Er kan met drie gelijke stemmen nooit een gelijke stand zijn.", "Think of three contributions of +1 or −1. With +1, +1 and −1 the sum is +1. With three votes of equal weight there can never be a tie."]
    },
    {
      kop: ["Maak een EN-poort", "Make an AND gate"],
      tekst: ["Zet één stem vast op nul. Dan kunnen de andere twee alleen winnen als ze allebei voor één stemmen. Zet je die vaste stem op één, dan is één andere stem al genoeg om te winnen: dan heb je een OF-poort. Met dezelfde bouwsteen maak je dus twee verschillende poorten, alleen door één ingang vast te zetten. Omdraaien is nog makkelijker: verbind de draad andersom, en de golf staat precies een halve ronde verschoven. Meer heb je niet nodig om te rekenen.", "Fix one vote at zero. Then the other two can win only if they both vote for one. If you set that fixed vote to one, then one other vote is enough to win: then you have an OR gate. So with the same building block you make two different gates, just by fixing one input. Inverting is even easier: connect the wire the other way round, and the wave is shifted exactly half a turn. You need nothing more to calculate."],
      bouwer: ["Met de derde ingang op nul doet de meerderheid hetzelfde als de EN-poort (AND). Omdat je ook kunt omdraaien (NIET), kun je hiermee elke andere schakeling bouwen. Zo ontstond een hele computer uit één soort bouwsteen.", "With the third input fixed at zero, the majority works like an AND gate. Because you can also flip (NOT), you can build any other circuit with this. That is how a whole computer came from one kind of building block."],
      maker: ["Met de derde ingang vast op één krijg je juist OF (OR): één extra stem op één is genoeg. In formule: M(a, b, 0) = a ∧ b en M(a, b, 1) = a ∨ b. Samen met NIET is dat een volledige verzameling poorten.", "With the third input fixed at one you get OR instead: one more vote for one is enough. In a formula: M(a, b, 0) = a ∧ b and M(a, b, 1) = a ∨ b. Together with NOT that is a complete set of gates."]
    },
    {
      kop: ["De echte klok", "The real clock"],
      tekst: ["Het proefje laat alleen zien welke golf wint. In het echte onderdeel houdt een klok de golven op tijd. Die klok gaf de parametrons ritme, zodat ze om de beurt luisterden en doorgaven, net zoals de klok in jouw computer. Lang duurde het succes niet. Rond 1960 werden transistors goedkoper en veel sneller, en verdween de parametron. Toch keert het idee nu terug bij onderzoekers die met heel weinig stroom willen rekenen.", "The experiment only shows which wave wins. In the real part, a clock keeps the waves in time. That clock gave the parametrons rhythm, so they took turns listening and passing on, just like the clock in your computer. The success did not last long. Around 1960 transistors became cheaper and much faster, and the parametron disappeared. Yet the idea is now returning among researchers who want to calculate with very little power."],
      bouwer: ["Het echte onderdeel krijgt energie van buiten. Een klein begin in de juiste richting bepaalt welke van de twee standen groot wordt.", "The real part receives energy from outside. A small start in the right direction determines which state grows."],
      maker: ["De klok helpt een nieuw golfje groot te maken zodat het weer volgende onderdelen kan sturen. Optellen in de tekening is alleen een model van de keuze tussen de twee fasen.", "The clock helps grow a new wave so it can drive later parts. The drawing of addition only models the choice between the two phases."]
    },
    {
      kop: ["Waarom de golven verdwenen", "Why the waves disappeared"],
      tekst: ["De parametron was goedkoop en betrouwbaar, en Japan bouwde er eind jaren vijftig een aantal computers mee. Maar hij had een groot nadeel: hij was traag. De golven hadden tijd nodig om te groeien en te kiezen. Transistors werden in dezelfde jaren snel beter en goedkoper. Begin jaren zestig stapten de Japanse makers daarom over op transistors, en verdween de parametron.", "The parametron was cheap and reliable, and Japan built a number of computers with it in the late 1950s. But it had a big drawback: it was slow. The waves needed time to grow and choose. In the same years transistors quickly became better and cheaper. In the early 1960s the Japanese makers therefore switched to transistors, and the parametron disappeared."],
      bouwer: ["Een parametron moest bij elke stap een golf opbouwen tot hij koos, en dat kostte veel trillingen van de pomp. Daardoor tikten parametroncomputers op hooguit tienduizenden stappen per seconde, terwijl transistorcomputers al snel honderden duizenden haalden. Het idee van rekenen met golven en meerderheidsstemmen kwam later terug, onder meer in onderzoek naar zuinige en quantumchips.", "A parametron had to build up a wave at every step until it chose, and that took many oscillations of the pump. As a result parametron computers ticked at most tens of thousands of steps per second, while transistor computers soon reached hundreds of thousands. The idea of computing with waves and majority votes came back later, among others in research into thrifty and quantum chips."],
      maker: ["Een parametron is een parametrische oscillator op halve pompfrequentie, met twee stabiele fasen als 0 en 1. De logica is meerderheidslogica met driefasige klokking. Parametroncomputers tikten met hooguit enkele tientallen kilohertz. Het principe keert terug in coherente Ising-machines en in supergeleidende ‘quantum flux parametrons’ voor zeer zuinige logica.", "A parametron is a parametric oscillator at half the pump frequency, with two stable phases as 0 and 1. The logic is majority logic with three-phase clocking. Parametron computers ticked at most at a few tens of kilohertz. The principle returns in coherent Ising machines and in superconducting ‘quantum flux parametrons’ for very thrifty logic."]
    }
  ],
  proef: {
    w: "parametronWereld",
    kop: ["Laat één twee keer winnen", "Make one win two ways"],
    tekst: ["Tik op de drie ingangen om de golven te verschuiven. Maak precies twee enen en verplaats daarna de nul naar een andere plek.", "Tap the three inputs to shift their waves. Make exactly two ones, then move the zero to a different position."],
    opdracht: ["Vind twee winnaars met precies twee enen.", "Find two winning inputs with exactly two ones."]
  },
  vragen: [
    {
      q: ["Welke uitgang geven nul, één en één?", "What output do zero, one and one give?"],
      opts: [
        ["Eén", "One"],
        ["Nul", "Zero"],
        ["Twee", "Two"],
        ["Geen uitgang", "No output"]
      ],
      a: 0,
      why: ["Twee stemmen voor één winnen van één stem voor nul.", "Two votes for one beat a vote for zero."]
    },
    {
      q: ["Wat verandert tussen twee even sterke tegengestelde golven?", "What changes between two equally strong opposite waves?"],
      opts: [
        ["De timing van een top", "The timing of a peak"],
        ["Het aantal golven per seconde", "The number of waves per second"],
        ["De hoogte van de top", "The height of the peak"],
        ["Het aantal draden", "The number of wires"]
      ],
      a: 0,
      why: ["Een top van de ene valt tegelijk met een dal van de andere.", "A peak of one coincides with a trough of the other."]
    },
    {
      q: ["Wat krijgt de derde ingang om een EN-poort te maken?", "What must the third input get to make an AND gate?"],
      opts: [
        ["Een vaste nul", "A fixed zero"],
        ["Een vaste één", "A fixed one"],
        ["Altijd de eerste ingang", "Always the first input"],
        ["Steeds een nieuwe stand", "A different state every time"]
      ],
      a: 0,
      why: ["De twee vrije stemmen moeten dan allebei één zijn om te winnen.", "The two free votes must then both be one to win."]
    }
  ],
  kern: [
    ["De parametron koos tussen twee tegengestelde golven.", "The parametron chose between two opposite waves."],
    ["Met drie even sterke stemmen wint de meerderheid.", "With three equally strong votes the majority wins."],
    ["Een vaste nul maakt van de andere twee stemmen een EN-poort.", "A fixed zero makes the other two votes act as an AND gate."]
  ],
  gebouwd: {
    slug: "het-geheime-slot",
    wat: ["In Het geheime slot geeft een EN-poort pas een één als beide ingangen één zijn. Hier zie je hoe drie stemmen dezelfde regel kunnen maken.", "In The secret lock an AND gate gives one only when both inputs are one. Here you see how three votes can produce the same rule."]
  }
});
