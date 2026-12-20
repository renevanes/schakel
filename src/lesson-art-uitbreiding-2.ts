/**
 * Tekeningen bij uitgebreide lessen, deel 2 (Beveiliging en de paden daarna). Zelfgetekende SVG, viewBox 240 × 120.
 * Deel 1 staat in lesson-art-uitbreiding.ts, dat beide delen samenvoegt.
 */
import { L, arrow, bars, box, dot, line, tag, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const tel = (x: number, y: number): string => box(x, y, 34, 60, 'part', 6) + line('M' + (x + 12) + ' ' + (y + 54) + 'h10', 'w fine');
const doos = (x: number, y: number): string => box(x, y, 40, 50, 'paper', 3) + line('M' + (x + 8) + ' ' + (y + 14) + 'h24M' + (x + 8) + ' ' + (y + 24) + 'h24M' + (x + 8) + ' ' + (y + 34) + 'h16', 'w fine');

export const UITBREIDING_ART_2: Record<string, Art[]> = {
  'net-account-terug': [
    [['In het lijstje zie je elk apparaat waarop je bent ingelogd.', 'The list shows every device where you are logged in.'],
      tag(20, 14, 140, L('jouw telefoon', 'your phone')) + tag(20, 44, 140, L('jouw laptop', 'your laptop')) + tag(20, 74, 140, L('onbekend apparaat', 'unknown device'), 'chip') + tag(170, 74, 60, L('uitloggen', 'log out'), 'code') + dot(150, 85, 'hot', 4)],
    [['Je account stuurt nepberichten naar je vrienden: waarschuw ze via een andere weg.', 'Your account sends fake messages to your friends: warn them by another route.'],
      tag(14, 48, 70, 'account', 'chip') + arrow(86, 59, 150, 24) + arrow(86, 59, 150, 59) + arrow(86, 59, 150, 94) + dot(160, 24, 'on', 6) + dot(160, 59, 'on', 6) + dot(160, 94, 'on', 6) + tx(204, 63, '€ 400?', 'mid small')],
  ],
  'net-echt-of-nep': [
    [['Het laatste stuk vóór de eerste schuine streep is de eigenaar.', 'The last part before the first slash is the owner.'],
      tag(10, 36, 96, 'mijnbank.nl.') + tag(110, 36, 120, 'veilig-inloggen.com', 'chip') + line('M112 66H228', 'sig hot') + tx(170, 84, L('eigenaar', 'owner'), 'mid tiny') + tx(58, 84, L('zelf verzonnen', 'made up'), 'mid tiny')],
    [['Veel te goedkoop en alleen vooruit betalen: let op.', 'Far too cheap and pay in advance only: watch out.'],
      box(30, 30, 90, 66, 'part', 4) + line('M30 46H120', 'w') + tag(46, 60, 58, '-80%', 'chip') + tag(136, 30, 94, L('vooruit betalen', 'pay in advance'), 'code') + tag(136, 60, 94, L('geen adres', 'no address'), 'code')],
  ],
  'net-versleutelen': [
    [['Op een telefoon die op slot zit, is alles op de chip onleesbaar.', 'On a locked phone, everything on the chip is unreadable.'],
      tel(40, 28) + box(49, 44, 16, 14, 'chip', 3) + line('M52 44v-5a5 5 0 0 1 10 0v5', 'w') + tag(110, 30, 110, 'x7#q 9!kz', 'code') + tag(110, 62, 110, L('sleutel in chip', 'key in chip'), 'chip')],
    [['Van begin tot eind: de server geeft het bericht door, maar kan het niet lezen.', 'End to end: the server passes the message on, but cannot read it.'],
      tel(14, 30) + tel(192, 30) + box(100, 40, 40, 40, 'part', 4) + tx(120, 64, '???', 'mid small') + line('M50 22H190', 'sig hot') + arrow(50, 60, 98, 60) + arrow(142, 60, 190, 60)],
  ],
  'net-wachtwoorden': [
    [['Alleen het begin van de vingerafdruk gaat naar de website.', 'Only the start of the fingerprint goes to the website.'],
      tag(10, 20, 100, L('wachtwoord', 'password')) + arrow(60, 44, 60, 60) + tag(10, 62, 100, '5BAA6 1E4C9…', 'code') + arrow(112, 73, 148, 73) + tag(150, 62, 80, '5BAA6', 'chip') + tx(190, 104, L('rest blijft thuis', 'rest stays home'), 'mid tiny')],
    [['Vijf keer gooien wijst één woord aan uit een lijst van 7776.', 'Five throws point to one word in a list of 7776.'],
      ['4', '2', '6', '1', '3'].map((n, i) => box(12 + i * 30, 40, 24, 24, 'part', 4) + tx(24 + i * 30, 57, n, 'mid small')).join('') + arrow(164, 52, 186, 52) + tag(188, 41, 44, L('wolk', 'cloud'), 'chip')],
  ],
  'net-wachtwoordkluis': [
    [['De kluis gaat op je telefoon dicht en reist versleuteld naar de cloud.', 'The safe is locked on your phone and travels encrypted to the cloud.'],
      tel(24, 30) + dot(41, 50, 'hot', 5) + arrow(62, 60, 140, 60) + '<path d="M150 70a14 14 0 0 1 4-27a20 20 0 0 1 38-4a16 16 0 0 1 14 31Z" class="w"/>' + tag(152, 80, 60, 'x#9q…', 'code')],
    [['Een gestolen kluis: een korte zin is snel geraden, een lange houdt het vol.', 'A stolen safe: a short phrase is guessed quickly, a long one holds out.'],
      bars([[L('kort', 'short'), 24, L('snel', 'fast'), 'hot'], [L('6 woorden', '6 words'), 104, L('veilig', 'safe')]], 30, 40)],
  ],
  'net-wat-is-een-aanval': [
    [['Een programma probeert iedereen tegelijk, niet jou alleen.', 'A program tries everyone at once, not just you.'],
      box(14, 44, 40, 32, 'chip', 4) + Array.from({ length: 6 }, (_, i) => arrow(56, 60, 176, 14 + i * 18) + dot(186, 14 + i * 18, i === 3 ? 'hot' : 'on', 5)).join('')],
    [['Een aanval loopt in stappen; één blokkade stopt hem.', 'An attack runs in steps; one block stops it.'],
      [L('kijken', 'look'), L('binnen', 'in'), L('blijven', 'stay'), L('zoeken', 'search'), L('toeslaan', 'strike')].map((s, i) => tag(4 + i * 47, 44, 44, s, i === 2 ? 'chip' : 'part')).join('') + line('M100 36l24 40M124 36l-24 40', 'sig hot')],
  ],
  'net-sleutelpaar': [
    [['Met de geheime sleutel teken je, met de open sleutel kijkt iedereen het na.', 'You sign with the secret key; anyone checks it with the open key.'],
      doos(20, 34) + dot(56, 80, 'hot', 8) + tag(84, 30, 66, L('geheim', 'secret'), 'chip') + tag(84, 68, 66, L('open', 'open'), 'part') + arrow(152, 79, 186, 79) + tx(204, 84, L('klopt', 'valid'), 'mid tiny')],
    [['Vermenigvuldigen is snel; terugvinden welke twee getallen het waren is bijna onmogelijk.', 'Multiplying is fast; finding which two numbers it was is almost impossible.'],
      tag(14, 24, 70, '3 × 11') + arrow(86, 35, 146, 35) + tag(150, 24, 76, '33', 'chip') + tag(150, 70, 76, '617 cijfers', 'chip') + arrow(146, 81, 86, 81, 'arrow') + tag(14, 70, 70, '? × ?', 'code')],
  ],
  'net-slotje': [
    [['Klopt het certificaat niet, dan waarschuwt de browser: ga dan niet door.', 'If the certificate is wrong, the browser warns you: then do not continue.'],
      box(30, 16, 180, 92, 'part', 6) + line('M30 32H210', 'w') + '<path d="M120 44l18 32h-36Z" class="w"/>' + line('M120 54v10', 'w') + tx(120, 96, L('niet privé', 'not private'), 'mid tiny')],
    [['Een paspoort van een website wordt steeds korter geldig.', 'A website’s passport is valid for ever shorter times.'],
      bars([[L('vroeger', 'before'), 104, L('jaren', 'years')], [L('nu', 'now'), 30, L('90 dagen', '90 days')], ['2029', 16, L('47 dagen', '47 days')]], 14, 32)],
  ],
  'net-tweestaps': [
    [['Een toegangssleutel werkt alleen op het echte adres.', 'A passkey only works on the real address.'],
      tel(20, 30) + dot(37, 52, 'hot', 5) + arrow(58, 50, 120, 36) + arrow(58, 70, 120, 84, 'arrow') + tag(124, 25, 104, 'mijnbank.nl', 'chip') + tag(124, 73, 104, 'mijnbank-nl.xyz', 'code') + line('M96 72l12 12M108 72l-12 12', 'sig hot')],
    [['Van zwak naar sterk: sms, code uit een app, toegangssleutel.', 'From weak to strong: text, code from an app, passkey.'],
      bars([['sms', 26, L('zwak', 'weak'), 'hot'], ['app', 62, L('beter', 'better')], [L('sleutel', 'key'), 104, L('sterk', 'strong')]], 14, 32)],
  ],
  'net-vingerafdruk': [
    [['Twee verschillende bestanden met dezelfde vingerafdruk heten een botsing.', 'Two different files with the same fingerprint are called a collision.'],
      doos(14, 8) + doos(14, 64) + arrow(56, 33, 130, 56) + arrow(56, 89, 130, 64) + tag(134, 49, 96, 'a1f3 9c…', 'chip')],
    [['Met een eigen zout krijgen twee gelijke wachtwoorden een andere vingerafdruk.', 'With their own salt, two equal passwords get different fingerprints.'],
      tag(10, 20, 80, 'zomer24') + tag(96, 20, 40, L('zout', 'salt') + ' 1', 'code') + arrow(140, 31, 156, 31) + tag(158, 20, 74, '7e2c…', 'chip') + tag(10, 72, 80, 'zomer24') + tag(96, 72, 40, L('zout', 'salt') + ' 2', 'code') + arrow(140, 83, 156, 83) + tag(158, 72, 74, 'b91d…', 'chip')],
  ],
};
