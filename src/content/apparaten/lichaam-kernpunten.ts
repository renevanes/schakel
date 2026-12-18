/** De kernpunten van Hoe apparaten werken, deel Kijken in je lichaam (29-15). kernpunten.ts neemt ze over. */
import type { Point } from '../kernpunten';

export const LICHAAM_KERNPUNTEN: Record<string, Point[]> = {
  'app-een-rontgenfoto': [
    ['Röntgenstraling gaat door zacht weefsel, maar bot en metaal houden haar tegen.', 'X-rays pass through soft tissue, but bone and metal stop them.'],
    ['Een röntgenfoto is een schaduw: achter bot komt weinig aan, dus daar blijft het wit.', 'An X-ray picture is a shadow: little arrives behind bone, so it stays white there.'],
    ['Straling kan cellen beschadigen, dus je krijgt zo weinig mogelijk; een CT-scan geeft veel meer dan één foto.', 'Radiation can damage cells, so you get as little as possible; a CT scan gives much more than one picture.'],
  ],
  'app-een-echo': [
    ['Een echo gebruikt ultrageluid dat je niet hoort, zonder straling.', 'An ultrasound scan uses sound you cannot hear, without radiation.'],
    ['Uit de tijd tot de echo terugkomt volgt de diepte: tijd maal snelheid, gedeeld door twee.', 'The depth follows from the time until the echo returns: time times speed, divided by two.'],
    ['Gel houdt de lucht weg, want lucht kaatst bijna al het geluid terug.', 'Gel keeps the air away, because air bounces almost all the sound back.'],
  ],
  'app-de-mri-scanner': [
    ['Een MRI-scanner gebruikt een heel sterke magneet en radiopulsen, geen röntgenstraling.', 'An MRI scanner uses a very strong magnet and radio pulses, not X-rays.'],
    ['Waterstofkernen in water zenden na een puls een zwak signaal terug, en dat verschilt per weefsel.', 'Hydrogen nuclei in water send back a weak signal after a pulse, and that differs per tissue.'],
    ['De magneet staat altijd aan, dus metaal mag niet mee naar binnen.', 'The magnet is always on, so metal must not go inside.'],
  ],
  'app-je-hartslag-meten': [
    ['Een hartfilmpje meet het stroompje van je hart met plakkers op je huid.', 'A heart trace measures your heart’s current with pads on your skin.'],
    ['Een slim horloge meet met groen licht hoeveel bloed er bij elke slag in je pols stroomt.', 'A smartwatch measures with green light how much blood flows into your wrist with every beat.'],
    ['Hartslag = 60 gedeeld door de seconden tussen twee pieken.', 'Heartbeat = 60 divided by the seconds between two peaks.'],
  ],
  'app-het-gehoorapparaat': [
    ['Slechthorenden missen meestal eerst zachte hoge tonen, zoals de s en de f.', 'People with hearing loss usually miss soft high tones first, such as the s and the f.'],
    ['Een gehoorapparaat versterkt per toonhoogte wat je mist, en zachte geluiden meer dan harde.', 'A hearing aid amplifies per pitch what you miss, and soft sounds more than loud ones.'],
    ['Twee microfoontjes laten het luisteren naar wie vóór je praat en dempen geroezemoes.', 'Two tiny microphones let it listen to whoever speaks in front of you and dampen chatter.'],
  ],
};
