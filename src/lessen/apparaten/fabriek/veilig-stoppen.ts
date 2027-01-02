import { les } from '../../les.ts';

export default les({
  slug: "app-veilig-stoppen",
  titel: ["Veilig stoppen", "Stopping safely"],
  doel: ["Ontdek hoe een machine op tijd stilstaat als er een hand te dichtbij komt, ook als er iets kapot is.", "Discover how a machine stops in time when a hand comes too close, even when something is broken."],
  leer: ["Een veilige machine gaat ervan uit dat mensen en onderdelen fouten maken. Het gevaar is weg of afgeschermd. Komt er toch iemand bij, dan stopt hij op tijd. Breekt er een draad, dan stopt hij ook. En wie eraan sleutelt, hangt eerst een slot op de schakelaar.", "A safe machine assumes that people and parts make mistakes. The danger is removed or shielded. If someone gets close anyway, it stops in time. If a wire breaks, it stops too. And whoever works on it first puts a padlock on the switch."],
  kaarten: [
    {
      kop: ["Eerst het gevaar weg", "First remove the danger"],
      tekst: ["Een pers die staal buigt, merkt niet dat er een hand tussen zit. Hoe maak je zo’n machine veilig? Er is een vaste volgorde. Kun je het gevaar weghalen, dan doe je dat: laat een robot de platen inleggen, dan hoeft er geen hand meer bij. Kan dat niet, dan scherm je het af met een hek of een kap. Pas als laatste komen borden, training en handschoenen. Die werken alleen als iedereen er altijd aan denkt, en dat lukt niemand, zeker niet aan het eind van een lange dag.", "A press that bends steel does not notice that a hand is in between. How do you make such a machine safe? There is a fixed order. If you can remove the danger, you do: let a robot put in the sheets, and no hand needs to go near. If that is not possible, you shield it with a fence or a cover. Only last come signs, training and gloves. They only work if everyone always thinks of them, and nobody manages that, certainly not at the end of a long day."],
      bouwer: ["Deze volgorde staat in de Europese regels voor machines. De maker moet vooraf opschrijven wat er mis kan gaan en wat hij eraan doet: de risicobeoordeling. Pas daarna mag er een CE-teken op en mag de machine verkocht worden.", "This order is in the European rules for machines. The maker has to write down in advance what can go wrong and what is done about it: the risk assessment. Only then may it carry a CE mark and be sold."],
      maker: ["Een risico schat je met drie vragen: hoe erg is het letsel, hoe vaak ben je in de buurt en kun je nog wegkomen? De norm ISO 13849-1 maakt daar een eis van, van a tot e. Een pers waar je elke minuut met je handen bij komt, eindigt op d of e.", "You estimate a risk with three questions: how bad is the injury, how often are you nearby and can you still get away? The standard ISO 13849-1 turns that into a requirement, from a to e. A press where your hands go near every minute ends up at d or e."]
    },
    {
      kop: ["De rode knop", "The red button"],
      tekst: ["Op bijna elke machine zit een grote rode knop op een gele ondergrond: de noodstop. Je slaat erop en alles stopt. Hij blijft vastzitten tot iemand hem uitdraait, en dan begint de machine niet meteen weer. Daarvoor moet je nog apart op Start drukken. Slim is ook hoe hij is aangesloten. Er loopt altijd een klein stroompje door de knop, en dat zegt: alles goed. Druk je erop, dan stopt het stroompje. Breekt de draad, dan stopt het ook, en staat de machine dus vanzelf stil.", "Almost every machine has a large red button on a yellow background: the emergency stop. You hit it and everything stops. It stays locked in until someone turns it out, and then the machine does not start again at once. For that you have to press Start separately. The way it is connected is clever too. A small current always runs through the button, and it says: all is well. If you press it, the current stops. If the wire breaks, it also stops, and so the machine stands still by itself."],
      bouwer: ["Zo’n knop heeft een verbreekcontact (NC): in rust gesloten. Werken met een signaal dat bij een fout wegvalt, heet fail-safe. Een noodstop is een extra, geen vervanging van een hek, want je moet er eerst nog bij kunnen.", "Such a button has a normally closed contact (NC). Working with a signal that disappears when something fails is called fail-safe. An emergency stop is an extra, not a replacement for a fence, because you first have to be able to reach it."],
      maker: ["Direct de stroom eraf heet stopcategorie 0. Bij een zware, snel draaiende rol duurt uitrollen dan juist langer. Categorie 1 remt eerst met de motor en haalt daarna de stroom eraf. Een vertraagde veiligheidsuitgang zorgt dat de stroom er ook afgaat als het remmen mislukt.", "Cutting the power at once is called stop category 0. With a heavy roll that spins fast, coasting to a stop then actually takes longer. Category 1 brakes with the motor first and then cuts the power. A delayed safety output makes sure the power is cut even if braking fails."]
    },
    {
      kop: ["Een gordijn van licht", "A curtain of light"],
      tekst: ["Soms moet er steeds een hand bij de machine, bijvoorbeeld om er iets in te leggen. Een hek is dan onhandig. Daar hangt een lichtscherm: een rij onzichtbare lichtstralen. Onderbreek je er één, dan stopt de machine. Maar stoppen kost tijd, en een hand gaat snel: men rekent met 2 meter per seconde. Staat de pers na 0,2 seconde stil, dan is je hand 40 centimeter verder. Het scherm moet dus minstens 40 centimeter voor het gevaar hangen. Hangt het dichterbij, dan ben jij er eerder dan de stop.", "Sometimes a hand has to go near the machine all the time, for example to put something in. A fence is awkward then. A light curtain hangs there: a row of invisible beams of light. If you break one, the machine stops. But stopping takes time, and a hand is fast: people reckon with 2 metres per second. If the press stands still after 0.2 seconds, your hand is 40 centimetres further on. So the curtain must hang at least 40 centimetres in front of the danger. If it is closer, you get there before the stop does."],
      bouwer: ["Stoppen bestaat uit drie tijden: die van het scherm, die van de besturing en die van de rem. Slijt de rem, dan klopt de afstand niet meer. Daarom meet een keurder de stoptijd elk jaar opnieuw.", "Stopping consists of three times: that of the curtain, that of the control and that of the brake. If the brake wears, the distance is no longer right. That is why an inspector measures the stopping time again every year."],
      maker: ["S = K × T + C, uit de norm ISO 13855. K is 2000 millimeter per seconde. C hangt af van hoe dik iets moet zijn om gezien te worden: 8 × (d − 14) millimeter. Ziet het scherm pas iets van 30 millimeter, dan komt er 8 × 16 = 128 millimeter bij.", "S = K × T + C, from the standard ISO 13855. K is 2000 millimetres per second. C depends on how thick something must be to be seen: 8 × (d − 14) millimetres. If the curtain only sees something of 30 millimetres, 8 × 16 = 128 millimetres are added."]
    },
    {
      kop: ["Alles dubbel", "Everything twice"],
      tekst: ["Wat als de schakelaar die de motor moet uitzetten, blijft plakken? Dan druk je op Stop en gebeurt er niets. Daarom zit alles wat met veiligheid te maken heeft er twee keer in: twee contacten in de knop, twee draden en twee schakelaars achter elkaar voor de motor. Plakt er één, dan stopt de ander de motor toch. En er is nog iets nodig: de twee letten op elkaar. Zeggen ze niet hetzelfde, dan mag de machine niet opnieuw starten. Zo ontdek je de eerste fout voordat de tweede komt.", "What if the switch that has to turn off the motor sticks? Then you press Stop and nothing happens. That is why everything to do with safety is in there twice: two contacts in the button, two wires and two switches one after the other for the motor. If one sticks, the other still stops the motor. And something else is needed: the two watch each other. If they do not say the same, the machine may not start again. That way you discover the first fault before the second one comes."],
      bouwer: ["Dit heet tweekanalig. Een gewone PLC is hier niet genoeg, want een programmeerfout of een kapotte uitgang valt niet op. Een PLC voor veiligheid rekent alles dubbel, vergelijkt de twee uitkomsten en is vaak geel of rood gekleurd.", "This is called two-channel. An ordinary PLC is not enough here, because a programming error or a broken output goes unnoticed. A safety PLC calculates everything twice, compares and is often coloured yellow or red."],
      maker: ["Plakt elk contact met kans 1 op 10.000 per jaar, dan is de kans dat ze los van elkaar allebei plakken 1 op 100 miljoen. Dat klopt alleen als één oorzaak niet beide raakt, zoals hitte of een natte kast. Daar staat een aparte eis voor (common cause).", "If each contact sticks with a chance of 1 in 10,000 per year, the chance that both stick independently is 1 in 100 million. That is only right if one cause does not hit both, such as heat or a wet cabinet. There is a separate requirement for that (common cause)."]
    },
    {
      kop: ["Uit is nog niet veilig", "Off is not yet safe"],
      tekst: ["De machine staat stil en de knop is uit. Nu kun je er veilig in klimmen? Nee. In een luchtvat zit nog druk, en een cilinder kan alsnog uitschieten. Een zware arm die omhoog staat, kan zakken. En iemand anders kan de machine weer aanzetten, omdat hij jou niet ziet. Daarom zet een monteur de hoofdschakelaar uit en hangt er zijn eigen hangslot aan. Dan laat hij de druk weglopen, zet zware delen vast en probeert of de machine echt niet start. De sleutel blijft in zijn zak.", "The machine stands still and the button is off. Can you now safely climb into it? No. There is still pressure in an air tank, and a cylinder can still shoot out. A heavy arm that is up can drop. And someone else can switch the machine on again because they do not see you. That is why a technician turns off the main switch and hangs a personal padlock on it. Then the technician lets the pressure out, secures heavy parts and tries whether the machine really does not start. The key stays in the technician’s pocket."],
      bouwer: ["Dit heet vergrendelen en markeren (lockout-tagout). Werken er vier mensen, dan hangen er vier sloten, en pas als het laatste weg is kan de stroom erop. Niemand haalt ooit het slot van een ander weg.", "This is called lockout-tagout. If four people are working, four padlocks hang there, and only when the last one is gone can the power go on. Nobody ever removes someone else’s padlock."],
      maker: ["Opgeslagen energie zit ook in condensatoren van een motorregelaar: die houden soms minutenlang honderden volts vast. De volgorde is vast: uitschakelen, vergrendelen, ontladen, en daarna meten of de spanning weg is. Ook de meter test je, vooraf én achteraf.", "Stored energy is also in the capacitors of a motor drive: they sometimes hold hundreds of volts for minutes. The order is fixed: switch off, lock, discharge, and then measure whether the voltage is gone. You test the meter too, before and after."]
    }
  ],
  proef: {
    w: "app-veilig-stoppen-p",
    kop: ["Proefje: wat is de sterkste maatregel?", "Try it: which measure is strongest?"],
    tekst: ["Kies bij elke maatregel: werkt hij vanzelf, of moet iemand eraan denken?", "For each measure choose: does it work by itself, or does someone have to think of it?"],
    opdracht: ["Sorteer de maatregelen.", "Sort the measures."]
  },
  vragen: [
    {
      q: ["Waarom loopt er altijd een stroompje door de noodstopknop?", "Why does a current always run through the emergency stop button?"],
      opts: [
        ["Een kapotte draad stopt de machine dan ook", "A broken wire then stops the machine too"],
        ["De knop blijft dan lekker warm in de winter", "The button then stays nice and warm in winter"],
        ["De machine gebruikt zo minder stroom", "The machine uses less power this way"],
        ["De knop licht daardoor op", "It makes the button light up"]
      ],
      a: 0,
      why: ["Geen stroompje betekent stoppen, wat de oorzaak ook is.", "No current means stop, whatever the cause."]
    },
    {
      q: ["Een pers staat na 0,3 seconde stil. Hoe ver moet het lichtscherm er minstens vandaan hangen?", "A press stands still after 0.3 seconds. At least how far away must the light curtain hang?"],
      opts: [
        ["60 centimeter", "60 centimetres"],
        ["30 centimeter", "30 centimetres"],
        ["6 centimeter", "6 centimetres"],
        ["3 meter", "3 metres"]
      ],
      a: 0,
      why: ["Een hand gaat 2 meter per seconde: 2 × 0,3 = 0,6 meter.", "A hand goes 2 metres per second: 2 × 0.3 = 0.6 metres."]
    },
    {
      q: ["Zet in volgorde wat een monteur doet voordat hij in de machine gaat.", "Put in order what a technician does before going into the machine."],
      opts: [
        ["De hoofdschakelaar uitzetten", "Turn off the main switch"],
        ["Een eigen hangslot eraan hangen", "Hang a personal padlock on it"],
        ["De druk uit de leidingen laten lopen", "Let the pressure out of the pipes"],
        ["Proberen of de machine echt niet start", "Try whether the machine really does not start"]
      ],
      why: ["Eerst uit en op slot, dan de opgeslagen energie weg, en dan controleren.", "First off and locked, then the stored energy gone, and then check."],
      kind: "order"
    },
    {
      q: ["Waarom letten de twee schakelaars op elkaar?", "Why do the two switches watch each other?"],
      opts: [
        ["Je merkt de eerste fout dan vóór de tweede", "You then notice the first fault before the second"],
        ["Dan hoeft er maar één schakelaar in de kast te zitten", "Then only one switch has to be in the cabinet"],
        ["Dan stopt de motor twee keer zo snel", "Then the motor stops twice as fast"],
        ["Dan is een noodstop niet meer nodig", "Then an emergency stop is no longer needed"]
      ],
      a: 0,
      why: ["Zonder controle werk je ongemerkt verder met nog maar één goede schakelaar.", "Without a check you carry on unnoticed with only one good switch left."]
    }
  ],
  kern: [
    ["Gevaar weghalen werkt beter dan waarschuwen.", "Removing danger works better than warning."],
    ["Valt het signaal weg, dan stopt de machine.", "If the signal disappears, the machine stops."],
    ["Uit is pas veilig met een slot erop en de druk eraf.", "Off is only safe with a padlock on and the pressure gone."]
  ]
});
