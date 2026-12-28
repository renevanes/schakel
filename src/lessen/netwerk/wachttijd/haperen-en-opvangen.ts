import { les } from '../../les.ts';

export default les({
  slug: "net-haperen-en-opvangen",
  titel: ["Waarom beeld hapert", "Why video stutters"],
  doel: ["Ontdek waarom gemiddeld goed nog niet goed genoeg is, en hoe een voorraadje van een paar seconden een film redt.", "Discover why good on average is not good enough, and how a supply of a few seconds saves a film."],
  leer: ["Pakketjes komen nooit precies even snel na elkaar aan, en soms verdwijnt er één. Een film vangt dat op met een voorraad, een gesprek kan dat niet. En omdat een pagina uit veel stukjes bestaat, merk je de zeldzame trage veel vaker dan je denkt.", "Packets never arrive at exactly the same pace, and sometimes one disappears. A film absorbs that with a supply, a conversation cannot. And because a page consists of many pieces, you notice the rare slow one far more often than you think."],
  kaarten: [
    {
      kop: ["Niet elke reis duurt even lang", "Not every trip takes equally long"],
      tekst: ["Een tram die elke tien minuten vertrekt, komt niet elke tien minuten aan. De ene heeft alle lichten groen, de andere staat achter een vuilniswagen. Pakketjes hebben dat ook. Ze vertrekken keurig na elkaar, maar onderweg wacht het ene wat langer in een rij dan het andere. Ze komen dus in klontjes aan, met gaten ertussen. Dat wisselen heet jitter. Voor een website maakt het niets uit, voor geluid hoor je het meteen.", "A tram that leaves every ten minutes does not arrive every ten minutes. One has all the lights green, another is stuck behind a dustbin lorry. Packets have that too. They leave neatly one after another, but on the way one waits a little longer in a queue than another. So they arrive in clumps, with gaps in between. That variation is called jitter. For a website it makes no difference, for sound you hear it at once."],
      bouwer: ["Wifi heeft er meer last van dan een kabel. Apparaten zenden om de beurt, en wie botst probeert het na een willekeurige tijd opnieuw. Voor een wedstrijd in een spel is een kabel daarom vaak merkbaar rustiger.", "Wifi suffers from it more than a cable. Devices send in turn, and whoever collides tries again after a random time. For a match in a game a cable is therefore often noticeably calmer."],
      maker: ["Meet je 20, 22, 21, 60 en 22 milliseconden, dan is het gemiddelde 29 en de middelste waarde 22. De verschillen na elkaar zijn 2, 1, 39 en 38, gemiddeld 20. Die 20 is de jitter, en die komt door één uitschieter.", "If you measure 20, 22, 21, 60 and 22 milliseconds, the average is 29 and the middle value 22. The differences one after another are 2, 1, 39 and 38, on average 20. That 20 is the jitter, and it comes from a single outlier."]
    },
    {
      kop: ["Een voorraadje vooraf", "A supply in advance"],
      tekst: ["Een film begint pas na een paar tellen, en dat is met opzet. In die tijd haalt je tv alvast een voorraad binnen. Stokt het internet daarna drie seconden, dan speelt hij gewoon door uit de voorraad. Een grijs balkje loopt voor de plek uit waar je kijkt. Hoe groter de voorraad, hoe minder je merkt, maar hoe langer je aan het begin wacht. Bij live voetbal is hij klein, want niemand wil het doelpunt eerst bij de buren horen.", "A film only starts after a few moments, and that is on purpose. In that time your TV already fetches a supply. If the internet then stalls for three seconds, it simply plays on from the supply. A grey bar runs ahead of where you are watching. The larger the supply, the less you notice, but the longer you wait at the start. For live football it is small, because nobody wants to hear the goal at the neighbours’ first."],
      bouwer: ["Dit heet bufferen. Merkt de speler dat de voorraad krimpt, dan vraagt hij om kleinere stukken met minder scherp beeld. Daarom wordt een film op de trein soms even wazig in plaats van stil te staan.", "This is called buffering. If the player notices that the supply is shrinking, it asks for smaller pieces with a less sharp picture. That is why a film on the train sometimes goes blurry for a moment instead of stopping."],
      maker: ["Er komt 6 megabit per seconde binnen en de film vraagt er 8. De voorraad krimpt dan met 2. Tien seconden film is 80 megabit, dus na 80 ÷ 2 = 40 seconden is het op. Zakt de film naar 5 megabit, dan groeit de voorraad weer met 1.", "6 megabits per second come in and the film asks for 8. The supply then shrinks by 2. Ten seconds of film is 80 megabits, so after 80 ÷ 2 = 40 seconds it is gone. If the film drops to 5 megabits, the supply grows again by 1."]
    },
    {
      kop: ["Opnieuw sturen of overslaan?", "Send again or skip?"],
      tekst: ["Onderweg raakt af en toe een pakketje kwijt. Bij een foto of een brief wil je alles hebben, dus vraagt je computer het gewoon nog een keer. Dat kost één rondje extra. Bij een gesprek heeft dat geen zin. Tegen de tijd dat het stukje er is, ben je al een woord verder. Daarom slaat de app het over en vult het gaatje met een gok. Een twintigste van een seconde hoor je bijna niet.", "Now and then a packet gets lost on the way. For a photo or a letter you want everything, so your computer simply asks for it again. That costs one extra round. For a conversation that makes no sense. By the time the piece arrives, you are already a word further. So the app skips it and fills the gap with a guess. You hardly hear a twentieth of a second."],
      bouwer: ["TCP is de afspraak die alles opnieuw vraagt, UDP de afspraak die alleen verstuurt. Een spel gebruikt vaak UDP: waar je tegenstander nu staat is belangrijker dan waar die een tel geleden stond.", "TCP is the agreement that asks for everything again, UDP the one that only sends. A game often uses UDP: where your opponent is now matters more than where they were a moment ago."],
      maker: ["Een andere truc is extra informatie meesturen. Bij pakketjes A en B stuur je ook A XOR B. Raakt A kwijt, dan is A = B XOR (A XOR B). Dat kost 50 procent extra, maar geen rondje wachten.", "Another trick is sending extra information along. With packets A and B you also send A XOR B. If A gets lost, then A = B XOR (A XOR B). That costs 50 percent extra, but no round of waiting."]
    },
    {
      kop: ["Zeldzaam, maar niet voor jou", "Rare, but not for you"],
      tekst: ["Stel dat één op de honderd antwoorden traag is. Dat klinkt prima. Maar een pagina bestaat uit honderd losse stukjes: plaatjes, letters, knoppen. Hij is pas klaar als het laatste er is. De kans dat ze allemaal bij de snelle horen is nog maar 37 procent. Bijna twee van de drie keer zit er dus een trage tussen, en wacht jij. Wat voor één stukje zeldzaam is, is voor een hele pagina heel gewoon.", "Suppose one in a hundred answers is slow. That sounds fine. But a page consists of a hundred separate pieces: pictures, letters, buttons. It is only finished when the last one is there. The chance that they are all among the fast ones is only 37 percent. So almost two times out of three there is a slow one among them, and you wait. What is rare for one piece is quite normal for a whole page."],
      bouwer: ["Grote websites kijken daarom niet naar het gemiddelde, maar naar de traagste honderdste. Soms sturen ze een vraag die lang duurt nog eens naar een tweede server, en nemen ze het antwoord dat het eerst komt.", "That is why large websites do not look at the average, but at the slowest hundredth. Sometimes they send a question that takes long again to a second server, and take whichever answer comes first."],
      maker: ["P(alles snel) = 0,99¹⁰⁰ = 0,366. Met 20 stukjes is het 0,99²⁰ = 0,818. Wil je dat 99 procent van de pagina’s met 100 stukjes snel is, dan mag per stukje maar 1 op de 10.000 traag zijn. Dat getal heet het 99,99e percentiel.", "P(all fast) = 0.99¹⁰⁰ = 0.366. With 20 pieces it is 0.99²⁰ = 0.818. If you want 99 percent of pages with 100 pieces to be fast, only 1 in 10,000 may be slow per piece. That number is called the 99.99th percentile."]
    },
    {
      kop: ["Meten wat je merkt", "Measuring what you notice"],
      tekst: ["Voelt het internet traag, meet dan niet één keer maar twintig keer, en op verschillende momenten. Kijk naar het midden, en apart naar de uitschieters. Is het altijd traag, dan is het de afstand of een smalle verbinding. Is het alleen ’s avonds traag, dan staat er ergens een rij. Springt het heen en weer, dan is het vaak de wifi. Zo wijst het patroon de oorzaak aan, nog voor je iets hebt aangeraakt.", "If the internet feels slow, do not measure once but twenty times, and at different moments. Look at the middle, and separately at the outliers. If it is always slow, it is the distance or a narrow connection. If it is only slow in the evening, there is a queue somewhere. If it jumps back and forth, it is often the wifi. That way the pattern points to the cause, before you have touched anything."],
      bouwer: ["Vergelijk ook twee plekken: de ping naar je eigen router en die naar een website. Is de eerste al wisselend, dan ligt het in huis. Is die rustig en de tweede niet, dan zit het verderop.", "Also compare two places: the ping to your own router and the one to a website. If the first already varies, it is in your home. If that one is calm and the second is not, it is further on."],
      maker: ["De kleinste van veel metingen is ongeveer de afstand zonder rij. Meet je minimaal 12 en midden op de avond 95, dan staat er 95 − 12 = 83 milliseconden aan rij. Op een lijn van 20 megabit per seconde is dat 1,66 megabit, dus 208 kilobyte.", "The smallest of many measurements is roughly the distance without a queue. If you measure 12 at least and 95 in the middle of the evening, there are 95 − 12 = 83 milliseconds of queue. On a line of 20 megabits per second that is 1.66 megabits, so 208 kilobytes."]
    }
  ],
  proef: {
    w: "net-haperen-en-opvangen-p",
    kop: ["Proefje: opnieuw sturen of overslaan?", "Try it: send again or skip?"],
    tekst: ["Er raakt een pakketje kwijt. Wat is slim?", "A packet gets lost. What is clever?"],
    opdracht: ["Kies wat je met het kwijtgeraakte stukje doet.", "Choose what you do with the lost piece."]
  },
  vragen: [
    {
      q: ["Een film vraagt 5 megabit per seconde en er komt 4 binnen. Er is 60 megabit voorraad. Hoe lang speelt hij door?", "A film asks for 5 megabits per second and 4 come in. There are 60 megabits in supply. How long does it play on?"],
      opts: [
        ["60 seconden", "60 seconds"],
        ["12 seconden", "12 seconds"],
        ["15 seconden", "15 seconds"],
        ["240 seconden", "240 seconds"]
      ],
      a: 0,
      why: ["Elke seconde gaat er 1 megabit van de voorraad af.", "Every second 1 megabit comes off the supply."]
    },
    {
      q: ["Waarom vraagt een belapp een kwijtgeraakt stukje geluid niet opnieuw?", "Why does a calling app not ask again for a lost piece of sound?"],
      opts: [
        ["Het zou te laat komen om nog te gebruiken", "It would arrive too late to be of use"],
        ["Een stukje geluid kan maar één keer verstuurd worden", "A piece of sound can only be sent once"],
        ["De ander heeft het dan al gewist uit het gesprek", "The other person has then already deleted it"],
        ["Geluid raakt nooit kwijt", "Sound never gets lost"]
      ],
      a: 0,
      why: ["Je bent dan al een woord verder. Een klein gaatje hoor je bijna niet.", "You are already a word further by then. You hardly hear a small gap."]
    },
    {
      q: ["Je internet is alleen ’s avonds traag. Wat is de waarschijnlijkste oorzaak?", "Your internet is only slow in the evening. What is the most likely cause?"],
      opts: [
        ["Er staat dan ergens een rij", "There is a queue somewhere then"],
        ["De server staat dan verder weg", "The server is further away then"],
        ["Licht gaat in het donker langzamer", "Light goes more slowly in the dark"],
        ["Je abonnement is na het eten altijd op", "Your subscription always runs out after dinner"]
      ],
      a: 0,
      why: ["De afstand blijft de hele dag gelijk, de drukte niet.", "The distance stays the same all day, how busy it is does not."]
    }
  ],
  kern: [
    ["Jitter is het wisselen van de wachttijd.", "Jitter is the variation in the delay."],
    ["Een voorraad vooraf vangt haperingen op, maar maakt het begin trager.", "A supply in advance absorbs hiccups, but makes the start slower."],
    ["Bij veel stukjes merk je de zeldzame trage bijna altijd.", "With many pieces you almost always notice the rare slow one."]
  ]
});
