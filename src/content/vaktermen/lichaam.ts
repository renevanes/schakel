/**
 * Vaktermen uit Hoe apparaten werken, deel Kijken in je lichaam (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const LICHAAM_VAKTERMEN: Record<string, Vakterm> = {
  rontgen: { nl: ['Röntgenstraling', 'licht dat door je heen gaat', 'Onzichtbaar licht met zoveel energie dat het door zacht weefsel gaat; bot en metaal houden het tegen. Zo maak je een schaduwfoto van je botten.', 'Het ontstaat in een buis waarin elektronen met 50 tot 120 kilovolt op metaal botsen. Het is ioniserende straling: het kan cellen beschadigen, dus de dosis (in millisievert) blijft zo laag mogelijk. Een CT-scan maakt foto’s rondom en rekent er plakjes uit.'], w: { nl: ['röntgenstraling', 'röntgenfoto', 'röntgenfoto’s'], en: ['X-rays', 'X-ray'] } },
  ultrageluid: { nl: ['Ultrageluid (echo)', 'geluid dat je niet hoort', 'Geluid van miljoenen trillingen per seconde, veel hoger dan je kunt horen. Een echo-apparaat maakt er zonder straling beelden van binnen mee.', 'Gangbaar is 2 tot 15 MHz: hoger is scherper maar minder diep. De kop heeft piëzo-elementjes die zenden en ontvangen. Diepte = tijd × 1540 m/s ÷ 2. Met het dopplereffect meet je ook hoe snel bloed stroomt.'], w: { nl: ['ultrageluid'], en: ['ultrasound'] } },
  hartfilmpje: { nl: ['Hartfilmpje (ecg)', 'het stroompje van je hart', 'Een lijn die laat zien welke spanning je hart bij elke slag op je huid maakt, gemeten met plakkers.', 'Elektrocardiogram. Een gewoon ecg heeft 12 afleidingen uit 10 plakkers; de golfjes heten P, QRS en T. Een slim horloge kan een ecg met één afleiding maken. Een gewoon horloge meet de hartslag met licht (PPG).'], w: { nl: ['hartfilmpje', 'ecg'], en: ['heart trace', 'ECG'] } },
};

export const LICHAAM_VAKTERMEN_EN: Record<string, VaktermText> = {
  rontgen: ['X-rays', 'light that goes through you', 'Invisible light with so much energy that it passes through soft tissue; bone and metal stop it. That way you make a shadow picture of your bones.', 'It is made in a tube where electrons hit metal at 50 to 120 kilovolts. It is ionising radiation: it can damage cells, so the dose (in millisieverts) is kept as low as possible. A CT scan takes pictures all around and works out slices from them.'],
  ultrageluid: ['Ultrasound', 'sound you cannot hear', 'Sound of millions of vibrations per second, far higher than you can hear. An ultrasound device uses it to make pictures of the inside without radiation.', 'Common is 2 to 15 MHz: higher is sharper but less deep. The probe has piezo elements that send and receive. Depth = time × 1540 m/s ÷ 2. With the Doppler effect you also measure how fast blood flows.'],
  hartfilmpje: ['Heart trace (ECG)', 'your heart’s current', 'A line showing what voltage your heart makes on your skin with every beat, measured with pads.', 'Electrocardiogram. A standard ECG has 12 leads from 10 pads; the waves are called P, QRS and T. A smartwatch can make a single-lead ECG. An ordinary watch measures the heartbeat with light (PPG).'],
};
