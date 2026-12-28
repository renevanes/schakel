import { les } from '../../les.ts';

export default les({
  slug: "ai-kansen-uit-scores",
  titel: ["Kansen uit scores", "Chances from scores"],
  doel: ["Maak zelf van drie scores drie kansen die samen precies 100 procent zijn.", "Turn three scores into three chances yourself that add up to exactly 100 per cent."],
  leer: ["Je maakt van elke score een getal boven nul met e, ongeveer 2,7, en deelt door het totaal. Zo ontstaan kansen.", "You turn each score into a number above zero with e, about 2.7, and divide by the total. That gives chances."],
  kaarten: [
    {
      kop: ["Drie bakjes, drie scores", "Three trays, three scores"],
      tekst: ["Een mail kan in drie bakjes terechtkomen: spam, nieuws of privé. Voor elk bakje rekent een eigen neuron een score uit. Stel, spam krijgt 2, nieuws krijgt 1 en privé krijgt 0. Spam wint dus. Maar hoe zeker is dat? Je wilt drie kansen die samen 100 procent zijn, want de mail hoort in precies één bakje. Zo’n verdeling lijkt op een taart: krijgt het ene bakje een groter stuk, dan blijft er voor de andere minder over.", "An email can end up in three trays: spam, news or private. For each tray its own neuron works out a score. Say spam gets 2, news gets 1 and private gets 0. So spam wins. But how sure is that? You want three chances that add up to 100 per cent, because the email belongs in exactly one tray. Such a division is like a cake: if one tray gets a bigger piece, less is left for the others."],
      bouwer: ["Zo werkt elke AI die uit een vaste lijst kiest. Een plaatjesherkenner geeft een score per soort dier, een taalmodel een score per mogelijk volgend woord. Dat zijn er dan geen drie, maar tienduizenden.", "Every AI that chooses from a fixed list works like this. An image recogniser gives a score per kind of animal, a language model a score per possible next word. That is not three then, but tens of thousands."],
      maker: ["Kan een mail in meer bakjes tegelijk horen, dan past deze aanpak niet. Dan geef je elk bakje een eigen ja-of-nee-kans, los van de andere (multi-label), en tellen de kansen niet meer op tot 1.", "If an email can belong in several trays at once, this approach does not fit. Then you give each tray its own yes-or-no chance, apart from the others (multi-label), and the chances no longer add up to 1."]
    },
    {
      kop: ["Waarom gewoon delen niet werkt", "Why plain dividing does not work"],
      tekst: ["Het lijkt makkelijk: tel de scores op en deel. 2 + 1 + 0 = 3, dus spam krijgt 2 van de 3. Maar wat als de scores 2, 1 en −3 zijn? Samen is dat 0, en delen door 0 kan niet. En bij 2, 1 en −1 zou het laatste bakje een kans onder nul krijgen. Een kans van min 50 procent bestaat niet. Je moet elke score dus eerst omzetten in een getal dat altijd boven nul is. De volgorde moet blijven: een hogere score moet een groter getal geven.", "It seems easy: add up the scores and divide. 2 + 1 + 0 = 3, so spam gets 2 out of 3. But what if the scores are 2, 1 and −3? Together that is 0, and you cannot divide by 0. And with 2, 1 and −1 the last tray would get a chance below zero. A chance of minus 50 per cent does not exist. So first you have to turn every score into a number that is always above zero. The order must stay: a higher score must give a bigger number."],
      bouwer: ["Gewoon alle minnen wegstrepen werkt ook niet. Dan zou −3 een 3 worden en ineens winnen van 2. De omzetting moet dus altijd stijgen en toch nooit onder nul komen.", "Simply dropping all the minus signs does not work either. Then −3 would become 3 and suddenly beat 2. So the conversion must always rise and still never go below zero."],
      maker: ["Je zoekt een functie van alle getallen naar de positieve getallen die strikt stijgt. Daar zijn er meer van. De keuze voor de e-macht maakt later vooral de helling eenvoudig: die wordt kans min antwoord.", "You are looking for a function from all numbers to the positive numbers that strictly rises. There are several of those. Choosing the power of e mainly makes the slope simple later on: it becomes chance minus answer."]
    },
    {
      kop: ["Keer 2,7 voor elk punt", "Times 2.7 for every point"],
      tekst: ["De truc is vermenigvuldigen. Begin bij 1. Voor elk punt in de score doe je keer 2,7. Score 0 blijft dus 1. Score 1 wordt 2,7. Score 2 wordt 2,7 × 2,7, ongeveer 7,4. En score 3 is al ongeveer 20. Bij een score onder nul deel je juist: −1 wordt 1 ÷ 2,7, ongeveer 0,37. Hoe vaak je ook deelt, je komt nooit onder nul. Het werkt als een foto die je steeds vergroot of verkleint: heel klein kan, maar helemaal weg gaat hij niet.", "The trick is multiplying. Start at 1. For every point in the score you do times 2.7. So score 0 stays 1. Score 1 becomes 2.7. Score 2 becomes 2.7 × 2.7, about 7.4. And score 3 is already about 20. With a score below zero you divide instead: −1 becomes 1 ÷ 2.7, about 0.37. However often you divide, you never get below zero. It works like a photo you keep enlarging or shrinking: very small is possible, but it never disappears completely."],
      bouwer: ["Dit heet een macht: e tot de macht 2 betekent e × e. Bij een halve score kan het ook. Score 0,5 geeft ongeveer 1,65, want 1,65 keer zichzelf is weer 2,7. Zo past elke score, ook met cijfers achter de komma.", "This is called a power: e to the power 2 means e × e. It works for half a score too. Score 0.5 gives about 1.65, because 1.65 times itself is 2.7 again. That way every score fits, also with digits after the decimal point."],
      maker: ["De functie eˢ heeft de eigenschap eᵃ⁺ᵇ = eᵃ · eᵇ: optellen bij de score wordt vermenigvuldigen bij de uitkomst. Daardoor hangt de verhouding tussen twee kansen alleen af van het verschil tussen hun scores.", "The function eˢ has the property eᵃ⁺ᵇ = eᵃ · eᵇ: adding to the score becomes multiplying the result. That is why the ratio between two chances depends only on the difference between their scores."]
    },
    {
      kop: ["Waar komt die 2,7 vandaan?", "Where does that 2.7 come from?"],
      tekst: ["Precies is het 2,718 en nog veel meer cijfers. Het getal heet e, en het hoort bij groei. Stel, je spaart 1 euro en krijgt er in een jaar 100 procent bij: dan heb je er 2. Krijg je twee keer een half deel erbij, dan groeit de tweede keer ook wat je net kreeg: 1,5 × 1,5 = 2,25. Met twaalf kleine stapjes wordt het 2,61. Maak je de stapjes steeds kleiner, dan kom je uit bij 2,718 en nooit hoger. Net als pi bij cirkels duikt e overal op waar iets vanzelf doorgroeit.", "Exactly it is 2.718 and many more digits. The number is called e, and it belongs to growth. Say you save 1 euro and get 100 per cent added in a year: then you have 2. If you get half added twice, the second time what you just got grows too: 1.5 × 1.5 = 2.25. With twelve small steps it becomes 2.61. If you make the steps smaller and smaller, you end up at 2.718 and never higher. Just like pi with circles, e turns up everywhere something keeps growing by itself."],
      bouwer: ["Zou je 2 nemen in plaats van 2,7, dan werkte het ook: dan telt elk punt twee keer zo zwaar. Makers kiezen e omdat de helling van e tot de macht iets precies even groot is als de waarde zelf. Dat scheelt rekenwerk bij het leren.", "If you took 2 instead of 2.7, it would work too: then each point counts twice as heavily. Makers choose e because the slope of e to the power of something is exactly as big as the value itself. That saves calculation during learning."],
      maker: ["In formule: e = lim (1 + 1/n)ⁿ voor n → ∞. Voor n = 12 is dat 2,613. Een ander getal dan e is hetzelfde als alle scores met een vast getal vermenigvuldigen, en dat kan het netwerk met zijn gewichten zelf al.", "As a formula: e = lim (1 + 1/n)ⁿ for n → ∞. For n = 12 that is 2.613. Another number instead of e is the same as multiplying all scores by a fixed number, and the network can already do that itself with its weights."]
    },
    {
      kop: ["Reken het na: van score naar kans", "Work it out: from score to chance"],
      tekst: ["Neem de scores 2, 1 en 0. Stap één: maak er getallen boven nul van. Spam wordt 7,4, nieuws 2,7 en privé 1. Stap twee: tel op. 7,4 + 2,7 + 1 = 11,1. Stap drie: deel elk getal door dat totaal. Spam krijgt 7,4 ÷ 11,1 = 0,67. Nieuws krijgt 2,7 ÷ 11,1 = 0,24. Privé krijgt 1 ÷ 11,1 = 0,09. Tel maar na: samen is dat 1, dus 100 procent. Deze drie stappen samen heten softmax. Elk taalmodel doet ze bij ieder woord dat het schrijft.", "Take the scores 2, 1 and 0. Step one: turn them into numbers above zero. Spam becomes 7.4, news 2.7 and private 1. Step two: add up. 7.4 + 2.7 + 1 = 11.1. Step three: divide each number by that total. Spam gets 7.4 ÷ 11.1 = 0.67. News gets 2.7 ÷ 11.1 = 0.24. Private gets 1 ÷ 11.1 = 0.09. Check it: together that is 1, so 100 per cent. These three steps together are called softmax. Every language model does them for each word it writes."],
      bouwer: ["Alleen de verschillen tellen. Met scores 12, 11 en 10 komen er precies dezelfde kansen uit als met 2, 1 en 0. Spam staat steeds 1 punt boven nieuws, dus is het steeds 2,7 keer zo waarschijnlijk.", "Only the differences count. With scores 12, 11 and 10 exactly the same chances come out as with 2, 1 and 0. Spam is always 1 point above news, so it is always 2.7 times as likely."],
      maker: ["Softmax: pᵢ = e^(zᵢ) ÷ Σⱼ e^(zⱼ). Omdat alleen verschillen tellen, trekt een programma eerst de hoogste score van alles af. Zo wordt geen e-macht te groot voor de computer.", "Softmax: pᵢ = e^(zᵢ) ÷ Σⱼ e^(zⱼ). Because only differences count, a program first subtracts the highest score from everything. That way no power of e becomes too big for the computer."]
    },
    {
      kop: ["Is het ja of nee?", "Is it yes or no?"],
      tekst: ["Soms is er maar één vraag: spam of niet? Dan heb je één score, en vergelijk je hem met een vaste score van 0. Neem de prijsmail met score 4. Vier keer keer 2,7 is ongeveer 55. De score 0 telt voor 1. Samen is dat 56, dus de kans op spam is 55 ÷ 56 = 0,98. De mail van oma had score −3. Dat wordt 0,05, en 0,05 ÷ 1,05 is ook ongeveer 0,05: maar 5 procent kans op spam. Bij score 0 staan ze gelijk en krijg je precies een half. Dit heet de sigmoid.", "Sometimes there is only one question: spam or not? Then you have one score, and you compare it with a fixed score of 0. Take the prize email with score 4. Four times over times 2.7 is about 55. The score 0 counts as 1. Together that is 56, so the chance of spam is 55 ÷ 56 = 0.98. Grandma’s email had score −3. That becomes 0.05, and 0.05 ÷ 1.05 is also about 0.05: only 5 per cent chance of spam. At score 0 they are equal and you get exactly a half. This is called the sigmoid."],
      bouwer: ["Teken je de kans bij elke score, dan krijg je een liggende S: links bijna 0, in het midden een half, rechts bijna 1. Van score 0 naar 1 stijgt de kans 23 procentpunten, van 4 naar 5 nog maar ruim 1.", "If you draw the chance for every score, you get a stretched S: almost 0 on the left, a half in the middle, almost 1 on the right. From score 0 to 1 the chance rises 23 percentage points, from 4 to 5 only just over 1."],
      maker: ["σ(s) = eˢ ÷ (eˢ + 1) = 1 ÷ (1 + e⁻ˢ): softmax met twee scores, waarvan er één vast op 0 staat. Andersom is s = ln(p ÷ (1 − p)), de logaritme van de verhouding tussen wel en niet.", "σ(s) = eˢ ÷ (eˢ + 1) = 1 ÷ (1 + e⁻ˢ): softmax with two scores, one of which is fixed at 0. The other way round, s = ln(p ÷ (1 − p)), the logarithm of the ratio between yes and no."]
    }
  ],
  proef: {
    w: "scoresKansen",
    kop: ["Proefje: draai aan drie scores", "Try it: turn three scores"],
    tekst: ["Verander de score van elk bakje. Je ziet welk getal erbij hoort, het totaal, en de kans die overblijft na het delen.", "Change the score of each tray. You see the number that goes with it, the total, and the chance that is left after dividing."],
    opdracht: ["Maak de kans op spam groter dan 90 procent.", "Make the chance of spam bigger than 90 per cent."]
  },
  vragen: [
    {
      q: ["Zet de stappen van scores naar kansen op volgorde.", "Put the steps from scores to chances in order."],
      opts: [
        ["Elk bakje krijgt een score", "Every tray gets a score"],
        ["Elke score wordt een getal boven nul", "Every score becomes a number above zero"],
        ["Je telt die getallen op", "You add up those numbers"],
        ["Je deelt elk getal door het totaal", "You divide each number by the total"]
      ],
      kind: "order",
      why: ["Delen kan pas als je het totaal hebt, en optellen heeft pas zin als alle getallen boven nul zijn.", "You can only divide once you have the total, and adding only makes sense once all numbers are above zero."]
    },
    {
      q: ["Bakje A heeft 1 punt meer score dan bakje B. Hoeveel waarschijnlijker is A?", "Tray A has 1 point more score than tray B. How much more likely is A?"],
      opts: [
        ["Precies 1 procent", "Exactly 1 per cent"],
        ["Twee keer zo waarschijnlijk", "Twice as likely"],
        ["Ongeveer 2,7 keer", "About 2.7 times"],
        ["Dat hangt af van hoeveel andere bakjes er nog zijn", "That depends on how many other trays there are"]
      ],
      a: 2,
      why: ["Elk punt extra is een keer 2,7. De andere bakjes veranderen het totaal, maar niet de verhouding tussen A en B.", "Every extra point is one times 2.7. The other trays change the total, but not the ratio between A and B."]
    },
    {
      q: ["Een bakje heeft score −5. Wat weet je over zijn kans?", "A tray has score −5. What do you know about its chance?"],
      opts: [
        ["De kans is min 5 procent", "The chance is minus 5 per cent"],
        ["De kans is klein, maar niet nul", "The chance is small, but not zero"],
        ["De kans is precies nul", "The chance is exactly zero"],
        ["Er is geen kans uit te rekenen bij een score onder nul", "No chance can be worked out for a score below zero"]
      ],
      a: 1,
      why: ["Vijf keer delen door 2,7 geeft een heel klein getal, maar het blijft boven nul.", "Dividing by 2.7 five times gives a very small number, but it stays above zero."]
    }
  ],
  kern: [
    ["Kansen zijn nooit onder nul en zijn samen precies 100 procent; scores niet.", "Chances are never below zero and add up to exactly 100 per cent; scores do not."],
    ["Elk punt extra score maakt iets ongeveer 2,7 keer zo waarschijnlijk.", "Every extra point of score makes something about 2.7 times as likely."],
    ["Daarna deel je door het totaal. Dat heet samen softmax.", "Then you divide by the total. Together that is called softmax."]
  ]
});
