import { codeles } from '../../codeles.ts';
import { P, digitOn } from './hulp.ts';

export default codeles({
  slug: 'teller', hoofdstuk: 'herhalen',
  titel: ['De tikteller', 'The tap counter'],
  doel: ['Tel hoe vaak je op A drukt. Met B begin je weer bij 0.', 'Count how often you press A. B starts again at 0.'],
  wat: ['Je maakt een teller, zoals een kassa of een stappenteller. Daarvoor moet het bordje een getal onthouden.', 'You make a counter, like a till or a step counter. For that the board has to remember a number.'],
  leer: ['Een variabele is een vakje in het geheugen met een naam. Je kunt er een getal in zetten en het verhogen.', 'A variable is a box in memory with a name. You can put a number in it and increase it.'],
  stappen: [
    { text: ['Zet in Bij start het blok Zet tellen op 0, en daaronder Toon getal met tellen.', 'Put the block Set count to 0 in On start, and below it Show number with count.'], why: ['Zo begint je teller op 0, en zie je dat ook. tellen is een variabele: een vakje met een naam, waar één getal in past. Zonder beginwaarde weet je niet waar je begint.', 'This way your counter starts at 0, and you see that too. tellen is a variable: a box with a name that holds one number. Without a starting value you do not know where you begin.'] },
    { text: ['Zet in Bij knop A het blok Verhoog tellen met 1, en daaronder Toon getal met tellen.', 'Put the block Change count by 1 in On button A, and below it Show number with count.'], why: ['Verhogen haalt het getal uit het vakje, telt er 1 bij op en zet het terug. Het tweede blok laat de nieuwe stand meteen zien. Laat je het weg, dan telt het bordje wel, maar zie je daar niets van.', 'Changing takes the number out of the box, adds 1 and puts it back. The second block shows the new count right away. If you leave it out, the board still counts, but you see nothing of it.'] },
    { text: ['Zet in Bij knop B het blok Zet tellen op 0 en Toon getal met tellen.', 'Put Set count to 0 and Show number with count in On button B.'], why: ['Een reset zet de teller terug, zoals de 0-knop van een rekenmachine. Zetten gooit weg wat er in het vakje stond en schrijft er 0 in. Daarna begint knop A gewoon weer bij 1.', 'A reset puts the counter back, like the 0 button of a calculator. Setting throws away what was in the box and writes 0 in it. After that button A simply starts at 1 again.'] },
  ],
  snap: ['Het bordje onthoudt het getal in een variabele, net zoals jouw register in Computer bouwen een getal vasthield. Elke druk op A haalt het getal op, telt 1 erbij en bewaart het weer.', 'The board remembers the number in a variable, just like your register in Build a computer held on to a number. Every press of A fetches the number, adds 1 and stores it again.'],
  uitdaging: ['Laat knop B één aftrekken in plaats van naar 0 gaan. Wat gebeurt er onder de 0?', 'Make button B subtract one instead of going to 0. What happens below 0?'],
  echt: ['Druk op A en zie het getal steeds één hoger worden. B zet het terug op 0.', 'Press A and watch the number go up by one each time. B sets it back to 0.'],
  niveaus: {
    bouwer: { learn: ['Variabelen: een naam voor een plek in het werkgeheugen, met toekennen en ophogen.', 'Variables: a name for a place in working memory, with assigning and incrementing.'], snap: ['tellen += 1 is lezen, optellen en terugschrijven. De processor doet dat met zijn rekeneenheid en een register.', 'count += 1 is read, add and write back. The processor does that with its arithmetic unit and a register.'] },
    maker: { learn: ['Globale toestand in een superloop en read-modify-write op een variabele.', 'Global state in a superloop and read-modify-write on a variable.'], snap: ['De variabele staat buiten alle functies (globaal), dus de lus en alle handlers delen hem. Bij echte interrupts zou read-modify-write een race kunnen geven; hier niet, omdat alles in dezelfde lus wordt afgehandeld.', 'The variable lives outside all functions (global), so the loop and all handlers share it. With real interrupts read-modify-write could race; not here, because everything is handled in the same loop.'] },
  },
  invoer: ['A', 'B'],
  oplossing: P({
    start: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }],
    knopA: [{ k: 'verhoog', n: 'tellen', e: { k: 'getal', v: 1 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }],
    knopB: [{ k: 'zet', n: 'tellen', e: { k: 'getal', v: 0 } }, { k: 'toongetal', e: { k: 'var', n: 'tellen' } }],
  }),
  controle: (fresh) => {
    const r = fresh(); r.advance(200);
    for (let i = 1; i <= 3; i++) { r.press('A'); r.advance(300); if (digitOn(r) !== i) return ['Na ' + i + ' keer op A drukken zou er ' + i + ' moeten staan. Verhoog je de variabele met 1 en laat je hem daarna zien?', 'After pressing A ' + i + ' times it should say ' + i + '. Do you change the variable by 1 and show it afterwards?']; }
    r.press('B'); r.advance(300);
    if (digitOn(r) !== 0) return ['Na B zou er 0 moeten staan. Zet de variabele in Bij knop B op 0 en laat hem zien.', 'After B it should say 0. Set the variable to 0 in On button B and show it.'];
    r.press('A'); r.advance(300);
    return digitOn(r) === 1 ? null : ['Na B en daarna A zou er 1 moeten staan. Zet B dezelfde variabele terug als die A verhoogt?', 'After B and then A it should say 1. Does B reset the same variable that A changes?'];
  },
  kern: [
    ["Een variabele is een vakje in het geheugen met een naam.","A variable is a box in memory with a name."],
    ["Je kunt er een getal in zetten en het verhogen.","You can put a number in it and increase it."],
    ["Het programma onthoudt de waarde, zodat je kunt tellen.","The program remembers the value, so you can count."],
  ],
});
