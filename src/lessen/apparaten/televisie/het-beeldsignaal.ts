import { les } from '../../les.ts';

export default les({
  slug: "app-het-beeldsignaal",
  titel: ["Het beeldsignaal", "The video signal"],
  doel: ["Ontdek hoe een heel beeld in één draad past: als een spanning die per lijn de helderheid volgt, met tikken om de maat te houden.", "Discover how a whole picture fits in one wire: as a voltage that follows the brightness line by line, with ticks to keep time."],
  leer: ["Een beeldsignaal is de helderheid van lijn na lijn, achter elkaar gezet. Aan het begin van elke lijn staat een tik, zodat de tv weet waar een lijn begint. Kleur gaat er slim verstopt bij.", "A video signal is the brightness of line after line, put one after another. At the start of each line there is a tick, so the TV knows where a line begins. Colour is cleverly hidden in it."],
  kaarten: [
    {
      kop: ["Een beeld als één lange lijn", "A picture as one long line"],
      tekst: ["Een camera kijkt net als een tv lijn voor lijn. Van elke lijn meet hij de helderheid, van links naar rechts. Al die lijnen achter elkaar geven één lange golf: hoog waar het licht is, laag waar het donker is. Die golf past in één draad of op één draaggolf. Het is als een breiwerk uithalen: het lijkt een plat lapje, maar het is één lange draad. Wie weet hoe lang elke rij was, kan het lapje weer terugmaken.", "A camera looks line by line, just like a TV. For each line it measures the brightness, from left to right. All those lines one after another give one long wave: high where it is light, low where it is dark. That wave fits in one wire or on one carrier. It is like unpicking a piece of knitting: it looks like a flat patch, but it is one long thread. If you know how long each row was, you can make the patch again."],
      bouwer: ["Dat heet een beeldsignaal. Een lijn met een witte streep in het midden is een golf die halverwege omhoog springt en weer zakt. Hoe fijner de details, hoe sneller de golf moet veranderen.", "That is called a video signal. A line with a white stripe in the middle is a wave that jumps up halfway and drops again. The finer the details, the faster the wave has to change."],
      maker: ["Om 600 puntjes op een lijn van 52 miljoenste seconde te laten zien, moet het signaal tot zo’n 5 miljoen keer per seconde kunnen wisselen. Daarom had een tv-zender een band van 5 tot 8 MHz nodig, veel meer dan een radiozender.", "To show 600 dots on a line of 52 millionths of a second, the signal must be able to change up to about 5 million times per second. That is why a TV station needed a band of 5 to 8 MHz, far more than a radio station."]
    },
    {
      kop: ["Tikken om de maat te houden", "Ticks to keep time"],
      tekst: ["Hoe weet de tv waar een lijn begint? Vóór elke lijn zit een korte duik onder zwart: een tik. Zodra de tv die tik ziet, springt het straaltje terug naar links. Na het laatste stuk van het beeld komt een langere reeks tikken: terug naar boven. Raakt de tv die maat kwijt, dan rolt het beeld omhoog of trekt het scheef. Op heel oude toestellen zat daar een draaiknopje voor.", "How does the TV know where a line begins? Before each line there is a short dip below black: a tick. As soon as the TV sees that tick, the beam jumps back to the left. After the last part of the picture comes a longer series of ticks: back to the top. If the TV loses that beat, the picture rolls upwards or goes skewed. Very old sets had a little knob to correct this."],
      bouwer: ["Die tikken heten synchronisatiepulsen. Ze houden de tv in de maat met de camera. Raakt de tv de maat kwijt, dan rolt het beeld of loopt het scheef weg.", "Those ticks are called synchronisation pulses. They keep the TV in time with the camera. If the TV loses the beat, the picture rolls or slides away at an angle."],
      maker: ["De tik voor een lijn duurt 4,7 miljoenste seconde. Omdat hij lager ligt dan zwart, kan hij nooit met een donker stukje beeld worden verward. Zo zit de klok in hetzelfde draadje als het beeld.", "The tick before a line lasts 4.7 millionths of a second. Because it lies below black, it can never be confused with a dark part of the picture. That way the clock sits in the same wire as the picture."]
    },
    {
      kop: ["Kleur erbij verstoppen", "Hiding colour in it"],
      tekst: ["Toen kleuren-tv kwam, bestonden er al miljoenen zwart-wittoestellen. Die moesten blijven werken. Daarom bleef het zwart-witsignaal hetzelfde, en werd de kleur er als een snel trillend extraatje bovenop gezet, dat een oude tv niet ziet. Zo kon iedereen kijken, met een oud of een nieuw toestel. Dat zie je in de techniek vaker: het nieuwe moet nog jaren met het oude samengaan.", "When colour TV came, there were already millions of black-and-white sets. They had to keep working. That is why the black-and-white signal stayed the same, and the colour was put on top as a fast vibrating extra that an old TV does not see. That way everyone could watch, with an old set or a new one. You see this more often in technology: the new has to live with the old for years."],
      bouwer: ["De kleur zit op een hulpdraaggolf van ruim 4 MHz in het beeldsignaal. Een kleuren-tv haalt hem eruit; een zwart-wit-tv ziet alleen een fijn patroontje dat te klein is om op te vallen.", "The colour sits on a helper carrier of just over 4 MHz in the video signal. A colour TV takes it out; a black-and-white TV only sees a fine pattern too small to notice."],
      maker: ["In Europa heette dat PAL. Bij elke lijn draait de kleurhulpdraaggolf om; foutjes in de kleur vallen zo tussen twee lijnen tegen elkaar weg. In Amerika ontbrak die truc en moest je soms aan de kleur draaien.", "In Europe that was called PAL. With each line the colour helper carrier flips; errors in the colour cancel each other out between two lines. In America that trick was missing and you sometimes had to adjust the colour."]
    },
    {
      kop: ["Van golf naar getallen", "From wave to numbers"],
      tekst: ["Nu wordt een beeld niet meer als golf uitgezonden, maar als getallen. Het idee is hetzelfde gebleven: lijn na lijn, pixel na pixel, achter elkaar. Alleen is elk puntje nu een getal en geen hoogte van een golf. Dat heeft een groot voordeel: een beetje ruis onderweg maakt een golf meteen lelijker, maar een getal blijft hetzelfde getal. Je hebt dus een mooi beeld of helemaal geen beeld, en bijna niets ertussenin.", "Now a picture is no longer broadcast as a wave, but as numbers. The idea has stayed the same: line after line, pixel after pixel, one after another. Only each dot is now a number and not a height of a wave. That has a big advantage: a little noise on the way makes a wave uglier at once, but a number stays the same number. So you have a fine picture or no picture at all, and hardly anything in between."],
      bouwer: ["Een digitaal beeldsignaal heeft geen tikken in de golf nodig, maar wel afspraken over waar een lijn en een beeld beginnen. Die staan als vaste getallen tussen de pixels in.", "A digital video signal needs no ticks in the wave, but it does need agreements about where a line and a picture begin. They sit as fixed numbers between the pixels."],
      maker: ["Ook in een digitaal signaal zit nog een stukje lege tijd na elke lijn, een overblijfsel van de tijd die het straaltje nodig had om terug te springen. Daar worden nu geluid en extra gegevens in verstopt.", "Even a digital signal still has a bit of empty time after each line, a leftover of the time the beam needed to jump back. Sound and extra data are now hidden there."]
    },
    {
      kop: ["Een oude stekker", "An old plug"],
      tekst: ["Op oude tv’s, spelcomputers en videorecorders zat een stekker met één gele tulp, of een brede stekker met veel pinnen. Daar ging het beeldsignaal als golf doorheen. Sluit je zo’n oud apparaat aan, dan zie je het nog lijn voor lijn. Een nieuwe tv heeft die ingang vaak niet meer. Dan heb je een kastje nodig dat de golf meet en er getallen van maakt, want de twee talen lijken niet op elkaar.", "Old TVs, game consoles and video recorders had a plug with one yellow phono connector, or a wide plug with many pins. The video signal went through it as a wave. Connect such an old device and you still see it line by line. A new TV often no longer has that input. You then need a little box that measures the wave and turns it into numbers, because the two languages are nothing alike."],
      bouwer: ["De gele tulp droeg het hele signaal met kleur en tikken in één draad. Beter was het om helderheid en kleur apart te sturen, of rood, groen en blauw elk door een eigen draad: dan liepen kleuren niet door elkaar.", "The yellow phono connector carried the whole signal with colour and ticks in one wire. It was better to send brightness and colour separately, or red, green and blue each through its own wire: then colours did not bleed into each other."],
      maker: ["Oude spelcomputers rekenden op de beeldbuis: hun pixels waren gemaakt om een beetje in elkaar over te vloeien. Op een scherp plat scherm zien die spellen er daarom hoekiger uit dan hun makers bedoelden.", "Old game consoles counted on the picture tube: their pixels were made to blend into each other a little. On a sharp flat screen those games therefore look blockier than their makers intended."]
    },
    {
      kop: ["Tekst in de pauzes", "Text in the pauses"],
      tekst: ["Tussen twee beelden in had het tv-signaal een korte pauze, zodat de straal in de buis terug naar boven kon. Een paar lijnen in die pauze werden niet gebruikt. Daar verstopten zenders tekst in: nieuws, het weer, sportuitslagen en ondertitels. Je tv las die lijnen uit en liet de pagina’s zien als je op de teletekstknop drukte. Zo reisde er tekst mee zonder dat het beeld veranderde.", "Between two pictures the TV signal had a short pause, so the beam in the tube could go back to the top. A few lines in that pause were not used. Stations hid text there: news, weather, sports results and subtitles. Your TV read those lines and showed the pages when you pressed the teletext button. That way text travelled along without the picture changing."],
      bouwer: ["De zender stuurde alle pagina’s steeds na elkaar rond, als een carrousel. Tikte je pagina 888 in voor ondertitels, dan wachtte de tv tot die pagina voorbijkwam. Daarom duurde het soms een paar tellen voor een pagina verscheen. Teletekst bestaat in Nederland nog steeds, nu ook als app, en wordt nog dagelijks door veel mensen gelezen.", "The station kept sending all pages round one after another, like a carousel. If you typed page 888 for subtitles, the TV waited until that page came by. That is why a page sometimes took a few seconds to appear. Teletext still exists in the Netherlands, now also as an app, and is still read daily by many people."],
      maker: ["Teletekst (WST, sinds de jaren zeventig) codeert 45 bytes per lijn met NRZ op 6,9375 Mbit/s in de vertical blanking interval (lijnen 7 tot 22 en 320 tot 335). Een pagina telt 24 rijen van 40 tekens; een magazine-carrousel cyclet de pagina’s. In DVB worden teletekstpakketten in de transportstream meegestuurd.", "Teletext (WST, since the seventies) encodes 45 bytes per line with NRZ at 6.9375 Mbit/s in the vertical blanking interval (lines 7 to 22 and 320 to 335). A page has 24 rows of 40 characters; a magazine carousel cycles the pages. In DVB, teletext packets are carried in the transport stream."]
    },
    {
      kop: ["Vijftig of zestig", "Fifty or sixty"],
      tekst: ["In Europa liet een tv vijftig halve beelden per seconde zien, in Amerika zestig. Dat komt van het stopcontact. In Europa gaat de stroom vijftig keer per seconde heen en weer, in Amerika zestig. Oude tv’s gebruikten dat ritme als maat, zodat brom van de stroom niet als een rollende streep door het beeld liep. Films uit een ander land speelden daardoor soms niet goed af.", "In Europe a TV showed fifty half pictures per second, in America sixty. That comes from the socket. In Europe the current goes back and forth fifty times per second, in America sixty. Old TVs used that rhythm as their beat, so hum from the mains did not run through the picture as a rolling stripe. That is why films from another country sometimes did not play properly."],
      bouwer: ["Dat verschil merk je soms nog. Een Amerikaanse film op Europese tv speelde vroeger iets sneller af, waardoor stemmen een tikje hoger klonken. Filmen onder tl-licht in het ‘verkeerde’ ritme gaf flikkerende strepen. Moderne schermen kunnen beide ritmes, maar video’s worden nog steeds vaak met 25 of 30 beelden per seconde gemaakt.", "You sometimes still notice that difference. An American film on European TV used to play slightly faster, making voices sound a little higher. Filming under fluorescent light at the ‘wrong’ rhythm gave flickering stripes. Modern screens can do both rhythms, but videos are still often made at 25 or 30 frames per second."],
      maker: ["PAL en SECAM gebruikten 50 velden per seconde (625 lijnen), NTSC 60 (later 59,94, 525 lijnen), gekoppeld aan de netfrequentie om hum bars en flicker van verlichting te beperken. Film (24 fps) werd voor PAL 4 procent versneld naar 25 fps (PAL speed-up), voor NTSC via 3:2-pulldown. Moderne video kent 25, 30, 50 en 60p.", "PAL and SECAM used 50 fields per second (625 lines), NTSC 60 (later 59.94, 525 lines), linked to the mains frequency to limit hum bars and flicker from lighting. Film (24 fps) was sped up 4 percent to 25 fps for PAL (PAL speed-up), and for NTSC via 3:2 pulldown. Modern video uses 25, 30, 50 and 60p."]
    }
  ],
  proef: {
    w: "beeldsignaal",
    kop: ["Welke lijn hoort erbij?", "Which line belongs to it?"],
    tekst: ["Je ziet het signaal van één lijn: eerst de tik, dan de helderheid van links naar rechts. Kies de lijn die bij het signaal hoort.", "You see the signal of one line: first the tick, then the brightness from left to right. Choose the line that belongs to the signal."],
    opdracht: ["Herken alle drie de lijnen.", "Recognise all three lines."]
  },
  vragen: [
    {
      q: ["Hoe past een heel beeld in één draad?", "How does a whole picture fit in one wire?"],
      opts: [
        ["De lijnen worden achter elkaar gezet als één lange golf", "The lines are put one after another as one long wave"],
        ["Elk pixel krijgt een eigen dun draadje in de kabel", "Each pixel gets its own thin little wire in the cable"],
        ["Het beeld wordt opgevouwen tot het in de draad past", "The picture is folded up until it fits in the wire"],
        ["Alleen de randen gaan erdoor, de tv kleurt de rest in", "Only the edges are sent, and the TV colours in the rest"]
      ],
      a: 0,
      why: ["Lijn na lijn, achter elkaar: zo kan het beeld door één draad.", "Line after line, one after another: that way the picture can go through one wire."]
    },
    {
      q: ["Waarvoor dient de tik aan het begin van elke lijn?", "What is the tick at the start of each line for?"],
      opts: [
        ["Zodat de tv weet waar een lijn begint en in de maat blijft", "So the TV knows where a line begins and stays in time"],
        ["Om de kleur aan te zetten voor de lijn die komt", "To switch on the colour for the line that follows"],
        ["Om het straaltje feller te maken aan het begin van de lijn", "To make the beam brighter at the start of the line"],
        ["Om aan te geven hoe licht de hele lijn moet worden", "To say how bright the whole line should be"]
      ],
      a: 0,
      why: ["Zonder tikken rolt het beeld of loopt het scheef.", "Without ticks the picture rolls or slides at an angle."]
    },
    {
      q: ["Hoe bleven zwart-wit-tv’s werken toen er kleur kwam?", "How did black-and-white TVs keep working when colour came?"],
      opts: [
        ["De kleur kwam als extraatje bovenop het zwart-witsignaal", "Colour rode on top of the black-and-white signal as an extra"],
        ["Ze kregen allemaal gratis een nieuwe beeldbuis met kleur", "They were all given a new colour picture tube for free"],
        ["De zenders zonden alles twee keer uit, in kleur en zonder", "The stations broadcast everything twice, with and without colour"],
        ["Ze werkten niet meer en moesten worden vervangen", "They stopped working and had to be replaced"]
      ],
      a: 0,
      why: ["Een oude tv zag het kleurextraatje alleen als een onopvallend patroontje.", "An old TV saw the colour extra only as an unnoticeable pattern."]
    }
  ],
  kern: [
    ["Een beeldsignaal is de helderheid van lijn na lijn, achter elkaar.", "A video signal is the brightness of line after line, one after another."],
    ["Een tik onder zwart vertelt de tv waar een lijn begint.", "A tick below black tells the TV where a line begins."],
    ["Kleur werd als extraatje bovenop het zwart-witsignaal gezet.", "Colour was added as an extra on top of the black-and-white signal."]
  ]
});
