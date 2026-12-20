import { les } from '../../les';

export default les({
  slug: "bev-het-onkraakbare-kladblok",
  titel: ["Het onkraakbare kladblok", "The unbreakable notepad"],
  doel: ["Ontdek waarom één soort geheimschrift echt niet te kraken is, en waarom je de sleutel nooit twee keer mag gebruiken.", "Discover why one kind of secret writing really cannot be cracked, and why you must never use the key twice."],
  leer: ["Neem een sleutel van echt toeval die net zo lang is als het bericht, en combineer elk bit met ANDERS (XOR). Bij elke geheimtekst past dan elk bericht even goed, dus er valt niets te kraken. Maar gebruik je dezelfde sleutel twee keer, dan valt hij weg en lekken beide berichten.", "Take a key of real chance that is as long as the message, and combine every bit with XOR. Then every message fits every secret text equally well, so there is nothing to crack. But if you use the same key twice, it cancels out and both messages leak."],
  kaarten: [
    {
      kop: ["ANDERS als slot", "XOR as a lock"],
      tekst: ["ANDERS (XOR) geeft een 1 als twee bits verschillen, en een 0 als ze gelijk zijn. Doe je ANDERS met een sleutelbit, en daarna nog een keer met hetzelfde sleutelbit, dan heb je je oude bit terug. Dezelfde handeling sluit af en maakt open.", "XOR gives a 1 when two bits differ, and a 0 when they are the same. Do XOR with a key bit, and then once more with the same key bit, and you have your old bit back. The same action locks and unlocks."],
      bouwer: ["In formules: geheim = bericht ⊕ sleutel, en bericht = geheim ⊕ sleutel. Dat werkt omdat sleutel ⊕ sleutel = 0, en x ⊕ 0 = x. Een computer doet dit voor 64 bits tegelijk in één tik.", "In formulas: secret = message ⊕ key, and message = secret ⊕ key. That works because key ⊕ key = 0, and x ⊕ 0 = x. A computer does this for 64 bits at once in one tick."],
      maker: ["Is het sleutelbit echt toeval, half 0 en half 1, dan is het geheime bit dat ook, wat het bericht ook was. Dat is de kern van het bewijs: de geheimtekst zegt niets over het bericht.", "If the key bit is real chance, half 0 and half 1, then so is the secret bit, whatever the message was. That is the core of the proof: the secret text says nothing about the message."]
    },
    {
      kop: ["Elk bericht past", "Every message fits"],
      tekst: ["Stel dat je de geheimtekst QXF onderschept. Met de ene sleutel staat er AAN, met een andere UIT, met een derde HOI. Bij een kladblok is elke sleutel even waarschijnlijk. Je weet dus net zo weinig als voordat je de geheimtekst zag.", "Suppose you intercept the secret text QXF. With one key it says YES, with another NAY, with a third HEY. With a notepad every key is equally likely. So you know just as little as before you saw the secret text."],
      bouwer: ["Dit heet het one-time pad, het kladblok voor één keer. Spionnen kregen vroeger een boekje met rijen toevalsgetallen. Elke pagina gebruikten ze één keer en daarna verbrandden ze hem.", "This is called the one-time pad. Spies used to get a little book with rows of random numbers. They used each page once and then burned it."],
      maker: ["Claude Shannon bewees in 1949 dat dit perfecte geheimhouding geeft, en dat elke perfecte methode een sleutel nodig heeft die minstens zo lang is als het bericht. Korter kan dus niet, als je perfect wilt.", "Claude Shannon proved in 1949 that this gives perfect secrecy, and that every perfect method needs a key at least as long as the message. So shorter is impossible, if you want perfect."]
    },
    {
      kop: ["Nooit twee keer", "Never twice"],
      tekst: ["Gebruik je dezelfde sleutel voor twee berichten, dan kan iemand de twee geheimteksten met ANDERS combineren. De sleutel valt dan weg, en wat overblijft is bericht 1 ANDERS bericht 2. Daar zitten weer de patronen van de taal in, en dan kun je weer puzzelen.", "If you use the same key for two messages, someone can combine the two secret texts with XOR. The key then cancels out, and what is left is message 1 XOR message 2. That again holds the patterns of the language, and then you can puzzle again."],
      bouwer: ["De Sovjet-Unie gebruikte in de jaren veertig sommige pagina’s twee keer, omdat het maken van toeval niet bijhield. Amerikaanse krakers ontdekten dat en lazen daarna duizenden berichten. Dat project heette Venona.", "In the 1940s the Soviet Union used some pages twice, because making chance could not keep up. American crackers discovered that and then read thousands of messages. That project was called Venona."],
      maker: ["(b1 ⊕ s) ⊕ (b2 ⊕ s) = b1 ⊕ b2. Raad je een stukje van bericht 1, bijvoorbeeld een aanhef, dan rolt op dezelfde plek een stukje van bericht 2 eruit. Zo groeit het gat stap voor stap.", "(m1 ⊕ k) ⊕ (m2 ⊕ k) = m1 ⊕ m2. If you guess a piece of message 1, such as a greeting, a piece of message 2 drops out at the same place. That way the gap grows step by step."]
    },
    {
      kop: ["Waarom niet altijd?", "Why not always?"],
      tekst: ["Als het kladblok perfect is, waarom gebruikt niet alles het? Omdat je eerst een sleutel net zo groot als al je berichten veilig bij de ander moet krijgen. Voor een film van een paar gigabyte moet je dan eerst een paar gigabyte sleutel overbrengen.", "If the notepad is perfect, why is it not used for everything? Because you first have to get a key as big as all your messages safely to the other person. For a film of a few gigabytes you would first have to hand over a few gigabytes of key."],
      bouwer: ["Echte versleuteling maakt daarom van een korte sleutel van 256 bits een lange rij die op toeval lijkt. Die rij gaat met ANDERS over het bericht. Zo werkt een stroomcijfer (stream cipher), en zo werkt ook AES in een van zijn standen.", "Real encryption therefore turns a short key of 256 bits into a long row that looks like chance. That row is combined with the message using XOR. That is how a stream cipher works, and so does AES in one of its modes."],
      maker: ["Dan is het niet meer perfect, maar wel praktisch onkraakbaar: om het te kraken moet je de korte sleutel vinden, en die heeft 2²⁵⁶ mogelijkheden. Het gevaar van twee keer dezelfde rij blijft wel: daarom gaat er bij elk bericht een nieuw startgetal (nonce) mee.", "Then it is no longer perfect, but practically unbreakable: to crack it you must find the short key, which has 2²⁵⁶ possibilities. The danger of the same row twice stays though: that is why a new starting number (nonce) goes along with every message."]
    },
    {
      kop: ["Een voorbeeld met bits", "An example with bits"],
      tekst: ["Het bericht is 1100, de sleutel 1010. ANDERS geeft per bit: 1 en 1 is 0, 1 en 0 is 1, 0 en 1 is 1, 0 en 0 is 0. De geheimtekst is 0110. Doe nog een keer ANDERS met 1010, en je krijgt 1100 terug.", "The message is 1100, the key 1010. XOR gives per bit: 1 and 1 is 0, 1 and 0 is 1, 0 and 1 is 1, 0 and 0 is 0. The secret text is 0110. Do XOR with 1010 once more, and you get 1100 back."],
      bouwer: ["Was de sleutel 0110 geweest, dan had de geheimtekst bij het bericht 0000 gehoord. Bij 1111 hoort weer een andere sleutel. Elke combinatie van vier bits is mogelijk, en dat is precies waarom het veilig is.", "Had the key been 0110, the secret text would have belonged to the message 0000. Another key belongs to 1111. Every combination of four bits is possible, and that is exactly why it is safe."],
      maker: ["In een computer is dit één instructie en één poort per bit: de 74HC86 heeft vier ANDERS-poorten, genoeg om vier bits tegelijk te versleutelen. Het moeilijke deel is nooit het rekenen, maar het maken en delen van de sleutel.", "In a computer this is one instruction and one gate per bit: the 74HC86 has four XOR gates, enough to encrypt four bits at once. The hard part is never the calculation, but making and sharing the key."]
    }
  ],
  proef: {
    w: "kladblok",
    kop: ["Proefje: elk bericht past", "Try it: every message fits"],
    tekst: ["Dit is een onderschepte geheimtekst van drie letters, elk vijf bits. Zet de bits van de sleutel aan en uit. Laat dezelfde geheimtekst eerst het ene woord zeggen, en daarna het andere.", "This is an intercepted secret text of three letters, each five bits. Turn the bits of the key on and off. Make the same secret text say the first word, and then the other."],
    opdracht: ["Laat de geheimtekst allebei de woorden zeggen.", "Make the secret text say both words."]
  },
  vragen: [
    {
      q: ["Waarom is een kladblok met echt toeval niet te kraken?", "Why can a notepad with real chance not be cracked?"],
      opts: [
        ["Bij de geheimtekst past elk bericht even goed", "Every message fits the secret text equally well"],
        ["De geheimtekst is langer dan elk bericht dat je kent", "The secret text is longer than any message you know"],
        ["Niemand weet hoe ANDERS precies werkt met bits", "Nobody knows exactly how XOR works with bits"],
        ["De geheimtekst bestaat alleen uit nullen en enen", "The secret text consists only of zeros and ones"]
      ],
      a: 0,
      why: ["Elke sleutel is even waarschijnlijk, dus je leert niets over het bericht.", "Every key is equally likely, so you learn nothing about the message."]
    },
    {
      q: ["Wat gebeurt er als je een sleutel van een kladblok twee keer gebruikt?", "What happens when you use a notepad key twice?"],
      opts: [
        ["De sleutel valt weg als je de geheimteksten combineert", "The key cancels out when you combine the secret texts"],
        ["De berichten worden juist twee keer zo goed beschermd", "The messages are protected twice as well instead"],
        ["De tweede geheimtekst wordt dan onleesbaar voor iedereen", "The second secret text becomes unreadable for everyone"],
        ["Er gebeurt niets, zolang de berichten anders zijn", "Nothing happens, as long as the messages differ"]
      ],
      a: 0,
      why: ["b1 ⊕ s ⊕ b2 ⊕ s = b1 ⊕ b2: de patronen van de taal komen terug.", "m1 ⊕ k ⊕ m2 ⊕ k = m1 ⊕ m2: the patterns of the language come back."]
    },
    {
      q: ["Waarom gebruikt je telefoon geen kladblok voor alles?", "Why does your phone not use a notepad for everything?"],
      opts: [
        ["Je moet eerst een sleutel zo groot als al je berichten delen", "You first have to share a key as big as all your messages"],
        ["ANDERS met lange rijen bits is veel te traag voor een telefoon", "XOR with long rows of bits is far too slow for a phone"],
        ["Een kladblok werkt alleen met letters en niet met foto’s", "A notepad only works with letters and not with photos"],
        ["Een kladblok is wel te kraken met een snelle computer", "A notepad can be cracked with a fast computer after all"]
      ],
      a: 0,
      why: ["Het rekenen is makkelijk, het delen van zoveel sleutel niet.", "The calculation is easy, sharing that much key is not."]
    }
  ],
  kern: [
    ["ANDERS met dezelfde sleutel twee keer geeft je oude bit terug: één handeling sluit af en maakt open.", "XOR with the same key twice gives your old bit back: one action locks and unlocks."],
    ["Bij een kladblok past elk bericht bij de geheimtekst, dus die verraadt niets.", "With a notepad every message fits the secret text, so it gives nothing away."],
    ["Het kladblok werkt alleen als de sleutel echt toeval is, even lang als het bericht en nooit opnieuw gebruikt wordt.", "The notepad only works if the key is real chance, as long as the message and never used again."]
  ]
});
