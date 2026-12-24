import { les } from '../../les';

export default les({
  slug: "wis-test-die-het-mis-heeft",
  titel: ["Een test die het mis heeft", "A test that gets it wrong"],
  doel: ["Ontdek waarom een goede test bij iets zeldzaams toch vaak voor niets alarm slaat.", "Discover why a good test for something rare still often raises the alarm for nothing."],
  leer: ["Een test kan op twee manieren fout zitten: alarm slaan terwijl er niets is, of zwijgen terwijl er wel iets is. Is iets zeldzaam, dan komen de meeste alarmen van gevallen waar niets aan de hand is. Dat zie je als je telt in plaats van procenten te vergelijken. Een tweede, andere test maakt het veel zekerder.", "A test can be wrong in two ways: raise the alarm while there is nothing, or stay silent while there is something. If something is rare, most alarms come from cases where nothing is wrong. You see that by counting instead of comparing percentages. A second, different test makes it much more certain."],
  kaarten: [
    {
      kop: ["Twee manieren om fout te zitten", "Two ways to be wrong"],
      tekst: ["Een rookmelder gaat af omdat je brood aanbrandt. Er is geen brand, dus het is vals alarm. Het kan ook andersom: er is wel rook, maar de melder zwijgt. Dat heet gemist. Elke test maakt soms een van deze twee fouten. Je kunt ze niet allebei tegelijk wegkrijgen. Maak je de melder gevoeliger, dan mist hij minder branden, maar piept hij vaker bij een broodrooster. Maak je hem minder gevoelig, dan gaat het precies andersom.", "A smoke alarm goes off because your toast burns. There is no fire, so it is a false alarm. It can also be the other way round: there is smoke, but the alarm stays silent. That is called missed. Every test sometimes makes one of these two mistakes. You cannot get rid of both at once. Make the alarm more sensitive and it misses fewer fires, but beeps more often at a toaster. Make it less sensitive and exactly the opposite happens."],
      heel: ['bouwer'], bouwer: ["De twee fouten zijn niet even erg. Een rookmelder mag best eens te vaak piepen, want een gemiste brand is veel erger. Bij een spamfilter is het andersom: liever een reclamemail te veel dan een belangrijk bericht kwijt.", "The two mistakes are not equally bad. A smoke alarm may beep too often, because a missed fire is much worse. With a spam filter it is the other way round: rather one advert too many than an important message lost."],
      maker: ["Vals alarm heet ook fout-positief (false positive), gemist heet fout-negatief (false negative). De gevoeligheid (sensitivity) is het deel van de echte gevallen dat de test vindt. De specificiteit (specificity) is het deel van de gezonde gevallen dat terecht geen alarm geeft.", "A false alarm is also called a false positive, a miss is called a false negative. The sensitivity is the share of the real cases that the test finds. The specificity is the share of the healthy cases that rightly give no alarm."]
    },
    {
      kop: ["Tel eens mee", "Count along"],
      tekst: ["Een fabriek maakt 10.000 lampen. Er zijn er 100 kapot. Een machine vindt 90 van die 100. Dat is knap. Maar bij de goede lampen slaat hij ook soms alarm: bij 5 van elke 100. Er zijn 9.900 goede lampen, dus dat zijn er 495. Zo’n tabelletje maken helpt altijd. Zet kapot en goed onder elkaar, en alarm en geen alarm naast elkaar. Vul daarna gewoon aantallen in. Met hele lampen rekenen is veel makkelijker dan met losse procenten.", "A factory makes 10,000 lamps. 100 of them are broken. A machine finds 90 of those 100. That is clever. But with the good lamps it also sometimes raises the alarm: with 5 out of every 100. There are 9,900 good lamps, so that makes 495. Making a little table like this always helps. Put broken and good below each other, and alarm and no alarm side by side. Then just fill in numbers. Calculating with whole lamps is much easier than with loose percentages."],
      bouwer: ["Nu is er een alarm. Hoe groot is de kans dat die lamp echt kapot is? Er zijn 90 terechte alarmen en 495 onterechte, samen 585. Dus maar 90 van de 585, ongeveer 15 procent. De meeste lampen in de afkeurbak zijn gewoon goed.", "Now there is an alarm. How big is the chance that this lamp is really broken? There are 90 right alarms and 495 wrong ones, together 585. So only 90 of the 585, about 15 percent. Most lamps in the reject bin are simply fine."],
      maker: ["Dit is de regel van Bayes: P(kapot | alarm) = (0,9 × 0,01) ÷ (0,9 × 0,01 + 0,05 × 0,99) = 0,009 ÷ 0,0585 = 0,154. Omgekeerd is P(alarm | kapot) wel 0,9. Die twee door elkaar halen is een van de bekendste denkfouten in de statistiek.", "This is Bayes’ rule: P(broken | alarm) = (0.9 × 0.01) ÷ (0.9 × 0.01 + 0.05 × 0.99) = 0.009 ÷ 0.0585 = 0.154. The other way round, P(alarm | broken) is 0.9. Mixing up those two is one of the best-known thinking errors in statistics."]
    },
    {
      kop: ["Waarom zeldzaam zo veel uitmaakt", "Why being rare matters so much"],
      tekst: ["De machine is niet slecht. Het komt doordat kapotte lampen zeldzaam zijn. Er zijn zo veel goede lampen dat zelfs een klein beetje vals alarm al veel gevallen geeft. Is de helft van de lampen kapot, dan klopt bijna elk alarm. Denk aan een metaaldetector op het strand. Hij piept bijna altijd goed, maar er liggen zo veel blikjes en zo weinig gouden ringen dat een piep bijna nooit goud is. Dat ligt niet aan het apparaat, maar aan het strand. De rekenregel hierachter heet de regel van Bayes.", "The machine is not bad. It is because broken lamps are rare. There are so many good lamps that even a small share of false alarms gives many cases. If half of the lamps are broken, almost every alarm is right. Think of a metal detector on the beach. It nearly always beeps correctly, but there are so many cans and so few gold rings that a beep is almost never gold. That is not down to the device, but to the beach. The rule behind this is called Bayes’ rule."],
      bouwer: ["Vraag bij een alarm dus altijd twee dingen: hoe goed is de test, en hoe vaak komt het voor? Wie alleen het eerste hoort, schrikt te hard. Dit geldt ook voor een virusscanner, een spamfilter en een poortje dat piept in de winkel.", "So with an alarm always ask two things: how good is the test, and how common is it? Anyone who only hears the first gets too much of a fright. This also goes for a virus scanner, a spam filter and a gate that beeps in a shop."],
      maker: ["Neem dezelfde machine bij 50 procent kapotte lampen: 0,45 ÷ (0,45 + 0,025) = 0,947. Bij 1 op 10.000 kapot is het 0,00009 ÷ (0,00009 + 0,049995) = 0,0018. Zelfde test, en de waarde van een alarm loopt van 95 procent naar 0,2 procent.", "Take the same machine with 50 percent broken lamps: 0.45 ÷ (0.45 + 0.025) = 0.947. With 1 in 10,000 broken it is 0.00009 ÷ (0.00009 + 0.049995) = 0.0018. Same test, and the value of an alarm runs from 95 percent to 0.2 percent."]
    },
    {
      kop: ["Een voorbeeld uit de zorg", "An example from health care"],
      tekst: ["Vrouwen in Nederland kunnen meedoen aan een onderzoek naar borstkanker. Van elke 1.000 werden er in 2024 ongeveer 23 doorgestuurd naar het ziekenhuis. Bij 7 van hen was het echt kanker. Bij de andere 16 bleek het gelukkig iets anders. Reken maar mee: 977 van de 1.000 vrouwen kregen meteen goed nieuws. En ook van de vrouwen die wél een brief kregen, had de meerderheid geen kanker. Wie dat weet, schrikt iets minder van zo’n brief.", "Women in the Netherlands can take part in screening for breast cancer. Of every 1,000, about 23 were sent on to the hospital in 2024. For 7 of them it really was cancer. For the other 16 it fortunately turned out to be something else. Do the sums: 977 of the 1,000 women got good news straight away. And even among the women who did get a letter, most did not have cancer. Knowing that makes such a letter a little less frightening."],
      bouwer: ["Een oproep voor verder onderzoek is dus nog geen uitslag. Het betekent: hier willen we beter naar kijken. De test is met opzet zo ingesteld, want iets missen is erger. Het kost wel spanning en extra onderzoek, en dat hoort eerlijk in de folder.", "So a call for further examination is not yet a result. It means: we want to look at this more closely. The test is set up that way on purpose, because missing something is worse. It does cost worry and extra examination, and that honestly belongs in the leaflet."],
      maker: ["De voorspellende waarde is hier 7 ÷ 23, ongeveer 30 procent. Er zijn ook gemiste gevallen: per 1.000 onderzochte vrouwen wordt bij 2 à 3 toch kanker gevonden vóór de volgende ronde. Een deel daarvan was op de eerste foto nog niet te zien.", "The predictive value here is 7 ÷ 23, about 30 percent. There are also missed cases: per 1,000 screened women, 2 to 3 still turn out to have cancer before the next round. Some of those could not yet be seen on the first picture."]
    },
    {
      kop: ["Nog een keer testen", "Testing once more"],
      tekst: ["Hoe word je zekerder? Door nog eens te testen, liefst op een andere manier. De 585 lampen met alarm gaan door een tweede machine. Van de 90 kapotte houdt die er 81 over. Van de 495 goede blijven er maar 25 over. Zo werkt het op veel plekken: eerst een snelle, goedkope test voor iedereen, daarna een betere test voor de kleine groep die overblijft. De tweede test hoeft dan maar 585 lampen te bekijken in plaats van 10.000.", "How do you become more certain? By testing again, preferably in a different way. The 585 lamps with an alarm go through a second machine. Of the 90 broken ones it keeps 81. Of the 495 good ones only 25 are left. It works this way in many places: first a quick, cheap test for everyone, then a better test for the small group that remains. The second test then only has to look at 585 lamps instead of 10,000."],
      bouwer: ["Nu is een alarm wel iets waard: 81 van de 106, ongeveer 76 procent. Maar de tweede test moet echt anders kijken. Maakt hij dezelfde vergissing als de eerste, dan weet je niets nieuws. Een foto en daarna een proefje in het lab werkt beter dan twee keer dezelfde foto.", "Now an alarm is worth something: 81 of the 106, about 76 percent. But the second test must really look in a different way. If it makes the same mistake as the first, you learn nothing new. A picture followed by a lab test works better than the same picture twice."],
      maker: ["Je kunt ook de drempel verschuiven. Een strengere grens geeft minder vals alarm, maar mist meer. Zet je alle grenzen in een grafiek, dan krijg je een ROC-kromme. De beste plek daarop is geen wiskunde alleen: hij hangt af van wat een gemist geval en een vals alarm kosten.", "You can also move the threshold. A stricter limit gives fewer false alarms, but misses more. If you put all limits in a graph, you get an ROC curve. The best place on it is not just mathematics: it depends on what a missed case and a false alarm cost."]
    }
  ],
  proef: {
    w: "wis-test-die-het-mis-heeft-p",
    kop: ["Proefje: vals alarm of gemist?", "Try it: false alarm or missed?"],
    tekst: ["Bij elke test gaat er iets mis. Welke fout is het?", "Something goes wrong with every test. Which mistake is it?"],
    opdracht: ["Kies welke van de twee fouten de test maakt.", "Choose which of the two mistakes the test makes."]
  },
  vragen: [
    {
      q: ["Een test op iets heel zeldzaams geeft alarm. Wat is dan het waarschijnlijkst?", "A test for something very rare raises the alarm. What is then most likely?"],
      opts: [
        ["Het is vals alarm", "It is a false alarm"],
        ["Het is zeker raak", "It is certainly right"],
        ["De test is kapot", "The test is broken"],
        ["Het komt vaak voor", "It is very common"]
      ],
      a: 0,
      why: ["Er zijn zo veel gevallen waar niets aan de hand is, dat hun valse alarmen de echte ver overtreffen.", "There are so many cases where nothing is wrong that their false alarms far outnumber the real ones."]
    },
    {
      q: ["Van 200 alarmen waren er 50 terecht. Hoeveel procent van de alarmen klopte?", "Of 200 alarms, 50 were right. What percentage of the alarms was right?"],
      opts: [
        ["25 procent", "25 percent"],
        ["50 procent", "50 percent"],
        ["75 procent", "75 percent"],
        ["100 procent", "100 percent"]
      ],
      a: 0,
      why: ["50 ÷ 200 = 0,25. De andere 150 waren vals alarm.", "50 ÷ 200 = 0.25. The other 150 were false alarms."]
    },
    {
      q: ["Waarom moet een tweede test op een andere manier kijken?", "Why should a second test look in a different way?"],
      opts: [
        ["Anders maakt hij dezelfde vergissing nog eens", "Otherwise it makes the same mistake again"],
        ["Anders duurt het onderzoek veel te kort", "Otherwise the examination is far too short"],
        ["Anders wordt het zeldzame ineens gewoon", "Otherwise the rare thing suddenly becomes common"],
        ["Anders mag je de uitslagen niet optellen", "Otherwise you may not add up the results"]
      ],
      a: 0,
      why: ["Twee tests helpen pas echt als hun fouten niets met elkaar te maken hebben.", "Two tests only really help if their mistakes have nothing to do with each other."]
    },
    {
      q: ["Zet op volgorde hoe je uitrekent wat een alarm waard is.", "Put in order how you work out what an alarm is worth."],
      opts: [
        ["Tel hoeveel gevallen er echt zijn", "Count how many real cases there are"],
        ["Reken uit hoeveel daarvan de test vindt", "Work out how many of those the test finds"],
        ["Reken uit hoeveel goede gevallen toch alarm geven", "Work out how many good cases still raise the alarm"],
        ["Tel alle alarmen bij elkaar op", "Add up all the alarms"],
        ["Deel de terechte alarmen door alle alarmen", "Divide the right alarms by all the alarms"]
      ],
      why: ["Met aantallen zie je het sneller dan met procenten.", "With numbers you see it faster than with percentages."],
      kind: "order"
    }
  ],
  kern: [
    ["Een test kan vals alarm slaan of iets missen.", "A test can raise a false alarm or miss something."],
    ["Is iets zeldzaam, dan zijn de meeste alarmen vals.", "If something is rare, most alarms are false."],
    ["Een tweede test die anders kijkt, maakt het veel zekerder.", "A second test that looks differently makes it much more certain."]
  ]
});
