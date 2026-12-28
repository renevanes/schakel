import { les } from '../../les.ts';

export default les({
  slug: "vak-het-lampje-dimmen",
  titel: ["Dimmen door snel te schakelen", "Dimming by switching quickly"],
  doel: ["Maak een lampje zwakker zonder de stroom tijdens het aan-moment te veranderen.", "Make a light less bright without changing the current while it is on."],
  leer: ["Een lampje (LED) kan heel snel aan en uit. Hoe korter het aan is per ronde, hoe minder stroom het gemiddeld vraagt.", "A light (LED) can switch on and off very fast. The less time it is on each cycle, the lower its average current."],
  kaarten: [
    {
      kop: ["Zo snel dat het mengt", "Fast enough to blend"],
      tekst: ["Denk aan vier gelijke tijdvakjes die zich steeds herhalen. Brandt het lampje maar één vakje, dan geeft het minder licht over een hele ronde. Gaat dat sneller dan je oog kan volgen, dan zie je geen knipperen meer, alleen een zwakker lampje. Dat werkt omdat je oog alles binnen ongeveer een vijftigste seconde bij elkaar optelt. Een ventilator doet iets dergelijks: draait hij hard, dan zie je geen losse bladen meer, maar een waas waar je doorheen kunt kijken.", "Imagine four equal time slots that keep repeating. If the light shines in only one slot, it gives less light across the whole cycle. If it goes faster than your eye can follow, you no longer see flickering, just a dimmer light. That works because your eye adds up everything within about a fiftieth of a second. A fan does something similar: when it spins fast, you no longer see separate blades, but a haze you can look through."],
      bouwer: ["Deze manier heet pulsbreedtemodulatie (PWM). Je verandert het deel van iedere ronde dat het signaal aan staat, niet hoe hoog het aan-signaal is.", "This is called pulse-width modulation (PWM). You change the fraction of each cycle with the signal on, not how high the on signal is."],
      maker: ["Bij één ronde per milliseconde is de frequentie 1.000 hertz. Bij 25% aan-tijd duurt de hoge puls 0,25 milliseconde.", "A period of 1 millisecond gives a frequency of 1,000 hertz. At 25% on-time the high pulse lasts 0.25 milliseconds."]
    },
    {
      kop: ["De piek blijft hetzelfde", "The peak stays the same"],
      tekst: ["Stroomt er 20 milliampère als het lampje aan is? Dan is het over vier vakjes met één keer aan gemiddeld 5 milliampère. Het lampje krijgt dus steeds de volle stroom als het aan is. Alleen de tijd dat het aan is, wordt korter. Dat is ook het voordeel: een lampje geeft bij volle stroom precies de kleur waarvoor het gemaakt is. Zou je de stroom zelf kleiner maken, dan verandert de tint soms een beetje mee, of gaat het ineens uit.", "Does 20 milliamps flow while the light is on? Then with one slot out of four on, the average is 5 milliamps. So the light always gets the full current when it is on. Only the time it is on gets shorter. That is also the advantage: at full current a light gives exactly the colour it was made for. If you made the current itself smaller, the shade sometimes changes a little, or it suddenly goes out."],
      bouwer: ["Je hebt nog altijd een stroomrem (weerstand) nodig. Het lampje ziet tijdens de puls de volle stroom, niet het gemiddelde.", "You still need a brake (resistor). During the pulse the light sees the full current, not the average."],
      maker: ["I-gemiddeld = aan-fractie × I-aan als I-uit nul is. Dit is geen formule voor hoe helder je het licht ziet: het oog reageert niet lineair.", "Average I = on fraction × on current if off current is zero. This does not predict how bright the light looks: the eye does not respond linearly."]
    },
    {
      kop: ["Wanneer zie je het toch?", "When can you still see it?"],
      tekst: ["Schakelt het lampje te langzaam, dan zie je het knipperen. Ook een camera kan de losse flitsen laten zien als strepen. Daarom schakelen goede dimmers honderden of duizenden keren per seconde. Beweeg je hand maar eens snel onder een ledlamp: zie je losse vingers in plaats van een veeg, dan flitst hij. Van zulke trage flitsen kunnen mensen hoofdpijn krijgen, ook als ze het knipperen niet bewust merken.", "If the light switches too slowly, you see it flicker. A camera can also reveal the separate flashes as bands. That is why good dimmers switch hundreds or thousands of times per second. Just move your hand quickly under an LED lamp: if you see separate fingers instead of a blur, it is flashing. Such slow flashes can give people a headache, even if they do not consciously notice the blinking."],
      bouwer: ["Een camera kan de rijen na elkaar meten. Rijen die op een ander moment meten, kunnen dan een andere helderheid krijgen.", "A camera may read image rows one after another. Rows measured at different times can then record different brightness."],
      maker: ["Het proefje tekent de standen vertraagd en flitst niet. In echte apparaten bepaalt de verversing van de camera samen met hoe vaak de puls komt welke strepen zichtbaar worden.", "The experiment draws the states slowly and does not flash. In real devices, camera timing and pulse frequency together determine which bands show."]
    },
    {
      kop: ["Teken de aan-tijd", "Draw the on-time"],
      tekst: ["Teken vier gelijke vakjes. Kleur er één. Teken ernaast vier nieuwe vakjes en kleur er twee. Bij welke rij brandt het lampje langer per ronde? Twee van de vier gekleurd is de helft van de tijd aan. Dat lampje geeft twee keer zoveel licht. Hoe breed je de hele rij tekent maakt niets uit: het gaat om de verhouding tussen gekleurd en leeg. Wil je het lampje op een kwart, dan kleur je er één; wil je driekwart, dan drie. Dit heet de duty cycle.", "Draw four equal slots. Colour one. Next to it, draw four more slots and colour two. In which row does the light shine for longer per cycle? Two out of four coloured means on half the time. That light gives twice as much light. How wide you draw the whole row does not matter: what counts is the ratio between coloured and empty. If you want the light at a quarter, you colour one; if you want three quarters, three. This is called the duty cycle."],
      bouwer: ["De hoogte van elk gekleurd vakje blijft gelijk. Je verandert het aantal vakjes met kleur, niet hoeveel stroom er tijdens zo’n vakje loopt.", "The height of each coloured slot stays the same. You change how many slots are coloured, not how much current flows during them."],
      maker: ["Blijven de stroom en de spanning tijdens de puls en de frequentie gelijk, dan verdubbelt de energie per ronde als de aan-tijd verdubbelt.", "If the current and voltage during the pulse and the frequency stay the same, doubling the on-time doubles the energy per round."]
    },
    {
      kop: ["Reken een gedimd lampje na", "Work out a dimmed light"],
      tekst: ["Een lampje op 5 volt neemt 2 volt, de stroomrem van 150 ohm de andere 3. Zolang het lampje aan is loopt er 3 ÷ 150 = 0,02 ampère: 20 milliampère. Staat het 30 procent van de tijd aan, dan is het gemiddelde 6 milliampère. De stroomrem moet je dus wel uitrekenen voor de volle 20, want zo groot is de stroom echt zolang het lampje aan is. Voor de batterij telt juist het gemiddelde: die gaat ruim drie keer zo lang mee.", "A light on 5 volts takes 2 volts, the 150-ohm brake the other 3. While the light is on, 3 ÷ 150 = 0.02 amps flows: 20 milliamps. If it is on 30 percent of the time, the average is 6 milliamps. So you do have to calculate the brake for the full 20, because that is how large the current really is while the light is on. For the battery the average counts instead: it lasts over three times as long."],
      bouwer: ["De stroomrem wordt tijdens aan 3 V × 20 mA = 60 mW warm. Gemiddeld over de ronde is dat 30 procent daarvan: 18 mW. De stroomrem moet wel tegen de stroom tijdens aan kunnen.", "The brake gets 3 V × 20 mA = 60 mW warm while on. Averaged over the cycle that is 30 percent of it: 18 mW. The brake must still handle the current while on."],
      maker: ["Een chip die PWM maakt telt vaak van 0 tot 255 en zet de uitgang uit zodra de teller een ingesteld getal haalt. Getal 77 geeft 77 ÷ 256 ≈ 30 procent aan. Met een klok van 16 MHz, gedeeld door 64, duurt een ronde 256 tikken: 16 miljoen ÷ 64 ÷ 256 ≈ 977 hertz.", "A chip that makes PWM often counts from 0 to 255 and switches the output off as soon as the counter reaches a set number. Number 77 gives 77 ÷ 256 ≈ 30 percent on. With a 16 MHz clock divided by 64, a cycle takes 256 ticks: 16 million ÷ 64 ÷ 256 ≈ 977 hertz."]
    },
    {
      kop: ["Een motor langzamer laten draaien", "Making a motor turn slower"],
      tekst: ["Met hetzelfde trucje regel je ook een motor. Schakel je de stroom snel aan en uit, dan krijgt de motor gemiddeld minder kracht en draait hij langzamer. Een motor is zwaar en loopt even door, dus hij schokt niet. Zo regelt een ventilator, een boormachine of een elektrische step zijn snelheid. Dat kost bijna geen energie, omdat er niets hoeft af te remmen.", "With the same trick you also control a motor. If you switch the current on and off quickly, the motor gets less force on average and turns slower. A motor is heavy and keeps going for a moment, so it does not jerk. That is how a fan, a drill or an electric scooter controls its speed. It costs almost no energy, because nothing has to be braked away."],
      bouwer: ["Dit heet pulsbreedtemodulatie (PWM). Het stroomdeurtje is steeds helemaal open of helemaal dicht, en verliest in beide standen bijna niets. De spoel in de motor vlakt de stroom uit. Bij uitzetten wil die spoel de stroom laten doorlopen, dus zet je een eenrichtingsklepje (diode) over de motor. Kies een snelheid boven het gehoor, anders hoor je de motor fluiten.", "This is called pulse-width modulation (PWM). The transistor is always fully open or fully closed, and loses almost nothing in either state. The coil in the motor smooths the current. When switching off that coil wants to keep the current flowing, so you put a diode across the motor. Choose a speed above hearing, otherwise you hear the motor whistle."],
      maker: ["Bij PWM met een MOSFET is het verlies vooral I²·R(DS,on) plus schakelverliezen per flank. De motorinductantie L met wikkelweerstand R vormt een laagdoorlaatfilter met tijdconstante L/R; bij f(PWM) ≫ R/(2πL) is de rimpelstroom klein. Boven circa 20 kHz is het piepen onhoorbaar, maar schakelverliezen stijgen evenredig met f.", "With PWM and a MOSFET the loss is mainly I²·R(DS,on) plus switching losses per edge. The motor inductance L with winding resistance R forms a low-pass filter with time constant L/R; at f(PWM) ≫ R/(2πL) the ripple current is small. Above about 20 kHz the whine is inaudible, but switching losses rise in proportion to f."]
    }
  ],
  proef: {
    w: "ledPuls",
    kop: ["Maak gemiddeld 5 mA", "Make the average 5 mA"],
    tekst: ["Als het lampje aan is loopt er in het model 20 mA. Als het uit is loopt er geen stroom. Kies hoeveel van de vier vakjes aan zijn.", "In the model, 20 mA flows with the light on. No current flows when it is off. Choose how many slots are on."],
    opdracht: ["Vind de stand met 5 mA gemiddeld.", "Find the setting with a 5 mA average."]
  },
  vragen: [
    {
      q: ["Hoeveel stroom loopt er tijdens een puls als het lampje op 25% staat ingesteld?", "How much current flows during a pulse with the light set to 25%?"],
      opts: [
        ["De volle ingestelde stroom tijdens aan", "The full set on current"],
        ["Altijd precies een kwart van de stroom tijdens aan", "Always exactly a quarter of the on current"],
        ["Geen stroom", "No current"],
        ["Het dubbele van de stroom tijdens aan", "Twice the on current"]
      ],
      a: 0,
      why: ["Een kwart van de tijd aan verandert het gemiddelde, niet de stroom terwijl het lampje aan is.", "On for a quarter of the time changes the average, not the current while the light is on."]
    },
    {
      q: ["Hoeveel van vier tijdvakjes staan aan bij 50%?", "How many of four time slots are on at 50%?"],
      opts: [
        ["Twee", "Two"],
        ["Vier", "Four"],
        ["Eén", "One"],
        ["Geen", "None"]
      ],
      a: 0,
      why: ["De helft van vier is twee.", "Half of four is two."]
    },
    {
      q: ["Waarom kan een camera strepen zien bij een lampje dat voor jou constant lijkt?", "Why might a camera see bands from a light that looks steady to you?"],
      opts: [
        ["De camera kan rijen op verschillende momenten meten", "The camera can sample rows at different times"],
        ["De lamp verandert voortdurend van kleur", "The light constantly changes colour"],
        ["Elke rij van de camera heeft een andere lens", "Each camera row has a different lens"],
        ["Het lampje reflecteert een rooster op de camera", "The light reflects a grid onto the camera"]
      ],
      a: 0,
      why: ["Sommige rijen kunnen het lampje tijdens aan meten en andere tijdens uit.", "Some rows may sample while the light is on and others while it is off."]
    }
  ],
  kern: [
    ["Bij pulsen verandert de tijd dat het lampje aan is.", "With pulses, the time the light stays on changes."],
    ["De gemiddelde stroom daalt, maar de stroom tijdens aan blijft gelijk.", "Average current falls, but the current when on stays the same."],
    ["Een camera kan de losse flitsen zichtbaar maken als strepen.", "A camera can reveal individual flashes as bands."]
  ],
  gebouwd: {
    slug: "de-tikker",
    wat: ["Bij de tikker liet je een lampje vanzelf knipperen. Knippert het honderden keren per seconde, dan zie je geen knipperen meer maar een zwakker lampje.", "With the ticker you made a light blink by itself. If it blinks hundreds of times per second, you no longer see blinking but a dimmer light."]
  }
});
