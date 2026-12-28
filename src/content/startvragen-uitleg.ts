import type { Level } from '../levels.ts';
import type { QuestionArt } from '../start-art.ts';

type Text = [nl: string, en: string];
/**
 * Het korte antwoord op elke startvraag, op de drie niveaus (keuze Rene, 26 dec 2026). Op Start wisselt deze zin mee met de
 * tekening, zodat je ziet dat niet alleen het plaatje maar ook de uitleg verandert. Hooguit 115 tekens, en passend bij wat
 * de tekening van dat niveau laat zien. tests/start-niveaus.test.ts bewaakt dit.
 */
export const START_UITLEG: Record<QuestionArt, Record<Level, Text>> = {
  chat: {
    ontdekker: ['Een chatbot raadt steeds welk woord er het best achter past.', 'A chatbot keeps guessing which word fits best next.'],
    bouwer: ['Een taalmodel berekent hoe groot de kans op elk volgend stukje tekst (token) is.', 'A language model calculates how likely each next piece of text (token) is.'],
    maker: ['Elk token krijgt een score. Softmax maakt daar kansen van, en daaruit komt het volgende token.', 'Every token gets a score. Softmax turns the scores into probabilities, and the next token comes from those.'],
  },
  robot: {
    ontdekker: ['Een robot meet hoe ver de muur weg is en hoeveel zijn wielen al draaiden.', 'A robot measures how far away the wall is and how much its wheels have turned.'],
    bouwer: ['Een afstandssensor meet hoe ver de muur is. Wieltellers (encoders) meten hoe ver de robot reed.', 'A distance sensor measures how far the wall is. Wheel counters (encoders) measure how far the robot drove.'],
    maker: ['Geluid gaat heen en terug, dus d = v·t / 2. Met de encoders erbij schat de robot x, y en hoek θ.', 'Sound goes there and back, so d = v·t / 2. With the encoders, the robot estimates x, y and angle θ.'],
  },
  geluid: {
    ontdekker: ['Een luidspreker duwt de lucht heel snel heen en weer. Dat hoor je.', 'A speaker pushes the air back and forth very fast. That is what you hear.'],
    bouwer: ['Een spoel bij een magneet laat een kegel (conus) trillen. Die trilling gaat door de lucht.', 'A coil next to a magnet makes a cone vibrate. That vibration travels through the air.'],
    maker: ['Wisselstroom door de spoel geeft een kracht F = B·l·I, die de conus heen en weer duwt.', 'Alternating current through the coil gives a force F = B·l·I, which pushes the cone back and forth.'],
  },
  bericht: {
    ontdekker: ['Je bericht gaat in stukjes op reis en wordt aan het eind weer één geheel.', 'Your message travels in pieces and becomes whole again at the end.'],
    bouwer: ['Je bericht wordt verdeeld in pakketjes. Routers sturen elk pakketje door naar het juiste adres.', 'Your message is split into packets. Routers pass each packet on to the right address.'],
    maker: ['Elk pakketje heeft een IP-adres als doel. TCP nummert de bytes en zet ze bij aankomst op volgorde.', 'Each packet has an IP address as its destination. TCP numbers the bytes and puts them in order on arrival.'],
  },
  plant: {
    ontdekker: ['Een voeler in de aarde merkt dat het droog is. Dan gaat de pomp even aan.', 'A feeler in the soil notices that it is dry. Then the pump runs for a moment.'],
    bouwer: ['Een vochtsensor meet hoe nat de aarde is. Onder een grens zet de regelaar de pomp aan.', 'A moisture sensor measures how wet the soil is. Below a limit, the controller turns on the pump.'],
    maker: ['Onder 30% gaat de pomp aan. De aarde wordt natter en de sensor meet dat weer: terugkoppeling.', 'Below 30% the pump turns on. The soil gets wetter and the sensor measures that again: feedback.'],
  },
  slot: {
    ontdekker: ['Een lang wachtwoord dat je nergens anders gebruikt is het moeilijkst te raden.', 'A long password that you use nowhere else is the hardest to guess.'],
    bouwer: ['Elk extra teken maakt het aantal mogelijkheden veel groter. Daarom telt lengte het meest.', 'Every extra character makes the number of possibilities much larger. That is why length matters most.'],
    maker: ['14 willekeurige tekens zijn ongeveer 91 bit. Een goede site bewaart alleen een hash met salt.', '14 random characters are about 91 bits. A good site only stores a hash with salt.'],
  },
  bits: {
    ontdekker: ['Met een rij schakelaars kun je getallen maken. Aan telt mee, uit telt niet mee.', 'You can make numbers with a row of switches. On counts, off does not.'],
    bouwer: ['Elke schakelaar is een bit met een eigen waarde. Hier staan 8, 4 en 1 aan: samen 13.', 'Each switch is a bit with its own value. Here 8, 4 and 1 are on: together 13.'],
    maker: ['Een halve opteller telt twee bits op: de som is A XOR B en de overdracht is A AND B.', 'A half adder adds two bits: the sum is A XOR B and the carry is A AND B.'],
  },
  stem: {
    ontdekker: ['Je stem laat de lucht trillen. Je telefoon zoekt welke woorden daar het best bij passen.', 'Your voice makes the air vibrate. Your phone looks for the words that fit best.'],
    bouwer: ['De microfoon en een omzetter maken van geluid een rij getallen. Een AI-model herkent daar woorden in.', 'The microphone and a converter turn sound into a row of numbers. An AI model recognises words in them.'],
    maker: ['Een spectrogram toont per moment hoe sterk elke toonhoogte is. Een model maakt daar tekst van.', 'A spectrogram shows how strong each pitch is at each moment. A model turns that into text.'],
  },
  telraam: {
    ontdekker: ['Ze schoven kralen heen en weer. De kralen onthielden het getal.', 'They slid beads back and forth. The beads remembered the number.'],
    bouwer: ['Op een telraam heeft elke rij een eigen waarde: eenheden, tientallen, honderdtallen en duizendtallen.', 'On an abacus each row has its own value: ones, tens, hundreds and thousands.'],
    maker: ['Een telraam werkt met plaatswaarde: 2 × 1000 + 0 × 100 + 5 × 10 + 3 × 1 = 2053.', 'An abacus works with place value: 2 × 1000 + 0 × 100 + 5 × 10 + 3 × 1 = 2053.'],
  },
  video: {
    ontdekker: ['De app kijkt wat mensen met jouw smaak ook leuk vonden.', 'The app looks at what people with your taste liked too.'],
    bouwer: ['Een aanbevelingsmodel geeft elke video een score. De video met de hoogste score zie je eerst.', 'A recommendation model gives each video a score. You see the video with the highest score first.'],
    maker: ['Jij en elke video zijn een punt met kenmerken. Hoe kleiner de afstand, hoe sterker de aanbeveling.', 'You and each video are a point with features. The smaller the distance, the stronger the recommendation.'],
  },
  pc: {
    ontdekker: ['Een deel dat rekent, een deel dat even onthoudt en een deel dat alles bewaart.', 'A part that calculates, a part that remembers for a moment and a part that stores everything.'],
    bouwer: ['De processor (CPU) rekent, het werkgeheugen (RAM) onthoudt even en de schijf (SSD) bewaart.', 'The processor (CPU) calculates, the memory (RAM) remembers for a moment and the drive (SSD) stores.'],
    maker: ['De CPU leest de SSD via NVMe, werkt met data in het DDR5-geheugen en stuurt de GPU aan via PCIe.', 'The CPU reads the SSD over NVMe, works with data in DDR5 memory and drives the GPU over PCIe.'],
  },
  stroom: {
    ontdekker: ['De wind draait de wieken en die maken stroom. Door lange kabels komt de stroom bij je huis.', 'The wind turns the blades and they make electricity. Long cables bring it to your home.'],
    bouwer: ['Een generator maakt stroom. Een transformator verhoogt de spanning, dan gaat er onderweg minder verloren.', 'A generator makes electricity. A transformer raises the voltage, so less is lost on the way.'],
    maker: ['Het verlies in de kabel is I²·R. Bij gelijk vermogen geeft 10× de spanning 100× minder verlies.', 'The loss in the cable is I²·R. For the same power, 10× the voltage gives 100× less loss.'],
  },
  grafiek: {
    ontdekker: ['Kijk eerst bij welk getal de grafiek begint. Is dat niet nul, dan lijkt een klein verschil groot.', 'First check which number the graph starts at. If it is not zero, a small difference looks big.'],
    bouwer: ['Kijk naar de as. Begint die bij 90 in plaats van bij 0, dan lijkt een klein verschil groot.', 'Look at the axis. If it starts at 90 instead of 0, a small difference looks big.'],
    maker: ['De as begint bij 90. De hoogste staaf lijkt 3× zo hoog, maar de waarde is maar 1,1× zo groot.', 'The axis starts at 90. The tallest bar looks 3× as high, but the value is only 1.1× as large.'],
  },
  volgorde: {
    ontdekker: ['Eerst je sok, dan je schoen. Andersom gaat het mis, en bij een computer ook.', 'First your sock, then your shoe. The other way round goes wrong, and so it does on a computer.'],
    bouwer: ['Een programma voert opdrachten één voor één uit. Wissel je er twee om, dan gebeurt er iets anders.', 'A program carries out instructions one by one. Swap two of them and something else happens.'],
    maker: ['Begin met x = 2. Eerst keer 3 en dan plus 1 geeft 7. Eerst plus 1 en dan keer 3 geeft 9.', 'Start with x = 2. First times 3 and then plus 1 gives 7. First plus 1 and then times 3 gives 9.'],
  },
};
