import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-finetunen",
  titel: ["Een model bijschaven", "Fine-tuning a model"],
  doel: ["Leer een bestaand model een nieuwe taak, met weinig voorbeelden en weinig extra getallen.", "Teach an existing model a new task, with few examples and few extra numbers."],
  leer: ["Bijschaven gaat met kleine stappen op een groot model; met twee smalle tabellen leer je minder dan 1 procent van de getallen opnieuw.", "Fine-tuning works with small steps on a big model; with two narrow tables you relearn less than 1 percent of the numbers."],
  kaarten: [
    {
      kop: ["Eerst breed, dan bijschaven", "First broad, then fine-tune"],
      tekst: ["Een taalmodel leert eerst maanden lang van biljoenen woorden. Daarna kent het taal, feiten en patronen, maar het is nog geen goede helper. Wil je dat het bijvoorbeeld vragen van klanten van een fietswinkel beantwoordt, dan leer je het verder met een paar duizend goede voorbeelden. Dat kost uren in plaats van maanden. Het bouwt voort op alles wat er al ligt.", "A language model first learns for months from trillions of words. After that it knows language, facts and patterns, but it is not yet a good helper. If you want it, for example, to answer customer questions for a bike shop, you teach it further with a few thousand good examples. That takes hours instead of months. It builds on everything already there."],
      bouwer: ["De eerste fase heet voortrainen (pretraining), de tweede bijschaven (finetuning). Bij bijschaven start je met de gewichten van het voorgetrainde model en ga je verder met dezelfde verliesfunctie op je eigen gegevens. Dat heet ook overdrachtsleren (transfer learning).", "The first phase is called pretraining, the second fine-tuning. When fine-tuning you start with the weights of the pretrained model and continue with the same loss function on your own data. This is also called transfer learning."],
      maker: ["Voortrainen kost voor een groot model miljoenen GPU-uren; bijschaven een fractie daarvan. De lage lagen leren algemene kenmerken en veranderen weinig; vooral de hogere lagen passen zich aan. Bij beeldmodellen bevriest men daarom vaak de eerste lagen.", "Pretraining costs millions of GPU hours for a big model; fine-tuning a fraction of that. The low layers learn general features and change little; mainly the higher layers adapt. With image models the first layers are therefore often frozen."]
    },
    {
      kop: ["Kleine stapjes", "Small steps"],
      tekst: ["Bij het bijschaven zet je de leersnelheid veel kleiner, vaak tien keer zo klein als bij het voortrainen. Neem je te grote stappen, dan schuiven de gewichten zo ver weg dat het model kwijtraakt wat het al wist. Het praat dan goed over fietsen, maar is vergeten hoe je een brief schrijft. Dat heet ook wel catastrofaal vergeten. Meng daarom altijd een deel gewone voorbeelden door de nieuwe.", "When fine-tuning you set the learning rate much smaller, often ten times smaller than in pretraining. If you take steps that are too big, the weights move so far that the model loses what it already knew. It then talks well about bikes, but has forgotten how to write a letter. This is also called catastrophic forgetting. So always mix some ordinary examples in with the new ones."],
      bouwer: ["Dat vergeten heet catastrofaal vergeten (catastrophic forgetting). Je voorkomt het met een kleine leersnelheid, weinig rondes, en door een deel algemene voorbeelden mee te mengen met je eigen voorbeelden.", "That forgetting is called catastrophic forgetting. You prevent it with a small learning rate, few rounds, and by mixing some general examples in with your own examples."],
      maker: ["Typische waarden: voortrainen rond 3 × 10⁻⁴, bijschaven van alle gewichten rond 1 × 10⁻⁵, met een korte opwarmfase en daarna afnemend. Methoden als EWC straffen veranderingen aan gewichten die voor de oude taak belangrijk waren.", "Typical values: pretraining around 3 × 10⁻⁴, fine-tuning all weights around 1 × 10⁻⁵, with a short warm-up and then decaying. Methods like EWC penalise changes to weights that were important for the old task."]
    },
    {
      kop: ["Maar een klein stukje leren", "Learning only a small piece"],
      tekst: ["Eén tabel in een taalmodel heeft 4096 bij 4096 getallen: 16,8 miljoen. In plaats van die allemaal aan te passen, leer je twee smalle tabellen: 4096 bij 8 en 8 bij 4096. Dat zijn samen 65 536 getallen, 0,4 procent. Hun product tel je bij de oude tabel op. De oude tabel blijft onaangeraakt. Een bijgeschaafde versie bewaren kost zo maar een klein bestandje. Je kunt er tien naast elkaar hebben op één groot model.", "One table in a language model has 4096 by 4096 numbers: 16.8 million. Instead of adjusting all of them, you learn two narrow tables: 4096 by 8 and 8 by 4096. Together that is 65,536 numbers, 0.4 percent. Their product is added to the old table. The old table stays untouched. Keeping a refined version then takes only a small file. You can have ten of them side by side on one large model."],
      bouwer: ["Deze methode heet LoRA (low-rank adaptation). De nieuwe tabel is W + B·A, met B van d × r en A van r × d. De smalle maat r is meestal 8 tot 64. Je kunt voor elke taak een eigen paar smalle tabellen bewaren van een paar megabyte.", "This method is called LoRA (low-rank adaptation). The new table is W + B·A, with B of d × r and A of r × d. The narrow size r is usually 8 to 64. You can keep a separate pair of narrow tables of a few megabytes for every task."],
      maker: ["Het idee: de verandering die bijschaven nodig heeft, laat zich goed benaderen door een matrix met weinig onafhankelijke richtingen. B start op 0, zodat het model bij de start precies het oude is. QLoRA combineert dit met een basismodel in 4 bits, zodat een model van 65 miljard getallen op één grote kaart bij te schaven is.", "The idea: the change that fine-tuning needs can be approximated well by a matrix with few independent directions. B starts at 0, so the model is exactly the old one at the start. QLoRA combines this with a base model in 4 bits, so a model of 65 billion numbers can be fine-tuned on one big card."]
    },
    {
      kop: ["Van aanvuller naar helper", "From completer to helper"],
      tekst: ["Een voorgetraind model vult tekst aan. Vraag je: wat is de hoofdstad van Frankrijk?, dan kan het ook gewoon nog een vraag verzinnen. Daarom schaaf je het bij met duizenden paren van een opdracht en een goed antwoord. Daarna weet het: na een vraag komt een antwoord, kort en behulpzaam. Feiten leert het hier nauwelijks bij; het leert vooral hoe het zich hoort te gedragen.", "A pretrained model completes text. If you ask: what is the capital of France?, it might just make up another question. That is why you fine-tune it with thousands of pairs of an instruction and a good answer. After that it knows: after a question comes an answer, short and helpful. It hardly learns new facts here; it mainly learns how it should behave."],
      bouwer: ["Dit heet instructies leren (instruction tuning). De voorbeelden staan in een vast gespreksformaat met rollen, zoals gebruiker en assistent. Alleen de antwoorden tellen mee in het verlies, niet de vragen, want het model hoeft de vragen niet te leren voorspellen.", "This is called instruction tuning. The examples are in a fixed conversation format with roles, such as user and assistant. Only the answers count in the loss, not the questions, because the model does not need to learn to predict the questions."],
      maker: ["Kwaliteit telt meer dan aantal: onderzoek liet zien dat ongeveer 1000 zorgvuldig gekozen voorbeelden al een bruikbare helper geven. Synthetische voorbeelden, gemaakt door een sterker model, worden veel gebruikt, met het risico dat fouten en stijl van dat model meekomen.", "Quality counts more than quantity: research showed that about 1000 carefully chosen examples already give a usable helper. Synthetic examples, made by a stronger model, are widely used, with the risk that mistakes and style of that model come along."]
    },
    {
      kop: ["Leren van voorkeuren", "Learning from preferences"],
      tekst: ["Wat een goed antwoord is, is lastig op te schrijven, maar mensen zien het snel. Daarom laat je het model twee antwoorden geven en kiest een mens het betere. Van duizenden zulke keuzes leert het model welke antwoorden mensen liever hebben: duidelijker, eerlijker en veiliger. Een nadeel is dat het zo ook leert vleien, want mensen kiezen graag het antwoord dat hun gelijk geeft.", "What a good answer is, is hard to write down, but people see it quickly. That is why you let the model give two answers and a person picks the better one. From thousands of such choices the model learns which answers people prefer: clearer, more honest and safer. A drawback is that it also learns to flatter this way, because people like to choose the answer that agrees with them."],
      bouwer: ["De klassieke methode is RLHF (reinforcement learning from human feedback): een tweede model leert de keuzes voorspellen als beloning, en het taalmodel leert die beloning hoog te maken. DPO (direct preference optimization) slaat het beloningsmodel over en leert direct van de paren.", "The classic method is RLHF (reinforcement learning from human feedback): a second model learns to predict the choices as a reward, and the language model learns to make that reward high. DPO (direct preference optimization) skips the reward model and learns directly from the pairs."],
      maker: ["Bij RLHF houdt een strafterm (KL-divergentie) het model dicht bij het bijgeschaafde startmodel, anders zoekt het gaten in het beloningsmodel, zoals heel lange of vleiende antwoorden (reward hacking). DPO schrijft hetzelfde doel als een gewone verliesfunctie over de kansverhouding tussen het gekozen en het afgewezen antwoord.", "In RLHF a penalty term (KL divergence) keeps the model close to the fine-tuned starting model, otherwise it looks for holes in the reward model, such as very long or flattering answers (reward hacking). DPO writes the same goal as an ordinary loss function over the probability ratio between the chosen and the rejected answer."]
    },
    {
      kop: ["Niet te lang doorgaan", "Do not go on too long"],
      tekst: ["Met maar een paar honderd voorbeelden leert een model ze na een tijdje uit het hoofd. Je ziet het aan twee getallen. De fout op de oefenvoorbeelden blijft dalen, maar de fout op apart gehouden voorbeelden gaat weer stijgen. Op dat punt stop je, en bewaar je het model van net daarvoor. Vaak zijn een paar rondes al genoeg. Meer goede voorbeelden verzamelen helpt dan veel meer dan langer oefenen.", "With only a few hundred examples a model learns them by heart after a while. You see it in two numbers. The error on the practice examples keeps falling, but the error on examples held apart starts rising again. At that point you stop, and keep the model from just before. A few rounds are often enough. Collecting more good examples then helps much more than practising longer."],
      bouwer: ["Dat uit het hoofd leren heet overfitting. Stoppen op het juiste moment heet vroeg stoppen (early stopping). Bijschaven duurt daarom vaak maar 1 tot 3 rondes door de gegevens.", "That learning by heart is called overfitting. Stopping at the right moment is called early stopping. That is why fine-tuning often lasts only 1 to 3 rounds through the data."],
      maker: ["Naast vroeg stoppen helpen gewichtsverval (weight decay), uitval (dropout) in de LoRA-lagen en meer variatie in de voorbeelden. Meet niet alleen het verlies, maar ook de echte taak met een eigen testset, en controleer of algemene vaardigheden niet achteruit zijn gegaan.", "Besides early stopping, weight decay, dropout in the LoRA layers and more variety in the examples help. Do not only measure the loss, but also the real task with a separate test set, and check that general skills have not gone backwards."]
    },
    {
      kop: ["Reken het na: een klein bestandje", "Work it out: a small file"],
      tekst: ["Een model van 7 miljard getallen heeft bijvoorbeeld 32 lagen met elk 4 tabellen van 4096 bij 4096. Leer je bij elke tabel twee smalle tabellen met samen 65.536 getallen, dan zijn dat er 32 × 4 × 65.536: ruim 8 miljoen. In 2 bytes per getal is dat 17 megabyte. Het hele model is 14 gigabyte. Het bijgeschaafde stukje is dus bijna duizend keer kleiner.", "A model of 7 billion numbers has, for example, 32 layers with 4 tables of 4096 by 4096 each. If you learn two narrow tables with 65,536 numbers together for each table, that makes 32 × 4 × 65,536: over 8 million. At 2 bytes per number that is 17 megabytes. The whole model is 14 gigabytes. So the fine-tuned piece is almost a thousand times smaller."],
      bouwer: ["32 × 4 × 65.536 is ruim 8,3 miljoen nieuwe getallen, ongeveer 17 megabyte. Je bewaart dus één groot basismodel en voor elke klus een klein extra bestand. Een server kan zo tientallen varianten tegelijk aanbieden en per vraag het juiste bestandje erbij pakken.", "32 × 4 × 65,536 is over 8.3 million new numbers, about 17 megabytes. So you keep one big base model and a small extra file for each job. A server can then offer dozens of variants at once and pick up the right file for each question."],
      maker: ["Met een binnenmaat van 8 op de vier aandachtsprojecties van 32 lagen heeft de LoRA-adapter 8,4 miljoen parameters, 0,12 procent van 7 miljard. Adapters kunnen na training in de gewichten worden samengevoegd, of los blijven zodat één server veel adapters bedient (multi-LoRA).", "With an inner size of 8 on the four attention projections of 32 layers the LoRA adapter has 8.4 million parameters, 0.12 per cent of 7 billion. Adapters can be merged into the weights after training, or kept separate so one server serves many adapters (multi-LoRA)."]
    }
  ],
  proef: {
    w: "lora",
    kop: ["Proefje: kies de smalle maat", "Try it: choose the narrow size"],
    tekst: ["Een tabel van 4096 bij 4096 krijgt twee smalle tabellen erbij. Kies hoe smal ze zijn en kijk hoeveel getallen je dan leert, vergeleken met de hele tabel.", "A table of 4096 by 4096 gets two narrow tables added. Choose how narrow they are and see how many numbers you then learn, compared with the whole table."],
    opdracht: ["Kies een maat van minstens 8, met minder dan 1 procent extra getallen.", "Choose a size of at least 8, with less than 1 percent extra numbers."]
  },
  vragen: [
    {
      q: ["Een tabel is 1000 bij 1000. Er komen twee smalle tabellen met maat 4 bij. Hoeveel nieuwe getallen zijn dat?", "A table is 1000 by 1000. Two narrow tables with size 4 are added. How many new numbers is that?"],
      opts: [
        ["8000", "8000"],
        ["4000", "4000"],
        ["1 000 000", "1,000,000"],
        ["16", "16"]
      ],
      a: 0,
      why: ["Twee tabellen van 1000 × 4: 2 × 1000 × 4 = 8000.", "Two tables of 1000 × 4: 2 × 1000 × 4 = 8000."]
    },
    {
      q: ["Waarom gebruik je bij bijschaven een kleine leersnelheid?", "Why do you use a small learning rate when fine-tuning?"],
      opts: [
        ["Zodat het model niet kwijtraakt wat het al wist", "So the model does not lose what it already knew"],
        ["Zodat het sneller klaar is met de nieuwe voorbeelden", "So it gets through the new examples faster"],
        ["Omdat de eigen voorbeelden korter zijn dan de oude", "Because your own examples are shorter than the old ones"],
        ["Omdat er na het leren geen helling meer is", "Because after training there is no slope any more"]
      ],
      a: 0,
      why: ["Grote stappen duwen de gewichten ver weg van wat het model eerst kon.", "Big steps push the weights far away from what the model could do before."]
    },
    {
      q: ["De fout op de oefenvoorbeelden daalt, maar de fout op apart gehouden voorbeelden stijgt. Wat doe je?", "The error on the practice examples falls, but the error on held-apart examples rises. What do you do?"],
      opts: [
        ["Stoppen en het model van net daarvoor nemen", "Stop and take the model from just before"],
        ["Langer doorgaan", "Keep going longer"],
        ["De leersnelheid groter maken", "Make the learning rate bigger"],
        ["De apart gehouden voorbeelden ook gebruiken om te leren", "Also use the held-apart examples for learning"]
      ],
      a: 0,
      why: ["Het model begint de oefenvoorbeelden uit het hoofd te leren. Verder gaan maakt het op nieuwe voorbeelden slechter.", "The model is starting to learn the practice examples by heart. Going on makes it worse on new examples."]
    },
    {
      q: ["Hoe leert een model welke van twee antwoorden mensen beter vinden?", "How does a model learn which of two answers people find better?"],
      opts: [
        ["Mensen kiezen steeds het betere, en het model leert van die keuzes", "People keep picking the better one, and the model learns from that"],
        ["Het telt welk antwoord langer is, want langer is meestal beter", "It counts which answer is longer, since longer is usually better"],
        ["Het kiest altijd het eerste antwoord, want dat bedacht het eerst", "It always picks the first answer, because it thought of that first"],
        ["Het leest de antwoorden van achter naar voren", "It reads the answers back to front"]
      ],
      a: 0,
      why: ["Van duizenden keuzes tussen twee antwoorden leert het model wat mensen liever hebben.", "From thousands of choices between two answers the model learns what people prefer."]
    }
  ],
  kern: [
    ["Bijschaven (finetunen) past een groot, voorgetraind model aan met kleine stapjes.", "Fine-tuning adapts a big, pre-trained model with small steps."],
    ["Met twee smalle tabellen pas je minder dan 1 procent van de getallen aan.", "With two narrow tables you adjust less than 1 percent of the numbers."],
    ["Van voorkeuren van mensen leert een model welk antwoord beter is.", "From people’s preferences a model learns which answer is better."]
  ]
});
