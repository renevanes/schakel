/** Tekeningen bij Beveiliging, deel Oplichting en je telefoon (39-5). Eén tekening per uitlegkaart, viewBox 240 × 120. */
import { bij, fout, goed, groot, kader, lijn, mens, pad, pijl, rij, rond, telefoon, vak, type Art } from './teken-hulp.ts';

/** Een bankpas; (x, y) is linksboven. */
const pas = (x: number, y: number): string => vak(x, y, 44, 28, 'chip') + vak(x + 6, y + 9, 9, 7, 'hot') + lijn(x + 6, y + 22, x + 30, y + 22, 'w fine');
/** Een vel papier met regels, zoals een factuur; (x, y) is linksboven. */
const vel = (x: number, y: number, h = 66): string => vak(x, y, 50, h) + rij(3, (i) => lijn(x + 8, y + 12 + i * 10, x + 42 - i * 6, y + 12 + i * 10, 'w fine'));
/** Een hangslot; (x, y) is het midden van het blok. */
const slot = (x: number, y: number, cls = 'hot'): string => pad('M' + (x - 8) + ' ' + (y - 8) + 'v-7a8 8 0 0 1 16 0v7', 'w thick') + vak(x - 13, y - 8, 26, 20, cls);

export const OPLICHTING_ART: Record<string, Art[]> = {
  'net-nepmedewerker-bank': [
    [["De stem zegt bank, maar dat kan iedereen zeggen.", "The voice says bank, but anyone can say that."],
      mens(44, 44, 'chip') + pijl(66, 50, 120, 50) + telefoon(150, 60, 84) + bij(150, 56, 'Uw bank', 'Your bank') + mens(206, 44) + bij(44, 92, 'oplichter', 'scammer') + bij(206, 92, 'jij', 'you')],
    [["Eerst schrik, dan een redder, dan stapjes.", "First a shock, then a rescuer, then small steps."],
      kader(8, 46, 62, 30, 'schrik', 'shock', 'chip') + pijl(74, 61, 88, 61) + kader(92, 46, 62, 30, 'redder', 'rescuer') + pijl(158, 61, 172, 61) + rij(3, (i) => vak(178 + i * 18, 76 - i * 14, 18, 14 + i * 14, 'hot'))],
    [["Deze vier vraagt je bank nooit.", "Your bank never asks for these four."],
      kader(14, 14, 48, 26, '1234') + fout(38, 58) + kader(74, 14, 48, 26, 'kluis', 'safe') + fout(98, 58) + pas(136, 13) + fout(158, 58) + vak(190, 12, 40, 28) + rond(210, 26, 6, 'hot') + fout(210, 58) + slot(120, 98)],
    [["Verbreek het gesprek en kies zelf het nummer.", "End the call and dial the number yourself."],
      telefoon(50, 56, 76) + fout(50, 60) + pijl(80, 56, 112, 56) + telefoon(140, 56, 76) + bij(140, 58, 'zelf', 'yourself') + pijl(168, 56, 192, 56) + pad('M196 46l18 -14l18 14Z', 'chip') + rij(3, (i) => vak(199 + i * 12, 48, 6, 24)) + vak(195, 74, 38, 6, 'chip')],
    [["Eerst de bank, dan de politie, dan je wachtwoorden.", "First the bank, then the police, then your passwords."],
      kader(10, 44, 60, 30, '1 bank', '1 bank', 'chip') + pijl(72, 59, 86, 59) + kader(90, 44, 60, 30, '2 politie', '2 police') + pijl(152, 59, 166, 59) + kader(170, 44, 62, 30, '3 codes', '3 codes')],
  ],
  'net-valse-factuur': [
    [["Alles hetzelfde, behalve het rekeningnummer.", "Everything the same, except the account number."],
      vel(34, 14, 86) + vak(40, 78, 38, 12, 'chip') + vel(150, 14, 86) + vak(156, 78, 38, 12, 'hot') + goed(100, 88) + fout(216, 88) + bij(59, 114, 'echt', 'real') + bij(175, 114, 'vals', 'fake')],
    [["In deze mail zitten drie rode vlaggen.", "There are three red flags in this email."],
      vak(20, 16, 110, 84) + bij(75, 32, 'van: de baas', 'from: the boss') + lijn(30, 40, 120, 40, 'w fine') + bij(75, 56, 'vandaag nog', 'today please') + bij(75, 72, 'het is geheim', 'it is secret') + bij(75, 88, 'ik kan niet bellen', 'I cannot call') + rij(3, (i) => lijn(158 + i * 26, 30, 158 + i * 26, 88, 'w thick') + pad('M' + (158 + i * 26) + ' 30l18 8l-18 8Z', 'hot'))],
    [["Twee adressen die op het eerste gezicht gelijk zijn.", "Two addresses that look the same at first sight."],
      kader(20, 18, 200, 30, 'info@bloemen.example', 'info@bloemen.example') + kader(20, 62, 200, 30, 'info@bloernen.example', 'info@bloernen.example') + lijn(112, 86, 124, 86, 'arrow hot') + goed(230, 38) + fout(230, 82) + bij(120, 112, 'm of r en n?', 'm or r and n?')],
    [["Bel met het nummer uit je eigen lijst, niet uit de mail.", "Call with the number from your own list, not from the email."],
      vel(16, 24, 66) + fout(41, 106) + vak(94, 24, 54, 66, 'chip') + rij(3, (i) => vak(102, 34 + i * 18, 38, 8, 'part')) + goed(121, 106) + pijl(152, 56, 176, 56) + telefoon(204, 56, 70)],
    [["De één voert in, de ander keurt goed.", "One enters it, the other approves it."],
      mens(40, 36) + pijl(60, 50, 92, 50) + vel(96, 18, 64) + pijl(180, 50, 150, 50) + mens(200, 36, 'part') + goed(100, 104) + goed(142, 104)],
  ],
  'net-nummer-gestolen': [
    [["Het nummer volgt de kaart, niet het toestel.", "The number follows the card, not the phone."],
      telefoon(46, 58, 80) + pad('M96 42h20l8 8v26h-28Z', 'hot') + pijl(130, 58, 158, 58) + telefoon(190, 58, 80) + bij(110, 98, 'simkaart', 'SIM card')],
    [["Met jouw gegevens vraagt de dief een nieuwe kaart aan.", "With your details the thief requests a new card."],
      mens(34, 40, 'chip') + pijl(56, 52, 92, 52) + kader(96, 34, 62, 36, 'provider', 'provider') + pijl(162, 52, 188, 52) + pad('M194 36h20l8 8v26h-28Z', 'hot') + bij(34, 90, 'ik ben jou', 'I am you') + bij(208, 90, 'jouw nummer', 'your number')],
    [["Wifi werkt, maar het mobiele netwerk is weg.", "Wifi works, but the mobile network is gone."],
      telefoon(120, 60, 100) + rij(4, (i) => vak(106 + i * 8, 44 - i * 4, 5, 6 + i * 4, 'w dash')) + pad('M106 74q14 -14 28 0M112 80q8 -8 16 0', 'arrow') + rond(120, 86, 2, 'hot') + fout(156, 44) + goed(156, 82)],
    [["De sms gaat naar de dief, de app blijft bij jou.", "The text message goes to the thief, the app stays with you."],
      kader(18, 20, 60, 26, 'sms-code', 'SMS code') + pijl(82, 33, 146, 33) + mens(172, 22, 'chip') + fout(206, 38) + kader(18, 72, 60, 26, 'code-app', 'code app', 'chip') + pijl(82, 85, 146, 85) + mens(172, 74) + goed(206, 90)],
    [["Eén extra woord bij je provider houdt de dief buiten.", "One extra word at your provider keeps the thief out."],
      mens(40, 44, 'chip') + pijl(62, 56, 96, 56) + vak(104, 14, 12, 92, 'part') + slot(110, 62) + kader(140, 40, 76, 34, 'jouw nummer', 'your number') + fout(78, 84)],
  ],
  'net-wat-een-app-mag': [
    [["Drie apps, drie kamers, en één deur waar ze moeten vragen.", "Three apps, three rooms, and one door where they have to ask."],
      rij(3, (i) => vak(18 + i * 50, 24, 42, 52) + rond(39 + i * 50, 50, 10, i === 1 ? 'hot' : 'chip')) + lijn(18, 84, 160, 84, 'w thick') + pijl(166, 50, 184, 50) + kader(188, 36, 42, 28, 'foto’s', 'photos', 'chip') + bij(90, 102, 'eigen kamers', 'own rooms')],
    [["Een kaart heeft je plek nodig, een zaklamp je contacten niet.", "A map needs your location, a torch does not need your contacts."],
      kader(14, 20, 58, 28, 'kaart', 'map', 'chip') + pijl(76, 34, 104, 34) + kader(108, 20, 82, 28, 'je plek', 'location') + goed(212, 38) + kader(14, 70, 58, 28, 'zaklamp', 'torch', 'chip') + pijl(76, 84, 104, 84) + kader(108, 70, 82, 28, 'contacten', 'contacts') + fout(212, 88)],
    [["Precies is één punt, ongeveer is een hele stad.", "Precise is one point, roughly is a whole town."],
      rond(66, 54, 34, 'w dash') + rond(66, 54, 4, 'hot') + rond(174, 54, 34, 'part') + rij(5, (i) => vak(150 + i * 10, 56 - (i % 3) * 8, 8, 14 + (i % 3) * 8, 'chip')) + bij(66, 108, 'precies', 'precise') + bij(174, 108, 'ongeveer', 'roughly')],
    [["Een stipje boven in beeld: de camera of microfoon staat aan.", "A dot at the top: the camera or microphone is on."],
      telefoon(80, 60, 104) + rond(94, 30, 4, 'hot') + pijl(150, 30, 106, 30) + kader(152, 18, 74, 24, 'camera aan', 'camera on') + mens(80, 58)],
    [["Wie je scherm mag bedienen, kan alles wat jij ook kunt.", "Whoever may control your screen can do everything you can."],
      telefoon(76, 60, 100) + vak(60, 40, 32, 12, 'hot') + vak(60, 58, 32, 12, 'chip') + pad('M150 84l-40 -28l4 12M110 56l12 -1', 'arrow') + mens(176, 54, 'chip') + fout(212, 70)],
  ],
  'net-telefoon-kwijt': [
    [["Foto’s, berichten, bank en codes in één toestel.", "Photos, messages, bank and codes in one device."],
      telefoon(120, 60, 96) + kader(12, 18, 66, 24, 'foto’s', 'photos') + kader(12, 78, 66, 24, 'berichten', 'messages') + kader(162, 18, 66, 24, 'bank') + kader(162, 78, 66, 24, 'codes') + lijn(78, 30, 98, 44, 'w fine') + lijn(78, 90, 98, 76, 'w fine') + lijn(162, 30, 142, 44, 'w fine') + lijn(162, 90, 142, 76, 'w fine')],
    [["Zoeken aan, een kopie van je foto’s, en het nummer op papier.", "Finding on, a copy of your photos, and the number on paper."],
      kader(10, 24, 66, 44, 'zoeken aan', 'find on', 'chip') + goed(43, 88) + vak(94, 24, 46, 36, 'part') + vak(102, 32, 46, 36, 'part') + goed(120, 88) + vak(172, 20, 54, 48) + bij(199, 40, '35 209…') + lijn(180, 52, 218, 52, 'w fine') + goed(199, 88)],
    [["Andere telefoons vangen het signaal op en geven de plek door.", "Other phones pick up the signal and pass on the location."],
      telefoon(30, 62, 56) + pad('M52 50q8 12 0 24M60 44q12 18 0 36', 'arrow') + telefoon(104, 62, 56) + pijl(126, 62, 152, 62) + vak(158, 30, 70, 62) + pad('M158 70l22 -14l20 12l28 -18', 'w fine') + rond(196, 54, 6, 'hot')],
    [["Je begint bij het toestel en eindigt bij de politie.", "You start with the phone and end with the police."],
      rij(5, (i) => rond(28 + i * 46, 50, 16, i < 2 ? 'hot' : 'part') + groot(28 + i * 46, 54, String(i + 1))) + rij(4, (i) => lijn(45 + i * 46, 50, 57 + i * 46, 50)) + bij(28, 84, 'slot', 'lock') + bij(74, 84, 'sim', 'SIM') + bij(120, 84, 'bank') + bij(166, 84, 'mail') + bij(212, 84, 'politie', 'police')],
    [["Je telefoon is gevonden, staat er. Maar door wie?", "It says your phone was found. But by whom?"],
      telefoon(70, 60, 100) + bij(70, 46, 'gevonden', 'found') + bij(70, 58, 'log in') + pijl(136, 52, 100, 52) + mens(160, 44, 'chip') + fout(200, 62)],
  ],
};
