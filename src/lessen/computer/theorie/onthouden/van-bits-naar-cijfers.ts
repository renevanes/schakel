import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "van-bits-naar-cijfers",
  titel: ["Van lampjestaal naar cijfers", "From the language of lights to digits"],
  sub: ["Tellen tot het klopt", "Counting until it is right"],
  icoon: "bits",
  les: "drie-cijfers-op-een-rij",
  kaarten: [
    {
      kop: ["Lastig te lezen", "Hard to read"],
      tekst: ["11001000 is 200, maar dat zie je niet zomaar. Mensen lezen liever gewone cijfers. Daarom zet je rekenmachine het om. Je kunt het wel zelf narekenen: 128 + 64 + 8 is 200. Maar bij elke som zo zitten tellen is niet te doen, en dat vertalen is juist werk waar een machine goed in is.", "11001000 is 200, but you cannot see that at a glance. People prefer to read ordinary digits. So your calculator converts it. You can work it out yourself: 128 + 64 + 8 is 200. But counting like that with every sum is hopeless, and that translating is just the kind of work a machine is good at."]
    },
    {
      kop: ["Tellen tot het klopt", "Counting until it is right"],
      tekst: ["Een kopie van het getal telt af naar 0. Bij elke stap telt de tienteller één op. Na 9 krijgt de buurman een tik: zo wordt 9 + 1 een 10. Het is als een pot knikkers overtellen: je haalt er steeds één uit en zet een streepje. Is de pot leeg, dan staat op je blaadje hoeveel erin zaten, in cijfers die je wel kunt lezen.", "A copy of the number counts down to 0. At every step the tens counter counts up by one. After 9 the neighbour gets a tick: that is how 9 + 1 becomes 10. It is like counting a jar of marbles: you take one out each time and make a mark. When the jar is empty, your paper shows how many were in it, in digits you can read."]
    },
    {
      kop: ["Een vasthouder", "A holder"],
      tekst: ["Tijdens het tellen springen de cijfers heel snel. Een vasthouder laat het nieuwe getal pas zien als het tellen klaar is. Zo zie je niets flikkeren. Een bakker doet de deur ook pas open als alles in de vitrine ligt. Achter de schermen mag het rommelig zijn, zolang wat je ziet maar klopt.", "While counting, the digits jump very fast. A holder only shows the new number when the counting is done. So you see nothing flicker. A baker also only opens the door when everything is in the display. Behind the scenes it may be messy, as long as what you see is right."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 23", "Step by step: 23"],
      tekst: ["De kopie staat op 23 en telt af. De eenheden tellen 1, 2, tot 9, en dan 0 met een tik voor de tientallen. Na 23 stappen staan er 2 tientallen en 3 eenheden: 23. Voor 255 zijn het dus 255 stappen. Dat klinkt traag, maar met een snelle tikker merk je er niets van: het is klaar voordat je je vinger van de knop hebt.", "The copy shows 23 and counts down. The ones count 1, 2, up to 9, and then 0 with a tick for the tens. After 23 steps there are 2 tens and 3 ones: 23. So for 255 it takes 255 steps. That sounds slow, but with a fast ticker you notice nothing: it is finished before your finger is off the button."]
    },
    {
      kop: ["Het kan ook met delen", "It also works by dividing"],
      tekst: ["Deel door 10 en de rest is het laatste cijfer. 237 : 10 = 23, rest 7. 23 : 10 = 2, rest 3. Zo krijg je 2, 3 en 7. Een processor met een deelopdracht doet het zo. De cijfers komen er van achter naar voren uit, dus je leest ze omgekeerd. Drie delingen in plaats van 237 stappen: dat scheelt flink.", "Divide by 10 and the remainder is the last digit. 237 ÷ 10 = 23, remainder 7. 23 ÷ 10 = 2, remainder 3. That gives 2, 3 and 7. A processor with a divide instruction does it this way. The digits come out from back to front, so you read them in reverse. Three divisions instead of 237 steps: that makes quite a difference."]
    }
  ],
  vragen: [
    {
      q: ["Een tienteller staat op 9 en krijgt een tik. Wat gebeurt er?", "A tens counter is at 9 and gets a tick. What happens?"],
      opts: [
        ["Hij wordt 0 en de buurman telt één op", "It becomes 0 and the neighbour counts up by one"],
        ["Hij wordt 10", "It becomes 10"],
        ["Er gebeurt niets", "Nothing happens"],
        ["Hij wordt 0, maar de buurman blijft staan", "It becomes 0, but its neighbour stays unchanged"]
      ],
      a: 0,
      why: ["Net als bij gewoon tellen: na 9 komt 10.", "Just like normal counting: after 9 comes 10."]
    },
    {
      q: ["Waarom zit er een vasthouder bij de schermpjes?", "Why is there a holder at the displays?"],
      opts: [
        ["Zodat je het tellen niet ziet flikkeren", "So you do not see the counting flicker"],
        ["Om stroom te sparen", "To save power"],
        ["Om het getal groter te maken", "To make the number bigger"],
        ["Om van de zeven streepjes acht geheugenlampjes te maken", "To turn the seven segments into eight memory lights"]
      ],
      a: 0,
      why: ["Hij laat pas het eindgetal zien.", "It only shows the final number."]
    },
    {
      q: ["Welk getal is 00001010?", "Which number is 00001010?"],
      opts: [
        ["10", "10"],
        ["2", "2"],
        ["8", "8"],
        ["12", "12"]
      ],
      a: 0,
      why: ["8 + 2 = 10.", "8 + 2 = 10."]
    }
  ],
  kern: [
    ["Mensen lezen liever gewone cijfers dan lampjestaal.", "People prefer to read ordinary digits rather than light language."],
    ["Een kopie telt af terwijl tientellers optellen, tot de cijfers kloppen.", "A copy counts down while decimal counters count up, until the digits are right."],
    ["Een vasthouder toont het getal pas als het tellen klaar is.", "A holder only shows the number once the counting is done."]
  ]
});
