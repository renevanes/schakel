import { bouwles } from '../../bouwles.ts';
import { LED, PWR, R, W } from '../../../core.ts';
import { HELP_POWER, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-65 en opgeslagen voortgang hangen eraan. */
  id: 65,
  nl: {
    chapter: 1, title: 'Meten en fouten zoeken', tech: 'De multimeter',
    goal: 'Meet met een meetapparaat waar de stroom komt, en vind zo een fout.',
    tryText: 'Het lampje brandt. Volg op het prikbord het rondje van plus, door de stroomrem en het lampje, naar min. Op die plekken zet je straks de pennen van het meetapparaat.',
    predict: { q: 'Je houdt de rode pen op de plus-rij en de zwarte op de min-rij. Wat laat het meetapparaat zien?', opts: ['Ongeveer 5 volt', 'Ongeveer 0 volt', 'Ongeveer 220 volt', 'Het geeft een piepje'], a: 0, why: 'Tussen plus en min staat de hele spanning van de voeding: 5 volt. Zie je 0, dan komt er niets uit de voeding.' },
    steps: [
      { text: 'Laat je eerste lampje staan: de stroomrem van de <b>plus-rij</b> naar <b>a5</b>, het lampje in <b>c5</b> en <b>c6</b>, een draadje van <b>a6</b> naar de <b>min-rij</b> en de voeding aan. Staat het er niet meer, bouw het dan opnieuw.', add: [R('L+:2', 'a5', 220), LED('c5', 'c6', 'red', 'D1'), W('a6', 'L-'), PWR('L')], kept: true, remove: [] },
      { text: 'Pak het [[meetapparaat|multimeter]]. Steek de zwarte pen in het gat voor min en de rode pen in het gat met de <b>V</b>. Draai de knop naar <b>20</b> bij de V met een rechte streep: dat is de stand voor de spanning van een voeding of batterij.', add: [] },
      { text: 'Houd de zwarte pen tegen het draadje in de <b>min-rij</b> en de rode pen tegen de stroomrem in de <b>plus-rij</b>. Je zou ongeveer <b>5 volt</b> moeten zien.', add: [] },
      { text: 'Houd nu de rode pen op de lange poot van het lampje in <b>c5</b> en de zwarte op de korte poot in <b>c6</b>. Over het lampje staat ongeveer <b>2 volt</b>. De rest, ongeveer 3 volt, staat over de stroomrem.', add: [] },
      { text: 'Pak een los draadje dat niet op het bord zit. Draai de knop naar de stand met het geluidsteken en houd de pennen tegen de twee uiteinden. Piept het, dan is het draadje heel. Dat heet <b>doorpiepen</b>.', add: [] },
    ],
    inputs: [], logic: () => ({ D1: 1 }), say: () => 'Het lampje brandt. Meet op elke plek van het rondje hoeveel spanning er staat.',
    help: [
      { q: 'Zit de zwarte pen in het gat voor min en de rode in het gat met de V?', fix: 'Zet de pennen goed. Zit de rode pen in het gat voor grote stroom, dan meet je geen spanning.' },
      { q: 'Staat de knop op 20 bij de V met de rechte streep?', fix: 'Draai de knop naar die stand. Bij de V met een golfje meet je de wisselspanning van het stopcontact, niet van je voeding.' },
      voedingHulp,
    ],
    snap: 'Een meetapparaat (multimeter) laat zien wat je met je ogen niet ziet: hoeveel spanning er tussen twee plekken staat, en of een draadje heel is. Meet je langs het rondje en houdt de spanning ergens op, dan zit daar de fout.',
    names: ['multimeter'],
    deeper: [
      { level: 1, h: 'Een kapot draadje vinden', p: 'Brandt het lampje niet? Dan is het rondje ergens open en loopt er geen stroom. Houd de zwarte pen op de min-rij en zet de rode pen één voor één op de plekken van het rondje: de plus-rij, a5, de lange poot, de korte poot. Tot aan de onderbreking zie je overal 5 volt, want zonder stroom remt niets. Zie je ineens 0, dan zit de onderbreking tussen die plek en de vorige. Haal dan de voeding los en piep dat stukje door.' },
      { level: 2, h: 'Alles langs het rondje telt op', p: 'De 5 volt van de voeding verdeelt zich over het rondje: ongeveer 2 volt over het lampje en 3 volt over de stroomrem. Tel je de spanningen langs een rondje op, dan kom je altijd weer uit op de spanning van de voeding. Zo zie je ook welk onderdeel de meeste spanning krijgt.' },
    ],
    challenge: 'Laat iemand stiekem één draadje een rij verschuiven. Zoek met het meetapparaat waar de spanning ophoudt, en zet het daarna terug.',
    coach: 'Laat eerst voorspellen wat het meetapparaat zal zeggen, en meet dan pas. Doorpiepen doe je altijd met de voeding los.',
    parts: [['bb', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1], ['meter', 1]],
    checks: [{ same: [['a5', 'c5'], ['c6', 'L-']], diff: [['c5', 'c6'], ['L+', 'a5']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je leert meten met een meetapparaat (multimeter). Werkt een schakeling niet, dan zie je niet waar de stroom ophoudt. Een meetapparaat laat het je zien. Zo vind je zelf een fout, in elke les die nog komt.',
      happens: 'Je eerste lampje blijft branden. Jij meet hoeveel spanning er over de voeding en over het lampje staat, en je piept een draadje door.',
      plan: ['Je eerste lampje laten staan.', 'Het meetapparaat klaarzetten.', 'De spanning van de voeding meten.', 'De spanning over het lampje meten.', 'Een draadje doorpiepen.'],
      learn: 'Waar spanning staat, kan stroom komen. Houdt de spanning ergens op, dan zit daar de fout.',
    },
    steps: [
      ['Je meet aan iets dat werkt. Dan weet je straks hoe het hoort, als iets een keer niet werkt. De getallen die je hier vindt, zijn je voorbeeld. Wijkt een schakeling later af, dan zie je precies op welke plek dat begint.', 'Zonder schakeling is er niets te meten: het meetapparaat geeft dan overal 0.'],
      ['De knop kiest wat je meet. De stand 20 meet spanningen tot 20 volt, genoeg voor je voeding van 5 volt. Meet je iets van 5 volt, dan verschijnt er een getal als 5.02. De zwarte pen is je beginpunt, met de rode zoek je.', 'In een verkeerde stand meet je iets anders, of zie je alleen een 1 of een streepje op het schermpje.'],
      ['Tussen de plus-rij en de min-rij staat de hele spanning van de voeding. Zie je die, dan doet je voeding het. Zie je 0, kijk dan of de voeding aan staat en goed in de rijen zit. Pas daarna zoek je verder in je schakeling.', 'Meet je dit niet eerst, dan weet je niet of een fout in je schakeling zit of in je voeding.'],
      ['Een brandend lampje neemt ongeveer 2 volt, de stroomrem de rest. Samen is dat weer de 5 volt van de voeding. Verplaats je de rode pen naar de stroomrem, dan zie je het andere deel. Zo kun je de volle 5 volt in stukjes terugvinden.', 'Zonder deze meting weet je niet of het lampje stroom krijgt. Zie je hier 5 volt en brandt het lampje niet, dan zit het lampje andersom of is het kapot.'],
      ['Doorpiepen test of er een verbinding is. Zo vind je een draadje dat van binnen gebroken is. Het meetapparaat stuurt zelf een klein stroompje door de draad. Komt het aan de andere kant aan, dan hoor je de piep.', 'Een kapot draadje ziet er van buiten heel uit. Zonder doorpiepen blijf je zoeken. Doorpiepen doe je altijd zonder voeding.'],
    ],
  },
  en: {
    title: 'Measuring and finding faults', tech: 'The multimeter',
    goal: 'Measure with a meter where the current gets to, and find a fault that way.',
    tryText: 'The light is on. On the board, follow the loop from plus, through the brake and the light, to minus. Those are the places where you will put the probes of the meter.',
    snap: 'A meter (multimeter) shows what you cannot see with your eyes: how much voltage there is between two places, and whether a wire is whole. Measure along the loop, and where the voltage stops, that is where the fault is.',
    challenge: 'Let someone secretly move one wire by one row. Find with the meter where the voltage stops, and then put it back.',
    coach: 'First predict what the meter will say, and only then measure. Always do the beep test with the power disconnected.',
    intro: {
      what: 'You learn to measure with a meter (multimeter). When a circuit does not work, you cannot see where the current stops. A meter shows you. That way you find a fault yourself, in every lesson still to come.',
      happens: 'Your first light stays on. You measure how much voltage there is across the power supply and across the light, and you beep-test a wire.',
      plan: ['Leave your first light in place.', 'Get the meter ready.', 'Measure the voltage of the power supply.', 'Measure the voltage across the light.', 'Beep-test a wire.'],
      learn: 'Where there is voltage, current can get to. Where the voltage stops, that is where the fault is.',
    },
    predict: { q: 'You hold the red probe on the plus row and the black one on the minus row. What does the meter show?', opts: ['About 5 volts', 'About 0 volts', 'About 220 volts', 'It beeps'], why: 'Between plus and minus is the full voltage of the power supply: 5 volts. If you see 0, nothing is coming out of the power supply.' },
    steps: [
      ['Leave your first light in place: the brake from the <b>plus row</b> to <b>a5</b>, the light in <b>c5</b> and <b>c6</b>, a wire from <b>a6</b> to the <b>minus row</b> and the power on. If it is no longer there, build it again.', 'You measure something that works. Then you know later how it should be, when something does not work. The numbers you find here are your example. If a circuit is off later, you can see exactly where that starts.', 'Without a circuit there is nothing to measure: the meter then shows 0 everywhere.'],
      ['Take the [[meter|multimeter]]. Put the black probe in the hole for minus and the red probe in the hole with the <b>V</b>. Turn the knob to <b>20</b> next to the V with a straight line: that is the setting for the voltage of a power supply or battery.', 'The knob chooses what you measure. Setting 20 measures voltages up to 20 volts, enough for your 5 volt power supply. Measure something of 5 volts and a number like 5.02 appears. The black probe is your starting point, the red one does the searching.', 'In the wrong setting you measure something else, or you only see a 1 or a dash on the little screen.'],
      ['Hold the black probe against the wire in the <b>minus row</b> and the red probe against the brake in the <b>plus row</b>. You should see about <b>5 volts</b>.', 'Between the plus row and the minus row is the full voltage of the power supply. If you see it, your power supply works. If you see 0, check that the power supply is on and sits properly in the rows. Only then look further in your circuit.', 'If you do not measure this first, you do not know whether a fault is in your circuit or in your power supply.'],
      ['Now hold the red probe on the long leg of the light in <b>c5</b> and the black one on the short leg in <b>c6</b>. There are about <b>2 volts</b> across the light. The rest, about 3 volts, is across the brake.', 'A light that is on takes about 2 volts, the brake the rest. Together that is the 5 volts of the power supply again. Move the red probe to the brake and you see the other part. That way you can find the full 5 volts back in pieces.', 'Without this measurement you do not know whether the light gets current. If you see 5 volts here and the light is off, the light is the wrong way round or broken.'],
      ['Take a loose wire that is not on the board. Turn the knob to the setting with the sound sign and hold the probes against its two ends. If it beeps, the wire is whole. That is called a <b>beep test</b>.', 'The beep test checks whether there is a connection. That is how you find a wire that is broken inside. The meter sends a small current of its own through the wire. If it arrives at the other end, you hear the beep.', 'A broken wire looks whole from the outside. Without the beep test you keep searching. Always do the beep test without power.'],
    ],
    say: () => 'The light is on. Measure at every place in the loop how much voltage there is.',
    help: [
      ['Is the black probe in the hole for minus and the red one in the hole with the V?', 'Put the probes right. If the red probe is in the hole for large currents, you measure no voltage.'],
      ['Is the knob on 20 next to the V with the straight line?', 'Turn the knob to that setting. Next to the V with a little wave you measure the alternating voltage of the wall socket, not of your power supply.'],
      HELP_POWER,
    ],
    deeper: [
      ['Finding a broken wire', 'Is the light off? Then the loop is open somewhere and no current runs. Hold the black probe on the minus row and put the red probe on the places of the loop one by one: the plus row, a5, the long leg, the short leg. Up to the break you see 5 volts everywhere, because without current nothing brakes. If you suddenly see 0, the break is between that place and the one before. Then disconnect the power and beep-test that piece.'],
      ['Everything along the loop adds up', 'The 5 volts of the power supply is shared along the loop: about 2 volts across the light and 3 volts across the brake. If you add up the voltages along a loop, you always end up at the voltage of the power supply again. That way you also see which part gets the most voltage.'],
    ],
  },
  kern: [
    ["Een meetapparaat (multimeter) laat zien hoeveel spanning er tussen twee plekken staat.","A meter (multimeter) shows how much voltage there is between two places."],
    ["De spanning van de voeding verdeelt zich over het rondje: ongeveer 2 volt over het lampje, de rest over de stroomrem.","The voltage of the power supply is shared along the loop: about 2 volts across the light, the rest across the brake."],
    ["Waar de spanning ophoudt, zit de fout. Doorpiepen, zonder voeding, laat zien of een draadje heel is.","Where the voltage stops, that is where the fault is. A beep test, without power, shows whether a wire is whole."],
  ],
});
