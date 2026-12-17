/**
 * Tekeningen bij de route Hoe software werkt (content/software-lessen.ts): één per uitlegkaart.
 * viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
/** Een vakje met een naam erboven en een waarde erin. */
const vak = (x: number, y: number, name: string, val: string, cls = 'paper'): string => tx(x + 30, y - 6, name, 'mid tiny') + box(x, y, 60, 34, cls) + tx(x + 30, y + 23, val, 'mid small');
const phone = (x: number, y: number): string => box(x, y, 40, 72, 'part') + box(x + 4, y + 8, 32, 52, 'screen');
const server = (x: number, y: number): string => [0, 1, 2].map((i) => box(x, y + i * 22, 60, 18, 'chip')).join('');
const line = (x: number, y: number, w: number, cls = 'w'): string => '<path d="M' + x + ' ' + y + 'h' + w + '" class="' + cls + '"/>';

export const SOFTWARE_ART: Record<string, Art[]> = {
  'prog-een-naam-voor-een-geheugenvakje': [
    [['Het geheugen is een rij vakjes met nummers.', 'Memory is a row of boxes with numbers.'],
      [0, 1, 2, 3, 4, 5].map((i) => box(14 + i * 36, 44, 32, 30, i === 2 ? 'hot' : 'paper') + tx(30 + i * 36, 90, String(4180 + i), 'mid tiny')).join('')],
    [['Een naam wijst naar een vakje: punten.', 'A name points to a box: points.'],
      vak(90, 50, L('punten', 'points'), '0', 'hot')],
    [['Pak wat erin zit, tel 10 erbij, zet het terug.', 'Take what is in it, add 10, put it back.'],
      vak(30, 50, L('punten', 'points'), '5') + arrow(96, 66, 140, 66) + tx(118, 58, '+10', 'mid tiny') + vak(150, 50, L('punten', 'points'), '15', 'hot')],
    [['Score, winkelmandje en je tekst staan allemaal in vakjes.', 'Score, basket and your text all sit in boxes.'],
      vak(10, 50, L('score', 'score'), '120') + vak(90, 50, L('mandje', 'basket'), '3') + vak(170, 50, L('tekst', 'text'), L('hoi', 'hi'))],
  ],
  'prog-een-stukje-dat-je-vaker-gebruikt': [
    [['Drie keer dezelfde acht opdrachten opschrijven is veel werk.', 'Writing the same eight instructions three times is a lot of work.'],
      [0, 1, 2].map((c) => box(14 + c * 76, 14, 66, 92, 'paper') + [0, 1, 2, 3, 4, 5].map((r) => line(22 + c * 76, 28 + r * 13, 46)).join('')).join('')],
    [['Geef het rijtje een naam, en roep het aan.', 'Give the row a name, and call it.'],
      box(20, 20, 90, 80, 'paper') + tx(65, 38, L('vierkant', 'square'), 'mid small') + [0, 1, 2].map((r) => line(32, 56 + r * 13, 64)).join('') + arrow(116, 60, 146, 60) + box(150, 44, 74, 30, 'hot') + tx(187, 64, L('vierkant()', 'square()'), 'mid tiny')],
    [['Met een waarde erbij werkt het voor elk formaat.', 'With a value it works for every size.'],
      box(20, 80, 20, 20, 'hot') + box(70, 60, 40, 40, 'hot') + box(140, 40, 60, 60, 'hot') + tx(30, 114, '1', 'mid tiny') + tx(90, 114, '2', 'mid tiny') + tx(170, 114, '3', 'mid tiny')],
    [['Een app is gebouwd uit duizenden functies van anderen.', 'An app is built from thousands of other people’s functions.'],
      Array.from({ length: 24 }, (_, i) => box(16 + (i % 8) * 27, 20 + Math.floor(i / 8) * 28, 23, 24, i % 5 === 0 ? 'hot' : 'paper')).join('')],
  ],
  'prog-een-app-en-een-server': [
    [['De app vraagt het aan een server in een datacenter.', 'The app asks a server in a data centre.'],
      phone(30, 24) + '<path d="M80 60H150" class="w" stroke-dasharray="4 4"/>' + server(156, 30)],
    [['Een verzoek gaat heen, de gegevens komen terug.', 'A request goes out, the data comes back.'],
      phone(20, 24) + arrow(66, 44, 150, 44) + tx(108, 36, L('weer?', 'weather?'), 'mid tiny') + '<path d="M150 76H66" class="arrow"/>' + tx(108, 92, '14°', 'mid tiny') + server(156, 30)],
    [['App en server spreken precies af hoe vraag en antwoord eruitzien.', 'App and server agree exactly what question and answer look like.'],
      box(30, 20, 180, 80, 'paper') + tx(120, 46, L('stad: Utrecht', 'city: Utrecht'), 'mid tiny') + tx(120, 66, L('graden: 14', 'degrees: 14'), 'mid tiny')],
    [['Valt de server uit, dan hebben veel apps niets meer te tonen.', 'If the server fails, many apps have nothing left to show.'],
      server(90, 10) + '<path d="M86 10l68 66M154 10l-68 66" class="redflag"/>' + [0, 1, 2, 3, 4].map((i) => box(20 + i * 42, 88, 24, 28, 'paper')).join('')],
  ],
  'prog-zeg-precies-wat-je-wilt': [
    [['Een vage opdracht laat de AI veel raden.', 'A vague instruction leaves the AI a lot to guess.'],
      box(20, 30, 90, 30, 'paper') + tx(65, 50, L('maak een app', 'make an app'), 'mid tiny') + arrow(114, 45, 140, 45) + [0, 1, 2].map((i) => phone(146 + i * 30, 26 + i * 4)).join('')],
    [['Wat, voor wie, wat niet, en wanneer het klaar is.', 'What, for whom, what not, and when it is finished.'],
      [L('wat', 'what'), L('voor wie', 'for whom'), L('wat niet', 'what not'), L('klaar als', 'done when')].map((x, i) => box(14 + (i % 2) * 110, 20 + Math.floor(i / 2) * 46, 100, 36, 'paper') + tx(64 + (i % 2) * 110, 43 + Math.floor(i / 2) * 46, x, 'mid small')).join('')],
    [['Eerst één stukje, proberen, dan het volgende.', 'One piece first, try it, then the next.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 52, 80 - i * 18, 44, 22 + i * 18, i === 0 ? 'hot' : 'paper')).join('')],
    [['Zeg wat je deed, wat je verwachtte en wat er gebeurde.', 'Say what you did, what you expected and what happened.'],
      box(14, 20, 212, 80, 'paper') + tx(120, 44, L('Ik tikte op Opslaan.', 'I tapped Save.'), 'mid tiny') + tx(120, 64, L('Ik verwachtte: opgeslagen.', 'I expected: saved.'), 'mid tiny') + tx(120, 84, L('Er gebeurde niets.', 'Nothing happened.'), 'mid tiny')],
  ],
  'prog-fouten-vinden': [
    [['In 1947 vond men een echte mot in een computer.', 'In 1947 a real moth was found in a computer.'],
      box(40, 20, 160, 80, 'paper') + '<ellipse cx="120" cy="60" rx="8" ry="18" class="part"/><path d="M112 52c-30-20-40 10-6 14M128 52c30-20 40 10 6 14" class="w"/>'],
    [['Ga regel voor regel na waar het voor het eerst anders is.', 'Go line by line to where it first differs.'],
      [0, 1, 2, 3].map((i) => box(30, 14 + i * 24, 180, 20, i === 2 ? 'hot' : 'paper') + tx(220, 29 + i * 24, i < 2 ? '✓' : i === 2 ? '✗' : '', 'mid small')).join('')],
    [['Een extra regel laat zien wat er in een vakje zit.', 'An extra line shows what is in a box.'],
      [0, 1, 2].map((i) => line(30, 30 + i * 30, 140)).join('') + box(30, 50, 140, 18, 'hot') + tx(100, 63, L('toon(totaal)', 'show(total)'), 'mid tiny')],
    [['Netjes uitzien is iets anders dan goed rekenen.', 'Looking neat is not the same as calculating right.'],
      box(30, 20, 180, 80, 'screen') + [0, 1, 2, 3].map((i) => line(46, 38 + i * 14, [120, 90, 130, 70][i])).join('') + tx(196, 92, '?', 'mid big')],
  ],
  'prog-testen-of-het-klopt': [
    [['Een test: deze invoer moet dit antwoord geven.', 'A test: this input must give this answer.'],
      tx(70, 64, '7 + 5', 'mid') + arrow(104, 58, 140, 58) + tx(170, 64, '12 ✓', 'mid one')],
    [['De fout zit op de grens: precies 50 euro.', 'The mistake sits on the boundary: exactly 50 euros.'],
      '<path d="M20 70H220" class="w"/>' + [20, 50, 80].map((x) => '<path d="M' + (20 + x * 2.4) + ' 62v16" class="w"/>' + tx(20 + x * 2.4, 96, '€ ' + x, 'mid tiny')).join('') + '<circle cx="140" cy="70" r="10" class="hot"/>'],
    [['Honderden tests in een paar seconden, bij elke wijziging.', 'Hundreds of tests in a few seconds, with every change.'],
      Array.from({ length: 40 }, (_, i) => '<circle cx="' + (24 + (i % 10) * 21) + '" cy="' + (26 + Math.floor(i / 10) * 22) + '" r="7" class="' + (i === 27 ? 'chip' : 'hot') + '"/>').join('')],
    [['Kijk of de AI ook de grens test.', 'Check whether the AI tests the boundary too.'],
      box(30, 20, 180, 80, 'paper') + [L('test(20)', 'test(20)'), L('test(50)', 'test(50)'), L('test(80)', 'test(80)')].map((x, i) => tx(120, 44 + i * 22, x, 'mid tiny' + (i === 1 ? ' one' : ''))).join('')],
  ],
  'prog-versies-bewaren': [
    [['verslag, verslag-nieuw, verslag-echt-definitief…', 'report, report-new, report-really-final…'],
      [0, 1, 2, 3].map((i) => box(30 + i * 14, 20 + i * 10, 80, 60, 'paper')).join('') + tx(170, 64, '?', 'mid big')],
    [['Elke stap bewaard, met een kort briefje.', 'Every step saved, with a short note.'],
      '<path d="M20 60H220" class="w"/>' + [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (30 + i * 45) + '" cy="60" r="9" class="paper"/>').join('') + tx(75, 90, L('knop erbij', 'button added'), 'mid tiny') + tx(165, 90, L('kleuren', 'colours'), 'mid tiny')],
    [['Terug naar de laatste versie die werkte.', 'Back to the last version that worked.'],
      '<path d="M20 60H220" class="w"/>' + [0, 1, 2, 3].map((i) => '<circle cx="' + (40 + i * 55) + '" cy="60" r="10" class="' + (i < 2 ? 'hot' : 'chip') + '"/>').join('') + '<path d="M200 40Q148 10 100 40" class="arrow"/>'],
    [['Iedereen werkt op een eigen zijtak en voegt hem samen.', 'Everyone works on their own branch and merges it.'],
      '<path d="M20 70H220" class="w"/><path d="M60 70Q80 30 120 30H150Q180 30 190 70" class="w hot"/>' + [40, 100, 160, 210].map((x) => '<circle cx="' + x + '" cy="70" r="7" class="paper"/>').join('') + [100, 140].map((x) => '<circle cx="' + x + '" cy="30" r="7" class="hot"/>').join('')],
  ],
  /* ---------- AI laat programmeren ---------- */
  'prog-ai-hoe-een-ai-code-schrijft': [
    [['Voor een taalmodel is code gewoon tekst.', 'To a language model, code is just text.'],
      box(14, 24, 90, 72, 'paper') + [0, 1, 2, 3].map((i) => line(24, 40 + i * 14, [70, 50, 64, 40][i])).join('') + arrow(110, 60, 134, 60) + box(140, 34, 86, 52, 'chip') + tx(183, 64, L('taalmodel', 'model'), 'mid tiny chiptx')],
    [['Het kiest steeds het volgende stukje en zet het erachter.', 'It keeps picking the next piece and adding it.'],
      [0, 1, 2, 3].map((i) => box(14 + i * 54, 46, 48, 28, i === 3 ? 'hot' : 'paper')).join('') + tx(200, 64, '?', 'mid small')],
    [['Het gewone stukje is hier fout: vanaf 50 is >= 50.', 'The usual piece is wrong here: from 50 is >= 50.'],
      box(20, 30, 90, 26, 'hot') + tx(65, 48, '> 50   58%', 'mid tiny') + box(20, 66, 90, 26, 'paper') + tx(65, 84, '>= 50   37%', 'mid tiny') + arrow(116, 79, 150, 79) + tx(180, 84, L('goed', 'right'), 'mid tiny one')],
    [['Goede en foute code zien er even netjes uit.', 'Good and wrong code look equally neat.'],
      [0, 1].map((c) => box(20 + c * 110, 20, 90, 80, 'paper') + [0, 1, 2, 3].map((r) => line(30 + c * 110, 38 + r * 14, [66, 50, 60, 40][r])).join('')).join('') + tx(65, 114, '✓', 'mid small') + tx(175, 114, '✗', 'mid small')],
  ],
  'prog-ai-de-ai-kent-je-project-niet': [
    [['De AI ziet alleen wat je hem geeft.', 'The AI only sees what you give it.'],
      box(14, 20, 100, 80, 'paper') + [0, 1, 2].map((i) => box(24, 30 + i * 22, 80, 16, i === 0 ? 'hot' : 'part')).join('') + arrow(120, 38, 150, 38) + box(156, 24, 70, 30, 'chip') + tx(191, 44, 'AI', 'mid tiny chiptx')],
    [['Ziet hij de functie die er al is, dan gebruikt hij die.', 'If it sees the function that exists, it uses it.'],
      box(20, 40, 90, 36, 'hot') + tx(65, 62, L('toonMelding', 'showMessage'), 'mid tiny') + box(140, 40, 80, 36, 'paper') + tx(180, 62, L('nieuw?', 'new?'), 'mid tiny') + '<path d="M140 40l80 36M220 40l-80 36" class="redflag"/>'],
    [['Afspraken staan in één bestand dat de AI elke keer leest.', 'Agreements sit in one file the AI reads every time.'],
      box(60, 14, 120, 92, 'paper') + tx(120, 32, L('afspraken', 'agreements'), 'mid tiny') + [0, 1, 2, 3].map((i) => line(74, 50 + i * 14, 92)).join('')],
    [['Een voorbeeld met invoer en uitkomst laat niets te raden.', 'An example with input and outcome leaves nothing to guess.'],
      box(20, 40, 80, 36, 'paper') + tx(60, 62, '"   "', 'mid tiny') + arrow(104, 58, 136, 58) + box(140, 40, 80, 36, 'hot') + tx(180, 62, L('leeg', 'empty'), 'mid tiny')],
  ],
  'prog-ai-lezen-wat-de-ai-schreef': [
    [['De meeste regels zijn kleine opdrachten.', 'Most lines are small instructions.'],
      [L('maak', 'make'), L('zet', 'put'), L('kies', 'choose'), L('herhaal', 'repeat')].map((x, i) => box(14 + i * 56, 44, 50, 32, 'paper') + tx(39 + i * 56, 64, x, 'mid tiny')).join('')],
    [['Naast elke regel staat wat hij doet.', 'Next to each line is what it does.'],
      [0, 1, 2].map((i) => box(14, 22 + i * 28, 100, 22, 'paper') + line(22, 33 + i * 28, 70) + box(126, 22 + i * 28, 100, 22, 'hot')).join('')],
    [['Waar uitleg en code verschillen, zit vaak een fout.', 'Where explanation and code differ, there is often a bug.'],
      box(14, 40, 100, 40, 'paper') + tx(64, 64, L('vanaf 50', 'from 50'), 'mid tiny') + box(126, 40, 100, 40, 'hot') + tx(176, 64, '> 50', 'mid tiny') + tx(120, 106, '≠', 'mid big')],
    [['Tien regels lees je, tweehonderd niet.', 'Ten lines you read, two hundred you do not.'],
      box(20, 40, 60, 50, 'paper') + [0, 1, 2].map((i) => line(28, 54 + i * 12, 44)).join('') + box(110, 10, 110, 100, 'paper') + Array.from({ length: 14 }, (_, i) => line(118, 18 + i * 6.5, 94, 'w fine')).join('')],
  ],
  'prog-ai-als-de-ai-iets-verzint': [
    [['Een naam die logisch klinkt, maar niet bestaat.', 'A name that sounds logical, but does not exist.'],
      box(20, 30, 90, 26, 'paper') + tx(65, 48, L('cirkel()', 'circle()'), 'mid tiny') + box(130, 30, 90, 26, 'hot') + tx(175, 48, L('vierkant()', 'square()'), 'mid tiny') + tx(175, 84, '?', 'mid big')],
    [['De AI leerde tot een bepaalde datum; daarna veranderde er nog veel.', 'The AI learned up to a certain date; a lot changed after that.'],
      '<path d="M20 70H220" class="w"/>' + '<path d="M120 50v40" class="w hot"/>' + tx(70, 56, L('geleerd', 'learned'), 'mid tiny') + tx(172, 56, L('nieuw', 'new'), 'mid tiny')],
    [['Het programma stopt met een foutmelding.', 'The program stops with an error message.'],
      box(30, 24, 180, 72, 'screen') + tx(120, 56, L('Fout: naam bestaat niet', 'Error: name does not exist'), 'mid tiny') + '<circle cx="120" cy="78" r="8" class="redflag"/>'],
    [['In de handleiding staan alle functies die echt bestaan.', 'The documentation lists all functions that really exist.'],
      box(50, 14, 140, 92, 'paper') + '<path d="M120 14v92" class="w"/>' + [0, 1, 2, 3].map((i) => line(60, 34 + i * 16, 50) + line(130, 34 + i * 16, 50)).join('')],
  ],
  'prog-ai-een-ai-die-zelf-test': [
    [['Eerst de voorbeelden, dan de code.', 'First the examples, then the code.'],
      box(20, 30, 90, 60, 'hot') + tx(65, 54, '50 → 45', 'mid tiny') + tx(65, 72, '49 → 49', 'mid tiny') + arrow(116, 60, 140, 60) + box(146, 30, 74, 60, 'paper')],
    [['De AI schrijft, test en herstelt tot alles slaagt.', 'The AI writes, tests and fixes until everything passes.'],
      '<circle cx="120" cy="60" r="40" class="w" fill="none"/>' + [[L('schrijf', 'write'), 120, 22], [L('test', 'test'), 166, 84], [L('herstel', 'fix'), 74, 84]].map(([x, a, b]) => box(+a - 30, +b - 12, 60, 22, 'paper') + tx(+a, +b + 3, String(x), 'mid tiny')).join('')],
    [['De test aanpassen maakt alles groen, maar de fout blijft.', 'Changing the test turns everything green, but the bug stays.'],
      box(20, 34, 90, 52, 'paper') + tx(65, 58, L('test', 'test'), 'mid tiny') + tx(65, 76, '45 → 50', 'mid tiny') + '<path d="M20 34l90 52" class="redflag"/>' + box(130, 34, 90, 52, 'hot') + tx(175, 64, L('code', 'code'), 'mid tiny')],
    [['Voor stappen die je niet terugdraait, vraagt hij jou eerst.', 'For steps you cannot undo, it asks you first.'],
      box(40, 26, 160, 68, 'paper') + tx(120, 50, L('Bestanden wissen?', 'Delete files?'), 'mid tiny') + box(60, 64, 50, 20, 'hot') + tx(85, 78, L('ja', 'yes'), 'mid tiny') + box(130, 64, 50, 20, 'part') + tx(155, 78, L('nee', 'no'), 'mid tiny')],
  ],
  'prog-ai-veilig-met-code-van-ai': [
    [['Het werkt, maar is het ook veilig?', 'It works, but is it safe too?'],
      box(30, 24, 180, 72, 'screen') + tx(90, 66, '✓', 'mid big') + tx(160, 66, '?', 'mid big')],
    [['Een wachtwoord in de code ziet iedereen.', 'A password in the code is seen by everyone.'],
      box(20, 24, 120, 72, 'paper') + box(30, 50, 100, 18, 'hot') + tx(80, 63, '••••••', 'mid tiny') + [0, 1, 2].map((i) => '<circle cx="' + (170 + i * 22) + '" cy="60" r="8" class="part"/>').join('')],
    [['Wat iemand typt, mag nooit zelf een opdracht worden.', 'What someone types must never become an instruction itself.'],
      box(14, 40, 90, 36, 'paper') + tx(59, 62, L('naam', 'name'), 'mid tiny') + arrow(108, 58, 136, 58) + server(150, 26) + '<path d="M140 30l80 70" class="redflag"/>'],
    [['Een tweede blik vindt vaak iets wat de eerste miste.', 'A second look often finds what the first missed.'],
      box(20, 24, 120, 72, 'paper') + [0, 1, 2, 3].map((i) => line(30, 40 + i * 14, 96)).join('') + '<circle cx="178" cy="54" r="22" class="w" fill="none"/><path d="M194 70l20 20" class="w"/>'],
  ],
};
