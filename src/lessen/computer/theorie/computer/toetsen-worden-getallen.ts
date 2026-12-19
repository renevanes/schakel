import { theorie } from '../../../theorie';

export default theorie({
  slug: "toetsen-worden-getallen",
  titel: ["Toetsen worden getallen", "Keys become numbers"],
  sub: ["Het toetsenbord", "The keyboard"],
  icoon: "cpu",
  les: "het-toetsenbord",
  kaarten: [
    {
      kop: ["Elke toets een nummer", "Every key a number"],
      tekst: ["Zestien toetsen passen precies in vier bits: 0 tot en met 15. Een toetsenchip ziet welke toets laag is en zegt zijn nummer.", "Sixteen keys fit exactly in four bits: 0 to 15. A key chip sees which key is low and says its number."]
    },
    {
      kop: ["Opschuiven", "Shifting along"],
      tekst: ["Bij elke toets schuift het getypte getal vier bits op: wat er stond wordt 16 keer zo groot, en de nieuwe toets komt erbij. Twee toetsen vullen zo één getal van 0 tot en met 255.", "At every key the typed number shifts up four bits: what was there becomes 16 times bigger, and the new key is added. Two keys fill one number from 0 to 255 this way."]
    },
    {
      kop: ["Stuiteren", "Bouncing"],
      tekst: ["Een knop maakt bij één druk een paar keer contact. Een stroomrem en een schijfje laten de computer even wachten, zodat één druk één toets is.", "A button makes contact a few times on one press. A brake and a disc make the computer wait a moment, so one press is one key."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 4 en 2", "Step by step: 4 and 2"],
      tekst: ["Je typt 4: het getal wordt 4. Je typt 2: de 4 schuift op en wordt 4 × 16 = 64, en de 2 komt erbij: 66. In lampjes is dat 0100 0010.", "You type 4: the number becomes 4. You type 2: the 4 moves up and becomes 4 × 16 = 64, and the 2 is added: 66. In lights that is 0100 0010."]
    },
    {
      kop: ["Waarom 16 en niet 10?", "Why 16 and not 10?"],
      tekst: ["Een toets is vier bits, en vier bits opschuiven maakt een getal 16 keer zo groot. Daarom zijn er 16 toetsen, van 0 tot en met 15. Voor 10 tot en met 15 schrijft men A tot F.", "A key is four bits, and shifting four bits makes a number 16 times as big. That is why the keypad has 16 keys, from 0 to 15. People often write 10 to 15 as A to F."]
    }
  ],
  vragen: [
    {
      q: ["Je typt 1 en daarna 8. Welk getal komt er?", "You type 1 and then 8. Which number do you get?"],
      opts: [
        ["24", "24"],
        ["18", "18"],
        ["9", "9"],
        ["8", "8"]
      ],
      a: 0,
      why: ["De eerste toets schuift vier bits op en wordt 16 keer zo groot: 1 × 16 = 16. Dan komt de 8 erbij: 16 + 8 = 24.", "The first key shifts up four bits and becomes 16 times bigger: 1 × 16 = 16. Then the 8 is added: 16 + 8 = 24."]
    },
    {
      q: ["Je drukt toets 3 en toets 12 tegelijk in. Wat geeft de toetsenchip door?", "You press key 3 and key 12 at the same time. What does the key chip pass on?"],
      opts: [
        ["12: de hoogste wint", "12: the highest wins"],
        ["3: de laagste wint", "3: the lowest wins"],
        ["15: ze tellen op", "15: they add up"],
        ["0: tegelijk drukken telt niet als invoer", "0: pressing together does not count as input"]
      ],
      a: 0,
      why: ["De 74HC148 geeft voorrang aan de hoogste toets.", "The 74HC148 gives priority to the highest key."]
    },
    {
      q: ["Waarom zit er een schijfje bij de tik van het toetsenbord?", "Why is there a disc at the tick of the keyboard?"],
      opts: [
        ["Zodat één druk één tik is", "So one press is one tick"],
        ["Om stroom te sparen", "To save power"],
        ["Om de toetsen te laten oplichten", "To make the keys light up"],
        ["Om het getal alvast in het lettervenster te zetten", "To put the number in the character display in advance"]
      ],
      a: 0,
      why: ["Zonder schijfje stuitert de knop en schuift één druk soms twee keer.", "Without the disc the button bounces and one press sometimes shifts twice."]
    }
  ],
  kern: [
    ["Zestien toetsen passen precies in vier bits.", "Sixteen keys fit exactly into four bits."],
    ["Bij elke toets schuift het getal vier bits op en komt de nieuwe toets erbij.", "At each key the number shifts four bits and the new key is added."],
    ["Een knop stuitert bij één druk; een stroomrem en een condensator zorgen dat één druk één toets is.", "A button bounces with one press; a brake and a capacitor make sure one press is one key."]
  ]
});
