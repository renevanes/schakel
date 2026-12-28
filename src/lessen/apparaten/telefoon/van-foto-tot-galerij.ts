import { les } from '../../les.ts';

export default les({
  slug: "app-van-foto-tot-galerij",
  titel: ["Van foto tot galerij", "From photo to gallery"],
  doel: ["Volg wat er gebeurt tussen het moment dat je op de knop drukt en de foto in je galerij staat.", "Follow what happens between the moment you press the button and the photo appearing in your gallery."],
  leer: ["Een tik op de knop en je foto staat er. Ondertussen gebeurt er veel: de lens stelt scherp, de sensor vangt licht in miljoenen pixels, de chip rekent kleur en scherpte uit en voegt soms meerdere foto’s samen. Daarna wordt de foto kleiner gemaakt en bewaard, en soms naar een computer ver weg gestuurd.", "One tap on the button and your photo is there. Meanwhile a lot happens: the lens focuses, the sensor catches light in millions of pixels, the chip works out colour and sharpness and sometimes merges several photos. Then the photo is made smaller and stored, and sometimes sent to a computer far away."],
  kaarten: [
    {
      kop: ["Al aan het kijken", "Already looking"],
      tekst: ["Als je de camera opent, filmt hij al. Je ziet op het scherm wat de sensor ziet. De telefoon stelt ondertussen steeds scherp en kiest hoe licht het beeld moet. Zo is alles klaar op het moment dat je drukt. Sommige telefoons bewaren zelfs steeds de laatste paar beelden. Druk je net te laat, dan pakken ze er een van een fractie eerder. Daarom lukt een foto van een springende hond nu veel vaker dan vroeger.", "When you open the camera, it is already filming. On the screen you see what the sensor sees. Meanwhile the phone keeps focusing and choosing how bright the picture should be. That way everything is ready the moment you press. Some phones even keep the last few pictures all the time. If you press slightly too late, they take one from a fraction earlier. That is why a photo of a jumping dog now succeeds much more often than it used to."],
      bouwer: ["Scherpstellen doet een spoeltje dat de lens een fractie van een millimeter heen en weer schuift, net als bij een luidspreker. De chip kijkt bij welke stand het beeld de scherpste randen heeft.", "Focusing is done by a little coil that slides the lens a fraction of a millimetre back and forth, as in a loudspeaker. The chip looks at which position gives the picture the sharpest edges."],
      maker: ["Veel telefoons bewaren de laatste paar beelden voordat je drukt al in het geheugen. Zo kan de telefoon een foto kiezen van net voor je drukte, als je net te laat was.", "Many phones already keep the last few frames before you press in memory. That way the phone can choose a photo from just before you pressed, if you were just too late."]
    },
    {
      kop: ["Licht wordt getallen", "Light becomes numbers"],
      tekst: ["Achter de lens ligt de beeldsensor: miljoenen lichtgevoelige puntjes. Elk puntje telt hoeveel licht erop valt. Boven elk puntje zit een rood, groen of blauw filtertje, zodat het maar één kleur meet. De twee ontbrekende kleuren schat de chip uit de buren: ligt een puntje tussen rode buren, dan zal het zelf ook wel roodachtig zijn. Twee derde van alle kleur in je foto is dus eigenlijk een heel goede gok.", "Behind the lens lies the image sensor: millions of light-sensitive dots. Each dot counts how much light falls on it. Above each dot sits a red, green or blue filter, so it measures only one colour. The chip estimates the two missing colours from the neighbours: if a dot lies between red neighbours, it is probably reddish too. So two thirds of all colour in your photo is really a very good guess."],
      bouwer: ["De chip vult per puntje de twee kleuren aan die het niet gemeten heeft, door naar de buren te kijken. Zo krijgt elke pixel toch alle drie de kleuren.", "For each dot the chip fills in the two colours it did not measure, by looking at the neighbours. That way every pixel still gets all three colours."],
      maker: ["Het filterpatroon heeft twee keer zoveel groen als rood of blauw, omdat je oog het meest gevoelig is voor groen. Dat patroon heet het bayerpatroon.", "The filter pattern has twice as much green as red or blue, because your eye is most sensitive to green. That pattern is called the Bayer pattern."]
    },
    {
      kop: ["Meer foto’s samen", "Several photos together"],
      tekst: ["Een telefoonsensor is klein en vangt weinig licht. Daarom maakt de telefoon vaak een snel rijtje foto’s en voegt die samen. Wat in elke foto anders is, is ruis en gaat weg. Zo wordt een foto in het donker toch helder. Dat gebeurt in een seconde of twee, en daarom vraagt de telefoon je dan om stil te houden. Beweegt er iets, zoals een fietser, dan moet hij kiezen uit welke foto hij die haalt, anders krijgt de fietser een schim.", "A phone sensor is small and catches little light. That is why the phone often takes a quick row of photos and merges them. What differs in each photo is noise and goes away. That way a photo in the dark still comes out bright. It happens in a second or two, and that is why the phone then asks you to hold still. If something moves, such as a cyclist, it has to choose which photo to take them from, or the cyclist gets a ghost."],
      bouwer: ["Hij kan ook foto’s met verschillende belichting samenvoegen: een donkere voor de lucht en een lichte voor de schaduw. Dan zie je zowel de wolken als de gezichten.", "It can also merge photos with different exposures: a dark one for the sky and a light one for the shadow. Then you see both the clouds and the faces."],
      maker: ["Een stukje AI in de chip herkent gezichten, lucht en planten, en past per stuk de kleur en scherpte aan. Daarom ziet een telefoonfoto er soms mooier uit dan wat je zelf zag.", "A piece of AI in the chip recognises faces, sky and plants, and adjusts colour and sharpness per piece. That is why a phone photo sometimes looks nicer than what you saw yourself."]
    },
    {
      kop: ["Kleiner maken en bewaren", "Making smaller and storing"],
      tekst: ["Een foto van twaalf miljoen pixels met drie kleuren is 36 miljoen getallen. Dat is veel. De chip maakt de foto kleiner door weg te laten wat je bijna niet ziet, net als bij muziek. Dan wordt hij bewaard in het geheugen van je telefoon. Van zo’n 36 miljoen getallen blijft vaak maar een tiende over. Bewaar je dezelfde foto steeds opnieuw, dan gaat er elke keer weer een beetje af.", "A photo of twelve million pixels with three colours is 36 million numbers. That is a lot. The chip makes the photo smaller by leaving out what you hardly see, just as with music. Then it is stored in your phone’s memory. Of some 36 million numbers often only a tenth is left. If you keep saving the same photo again, a little more is lost every time."],
      bouwer: ["Een foto wordt zo’n tien keer kleiner: van 36 megabyte naar 3 of 4. Bij de foto bewaart de telefoon ook waar en wanneer hij gemaakt is, met welke lens en hoe lang de sluiter open was.", "A photo becomes about ten times smaller: from 36 megabytes to 3 or 4. Along with the photo the phone also stores where and when it was taken, with which lens and how long the shutter was open."],
      maker: ["Het geheugen is flashgeheugen: kleine vakjes die lading vasthouden, ook zonder stroom. Een telefoon van 128 gigabyte heeft ruimte voor zo’n 30 000 foto’s.", "The memory is flash memory: small cells that hold charge, even without power. A phone of 128 gigabytes has room for about 30,000 photos."]
    },
    {
      kop: ["Naar de cloud", "To the cloud"],
      tekst: ["Staat back-up aan, dan stuurt je telefoon de foto via wifi naar een groot computercentrum. Zo ben je hem niet kwijt als je telefoon kapot gaat. De cloud is dus gewoon de computer van iemand anders, ver weg. Let wel op: gooi je hem op je telefoon weg, dan verdwijnt hij vaak ook daar. Een back-up die meteen meeverandert, beschermt je niet tegen je eigen vergissing. Kijk dus of er een prullenbak is waar hij nog een tijdje blijft staan.", "If backup is on, your phone sends the photo over wifi to a big computer centre. That way you do not lose it if your phone breaks. So the cloud is simply someone else’s computer, far away. But take care: if you delete it on your phone, it often disappears there too. A back-up that changes along with you does not protect you from your own mistake. So check whether there is a bin where it stays for a while."],
      bouwer: ["De telefoon wacht vaak tot hij aan de lader hangt en op wifi zit, om je accu en databundel te sparen. De foto gaat in stukjes over het internet, net als elk ander bericht.", "The phone often waits until it is on the charger and on wifi, to save your battery and data plan. The photo travels over the internet in pieces, like any other message."],
      maker: ["Het computercentrum bewaart je foto vaak op twee of drie plekken tegelijk, soms in verschillende landen. Gaat er een schijf kapot, dan is er nog een kopie.", "The computer centre often stores your photo in two or three places at once, sometimes in different countries. If a disk breaks, there is still a copy."]
    },
    {
      kop: ["Wat er nog meer in een foto zit", "What else is inside a photo"],
      tekst: ["Een foto is meer dan alleen een plaatje. In het bestand staat ook wanneer hij gemaakt is, met welke telefoon, met welke instellingen, en vaak precies waar: de plek van de GPS. Zo kan je galerij foto’s op een kaart zetten. Maar stuur je zo’n foto naar iemand, dan stuur je die plek soms ongemerkt mee, bijvoorbeeld van je huis. Je kunt dat uitzetten bij het delen.", "A photo is more than just a picture. The file also holds when it was taken, with which phone, with which settings, and often exactly where: the GPS position. That is how your gallery can put photos on a map. But if you send such a photo to someone, you sometimes send that place along without noticing, for example of your home. You can switch that off when sharing."],
      bouwer: ["Veel apps voor berichten en sociale media halen die gegevens er vanzelf af voordat ze een foto doorsturen. Bij een e-mail of een bestand dat je deelt gebeurt dat niet altijd. Op je telefoon kun je bij het delen vaak kiezen om de plek weg te laten. Of je zet de plek voor de camera helemaal uit, als je hem toch nooit gebruikt.", "Many messaging and social media apps strip that data off automatically before passing on a photo. With an email or a file you share, that does not always happen. On your phone you can often choose to leave out the location when sharing. Or you switch location off for the camera completely, if you never use it anyway."],
      maker: ["EXIF-metadata in JPEG en HEIF bevat onder meer DateTimeOriginal, Make en Model, belichting, en GPS-tags (GPSLatitude, GPSLongitude) in een aparte IFD. Platforms strippen EXIF bij upload meestal; e-mail en cloudlinks niet. Met exiftool zijn alle tags te lezen en te verwijderen. Ook XMP- en MakerNote-blokken kunnen gevoelige gegevens bevatten.", "EXIF metadata in JPEG and HEIF includes DateTimeOriginal, Make and Model, exposure, and GPS tags (GPSLatitude, GPSLongitude) in a separate IFD. Platforms usually strip EXIF on upload; email and cloud links do not. With exiftool all tags can be read and removed. XMP and MakerNote blocks can also contain sensitive data."]
    },
    {
      kop: ["Een wazige achtergrond", "A blurred background"],
      tekst: ["Een grote camera met een grote lens maakt vanzelf een wazige achtergrond als je iemand van dichtbij fotografeert. Een telefoonlens is daar te klein voor. Daarom doet de telefoon het na met rekenwerk. Hij schat van elk puntje in de foto hoe ver het weg is, en maakt alles wat verder weg is dan het gezicht wazig. Bij losse haren of een bril zie je soms waar het schatten misging.", "A big camera with a big lens makes a blurred background by itself when you photograph someone up close. A phone lens is too small for that. So the phone imitates it with calculation. It estimates for every point in the photo how far away it is, and blurs everything that is further away than the face. With loose hair or glasses you sometimes see where the estimate went wrong."],
      bouwer: ["Om de afstand te schatten, vergelijkt de telefoon soms de beelden van twee camera’s die net naast elkaar zitten, zoals je twee ogen samen diepte zien. Of een AI-model herkent wat een persoon is en wat achtergrond. Bij haren of een bril gaat dat weleens mis: dan zie je een stukje scherp of juist wazig waar dat niet hoort.", "To estimate the distance, the phone sometimes compares the images from two cameras sitting just next to each other, the way your two eyes together see depth. Or an AI model recognises what is a person and what is background. With hair or glasses that sometimes goes wrong: then you see a bit sharp or blurred where it should not be."],
      maker: ["Portretmodus berekent een dieptekaart uit stereodisparatie (twee camera’s of dual-pixel PDAF), een ToF- of lidarsensor, of monoculaire diepteschatting met een neuraal netwerk, aangevuld met segmentatie van persoon en haar. Daarna volgt een synthetische bokeh: een diepte-afhankelijke blur met de vorm van een lensopening.", "Portrait mode computes a depth map from stereo disparity (two cameras or dual-pixel PDAF), a ToF or lidar sensor, or monocular depth estimation with a neural network, plus segmentation of person and hair. Then a synthetic bokeh follows: a depth-dependent blur shaped like a lens aperture."]
    }
  ],
  proef: {
    w: "fotoKeten",
    kop: ["Volg je foto", "Follow your photo"],
    tekst: ["Zet de stappen van druk op de knop tot foto in de cloud in de goede volgorde.", "Put the steps from pressing the button to the photo in the cloud in the right order."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom zit er boven elk puntje van de sensor een kleurfiltertje?", "Why is there a colour filter above each dot of the sensor?"],
      opts: [
        ["Een puntje telt alleen licht, niet welke kleur het is", "A dot only counts light, not which colour it is"],
        ["Om de sensor te beschermen tegen te fel zonlicht", "To protect the sensor against bright sunlight"],
        ["Om de foto mooier en warmer van kleur te maken", "To make the photo look nicer and warmer in colour"],
        ["Om minder licht door te laten, zodat de foto niet te licht wordt", "To let less light through, so the photo is not too bright"]
      ],
      a: 0,
      why: ["De chip vult de andere kleuren aan uit de buren.", "The chip fills in the other colours from the neighbours."]
    },
    {
      q: ["Waarom voegt een telefoon in het donker meerdere foto’s samen?", "Why does a phone merge several photos in the dark?"],
      opts: [
        ["Wat in elke foto anders is, is ruis en valt weg", "What differs in each photo is noise and drops away"],
        ["Om de foto groter te maken, met meer pixels erin", "To make the photo bigger, with more pixels in it"],
        ["Omdat er in het donker altijd een paar foto’s mislukken", "Because in the dark a few photos always fail"],
        ["Om de flitser te sparen, die anders te heet wordt", "To save the flash, which would otherwise get too hot"]
      ],
      a: 0,
      why: ["Zo vangt hij samen meer licht.", "That way together it catches more light."]
    },
    {
      q: ["Wat is de cloud waar je foto heen gaat?", "What is the cloud your photo goes to?"],
      opts: [
        ["De computer van iemand anders, ver weg", "Someone else’s computer, far away"],
        ["Een wolk van radiogolven boven de stad", "A cloud of radio waves above the city"],
        ["Een satelliet die alle foto’s bewaart", "A satellite that stores all the photos"],
        ["Een apart stuk geheugen in je telefoon", "A separate piece of memory in your phone"]
      ],
      a: 0,
      why: ["In een groot computercentrum, vaak op meerdere plekken.", "In a big computer centre, often in several places."]
    }
  ],
  kern: [
    ["De sensor telt licht per puntje, achter een kleurfiltertje.", "The sensor counts light per dot, behind a colour filter."],
    ["De chip voegt foto’s samen tegen ruis en maakt ze kleiner.", "The chip merges photos against noise and makes them smaller."],
    ["De cloud is de computer van iemand anders, ver weg.", "The cloud is someone else’s computer, far away."]
  ]
});
