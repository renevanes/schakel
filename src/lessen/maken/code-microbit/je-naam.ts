import { codeles } from '../../codeles.ts';
import { P, seen } from './hulp.ts';

export default codeles({
  slug: 'je-naam', hoofdstuk: 'lichtjes',
  titel: ['Je naam in lichtjes', 'Your name in lights'],
  doel: ['Laat je naam steeds over het scherm lopen.', 'Make your name keep scrolling across the screen.'],
  wat: ['Op 25 lichtjes past maar één letter. Daarom schuift het bordje je tekst als een lichtkrant voorbij.', 'Only one letter fits on 25 lights. So the board slides your text past like a news ticker.'],
  leer: ['Tekst bestaat voor een computer uit letters na elkaar. Het bordje tekent elke letter met lichtjes.', 'To a computer, text is letters one after another. The board draws each letter with lights.'],
  stappen: [
    { text: ['Zet in Steeds het blok Laat tekst lopen.', 'Put the block Scroll text in Forever.'], why: ['In Steeds begint je naam opnieuw als hij voorbij is. Een woord past niet in één keer op 25 lichtjes. Daarom schuift de tekst letter voor letter voorbij.', 'In Forever your name starts again when it has passed. A word does not fit on 25 lights all at once. That is why the text slides past letter by letter.'] },
    { text: ['Tik op de tekst in het blok en typ je naam.', 'Tap the text in the block and type your name.'], why: ['Een computer slaat letters op als getallen. Het bordje weet bij elk getal welke lichtjes aan moeten. Een lange naam duurt langer, omdat elke letter helemaal voorbij moet schuiven. Daarna begint Steeds weer bij de eerste letter.', 'A computer stores letters as numbers. For each number the board knows which lights must be on. A long name takes longer, because every letter has to slide past completely. Then Forever starts at the first letter again.'] },
  ],
  snap: ['Elke letter is een plaatje van 5 bij 5. Het bordje zet al je letters naast elkaar en schuift het scherm er kolom voor kolom overheen. Zo zie je een lange tekst op een klein scherm.', 'Each letter is a 5 by 5 picture. The board puts all your letters side by side and slides the screen over them column by column. That way you see a long text on a small screen.'],
  uitdaging: ['Zet een plaatje tussen twee keer je naam. Kun je het een begin en een eind geven?', 'Put a picture between your name twice. Can you give it a beginning and an end?'],
  echt: ['Je naam loopt van rechts naar links over je bordje.', 'Your name scrolls from right to left across your board.'],
  niveaus: {
    bouwer: { learn: ['Een string is een reeks tekens; elk teken wordt via een lettertype omgezet naar een patroon van pixels.', 'A string is a sequence of characters; each character is turned into a pixel pattern through a font.'], snap: ['Achter elke letter zit een getal (de tekencode). Het bordje zoekt bij elke code een patroon van 5 bij 5 op in zijn lettertype en schuift dat elke 150 ms één kolom op.', 'Behind every letter is a number (the character code). For each code the board looks up a 5 by 5 pattern in its font and shifts it one column every 150 ms.'] },
    maker: { learn: ['display.scroll(): per teken opzoeken in het lettertype en horizontaal schuiven over een framebuffer.', 'display.scroll(): looking up each character in the font and scrolling horizontally over a framebuffer.'], snap: ['display.scroll() rendert de string naar een brede bitmap en schuift een venster van 5 kolommen erover, standaard met 150 ms per stap. Tekens buiten het lettertype verschijnen als vraagteken.', 'display.scroll() renders the string into a wide bitmap and slides a 5-column window over it, by default 150 ms per step. Characters outside the font appear as a question mark.'] },
  },
  invoer: [],
  oplossing: P({ steeds: [{ k: 'tekst', t: 'SAM' }] }),
  controle: (fresh) => {
    const s = seen(fresh(), 6000);
    return s.length > 12 ? null : ['Er loopt geen tekst over het scherm. Zet Laat tekst lopen in Steeds en typ je naam erin.', 'No text scrolls across the screen. Put Scroll text in Forever and type your name in it.'];
  },
  kern: [
    ["Tekst is voor een computer een rij letters na elkaar.","To a computer text is a row of letters one after another."],
    ["Het bordje tekent elke letter met lichtjes.","The board draws each letter with lights."],
    ["Past de tekst niet op het scherm, dan schuift hij voorbij.","If the text does not fit on the screen, it scrolls past."],
  ],
});
