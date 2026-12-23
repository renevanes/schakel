import { les } from '../../les';

export default les({
  slug: "wis-procenten-en-rendement",
  titel: ["Procenten en rendement", "Percentages and efficiency"],
  doel: ["Ontdek hoe je met procenten rekent, wat er gebeurt als er iets bij of af gaat, en hoe je het rendement van een apparaat uitrekent.", "Discover how you calculate with percentages, what happens when something is added or taken off, and how you work out the efficiency of a device."],
  leer: ["Procent betekent per honderd. Je rekent ermee uit hoe groot een deel is, wat er bij of af gaat, en welk deel van de energie nuttig wordt: het rendement. Een procentpunt is het verschil tussen twee procenten.", "Percent means per hundred. You use it to work out how big a part is, what is added or taken off, and which part of the energy becomes useful: the efficiency. A percentage point is the difference between two percentages."],
  kaarten: [
    {
      kop: ["Per honderd", "Per hundred"],
      tekst: ["Procent betekent per honderd. Staat je accu op 80 procent, dan is hij voor 80 van de 100 delen vol. Met procenten vergelijk je makkelijk dingen die verschillend groot zijn: 80 procent van een kleine accu en 80 procent van een grote zijn allebei vier vijfde vol. Dat wil niet zeggen dat er evenveel in zit. In de grote accu zit bij 80 procent veel meer energie dan in de kleine. Een procent zegt dus altijd een deel van iets, en je moet weten waarvan.", "Percent means per hundred. If your battery is at 80 percent, it is full for 80 of the 100 parts. With percentages you can easily compare things of different sizes: 80 percent of a small battery and 80 percent of a big one are both four fifths full. That does not mean they hold the same amount. At 80 percent the big battery contains much more energy than the small one. So a percentage always means a part of something, and you need to know of what."],
      bouwer: ["Een procent is een honderdste. 80 procent is dus 0,8 als gewoon getal. Wil je 80 procent van iets weten, dan vermenigvuldig je met 0,8.", "One percent is a hundredth. 80 percent is therefore 0.8 as an ordinary number. If you want to know 80 percent of something, you multiply by 0.8."],
      maker: ["Rekenen met procenten is rekenen met breuken met 100 onder de streep. 80 procent is 80 honderdste, en dat is hetzelfde als vier vijfde.", "Calculating with percentages is calculating with fractions with 100 at the bottom. 80 percent is 80 hundredths, and that is the same as four fifths."]
    },
    {
      kop: ["Van procent naar getal", "From percentage to number"],
      tekst: ["Hoeveel is 20 procent van een accu van 4000 milliampère-uur? Reken 4000 maal 20 en deel door 100: dat is 800. Of korter: 10 procent is 400, dus 20 procent is het dubbele, 800. Die tweede manier kun je vaak uit je hoofd. Zo kun je bijna alles bij elkaar puzzelen. Voor 35 procent neem je drie keer 10 procent en de helft van 10 procent: 1200 plus 200 is 1400. En 1 procent is 40, dus 36 procent is 1440.", "How much is 20 percent of a 4000 milliamp-hour battery? Work out 4000 times 20 and divide by 100: that is 800. Or shorter: 10 percent is 400, so 20 percent is double that, 800. You can often do that second way in your head. That way you can piece together almost anything. For 35 percent you take three times 10 percent and half of 10 percent: 1200 plus 200 is 1400. And 1 percent is 40, so 36 percent is 1440."],
      heel: ['maker'], bouwer: ["Uit je hoofd werkt 10 procent het snelst: schuif de komma één plek naar links. 10 procent van 4000 is 400, en 5 procent is de helft daarvan, 200.", "In your head, 10 percent is quickest: move the decimal point one place to the left. 10 percent of 4000 is 400, and 5 percent is half of that, 200."],
      maker: ["Andersom gaat het ook, van deel naar procent. 800 van 4000 is 800 ÷ 4000 = 0,2, en maal 100 is dat 20 procent. Deel altijd door het geheel, niet door het deel.", "It works the other way round too, from part to percentage. 800 out of 4000 is 800 ÷ 4000 = 0.2, and times 100 that is 20 percent. Always divide by the whole, not by the part."]
    },
    {
      kop: ["Erbij en eraf", "Added and taken off"],
      tekst: ["Bij een groothandel staat een prijs vaak zonder btw. Er komt dan 21 procent bij: een onderdeel van 100 euro kost 121 euro. Bij 25 procent korting op 80 euro betaal je 60 euro, want er gaat een kwart af. Vraag je steeds af waar de procenten over gaan. De 21 procent btw gaat over 100 euro, de 25 procent korting over 80 euro. Daarom is 25 procent van een duur ding veel meer geld dan 25 procent van een goedkoop ding.", "At a wholesaler a price is often shown before tax. Then 21 percent is added: a part of 100 euros costs 121 euros. With 25 percent off 80 euros you pay 60 euros, because a quarter comes off. Keep asking yourself what the percentage is of. The 21 percent VAT is on 100 euros, the 25 percent discount on 80 euros. That is why 25 percent off something expensive is far more money than 25 percent off something cheap."],
      bouwer: ["21 procent erbij is vermenigvuldigen met 1,21. 25 procent eraf is vermenigvuldigen met 0,75. Zo doe je het in één stap.", "Adding 21 percent is multiplying by 1.21. Taking off 25 percent is multiplying by 0.75. That way you do it in one step."],
      maker: ["Erbij en eraf heffen elkaar niet op. 20 procent erbij en daarna 20 procent eraf geeft 1,2 × 0,8 = 0,96: je houdt 96 procent over, niet 100.", "Adding and taking off do not cancel out. Adding 20 percent and then taking 20 percent off gives 1.2 × 0.8 = 0.96: you keep 96 percent, not 100."]
    },
    {
      kop: ["Rendement", "Efficiency"],
      tekst: ["Geen apparaat zet alle energie om in wat je wilt. Een lader neemt 25 watt uit het stopcontact en geeft 20 watt aan je telefoon. De rest wordt warmte. Het deel dat nuttig is, heet het rendement: hier 20 van de 25, dus 80 procent. Voel maar eens aan een lader die een tijd aan het werk is: de warmte die je voelt, is energie die niet in je accu terechtkomt. Hoe hoger het rendement, hoe koeler het apparaat blijft en hoe minder je voor niets betaalt.", "No device turns all its energy into what you want. A charger takes 25 watts from the socket and gives 20 watts to your phone. The rest becomes heat. The part that is useful is called the efficiency: here 20 out of 25, so 80 percent. Just feel a charger that has been working for a while: the warmth you feel is energy that does not end up in your battery. The higher the efficiency, the cooler the device stays and the less you pay for nothing."],
      bouwer: ["Rendement is wat er nuttig uitkomt gedeeld door wat erin gaat, maal 100. Een ledlamp haalt zo’n 40 procent, een elektromotor zo’n 90 procent en een zonnepaneel rond de 20 procent.", "Efficiency is what comes out usefully divided by what goes in, times 100. An LED lamp reaches about 40 percent, an electric motor about 90 percent and a solar panel around 20 percent."],
      maker: ["Rendementen achter elkaar vermenigvuldig je. Een zonnepaneel van 20 procent met een omvormer van 95 procent en een thuisbatterij van 90 procent geeft samen 0,2 × 0,95 × 0,9, ongeveer 17 procent.", "Efficiencies one after another are multiplied. A 20 percent solar panel with a 95 percent inverter and a 90 percent home battery gives 0.2 × 0.95 × 0.9 together, about 17 percent."]
    },
    {
      kop: ["Procent en procentpunt", "Percent and percentage point"],
      tekst: ["Je accu gaat van 50 naar 60 procent. Is dat 10 procent meer? Nee: het is 10 procentpunt meer, maar wel 20 procent meer lading, want 10 is een vijfde van 50. Kijk bij een bericht over procenten dus altijd of het om procentpunten of om procenten gaat. Het verschil kan groot klinken of klein, terwijl er hetzelfde gebeurt. Stijgt een kans van 1 naar 2 procent, dan is dat één procentpunt erbij, maar ook een verdubbeling. Beide zinnen kloppen.", "Your battery goes from 50 to 60 percent. Is that 10 percent more? No: it is 10 percentage points more, but 20 percent more charge, because 10 is a fifth of 50. So with any message about percentages, always check whether it is about percentage points or percentages. The difference can sound big or small while the same thing happens. If a chance rises from 1 to 2 percent, that is one percentage point more, but also a doubling. Both sentences are true."],
      bouwer: ["Een procentpunt is het verschil tussen twee procenten. Procent erbij zegt hoeveel keer zo groot iets wordt. Het zijn twee verschillende vragen.", "A percentage point is the difference between two percentages. Percent more says how many times as big something becomes. They are two different questions."],
      maker: ["Gaat het rendement van een paneel van 20 naar 22 procent, dan noemt een fabrikant dat graag 10 procent beter. Het is 2 procentpunt meer, en het paneel geeft 10 procent meer stroom. Allebei klopt; ze zeggen iets anders.", "If a panel’s efficiency goes from 20 to 22 percent, a manufacturer likes to call that 10 percent better. It is 2 percentage points more, and the panel gives 10 percent more electricity. Both are true; they say something different."]
    },
    {
      kop: ["Procenten na elkaar", "Percentages one after another"],
      tekst: ["Krijg je eerst 10 procent korting en daarna nog eens 10 procent, dan is dat geen 20 procent. De tweede korting gaat af van het al lagere bedrag. Van 100 euro wordt het eerst 90, daarna 81: samen 19 procent. Bij rendementen werkt het net zo: een lader van 90 procent en een accu van 90 procent geven samen geen 80, maar 81 procent. Hoe meer stappen er achter elkaar zitten, hoe meer er onderweg verdwijnt.", "If you first get 10 percent discount and then another 10 percent, that is not 20 percent. The second discount comes off the already lower amount. From 100 euros it first becomes 90, then 81: together 19 percent. With efficiencies it works the same way: a charger of 90 percent and a battery of 90 percent together give not 80, but 81 percent. The more steps there are in a row, the more disappears along the way."],
      bouwer: ["Procenten na elkaar vermenigvuldig je als factoren: 10 procent eraf is maal 0,9, 21 procent erbij is maal 1,21. Twee keer 0,9 is 0,81. Zo kun je ook rekenen met groei: twee jaar 5 procent erbij is maal 1,05 maal 1,05.", "You multiply percentages one after another as factors: 10 percent off is times 0.9, 21 percent on is times 1.21. Twice 0.9 is 0.81. That is also how you calculate growth: two years of 5 percent on is times 1.05 times 1.05."],
      maker: ["Algemeen: n stappen van p procent geven een factor (1 + p/100)ⁿ. Een stijging van 50 procent gevolgd door een daling van 50 procent geeft 1,5 × 0,5 = 0,75: een verlies van 25 procent. Daarom is het rekenkundig gemiddelde van groeipercentages misleidend; het meetkundig gemiddelde geeft de echte gemiddelde groei.", "In general: n steps of p percent give a factor (1 + p/100)ⁿ. A rise of 50 percent followed by a fall of 50 percent gives 1.5 × 0.5 = 0.75: a loss of 25 percent. That is why the arithmetic average of growth percentages is misleading; the geometric mean gives the real average growth."]
    },
    {
      kop: ["Terugrekenen", "Calculating back"],
      tekst: ["Een onderdeel kost 121 euro met btw erbij. Wat kostte het zonder? Niet 121 min 21 procent, want dat is 95,59. De 21 procent werd namelijk over het lagere bedrag gerekend. Je moet terug delen: 121 gedeeld door 1,21 is 100. Dat is een veelgemaakte fout, ook in winkels en op facturen. Controleer het door weer vooruit te rekenen: 100 plus 21 procent is 121, dus het klopt. Bij 95,59 kom je vooruit maar op 115,66 uit.", "A part costs 121 euros including VAT. What did it cost without? Not 121 minus 21 percent, because that is 95.59. The 21 percent was calculated over the lower amount. You have to divide back: 121 divided by 1.21 is 100. That is a common mistake, also in shops and on invoices. Check it by calculating forwards again: 100 plus 21 percent is 121, so it is right. With 95.59 you only get to 115.66 going forwards."],
      bouwer: ["Terugrekenen doe je door te delen door dezelfde factor waarmee je vermenigvuldigde. Een lader geeft 20 watt aan je telefoon met 80 procent rendement: dan trekt hij 20 gedeeld door 0,8 is 25 watt uit het stopcontact.", "You calculate back by dividing by the same factor you multiplied by. A charger gives 20 watts to your phone with 80 percent efficiency: then it draws 20 divided by 0.8 is 25 watts from the socket."],
      maker: ["Als x · (1 + p) = y, dan x = y / (1 + p). Het btw-deel van een bedrag inclusief btw is dus y · p / (1 + p) = 21/121 ≈ 17,4 procent, niet 21 procent. Hetzelfde geldt voor korting: een prijs die met 20 procent daalde, moet met 25 procent stijgen om terug te komen.", "If x · (1 + p) = y, then x = y / (1 + p). The VAT part of an amount including VAT is therefore y · p / (1 + p) = 21/121 ≈ 17.4 percent, not 21 percent. The same goes for discount: a price that fell by 20 percent has to rise by 25 percent to get back."]
    }
  ],
  proef: {
    w: "wisProcent",
    kop: ["Reken met procenten", "Calculate with percentages"],
    tekst: ["Bij elke ronde staat een vraag over een accu, een zonnepaneel, een lader of een prijs. Kies het goede getal.", "In each round there is a question about a battery, a solar panel, a charger or a price. Choose the right number."],
    opdracht: ["Reken alle vier de rondes goed uit.", "Work out all four rounds correctly."]
  },
  vragen: [
    {
      q: ["Hoeveel is 15 procent van 2000?", "How much is 15 percent of 2000?"],
      opts: [["150", "150"], ["200", "200"], ["300", "300"], ["1500", "1500"]],
      a: 2,
      why: ["10 procent is 200 en 5 procent is 100: samen 300.", "10 percent is 200 and 5 percent is 100: together 300."]
    },
    {
      q: ["Een lader krijgt 50 watt en geeft 40 watt aan het apparaat. Wat is het rendement?", "A charger gets 50 watts and gives 40 watts to the device. What is the efficiency?"],
      opts: [["40 procent", "40 percent"], ["60 procent", "60 percent"], ["80 procent", "80 percent"], ["125 procent", "125 percent"]],
      a: 2,
      why: ["40 ÷ 50 = 0,8, dus 80 procent. De andere 10 watt wordt warmte in de lader.", "40 ÷ 50 = 0.8, so 80 percent. The other 10 watts becomes heat in the charger."]
    },
    {
      q: ["Je accu gaat van 40 naar 60 procent. Welke zinnen kloppen?", "Your battery goes from 40 to 60 percent. Which sentences are true?"],
      opts: [
        ["Hij staat 20 procentpunt hoger", "It is 20 percentage points higher"],
        ["Er zit de helft meer lading in", "It holds half as much charge again"],
        ["Er zit 20 procent meer lading in", "It holds 20 percent more charge"],
        ["Hij is nu twee keer zo vol", "It is now twice as full"]
      ],
      a: [0, 1],
      why: ["60 − 40 = 20 procentpunt. 20 is de helft van 40, dus er zit 50 procent meer lading in.", "60 − 40 = 20 percentage points. 20 is half of 40, so it holds 50 percent more charge."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Procent betekent per honderd: 20 procent is 0,2 keer het geheel.", "Percent means per hundred: 20 percent is 0.2 times the whole."],
    ["Rendement is het deel van de energie dat nuttig wordt: wat eruit komt gedeeld door wat erin gaat.", "Efficiency is the part of the energy that becomes useful: what comes out divided by what goes in."],
    ["Een procentpunt is het verschil tussen twee procenten, geen procent van het getal.", "A percentage point is the difference between two percentages, not a percentage of the number."]
  ]
});
