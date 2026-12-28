import { les } from '../../les.ts';

export default les({
  slug: "ai-wat-je-hierna-ziet",
  titel: ["Wat je hierna ziet", "What you see next"],
  doel: ["Ontdek hoe een app kiest welk filmpje je hierna ziet, en waarom je tijdlijn steeds meer op zichzelf gaat lijken.", "Discover how an app chooses which video you see next, and why your feed keeps looking more like itself."],
  leer: ["Een aanbeveling is een voorspelling van waar jij op klikt. Wat je kijkt, stuurt wat je daarna te zien krijgt.", "A recommendation is a prediction of what you will click. What you watch steers what you get to see next."],
  kaarten: [
    {
      kop: ["Een voorspelling, geen toeval", "A prediction, not chance"],
      tekst: ["Na een filmpje staat het volgende al klaar. Dat is geen toeval: de app voorspelt waar jij het langst naar blijft kijken. Hij gebruikt wat je eerder keek, waar je op tikte en hoe lang je bleef hangen. Zo werkt de tijdlijn van sociale media, zoals Instagram en Snapchat. Zelfs niets doen telt mee: blijf je drie tellen hangen bij een taart, dan is dat voor de app al een hint, ook al tikte je nergens op.", "After a video the next one is already waiting. That is no accident: the app predicts what you will keep watching longest. It uses what you watched before, what you tapped and how long you stayed. That is how the feed of social media like Instagram and Snapchat works. Even doing nothing counts: if you linger on a cake for three seconds, that is already a hint for the app, even though you tapped nothing."],
      bouwer: ["Een aanbevelingssysteem voorspelt voor elk filmpje hoe waarschijnlijk het is dat jij kijkt, klikt of blijft hangen. Het gebruikt je kijkgeschiedenis als trainingsdata en toont de filmpjes met de hoogste kans.", "A recommender system predicts for every video how likely it is that you will watch, click or stay. It uses your viewing history as training data and shows the videos with the highest probability."],
      maker: ["Het systeem schat per filmpje P(kijken | jij, filmpje) en sorteert daarop. Het leerdoel is vaak kijktijd of klikken, niet hoe nuttig of waar iets is. Wat het systeem optimaliseert, bepaalt wat je ziet.", "The system estimates P(watch | you, video) for each video and sorts on that. The learning goal is often watch time or clicks, not how useful or true something is. What the system optimises decides what you see."]
    },
    {
      kop: ["Jij en filmpjes als rijen getallen", "You and videos as rows of numbers"],
      tekst: ["Elk filmpje krijgt een rij getallen: hoeveel het over dieren gaat, over sport, over muziek. Jij krijgt ook zo’n rij, uit wat je keek. Lijken jouw getallen op die van een filmpje, dan krijg je het te zien. Net als woorden op een kaart in een taalmodel. De app weet dus niet wat een hond is of waarom jij ervan houdt. Hij ziet alleen dat twee rijen op elkaar lijken, en dat is vaak al genoeg om goed te raden.", "Every video gets a row of numbers: how much it is about animals, sport, music. You get such a row too, from what you watched. If your numbers look like those of a video, you get to see it. Just like words on a map in a language model. So the app does not know what a dog is or why you like them. It only sees that two rows look alike, and that is often enough to guess well."],
      bouwer: ["Filmpjes en gebruikers krijgen elk een embedding: een rij getallen met kenmerken. Hoe meer jouw rij lijkt op die van een filmpje, hoe hoger de score. Die rijen leert het systeem zelf uit miljoenen kijkbeurten.", "Videos and users each get an embedding: a row of numbers with features. The more your row resembles that of a video, the higher the score. The system learns those rows itself from millions of views."],
      maker: ["Score = gebruikersvector · filmvector (inwendig product). Bij collaboratief filteren leert het systeem beide vectoren zo dat het product de echte kijkbeurten voorspelt; mensen die op elkaar lijken, helpen elkaar zo aan tips.", "Score = user vector · video vector (dot product). In collaborative filtering the system learns both vectors so that the product predicts the real views; people who are alike thereby give each other tips."]
    },
    {
      kop: ["Een kring die zichzelf versterkt", "A loop that strengthens itself"],
      tekst: ["Kijk je een paar hondenfilmpjes, dan krijg je meer honden. Die kijk je, dus nog meer honden. Zo kan je tijdlijn steeds smaller worden: een bubbel. Daarom tonen goede apps af en toe bewust iets anders, en kun je zelf zoeken of je kijkgeschiedenis wissen. Bij honden is dat onschuldig. Gaat het over ziek zijn, uiterlijk of boze politiek, dan kan zo’n steeds smallere tijdlijn echt aan je gaan trekken, zonder dat iemand dat zo bedoelde.", "Watch a few dog videos and you get more dogs. You watch those, so even more dogs. That way your feed can get narrower and narrower: a bubble. That is why good apps sometimes show something different on purpose, and you can search yourself or clear your history. With dogs that is harmless. If it is about illness, looks or angry politics, such an ever narrower timeline can really start to pull at you, without anyone meaning it to."],
      bouwer: ["Wat je kijkt, wordt nieuwe trainingsdata. Zo ontstaat een terugkoppeling: het systeem toont wat je al kijkt, en leert daar weer van. Dat heet een filterbubbel. Bewust iets anders tonen heet verkennen, net als bij leren met beloning.", "What you watch becomes new training data. That creates a feedback loop: the system shows what you already watch, and learns from it again. That is called a filter bubble. Deliberately showing something different is called exploring, just like in reinforcement learning."],
      maker: ["De verdeling van de data hangt af van het model zelf (feedback loop). Zonder verkennen convergeert de tijdlijn naar een paar onderwerpen. Grote platforms in Europa moeten onder de Digital Services Act ook een tijdlijn aanbieden die niet op je profiel is gebaseerd.", "The distribution of the data depends on the model itself (feedback loop). Without exploration the feed converges to a few topics. Under the Digital Services Act, large platforms in Europe must also offer a feed that is not based on your profile."]
    },
    {
      kop: ["Een voorbeeld met getallen", "An example with numbers"],
      tekst: ["Stel dat een filmpje twee getallen krijgt: dieren 8 en sport 1. Jij hebt dieren 6 en sport 4. De app vermenigvuldigt en telt op: 8 × 6 + 1 × 4 = 52. Een voetbalfilmpje met dieren 0 en sport 9 krijgt 0 × 6 + 9 × 4 = 36. Het dierenfilmpje scoort hoger, dus dat zie je eerst. Echte apps doen dit met honderden getallen. Kijk je een week voetbal, dan schuift jouw rij op en wint het andere.", "Say a video gets two numbers: animals 8 and sport 1. You have animals 6 and sport 4. The app multiplies and adds: 8 × 6 + 1 × 4 = 52. A football video with animals 0 and sport 9 gets 0 × 6 + 9 × 4 = 36. The animal video scores higher, so you see it first. Real apps do this with hundreds of numbers. Watch football for a week, and your row shifts and the other wins."],
      bouwer: ["De score is het inproduct van jouw rij getallen en die van het filmpje: per getal vermenigvuldigen en alles optellen. Net als bij een neuron. De filmpjes met de hoogste score komen bovenaan.", "The score is the dot product of your row of numbers and the video’s: multiply per number and add everything up. Just like a neuron. The videos with the highest score go to the top."],
      maker: ["Dit heet matrixfactorisatie of een two-tower-model: één netwerk maakt een vector voor de gebruiker, één voor het item, en de score is hun inproduct. Een tweede, zwaarder model rangschikt daarna de beste paar honderd kandidaten opnieuw.", "This is called matrix factorisation or a two-tower model: one network makes a vector for the user, one for the item, and the score is their dot product. A second, heavier model then re-ranks the best few hundred candidates."]
    },
    {
      kop: ["Waar de app op stuurt", "What the app steers towards"],
      tekst: ["Een app kiest wat hij voorspelt. Meestal is dat: hoe lang blijf je kijken? Dan wint wat spannend, boos makend of verslavend is, ook als je je daarna niet beter voelt. Je kunt zelf bijsturen: zoek bewust iets anders, zeg niet geïnteresseerd, of zet een tijdslimiet. Sommige apps laten je ook een tijdlijn zonder aanbevelingen kiezen. Jouw aandacht is hun inkomen.", "An app chooses what it predicts. Usually that is: how long will you keep watching? Then what is exciting, makes you angry or is addictive wins, even if you do not feel better afterwards. You can steer it yourself: deliberately search for something else, say not interested, or set a time limit. Some apps also let you choose a feed without recommendations. Your attention is their income."],
      bouwer: ["Het doel waarop een aanbevelingssysteem traint, bepaalt wat het laat zien. Kijktijd, klikken en delen zijn makkelijk te meten, tevredenheid niet. In Europa moeten grote platforms een tijdlijn aanbieden die niet op jouw profiel is gebaseerd.", "The goal a recommender system trains for decides what it shows. Watch time, clicks and shares are easy to measure, satisfaction is not. In Europe large platforms must offer a feed that is not based on your profile."],
      maker: ["Optimaliseren op een meetbaar doel dat niet precies is wat je wilt, heet een proxydoel; het systeem kan het proxydoel halen ten koste van het echte doel. De Europese digitaledienstenverordening verplicht grote platforms uit te leggen hoe hun aanbevelingen werken.", "Optimising for a measurable goal that is not exactly what you want is called a proxy goal; the system can achieve the proxy at the cost of the real goal. The European Digital Services Act requires large platforms to explain how their recommendations work."]
    },
    {
      kop: ["Een nieuw filmpje zonder kijkers", "A new video without viewers"],
      tekst: ["Een filmpje dat net online staat, heeft nog geen kijkers. De app weet dus niet wie het leuk vindt. Daarom laat hij het eerst aan een kleine groep zien, die er waarschijnlijk van houdt. Blijven die lang kijken, dan krijgt een grotere groep het te zien. Zo kan een filmpje van iemand zonder volgers toch heel veel kijkers krijgen. Geluk speelt daarbij ook mee.", "A video that has just gone online has no viewers yet. So the app does not know who likes it. That is why it first shows it to a small group that will probably enjoy it. If they keep watching for a long time, a bigger group gets to see it. That way a video by someone with no followers can still get a huge number of viewers. Luck plays a part in that too."],
      bouwer: ["Voor een nieuw filmpje heeft de app nog geen kijkgegevens. Hij gebruikt eerst wat hij wel weet, zoals het onderwerp en de geluiden, en test het bij een kleine groep. De reacties van die groep bepalen hoe ver het filmpje daarna komt.", "For a new video the app has no viewing data yet. It first uses what it does know, such as the topic and the sounds, and tests it on a small group. The reactions of that group decide how far the video goes after that."],
      maker: ["Dit heet het koudestartprobleem. Een inhoudsmodel maakt eerst een embedding uit beeld, geluid en tekst. Daarna verdeelt het systeem vertoningen tussen bekende goede keuzes en nieuwe proeven (exploration versus exploitation) en werkt het de schatting bij met elke reactie.", "This is called the cold start problem. A content model first makes an embedding from image, sound and text. The system then splits impressions between known good choices and new trials (exploration versus exploitation) and updates the estimate with every reaction."]
    },
    {
      kop: ["Elke veeg is een voorbeeld", "Every swipe is an example"],
      tekst: ["Elke keer dat je doorveegt, iets bekijkt, opnieuw afspeelt of deelt, leert de app iets. Voor hem is dat een voorbeeld: dit filmpje, deze persoon, zo lang gekeken. Van al die voorbeelden van miljoenen mensen leert het model elke dag opnieuw. Daarom verandert je tijdlijn zo snel als je een paar dagen naar iets anders kijkt. Je stuurt hem dus de hele tijd, ook zonder dat je het merkt.", "Every time you swipe on, watch something, replay or share it, the app learns something. To it that is an example: this video, this person, watched this long. From all those examples from millions of people the model learns again every day. That is why your feed changes so fast when you watch something else for a few days. So you steer it all the time, even without noticing."],
      bouwer: ["Kijktijd, doorvegen, opnieuw afspelen en delen zijn allemaal signalen. Ze worden voorbeelden met een uitkomst, zoals hoe lang je keek. Het model wordt vaak bijgetraind, en jouw rij getallen schuift mee met wat je de laatste dagen deed.", "Watch time, swiping on, replaying and sharing are all signals. They become examples with an outcome, such as how long you watched. The model is retrained often, and your row of numbers shifts along with what you did in recent days."],
      maker: ["Impliciete feedback (kijkduur, skip, replay) is veel talrijker dan expliciete (liken). Aanbevelingsmodellen worden continu of dagelijks bijgetraind op deze logs. Recente interacties krijgen meer gewicht, zodat het gebruikersprofiel snel meebeweegt.", "Implicit feedback (watch time, skip, replay) is far more plentiful than explicit feedback (liking). Recommendation models are retrained continuously or daily on these logs. Recent interactions get more weight, so the user profile moves quickly."]
    }
  ],
  proef: {
    w: "tijdlijn",
    kop: ["Jouw tijdlijn", "Your feed"],
    tekst: ["Tik op filmpjes om ze te kijken. De tijdlijn rekent na elke tik opnieuw uit wat je hierna ziet.", "Tap videos to watch them. After every tap the feed works out again what you see next."],
    opdracht: ["Maak je tijdlijn zo dat drie van de vier filmpjes over één onderwerp gaan. Zet daarna Verras me aan.", "Make your feed so that three of the four videos are about one topic. Then switch on Surprise me."]
  },
  vragen: [
    {
      q: ["Wat voorspelt een app die filmpjes aanbeveelt?", "What does an app that recommends videos predict?"],
      opts: [
        ["Waar jij waarschijnlijk naar blijft kijken", "What you will probably keep watching"],
        ["Welk filmpje het best klopt en het meest waar is", "Which video is the most accurate and true"],
        ["Welk filmpje het nieuwst is, want nieuw gaat voor", "Which video is newest, because new comes first"],
        ["Wat jij het meest leerzaam zou vinden", "What you would find most educational"]
      ],
      a: 0,
      why: ["Kijken en klikken zijn het doel, niet of iets klopt.", "Watching and clicking are the goal, not whether something is right."]
    },
    {
      q: ["Waarom wordt een tijdlijn soms steeds smaller?", "Why does a feed sometimes get narrower and narrower?"],
      opts: [
        ["Wat je kijkt, stuurt wat je daarna krijgt, en dat kijk je weer", "What you watch steers what comes next, and you watch that too"],
        ["Omdat er maar weinig filmpjes over jouw onderwerpen bestaan", "Because only a few videos exist about the things you like"],
        ["Omdat je telefoon vol raakt en oude filmpjes weggooit", "Because your phone fills up and throws out old videos"],
        ["Omdat de app na een tijdje vergeet wat jij leuk vond", "Because after a while the app forgets what you liked"]
      ],
      a: 0,
      why: ["Dat heet een filterbubbel: een kring die zichzelf versterkt.", "That is called a filter bubble: a loop that strengthens itself."]
    },
    {
      q: ["Wat helpt tegen een bubbel?", "What helps against a bubble?"],
      opts: [
        ["Zelf zoeken en bewust iets anders laten zien", "Searching yourself and deliberately watching other things"],
        ["Nog meer van hetzelfde kijken, tot je er genoeg van hebt", "Watching even more of the same until you have had enough"],
        ["De app vaker openen, zodat hij je beter leert kennen", "Opening the app more often so it gets to know you better"],
        ["Het geluid uitzetten", "Turning the sound off"]
      ],
      a: 0,
      why: ["Iets nieuws kijken geeft het systeem nieuwe voorbeelden.", "Watching something new gives the system new examples."]
    }
  ],
  kern: [
    ["Een aanbeveling is een voorspelling van waar jij op klikt of naar blijft kijken.", "A recommendation is a prediction of what you will click on or keep watching."],
    ["Jij en elk filmpje zijn rijen getallen; wat het meest op jouw rij lijkt, komt bovenaan.", "You and every video are rows of numbers; what most resembles your row comes to the top."],
    ["Wat je kijkt, stuurt wat je daarna ziet, en zo versterkt de kring zichzelf.", "What you watch steers what you see next, and that is how the loop reinforces itself."]
  ]
});
