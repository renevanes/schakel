/**
 * Tekeningen bij uitgebreide lessen van Hoe apparaten werken. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, bit, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const tel = (x: number, y: number): string => box(x, y, 34, 60, 'part', 6) + line('M' + (x + 12) + ' ' + (y + 54) + 'h10', 'w fine');

export const UITBREIDING_APPARATEN: Record<string, Art[]> = {
  'app-de-afstandsbediening': [
    [['Eerst het adres van het apparaat, dan de knop, elk ook omgedraaid.', 'First the device address, then the button, each also flipped.'],
      tag(8, 30, 52, L('adres', 'address'), 'chip') + tag(64, 30, 52, L('omgekeerd', 'flipped'), 'code') + tag(120, 30, 52, L('knop', 'button'), 'chip') + tag(176, 30, 56, L('omgekeerd', 'flipped'), 'code') + [0, 1, 0, 1, 1, 0, 0, 1].map((b, i) => bit(30 + i * 22, 76, String(b))).join('')],
    [['Radio gaat door een kastdeur heen; licht niet.', 'Radio goes through a cabinet door; light does not.'],
      box(14, 44, 40, 32, 'part', 4) + box(110, 20, 12, 80, 'paper', 2) + wave(56, 60, 50, 6, 4) + wave(124, 60, 50, 6, 4) + box(180, 40, 50, 40, 'chip', 4) + tx(205, 64, 'tv', 'mid tiny chiptx')],
  ],
  'app-de-magnetron': [
    [['De golf is twaalf centimeter lang en past niet door de gaatjes.', 'The wave is twelve centimetres long and does not fit through the holes.'],
      box(120, 14, 14, 92, 'part', 2) + Array.from({ length: 8 }, (_, i) => dot(127, 22 + i * 11, 'paper', 2)).join('') + wave(14, 60, 100, 18, 1) + line('M14 96H114', 'w fine') + tx(64, 110, '12 cm', 'mid tiny') + arrow(140, 40, 220, 40) + tx(180, 32, L('licht', 'light'), 'mid tiny')],
    [['Een lage stand zet de buis steeds even aan en uit.', 'A low setting keeps switching the tube on and off.'],
      line('M14 90H226', 'w') + [14, 74, 134, 194].map((x) => line('M' + x + ' 90V40H' + (x + 24) + 'V90', 'sig')).join('') + tx(120, 28, L('aan · uit · aan · uit', 'on · off · on · off'), 'mid tiny')],
  ],
  'app-de-wasmachine': [
    [['De motor voelt hoe zwaar de trommel draait.', 'The motor feels how heavy the drum turns.'],
      '<circle cx="70" cy="60" r="40" class="part"/>' + '<circle cx="70" cy="60" r="26" class="paper"/>' + arrow(116, 60, 150, 60) + tag(152, 49, 80, L('zwaar', 'heavy'), 'chip')],
    [['Tien liter water opwarmen: zestig graden kost drie keer zoveel als dertig.', 'Heating ten litres of water: sixty degrees costs three times as much as thirty.'],
      bars([['60 °C', 100, L('0,52 kWh', '0.52 kWh'), 'hot'], ['30 °C', 34, L('0,17 kWh', '0.17 kWh'), 'soft']], 30, 36)],
  ],
  'app-inductiekoken': [
    [['De bodem van de pan trilt een beetje mee: dat hoor je.', 'The base of the pan vibrates a little: you hear that.'],
      box(40, 40, 160, 22, 'part', 3) + box(30, 66, 180, 10, 'chip', 2) + wave(60, 26, 120, 4, 6) + line('M24 90H216', 'w') + tx(120, 106, L('spoel', 'coil'), 'mid tiny')],
    [['Een pan dempt het stootje snel; een lege plaat laat het lang nagalmen.', 'A pan damps the pulse quickly; an empty hob lets it ring on.'],
      wave(14, 40, 100, 18, 3) + line('M14 40H114', 'w fine') + wave(130, 40, 40, 18, 1) + line('M170 40H226', 'sig') + tx(64, 84, L('leeg', 'empty'), 'mid tiny') + tx(180, 84, 'pan', 'mid tiny')],
  ],
  'app-koelkast-en-warmtepomp': [
    [['Eén deel stroom pompt drie tot vier delen warmte naar binnen.', 'One part electricity pumps three to four parts heat inside.'],
      bars([[L('kachel', 'heater'), 30, '1 → 1', 'soft'], [L('warmtepomp', 'heat pump'), 110, L('1 → 3,5', '1 → 3.5')]], 30, 36)],
    [['Van stoffen die de ozonlaag aantasten naar propaan.', 'From substances that harm the ozone layer to propane.'],
      tag(10, 49, 60, 'R12', 'code') + arrow(72, 60, 88, 60) + tag(90, 49, 60, 'R134a', 'code') + arrow(152, 60, 168, 60) + tag(170, 49, 60, 'R290', 'chip') + tx(40, 94, '1930', 'mid tiny') + tx(120, 94, '1990', 'mid tiny') + tx(200, 94, L('nu', 'now'), 'mid tiny')],
  ],
  'app-de-verbrandingsmotor': [
    [['Hard samenknijpen maakt de lucht zo heet dat de diesel vanzelf brandt.', 'Hard squeezing makes the air so hot the diesel burns by itself.'],
      box(80, 14, 80, 92, 'part', 4) + box(84, 70, 72, 32, 'chip', 2) + box(84, 18, 72, 50, 'paper', 2) + dot(120, 40, 'hot', 9) + line('M120 6V18', 'sig') + tx(200, 64, '20 : 1', 'mid tiny')],
    [['Uitlaatgas draait een rad; aan dezelfde as pompt een rad lucht naar binnen.', 'Exhaust gas spins a wheel; on the same shaft a wheel pumps air in.'],
      '<circle cx="70" cy="60" r="26" class="part"/>' + '<circle cx="170" cy="60" r="26" class="part"/>' + line('M96 60H144', 'w') + dot(70, 60, 'hot', 6) + dot(170, 60, 'on', 6) + tx(70, 104, L('uitlaat', 'exhaust'), 'mid tiny') + tx(170, 104, L('verse lucht', 'fresh air'), 'mid tiny')],
  ],
  'app-een-netwerk-in-je-auto': [
    [['Een bericht met een handtekening; zonder wordt het genegeerd.', 'A message with a signature; without one it is ignored.'],
      line('M10 90H230', 'w thick') + tag(20, 30, 90, L('rem + teken', 'brake + sign'), 'chip') + tag(130, 30, 90, L('rem', 'brake'), 'code') + line('M65 52V90M175 52V90', 'sig') + line('M168 62l14 14M182 62l-14 14', 'sig hot')],
    [['Per hoek een kastje, en een paar centrale computers.', 'A box in each corner, and a few central computers.'],
      box(60, 14, 120, 92, 'part', 30) + [[66, 20], [150, 20], [66, 82], [150, 82]].map(([x, y]) => line('M' + (x + 12) + ' ' + (y + 9) + 'L120 60', 'sig')).join('') + [[66, 20], [150, 20], [66, 82], [150, 82]].map(([x, y]) => box(x, y, 24, 18, 'paper', 3)).join('') + box(100, 46, 40, 28, 'chip', 4)],
  ],
  'app-gordel-en-airbag': [
    [['Eerst strak trekken, daarna gecontroleerd meegeven.', 'First pull tight, then give way in a controlled way.'],
      bars([[L('strak', 'tight'), 50, '10 ms'], [L('meegeven', 'give'), 110, L('daarna', 'then'), 'soft']], 30, 36)],
    [['Een pop vol meters in een testbotsing.', 'A dummy full of meters in a crash test.'],
      box(14, 40, 120, 50, 'part', 8) + box(140, 24, 20, 80, 'chip', 2) + '<circle cx="80" cy="34" r="10" class="paper"/>' + line('M80 44V70M80 52L64 62M80 70L66 86M80 70L94 86', 'w') + dot(80, 34, 'hot', 3) + dot(80, 56, 'hot', 3) + tx(196, 64, L('5 sterren', '5 stars'), 'mid tiny')],
  ],
  'app-radar-en-cameras-in-de-auto': [
    [['Komt de auto dichterbij, dan klinkt de echo iets hoger.', 'If the car comes closer, the echo sounds slightly higher.'],
      box(14, 44, 50, 32, 'part', 4) + wave(66, 52, 100, 6, 5) + wave(166, 70, -100, 6, 8, 'sig hot') + box(176, 44, 50, 32, 'chip', 4)],
    [['Lidar maakt een kaart van miljoenen puntjes.', 'Lidar makes a map of millions of dots.'],
      box(14, 46, 30, 28, 'chip', 4) + Array.from({ length: 40 }, (_, i) => dot(70 + (i % 10) * 16, 24 + Math.floor(i / 10) * 20 + ((i * 7) % 5), (i % 10 > 5 && i > 15) ? 'hot' : 'on', 2)).join('')],
  ],
  'app-remmen-en-abs': [
    [['Bij loslaten wordt de motor een dynamo en laadt hij de accu.', 'When you let go the motor becomes a dynamo and charges the battery.'],
      '<circle cx="50" cy="60" r="28" class="part"/>' + arrow(80, 60, 120, 60) + box(122, 44, 40, 32, 'chip', 4) + tx(142, 64, 'M', 'mid small chiptx') + arrow(164, 60, 186, 60) + box(188, 40, 40, 40, 'part', 4) + line('M200 52h16M208 46v12', 'w')],
    [['Op grind kan een blokkerend wiel korter remmen, maar dan stuur je niet.', 'On gravel a locked wheel can stop shorter, but then you cannot steer.'],
      bars([[L('asfalt + ABS', 'asphalt + ABS'), 60, L('kort', 'short')], [L('grind + ABS', 'gravel + ABS'), 110, L('langer', 'longer'), 'soft'], [L('grind blok', 'gravel locked'), 80, L('stuurt niet', 'no steering'), 'hot']], 14, 32)],
  ],
  'app-alles-in-je-zak': [
    [['Tussen twintig en tachtig procent slijt de batterij het minst.', 'Between twenty and eighty percent the battery wears least.'],
      box(30, 40, 170, 40, 'part', 6) + box(200, 52, 8, 16, 'part', 2) + box(64, 44, 102, 32, 'chip', 3) + tx(64, 98, '20 %', 'mid tiny') + tx(166, 98, '80 %', 'mid tiny')],
    [['Je vinger trekt lading weg op één kruispunt van het rooster.', 'Your finger draws charge away at one crossing of the grid.'],
      Array.from({ length: 6 }, (_, i) => line('M' + (40 + i * 32) + ' 14V106', 'w fine') + line('M30 ' + (20 + i * 16) + 'H210', 'w fine')).join('') + dot(136, 68, 'hot', 9)],
  ],
  'app-betalen-met-pas-en-telefoon': [
    [['Na een paar kleine betalingen vraagt de pas weer je pincode.', 'After a few small payments the card asks for your PIN again.'],
      [10, 52, 94, 136].map((x) => tag(x, 49, 38, '€')).join('') + tag(178, 49, 54, 'pin', 'chip')],
    [['Twee helpers geven de berichten van je pas door naar een kassa verderop.', 'Two helpers pass your card’s messages on to a till further away.'],
      box(10, 44, 40, 30, 'paper', 4) + tel(60, 30) + line('M96 60H150', 'sig hot') + tel(152, 30) + box(198, 44, 34, 30, 'part', 4)],
  ],
  'app-een-videogesprek': [
    [['Wat de luidspreker afspeelt, wordt weer uit het microfoongeluid gehaald.', 'What the speaker plays is removed again from the microphone sound.'],
      box(14, 30, 40, 60, 'part', 4) + wave(56, 50, 70, 8, 3) + wave(56, 74, 70, 8, 3, 'sig hot') + line('M86 64l10 20M96 64l-10 20', 'sig hot') + box(140, 40, 90, 40, 'chip', 4) + tx(185, 64, L('alleen jij', 'only you'), 'mid tiny chiptx')],
    [['Elk toestel stuurt één keer naar de server, die verdeelt.', 'Each device sends once to the server, which spreads it.'],
      Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; const x = 120 + Math.round(Math.cos(a) * 90); const y = 60 + Math.round(Math.sin(a) * 44); return line('M120 60L' + x + ' ' + y, 'sig') + dot(x, y, 'on', 6); }).join('') + box(100, 44, 40, 32, 'chip', 4)],
  ],
  'app-van-foto-tot-galerij': [
    [['In het bestand staat ook waar de foto gemaakt is.', 'The file also holds where the photo was taken.'],
      box(14, 20, 100, 80, 'paper', 4) + line('M24 84l26 -30 20 20 14 -12 20 22', 'w') + arrow(116, 60, 140, 60) + tag(142, 26, 90, '12:04', 'code') + tag(142, 52, 90, L('telefoon', 'phone'), 'code') + tag(142, 78, 90, 'GPS', 'chip') + dot(222, 89, 'hot', 4)],
    [['Alles verder weg dan het gezicht wordt wazig gemaakt.', 'Everything further away than the face is blurred.'],
      box(14, 14, 212, 92, 'paper', 4) + Array.from({ length: 6 }, (_, i) => '<circle cx="' + (30 + i * 36) + '" cy="30" r="9" class="part"/>').join('') + '<circle cx="120" cy="66" r="14" class="part"/>' + line('M94 106q26 -28 52 0', 'w')],
  ],
  'app-de-mri-scanner': [
    [['Spoelen die snel schakelen worden in het sterke veld heen en weer geduwd.', 'Coils that switch fast are pushed back and forth in the strong field.'],
      '<ellipse cx="120" cy="60" rx="90" ry="44" class="part"/>' + '<ellipse cx="120" cy="60" rx="50" ry="24" class="paper"/>' + wave(20, 14, 60, 6, 4, 'sig hot') + wave(160, 14, 60, 6, 4, 'sig hot')],
    [['De magneet ligt in een bad van vloeibaar helium.', 'The magnet lies in a bath of liquid helium.'],
      box(30, 20, 180, 80, 'code', 10) + box(50, 36, 140, 48, 'part', 24) + tx(120, 64, '−269 °C', 'mid small') + tx(120, 112, L('vloeibaar helium', 'liquid helium'), 'mid tiny')],
  ],
  'app-een-echo': [
    [['Bloed naar de kop toe kleurt anders dan bloed dat wegstroomt.', 'Blood towards the probe is coloured differently from blood flowing away.'],
      box(100, 8, 40, 20, 'chip', 4) + line('M10 60H230M10 90H230', 'w') + arrow(40, 75, 100, 75, 'sig hot') + arrow(200, 75, 140, 75, 'sig')],
    [['Zonder gel kaatst het geluid terug op een dun laagje lucht.', 'Without gel the sound bounces back off a thin layer of air.'],
      box(40, 14, 60, 30, 'chip', 4) + box(140, 14, 60, 30, 'chip', 4) + line('M10 56H110', 'w') + line('M130 56H230', 'w') + box(130, 46, 80, 10, 'paper', 2) + arrow(70, 46, 70, 100) + arrow(170, 46, 170, 64) + arrow(176, 64, 176, 30, 'sig hot') + tx(70, 114, 'gel', 'mid tiny') + tx(170, 114, L('lucht', 'air'), 'mid tiny')],
  ],
  'app-een-rontgenfoto': [
    [['Met contrastvloeistof lichten de bloedvaten wit op.', 'With contrast liquid the blood vessels light up white.'],
      box(20, 14, 200, 92, 'part', 4) + line('M120 20V60M120 60L80 100M120 60L160 100M100 80L80 70M140 80L170 64', 'sig')],
    [['Hoeveel straling, vergeleken met de natuur.', 'How much radiation, compared with nature.'],
      bars([[L('arm', 'arm'), 6, L('uren', 'hours'), 'soft'], [L('longen', 'lungs'), 20, L('dagen', 'days')], [L('vliegreis', 'flight'), 30, L('dagen', 'days')], [L('CT buik', 'CT belly'), 120, L('jaren', 'years'), 'hot']], 8, 27)],
  ],
  'app-het-gehoorapparaat': [
    [['Geluid lekt terug naar de microfoon en wordt steeds harder.', 'Sound leaks back to the microphone and gets louder and louder.'],
      box(30, 40, 60, 40, 'chip', 6) + box(150, 40, 60, 40, 'part', 6) + arrow(92, 52, 148, 52) + line('M180 82q0 30 -60 30t-60 -30', 'sig hot') + tx(60, 34, 'mic', 'mid tiny') + tx(180, 34, L('luidspreker', 'speaker'), 'mid tiny')],
    [['Elke toonhoogte gaat naar een eigen elektrode in het slakkenhuis.', 'Each pitch goes to its own electrode in the cochlea.'],
      line('M120 60m-6 0a6 6 0 1 1 12 0a14 14 0 1 1 -28 0a24 24 0 1 1 48 0a34 34 0 1 1 -68 0', 'w') + [[126, 60], [106, 60], [144, 60], [86, 60], [164, 60]].map(([x, y], i) => dot(x, y, i % 2 ? 'hot' : 'on', 4)).join('')],
  ],
  'app-je-hartslag-meten': [
    [['Het horloge haalt het ritme van je passen uit het lichtsignaal.', 'The watch removes the rhythm of your steps from the light signal.'],
      wave(14, 30, 210, 10, 7, 'sig') + wave(14, 60, 210, 6, 3, 'sig hot') + arrow(120, 72, 120, 88) + wave(14, 100, 210, 8, 7, 'w')],
    [['Rood en onzichtbaar licht door je vinger.', 'Red and invisible light through your finger.'],
      box(60, 20, 120, 80, 'part', 30) + box(100, 8, 40, 14, 'chip', 3) + box(100, 98, 40, 14, 'chip', 3) + line('M112 22V98', 'sig hot') + line('M128 22V98', 'sig') + tx(206, 64, '98 %', 'mid small')],
  ],
  'app-beeld-kleiner-maken': [
    [['Grote blokken voor een egale lucht, kleine voor details.', 'Big blocks for an even sky, small ones for detail.'],
      box(20, 14, 200, 92, 'paper', 2) + line('M120 14V106M20 60H220M170 60V106M120 83H220M145 60V83', 'w fine') + dot(182, 94, 'on', 4) + dot(132, 70, 'on', 3)],
    [['Steeds opnieuw opslaan maakt de foto steeds vager.', 'Saving again and again makes the photo blurrier each time.'],
      bars([['1 ×', 120, L('scherp', 'sharp')], ['10 ×', 70, L('vlekjes', 'smudges'), 'soft'], ['50 ×', 30, L('blokjes', 'blocks'), 'hot']], 20, 32)],
  ],
  'app-beweging-uit-beeldjes': [
    [['De tv tekent een beeldje halverwege twee echte.', 'The TV draws a frame halfway between two real ones.'],
      box(10, 30, 60, 60, 'part', 3) + box(90, 30, 60, 60, 'code', 3) + box(170, 30, 60, 60, 'part', 3) + dot(26, 60, 'on', 8) + dot(120, 60, 'hot', 8) + dot(214, 60, 'on', 8)],
    [['Een scheur: boven het oude beeldje, onder het nieuwe.', 'A tear: the old frame on top, the new one below.'],
      box(40, 14, 160, 92, 'part', 4) + box(60, 24, 40, 30, 'chip', 3) + box(90, 62, 40, 30, 'chip', 3) + line('M40 58H200', 'sig hot')],
  ],
  'app-een-camera-van-binnen': [
    [['Rij voor rij uitlezen maakt snelle wieken krom.', 'Reading row by row makes fast blades bend.'],
      Array.from({ length: 8 }, (_, i) => line('M20 ' + (16 + i * 12) + 'H220', 'w fine')).join('') + line('M120 60q30 -20 40 -46M120 60q-30 20 -40 46', 'w thick') + dot(120, 60, 'hot', 5)],
    [['Magneten schuiven de lens tegen je bewegende hand in.', 'Magnets push the lens against your moving hand.'],
      box(40, 30, 160, 60, 'part', 6) + '<ellipse cx="120" cy="60" rx="22" ry="22" class="paper"/>' + box(48, 46, 20, 28, 'chip', 3) + box(172, 46, 20, 28, 'chip', 3) + arrow(78, 60, 94, 60) + arrow(162, 60, 146, 60)],
  ],
  'app-hoe-je-oog-ziet': [
    [['Bij één afstand valt de stip op je blinde vlek en verdwijnt hij.', 'At one distance the dot falls on your blind spot and disappears.'],
      box(20, 30, 200, 60, 'paper', 4) + line('M60 52v16M52 60h16', 'w') + dot(170, 60, 'part', 7) + line('M160 50l20 20M180 50l-20 20', 'sig hot')],
    [['Rood en groen lijken meer op elkaar; vormen helpen.', 'Red and green look more alike; shapes help.'],
      dot(50, 40, 'hot', 14) + dot(100, 40, 'on', 14) + box(140, 26, 28, 28, 'chip', 3) + '<circle cx="204" cy="40" r="14" class="part"/>' + tx(75, 90, L('alleen kleur', 'colour only'), 'mid tiny') + tx(186, 90, L('kleur en vorm', 'colour and shape'), 'mid tiny')],
  ],
  'app-kleur-uit-rgb': [
    [['Op kleine plekken veel feller dan het gewone wit.', 'In small spots much brighter than ordinary white.'],
      bars([[L('wit', 'white'), 50, '300 nits', 'soft'], [L('glinstering', 'sparkle'), 120, '1000+', 'hot']], 30, 36)],
    [['Drie lampjes spannen een driehoek; diep groen valt erbuiten.', 'Three lamps span a triangle; deep green falls outside it.'],
      line('M60 100Q50 10 110 10Q200 40 200 100Z', 'w') + line('M80 92L112 30L176 92Z', 'sig') + dot(96, 24, 'hot', 5)],
  ],
  'app-pixels-en-scherpte': [
    [['Alleen de streepjes het dichtst bij de rand gaan aan.', 'Only the stripes nearest the edge switch on.'],
      Array.from({ length: 9 }, (_, i) => box(30 + i * 20, 30, 18, 60, i < 4 ? 'chip' : i === 4 ? 'code' : 'paper', 2)).join('') + line('M118 20V100', 'sig hot')],
    [['Een AI-model tekent er details bij: geraden, niet gemeten.', 'An AI model draws in details: guessed, not measured.'],
      Array.from({ length: 16 }, (_, i) => box(14 + (i % 4) * 20, 24 + Math.floor(i / 4) * 20, 18, 18, i % 3 ? 'paper' : 'part', 1)).join('') + arrow(100, 60, 130, 60) + box(140, 16, 88, 88, 'paper', 4) + line('M150 90q20 -60 40 -20t30 -40', 'w')],
  ],
  'app-echo-sonar-en-radar': [
    [['Hoe dichter bij de mug, hoe sneller de roepjes.', 'The closer to the mosquito, the faster the calls.'],
      line('M20 60h20M60 60h20M96 60h14M124 60h10M146 60h6M162 60h4M174 60h3M184 60h2', 'sig') + dot(210, 60, 'hot', 5) + tx(120, 92, L('steeds sneller', 'faster and faster'), 'mid tiny')],
    [['Uit veel echo’s langs de vliegbaan rekent een computer een scherp beeld.', 'From many echoes along the flight path a computer calculates a sharp picture.'],
      line('M20 20H220', 'sig') + [40, 80, 120, 160, 200].map((x) => box(x - 8, 14, 16, 12, 'chip', 2) + line('M' + x + ' 26L120 96', 'w fine')).join('') + box(96, 90, 48, 20, 'paper', 3)],
  ],
  'app-gps-en-satellieten': [
    [['Snel vliegen: klok achter. Zwakkere zwaartekracht: klok voor.', 'Flying fast: clock slow. Weaker gravity: clock fast.'],
      bars([[L('snelheid', 'speed'), 20, '−7 µs'], [L('hoogte', 'height'), 120, '+45 µs', 'hot'], [L('samen', 'total'), 100, '+38 µs', 'soft']], 18, 32)],
    [['Satellieten van vier systemen tegelijk in zicht.', 'Satellites of four systems in view at once.'],
      '<path d="M10 104Q120 -20 230 104" class="w"/>' + [[40, 70, 'on'], [70, 42, 'hot'], [100, 30, 'on'], [130, 28, 'hot'], [160, 36, 'on'], [190, 56, 'hot'], [210, 80, 'on']].map(([x, y, c]) => dot(x as number, y as number, c as string, 5)).join('') + tel(103, 54)],
  ],
  'app-kompas-en-bewegingsmeter': [
    [['Een acht door de lucht om het kompas bij te stellen.', 'A figure of eight through the air to adjust the compass.'],
      line('M60 60c0 -40 60 -40 60 0s60 40 60 0s-60 -40 -60 0s-60 40 -60 0', 'sig') + tel(103, 30)],
    [['Elke stap een piekje, in een gelijkmatig ritme.', 'Each step a little peak, in an even rhythm.'],
      line('M10 80h20l6 -40l6 40h26l6 -40l6 40h26l6 -40l6 40h26l6 -40l6 40h26l6 -40l6 40h16', 'sig') + [36, 80, 124, 168, 212].map((x) => dot(x, 34, 'hot', 4)).join('')],
  ],
  'app-afstemmen': [
    [['Weinig verlies: een smalle, scherpe piek. Veel verlies: breed.', 'Little loss: a narrow, sharp peak. Much loss: wide.'],
      line('M14 100C90 100 110 20 120 20S150 100 226 100', 'sig') + line('M14 100C60 96 90 60 120 60S180 96 226 100', 'w') + tx(120, 14, L('scherp', 'sharp'), 'mid tiny')],
    [['Een trillertje wordt steeds vergeleken met een kwartskristal.', 'An oscillator is constantly compared with a quartz crystal.'],
      tag(10, 49, 60, L('kwarts', 'quartz'), 'chip') + arrow(72, 60, 100, 60) + box(102, 44, 46, 32, 'part', 4) + tx(125, 64, '=?', 'mid small') + arrow(150, 60, 178, 60) + tag(180, 49, 52, 'VCO', 'code') + line('M206 72V100H125V78', 'sig')],
  ],
  'app-am-en-fm': [
    [['Links plus rechts voor iedereen, het verschil hoger in het bandje.', 'Left plus right for everyone, the difference higher in the band.'],
      box(14, 50, 60, 40, 'chip', 3) + tx(44, 74, 'L+R', 'mid tiny chiptx') + line('M100 90V44', 'sig hot') + tx(100, 38, '19', 'mid tiny') + box(124, 50, 100, 40, 'code', 3) + tx(174, 74, 'L−R', 'mid tiny codetx') + line('M10 92H230', 'w')],
    [['Naam van de zender en het liedje reizen mee als langzame bits.', 'Station name and song travel along as slow bits.'],
      box(30, 30, 180, 60, 'code', 6) + tx(120, 56, 'RADIO 2', 'mid small codetx') + tx(120, 76, L('nu: het liedje', 'now: the song'), 'mid tiny codetx')],
  ],
  'app-de-ontvanger': [
    [['Elke zender wordt omgezet naar dezelfde vaste frequentie.', 'Every station is converted to the same fixed frequency.'],
      [20, 46, 72].map((y, i) => tag(8, y, 56, ['88,0', '96,8', '104,4'][i]) + arrow(66, y + 11, 104, 60)).join('') + box(106, 42, 36, 36, 'part', 18) + tx(124, 64, '×', 'mid small') + arrow(144, 60, 168, 60) + tag(170, 49, 62, '10,7', 'chip')],
    [['Een stickje meet de golf als getallen; software doet de rest.', 'A stick measures the wave as numbers; software does the rest.'],
      box(10, 46, 60, 28, 'chip', 6) + arrow(72, 60, 100, 60) + box(102, 20, 126, 80, 'code', 4) + tx(165, 44, 'FM', 'mid tiny codetx') + tx(165, 62, L('vliegtuigen', 'aircraft'), 'mid tiny codetx') + tx(165, 80, L('weerbeelden', 'weather'), 'mid tiny codetx')],
  ],
  'app-digitale-radio': [
    [['Na het husselen raakt een storing maar losse bitjes.', 'After shuffling a disturbance only hits loose bits.'],
      Array.from({ length: 10 }, (_, i) => bit(14 + i * 21, 24, i > 2 && i < 7 ? 'x' : '1', i > 2 && i < 7 ? 'code' : 'part')).join('') + Array.from({ length: 10 }, (_, i) => bit(14 + i * 21, 76, i % 3 === 1 ? 'x' : '1', i % 3 === 1 ? 'code' : 'part')).join('')],
    [['Hoe later het geluid aankomt, per soort radio.', 'How late the sound arrives, per kind of radio.'],
      bars([['FM', 4, L('direct', 'instant'), 'soft'], ['DAB+', 40, '2-4 s'], ['internet', 110, '10+ s', 'hot']], 20, 32)],
  ],
  'app-golven-zonder-lucht': [
    [['Radiogolven hebben veel minder energie dan röntgenstraling.', 'Radio waves have much less energy than X-rays.'],
      bars([['radio', 6, L('warm', 'warmth'), 'soft'], [L('licht', 'light'), 40, L('zien', 'seeing')], [L('röntgen', 'X-ray'), 120, L('cellen', 'cells'), 'hot']], 20, 32)],
    [['Duizenden kleine antennes luisteren samen als één groot oor.', 'Thousands of small antennas listen together like one big ear.'],
      Array.from({ length: 24 }, (_, i) => line('M' + (20 + (i % 12) * 18) + ' ' + (70 + Math.floor(i / 12) * 30) + 'l6 -12l6 12', 'w')).join('') + wave(40, 24, 160, 6, 6)],
  ],
  'app-wifi-bluetooth-en-5g': [
    [['Meerdere antennes richten een bundel naar jouw telefoon.', 'Several antennas aim a beam at your phone.'],
      [30, 46, 62, 78, 94].map((y) => line('M14 ' + y + 'h14', 'w')).join('') + line('M30 46L170 56L30 78', 'sig') + tel(180, 30)],
    [['Elke tik een ander kanaal, in een geheime volgorde.', 'Each tick a different channel, in a secret order.'],
      [70, 30, 90, 50, 20, 80, 40, 100, 60].map((y, i) => box(14 + i * 24, y, 18, 10, i === 4 ? 'code' : 'chip', 2)).join('') + line('M10 112H230', 'w')],
  ],
  'app-zender-en-draaggolf': [
    [['Elke strook een eigen doel; een paar strookjes zijn vrij.', 'Each strip its own purpose; a few strips are free.'],
      [[10, 40, 'part', 'FM'], [52, 34, 'code', L('politie', 'police')], [88, 50, 'part', L('telefoon', 'phone')], [140, 34, 'chip', L('vrij', 'free')], [176, 54, 'part', L('vliegveld', 'airport')]].map(([x, w, c, t]) => box(x as number, 40, (w as number) - 2, 40, c as string, 2) + tx((x as number) + (w as number) / 2 - 1, 94, t as string, 'mid tiny')).join('')],
    [['De aarde is rond: achter de horizon gaat het signaal over je heen.', 'The earth is round: beyond the horizon the signal passes over you.'],
      '<path d="M0 120Q120 60 240 120" class="w"/>' + line('M40 92V40', 'w thick') + line('M40 40L230 30', 'sig') + dot(190, 80, 'hot', 5)],
  ],
  'app-een-toon-maken': [
    [['Vijftien keer halveren: van 32 768 naar één tik per seconde.', 'Halving fifteen times: from 32,768 to one tick per second.'],
      tag(10, 49, 70, '32 768', 'chip') + arrow(82, 60, 112, 60) + tx(140, 64, '÷ 2 ×15', 'mid tiny') + arrow(168, 60, 186, 60) + tag(188, 49, 44, '1', 'code')],
    [['Twee blokgolven, een driehoek en ruis maken alle muziek.', 'Two square waves, a triangle and noise make all the music.'],
      line('M14 24h20v-12h20v12h20v-12h20v12h20v-12h20v12h20v-12h20v12h20', 'sig') + line('M14 50h10v-12h10v12h10v-12h10v12h10v-12h10v12h10v-12h10v12h10', 'sig') + line('M14 84l20 -14l20 14l20 -14l20 14l20 -14l20 14', 'w') + line('M14 108l6 -6l4 8l6 -10l4 6l6 -4l4 8l6 -6l4 4l6 -8l4 6', 'w fine')],
  ],
  'app-hoog-en-laag': [
    [['De hoogste tonen verdwijnen het eerst.', 'The highest tones disappear first.'],
      bars([['8 kHz', 100, L('hoor je', 'heard')], ['14 kHz', 70, L('zwakker', 'weaker'), 'soft'], ['18 kHz', 20, L('weg', 'gone'), 'hot']], 20, 32)],
    [['Drie decibel harder: maar half zo lang.', 'Three decibels louder: only half as long.'],
      bars([['85 dB', 120, L('8 u', '8 h')], ['91 dB', 30, L('2 u', '2 h'), 'soft'], ['100 dB', 6, '15 min', 'hot']], 20, 32)],
  ],
  'app-je-oor': [
    [['Een klein spiertje zet de botjes vast bij hard geluid.', 'A tiny muscle locks the bones with loud sound.'],
      line('M20 60h40', 'sig hot') + box(60, 40, 10, 40, 'part', 3) + line('M70 60l30 -10l30 14l30 -6', 'w thick') + line('M120 30l10 30', 'sig') + dot(120, 28, 'hot', 4) + '<circle cx="190" cy="60" r="20" class="part"/>'],
    [['Een piep van binnenuit, ook als het stil is.', 'A beep from inside, even when it is quiet.'],
      '<path d="M100 40c-30 0-36 50 0 50c10 0 10-14 0-20" class="w"/>' + wave(130, 60, 90, 6, 8, 'sig hot')],
  ],
  'app-klankkleur': [
    [['Een klankbeeld: tijd naar rechts, toonhoogte omhoog.', 'A spectrogram: time to the right, pitch upwards.'],
      box(14, 14, 212, 92, 'code', 4) + [88, 70, 52, 34].map((y, i) => line('M24 ' + y + 'C70 ' + (y - 6) + ' 110 ' + (y + 6) + ' 150 ' + y, 'sig')).join('') + line('M190 22V100', 'sig hot')],
    [['De toon schuift naar de goede noot.', 'The tone is pushed to the right note.'],
      line('M14 30H226M14 60H226M14 90H226', 'w fine') + line('M20 70q30 -14 60 -6t60 -4', 'sig hot') + line('M150 60H226', 'sig') + arrow(140, 62, 150, 60)],
  ],
  'app-luidspreker-en-microfoon': [
    [['Zonder kast loopt de lucht om het vliesje heen.', 'Without a cabinet the air flows round the membrane.'],
      box(40, 30, 10, 60, 'chip', 2) + line('M60 50q40 -40 0 -40t-30 20M60 70q40 40 0 40t-30 -20', 'sig hot') + box(140, 24, 90, 72, 'part', 4) + box(146, 30, 10, 60, 'chip', 2) + dot(210, 84, 'paper', 6)],
    [['Een spiegelbeeld van het gebrom dooft het uit.', 'A mirror image of the drone cancels it.'],
      wave(14, 30, 210, 12, 5, 'sig') + wave(14, 60, 210, -12, 5, 'sig hot') + line('M14 96H224', 'w')],
  ],
  'app-versterker': [
    [['Een lus door twee aardingen laat het stopcontact meebrommen.', 'A loop through two earths makes the socket hum along.'],
      box(14, 30, 60, 40, 'part', 4) + box(166, 30, 60, 40, 'part', 4) + line('M74 50H166', 'sig') + line('M44 70V100H196V70', 'sig hot') + wave(90, 86, 60, 4, 3, 'sig hot')],
    [['Een buis rondt de toppen af; een transistor knipt ze scherp.', 'A valve rounds the peaks off; a transistor clips them sharply.'],
      line('M14 60q15 -40 30 -40t30 40t30 40t30 -40', 'sig') + line('M130 60l12 -30h18l12 30l12 30h18l12 -30', 'sig hot') + tx(60, 110, L('buis', 'valve'), 'mid tiny') + tx(180, 110, 'transistor', 'mid tiny')],
  ],
  'app-wat-geluid-is': [
    [['In water gaat geluid ruim vier keer zo snel.', 'In water sound travels over four times as fast.'],
      bars([[L('lucht', 'air'), 28, '343 m/s', 'soft'], ['water', 100, '1500 m/s']], 30, 36)],
    [['Sneller dan het eigen geluid: de golven stapelen tot een kegel.', 'Faster than its own sound: the waves pile up into a cone.'],
      [[56, 44], [96, 30], [136, 16], [176, 4]].map(([x, r]) => '<circle cx="' + x + '" cy="60" r="' + r + '" class="part"/>').join('') + line('M190 60L14 18M190 60L14 102', 'sig hot') + dot(190, 60, 'hot', 5)],
  ],
  'app-beeld-over-een-draad': [
    [['Kastje en tv bewijzen eerst dat ze erkend zijn; daarna gaat het beeld versleuteld.', 'Box and TV first prove they are approved; then the picture travels encrypted.'],
      box(10, 40, 60, 40, 'part', 4) + box(170, 30, 60, 60, 'part', 4) + tag(80, 24, 80, L('bewijs?', 'proof?'), 'code') + line('M70 60H170', 'sig') + tag(84, 70, 72, '••••', 'chip')],
    [['Eén stekker: stroom, bestanden en beeld door dezelfde kabel.', 'One plug: power, files and picture through the same cable.'],
      box(10, 46, 40, 28, 'chip', 12) + line('M50 52H120M50 60H120M50 68H120', 'sig') + tag(124, 14, 100, L('stroom', 'power'), 'code') + tag(124, 49, 100, L('bestanden', 'files')) + tag(124, 84, 100, L('beeld', 'picture'), 'chip')],
  ],
  'app-het-aanraakscherm': [
    [['De penpunt zendt zelf een signaal; harder drukken geeft een dikkere lijn.', 'The pen tip sends its own signal; pressing harder gives a thicker line.'],
      line('M150 20L100 90', 'w thick') + dot(98, 93, 'hot', 4) + line('M20 100q30 -10 60 -4', 'sig') + line('M100 100q40 -8 110 -2', 'w thick')],
    [['Een camera onder het glas ziet de ribbels van je vingerafdruk.', 'A camera under the glass sees the ridges of your fingerprint.'],
      line('M20 60H220', 'w') + '<ellipse cx="120" cy="36" rx="40" ry="22" class="part"/>' + [24, 30, 36, 42].map((y) => line('M' + (92) + ' ' + y + 'q28 -8 56 0', 'w fine')).join('') + box(104, 80, 32, 24, 'chip', 3) + arrow(120, 78, 120, 62)],
  ],
  'app-het-beeldsignaal': [
    [['In de pauze tussen beelden reist tekst mee.', 'Text travels along in the pause between pictures.'],
      Array.from({ length: 6 }, (_, i) => line('M20 ' + (14 + i * 8) + 'H220', 'w fine')).join('') + box(20, 62, 200, 14, 'code', 2) + tx(120, 73, 'P888', 'mid tiny codetx') + Array.from({ length: 4 }, (_, i) => line('M20 ' + (84 + i * 8) + 'H220', 'w fine')).join('')],
    [['Het ritme van het stopcontact werd de maat van de tv.', 'The rhythm of the socket became the beat of the TV.'],
      bars([['Europa', 100, '50 Hz'], [L('Amerika', 'America'), 120, '60 Hz', 'soft']], 30, 36)],
  ],
  'app-lcd': [
    [['Achter een donker deel gaat de lamp bijna uit.', 'Behind a dark part the lamp almost switches off.'],
      Array.from({ length: 24 }, (_, i) => box(20 + (i % 8) * 25, 20 + Math.floor(i / 8) * 28, 22, 24, (i % 8 > 4 && Math.floor(i / 8) === 1) ? 'paper' : 'chip', 2)).join('')],
    [['Kleine bolletjes geven groen, grotere rood.', 'Small spheres give green, bigger ones red.'],
      dot(40, 60, 'on', 6) + dot(80, 60, 'on', 8) + dot(150, 60, 'hot', 14) + dot(200, 60, 'hot', 18) + tx(60, 100, L('groen', 'green'), 'mid tiny') + tx(175, 100, L('rood', 'red'), 'mid tiny')],
  ],
  'app-lijn-voor-lijn': [
    [['Waar jarenlang hetzelfde stond, blijft een schim achter.', 'Where the same thing stood for years, a ghost remains.'],
      box(20, 14, 200, 92, 'code', 6) + tx(120, 50, '12:04 Utrecht', 'mid small codetx') + tx(120, 80, '12:19 Zwolle', 'mid small codetx')],
    [['Het pistool ziet wit waar de eend staat.', 'The gun sees white where the duck is.'],
      box(100, 14, 130, 92, 'code', 4) + box(170, 40, 24, 20, 'paper', 2) + line('M10 90L60 70L70 80L30 100Z', 'w') + line('M60 72L180 50', 'sig hot')],
  ],
  'app-oled-en-led': [
    [['Blauwe lampjes worden groter gemaakt, omdat ze het snelst slijten.', 'Blue lamps are made bigger, because they wear fastest.'],
      box(40, 30, 30, 60, 'hot', 3) + box(80, 30, 30, 60, 'on', 3) + box(120, 30, 60, 60, 'chip', 3) + tx(150, 104, L('blauw', 'blue'), 'mid tiny')],
    [['Elk pixel drie losse ledjes, dunner dan een haar.', 'Every pixel three separate LEDs, thinner than a hair.'],
      Array.from({ length: 12 }, (_, i) => dot(40 + (i % 4) * 50, 30 + Math.floor(i / 4) * 30, ['hot', 'on', 'part'][i % 3], 5)).join('')],
  ],
  'app-van-uitzending-tot-stream': [
    [['De film komt van de dichtstbijzijnde kopie.', 'The film comes from the nearest copy.'],
      box(100, 10, 40, 30, 'chip', 4) + [[30, 70], [110, 70], [190, 70]].map(([x, y]) => line('M120 40L' + x + ' ' + y, 'w fine') + box(x - 16, y - 10, 32, 20, 'part', 3)).join('') + line('M190 80L190 84', 'sig hot') + box(178, 84, 24, 32, 'part', 4)],
    [['Een meetkastje herkent het verstopte codetje in het geluid.', 'A meter box recognises the hidden code in the sound.'],
      box(14, 30, 100, 60, 'part', 4) + wave(30, 60, 70, 8, 4) + arrow(116, 60, 150, 60) + box(152, 44, 76, 32, 'chip', 4) + tx(190, 64, 'NPO 1', 'mid tiny chiptx')],
  ],
  'app-bits-per-meting': [
    [['Een zacht ruisje maakt het afronden gelijkmatiger.', 'A soft noise makes the rounding more even.'],
      line('M14 50h30v-16h30v16h30v-16h30v16h30v-16h30', 'sig hot') + line('M14 96q20 -18 40 0t40 0t40 0t40 0t40 0', 'sig')],
    [['Meer bits laten ruimte voor uitschieters en zachte stukken.', 'More bits leave room for peaks and soft parts.'],
      bars([['16 bit', 70, '96 dB', 'soft'], ['24 bit', 104, '144 dB']], 30, 36)],
  ],
  'app-getallen-terug-naar-geluid': [
    [['Een getal dat een tikje te laat komt, staat even verkeerd.', 'A number that comes slightly late is briefly wrong.'],
      line('M14 90H226', 'w') + [30, 70, 116, 150, 190].map((x, i) => line('M' + x + ' 90V' + (60 - (i % 2) * 20), i === 2 ? 'sig hot' : 'sig')).join('') + dot(110, 40, 'hot', 4)],
    [['De telefoon pakt in, het oortje pakt uit en maakt er geluid van.', 'The phone packs, the earbud unpacks and turns it into sound.'],
      tel(14, 30) + arrow(52, 60, 120, 60) + tag(60, 34, 56, L('inpakken', 'pack'), 'code') + '<circle cx="160" cy="60" r="22" class="part"/>' + tag(186, 49, 46, 'DAC', 'chip')],
  ],
  'app-meten-op-vaste-tijden': [
    [['Eerst een filter, dan meten.', 'First a filter, then measure.'],
      wave(10, 60, 50, 10, 6) + box(64, 40, 50, 40, 'chip', 4) + tx(89, 64, 'filter', 'mid tiny chiptx') + wave(118, 60, 40, 10, 2) + box(164, 40, 60, 40, 'part', 4) + tx(194, 64, L('meten', 'measure'), 'mid tiny')],
    [['Drie metingen per lijn van een videobeeld.', 'Three measurements per line of a video picture.'],
      box(20, 14, 200, 92, 'code', 4) + Array.from({ length: 7 }, (_, i) => [0, 1, 2].map((j) => box(40 + j * 60, 22 + i * 11, 40, 6, (i + j) % 2 ? 'paper' : 'code', 1)).join('')).join('')],
  ],
  'app-muziek-streamen': [
    [['Luide liedjes worden zachter gezet, zodat alles even hard speelt.', 'Loud songs are turned down, so everything plays equally loud.'],
      bars([[L('luid', 'loud'), 110, '−6', 'hot'], [L('na', 'after'), 70, '−14'], [L('rustig', 'calm'), 70, '−14', 'soft']], 20, 32)],
    [['Gedownload, maar op slot met een sleutel van de app.', 'Downloaded, but locked with a key of the app.'],
      tel(40, 30) + box(100, 40, 60, 40, 'code', 4) + tx(130, 64, '♪ ••', 'mid tiny codetx') + line('M170 50h20v-8a10 10 0 0 1 20 0v8', 'w') + box(166, 50, 48, 30, 'chip', 3)],
  ],
  'app-weglaten-wat-je-niet-hoort': [
    [['Vlak voor de klap hoor je een zacht ruisje.', 'Just before the hit you hear a soft noise.'],
      line('M14 60H120', 'w') + wave(60, 60, 60, 4, 8, 'sig hot') + line('M120 60L124 20L128 100L132 40L136 80L140 60H226', 'sig')],
    [['Geen golf, maar een korte beschrijving van de stem.', 'No wave, but a short description of the voice.'],
      wave(10, 60, 60, 16, 4) + arrow(74, 60, 100, 60) + tag(102, 22, 70, L('hoogte', 'pitch'), 'code') + tag(102, 49, 70, L('hard', 'loud'), 'code') + tag(102, 76, 70, L('klinker', 'vowel'), 'code') + arrow(174, 60, 196, 60) + dot(212, 60, 'on', 10)],
  ],
  'app-vak-beeld-in-blokjes': [
    [['In een zigzag door het blokje: de nullen komen achteraan.', 'In a zigzag through the block: the zeros come last.'],
      Array.from({ length: 16 }, (_, i) => box(60 + (i % 4) * 30, 6 + Math.floor(i / 4) * 27, 26, 24, (i % 4) + Math.floor(i / 4) < 2 ? 'chip' : 'paper', 2)).join('') + line('M73 18H103L73 45V72L103 45L133 18H163L133 45L103 72L73 99', 'sig hot')],
  ],
  'app-vak-decibel-en-gehoor': [
    [['Lage tonen tellen bij decibel A minder mee.', 'Low tones count less in decibel A.'],
      line('M14 100H226', 'w') + line('M14 96C50 70 80 30 120 24S200 26 226 40', 'sig') + tx(30, 112, '50', 'mid tiny') + tx(120, 112, '1000', 'mid tiny') + tx(210, 112, '10 000', 'mid tiny')],
  ],
  'app-vak-filters-uitgerekend': [
    [['Elk extra stapje maakt de helling steiler.', 'Every extra step makes the slope steeper.'],
      line('M14 30H100L226 70', 'sig') + line('M14 30H100L180 110', 'sig hot') + tx(200, 64, '1', 'mid tiny') + tx(186, 104, '3', 'mid tiny')],
  ],
  'app-vak-golven-uit-elkaar-halen': [
    [['Steeds in tweeën splitsen: even en oneven.', 'Keep splitting in two: even and odd.'],
      tag(80, 10, 80, '8', 'chip') + tag(30, 46, 70, L('4 even', '4 even')) + tag(140, 46, 70, L('4 oneven', '4 odd')) + [10, 60, 120, 170].map((x) => tag(x, 84, 50, '2', 'code')).join('') + line('M120 32L65 46M120 32L175 46', 'w fine')],
  ],
  'app-vak-hoeveel-bits-erdoor-passen': [
    [['Vier antennes aan elke kant: vier wegen tegelijk.', 'Four antennas on each side: four paths at once.'],
      [24, 48, 72, 96].map((y) => line('M20 ' + y + 'h12', 'w') + line('M208 ' + y + 'h12', 'w')).join('') + [24, 48, 72, 96].map((y, i) => line('M32 ' + y + 'L208 ' + [96, 24, 72, 48][i], 'sig')).join('')],
  ],
  'app-vak-modulatie-uitgerekend': [
    [['Honderden smalle draaggolfjes naast elkaar.', 'Hundreds of narrow carriers side by side.'],
      line('M10 100H230', 'w') + Array.from({ length: 11 }, (_, i) => line('M' + (14 + i * 20) + ' 100q10 -70 20 0', i === 6 ? 'sig hot' : 'sig')).join('')],
  ],
};
