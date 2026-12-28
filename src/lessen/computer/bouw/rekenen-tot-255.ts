import { bouwles } from '../../bouwles.ts';
import { CHIP, LED, PWR, R, TG, W, num, numState, type State } from '../../../core.ts';
import { HELP_POWER, POWER, SOMMEN, VOEDING, voedingHulp } from './hulp.ts';

export default bouwles({
  /** Vast nummer: het adres #les-27 en opgeslagen voortgang hangen eraan. */
  id: 27,
  nl: {
    chapter: 7, title: 'Rekenen tot 255', tech: 'De 8-bit opteller en aftrekker', rows: 60,
    goal: 'Bouw het rekenhart van je grote rekenmachine: het telt op en trekt af met getallen tot 255.',
    tryText: 'Stel A en B in met de vakjes. Elk getal heeft nu acht vakjes, dus je kunt tot 255. Met het draadje Aftrekken kies je tussen plus en min. Probeer 100 + 55 en daarna 100 − 55.',
    predict: { q: 'A is 15 en B is 1. Je telt op. Welk lampje gaat aan?', opts: ['Alleen het lampje van 16', 'De lampjes van 1 tot en met 8', 'Geen enkel lampje', "De lampjes van 16 en 1"], a: 0, why: '15 + 1 = 16. De eerste opteller is vol en geeft de één door aan de tweede. Daar is hij 16 waard.', set: { ...numState('A', 15), ...numState('B', 1) } },
    steps: [
      { text: 'Druk de vier [[blokjes|chip]] in, met de inkepingen naar rij 1. De twee <b>74HC86</b>: pootje 1 in <b>e2</b> en in <b>e32</b>. De twee <b>74HC283</b>: pootje 1 in <b>e13</b> en in <b>e43</b>.', add: [CHIP('74HC86', 2, 'U1'), CHIP('74HC283', 13, 'U2'), CHIP('74HC86', 32, 'U3'), CHIP('74HC283', 43, 'U4')] },
      { text: 'Dit bord is lang, dus de stroom moet overal komen. Verbind de linker en rechter <b>plus-rij</b> bij rij 30 en bij rij 60, en de linker en rechter <b>min-rij</b> bij rij 29 en bij rij 59. Leg links twee lange draadjes van rij 26 naar rij 36: één in de plus-rij en één in de min-rij.', add: [W('L+:30', 'R+:30'), W('L-:29', 'R-:29'), W('L+:60', 'R+:60'), W('L-:59', 'R-:59'), W('L+:26', 'L+:36'), W('L-:26', 'L-:36')] },
      { text: 'Stroom voor de blokjes: draadjes van rechts plus naar <b>j2</b>, <b>j13</b>, <b>j32</b> en <b>j43</b>. Draadjes van <b>a8</b>, <b>a20</b>, <b>a38</b> en <b>a50</b> naar links min.', add: [W('R+', 'j2'), W('R+', 'j13'), W('R+', 'j32'), W('R+', 'j43'), W('a8', 'L-'), W('a20', 'L-'), W('a38', 'L-'), W('a50', 'L-')] },
      { text: 'Getal A gaat rechtstreeks naar de optellers. De eerste vier draadjes: in <b>a17</b> (waarde 1), <b>a15</b> (2), <b>j15</b> (4) en <b>j17</b> (8). Steek het andere eind in min voor 0, of in plus voor 1.', add: [TG('a17', 'A1', 'L'), TG('a15', 'A2', 'L'), TG('j15', 'A3', 'R'), TG('j17', 'A4', 'R')] },
      { text: 'De andere vier draadjes van A gaan naar de tweede opteller: in <b>a47</b> (16), <b>a45</b> (32), <b>j45</b> (64) en <b>j47</b> (128).', add: [TG('a47', 'A5', 'L'), TG('a45', 'A6', 'L'), TG('j45', 'A7', 'R'), TG('j47', 'A8', 'R')] },
      { text: 'Getal B gaat eerst langs de [[poortwachters|poort]]. De eerste vier draadjes: in <b>a2</b> (1), <b>a5</b> (2), <b>j6</b> (4) en <b>j3</b> (8).', add: [TG('a2', 'B1', 'L'), TG('a5', 'B2', 'L'), TG('j6', 'B3', 'R'), TG('j3', 'B4', 'R')] },
      { text: 'En de andere vier: in <b>a32</b> (16), <b>a35</b> (32), <b>j36</b> (64) en <b>j33</b> (128).', add: [TG('a32', 'B5', 'L'), TG('a35', 'B6', 'L'), TG('j36', 'B7', 'R'), TG('j33', 'B8', 'R')] },
      { text: 'Het draadje Aftrekken zit in <b>a3</b>: in min is optellen, in plus is aftrekken. Geef het door aan de vier poortwachters bovenaan: van <b>b3</b> naar <b>b6</b>, over het blokje van <b>c3</b> naar <b>g4</b>, en van <b>i4</b> naar <b>i7</b>.', add: [TG('a3', 'M', 'L'), W('b3', 'b6', 'yellow'), W('c3', 'g4', 'yellow'), W('i4', 'i7', 'yellow')] },
      { text: 'Een lang draadje brengt Aftrekken naar de vier poortwachters lager op het bord: van <b>a6</b> naar <b>a33</b>. Geef het daar door: van <b>b33</b> naar <b>b36</b>, van <b>c33</b> naar <b>g34</b> en van <b>i34</b> naar <b>i37</b>.', add: [W('a6', 'a33', 'yellow'), W('b33', 'b36', 'yellow'), W('c33', 'g34', 'yellow'), W('i34', 'i37', 'yellow')] },
      { text: 'Breng de antwoorden van de poortwachters bij rij 2 naar de opteller bij rij 13: draadjes van <b>b7</b> naar <b>b14</b>, van <b>c4</b> naar <b>c18</b>, van <b>g8</b> naar <b>g14</b> en van <b>h5</b> naar <b>h18</b>.', add: [W('b7', 'b14', 'blue'), W('c4', 'c18', 'blue'), W('g8', 'g14', 'blue'), W('h5', 'h18', 'blue')] },
      { text: 'En die van de poortwachters bij rij 32 naar de opteller bij rij 43: van <b>b37</b> naar <b>b44</b>, van <b>c34</b> naar <b>c48</b>, van <b>g38</b> naar <b>g44</b> en van <b>h35</b> naar <b>h48</b>.', add: [W('b37', 'b44', 'blue'), W('c34', 'c48', 'blue'), W('g38', 'g44', 'blue'), W('h35', 'h48', 'blue')] },
      { text: 'Het geheim van aftrekken: een draadje van <b>d6</b> naar <b>d19</b>.', add: [W('d6', 'd19', 'yellow')] },
      { text: 'De één reist verder: een draadje van <b>g20</b> naar <b>d49</b>.', add: [W('g20', 'd49', 'green')] },
      { text: 'Lampje van 1: [[stroomrem van 1k|r1k]] van <b>b16</b> naar <b>b23</b>, lampje van <b>a23</b> naar min. Lampje van 2: stroomrem van <b>a13</b> naar <b>a10</b>, lampje over de gleuf met de lange poot in <b>e10</b> en de korte in <b>f10</b>, en een draadje van <b>j10</b> naar min.', add: [R('b16', 'b23', 1000), LED('a23', 'L-', 'green', 'S1', '1'), R('a13', 'a10', 1000), LED('e10', 'f10', 'green', 'S2', '2'), W('j10', 'R-')] },
      { text: 'Lampje van 4: stroomrem van <b>g16</b> naar <b>g23</b>, lampje van <b>j23</b> naar min. Lampje van 8: stroomrem van <b>i19</b> naar <b>i26</b>, lampje van <b>j26</b> naar min.', add: [R('g16', 'g23', 1000), LED('j23', 'R-', 'green', 'S3', '4'), R('i19', 'i26', 1000), LED('j26', 'R-', 'green', 'S4', '8')] },
      { text: 'Lampje van 16: stroomrem van <b>b46</b> naar <b>b53</b>, lampje van <b>a53</b> naar min. Lampje van 32: stroomrem van <b>a43</b> naar <b>a40</b>, lampje over de gleuf met de lange poot in <b>e40</b> en de korte in <b>f40</b>, en een draadje van <b>j40</b> naar min.', add: [R('b46', 'b53', 1000), LED('a53', 'L-', 'green', 'S5', '16'), R('a43', 'a40', 1000), LED('e40', 'f40', 'green', 'S6', '32'), W('j40', 'R-')] },
      { text: 'Lampje van 64: stroomrem van <b>g46</b> naar <b>g53</b>, lampje van <b>j53</b> naar min. Lampje van 128: stroomrem van <b>i49</b> naar <b>i56</b>, lampje van <b>j56</b> naar min.', add: [R('g46', 'g53', 1000), LED('j53', 'R-', 'green', 'S7', '64'), R('i49', 'i56', 1000), LED('j56', 'R-', 'green', 'S8', '128')] },
      { text: 'Het rode lampje van 256: stroomrem van <b>g50</b> naar <b>g57</b>, lampje van <b>j57</b> naar min.', add: [R('g50', 'g57', 1000), LED('j57', 'R-', 'red', 'C8', '256')] },
      { text: 'Sluit de voeding aan: rood op plus, zwart op min.', add: [PWR('L')] },
    ],
    inputs: [...['A8', 'A7', 'A6', 'A5', 'A4', 'A3', 'A2', 'A1', 'B8', 'B7', 'B6', 'B5', 'B4', 'B3', 'B2', 'B1'].map((id) => ({ id, label: id, kind: 'bit' as const })), { id: 'M', label: 'Aftrekken', kind: 'bit' as const }],
    logic: (s) => {
      const v = s.M ? num(s, 'A') + 256 - num(s, 'B') : num(s, 'A') + num(s, 'B');
      return Object.fromEntries([...Array.from({ length: 8 }, (_, i) => ['S' + (i + 1), (v >> i) & 1]), ['C8', (v >> 8) & 1]]);
    },
    cases: [false, true].flatMap((m) => SOMMEN.flatMap((a) => SOMMEN.map((b): State => ({ M: m, ...numState('A', a), ...numState('B', b) })))),
    say: (s: State) => {
      const a = num(s, 'A'), b = num(s, 'B');
      if (!s.M) return a + ' + ' + b + ' = ' + (a + b) + (a + b > 255 ? '. Dat is meer dan 255: het rode lampje van 256 doet mee.' : '');
      return a >= b ? a + ' − ' + b + ' = ' + (a - b) + '. Bij aftrekken betekent het rode lampje: het past.' : a + ' − ' + b + ' komt onder nul. Het rode lampje is uit en de lampjes tellen de klok rond: ze laten ' + ((a - b) & 255) + ' zien.';
    },
    help: [
      { q: 'Hebben alle vier de blokjes stroom: draadjes van rechts plus naar j2, j13, j32 en j43, en van a8, a20, a38 en a50 naar min?', fix: 'Sluit de ontbrekende draadjes aan. Een blokje zonder stroom geeft geen antwoord.' },
      { q: 'Zijn de plus-rijen en de min-rijen verbonden bij rij 29 en 30 en bij rij 59 en 60, en lopen links de twee lange draadjes van rij 26 naar rij 36?', fix: 'Zonder deze draadjes krijgt de onderste helft van het bord misschien geen stroom. De lampjes van 16 tot en met 256 doen dan niet mee.' },
      { q: 'Loopt er een draadje van g20 naar d49?', fix: 'Over dat draadje reist de één van de eerste opteller naar de tweede. Zonder dit draadje raakt hij onderweg kwijt, en geeft 15 + 1 geen 16.' },
      { q: 'Komt het draadje Aftrekken overal: van b3 naar b6, van c3 naar g4, van i4 naar i7, van a6 naar a33, van b33 naar b36, van c33 naar g34, van i34 naar i37 en van d6 naar d19?', fix: 'Mist er één, dan wordt een deel van B niet omgekeerd of telt de opteller er geen 1 bij. Optellen klopt dan nog wel, maar aftrekken niet.' },
      voedingHulp,
    ],
    snap: 'Twee optellers achter elkaar tellen samen tot 255. Wat niet past in de eerste, reist over één draadje naar de tweede. Daar is die één 16 waard. Zo kun je een rekenmachine zo groot maken als je wilt: steeds een blokje erbij.',
    names: ['carry', 'bit', 'alu'],
    deeper: [
      { level: 1, h: 'Waarom juist 255?', p: 'Met acht lampjes maak je 256 verschillende getallen. Het kleinste is 0, dus het grootste is 255. Acht bits samen heten een byte.' },
      { level: 1, h: 'Hoe gaat dit verder?', p: 'Dit wordt het rekenhart van je grote rekenmachine. Later krijgt hij een geheugen voor het antwoord, cijfers op schermpjes en een tikker voor keer en delen. Keer is herhaald optellen, delen is herhaald aftrekken. Dat bouw je in de lessen hierna.' },
      { level: 2, h: 'Twee blokjes, één opteller', p: 'Pin 9 van de eerste 74HC283 is de carry-uitgang, pin 7 van de tweede de carry-ingang. Het draadje van g20 naar d49 verbindt ze. Pin 7 van de eerste zit aan het draadje Aftrekken, zodat hij er 1 bij telt als je aftrekt. Die 1 hoort er maar één keer bij, dus de tweede opteller krijgt hem niet.' },
      { level: 2, h: 'Het rode lampje', p: 'Het lampje van 256 hangt aan pin 9 van de tweede opteller. Bij optellen betekent het: de uitkomst is groter dan 255. Bij aftrekken is het juist aan als B in A past, en uit als de uitkomst onder nul komt. Zo kan een rekenmachine bij delen zien wanneer hij moet stoppen.' },
      { level: 2, h: 'Een lang bord', p: 'Deze les gebruikt 57 rijen. Een bord met 830 gaatjes heeft er 63. Bij sommige borden zijn de plus- en min-rijen halverwege onderbroken. De twee lange draadjes links van rij 26 naar rij 36 overbruggen die onderbreking.' },
    ],
    challenge: 'Zoek een aftreksom waarbij alle acht groene lampjes branden. Kun je uitleggen waarom?',
    coach: 'Reken eerst samen 15 + 1 uit in lampjestaal, op papier onder elkaar. Wijs daarna op het bord het draadje aan waarover de één naar de tweede opteller reist.',
    parts: [['bb', 1], ['c86', 2], ['c283', 2], ['led', 1], ['res', 1], ['wire', 1], ['pwr', 1]],
    checks: [{ same: [['@U2.9', '@U4.7'], ['@U2.7', 'a3'], ['@U3.2', 'a3'], ['@U3.5', 'a3'], ['@U3.9', 'a3'], ['@U3.12', 'a3'], ['@U4.5', 'a47'], ['@U4.3', 'a45'], ['@U4.14', 'j45'], ['@U4.12', 'j47'], ['@U3.1', 'a32'], ['@U3.4', 'a35'], ['@U3.10', 'j36'], ['@U3.13', 'j33'], ['@U3.3', '@U4.6'], ['@U3.6', '@U4.2'], ['@U3.8', '@U4.15'], ['@U3.11', '@U4.11'], ['L+', 'R+'], ['L-', 'R-']], diff: [['L+', 'L-'], ['@U4.7', 'a3']] }],
    simulate: true,
  },
  uitleg: {
    intro: {
      what: 'Je bouwt het rekenhart van een grote rekenmachine. Het is twee keer Plus en min onder elkaar, met één draadje ertussen. Samen rekenen ze met getallen tot 255 in plaats van tot 15.',
      happens: 'Je stelt A en B in met elk acht draadjes en kiest optellen of aftrekken. Bij 100 + 55 laten de lampjes 155 zien, bij 100 − 55 laten ze 45 zien. Bij 15 + 1 zie je de één naar het tweede blokje reizen.',
      plan: ['Vier blokjes op een lang bord, en stroom voor het hele bord.', 'Acht draadjes voor A en acht voor B.', 'Het draadje Aftrekken naar alle acht de poortwachters.', 'De antwoorden naar de optellers, en het draadje waarover de één doorreist.', 'Negen lampjes voor de uitkomst, en dan de voeding.'],
      learn: 'Twee optellers achter elkaar rekenen met twee keer zoveel bits, doordat de één van de eerste naar de tweede reist.',
    },
    steps: [
      ['Bovenaan zitten een blokje met poortwachters (chip 74HC86) en een opteller (74HC283), net als bij Plus en min. Lager op het bord zitten er nog eens twee voor de grote getallen. Elk paar rekent vier bits uit. Samen zijn dat er acht, en daarmee kom je tot 255 in plaats van 15.', 'Met maar twee blokjes reken je weer tot 15.'],
      ['Op een lang bord zijn de plus- en min-rijen soms halverwege onderbroken. Deze draadjes zorgen dat elke helft aan beide kanten stroom krijgt. Aan jouw bord zie je vaak niet of de rij doorloopt. Met deze draadjes werkt het altijd, welk bord je ook hebt.', 'Zonder deze draadjes krijgen de blokjes lager op het bord misschien geen stroom.'],
      ['Elk blokje krijgt eigen plus rechtsboven en eigen min linksonder. Zodra de voeding aan gaat, krijgen ze alle vier tegelijk stroom. Doet later één groep lampjes het niet, kijk dan eerst hier.', 'Een blokje zonder stroom geeft geen antwoord.'],
      ['Deze vier draadjes zijn het kleine stuk van A: 1, 2, 4 en 8. Ze gaan naar de eerste opteller. Zet je 1, 2, 4 en 8 allemaal in plus, dan is A 15. Verder komt dit kleine stuk niet: voor meer heb je de volgende vier nodig.', 'Een draadje dat loshangt maakt van A een willekeurig getal.'],
      ['Deze vier zijn het grote stuk van A: 16, 32, 64 en 128. Ze gaan naar de tweede opteller. Zet je alle acht in plus, dan is A 255. Voor 100 kies je 64, 32 en 4, want die zijn samen 100.', 'Zonder deze draadjes kun je A niet groter maken dan 15.'],
      ['Het kleine stuk van B gaat naar de poortwachters bovenaan. Die kunnen het omkeren voor aftrekken. Bij optellen verandert er niets aan B. Je merkt pas dat de poortwachters er zitten als je straks Aftrekken aanzet.', 'Een draadje dat loshangt maakt van B een willekeurig getal.'],
      ['Het grote stuk van B gaat naar de poortwachters lager op het bord. Elk bit van B heeft nu een eigen poortwachter: acht bits, acht poortwachters. Ze werken allemaal tegelijk.', 'Zonder deze draadjes kun je B niet groter maken dan 15.'],
      ['Staat Aftrekken op 0, dan geven de poortwachters B gewoon door. Staat het op 1, dan keren ze elk bit om. Een 1 wordt dan een 0, en een 0 een 1. Dat is de eerste helft van aftrekken; de tweede helft volgt over een paar stappen.', 'Mist een poortwachter dit draadje, dan wordt zijn bit van B nooit omgekeerd en klopt aftrekken niet.'],
      ['Ook het grote stuk van B moet omgekeerd worden als je aftrekt. Het lange draadje brengt het seintje daarheen. Eén draadje bedient nu alle acht poortwachters. Zo weten beide helften altijd zeker of ze moeten optellen of aftrekken.', 'Zonder dit draadje klopt aftrekken alleen bij kleine getallen.'],
      ['Deze draadjes brengen het kleine stuk van B, gewoon of omgekeerd, naar de eerste opteller. Vanaf nu heeft de eerste opteller A en B allebei binnen. Hij telt ze op zodra er stroom op staat.', 'Zonder deze draadjes weet de eerste opteller niet wat B is.'],
      ['En deze brengen het grote stuk van B naar de tweede opteller. De twee optellers doen hetzelfde werk. Alleen is alles in de tweede zestien keer zoveel waard.', 'Zonder deze draadjes weet de tweede opteller niet wat B is.'],
      ['Omkeren alleen is niet genoeg: je komt dan 1 te laag uit. Dit draadje laat de eerste opteller er 1 bij tellen zodra je aftrekt. Omkeren en 1 erbij is een vaste truc. Bijna elke computer trekt zo af, want dan is één opteller genoeg voor plus en min.', 'Zonder dit draadje geeft 100 − 55 als uitkomst 44 in plaats van 45.'],
      ['Past de uitkomst niet in de eerste opteller, dan geeft hij een één door, net als bij optellen onder elkaar. Dit draadje brengt die één naar de tweede opteller. Die één is daar 16 waard. Bij 15 + 1 laat de eerste opteller dus 0 zien, en gaat bij de tweede het lampje van 16 aan.', 'Zonder dit draadje raakt de één kwijt en rekenen de twee optellers los van elkaar.'],
      ['De lampjes (LED’s) van 1 en 2, elk met een eigen stroomrem (weerstand). Het lampje van 2 staat over de gleuf, omdat daar plaats is. Bij 1 + 1 gaat het lampje van 1 uit en dat van 2 aan. Dat is de eerste keer dat er iets doorschuift.', 'Zonder deze lampjes mis je de 1 en de 2 in de uitkomst.'],
      ['De lampjes van 4 en 8 maken het kleine stuk van de uitkomst af. Met deze vier lampjes kun je al tot 15 kijken. Probeer 9 + 5: dan branden 8, 4 en 2, samen 14.', 'Zonder deze lampjes mis je de 4 en de 8 in de uitkomst.'],
      ['De lampjes van 16 en 32 komen van de tweede opteller. Ze staan precies zo als de lampjes van 1 en 2, alleen dertig rijen lager. Probeer 20 + 20: dan branden 32 en 8, samen 40. Zo zie je beide optellers tegelijk aan het werk.', 'Zonder deze lampjes mis je de 16 en de 32 in de uitkomst.'],
      ['De lampjes van 64 en 128 maken de uitkomst af: acht lampjes, samen tot 255. Bij 100 + 100 branden 128, 64 en 8, samen 200. Even optellen dus, maar later laat je de machine zelf cijfers tonen.', 'Zonder deze lampjes mis je de 64 en de 128 in de uitkomst.'],
      ['Het rode lampje laat zien wat er niet meer in acht lampjes past. Bij aftrekken laat het zien of B in A past. Brandt het bij aftrekken, dan klopt het antwoord. Blijft het uit, dan was B groter dan A en komt er een verkeerd getal uit.', 'Zonder dit lampje zie je niet dat 200 + 100 te groot is: de groene lampjes laten dan 44 zien.'],
      VOEDING,
    ],
  },
  en: {
    title: 'Calculating up to 255', tech: 'The 8-bit adder and subtractor',
    goal: 'Build the calculating heart of your big calculator: it adds and subtracts numbers up to 255.',
    tryText: 'Set A and B with the boxes. Each number now has eight boxes, so you can go up to 255. With the Subtract wire you choose between plus and minus. Try 100 + 55 and then 100 − 55.',
    snap: 'Two adders in a row count up to 255 together. What does not fit in the first one travels over one wire to the second. There that one is worth 16. That way you can make a calculator as big as you like: just add another block.',
    challenge: 'Find a subtraction where all eight green lights are on. Can you explain why?',
    coach: 'First work out 15 + 1 together in light language, on paper in columns. Then point out the wire on the board that carries the one to the second adder.',
    intro: {
      what: 'You build the calculating heart of a big calculator. It is Plus and minus twice, one below the other, with one wire in between. Together they calculate with numbers up to 255 instead of up to 15.',
      happens: 'You set A and B with eight wires each and choose adding or subtracting. For 100 + 55 the lights show 155, for 100 − 55 they show 45. For 15 + 1 you see the one travel to the second block.',
      plan: ['Four blocks on a long board, and power for the whole board.', 'Eight wires for A and eight for B.', 'The Subtract wire to all eight gatekeepers.', 'The answers to the adders, and the wire the one travels over.', 'Nine lights for the answer, and then the power supply.'],
      learn: 'Two adders in a row calculate with twice as many bits, because the one travels from the first to the second.',
    },
    predict: { q: 'A is 15 and B is 1. You add. Which light comes on?', opts: ['Only the light of 16', 'The lights of 1 to 8', 'No light at all', "The lights for 16 and 1"], why: '15 + 1 = 16. The first adder is full and passes the one on to the second. There it is worth 16.' },
    steps: [
      ['Press in the four [[blocks|chip]], with the notches toward row 1. The two <b>74HC86</b>: leg 1 in <b>e2</b> and in <b>e32</b>. The two <b>74HC283</b>: leg 1 in <b>e13</b> and in <b>e43</b>.', 'At the top sit a block of gatekeepers (chip 74HC86) and an adder (74HC283), just like in Plus and minus. Lower on the board sit two more for the big numbers. Each pair works out four bits. Together that is eight, and that takes you to 255 instead of 15.', 'With only two blocks you calculate up to 15 again.'],
      ['This board is long, so the power has to reach everywhere. Connect the left and right <b>plus row</b> at row 30 and at row 60, and the left and right <b>minus row</b> at row 29 and at row 59. On the left, lay two long wires from row 26 to row 36: one in the plus row and one in the minus row.', 'On a long board the plus and minus rows are sometimes split halfway. These wires make sure every half gets power on both sides. You often cannot see on your board whether the row continues. With these wires it always works, whichever board you have.', 'Without these wires the blocks lower on the board may get no power.'],
      ['Power for the blocks: wires from plus on the right to <b>j2</b>, <b>j13</b>, <b>j32</b> and <b>j43</b>. Wires from <b>a8</b>, <b>a20</b>, <b>a38</b> and <b>a50</b> to minus on the left.', 'Every block gets its own plus on the top right and its own minus on the bottom left. When the power goes on, all four get current at the same time. If one group of lights fails later, check here first.', 'A block without power gives no answer.'],
      ['Number A goes straight to the adders. The first four wires: in <b>a17</b> (value 1), <b>a15</b> (2), <b>j15</b> (4) and <b>j17</b> (8). The other end in minus for 0, in plus for 1.', 'These four wires are the small part of A: 1, 2, 4 and 8. They go to the first adder. If you put 1, 2, 4 and 8 all in plus, A is 15. This small part goes no further: for more you need the next four.', 'A wire that dangles loose turns A into a random number.'],
      ['The other four wires of A go to the second adder: in <b>a47</b> (16), <b>a45</b> (32), <b>j45</b> (64) and <b>j47</b> (128).', 'These four are the big part of A: 16, 32, 64 and 128. They go to the second adder. Put all eight in plus and A is 255. For 100 you choose 64, 32 and 4, because together they make 100.', 'Without these wires A cannot be bigger than 15.'],
      ['Number B first goes past the [[gatekeepers|poort]]. The first four wires: in <b>a2</b> (1), <b>a5</b> (2), <b>j6</b> (4) and <b>j3</b> (8).', 'The small part of B goes to the gatekeepers at the top. They can flip it for subtracting. When adding, nothing changes about B. You only notice the gatekeepers are there once you switch on Subtract.', 'A wire that dangles loose turns B into a random number.'],
      ['And the other four: in <b>a32</b> (16), <b>a35</b> (32), <b>j36</b> (64) and <b>j33</b> (128).', 'The big part of B goes to the gatekeepers lower on the board. Each bit of B now has its own gatekeeper: eight bits, eight gatekeepers. They all work at the same time.', 'Without these wires B cannot be bigger than 15.'],
      ['The Subtract wire sits in <b>a3</b>: in minus is adding, in plus is subtracting. Pass it on to the four gatekeepers at the top: from <b>b3</b> to <b>b6</b>, over the block from <b>c3</b> to <b>g4</b>, and from <b>i4</b> to <b>i7</b>.', 'When Subtract is 0, the gatekeepers simply pass B on. When it is 1, they flip every bit. A 1 then becomes a 0, and a 0 becomes a 1. That is the first half of subtracting; the second half follows in a few steps.', 'If a gatekeeper misses this wire, its bit of B is never flipped and subtracting goes wrong.'],
      ['A long wire brings Subtract to the four gatekeepers lower on the board: from <b>a6</b> to <b>a33</b>. Pass it on there: from <b>b33</b> to <b>b36</b>, from <b>c33</b> to <b>g34</b> and from <b>i34</b> to <b>i37</b>.', 'The big part of B has to be flipped too when you subtract. The long wire brings the signal there. One wire now controls all eight gatekeepers. That way both halves always know whether to add or subtract.', 'Without this wire subtracting only works with small numbers.'],
      ['Bring the answers of the gatekeepers at row 2 to the adder at row 13: wires from <b>b7</b> to <b>b14</b>, from <b>c4</b> to <b>c18</b>, from <b>g8</b> to <b>g14</b> and from <b>h5</b> to <b>h18</b>.', 'These wires bring the small part of B, plain or flipped, to the first adder. From now on the first adder has both A and B. It adds them up as soon as there is power.', 'Without these wires the first adder does not know what B is.'],
      ['And those of the gatekeepers at row 32 to the adder at row 43: from <b>b37</b> to <b>b44</b>, from <b>c34</b> to <b>c48</b>, from <b>g38</b> to <b>g44</b> and from <b>h35</b> to <b>h48</b>.', 'And these bring the big part of B to the second adder. The two adders do the same work. Only, everything in the second one is worth sixteen times as much.', 'Without these wires the second adder does not know what B is.'],
      ['The secret of subtracting: a wire from <b>d6</b> to <b>d19</b>.', 'Flipping alone is not enough: you end up 1 too low. This wire makes the first adder add 1 extra as soon as you subtract. Flipping and adding 1 is a standard trick. Nearly every computer subtracts this way, because then one adder does both plus and minus.', 'Without this wire 100 − 55 gives 44 instead of 45.'],
      ['The one travels on: a wire from <b>g20</b> to <b>d49</b>.', 'If the answer does not fit in the first adder, it passes a one on, just like adding in columns. This wire brings that one to the second adder. That one is worth 16 there. So with 15 + 1 the first adder shows 0, and the light of 16 comes on at the second.', 'Without this wire the one gets lost and the two adders calculate separately.'],
      ['Light of 1: [[1k brake|r1k]] from <b>b16</b> to <b>b23</b>, light from <b>a23</b> to minus. Light of 2: brake from <b>a13</b> to <b>a10</b>, light across the gap with the long leg in <b>e10</b> and the short one in <b>f10</b>, and a wire from <b>j10</b> to minus.', 'The lights (LEDs) of 1 and 2, each with its own brake (resistor). The light of 2 sits across the gap, because there is room there. With 1 + 1 the light of 1 goes off and the light of 2 comes on. That is the first time something carries over.', 'Without these lights you miss the 1 and the 2 in the answer.'],
      ['Light of 4: brake from <b>g16</b> to <b>g23</b>, light from <b>j23</b> to minus. Light of 8: brake from <b>i19</b> to <b>i26</b>, light from <b>j26</b> to minus.', 'The lights of 4 and 8 complete the small part of the answer. With these four lights you can already read up to 15. Try 9 + 5: then 8, 4 and 2 are on, together 14.', 'Without these lights you miss the 4 and the 8 in the answer.'],
      ['Light of 16: brake from <b>b46</b> to <b>b53</b>, light from <b>a53</b> to minus. Light of 32: brake from <b>a43</b> to <b>a40</b>, light across the gap with the long leg in <b>e40</b> and the short one in <b>f40</b>, and a wire from <b>j40</b> to minus.', 'The lights of 16 and 32 come from the second adder. They sit exactly like the lights of 1 and 2, only thirty rows lower. Try 20 + 20: then 32 and 8 are on, together 40. That way you see both adders at work at the same time.', 'Without these lights you miss the 16 and the 32 in the answer.'],
      ['Light of 64: brake from <b>g46</b> to <b>g53</b>, light from <b>j53</b> to minus. Light of 128: brake from <b>i49</b> to <b>i56</b>, light from <b>j56</b> to minus.', 'The lights of 64 and 128 complete the answer: eight lights, together up to 255. With 100 + 100, 128, 64 and 8 are on, together 200. You still have to add, but later the machine will show digits itself.', 'Without these lights you miss the 64 and the 128 in the answer.'],
      ['The red light of 256: brake from <b>g50</b> to <b>g57</b>, light from <b>j57</b> to minus.', 'The red light shows what no longer fits in eight lights. When subtracting it shows whether B fits in A. If it is on when subtracting, the answer is right. If it stays off, B was bigger than A and a wrong number comes out.', 'Without this light you do not see that 200 + 100 is too big: the green lights then show 44.'],
      POWER,
    ],
    inputs: { M: ['Subtract'] },
    say: (s) => {
      const a = num(s, 'A'), b = num(s, 'B');
      if (!s.M) return a + ' + ' + b + ' = ' + (a + b) + (a + b > 255 ? '. That is more than 255: the red light of 256 joins in.' : '');
      return a >= b ? a + ' − ' + b + ' = ' + (a - b) + '. When subtracting, the red light means: it fits.' : a + ' − ' + b + ' drops below zero. The red light is off and the lights count around the clock: they show ' + ((a - b) & 255) + '.';
    },
    help: [
      ['Do all four blocks have power: wires from plus on the right to j2, j13, j32 and j43, and from a8, a20, a38 and a50 to minus?', 'Connect the missing wires. A block without power gives no answer.'],
      ['Are the plus rows and the minus rows connected at rows 29 and 30 and at rows 59 and 60, and do the two long wires on the left run from row 26 to row 36?', 'Without these wires the bottom half of the board may get no power. The lights of 16 to 256 then do not join in.'],
      ['Is there a wire from g20 to d49?', 'The one travels from the first adder to the second over that wire. Without it the one gets lost on the way, and 15 + 1 does not give 16.'],
      ['Does the Subtract wire get everywhere: from b3 to b6, from c3 to g4, from i4 to i7, from a6 to a33, from b33 to b36, from c33 to g34, from i34 to i37 and from d6 to d19?', 'If one is missing, part of B is not flipped or the adder does not add 1. Adding is then still right, but subtracting is not.'],
      HELP_POWER,
    ],
    deeper: [
      ['Why exactly 255?', 'With eight lights you make 256 different numbers. The smallest is 0, so the biggest is 255. Eight bits together are called a byte.'],
      ['What comes next?', 'This becomes the calculating heart of your big calculator. Later it gets a memory for the answer, digits on displays and a ticker for multiplying and dividing. Multiplying is adding again and again, dividing is subtracting again and again. You build that in the next lessons.'],
      ['Two blocks, one adder', 'Pin 9 of the first 74HC283 is the carry output, pin 7 of the second is the carry input. The wire from g20 to d49 connects them. Pin 7 of the first is connected to the Subtract wire, so it adds 1 when you subtract. That 1 only belongs there once, so the second adder does not get it.'],
      ['The red light', 'The light of 256 hangs on pin 9 of the second adder. When adding it means: the answer is bigger than 255. When subtracting it is on if B fits in A, and off if the answer drops below zero. That is how a calculator can tell when to stop dividing.'],
      ['A long board', 'This lesson uses 57 rows. A board with 830 holes has 63. On some boards the plus and minus rows are split halfway. The two long wires on the left from row 26 to row 36 bridge that split.'],
    ],
  },
  kern: [
    ["Twee optellers achter elkaar rekenen met acht bits: getallen tot 255.","Two adders in a row calculate with eight bits: numbers up to 255."],
    ["Wat niet in de eerste past, reist over één draadje naar de tweede.","What does not fit in the first travels over one wire to the second."],
    ["Hetzelfde rekenhart kan optellen en aftrekken.","The same arithmetic heart can add and subtract."],
  ],
});
