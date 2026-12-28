import { bouwles } from '../../bouwles.ts';
import { BTN, LED, NPN, PWR, R, W } from '../../../core.ts';
import { HELP_BUTTON, HELP_FLAT, HELP_POWER, POWER, VOEDING, bit, knopHulp, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-5 en opgeslagen voortgang hangen eraan. */
  id: 5,
  nl: {
    chapter: 1, title: 'De onzichtbare vinger', tech: 'De transistor',
    goal: 'Bouw een schakelaar die niet op je vinger reageert, maar op een heel klein beetje stroom.',
    tryText: 'Druk op de knop. Door jouw knop loopt maar een piepklein stroompje. Het stroomdeurtje merkt dat en zet de grote stroom voor het lampje open.',
    predict: { q: 'Door de knop loopt maar heel weinig stroom. Is dat genoeg om het lampje te laten branden?', opts: ['Nee, het lampje blijft uit', 'Ja, want het stroomdeurtje helpt', 'Alleen heel zwak', "Ja, want de knop voert zelf alle stroom voor het lampje"], a: 1, why: 'Het kleine stroompje duwt het deurtje open. De stroom voor het lampje komt langs een andere weg, rechtstreeks van plus.', set: { S: true } },
    steps: [
      { text: 'Steek het [[stroomdeurtje|transistor]] in <b>c9, c10 en c11</b>. De <b>platte kant wijst naar links</b>.', add: [NPN('c', 9)] },
      { text: 'Steek een draadje van <b>a11</b> naar de <b>min-rij</b>.', add: [W('a11', 'L-')] },
      { text: 'Steek de [[stroomrem van 220|r220]] van de <b>plus-rij</b> naar <b>a8</b>.', add: [R('L+:12', 'a8', 220)] },
      { text: 'Steek het [[lampje|led]] met de <b>lange poot in d8</b> en de korte poot in <b>d9</b>.', add: [LED('d8', 'd9', 'red', 'D1')] },
      { text: 'Nu het stuurgedeelte. Draadje van de <b>plus-rij</b> naar <b>a3</b>, en de knop in <b>e3, f3, e5 en f5</b>.', add: [W('L+', 'a3'), BTN(3, 'S')] },
      { text: 'Steek de [[stroomrem van 10k|r10k]] van <b>b5</b> naar <b>b10</b>.', add: [R('b5', 'b10', 10000)] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [{ id: 'S', label: 'Knop', kind: 'press' }], logic: (s) => ({ D1: bit(s.S) }),
    say: (s) => (s.S ? 'Het kleine stroompje zet het deurtje open. Het lampje brandt.' : 'Geen stuurstroom: het deurtje is dicht.'),
    help: [
      { q: 'Wijst de platte kant van het stroomdeurtje naar links?', fix: 'Draai het om. Andersom zitten de pootjes verwisseld.' },
      { q: 'Zit de stroomrem van 10k op de middelste poot, in rij 10?', fix: 'Zet hem van b5 naar b10. De middelste poot is de stuurpoot.' },
      { q: 'Zit de korte poot van het lampje in d9, dezelfde rij als de bovenste poot van het deurtje?', fix: 'Zet het lampje in d8 (lang) en d9 (kort).' },
      knopHulp, voedingHulp,
    ],
    snap: 'Een stroomdeurtje is een schakelaar zonder knop. Een klein stroompje zet de grote stroom open. Zo bedient de ene schakeling de andere. Dat doet een computer de hele dag.',
    names: ['transistor', 'basis'],
    deeper: [
      { level: 1, h: 'De drie pootjes', p: 'Kijk tegen de platte kant aan met de pootjes naar beneden. Van links naar rechts: collector, basis, emitter. De stroom voor het lampje loopt van collector naar emitter.' },
      { level: 2, h: 'Hoeveel kleiner is het stuurstroompje?', p: 'Door de weerstand van 10 kΩ loopt (5 − 0,7) ÷ 10.000 = 0,4 milliampère naar de basis. Het lampje krijgt 14 milliampère. De transistor versterkt dus ruim dertig keer, en hij kan nog veel meer.' },
      { level: 2, h: 'Let op bij andere types', p: 'Bij andere transistors, zoals de 2N3904, is de volgorde van de pootjes omgekeerd. Kijk altijd in de datasheet.' },
    ],
    challenge: 'Houd de knop ingedrukt en trek het draadje bij a11 los. Waarom gaat het lampje uit, terwijl het stuurstroompje er nog is?',
    coach: 'Het beeld dat helpt: een deur die opengaat als je er zachtjes tegen duwt. Vraag: wie duwt hier, en wat gaat er dan door de deur?',
    parts: [['bb', 1], ['npn', 1], ['btn', 1], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['c9', 'd9'], ['a11', 'c11'], ['c11', 'L-'], ['a8', 'd8'], ['b10', 'c10']], diff: [['c9', 'c10'], ['c10', 'c11'], ['a3', 'b5'], ['L+', 'L-']] }, { p: ['S'], same: [['L+', 'b5']], diff: [['L+', 'L-'], ['L+', 'c10']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je maakt een schakelaar die niet op je vinger reageert, maar op stroom. In een computer zitten er miljarden van. Alleen zo kan de ene schakeling de andere bedienen, zonder dat er een mens tussen zit.',
      happens: 'Je drukt op de knop en het lampje gaat aan. Het bijzondere zie je aan de lichtjes: door de knop loopt maar een heel klein stroompje. De stroom voor het lampje neemt een andere weg.',
      plan: ['Eerst het stroomdeurtje en zijn weg naar min.', 'Dan het lampje met zijn stroomrem.', 'Dan het stuurgedeelte: de knop en een grote stroomrem.', 'De voeding als laatste.'],
      learn: 'Een klein stroompje kan een grote stroom aan- en uitzetten.',
    },
    steps: [
      ['Het stroomdeurtje (transistor) is een schakelaar die je met stroom bedient in plaats van met je vinger. De platte kant bepaalt welke poot waar zit. De middelste poot is de stuurpoot. Krijgt die een klein stroompje, dan gaat de weg tussen de buitenste poten open.', 'Zit het deurtje andersom, dan zijn de buitenste pootjes verwisseld. Het lampje gaat dan niet of maar heel zwak aan.'],
      ['De onderste poot van het deurtje is de uitgang naar min. Hierlangs loopt straks de stroom van het lampje weg. Dit is het einde van twee wegen: de grote stroom van het lampje én het kleine stuurstroompje komen hier samen bij min.', 'Zonder dit draadje kan de stroom van het lampje nergens heen, ook niet als het deurtje openstaat.'],
      ['Deze stroomrem (weerstand) beschermt het lampje. Hij haalt zijn stroom rechtstreeks van plus, niet via de knop. Zo krijg je twee gescheiden wegen: een sterke voor het lampje en een zwakke voor het sturen. Dat is het nut van een stroomdeurtje.', 'Zonder deze stroomrem krijgen het lampje en het deurtje te veel stroom en kunnen ze allebei stukgaan.'],
      ['Het lampje (LED) zit tussen de stroomrem en de bovenste poot van het deurtje. De stroom moet dus door het deurtje om bij min te komen. Zolang het deurtje dicht is, blijft het lampje uit, ook al staat er stroom klaar. Pas als het deurtje opengaat, gaat het lampje aan.', 'Zonder lampje zie je niet of het deurtje open of dicht is.'],
      ['Dit is het stuurgedeelte. De knop laat straks een heel klein stroompje door naar het deurtje. Dat stroompje is veel te klein om een lampje mooi te laten branden, maar groot genoeg om het deurtje open te zetten.', 'Zonder knop krijgt het deurtje nooit een stuurstroompje en blijft het altijd dicht.'],
      ['Deze grote stroomrem (weerstand) maakt van de stroom uit de knop een piepklein stuurstroompje voor de middelste poot. Druk je op de knop, dan loopt dat kleine stroompje de poot in en laat het deurtje een veel grotere stroom door.', 'Zonder deze stroomrem loopt er veel te veel stroom de middelste poot in en gaat het deurtje stuk.'],
      VOEDING,
    ],
  },
  en: {
    title: 'The invisible finger', tech: 'The transistor',
    goal: 'Build a switch that does not respond to your finger, but to a tiny bit of current.',
    tryText: 'Press the button. Only a tiny current runs through your button. The valve notices it and opens the big current for the light.',
    snap: 'A valve is a switch without a button. A small current opens the big current. That way one circuit works another. A computer does that all day long.',
    challenge: 'Hold the button down and pull out the wire at a11. Why does the light go out, even though the control current is still there?',
    coach: 'The picture that helps: a big tap that opens when you give it a gentle push. Ask: who is pushing here, and what flows through then?',
    intro: {
      what: 'You make a switch that does not respond to your finger, but to current. A computer has billions of them. Only this way can one circuit work another without a person in between.',
      happens: 'You press the button and the light comes on. The special part shows in the moving dots: only a very small current runs through the button. The current for the light takes a different path.',
      plan: ['First the valve and its path to minus.', 'Then the light with its brake.', 'Then the control part: the button and a big brake.', 'The power supply last.'],
      learn: 'A small current can switch a big current on and off.',
    },
    predict: { q: 'Only very little current runs through the button. Is that enough to make the light glow?', opts: ['No, the light stays off', 'Yes, because the valve helps', 'Only very faintly', "Yes, because the button itself carries all the current for the light"], why: 'The small current pushes the valve open. The current for the light comes along a different path, straight from plus.' },
    steps: [
      ['Put the [[valve|transistor]] in <b>c9, c10 and c11</b>. The <b>flat side points to the left</b>.', 'The valve (transistor) is a switch you work with current instead of with your finger. The flat side decides which leg is where. The middle leg is the control leg. When it gets a small current, the path between the outer legs opens.', 'If the valve is the wrong way round, the outer legs are swapped. The light then does not come on, or only very faintly.'],
      ['Put a wire from <b>a11</b> to the <b>minus row</b>.', 'The bottom leg of the valve is the way out to minus. The current of the light will leave along here. This is where two paths end: the large current of the light and the small control current both reach minus here.', 'Without this wire the current of the light has nowhere to go, even when the valve is open.'],
      ['Put the [[220 brake|r220]] from the <b>plus row</b> to <b>a8</b>.', 'This brake (resistor) protects the light. It gets its current straight from plus, not through the button. That gives you two separate paths: a strong one for the light and a weak one for control. That is what a valve is good for.', 'Without this brake the light and the valve get too much current and both can break.'],
      ['Put the [[light|led]] with the <b>long leg in d8</b> and the short leg in <b>d9</b>.', 'The light (LED) sits between the brake and the top leg of the valve. So the current has to go through the valve to reach minus. As long as the valve is closed the light stays off, even though current is waiting. Only when the valve opens does the light come on.', 'Without a light you cannot see whether the valve is open or closed.'],
      ['Now the control part. A wire from the <b>plus row</b> to <b>a3</b>, and the button in <b>e3, f3, e5 and f5</b>.', 'This is the control part. The button will let a very small current through to the valve. That current is far too small to light a lamp properly, but big enough to open the valve.', 'Without a button the valve never gets a control current and always stays closed.'],
      ['Put the [[10k brake|r10k]] from <b>b5</b> to <b>b10</b>.', 'This big brake (resistor) turns the current from the button into a tiny control current for the middle leg. When you press the button, that tiny current enters the leg and the valve lets a much larger current through.', 'Without this brake far too much current runs into the middle leg and the valve breaks.'],
      POWER,
    ],
    inputs: { S: ['Button'] },
    say: (s) => (s.S ? 'The small current opens the valve. The light is on.' : 'No control current: the valve is closed.'),
    help: [
      HELP_FLAT,
      ['Is the 10k brake on the middle leg, in row 10?', 'Put it from b5 to b10. The middle leg is the control leg.'],
      ['Is the short leg of the light in d9, the same row as the top leg of the valve?', 'Put the light in d8 (long) and d9 (short).'],
      HELP_BUTTON,
      HELP_POWER,
    ],
    deeper: [
      ['The three legs', 'Look at the flat side with the legs pointing down. From left to right: collector, base, emitter. The current for the light runs from collector to emitter.'],
      ['How much smaller is the control current?', 'Through the 10 kΩ resistor, (5 − 0.7) ÷ 10,000 = 0.4 milliamps runs to the base. The light gets 14 milliamps. So the transistor amplifies more than thirty times, and it can do much more.'],
      ['Watch out with other types', 'With other transistors, such as the 2N3904, the order of the legs is reversed. Always check the datasheet.'],
    ],
  },
  kern: [
    ["Een stroomdeurtje (transistor) is een schakelaar zonder knop.","A valve (transistor) is a switch without a button."],
    ["Een klein stroompje op de basis zet een grote stroom aan of uit.","A small current on the base turns a big current on or off."],
    ["Zo kan de ene schakeling de volgende bedienen, zonder dat er een vinger aan te pas komt.","That way one circuit can control the next, without a finger involved."],
  ],
});
