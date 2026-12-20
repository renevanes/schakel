import { les } from '../../les';

export default les({
  slug: "bev-geheimschrift-door-de-eeuwen",
  titel: ["Geheimschrift door de eeuwen", "Secret writing through the ages"],
  doel: ["Ontdek waarom geheimschrift met een vaste vervanging altijd uitlekt, en hoe een sleutelwoord het eeuwenlang beter maakte.", "Discover why secret writing with a fixed swap always leaks, and how a key word made it better for centuries."],
  leer: ["Wie letters steeds op dezelfde manier vervangt, laat de patronen van de taal staan. Tel je de letters, dan zie je de sleutel. Een sleutelwoord wisselt de verschuiving per letter, zodat de telling plat wordt. Ook dat werd gekraakt, toen iemand ontdekte hoe je de lengte van het sleutelwoord vindt.", "If you always replace letters the same way, the patterns of the language stay. Count the letters and you see the key. A key word changes the shift for every letter, so the count goes flat. That was cracked too, once someone found out how to find the length of the key word."],
  kaarten: [
    {
      kop: ["Elke letter een andere", "Every letter a different one"],
      tekst: ["Letters verschuiven geeft maar 25 sleutels. Je kunt ook elke letter door een willekeurige andere vervangen: A wordt Q, B wordt M, en zo verder. Dan zijn er meer sleutels dan er zandkorrels op aarde zijn. Toch was ook dit geheimschrift binnen een paar uur te lezen.", "Shifting letters gives only 25 keys. You can also replace every letter with a random other one: A becomes Q, B becomes M, and so on. Then there are more keys than there are grains of sand on earth. Still, this secret writing could be read within a few hours."],
      bouwer: ["Zo’n vaste vervanging heet een substitutiecijfer. Het aantal sleutels is 26 × 25 × 24 × … × 1, een getal van 27 cijfers. Alle sleutels proberen kan niet, maar dat hoeft ook niet: de taal zelf verraadt de sleutel.", "Such a fixed swap is called a substitution cipher. The number of keys is 26 × 25 × 24 × … × 1, a number with 27 digits. Trying every key is impossible, but it is not needed either: the language itself gives the key away."],
      maker: ["Veel sleutels is dus niet genoeg. Een goed geheimschrift moet ook alle patronen uitwissen. Dat is de les die elke versleuteling sindsdien heeft geleerd: de sleutelruimte moet groot zijn én de geheimtekst moet eruitzien als toeval.", "So many keys is not enough. A good cipher must also wipe out every pattern. That is the lesson every encryption has learned since: the key space must be large and the secret text must look like chance."]
    },
    {
      kop: ["Letters tellen", "Counting letters"],
      tekst: ["In het Nederlands is de E de letter die je het vaakst ziet, daarna de N. Vervang je elke E door een Q, dan is de Q in de geheimtekst ineens de vaakste letter. Zo vind je de ene letter na de andere, net als bij een puzzel.", "In English the E is the letter you see most often, then the T. If you replace every E with a Q, the Q suddenly becomes the most common letter in the secret text. That way you find one letter after another, just like a puzzle."],
      bouwer: ["Letters tellen heet frequentieanalyse. De Arabische geleerde Al-Kindi beschreef het al rond het jaar 850. Ook paren als CH en IJ en korte woorden als DE en EEN helpen: die herken je terug in de geheimtekst.", "Counting letters is called frequency analysis. The Arab scholar Al-Kindi already described it around the year 850. Pairs like TH and short words like THE and AND help too: you recognise them in the secret text."],
      maker: ["Hoe langer de geheimtekst, hoe beter het tellen werkt. Een paar honderd letters is meestal genoeg. Mary Stuart betaalde er in 1587 met haar leven voor: haar versleutelde brieven over een samenzwering uit 1586 werden zo gelezen.", "The longer the secret text, the better counting works. A few hundred letters is usually enough. In 1587 it cost Mary, Queen of Scots, her life: her encrypted letters about a plot from 1586 were read this way."]
    },
    {
      kop: ["Een sleutelwoord", "A key word"],
      tekst: ["Het slimme idee: schuif niet elke letter even ver. Neem een sleutelwoord, zoals KAT. De eerste letter schuift 10 plekken (K), de tweede 0 (A), de derde 19 (T), en dan begin je weer bij K. Dezelfde E wordt zo de ene keer een O en de andere keer een X.", "The clever idea: do not shift every letter by the same amount. Take a key word, like CAT. The first letter shifts 2 places (C), the second 0 (A), the third 19 (T), and then you start at C again. The same E then becomes a G one time and an X another time."],
      bouwer: ["Dit heet het Vigenèrecijfer, naar een Franse diplomaat uit de zestiende eeuw. Omdat elke letter op meer manieren versleuteld wordt, wordt de telling plat: geen letter springt er nog uit. Het heette driehonderd jaar lang het onkraakbare geheimschrift.", "This is called the Vigenère cipher, after a French diplomat from the sixteenth century. Because every letter is encrypted in more than one way, the count goes flat: no letter stands out any more. For three hundred years it was called the unbreakable cipher."],
      maker: ["Wiskundig is het letters verschuiven met een sleutel die met een vaste periode herhaalt: geheim[i] = klaar[i] + sleutel[i mod p], met rest na delen door 26. Die herhaling is de zwakke plek.", "Mathematically it is shifting letters with a key that repeats with a fixed period: secret[i] = plain[i] + key[i mod p], keeping the remainder after dividing by 26. That repetition is the weak spot."]
    },
    {
      kop: ["Toch gekraakt", "Cracked anyway"],
      tekst: ["Weet je hoe lang het sleutelwoord is, dan valt de geheimtekst in stukjes uiteen. Bij een woord van drie letters is elke derde letter met dezelfde letter verschoven. Voor elk stukje werkt letters tellen dan weer gewoon.", "If you know how long the key word is, the secret text falls apart into pieces. With a three-letter word, every third letter was shifted by the same letter. For each piece, counting letters works as usual again."],
      bouwer: ["De lengte vind je met herhalingen. Staat het woord DE twee keer op een plek waar ook het sleutelwoord gelijk valt, dan staat er twee keer hetzelfde in de geheimtekst. De afstand daartussen is een veelvoud van de lengte van het sleutelwoord.", "You find the length with repeats. If the word THE appears twice at places where the key word lines up the same way, the same thing appears twice in the secret text. The distance between them is a multiple of the length of the key word."],
      maker: ["Charles Babbage kraakte het rond 1854, Friedrich Kasiski schreef de methode in 1863 op. Bij een sleutel die net zo lang is als het bericht en nooit herhaalt, werkt deze truc niet meer. Dat idee komt terug bij het onkraakbare kladblok.", "Charles Babbage cracked it around 1854, Friedrich Kasiski wrote the method down in 1863. With a key as long as the message that never repeats, this trick no longer works. That idea comes back with the unbreakable notepad."]
    },
    {
      kop: ["Een voorbeeld: twee keer dezelfde E", "An example: the same E twice"],
      tekst: ["Versleutel EEEE met het sleutelwoord KAT. De eerste E schuift 10 plekken en wordt een O. De tweede schuift 0 en blijft E. De derde schuift 19 en wordt X. De vierde schuift weer 10: O. Je krijgt OEXO. Vier dezelfde letters, en toch geen vast patroon.", "Encrypt EEEE with the key word CAT. The first E shifts 2 places and becomes a G. The second shifts 0 and stays E. The third shifts 19 and becomes X. The fourth shifts 2 again: G. You get GEXG. Four identical letters, and still no fixed pattern."],
      bouwer: ["Kijk wel naar de eerste en de vierde letter: allebei O. Na drie letters herhaalt de sleutel, en dan herhaalt de geheimtekst ook. Precies die herhaling zoekt iemand die kraakt.", "Do look at the first and the fourth letter: both G. After three letters the key repeats, and then the secret text repeats too. That repetition is exactly what someone cracking it looks for."],
      maker: ["Met tellen per kolom is de sleutel snel terug te vinden. Neem alle letters op plek 1, 4, 7 en zo verder: de vaakste is waarschijnlijk een versleutelde E. Het verschil met E is de eerste letter van de sleutel.", "With counting per column the key is quick to find. Take all letters at places 1, 4, 7 and so on: the most common one is probably an encrypted E. The difference from E is the first letter of the key."]
    }
  ],
  proef: {
    w: "sleutelwoord",
    kop: ["Proefje: vind het sleutelwoord", "Try it: find the key word"],
    tekst: ["Dit bericht is versleuteld met een sleutelwoord van drie letters. Draai elke letter van de sleutel tot je het bericht kunt lezen. Tip: in elke kolom staat de E vaak.", "This message was encrypted with a key word of three letters. Turn each letter of the key until you can read the message. Tip: the E appears often in every column."],
    opdracht: ["Vind alle drie letters van de sleutel en lees het bericht.", "Find all three letters of the key and read the message."]
  },
  vragen: [
    {
      q: ["Waarom is een vaste vervanging van letters makkelijk te kraken, ook met heel veel sleutels?", "Why is a fixed swap of letters easy to crack, even with a huge number of keys?"],
      opts: [
        ["De vaakste letters van de taal blijven zichtbaar", "The most common letters of the language stay visible"],
        ["Een computer probeert al die sleutels in een paar uur", "A computer tries all those keys in a few hours"],
        ["De sleutel staat altijd in de eerste regel van het bericht", "The key always sits in the first line of the message"],
        ["Een vervangen letter lijkt altijd op de echte letter", "A swapped letter always looks like the real letter"]
      ],
      a: 0,
      why: ["Tellen verraadt de sleutel: de vaakste letter in de geheimtekst is waarschijnlijk een E.", "Counting gives the key away: the most common letter in the secret text is probably an E."]
    },
    {
      q: ["Wat maakt een sleutelwoord sterker dan één vaste verschuiving?", "What makes a key word stronger than one fixed shift?"],
      opts: [
        ["Dezelfde letter wordt op meer manieren versleuteld", "The same letter is encrypted in more than one way"],
        ["Het bericht wordt korter, dus valt er minder te tellen", "The message gets shorter, so there is less to count"],
        ["Het alfabet krijgt er een paar geheime letters bij", "The alphabet gets a few secret letters added"],
        ["De ontvanger hoeft de sleutel dan niet te weten", "The receiver then does not need to know the key"]
      ],
      a: 0,
      why: ["Daardoor wordt de telling plat en springt geen letter er nog uit.", "That makes the count flat, so no letter stands out any more."]
    },
    {
      q: ["Zet op volgorde hoe je een sleutelwoord kraakt.", "Put in order how you crack a key word."],
      opts: [
        ["Zoek stukjes die twee keer in de geheimtekst staan", "Look for bits that appear twice in the secret text"],
        ["Leid uit hun afstand de lengte van het sleutelwoord af", "Work out the length of the key word from their distance"],
        ["Splits de geheimtekst in kolommen met dezelfde verschuiving", "Split the secret text into columns with the same shift"],
        ["Tel per kolom de letters en vind zo elke letter van de sleutel", "Count the letters per column and so find each letter of the key"]
      ],
      why: ["Eerst de lengte, dan per kolom gewoon letters tellen.", "First the length, then simply count letters per column."],
      kind: "order"
    }
  ],
  kern: [
    ["Vervang je elke letter door een vaste andere, dan verraadt het tellen van letters de sleutel.", "If you replace each letter by a fixed other one, counting letters gives the key away."],
    ["Met een sleutelwoord schuift dezelfde letter steeds anders, zodat letters tellen niet meer direct werkt.", "With a key word the same letter shifts differently each time, so counting letters no longer works directly."],
    ["Wie de lengte van het sleutelwoord vindt, kan elk stukje weer met letters tellen kraken.", "Whoever finds the length of the key word can crack each piece by counting letters again."]
  ]
});
