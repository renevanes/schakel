import { les } from '../../les.ts';

export default les({
  slug: "app-digitale-radio",
  titel: ["Digitale radio", "Digital radio"],
  doel: ["Ontdek hoe digitale radio getallen uitzendt en waarom hij helder blijft tot hij ineens wegvalt.", "Discover how digital radio broadcasts numbers and why it stays clear until it suddenly drops out."],
  leer: ["Digitale radio zendt het ingepakte geluid als bits. De ontvanger hoeft alleen te zien of iets een 0 of een 1 is, dus ruis hoor je niet. Worden te veel bits onleesbaar, dan valt het geluid in één keer weg.", "Digital radio broadcasts the packed sound as bits. The receiver only has to see whether something is a 0 or a 1, so you do not hear noise. If too many bits become unreadable, the sound drops out all at once."],
  kaarten: [
    {
      kop: ["Getallen in de lucht", "Numbers in the air"],
      tekst: ["Een digitale radiozender stuurt geen golf die het geluid nadoet, maar getallen. Het geluid wordt eerst gemeten en ingepakt, net als een liedje voor streamen. Die bits gaan op de draaggolf. De ontvanger pakt ze uit en maakt er met een DAC weer geluid van. In Nederland heet dat DAB+. Je hebt er dus een nieuwe radio voor nodig: een oude FM-radio verstaat deze taal niet.", "A digital radio station does not send a wave that imitates the sound, but numbers. The sound is first measured and packed, just like a song for streaming. Those bits go on the carrier. The receiver unpacks them and turns them back into sound with a DAC. In the Netherlands that is called DAB+. So you need a new radio for it: an old FM radio does not understand this language."],
      bouwer: ["In Nederland heet dat DAB+. Het geluid gaat met een codec van zo’n 48 tot 96 kilobit per seconde, veel minder dan een cd, maar met de truc van weglaten wat je niet hoort.", "In the Netherlands that is called DAB+. The sound is sent with a codec at about 48 to 96 kilobits per second, much less than a CD, but with the trick of leaving out what you cannot hear."],
      maker: ["De bits worden verdeeld over ruim 1500 smalle draaggolfjes naast elkaar, elk een beetje. Valt er door een weerkaatsing één stukje weg, dan zijn de bits nog met controlebits terug te rekenen.", "The bits are spread over more than 1500 narrow carriers side by side, each with a little. If one piece drops away because of a reflection, the bits can still be worked out again with check bits."]
    },
    {
      kop: ["Helder of niets", "Clear or nothing"],
      tekst: ["Bij FM wordt het geluid langzaam rommeliger als je verder van de zender rijdt. Bij digitale radio blijft het helder, tot het ineens stopt, soms met wat geborrel. Dat komt omdat de ontvanger alleen 0 of 1 hoeft te herkennen. Een enkele fout herstelt hij zelf, maar bij te veel fouten is er niets meer van te maken. Bij FM hoor je dus aankomen dat je te ver weg raakt, hier niet. Een buitenantenne op het dak van de auto helpt het meest.", "With FM the sound slowly gets messier as you drive further from the station. With digital radio it stays clear, until it suddenly stops, sometimes with some gurgling. That is because the receiver only has to recognise 0 or 1. It repairs a single error itself, but with too many errors nothing can be made of it. So with FM you hear it coming that you are getting too far away, here you do not. An outside antenna on the car roof helps the most."],
      bouwer: ["Zolang de ruis kleiner is dan het verschil tussen een 0 en een 1, maakt hij niets uit, en controlebits vangen de enkele fout op. Wordt de ruis groter, dan lukt het herstellen niet meer en valt alles in één keer weg. Dat heet de klif.", "As long as the noise is smaller than the difference between a 0 and a 1, it does not matter, and check bits catch the odd error. If the noise grows bigger, repairing no longer works and everything drops out at once. That is called the cliff."],
      maker: ["Met meer controlebits ligt de klif verder weg, maar past er minder geluid in de band. Zenders kiezen dus tussen meer bereik en meer zenders of betere kwaliteit.", "With more check bits the cliff lies further away, but less sound fits in the band. So stations choose between more range and more stations or better quality."]
    },
    {
      kop: ["Veel zenders in één band", "Many stations in one band"],
      tekst: ["Op één FM-frequentie past maar één zender. Een digitale zender stuurt in één band van dezelfde breedte als een paar FM-zenders zo’n vijftien radiozenders tegelijk. De ontvanger haalt alleen de bits van jouw zender eruit. Daar komt nog iets bij: alle masten in het land mogen dezelfde frequentie gebruiken. Rijd je van de ene naar de andere, dan hoef je niet opnieuw te zoeken. Zo blijft er in de lucht veel meer ruimte over.", "Only one station fits on one FM frequency. A digital transmitter sends about fifteen radio stations at once in one band as wide as a few FM stations. The receiver only takes out the bits of your station. There is something else: all masts in the country may use the same frequency. If you drive from one to the next, you do not have to search again. That leaves much more room on the air."],
      bouwer: ["Zo’n bundel zenders heet een multiplex. De zenders delen de bits: wie minder bits per seconde krijgt, klinkt iets minder mooi, maar laat ruimte voor een extra zender.", "Such a bundle of stations is called a multiplex. The stations share the bits: whoever gets fewer bits per second sounds a little less nice, but leaves room for an extra station."],
      maker: ["Alle zenders van één multiplex kunnen op dezelfde frequentie uit verschillende masten komen. De ontvanger telt de echo’s van verschillende masten zelfs bij elkaar op, wat bij FM juist zou storen.", "All stations of one multiplex can come from different masts on the same frequency. The receiver even adds up the echoes from different masts, which with FM would actually cause interference."]
    },
    {
      kop: ["Meer dan geluid", "More than sound"],
      tekst: ["Omdat het toch bits zijn, stuurt digitale radio er meer bij: de naam van het liedje, een plaatje van de hoes, het weer of files. Je radio laat dat op het schermpje zien. Ook de lijst van alle zenders komt zo binnen, op naam. Je hoeft dus geen frequentie meer te onthouden, zoals vroeger 98,9: je kiest gewoon de naam. En is er een ramp in de buurt, dan kan de radio daar meteen een bericht over laten zien.", "Because they are bits anyway, digital radio sends more along: the name of the song, a picture of the cover, the weather or traffic jams. Your radio shows that on its little screen. The list of all stations comes in this way too, by name. So you no longer have to remember a frequency, such as 98.9 in the past: you simply pick the name. And if there is a disaster nearby, the radio can show a message about it at once."],
      bouwer: ["Die extra gegevens krijgen een klein stukje van de bitsnelheid. Een plaatje van de hoes komt in stukjes binnen, verspreid over een paar seconden.", "That extra data gets a small piece of the bitrate. A picture of the cover arrives in pieces, spread over a few seconds."],
      maker: ["Verkeersinformatie gaat als codes mee, zodat een navigatiesysteem zelf een andere weg kan kiezen. Bij FM bestond dat ook al, maar met maar een paar honderd bits per seconde.", "Traffic information goes along as codes, so a navigation system can choose another road by itself. That already existed with FM, but with only a few hundred bits per second."]
    },
    {
      kop: ["Waarom FM nog bestaat", "Why FM still exists"],
      tekst: ["Digitale radio klinkt beter en heeft meer zenders, maar miljoenen oude radio’s kunnen alleen FM. Daarom zenden veel zenders allebei uit. Een radio met wifi luistert zelfs via internet, en dan is de radiogolf de wifi in je huis. Een oude radio van zolder doet het dus nog, en dat is precies de bedoeling: bij een stroomstoring wil je dat iedereen het nieuws kan horen.", "Digital radio sounds better and has more stations, but millions of old radios can only do FM. That is why many stations broadcast both. A radio with wifi even listens via the internet, and then the radio wave is the wifi in your home. So an old radio from the attic still works, and that is exactly the idea: in a power cut you want everyone to be able to hear the news."],
      bouwer: ["Noorwegen zette in 2017 als eerste land FM voor de grote zenders uit. In Nederland zenden de grote zenders nog via FM, DAB+ en internet tegelijk.", "Norway was the first country to switch off FM for the big stations, in 2017. In the Netherlands the big stations still broadcast via FM, DAB+ and the internet at the same time."],
      maker: ["Een zender via internet kost per luisteraar bandbreedte; een zender door de lucht kost hetzelfde voor één of een miljoen luisteraars. Bij rampen werkt een batterijradio ook als het internet uitvalt.", "A station via the internet costs bandwidth per listener; a station through the air costs the same for one or a million listeners. In a disaster a battery radio still works when the internet fails."]
    },
    {
      kop: ["Bits die zichzelf herstellen", "Bits that repair themselves"],
      tekst: ["Onderweg raken er altijd bits kwijt of omgedraaid, bijvoorbeeld als je onder een brug door rijdt. Daarom stuurt een digitale zender extra bits mee die niets nieuws vertellen, maar wel helpen controleren. Uit die extra bits kan de ontvanger de meeste fouten zelf herstellen, zonder dat je er iets van hoort. Vergelijk het met een woord spellen: mis je één letter, dan snap je het nog.", "Bits always get lost or flipped on the way, for example when you drive under a bridge. That is why a digital station sends extra bits that tell nothing new, but do help to check. From those extra bits the receiver can repair most errors itself, without you hearing anything. Compare it with spelling a word: if you miss one letter, you still understand it."],
      bouwer: ["Een korte storing raakt meestal een hele rij bits achter elkaar. Dat is lastig te herstellen. Daarom husselt de zender de bits eerst door elkaar, en de ontvanger zet ze terug. Een storing van een fractie van een seconde raakt dan maar hier en daar een bitje, verspreid over het geluid, en dat is wel te repareren.", "A short disturbance usually hits a whole row of bits in a row. That is hard to repair. So the station shuffles the bits first, and the receiver puts them back. A disturbance of a fraction of a second then only hits a bit here and there, spread over the sound, and that can be repaired."],
      maker: ["DAB+ gebruikt OFDM met circa 1536 subdraaggolven, convolutionele codering met punctering, tijd-interleaving over circa 384 ms en Reed-Solomon-codering rond de HE-AAC-superframes. Interleaving zet burstfouten om in verspreide fouten die de Viterbi-decoder kan corrigeren. Het protectieniveau ruilt bitrate tegen robuustheid.", "DAB+ uses OFDM with about 1536 subcarriers, convolutional coding with puncturing, time interleaving over about 384 ms and Reed-Solomon coding around the HE-AAC superframes. Interleaving turns burst errors into scattered errors that the Viterbi decoder can correct. The protection level trades bit rate for robustness."]
    },
    {
      kop: ["Een paar tellen te laat", "A few seconds late"],
      tekst: ["Luister je met oud en nieuw naar het aftellen op een digitale radio, dan hoor je de klok een paar tellen later slaan dan op FM. Het inpakken van geluid, het husselen en weer uitpakken kost tijd. Via internet is de vertraging vaak nog groter: tien seconden of meer, omdat je app eerst een voorraadje opbouwt. Voor muziek maakt dat niets uit.", "If you listen to the countdown at New Year on a digital radio, you hear the clock strike a few seconds later than on FM. Packing the sound, shuffling and unpacking again takes time. Over the internet the delay is often even bigger: ten seconds or more, because your app first builds up a small stock. For music that does not matter."],
      bouwer: ["Bij voetbal merk je dat soms: de buren juichen al, terwijl jouw radio nog over de aanval vertelt. Daarom geven digitale zenders geen tijdsignaal met piepjes meer, of alleen met een waarschuwing. Je telefoon zet zijn klok ook niet gelijk met de radio, maar met een tijdserver op internet, die rekening houdt met de reistijd.", "With football you sometimes notice it: the neighbours are already cheering, while your radio is still describing the attack. That is why digital stations no longer give a time signal with beeps, or only with a warning. Your phone does not set its clock by the radio either, but by a time server on the internet, which takes the travel time into account."],
      maker: ["Latency in DAB+ komt van audiocodering (HE-AAC-frames), superframe-opbouw (120 ms), tijd-interleaving (circa 384 ms) en buffering in de ontvanger: samen circa 2 tot 4 seconden. HLS-streams hebben segmenten van 2 tot 6 s en meerdere segmenten buffer. NTP compenseert netwerkvertraging via vier tijdstempels per uitwisseling.", "Latency in DAB+ comes from audio coding (HE-AAC frames), superframe build-up (120 ms), time interleaving (about 384 ms) and buffering in the receiver: together about 2 to 4 seconds. HLS streams have segments of 2 to 6 s and several segments of buffer. NTP compensates network delay via four timestamps per exchange."]
    }
  ],
  proef: {
    w: "klif",
    kop: ["Rijd van de zender weg", "Drive away from the station"],
    tekst: ["Schuif de auto van de zender weg en vergelijk FM met digitale radio. Zoek de plek waar de digitale radio wegvalt.", "Slide the car away from the station and compare FM with digital radio. Find the place where the digital radio drops out."],
    opdracht: ["Rijd tot de digitale radio net wegvalt.", "Drive until the digital radio just drops out."]
  },
  vragen: [
    {
      q: ["Wat zendt een digitale radiozender uit?", "What does a digital radio station broadcast?"],
      opts: [
        ["Ingepakt geluid als bits op een draaggolf", "Packed sound as bits on a carrier"],
        ["Een golf die het geluid precies nadoet", "A wave that exactly imitates the sound"],
        ["Alleen de naam van het liedje", "Only the name of the song"],
        ["Geluid zonder draaggolf", "Sound without a carrier"]
      ],
      a: 0,
      why: ["Het geluid wordt gemeten, ingepakt en als bits uitgezonden.", "The sound is measured, packed and broadcast as bits."]
    },
    {
      q: ["Waarom valt digitale radio ineens weg in plaats van langzaam slechter te worden?", "Why does digital radio drop out suddenly instead of getting worse slowly?"],
      opts: [
        ["Hij herkent 0 en 1 tot de ruis te groot is, dan lukt herstellen niet", "It recognises 0 and 1 until the noise is too big, then repair fails"],
        ["De zender schakelt zichzelf uit zodra een ontvanger te ver weg is", "The station switches itself off as soon as a receiver is too far away"],
        ["Digitale golven zijn korter en houden daardoor ineens op", "Digital waves are shorter and so they suddenly stop"],
        ["De batterij raakt leeg, want digitaal ontvangen kost veel stroom", "The battery runs out, because digital reception uses a lot of power"]
      ],
      a: 0,
      why: ["Kleine ruis maakt niets uit; boven de klif zijn er te veel fouten om te herstellen.", "Small noise does not matter; past the cliff there are too many errors to repair."]
    },
    {
      q: ["Hoe passen er in één digitale band veel zenders?", "How do many stations fit in one digital band?"],
      opts: [
        ["Ze delen de bits van één bundel, en elk geluid is ingepakt", "They share the bits of one bundle, and each sound is packed"],
        ["Ze zenden allemaal op dezelfde golf, maar elk een beetje harder", "They all broadcast on the same wave, but each a little louder"],
        ["De zenders praten zachter, zodat ze minder plek innemen", "The stations talk more quietly, so they take up less room"],
        ["Elke zender gebruikt een eigen kleur licht in dezelfde band", "Each station uses its own colour of light in the same band"]
      ],
      a: 0,
      why: ["Ingepakt geluid kost weinig bits, dus een multiplex draagt er een stuk of vijftien.", "Packed sound costs few bits, so a multiplex carries about fifteen."]
    }
  ],
  kern: [
    ["Digitale radio zendt ingepakt geluid als bits op een draaggolf.", "Digital radio broadcasts packed sound as bits on a carrier."],
    ["Hij blijft helder tot de ruis te groot wordt, en valt dan in één keer weg.", "It stays clear until the noise gets too big, and then drops out all at once."],
    ["In één band passen zo’n vijftien zenders, omdat ze de bits delen.", "About fifteen stations fit in one band, because they share the bits."]
  ]
});
