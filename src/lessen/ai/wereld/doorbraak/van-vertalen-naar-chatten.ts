import { les } from '../../../les';

export default les({
  slug: "ai-hist-van-vertalen-naar-chatten",
  titel: ["Van vertalen naar chatten", "From translating to chatting"],
  doel: ["Ontdek hoe een oplossing voor vertalen in tien jaar uitgroeide tot chatbots, en welk klein stapje het grote publiek binnenhaalde.", "Discover how a solution for translating grew into chatbots in ten years, and which small step brought in the general public."],
  leer: ["De chatbot is niet in één keer bedacht. Woorden werden getallen, netwerken leerden vertalen, aandacht maakte lange zinnen mogelijk, en groter maken deed de rest. Pas toen mensen het model leerden om netjes te antwoorden, kon iedereen ermee praten.", "The chatbot was not invented in one go. Words became numbers, networks learned to translate, attention made long sentences possible, and making it bigger did the rest. Only when people taught the model to answer politely could everyone talk to it."],
  kaarten: [
    {
      kop: ["Woorden worden plekken op een kaart", "Words become places on a map"],
      tekst: ["Een netwerk rekent met getallen, dus wat doe je met een woord? In 2013 liet een groep bij Google een klein netwerk miljarden woorden lezen en steeds raden welke woorden in de buurt staan. Daarna had elk woord een eigen rij getallen, als een plek op een kaart. Kat stond vlak bij hond, en ver van fiets. Zelfs verschillen klopten: van man naar koning is bijna dezelfde stap als van vrouw naar koningin. Niemand had dat erin gezet.", "A network calculates with numbers, so what do you do with a word? In 2013 a group at Google had a small network read billions of words and keep guessing which words are nearby. After that every word had its own row of numbers, like a place on a map. Cat was close to dog, and far from bicycle. Even differences were right: from man to king is almost the same step as from woman to queen. Nobody had put that in."],
      bouwer: ["Dit heet woord-embedding, en het programma heette word2vec. Vooroordelen leerde het ook mee: dokter stond dichter bij man en verpleegkundige dichter bij vrouw, want zo stond het vaak in de teksten.", "This is called a word embedding, and the program was called word2vec. It also learned prejudices: doctor was closer to man and nurse closer to woman, because that is how the texts often had it."],
      maker: ["Elk woord werd een rij van ongeveer 300 getallen. Het idee is ouder: taalkundige J.R. Firth schreef in 1957 dat je een woord kent aan zijn gezelschap, en Yoshua Bengio leerde zulke rijen al in 2003 met een netwerk.", "Every word became a row of about 300 numbers. The idea is older: linguist J.R. Firth wrote in 1957 that you know a word by the company it keeps, and Yoshua Bengio already learned such rows with a network in 2003."]
    },
    {
      kop: ["Een zin door een rietje", "A sentence through a straw"],
      tekst: ["In 2014 leerden netwerken met een geheugen (LSTM) vertalen. Het ene las de Nederlandse zin en perste alles in één rij getallen, het andere maakte daar een Engelse zin van. Bij korte zinnen ging dat goed. Bij lange zinnen was het begin al vergeten als het einde kwam, alsof je een heel verhaal door een rietje moet blazen. De oplossing: laat het tweede netwerk bij elk woord terugkijken naar de hele zin, en kiezen waar het op let. Dat heet aandacht.", "In 2014 networks with a memory (LSTM) learned to translate. One read the Dutch sentence and squeezed everything into one row of numbers, the other turned that into an English sentence. With short sentences that went well. With long sentences the beginning was already forgotten when the end came, as if you had to blow a whole story through a straw. The solution: let the second network look back at the whole sentence for every word, and choose what to focus on. That is called attention."],
      bouwer: ["Een mens vertaalt ook zo. Je onthoudt niet de hele zin woord voor woord, maar kijkt steeds even terug naar het stukje dat je nodig hebt. Aandacht was toen nog een hulpje naast het gewone netwerk.", "A person translates like this too. You do not remember the whole sentence word by word, but keep glancing back at the piece you need. At that time attention was still a helper beside the ordinary network."],
      maker: ["Bahdanau, Cho en Bengio gaven elk bronwoord een gewicht, samen precies 1. De gewogen som gaat naar het volgende woord. Teken je de gewichten als een raster, dan zie je bij het vertalen welke woorden bij elkaar horen.", "Bahdanau, Cho and Bengio gave every source word a weight, adding up to exactly 1. The weighted sum goes to the next word. If you draw the weights as a grid, you can see which words belong together in translation."]
    },
    {
      kop: ["Alleen aandacht is genoeg", "Attention is all it takes"],
      tekst: ["In 2017 gooiden acht onderzoekers bij Google de rest weg. Hun netwerk las niet meer woord voor woord, maar keek naar alle woorden tegelijk, met alleen aandacht. Ze noemden het de transformer. Het doel was sneller vertalen, meer niet. Maar omdat alles tegelijk kan, kun je het werk verdelen over heel veel chips. Daardoor kon je ineens een netwerk trainen op een groot deel van het internet. Alle acht makers zijn later bij Google weggegaan.", "In 2017 eight researchers at Google threw the rest away. Their network no longer read word by word, but looked at all words at once, with attention only. They called it the transformer. The goal was faster translation, nothing more. But because everything can happen at once, you can divide the work over very many chips. That suddenly made it possible to train a network on a large part of the internet. All eight makers later left Google."],
      bouwer: ["Dit is een patroon in de geschiedenis: iets wordt bedacht voor één klus en blijkt voor veel meer te werken. De transformer zit nu ook in programma’s voor beeld, geluid, muziek en eiwitten.", "This is a pattern in history: something is invented for one job and turns out to work for much more. The transformer is now also in programs for images, sound, music and proteins."],
      maker: ["Een nadeel: elk woord kijkt naar elk ander, dus bij een twee keer zo lange tekst wordt het werk vier keer zo groot. Veel onderzoek sinds 2017 gaat over het goedkoper maken van die aandacht voor lange teksten.", "One drawback: every word looks at every other, so with a text twice as long the work becomes four times as large. Much research since 2017 is about making that attention cheaper for long texts."]
    },
    {
      kop: ["Groter, en nog eens groter", "Bigger, and bigger again"],
      tekst: ["OpenAI liet een transformer maar één ding doen: het volgende stukje tekst raden. De eerste GPT, uit 2018, had 117 miljoen getallen. GPT-2 had er een jaar later 1,5 miljard en schreef zulke goede verhalen dat het bedrijf hem eerst niet durfde te delen. GPT-3 had er in 2020 al 175 miljard. Hij kon ineens dingen waar niemand hem voor had getraind, zoals vertalen na een paar voorbeelden. Groter werd niet alleen beter, maar ook anders.", "OpenAI had a transformer do just one thing: guess the next piece of text. The first GPT, from 2018, had 117 million numbers. A year later GPT-2 had 1.5 billion and wrote such good stories that the company did not dare to share it at first. In 2020 GPT-3 already had 175 billion. It could suddenly do things nobody had trained it for, such as translating after a few examples. Bigger became not only better, but also different."],
      bouwer: ["Onderzoekers vonden een regelmaat: maak model, tekst en rekenkracht samen groter, en de fout daalt voorspelbaar. Daardoor durfden bedrijven miljoenen in één training te steken. Wat het model dan precies gaat kunnen, was minder voorspelbaar.", "Researchers found a regularity: make model, text and computing power larger together, and the error drops predictably. That is why companies dared to put millions into a single training run. What exactly the model would then be able to do was less predictable."],
      maker: ["Die schaalwetten zijn machtswetten: op een grafiek met logaritmische assen een rechte lijn. Of nieuwe vaardigheden echt plotseling opduiken, is omstreden. Soms lijkt dat zo doordat een toets alleen goed of fout kent.", "Those scaling laws are power laws: a straight line on a graph with logarithmic axes. Whether new skills really appear suddenly is disputed. Sometimes it looks that way because a test only knows right or wrong."]
    },
    {
      kop: ["Het gesprek begint", "The conversation begins"],
      tekst: ["GPT-3 kon veel, maar was lastig in gebruik. Stelde je een vraag, dan schreef hij soms nog drie vragen erachter, want zo gaat tekst op internet. Daarom lieten makers mensen voorbeeldgesprekken schrijven en antwoorden beoordelen, en trainden het model daarop bij. Op 30 november 2022 kwam er een simpel chatvenster omheen: ChatGPT, bedoeld als proef. Twee maanden later gebruikten naar schatting 100 miljoen mensen het. De techniek was al jaren oud, het gesprek was nieuw.", "GPT-3 could do a lot, but was awkward to use. If you asked a question, it sometimes wrote three more questions after it, because that is how text on the internet goes. So makers had people write example conversations and judge answers, and trained the model further on those. On 30 November 2022 a simple chat window was put around it: ChatGPT, meant as a trial. Two months later an estimated 100 million people were using it. The technology was years old, the conversation was new."],
      bouwer: ["Bijna zestig jaar na ELIZA praatten mensen dus weer massaal met een machine. Ook nu voelt het al snel alsof er iemand luistert. Het verschil: deze machine heeft veel gelezen en kan echt helpen, maar verzint ook dingen.", "So almost sixty years after ELIZA, people were talking to a machine in huge numbers again. Now too it quickly feels as if someone is listening. The difference: this machine has read a lot and can really help, but also makes things up."],
      maker: ["Het bijtrainen heet RLHF: leren van beoordelingen door mensen. Bij InstructGPT, begin 2022, vonden mensen antwoorden van een model met 1,3 miljard gewichten beter dan die van GPT-3 met 175 miljard.", "The further training is called RLHF: learning from judgements by people. With InstructGPT, early in 2022, people preferred answers from a model with 1.3 billion weights to those of GPT-3 with 175 billion."]
    }
  ],
  proef: {
    w: "ai-hist-van-vertalen-naar-chatten-p",
    kop: ["Proefje: van woord naar gesprek", "Try it: from word to conversation"],
    tekst: ["Vijf stappen in tien jaar. Wat was er eerst nodig?", "Five steps in ten years. What was needed first?"],
    opdracht: ["Zet de stappen op volgorde, van oud naar nieuw.", "Put the steps in order, from old to new."]
  },
  vragen: [
    {
      q: ["Waarom ging vertalen met een netwerk in 2014 mis bij lange zinnen?", "Why did translating with a network go wrong with long sentences in 2014?"],
      opts: [
        ["Alles moest in één rij getallen passen, dus het begin raakte zoek", "Everything had to fit in one row of numbers, so the beginning got lost"],
        ["Lange zinnen bevatten altijd woorden die in geen enkel woordenboek staan", "Long sentences always contain words that are not in any dictionary at all"],
        ["De computers konden geen Engels schrijven", "The computers could not write English"],
        ["Lange zinnen waren verboden", "Long sentences were forbidden"]
      ],
      a: 0,
      why: ["Met aandacht kijkt het netwerk bij elk woord terug naar de hele zin.", "With attention the network looks back at the whole sentence for every word."]
    },
    {
      q: ["Waarom kon je met de transformer veel grotere netwerken trainen?", "Why did the transformer allow much larger networks to be trained?"],
      opts: [
        ["Het werk is te verdelen over heel veel chips", "The work can be divided over very many chips"],
        ["Hij heeft helemaal geen voorbeelden meer nodig om te leren", "It no longer needs any examples at all in order to learn"],
        ["Hij leest maar één woord per tekst", "It reads only one word per text"],
        ["Hij werkt zonder getallen", "It works without numbers"]
      ],
      a: 0,
      why: ["Hij kijkt naar alle woorden tegelijk, dus de sommen hoeven niet op elkaar te wachten.", "It looks at all words at once, so the sums do not have to wait for each other."]
    },
    {
      q: ["Wat was er in november 2022 vooral nieuw aan ChatGPT?", "What was mainly new about ChatGPT in November 2022?"],
      opts: [
        ["Iedereen kon er gewoon een gesprek mee voeren", "Anyone could simply have a conversation with it"],
        ["Het was het allereerste programma waarmee je kon typen", "It was the very first program you could type with"],
        ["Het gebruikte voor het eerst een neuraal netwerk", "It was the first to use a neural network"],
        ["Het verzon nooit meer iets", "It never made anything up any more"]
      ],
      a: 0,
      why: ["De techniek eronder bestond al jaren. Het bijtrainen met mensen en het chatvenster maakten het verschil.", "The technology underneath had existed for years. The further training with people and the chat window made the difference."]
    }
  ],
  kern: [
    ["Woorden kregen in 2013 een plek als rij getallen.", "In 2013 words got a place as a row of numbers."],
    ["De transformer was bedoeld voor vertalen en bleek voor veel meer te werken.", "The transformer was meant for translating and turned out to work for much more."],
    ["ChatGPT was vooral nieuw doordat iedereen ermee kon praten.", "ChatGPT was new mainly because everyone could talk to it."]
  ]
});
