import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-van-ruis-naar-plaatje",
  titel: ["Van ruis naar plaatje", "From noise to picture"],
  doel: ["Volg hoe een beeldmaker uit sneeuw een plaatje maakt, sneller rekent in een kleine ruimte en met een tekst wordt gestuurd.", "Follow how an image maker makes a picture from snow, calculates faster in a small space and is steered by a text."],
  leer: ["Een beeldmaker haalt in stapjes ruis weg, rekent in een samengevatte versie van het plaatje en stuurt met het verschil tussen een gok met en zonder tekst.", "An image maker removes noise in steps, calculates in a summarised version of the picture and steers with the difference between a guess with and without text."],
  kaarten: [
    {
      kop: ["Stapje voor stapje terug", "Step by step back"],
      tekst: ["Begin met pure sneeuw. Laat het netwerk raden welke ruis erop zit, en haal een klein deel daarvan weg. Nu is het iets minder ruizig. Herhaal dat. Eerst ontstaan grote vlekken, dan vormen, dan details. Na de laatste stap staat er een nieuw plaatje dat nog nooit bestond. Begin je met andere sneeuw, dan komt er bij dezelfde zin een ander plaatje uit. Daarom krijg je in een app vaak vier voorstellen tegelijk.", "Start with pure snow. Let the network guess which noise is on it, and remove a small part of it. Now it is a bit less noisy. Repeat that. First big blobs appear, then shapes, then details. After the last step there is a new picture that never existed before. If you start with different snow, the same sentence gives a different picture. That is why an app often gives you four proposals at once."],
      bouwer: ["In de eerste versie deed je alle 1000 stappen en deed je bij elke stap ook een beetje nieuwe ruis erbij. Dat toevallige stukje zorgt voor variatie: elke keer een ander plaatje, ook vanuit dezelfde sneeuw.", "In the first version you did all 1000 steps and at every step also added a little new noise. That random bit provides variety: a different picture every time, even from the same snow."],
      maker: ["xₜ₋₁ = (xₜ − βₜ ÷ √(1 − ᾱₜ) × ε_θ) ÷ √(1 − βₜ) + σₜ × z. Grote vormen worden vroeg bepaald, als de signaal-ruisverhouding laag is; fijne textuur pas in de laatste stappen.", "xₜ₋₁ = (xₜ − βₜ ÷ √(1 − ᾱₜ) × ε_θ) ÷ √(1 − βₜ) + σₜ × z. Big shapes are decided early, when the signal-to-noise ratio is low; fine texture only in the last steps."]
    },
    {
      kop: ["Minder stappen", "Fewer steps"],
      tekst: ["Duizend keer een groot netwerk doorrekenen duurt lang. Slimmere rekenmethoden springen in grotere stappen, zonder nieuwe ruis toe te voegen. Dan zijn 20 tot 50 stappen genoeg. Nog sneller: een tweede netwerk leert in één tot vier stappen te doen wat het eerste in vijftig deed. Zo’n snelle versie levert wel iets in: de plaatjes lijken vaker op elkaar, en kleine details gaan eerder mis.", "Calculating a big network a thousand times takes a long time. Smarter calculation methods jump in bigger steps, without adding new noise. Then 20 to 50 steps are enough. Even faster: a second network learns to do in one to four steps what the first did in fifty. Such a fast version does give something up: the pictures look more alike, and small details go wrong sooner."],
      bouwer: ["De rekenmethode heet een sampler. DDIM was de eerste die zonder nieuwe ruis werkte: dezelfde sneeuw geeft dan altijd hetzelfde plaatje. Het overbrengen naar een sneller netwerk heet distillatie.", "The calculation method is called a sampler. DDIM was the first that worked without new noise: the same snow then always gives the same picture. Transferring to a faster network is called distillation."],
      maker: ["Het terugrekenen is het oplossen van een differentiaalvergelijking; betere oplossers (zoals DPM-Solver) nemen hogere-orde stappen. Nieuwere modellen leren een rechte weg van ruis naar beeld (flow matching), zodat grote stappen minder fout gaan.", "Calculating back is solving a differential equation; better solvers (such as DPM-Solver) take higher-order steps. Newer models learn a straight path from noise to picture (flow matching), so that big steps go less wrong."]
    },
    {
      kop: ["Rekenen in een kleine ruimte", "Calculating in a small space"],
      tekst: ["Een plaatje van 512 bij 512 met drie kleuren is 786 432 getallen. Een apart netwerk vat dat eerst samen tot 64 bij 64 bij 4: 16 384 getallen, 48 keer zo weinig. De ruis weghalen gebeurt in die kleine versie. Pas helemaal aan het eind pakt het andere netwerk het weer uit tot een groot plaatje. Daar komt het ook door dat heel kleine lettertjes soms onleesbaar zijn.", "A picture of 512 by 512 with three colours is 786,432 numbers. A separate network first summarises that into 64 by 64 by 4: 16,384 numbers, 48 times fewer. Removing the noise happens in that small version. Only at the very end does the other network unpack it again into a big picture. That is also why very small letters are sometimes unreadable."],
      bouwer: ["Dat heet latente diffusie: het rekenen gebeurt in de latente ruimte van een autoencoder (VAE). De autoencoder bewaart vooral wat je ziet en gooit weg wat je oog niet mist. Zo werd beelden maken op een gewone videokaart mogelijk.", "That is called latent diffusion: the calculating happens in the latent space of an autoencoder (VAE). The autoencoder keeps mainly what you see and throws away what your eye does not miss. That made image generation possible on an ordinary graphics card."],
      maker: ["De VAE wordt los getraind met een mix van pixelfout, een waarnemingsfout (verschil in kenmerken van een beeldnetwerk) en een tegenspeler die nep van echt onderscheidt. Fijne details zoals kleine letters en vingers lijden het eerst onder de compressie.", "The VAE is trained separately with a mix of pixel error, a perceptual error (difference in features of an image network) and an adversary that tells fake from real. Fine details such as small letters and fingers suffer first from the compression."]
    },
    {
      kop: ["Een tekst stuurt mee", "A text helps steer"],
      tekst: ["Je typt ‘een rode fiets bij de zee’. Een tekstnetwerk maakt daar een rij getallen van per woord. Bij elke stap mag het ruisnetwerk via aandacht naar die woorden kijken. Zo raadt het niet zomaar ruis, maar de ruis die je moet weghalen om bij een rode fiets aan zee uit te komen. Laat je een woord weg, zoals ‘rode’, dan kiest het zelf een kleur die vaak bij fietsen voorkomt.", "You type ‘a red bicycle by the sea’. A text network turns that into a row of numbers per word. At every step the noise network may look at those words via attention. That way it does not just guess noise, but the noise you have to remove to end up at a red bicycle by the sea. If you leave out a word, such as ‘red’, it picks a colour itself that is common for bicycles."],
      bouwer: ["Dit is cross-attention: de vragen komen uit het plaatje, de sleutels en waarden uit de tekst. Elk stukje plaatje kijkt zo welke woorden voor hem belangrijk zijn. Daardoor kun je ook zien welk woord waar in het plaatje terechtkwam.", "This is cross-attention: the queries come from the picture, the keys and values from the text. Every piece of the picture looks in this way at which words matter to it. That also lets you see which word ended up where in the picture."],
      maker: ["Als tekstnetwerk gebruikt men de tekstkant van een beeld-tekstmodel of een groot taalmodel. Een groter taalmodel maakt plaatjes die lange, precieze beschrijvingen beter volgen, zoals ‘drie appels links van een blauwe kom’.", "As text network people use the text side of an image-text model or a large language model. A bigger language model makes pictures that follow long, precise descriptions better, such as ‘three apples to the left of a blue bowl’."]
    },
    {
      kop: ["Sterker sturen", "Steering harder"],
      tekst: ["Laat het netwerk twee keer raden: één keer met de tekst en één keer zonder. Het verschil wijst de kant op van ‘meer zoals de tekst’. Neem dat verschil een paar keer extra: zonder + w × (met − zonder). Met w = 1 krijg je gewoon de gok met tekst. Met w = 7,5 volgt het plaatje de tekst veel beter. Draai je hem te hoog, dan worden de kleuren schreeuwerig en lijkt alles op elkaar.", "Let the network guess twice: once with the text and once without. The difference points in the direction of ‘more like the text’. Take that difference a few extra times: without + w × (with − without). With w = 1 you just get the guess with text. With w = 7.5 the picture follows the text much better. Turn it up too high, and the colours become garish and everything looks alike."],
      bouwer: ["Dit heet classifier-free guidance. Bij het oefenen laat je de tekst in zo’n tien procent van de gevallen weg, zodat hetzelfde netwerk beide gokken kan. Een te grote w geeft schreeuwerige kleuren, te scherpe randen en minder variatie.", "This is called classifier-free guidance. When practising you leave out the text in about ten percent of the cases, so the same network can make both guesses. Too large a w gives garish colours, edges that are too sharp and less variety."],
      maker: ["ε̂ = ε(x, ∅) + w × (ε(x, c) − ε(x, ∅)). Het kost twee doorrekeningen per stap. Een negatieve prompt vervangt ∅ door een tekst die je juist niet wilt. Distillatie kan de sturing ook in het netwerk zelf bakken.", "ε̂ = ε(x, ∅) + w × (ε(x, c) − ε(x, ∅)). It costs two passes per step. A negative prompt replaces ∅ with a text you specifically do not want. Distillation can also bake the guidance into the network itself."]
    },
    {
      kop: ["Video en de kosten", "Video and the costs"],
      tekst: ["Video is hetzelfde, maar met tijd erbij: het netwerk haalt ruis weg uit een blok van beelden tegelijk, zodat ze bij elkaar passen. Dat is veel meer rekenwerk. Een paar seconden video kan evenveel kosten als honderden plaatjes. En wat het model maakt, hangt af van de beelden waarop het oefende. Daarom zijn de filmpjes kort, en verandert er soms ineens een jas van kleur.", "Video is the same, but with time added: the network removes noise from a block of frames at once, so that they fit together. That is much more computation. A few seconds of video can cost as much as hundreds of pictures. And what the model makes depends on the pictures it practised on. That is why the clips are short, and why a coat sometimes suddenly changes colour."],
      bouwer: ["Videomodellen vatten ook de tijd samen: bijvoorbeeld 4 beelden tot 1 en elk beeld 8 keer kleiner. Daarna leest een transformer de stukjes in ruimte en tijd. Een video die er echt uitziet, is geen bewijs dat iets gebeurd is.", "Video models also summarise time: for example 4 frames into 1 and every frame 8 times smaller. Then a transformer reads the pieces in space and time. A video that looks real is no proof that something happened."],
      maker: ["Omdat de trainingsbeelden van het internet komen, kan een model stijlen van makers en gezichten van echte mensen nadoen. Daarom voegen makers onzichtbare watermerken en herkomstgegevens toe (zoals C2PA), en filteren ze trainingsdata.", "Because the training images come from the internet, a model can imitate styles of artists and faces of real people. That is why makers add invisible watermarks and provenance data (such as C2PA), and filter training data."]
    },
    {
      kop: ["Een foto bijwerken", "Editing a photo"],
      tekst: ["Je hoeft niet altijd bij pure sneeuw te beginnen. Neem je eigen foto, strooi er een flinke laag sneeuw over, en laat het netwerk die met een tekst weer weghalen. Weinig sneeuw: de foto blijft bijna hetzelfde. Veel sneeuw: het netwerk heeft meer vrijheid en verandert meer. Wil je maar één stukje aanpassen, dan strooi je alleen daar sneeuw.", "You do not always have to start from pure static. Take your own photo, sprinkle a thick layer of static over it, and let the network remove it again with a text. Little static: the photo stays almost the same. Lots of static: the network has more freedom and changes more. If you only want to change one part, you only sprinkle static there."],
      bouwer: ["Begin niet bij de laatste stap, maar halverwege: de foto plus ruis voor bijvoorbeeld stap 600 van de 1000. Het netwerk loopt dan de laatste 600 stappen terug, gestuurd door je tekst. Bij invullen blijft buiten het gekozen vlak steeds de echte foto staan.", "Do not start at the last step, but halfway: the photo plus noise for, say, step 600 of 1000. The network then walks back the last 600 steps, steered by your text. When filling in, the real photo stays in place outside the chosen area at every step."],
      maker: ["SDEdit en image-to-image: diffuseer x₀ naar een tussenstap t = s · T met sterkte s en ontruis vanaf daar met de tekstconditie. Inpainting vervangt na elke stap de bekende pixels door een geruisde versie van het origineel, of gebruikt een model dat het masker als extra invoer krijgt.", "SDEdit and image-to-image: diffuse x₀ to an intermediate step t = s · T with strength s and denoise from there with the text condition. Inpainting replaces the known pixels after each step with a noised version of the original, or uses a model that gets the mask as extra input."]
    }
  ],
  proef: {
    w: "diepSturen",
    kop: ["Proefje: hoe hard stuur je?", "Try it: how hard do you steer?"],
    tekst: ["Twee gokken van de ruis: zonder tekst en met tekst. Kies hoe vaak je het verschil neemt, en zie wat er met het plaatje gebeurt.", "Two guesses of the noise: without text and with text. Choose how many times you take the difference, and see what happens to the picture."],
    opdracht: ["Kies de sterkte waarbij het plaatje de tekst volgt zonder door te schieten.", "Choose the strength at which the picture follows the text without overshooting."]
  },
  vragen: [
    {
      q: ["Een plaatje van 512 × 512 × 3 wordt 64 × 64 × 4. Hoeveel keer zo weinig getallen is dat?", "A picture of 512 × 512 × 3 becomes 64 × 64 × 4. How many times fewer numbers is that?"],
      opts: [
        ["48 keer", "48 times"],
        ["8 keer", "8 times"],
        ["64 keer", "64 times"],
        ["3 keer", "3 times"]
      ],
      a: 0,
      why: ["786 432 ÷ 16 384 = 48.", "786,432 ÷ 16,384 = 48."]
    },
    {
      q: ["Zonder tekst gokt het netwerk 1, met tekst 1,4. Wat wordt de gok bij w = 5?", "Without text the network guesses 1, with text 1.4. What does the guess become at w = 5?"],
      opts: [
        ["3", "3"],
        ["1,4", "1.4"],
        ["7", "7"],
        ["2,4", "2.4"]
      ],
      a: 0,
      why: ["1 + 5 × (1,4 − 1) = 1 + 2 = 3.", "1 + 5 × (1.4 − 1) = 1 + 2 = 3."]
    },
    {
      q: ["Waarom laat je bij het oefenen soms de tekst weg?", "Why do you sometimes leave out the text when practising?"],
      opts: [
        ["Dan kan één netwerk beide gokken maken", "Then one network can make both guesses"],
        ["Dan leert het netwerk sneller lezen", "Then the network learns to read faster"],
        ["Dan worden de plaatjes kleiner", "Then the pictures become smaller"],
        ["Dan hoeft er geen ruis meer bij", "Then no more noise needs to be added"]
      ],
      a: 0,
      why: ["Sturen vraagt een gok met en een gok zonder tekst. Door de tekst soms weg te laten leert één netwerk ze allebei.", "Steering needs a guess with and a guess without text. By sometimes leaving out the text one network learns both."]
    },
    {
      q: ["Wat maakt beelden maken sneller?", "What makes generating pictures faster?"],
      opts: [
        ["Rekenen in een samengevatte versie van het plaatje", "Calculating in a summarised version of the picture"],
        ["Een sampler die in grotere stappen springt", "A sampler that jumps in bigger steps"],
        ["Een tweede netwerk dat in een paar stappen leert te doen wat het eerste in vijftig deed", "A second network that learns to do in a few steps what the first did in fifty"],
        ["Een grotere sturing w", "A larger guidance w"],
        ["Meer nieuwe ruis toevoegen bij elke stap", "Adding more new noise at every step"]
      ],
      a: [0, 1, 2],
      why: ["Een kleine ruimte, grotere stappen en distillatie besparen rekenwerk. w verandert hoe sterk de tekst telt, en extra ruis maakt het niet sneller.", "A small space, bigger steps and distillation save computation. w changes how strongly the text counts, and extra noise does not make it faster."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een beeldmaker haalt in stapjes ruis weg, tegenwoordig in 20 tot 50 stappen of minder.", "An image maker removes noise in steps, nowadays in 20 to 50 steps or fewer."],
    ["Rekenen in een samengevatte versie van het plaatje bespaart tientallen keren rekenwerk.", "Calculating in a summarised version of the picture saves tens of times the computation."],
    ["Sturen versterkt het verschil tussen een gok met en zonder tekst.", "Steering amplifies the difference between a guess with and without text."]
  ]
});
