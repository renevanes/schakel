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
};
