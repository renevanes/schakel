import { les } from '../../les.ts';

export default les({
  slug: "diep-een-schakelaar-van-een-paperclip",
  titel: ["Een schakelaar van een paperclip", "A switch made of a paperclip"],
  doel: ["Maak twee schakelaars van paperclips en punaises, en laat ze samen EN (AND) en OF (OR) zijn, zonder stroomdeurtje.", "Make two switches from paperclips and drawing pins, and let them be AND and OR together, without a valve."],
  leer: ["Schakelaars achter elkaar zijn EN (AND), naast elkaar zijn ze OF (OR). Zo begonnen de eerste rekenmachines.", "Switches in a row are AND, side by side they are OR. That is how the first calculating machines started."],
  kaarten: [
    {
      kop: ["Twee stukjes metaal", "Two bits of metal"],
      tekst: ["Een schakelaar is niets meer dan twee stukjes metaal die elkaar wel of niet raken. Raken ze elkaar, dan is het rondje dicht en loopt er stroom. Raken ze elkaar niet, dan zit er een gat in het rondje. Een paperclip, twee punaises en een stukje karton zijn dus al genoeg. Schuur het metaal een beetje op als het hapert: een laagje vuil is al genoeg om niets te laten werken.", "A switch is nothing more than two bits of metal that touch or do not touch. When they touch, the loop is closed and current flows. If they do not touch, there is a gap in the loop. So a paper clip, two drawing pins and a piece of cardboard are already enough. Sand the metal a little if it falters: a thin layer of dirt is enough to stop everything working."],
      bouwer: ["De twee stukjes metaal heten contacten. Is de schakelaar gesloten, dan schrijf je 1, is hij open, dan 0. Bij het sluiten stuiteren de contacten een paar duizendste seconde, en gaat de stroom snel aan en uit. Dat heet dender (bounce). Een lampje merkt dat niet, maar een teller telt er soms twee.", "The two pieces of metal are called contacts. If the switch is closed you write 1, if it is open 0. When closing, the contacts bounce for a few thousandths of a second, and the current goes on and off quickly. That is called bounce. A light does not notice, but a counter sometimes counts two."],
      maker: ["Een mechanisch contact heeft bijna 0 Ω als het dicht is en bijna oneindig als het open is. Bij het sluiten stuitert het metaal even, waardoor de stroom een paar milliseconden aan en uit springt (dender).", "A mechanical contact has almost 0 Ω when closed and almost infinite resistance when open. When it closes, the metal bounces for a moment, so the current jumps on and off for a few milliseconds (bounce)."]
    },
    {
      kop: ["Achter elkaar: EN (AND)", "In a row: AND"],
      tekst: ["Zet je twee schakelaars achter elkaar, dan moet de stroom door allebei. Het lampje brandt alleen als A en B allebei dicht zijn. Dat is EN (AND), net als het slot. Zo zitten er in een snijmachine vaak twee knoppen, voor elke hand één: pas als je ze allebei indrukt, gaat het mes. Je handen zijn dan zeker niet in de buurt. Probeer het zelf met twee paperclips op een stukje karton.", "Put two switches in a row and the current must go through both. The light only glows when A and B are both closed. That is AND, just like the lock. A cutting machine often has two buttons like this, one for each hand: only when you press both does the blade move. Your hands are then certainly not near it. Try it yourself with two paper clips on a piece of cardboard."],
      bouwer: ["Achter elkaar heet in serie. Schrijf je dicht als 1 en open als 0, dan heeft EN vier regels: 0 en 0 geeft 0, 0 en 1 geeft 0, 1 en 0 geeft 0, en alleen 1 en 1 geeft 1. Het lijkt op vermenigvuldigen: is er één 0 bij, dan is het antwoord 0.", "One after the other is called in series. If you write closed as 1 and open as 0, AND has four lines: 0 and 0 gives 0, 0 and 1 gives 0, 1 and 0 gives 0, and only 1 and 1 gives 1. It is like multiplying: with a single 0 in it, the answer is 0."],
      maker: ["Serieschakeling: uitgang = A · B. De waarheidstabel heeft alleen bij 1,1 een 1. In een NEN-poort (NAND) van CMOS zitten precies zo twee transistors in serie.", "Series circuit: output = A · B. The truth table has a 1 only at 1,1. In a CMOS NAND gate exactly two transistors sit in series like this."]
    },
    {
      kop: ["Naast elkaar: OF (OR)", "Side by side: OR"],
      tekst: ["Naast elkaar heeft de stroom twee wegen. Eén dichte schakelaar is genoeg. Dat is OF (OR). Wat je met stroomdeurtjes deed, kan dus ook met je vingers. Achter elkaar moeten ze juist allebei dicht zijn: dat is EN (AND). In een auto zie je dit bij het binnenlampje: het gaat aan als de linkerdeur open is, of de rechter, of allebei. Aan het lampje zelf kun je dus niet zien welke deur het was.", "Side by side the current has two paths. One closed switch is enough. That is OR. So what you did with valves can also be done with your fingers. In a row, on the other hand, both must be closed: that is AND. In a car you see this with the inside light: it comes on when the left door is open, or the right, or both. So the light itself does not tell you which door it was."],
      bouwer: ["Naast elkaar heet parallel. OF heeft ook vier regels: alleen 0 en 0 geeft 0, de andere drie geven 1. Let op het verschil met gewone taal: koffie of thee betekent meestal één van de twee. Bij de OF-poort is allebei ook goed. Mag het er echt maar één zijn, dan heet het ANDERS (XOR).", "Side by side is called in parallel. OR has four lines too: only 0 and 0 gives 0, the other three give 1. Notice the difference with everyday language: coffee or tea usually means one of the two. With the OR gate both is fine too. If it really may be only one, it is called XOR."],
      maker: ["Parallelschakeling: uitgang = A + B (logisch OF). Serie en parallel samen geven elke logische functie; zo zijn de transistors in een 74HC-chip ook geschakeld.", "Parallel circuit: output = A + B (logic OR). Series and parallel together give every logic function; that is also how the transistors in a 74HC chip are connected."]
    },
    {
      kop: ["Een voorbeeld: een alarm voor je deur", "An example: an alarm for your door"],
      tekst: ["Leg een paperclip zo dat hij twee punaises raakt als de deur dicht is. Gaat de deur open, dan schuift de clip weg en is het rondje open. Wil je dat er juist dan een zoemer gaat, dan heb je de omgekeerde schakelaar nodig: één die sluit als de deur opengaat. In een koelkast zit precies zo’n ding: een knopje in de rand dat het licht uitdoet als de deur erop drukt.", "Lay a paperclip so it touches two drawing pins when the door is closed. When the door opens, the clip slides away and the loop is open. If you want a buzzer to sound right then, you need the opposite switch: one that closes when the door opens. A fridge has exactly such a thing: a small button in the edge that turns the light off when the door presses on it."],
      bouwer: ["Een schakelaar die in rust dicht is, heet normaal gesloten; een die in rust open is, normaal open. Een alarm gebruikt vaak normaal gesloten contacten: als iemand een draad doorknipt, gaat het alarm dan ook af.", "A switch that is closed at rest is called normally closed; one that is open at rest, normally open. An alarm often uses normally closed contacts: if someone cuts a wire, the alarm goes off then too."],
      maker: ["Veel contacten voor deuren en ramen zijn twee metalen strips in een glazen buisje, die een magneet in de deur dicht- of opentrekt. Ze zitten achter elkaar in één rondje; elke onderbreking van dat rondje is een melding.", "Many contacts for doors and windows are two metal strips in a small glass tube, pulled closed or open by a magnet in the door. They sit one after another in one loop; every break in that loop is an alarm."]
    },
    {
      kop: ["Drie schakelaars", "Three switches"],
      tekst: ["Met drie schakelaars kun je ook mengen. Zet A en B achter elkaar, en C ernaast. Het lampje brandt als A en B allebei dicht zijn, of als C dicht is. Zo bouw je met alleen metaal en draad al een keuze met drie ingangen. Schrijf ze maar eens uit: er zijn acht mogelijke standen, en bij vijf daarvan brandt het lampje. Hoe meer schakelaars, hoe sneller dat aantal groeit: bij vier zijn het er al 16.", "With three switches you can also mix. Put A and B one after another, and C next to them. The light shines when A and B are both closed, or when C is closed. That way you build a choice with three inputs out of nothing but metal and wire. Write them out: there are eight possible positions, and with five of them the light is on. The more switches, the faster that number grows: with four there are already 16."],
      bouwer: ["In poorten geschreven: (A EN B) OF C. Achter elkaar is EN (AND), naast elkaar is OF (OR). Elke keuze die je met EN en OF kunt opschrijven, kun je zo als een netje schakelaars leggen.", "Written in gates: (A AND B) OR C. One after another is AND, side by side is OR. Every choice you can write with AND and OR, you can lay out like this as a little net of switches."],
      maker: ["In 1937 liet Claude Shannon zien dat je zulke netjes van schakelaars kunt uitrekenen en vereenvoudigen met de rekenregels van Boole. Daarmee begon het ontwerpen van rekenschakelingen met logica.", "In 1937 Claude Shannon showed that you can calculate and simplify such nets of switches with Boole’s rules of calculation. That was the start of designing calculating circuits with logic."]
    },
    {
      kop: ["Een schakelaar die stuitert", "A switch that bounces"],
      tekst: ["Druk je een paperclip tegen een punaise, dan raakt hij niet in één keer. Het metaal veert een paar keer terug, heel snel, voordat het stil blijft liggen. Jij ziet dat niet, maar een teller wel: die telt dan drie of vier keer in plaats van één. Dat gebeurt bij elke knop. Daarom wacht een computer even tot de knop stil is, voordat hij telt.", "If you press a paper clip against a drawing pin, it does not touch in one go. The metal springs back a few times, very fast, before it stays put. You do not see that, but a counter does: it then counts three or four times instead of once. That happens with every button. That is why a computer waits a moment until the button is still, before it counts."],
      bouwer: ["Dat terugveren heet denderen. Het duurt een paar duizendste seconde. Een teller is veel sneller en ziet elk stuitertje als een nieuwe druk. Je lost het op met een klein emmertje (condensator) en een stroomrem (weerstand) die de snelle schokjes uitvlakken, of in het programma: pas tellen als de knop een paar duizendste seconde hetzelfde blijft.", "That springing back is called bouncing. It lasts a few thousandths of a second. A counter is much faster and sees every bounce as a new press. You solve it with a small capacitor and a resistor that smooth out the fast jolts, or in the program: only count when the button stays the same for a few thousandths of a second."],
      maker: ["Contactdender duurt typisch 1 tot 10 ms. Hardwarematig ontdenderen: een RC-filter met een tijdconstante van circa 10 ms gevolgd door een Schmitt-trigger (74HC14), of een SR-flipflop met een wisselcontact. In software: bemonster elke milliseconde en accepteer een nieuwe toestand pas na N gelijke metingen.", "Contact bounce typically lasts 1 to 10 ms. Debouncing in hardware: an RC filter with a time constant of about 10 ms followed by a Schmitt trigger (74HC14), or an SR flip-flop with a changeover contact. In software: sample every millisecond and accept a new state only after N equal readings."]
    }
  ],
  proef: {
    w: "clips",
    kop: ["Proefje: achter of naast elkaar", "Try it: in a row or side by side"],
    tekst: ["Zet de schakelaars open of dicht en kies hoe ze zitten. Kijk wanneer het lampje brandt.", "Set the switches open or closed and choose how they are connected. See when the light glows."],
    opdracht: ["Maak OF (OR): laat het lampje branden met maar één dichte schakelaar.", "Make OR: let the light glow with only one closed switch."]
  },
  vragen: [
    {
      q: ["Wanneer brandt het lampje? Vergelijk A dicht en B open met allebei dicht.", "When does the light come on? Compare A closed and B open with both closed."],
      opts: [
        ["Eerst uit, dan aan", "First off, then on"],
        ["Eerst aan, dan uit", "First on, then off"],
        ["Beide keren uit", "Off both times"],
        ["Beide keren aan", "On both times"]
      ],
      a: 0,
      why: ["Achter elkaar moet de stroom door allebei. B is open, dus het rondje is open. Zijn ze allebei dicht, dan kan de stroom wel rond.", "In a row the current must go through both. B is open, so the loop is open. With both closed, the current can flow."]
    },
    {
      q: ["Welke poort maak je met twee schakelaars naast elkaar?", "Which gate do you make with two switches side by side?"],
      opts: [
        ["OF (OR)", "OR"],
        ["EN (AND)", "AND"],
        ["NIET (NOT)", "NOT"],
        ["ANDERS (XOR)", "XOR"]
      ],
      a: 0,
      why: ["Eén dichte schakelaar is genoeg: dat is OF.", "One closed switch is enough: that is OR."]
    },
    {
      q: ["Wat kan een schakelaar van een paperclip niet, en een stroomdeurtje wel?", "What can a paperclip switch not do, that a valve can?"],
      opts: [
        ["Zichzelf met stroom laten omzetten", "Be switched by current"],
        ["De stroom doorlaten", "Let the current through"],
        ["Een lampje aanzetten", "Switch on a light"],
        ["Dicht blijven als het contact eenmaal dicht is", "Stay closed once the contact has been closed"]
      ],
      a: 0,
      why: ["De paperclip zet je met je vinger om. Een stroomdeurtje gaat open door een stroompje. In de volgende les maak je een schakelaar die dat ook kan.", "You flip the paperclip with your finger. A valve opens with a small current. In the next lesson you make a switch that can do that too."]
    }
  ],
  kern: [
    ["Een schakelaar is twee stukjes metaal die elkaar wel of niet raken.", "A switch is two bits of metal that touch or do not touch."],
    ["Schakelaars achter elkaar zijn EN (AND): ze moeten allebei dicht.", "Switches in a row are AND: they must both be closed."],
    ["Schakelaars naast elkaar zijn OF (OR): één dichte is genoeg.", "Switches side by side are OR: one closed switch is enough."]
  ],
  gebouwd: {
    slug: "de-seinlamp",
    wat: ["De knop van de seinlamp was ook een schakelaar: twee stukjes metaal die elkaar raken.", "The button of the signal lamp was a switch too: two bits of metal that touch."]
  },
  maak: {
    nodig: [
      ["Een stuk karton", "A piece of cardboard"],
      ["Twee metalen paperclips en vier punaises", "Two metal paperclips and four drawing pins"],
      ["Je prikbord met voeding, een lampje, een stroomrem van 220 Ω en draadjes", "Your board with power supply, a light, a 220 Ω brake and wires"]
    ],
    stappen: [
      ["Prik twee punaises in het karton, 3 cm uit elkaar. Schuif een paperclip onder de ene punaise, zodat hij naar de andere kan draaien. Dat is schakelaar A. Maak B ernaast.", "Push two drawing pins into the cardboard, 3 cm apart. Slide a paperclip under one pin so it can swing to the other. That is switch A. Make B next to it."],
      ["Wikkel de blote uiteinden van draadjes om de punaises, of klem ze eronder.", "Wrap the bare ends of wires around the pins, or clamp them underneath."],
      ["Achter elkaar: plus naar A, A naar B, B naar de stroomrem en het lampje. Probeer alle vier de standen.", "In a row: plus to A, A to B, B to the brake and the light. Try all four positions."],
      ["Naast elkaar: plus naar allebei, en van allebei naar de stroomrem. Probeer weer alle vier.", "Side by side: plus to both, and from both to the brake. Try all four again."]
    ],
    veilig: ["Werk met de 5 volt van je prikbord en vergeet de stroomrem niet. Punaises zijn scherp: prik ze eerst in het karton voordat je draadjes vastmaakt.", "Work with the 5 volts of your board and do not forget the brake. Drawing pins are sharp: push them into the cardboard before you attach wires."]
  }
});
