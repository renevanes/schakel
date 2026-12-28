import { les } from '../../les.ts';

export default les({
  slug: "ai-verhaal-van-schaakcomputer-tot-chatbot",
  titel: ["Van schaakcomputer tot chatbot", "From chess computer to chatbot"],
  doel: ["Ontdek hoe AI in zeventig jaar veranderde: van regels die mensen opschreven naar modellen die zelf leren van miljoenen voorbeelden.", "Discover how AI changed in seventy years: from rules people wrote down to models that learn by themselves from millions of examples."],
  leer: ["Vroege AI volgde regels die mensen bedachten. Moderne AI leert patronen uit voorbeelden. Dat werkt pas sinds er genoeg voorbeelden en genoeg rekenkracht zijn.", "Early AI followed rules that people thought up. Modern AI learns patterns from examples. That has only worked since there have been enough examples and enough computing power."],
  kaarten: [
    {
      kop: ["Kan een machine denken?", "Can a machine think?"],
      tekst: ["In 1950 vroeg de Britse wiskundige Alan Turing zich af of een machine kan denken. Hij stelde een proef voor: als je via een scherm praat en niet merkt of het een mens of een machine is, wat is dan het verschil? Dat heet nu de Turingtest. In 1956 kreeg het onderzoek een naam: kunstmatige intelligentie, of AI. Over die proef wordt nog altijd geruzied: is goed nadoen hetzelfde als begrijpen?", "In 1950 the British mathematician Alan Turing wondered whether a machine can think. He proposed a test: if you chat through a screen and cannot tell whether it is a person or a machine, what is the difference? That is now called the Turing test. In 1956 the research got a name: artificial intelligence, or AI. People still argue about that test: is imitating well the same as understanding?"],
      bouwer: ["De naam AI komt van een zomerbijeenkomst in Dartmouth in Amerika. De onderzoekers dachten dat het in een paar jaar zou lukken. Dat viel tegen: computers waren te traag en er waren te weinig voorbeelden. Er volgden periodes met weinig geld, de AI-winters.", "The name AI comes from a summer meeting at Dartmouth in America. The researchers thought it would work within a few years. That was disappointing: computers were too slow and there were too few examples. Periods with little money followed, the AI winters."],
      maker: ["In 1958 bouwde Frank Rosenblatt de perceptron: één neuron dat zijn gewichten bijstelt na een fout. In 1969 lieten Minsky en Papert zien dat één neuron geen ANDERS (XOR) kan leren. Pas met meerdere lagen en terugrekenen (backpropagation, bekend vanaf 1986) kon dat wel.", "In 1958 Frank Rosenblatt built the perceptron: one neuron that adjusts its weights after a mistake. In 1969 Minsky and Papert showed that one neuron cannot learn XOR. Only with several layers and backpropagation (known from 1986) could it."]
    },
    {
      kop: ["Schaken met regels", "Chess with rules"],
      tekst: ["In 1997 versloeg de schaakcomputer Deep Blue wereldkampioen Garri Kasparov. Deep Blue leerde niet zelf. Hij rekende 200 miljoen stellingen per seconde door en beoordeelde ze met regels die schakers en programmeurs hadden opgeschreven: een toren is meer waard dan een paard. Vroeg je dezelfde machine om dammen, dan kon hij niets. Alles wat hij wist, was er door mensen in gestopt, en alleen voor dat ene spel. Een programma vol regels van een vakmens heet een expertsysteem.", "In 1997 the chess computer Deep Blue beat world champion Garry Kasparov. Deep Blue did not learn by itself. It calculated 200 million positions per second and judged them with rules that chess players and programmers had written down: a rook is worth more than a knight. Ask the same machine to play draughts, and it could do nothing. Everything it knew had been put in by people, and only for that one game. A program full of rules from a specialist is called an expert system."],
      bouwer: ["Zo’n systeem met regels werkt goed als je de regels kunt opschrijven. Maar probeer eens op te schrijven hoe je een kat herkent op een foto. Dat lukt niet: er zijn te veel soorten katten, houdingen en lichtval.", "Such a system with rules works well if you can write the rules down. But try writing down how you recognise a cat in a photo. That does not work: there are too many kinds of cats, poses and lighting."],
      maker: ["Deep Blue gebruikte zoeken in een boom van zetten (minimax met alfa-bètasnoei) op speciale schaakchips, met een evaluatiefunctie van duizenden met de hand afgestelde kenmerken. Dat heet symbolische AI: kennis staat er expliciet in, niet in geleerde gewichten.", "Deep Blue used search in a tree of moves (minimax with alpha-beta pruning) on special chess chips, with an evaluation function of thousands of hand-tuned features. That is called symbolic AI: knowledge is explicit, not in learned weights."]
    },
    {
      kop: ["Leren van miljoenen voorbeelden", "Learning from millions of examples"],
      tekst: ["In 2012 won een neuraal netwerk met grote voorsprong een wedstrijd in het herkennen van foto’s. Het had geleerd van 1,2 miljoen foto’s met het goede antwoord erbij, en rekende op videokaarten. In 2016 versloeg AlphaGo de beste go-spelers. Go heeft zoveel stellingen dat doorrekenen zoals Deep Blue onmogelijk is: AlphaGo had geleerd welke zetten goed voelen.", "In 2012 a neural network won a photo recognition contest by a wide margin. It had learned from 1.2 million photos with the right answer, and calculated on graphics cards. In 2016 AlphaGo beat the best go players. Go has so many positions that calculating ahead like Deep Blue is impossible: AlphaGo had learned which moves feel good."],
      bouwer: ["Drie dingen kwamen samen: veel voorbeelden van internet, snelle videokaarten die duizenden sommen tegelijk doen, en betere manieren om netwerken met veel lagen te trainen. Daarom heet dit deep learning: leren met diepe netwerken.", "Three things came together: many examples from the internet, fast graphics cards that do thousands of sums at once, and better ways to train networks with many layers. That is why this is called deep learning: learning with deep networks."],
      maker: ["AlexNet (2012) was een convolutienetwerk met 60 miljoen gewichten, getraind op ImageNet. Go heeft ongeveer 10¹⁷⁰ geldige stellingen, schaak ongeveer 10⁴⁴. AlphaGo combineerde een beleidsnetwerk en een waardenetwerk met boomzoeken, en verbeterde door tegen zichzelf te spelen.", "AlexNet (2012) was a convolutional network with 60 million weights, trained on ImageNet. Go has about 10¹⁷⁰ legal positions, chess about 10⁴⁴. AlphaGo combined a policy network and a value network with tree search, and improved by playing against itself."]
    },
    {
      kop: ["Taalmodellen", "Language models"],
      tekst: ["In 2017 bedachten onderzoekers een nieuw soort netwerk, de transformer, dat goed is in letten op welke woorden bij elkaar horen. Getraind op enorme hoeveelheden tekst leerde zo’n model het volgende woord voorspellen. Eind 2022 kwam ChatGPT: binnen twee maanden gebruikten 100 miljoen mensen het. Van technisch nieuwtje werd AI zo ineens iets waar iedereen over praatte.", "In 2017 researchers came up with a new kind of network, the transformer, which is good at paying attention to which words belong together. Trained on enormous amounts of text, such a model learned to predict the next word. At the end of 2022 ChatGPT arrived: within two months 100 million people were using it. That is how AI suddenly went from a technical novelty to something everyone talked about."],
      bouwer: ["Een taalmodel weet niet wat waar is. Het heeft geleerd welke woorden waarschijnlijk volgen. Daarom schrijft het vloeiend, maar kan het ook iets verzinnen. Na het voorspellen leert het nog van mensen welke antwoorden behulpzaam zijn.", "A language model does not know what is true. It has learned which words are likely to follow. That is why it writes fluently, but can also make things up. After predicting, it also learns from people which answers are helpful."],
      maker: ["Het artikel heette Attention Is All You Need. Een transformer verwerkt alle woorden van een tekst tegelijk en laat elk woord met aandacht (attention) kijken naar de andere. Daardoor kan training goed verdeeld worden over duizenden chips, en groeiden modellen naar honderden miljarden gewichten.", "The paper was called Attention Is All You Need. A transformer processes all words of a text at once and lets each word look at the others with attention. That allows training to be spread well over thousands of chips, and models grew to hundreds of billions of weights."]
    },
    {
      kop: ["Twee keer een AI-winter", "Two AI winters"],
      tekst: ["AI ging niet steeds vooruit. Rond 1974 en opnieuw rond 1988 bleek AI veel minder te kunnen dan beloofd. Het geld voor onderzoek droogde op: dat heet een AI-winter. Pas toen computers veel sneller werden en er via internet enorm veel voorbeelden kwamen, ging het weer hard. Een paar onderzoekers gingen toch door met neurale netwerken, ook toen bijna niemand er nog in geloofde. Zij kregen er later de grote prijzen voor.", "AI did not keep moving forward. Around 1974 and again around 1988 AI turned out to do far less than promised. The money for research dried up: that is called an AI winter. Only when computers became much faster and the internet brought huge numbers of examples did it speed up again. A few researchers carried on with neural networks anyway, even when hardly anyone believed in them. They later received the big prizes for it."],
      bouwer: ["De eerste winter kwam doordat regels opschrijven voor de echte wereld eindeloos bleek. De tweede kwam na programma’s met duizenden regels van experts: duur om bij te houden, en vaak fout zodra iets net buiten hun eigen klus viel.", "The first winter came because writing rules for the real world turned out to be endless. The second came after programs with thousands of rules from experts: expensive to keep up to date, and often wrong as soon as something fell just outside their own job."],
      maker: ["Neurale netwerken bestonden al sinds 1958, en terugrekenen werd in 1986 bekend. Ze werkten pas echt goed toen drie dingen samenkwamen: heel veel voorbeelden met het goede antwoord erbij, rekenkracht op videokaarten en betere trucs om diepe netwerken te laten leren.", "Neural networks existed as early as 1958, and backpropagation became known in 1986. They only really worked well when three things came together: huge numbers of examples with the right answer attached, computing power on graphics cards and better tricks to make deep networks learn."]
    },
    {
      kop: ["Na de eerste chatbots", "After the first chatbots"],
      tekst: ["Na 2022 ging het snel. Modellen leerden ook naar plaatjes kijken en naar geluid luisteren. Sommige denken eerst een tijdje na voordat ze antwoorden, en lossen zo moeilijkere sommen op. Andere kunnen zelf iets opzoeken of een programma gebruiken. Het rekenwerk eronder bleef hetzelfde: gewichten, optellen, drempels. Wie dat rekenwerk snapt, kan dus ook volgen wat er hierna komt.", "After 2022 things went fast. Models also learned to look at pictures and listen to sound. Some first think for a while before they answer, and so solve harder problems. Others can look something up themselves or use a program. The calculations underneath stayed the same: weights, adding, thresholds. So if you understand that calculating, you can also follow what comes next."],
      bouwer: ["Modellen die eerst een lange gedachtegang uitschrijven, kwamen in 2024. Ze zijn getraind om hun eigen stappen na te lopen. Dat kost meer rekenwerk per antwoord, maar helpt bij wiskunde en programmeren.", "Models that first write out a long line of thought came in 2024. They are trained to check their own steps. That costs more computation per answer, but helps with maths and programming."],
      maker: ["De rekenkracht om de grootste modellen te trainen werd sinds 2010 ruwweg elk jaar vier tot vijf keer zo groot. Daarnaast werd het trainen zelf efficiënter. Beide samen verklaren veel van de snelle vooruitgang.", "The computing power to train the biggest models has grown roughly four to five times every year since 2010. On top of that, training itself became more efficient. Together these explain much of the fast progress."]
    },
    {
      kop: ["Voorspellen is lastig", "Predicting is hard"],
      tekst: ["De geschiedenis van AI zit vol met verkeerde voorspellingen, twee kanten op. In de jaren vijftig dachten onderzoekers dat een denkende machine een paar jaar werk was. Maar rond 2015 dachten veel experts dat een computer pas over tien jaar de beste go-speler zou verslaan. Dat gebeurde al in 2016. Hoor je dus dat iets ‘over vijf jaar’ zeker komt, of nooit, dan mag je rustig je wenkbrauw optrekken.", "The history of AI is full of wrong predictions, in both directions. In the 1950s researchers thought a thinking machine was a few years of work. But around 2015 many experts thought a computer would only beat the best go player in ten years. That already happened in 2016. So if you hear that something is sure to come ‘in five years’, or never, feel free to raise an eyebrow."],
      bouwer: ["Wat voor mensen moeilijk is, zoals schaken, bleek voor computers vaak makkelijk. Wat voor mensen makkelijk is, zoals een kopje pakken of een grap snappen, bleek juist heel moeilijk.", "What is hard for people, like chess, often turned out to be easy for computers. What is easy for people, like picking up a cup or getting a joke, turned out to be very hard."],
      maker: ["Dat heet de paradox van Moravec (1988). Om vooruitgang te meten gebruiken onderzoekers vaste toetsen, maar nieuwe modellen halen die vaak binnen een paar jaar bijna helemaal. Dan zijn nieuwe, moeilijkere toetsen nodig.", "That is called Moravec’s paradox (1988). To measure progress researchers use fixed tests, but new models often almost max them out within a few years. Then new, harder tests are needed."]
    },
    {
      kop: ["De schaker in de kast", "The chess player in the cabinet"],
      tekst: ["In 1770 liet Wolfgang von Kempelen in Wenen een schaakmachine zien: een pop achter een kast vol tandwielen. De pop versloeg bijna iedereen. Jaren later werd bekend hoe dat kon: in de kast zat een echte schaker verstopt. Wie alleen de zetten zag, kon dat niet weten. Dat geldt nog steeds. Aan een goed antwoord zie je niet hoe het gemaakt is.", "In 1770 Wolfgang von Kempelen showed a chess machine in Vienna: a puppet behind a cabinet full of gears. The puppet beat almost everyone. Years later it became known how: a real chess player was hidden in the cabinet. If you only saw the moves, you could not know that. That is still true. A good answer does not show you how it was made."],
      bouwer: ["De schaker zat op een schuivende stoel. Zo bleef hij uit het zicht als de deurtjes van de kast open gingen. Magneten onder de stukken lieten hem zien welke zet er gedaan was, en met hefbomen bewoog hij de arm van de pop. Wil je weten wat een AI echt kan, dan is één mooi gesprek ook niet genoeg. Je hebt veel vragen nodig die hij nog niet kent.", "The player sat on a sliding seat. That kept them out of sight when the doors of the cabinet were opened. Magnets under the pieces showed them which move had been made, and with levers they moved the puppet’s arm. If you want to know what an AI can really do, one impressive conversation is not enough either. You need many questions it has not seen before."],
      maker: ["Een systeem waarvan je alleen de invoer en de uitvoer ziet, heet een zwarte doos (black box). Uit die twee alleen volgt niet welk proces ertussen zit. De proef van Turing uit 1950 kijkt bewust alleen naar het gedrag. Onderzoekers vullen dat nu aan door binnen in een neuraal netwerk te meten welke onderdelen bij welk begrip actief worden.", "A system of which you only see the input and the output is called a black box. From those two alone it does not follow which process sits in between. Turing’s test from 1950 deliberately looks only at behaviour. Researchers now add to that by measuring inside a neural network which parts become active for which concept."]
    }
  ],
  proef: {
    w: "aigeschiedenis",
    kop: ["Zet de geschiedenis op volgorde", "Put the history in order"],
    tekst: ["Zet de stappen in de geschiedenis van AI op volgorde, van de oudste naar de nieuwste. Schuif met de pijltjes en kijk na.", "Put the steps in the history of AI in order, from the oldest to the newest. Move them with the arrows and check."],
    opdracht: ["Zet alle vijf op volgorde.", "Put all five in order."]
  },
  vragen: [
    {
      q: ["Wat is het grote verschil tussen Deep Blue en AlphaGo?", "What is the big difference between Deep Blue and AlphaGo?"],
      opts: [
        ["Deep Blue volgde regels, AlphaGo leerde van voorbeelden", "Deep Blue followed rules, AlphaGo learned from examples"],
        ["Deep Blue leerde van voorbeelden, AlphaGo volgde regels", "Deep Blue learned from examples, AlphaGo followed rules"],
        ["AlphaGo rekende zonder chips, gewoon via internet", "AlphaGo calculated without chips, just over the internet"],
        ["Er is geen verschil, ze rekenen allebei alles door", "There is no difference, both calculate everything ahead"]
      ],
      a: 0,
      why: ["Bij go zijn te veel stellingen om door te rekenen. AlphaGo leerde zelf welke zetten goed zijn.", "In go there are too many positions to calculate ahead. AlphaGo learned by itself which moves are good."]
    },
    {
      q: ["Waarom is het moeilijk om met regels een kat op een foto te herkennen?", "Why is it hard to recognise a cat in a photo with rules?"],
      opts: [
        ["Er zijn te veel soorten katten, houdingen en lichtval", "There are too many kinds of cats, poses and lighting"],
        ["Katten bewegen te snel, dus elke foto is wazig", "Cats move too fast, so every photo is blurry"],
        ["Een computer kan geen kleuren zien, alleen zwart en wit", "A computer cannot see colours, only black and white"],
        ["Er bestaan te weinig foto’s van katten om regels te maken", "There are too few photos of cats to make rules from"]
      ],
      a: 0,
      why: ["Wat mensen zonder nadenken herkennen, is bijna niet in regels te vangen. Leren van voorbeelden lukt wel.", "What people recognise without thinking can hardly be captured in rules. Learning from examples does work."]
    },
    {
      q: ["Welke twee dingen maakten dat leren van voorbeelden vanaf 2012 ineens goed werkte?", "Which two things made learning from examples suddenly work well from 2012 on?"],
      opts: [
        ["Er waren genoeg voorbeelden, zoals 1,2 miljoen foto’s", "There were enough examples, such as 1.2 million photos"],
        ["Er was genoeg rekenkracht, op videokaarten", "There was enough computing power, on graphics cards"],
        ["Het idee van een neuron werd toen pas bedacht", "The idea of a neuron was only thought up then"],
        ["Computers konden toen zelf gaan denken", "Computers could then start to think for themselves"]
      ],
      a: [0, 1],
      why: ["Het netwerk van 2012 leerde van 1,2 miljoen foto’s en rekende op videokaarten. Het idee van een neuron is veel ouder, en denken doet een computer nog steeds niet.", "The 2012 network learned from 1.2 million photos and computed on graphics cards. The idea of a neuron is much older, and a computer still does not think."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Vroege AI, zoals de schaakcomputer Deep Blue, volgde regels die mensen bedachten.", "Early AI, such as the chess computer Deep Blue, followed rules people thought up."],
    ["Moderne AI leert patronen uit voorbeelden.", "Modern AI learns patterns from examples."],
    ["Dat werkt pas sinds er genoeg voorbeelden en genoeg rekenkracht zijn.", "That only works since there are enough examples and enough computing power."]
  ]
});
