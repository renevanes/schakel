/** De proefjes van Hoe apparaten werken, deel Licht en lenzen (29-21). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const LICHT_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'app-licht-kaatst-terug-p': { soort: 'sorteer', vraag: ["Wat gebeurt er met het licht?", "What happens to the light?"], bakken: [["Het spiegelt", "It reflects neatly"], ["Het gaat alle kanten op", "It goes in all directions"]], items: [
    [["Een stille plas water", "A still puddle of water"], 0],
    [["Een vel printpapier", "A sheet of printer paper"], 1],
    [["Een gepoetste lepel", "A polished spoon"], 0],
    [["Een bakstenen muur", "A brick wall"], 1],
    [["Het zwarte scherm van een uitgezette telefoon", "The black screen of a phone that is off"], 0],
    [["Verse sneeuw", "Fresh snow"], 1],
  ] },
  'app-licht-buigt-af-p': { soort: 'sorteer', vraag: ["Wat doet het licht?", "What does the light do?"], bakken: [["Het maakt een knik", "It makes a turn"], ["Het kaatst terug", "It bounces back"]], items: [
    [["Een rietje lijkt scheef in een glas water", "A straw looks crooked in a glass of water"], 0],
    [["Een zwembad lijkt ondieper", "A swimming pool looks shallower"], 0],
    [["Licht volgt een glasvezel door de bocht", "Light follows a glass fibre round the bend"], 1],
    [["Je ziet jezelf in een donkere ruit", "You see yourself in a dark window"], 1],
    [["Een bril maakt letters scherp", "Glasses make letters sharp"], 0],
    [["Een reflector licht op", "A reflector lights up"], 1],
  ] },
  'app-lens-en-brandpunt-p': { soort: 'volgorde', stappen: [
    ["Zonlicht verstrooit op de boom", "Sunlight scatters off the tree"],
    ["De bolle lens buigt de stralen naar elkaar toe", "The convex lens bends the rays towards each other"],
    ["De stralen kruisen elkaar", "The rays cross each other"],
    ["Op de sensor staat een klein beeld op zijn kop", "On the sensor there is a small upside-down image"],
    ["De software draait het beeld recht", "The software turns the image the right way up"],
  ] },
  'app-kleur-als-golf-p': { soort: 'sorteer', vraag: ["Langer of korter dan zichtbaar licht?", "Longer or shorter than visible light?"], bakken: [["Langere golf", "Longer wave"], ["Kortere golf", "Shorter wave"]], items: [
    [["Wifi in huis", "Wifi at home"], 0],
    [["Röntgen bij de tandarts", "X-rays at the dentist"], 1],
    [["Een afstandsbediening", "A remote control"], 0],
    [["Zonlicht waar je huid van verbrandt", "Sunlight that burns your skin"], 1],
    [["De magnetron in de keuken", "The microwave in the kitchen"], 0],
    [["Het licht dat de fijnste chips tekent", "The light that draws the finest chips"], 1],
  ] },
};
