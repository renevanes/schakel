import { les } from '../../les';

export default les({
  slug: "app-meten-op-vaste-tijden",
  titel: ["Meten op vaste tijden", "Measuring at fixed times"],
  doel: ["Ontdek hoe een computer een golf bewaart door hem heel vaak te meten, en hoe vaak dat moet.", "Discover how a computer stores a wave by measuring it very often, and how often that has to be."],
  leer: ["Een omzetter meet de golf op vaste tijden en bewaart elke meting als getal. Je moet meer dan twee keer per trilling meten, anders gaat de toon verloren.", "A converter measures the wave at fixed times and stores each measurement as a number. You have to measure more than twice per vibration, or the tone gets lost."],
  kaarten: [
    {
      kop: ["Een golf in stukjes", "A wave in pieces"],
      tekst: ["Een computer kan alleen getallen bewaren. Een geluidsgolf is een lijn die steeds verandert. Daarom meet de computer de hoogte van de golf heel vaak, steeds na precies even lang. Elke meting is één getal. Achter elkaar vormen die getallen de golf weer.", "A computer can only store numbers. A sound wave is a line that keeps changing. That is why the computer measures the height of the wave very often, each time after exactly the same interval. Each measurement is one number. One after another those numbers form the wave again."],
      bouwer: ["Meten op vaste tijden heet bemonsteren (sampling). Een omzetter (ADC) doet het: hij meet de spanning van de microfoon en maakt er een getal van.", "Measuring at fixed times is called sampling. A converter (ADC) does it: it measures the voltage from the microphone and turns it into a number."],
      maker: ["De ADC houdt de spanning even vast en vergelijkt hem dan met een reeks spanningen tot hij het getal heeft. Een klokje met een kwartskristal zorgt dat alle metingen precies even ver uit elkaar liggen.", "The ADC holds the voltage for a moment and then compares it with a series of voltages until it has the number. A clock with a quartz crystal makes sure all measurements are exactly the same distance apart."]
    },
    {
      kop: ["Hoe vaak per seconde?", "How often per second?"],
      tekst: ["Een cd meet 44 100 keer per seconde. Een telefoongesprek ongeveer 8000 keer. Hoe vaker je meet, hoe hogere tonen je kunt bewaren. Een fluittoon trilt snel, dus die moet je vaak meten.", "A CD measures 44,100 times per second. A phone call about 8000 times. The more often you measure, the higher the tones you can store. A whistle vibrates fast, so you have to measure it often."],
      bouwer: ["Het aantal metingen per seconde heet de meetsnelheid, in hertz. Spraakherkenning gebruikt vaak 16 000 metingen per seconde: genoeg voor een stem, die bijna geen tonen boven 8000 hertz heeft.", "The number of measurements per second is called the sample rate, in hertz. Speech recognition often uses 16,000 measurements per second: enough for a voice, which has almost no tones above 8000 hertz."],
      maker: ["Studio’s werken met 48 000 of 96 000 metingen per seconde. Meer dan 48 000 hoor je zelf niet terug, maar het geeft ruimte bij het bewerken, zoals vertragen of filteren.", "Studios work with 48,000 or 96,000 measurements per second. More than 48,000 you do not hear back yourself, but it gives room when editing, such as slowing down or filtering."]
    },
    {
      kop: ["Meer dan twee keer per trilling", "More than twice per vibration"],
      tekst: ["Meet je een toon maar één keer per trilling, dan sta je steeds op hetzelfde punt van de golf. Dan lijkt het alsof de golf stilstaat. Je moet meer dan twee keer per trilling meten: één keer bij de top en één keer bij het dal. Daarom bewaart een cd tonen tot ruim 20 000 hertz: 44 100 is iets meer dan twee keer zoveel.", "If you measure a tone only once per vibration, you land on the same point of the wave every time. Then it looks as if the wave stands still. You have to measure more than twice per vibration: once at the peak and once at the trough. That is why a CD stores tones up to just over 20,000 hertz: 44,100 is a little more than twice as much."],
      bouwer: ["Dit heet de regel van Nyquist: de meetsnelheid moet meer dan twee keer de hoogste toon zijn. Je oor hoort tot ongeveer 20 000 hertz, dus 40 000 metingen per seconde is het minimum voor muziek.", "This is called the Nyquist rule: the sample rate must be more than twice the highest tone. Your ear hears up to about 20,000 hertz, so 40,000 measurements per second is the minimum for music."],
      maker: ["Een toon boven de helft van de meetsnelheid verdwijnt niet, maar komt terug als een valse, lagere toon. Daarom zit vóór elke ADC een filter dat alles boven die helft wegsnijdt.", "A tone above half the sample rate does not disappear, but comes back as a false, lower tone. That is why in front of every ADC there is a filter that cuts away everything above that half."]
    },
    {
      kop: ["Het wiel in de film", "The wheel in the film"],
      tekst: ["Je hebt het vast weleens gezien: in een film lijkt een draaiend wiel soms achteruit te draaien. De camera maakt 24 plaatjes per seconde. Draait het wiel bijna net zo snel als de camera kijkt, dan staat elke spaak op het volgende plaatje net iets eerder. Hetzelfde gebeurt met geluid als je te weinig meet.", "You have probably seen it: in a film a turning wheel sometimes seems to turn backwards. The camera makes 24 pictures per second. If the wheel turns almost as fast as the camera looks, each spoke is just a little earlier on the next picture. The same happens with sound if you measure too rarely."],
      bouwer: ["Een filmcamera meet ook op vaste tijden, maar dan beelden in plaats van spanningen. Te weinig metingen maken van een snelle beweging een langzame, of zelfs een die de verkeerde kant op gaat.", "A film camera also measures at fixed times, but pictures instead of voltages. Too few measurements turn a fast movement into a slow one, or even one that goes the wrong way."],
      maker: ["Een wiel met 12 spaken dat 1,9 keer per seconde ronddraait, verschuift per beeld 0,95 spaak. Op het volgende beeld lijkt elke spaak dus 0,05 spaak teruggedraaid: het wiel draait langzaam achteruit.", "A wheel with 12 spokes that turns 1.9 times per second moves 0.95 of a spoke per picture. On the next picture each spoke therefore seems to have turned back 0.05 of a spoke: the wheel turns slowly backwards."]
    },
    {
      kop: ["Meten is overal", "Measuring is everywhere"],
      tekst: ["Niet alleen geluid wordt zo gemeten. Een thermometer, een hartslagmeter en een weegschaal met een scherm doen het ook: ze meten op vaste tijden en maken er getallen van. Hoe snel iets verandert, bepaalt hoe vaak je moet meten.", "Not only sound is measured this way. A thermometer, a heart rate monitor and a scale with a screen do it too: they measure at fixed times and turn it into numbers. How fast something changes decides how often you need to measure."],
      bouwer: ["Een thermometer in huis meet één keer per minuut, want warmte verandert langzaam. Een hartslagmeter meet zo’n 100 keer per seconde om elke tik van je hart te vangen.", "A thermometer at home measures once a minute, because warmth changes slowly. A heart rate monitor measures about 100 times per second to catch every beat of your heart."],
      maker: ["Voor elke meting geldt dezelfde regel: meet meer dan twee keer zo vaak als de snelste verandering die je wilt zien. Wie veel vaker meet, verspilt alleen geheugen en stroom.", "The same rule holds for every measurement: measure more than twice as often as the fastest change you want to see. Measuring much more often only wastes memory and power."]
    }
  ],
  proef: {
    w: "meetsnelheid",
    kop: ["Vang de toon", "Catch the tone"],
    tekst: ["Kies de laagste meetsnelheid die de toon nog vangt. De stippen laten zien waar je meet.", "Choose the lowest sample rate that still catches the tone. The dots show where you measure."],
    opdracht: ["Vang alle vier de tonen.", "Catch all four tones."]
  },
  vragen: [
    {
      q: ["Waarom meet een computer een geluidsgolf op vaste tijden?", "Why does a computer measure a sound wave at fixed times?"],
      opts: [
        ["Hij kan alleen losse getallen bewaren, geen doorlopende lijn", "It can only store separate numbers, not a continuous line"],
        ["Dan klinkt het harder, want elke meting telt op bij de vorige", "Then it sounds louder, because each measurement adds to the last"],
        ["Zo hoort de microfoon beter, want hij krijgt tussendoor rust", "That way the microphone hears better, because it gets a rest in between"],
        ["Om de toon hoger te maken, zodat je oor hem beter oppikt", "To make the tone higher, so your ear picks it up better"]
      ],
      a: 0,
      why: ["Een rij metingen op vaste tijden vormt samen de golf weer.", "A row of measurements at fixed times forms the wave again."]
    },
    {
      q: ["Een cd meet 44 100 keer per seconde. Tot welke toon kan hij ongeveer bewaren?", "A CD measures 44,100 times per second. Up to which tone can it roughly store?"],
      opts: [
        ["Ruim 20 000 hertz", "Just over 20,000 hertz"],
        ["Precies 44 100 hertz", "Exactly 44,100 hertz"],
        ["Ongeveer 88 200 hertz", "About 88,200 hertz"],
        ["Maar 441 hertz", "Only 441 hertz"]
      ],
      a: 0,
      why: ["Je moet meer dan twee keer per trilling meten, dus tot de helft van 44 100.", "You have to measure more than twice per vibration, so up to half of 44,100."]
    },
    {
      q: ["Waarom lijkt een wiel in een film soms achteruit te draaien?", "Why does a wheel in a film sometimes seem to turn backwards?"],
      opts: [
        ["De camera maakt te weinig beelden voor die snelle draai", "The camera makes too few pictures for that fast turn"],
        ["Het wiel draait echt even achteruit als het afremt", "The wheel really turns backwards for a moment as it brakes"],
        ["De film wordt op die plek achterstevoren afgespeeld", "The film is played backwards at that moment"],
        ["Je ogen zijn te langzaam voor zoveel spaken tegelijk", "Your eyes are too slow for so many spokes at once"]
      ],
      a: 0,
      why: ["Met te weinig metingen wordt een snelle beweging een langzame, zelfs de verkeerde kant op.", "With too few measurements a fast movement becomes a slow one, even in the wrong direction."]
    }
  ],
  kern: [
    ["Een computer bewaart een golf als een rij metingen op vaste tijden.", "A computer stores a wave as a row of measurements at fixed times."],
    ["Je moet meer dan twee keer per trilling meten, anders gaat de toon verloren.", "You have to measure more than twice per vibration, or the tone gets lost."],
    ["Een cd meet 44 100 keer per seconde en bewaart zo tonen tot ruim 20 000 hertz.", "A CD measures 44,100 times per second and so stores tones up to just over 20,000 hertz."]
  ]
});
