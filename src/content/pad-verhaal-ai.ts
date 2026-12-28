/**
 * Het verhaal van de paden AI van binnen en AI bouwen en inzetten (keuze Rene, 21 dec 2026: zes AI-paden).
 * Elk drie korte kijklessen zonder spullen over het grote idee van het pad. Staan in PAD_VERHALEN (pad-verhaal.ts).
 * Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les.ts';
import { LESSEN as VERHAAL_BINNEN } from '../lessen/ai/verhaal-binnen/index.ts';
import { LESSEN as VERHAAL_BOUWEN } from '../lessen/ai/verhaal-bouwen/index.ts';
import { LESSEN as VERHAAL_GEBRUIKEN } from '../lessen/ai/verhaal-gebruiken/index.ts';
import { LESSEN as VERHAAL_WERELD } from '../lessen/ai/verhaal-wereld/index.ts';
import { LESSEN as VERHAAL_WERK } from '../lessen/ai/verhaal-werk/index.ts';
import type { PadVerhaal } from './pad-verhaal.ts';

export const AI_BINNEN_VERHAAL: PadVerhaal = {
  pad: 'ai-binnen', id: 47, titel: ['Wat er in een model zit', 'What is inside a model'],
  sub: ['Een berg getallen, zeventig jaar groei en waarom je de binnenkant wilt kennen', 'A mountain of numbers, seventy years of growth and why you want to know the inside'],
  end: ['Je weet nu dat een model een berg getallen is, hoe die binnenkant in zeventig jaar groeide en waarom het helpt om hem te kennen. In het volgende hoofdstuk kijk je hoe een netwerk van dichtbij leert.', 'You now know that a model is a mountain of numbers, how that inside grew in seventy years and why it helps to know it. In the next chapter you see up close how a network learns.'],
  proeven: {
    'pv-ai-binnen-model': { soort: 'sorteer', vraag: ['Zit dit in het model, of eromheen?', 'Is this in the model, or around it?'], bakken: [['In het model', 'In the model'], ['Eromheen', 'Around it']], items: [
      [['Miljarden getallen die bij het trainen zijn geschoven', 'Billions of numbers that were shifted during training'], 0],
      [['Wat het leerde over hoe zinnen lopen', 'What it learned about how sentences run'], 0],
      [['Het gesprek dat je tot nu toe voerde', 'The conversation you have had so far'], 1],
      [['De vaste instructies van de app', 'The fixed instructions of the app'], 1],
      [['Zoekresultaten die de app net van internet haalde', 'Search results the app just fetched from the internet'], 1],
      [['Een globaal idee van welke steden in welk land liggen', 'A rough idea of which cities are in which country'], 0],
      [['De knop waarmee je je vraag verstuurt', 'The button you send your question with'], 1],
    ] },
    'pv-ai-binnen-tijd': { soort: 'volgorde', stappen: [
      ['Een machine met één laag leert simpele vormen herkennen', 'A machine with one layer learns to recognise simple shapes'],
      ['Een boek laat zien wat één laag nooit kan leren', 'A book shows what one layer can never learn'],
      ['Netwerken met meer lagen leren door hun fout terug te rekenen', 'Networks with more layers learn by passing their error back'],
      ['Een netwerk op twee videokaarten wint een wedstrijd met foto’s', 'A network on two graphics cards wins a photo contest'],
      ['Een nieuwe bouw laat elk woord op alle andere woorden letten', 'A new design lets every word pay attention to all other words'],
      ['Chatbots denken eerst na voordat ze antwoorden', 'Chatbots think first before they answer'],
    ] },
    'pv-ai-binnen-klopt': { soort: 'sorteer', vraag: ['Klopt dit?', 'Is this true?'], bakken: [['Klopt', 'True'], ['Klopt niet', 'Not true']], items: [
      [['Een model leerde van tekst tot een bepaalde datum', 'A model learned from text up to a certain date'], 0],
      [['De getallen van het model veranderen terwijl je praat', 'The model’s numbers change while you talk'], 1],
      [['Een nieuw gesprek begint met een leeg venster', 'A new conversation starts with an empty window'], 0],
      [['In het model staat een lijst met alle feiten', 'Inside the model there is a list of all facts'], 1],
      [['Een zeldzaam feit kent een model vaak slechter', 'A model often knows a rare fact less well'], 0],
      [['Hoe zeker een antwoord klinkt, laat zien of het klopt', 'How sure an answer sounds shows whether it is right'], 1],
      [['Een model rekent met getallen, kansen en het venster met tekst', 'A model calculates with numbers, probabilities and the window of text'], 0],
    ] },
  },
  lessons: VERHAAL_BINNEN.map(naarKijkles),
};

export const AI_BOUWEN_VERHAAL: PadVerhaal = {
  pad: 'ai-bouwen', id: 48, titel: ['Wat je met AI bouwt', 'What you build with AI'],
  sub: ['Hulpjes om je heen, de onderdelen van een AI-hulp en wie wat bouwt', 'Helpers around you, the parts of an AI helper and who builds what'],
  end: ['Je weet nu welke AI-hulpjes er om je heen zijn, uit welke onderdelen ze bestaan en wie wat bouwt. In het volgende hoofdstuk maak je in gewone woorden zelf een plan voor een AI-hulp.', 'You now know which AI helpers are around you, which parts they are made of and who builds what. In the next chapter you make your own plan for an AI helper, in plain words.'],
  proeven: {
    'pv-ai-bouwen-soorten': { soort: 'sorteer', vraag: ['Wat doet dit hulpje vooral?', 'What does this helper mainly do?'], bakken: [['Schrijven', 'Writing'], ['Kijken', 'Looking'], ['Regelen', 'Arranging']], items: [
      [['Een knop die een lange mail samenvat', 'A button that summarises a long email'], 0],
      [['Een voorstel voor een kort antwoord op een bericht', 'A suggestion for a short reply to a message'], 0],
      [['Een app die zegt welke plant er op je foto staat', 'An app that says which plant is in your photo'], 1],
      [['Een camera die tekst op een bord voorleest', 'A camera that reads out text on a sign'], 1],
      [['Een chat die je bezorgmoment verzet', 'A chat that moves your delivery time'], 2],
      [['Een hulp die een afspraak in je agenda zet', 'A helper that puts an appointment in your calendar'], 2],
      [['Een vertaalknop onder een bericht', 'A translate button under a message'], 0],
    ] },
    'pv-ai-bouwen-stappen': { soort: 'volgorde', stappen: [
      ['Schrijf op wat de hulp moet doen, met voorbeeldvragen', 'Write down what the helper should do, with example questions'],
      ['Kies een model dat bij de klus en het geld past', 'Choose a model that fits the job and the budget'],
      ['Schrijf de vaste instructies voor elk gesprek', 'Write the fixed instructions for every conversation'],
      ['Geef de hulp de eigen pagina’s om in te zoeken', 'Give the helper the own pages to search in'],
      ['Test met de voorbeeldvragen en stuur bij', 'Test with the example questions and adjust'],
      ['Lees na de lancering mee en tel de fouten', 'Read along after launch and count the mistakes'],
    ] },
    'pv-ai-bouwen-wie': { soort: 'sorteer', vraag: ['Wie doet dit meestal?', 'Who usually does this?'], bakken: [['Een groot AI-lab', 'A big AI lab'], ['Een bedrijf dat erop bouwt', 'A company that builds on top'], ['Jij zelf', 'You yourself']], items: [
      [['Een model trainen op tienduizenden chips', 'Training a model on tens of thousands of chips'], 0],
      [['Een berg tekst verzamelen voor een nieuw model', 'Collecting a mountain of text for a new model'], 0],
      [['Een chat voor een webwinkel bouwen', 'Building a chat for a web shop'], 1],
      [['Een hulp maken die patiënten de weg wijst in het ziekenhuis', 'Making a helper that shows patients the way in the hospital'], 1],
      [['Een hulpje instellen dat oefenvragen over je cursus stelt', 'Setting up a helper that asks practice questions about your course'], 2],
      [['Nakijken of het antwoord over jouw rooster klopt', 'Checking whether the answer about your timetable is right'], 2],
      [['Bepalen wat een nieuw groot model wel en niet mag zeggen', 'Deciding what a new big model may and may not say'], 0],
    ] },
  },
  lessons: VERHAAL_BOUWEN.map(naarKijkles),
};

export const AI_GEBRUIKEN_VERHAAL: PadVerhaal = {
  pad: 'ai-gebruiken', id: 49, titel: ['Wat AI voor je kan doen', 'What AI can do for you'],
  sub: ['Waar een chatbot goed in is, wat er met je vraag gebeurt en waarom jij de baas blijft', 'What a chatbot is good at, what happens to your question and why you stay in charge'],
  end: ['Je weet nu waar een chatbot sterk in is, wat er met je vraag gebeurt en waarom jij de baas blijft. In het volgende hoofdstuk ontdek je hoe je duidelijk vraagt.', 'You now know what a chatbot is strong at, what happens to your question and why you stay in charge. In the next chapter you discover how to ask clearly.'],
  proeven: {
    'pv-ai-gebruiken-goed-in': { soort: 'sorteer', vraag: ['Is de chatbot hier sterk, of moet je opletten?', 'Is the chatbot strong here, or do you need to watch out?'], bakken: [['Sterk', 'Strong'], ['Opletten', 'Watch out']], items: [
      [['Een lange brief van de gemeente in gewone woorden uitleggen', 'Explaining a long letter from the council in plain words'], 0],
      [['Tien ideeën voor een uitje met vrienden bedenken', 'Coming up with ten ideas for an outing with friends'], 0],
      [['De openingstijden van een winkel noemen', 'Naming the opening hours of a shop'], 1],
      [['Een mail korter en vriendelijker maken', 'Making an email shorter and friendlier'], 0],
      [['Zeggen wie gisteren de verkiezing won', 'Saying who won the election yesterday'], 1],
      [['Een bron noemen voor een werkstuk', 'Naming a source for a school project'], 1],
      [['Een recept voor vier omzetten naar een recept voor twee', 'Turning a recipe for four into a recipe for two'], 0],
    ] },
    'pv-ai-gebruiken-reis': { soort: 'volgorde', stappen: [
      ['Je typt een vraag en tikt op versturen', 'You type a question and tap send'],
      ['De app zet het hele gesprek tot nu toe erbij', 'The app adds the whole conversation so far'],
      ['Alles gaat via internet naar een rekencentrum', 'Everything goes over the internet to a data centre'],
      ['Het model kiest het eerste stukje van het antwoord', 'The model chooses the first piece of the answer'],
      ['Het model kiest stukje na stukje, tot het antwoord af is', 'The model chooses piece after piece, until the answer is finished'],
      ['Je leest het antwoord terwijl het binnenkomt', 'You read the answer as it comes in'],
    ] },
    'pv-ai-gebruiken-baas': { soort: 'sorteer', vraag: ['Is AI hier een goede hulp?', 'Is AI a good helper here?'], bakken: [['Goede hulp', 'Good helper'], ['Zelf doen of iemand vragen', 'Do it yourself or ask someone']], items: [
      [['Een lastige zin in je eigen brief anders laten zeggen', 'Having a tricky sentence in your own letter put differently'], 0],
      [['Kiezen welke medicijnen je samen mag nemen', 'Choosing which medicines you may take together'], 1],
      [['Een uitleg van fotosynthese op een andere manier horen', 'Hearing an explanation of photosynthesis another way'], 0],
      [['Je hele huiswerk laten maken voor een toets', 'Having all your homework done before a test'], 1],
      [['Oefenvragen laten maken over een hoofdstuk dat je leest', 'Having practice questions made about a chapter you read'], 0],
      [['Beslissen of je een contract tekent', 'Deciding whether to sign a contract'], 1],
      [['Een lijstje vragen bedenken voor een gesprek met je arts', 'Coming up with a list of questions for a talk with your doctor'], 0],
    ] },
  },
  lessons: VERHAAL_GEBRUIKEN.map(naarKijkles),
};

export const AI_WERELD_VERHAAL: PadVerhaal = {
  pad: 'ai-wereld', id: 50, titel: ['Wat AI met de wereld doet', 'What AI does to the world'],
  sub: ['Waar AI overal meebeslist, hoe snel het ging en welke grote vragen het oproept', 'Where AI helps decide everywhere, how fast it went and which big questions it raises'],
  end: ['Je weet nu waar AI overal meedoet, hoe snel het ging en welke grote vragen het oproept. In het volgende hoofdstuk ontdek je wanneer AI oneerlijk wordt.', 'You now know where AI plays a part, how fast it went and which big questions it raises. In the next chapter you discover when AI becomes unfair.'],
  proeven: {
    'pv-ai-wereld-overal': { soort: 'sorteer', vraag: ['Helpt het alleen, of beslist het mee over jou?', 'Does it only help, or does it help decide about you?'], bakken: [['Helpt je', 'Helps you'], ['Beslist mee over jou', 'Helps decide about you']], items: [
      [['Een navigatie-app kiest een route om de file heen', 'A navigation app picks a route around the traffic jam'], 0],
      [['Een bank berekent of je een lening krijgt', 'A bank works out whether you get a loan'], 1],
      [['Je telefoon zet een foto recht', 'Your phone straightens a photo'], 0],
      [['Een programma zet sollicitanten op volgorde', 'A program ranks job applicants'], 1],
      [['Een verzekeraar schat hoe groot jouw risico is', 'An insurer estimates how big your risk is'], 1],
      [['Een app vertaalt een menukaart', 'An app translates a menu'], 0],
      [['Een gemeente kiest welke aanvragen extra gecontroleerd worden', 'A council chooses which applications get extra checks'], 1],
    ] },
    'pv-ai-wereld-tijd': { soort: 'volgorde', stappen: [
      ['Deep Blue verslaat de wereldkampioen schaken', 'Deep Blue beats the world chess champion'],
      ['Computers leren foto’s herkennen uit miljoenen voorbeelden', 'Computers learn to recognise photos from millions of examples'],
      ['AlphaGo wint van een van de beste go-spelers', 'AlphaGo beats one of the best go players'],
      ['ChatGPT komt uit en wordt razendsnel gebruikt', 'ChatGPT comes out and is used at lightning speed'],
      ['De eerste Europese AI-verboden gaan in', 'The first European AI bans take effect'],
      ['Een chatbot moet zeggen dat hij een computer is', 'A chatbot must say that it is a computer'],
    ] },
    'pv-ai-wereld-vragen': { soort: 'sorteer', vraag: ['Bij welke grote vraag hoort deze kop?', 'Which big question does this headline belong to?'], bakken: [['Eerlijkheid', 'Fairness'], ['Werk', 'Work'], ['De aarde', 'The planet'], ['Macht', 'Power']], items: [
      [['Leenmodel wijst vaker vrouwen af', 'Loan model refuses women more often'], 0],
      [['Callcenter zet chatbot in, minder uitzendkrachten nodig', 'Call centre deploys chatbot, fewer temps needed'], 1],
      [['Nieuw rekencentrum gebruikt evenveel stroom als een stad', 'New data centre uses as much electricity as a city'], 2],
      [['Een paar bedrijven bezitten de grootste modellen', 'A few companies own the largest models'], 3],
      [['Gezichtsherkenning herkent donkere gezichten slechter', 'Face recognition recognises dark faces worse'], 0],
      [['Droogte: rekencentrum mag minder koelwater gebruiken', 'Drought: data centre may use less cooling water'], 2],
      [['Vertalers krijgen minder opdrachten', 'Translators get fewer assignments'], 1],
    ] },
  },
  lessons: VERHAAL_WERELD.map(naarKijkles),
};

export const AI_WERK_VERHAAL: PadVerhaal = {
  pad: 'ai-werk', id: 51, titel: ['Wat AI met je werk doet', 'What AI does to your work'],
  sub: ['Hoe AI al op je werk is, wat voor collega het is en wat jij toevoegt', 'How AI is already at your work, what kind of colleague it is and what you add'],
  end: ['Je weet nu hoe AI al op je werk meedoet, waar het sterk en zwak is en wat jij toevoegt. In het volgende hoofdstuk ontdek je hoe je het slim inzet.', 'You now know how AI already plays a part at your work, where it is strong and weak and what you add. In the next chapter you discover how to use it smartly.'],
  proeven: {
    'pv-ai-werk-al': { soort: 'sorteer', vraag: ["Meestal veilig, of een risico?", "Usually safe, or a risk?"], bakken: [["Meestal veilig", "Usually safe"], ["Risico", "Risk"]], items: [
      [["Een algemene mail vriendelijker laten maken", "Making a general email friendlier"], 0],
      [["Een contract met klantnamen laten samenvatten in een gratis app", "Having a contract with customer names summarised in a free app"], 1],
      [["Vragen hoe een functie in een rekenblad werkt", "Asking how a function in a spreadsheet works"], 0],
      [["Patiëntgegevens laten ordenen in een eigen chatbot-app", "Having patient data sorted in a personal chatbot app"], 1],
      [["Ideeën laten bedenken voor een teamuitje", "Having ideas thought up for a team outing"], 0],
      [["Broncode van het bedrijf laten nakijken in een gratis chatbot", "Having the company’s source code checked in a free chatbot"], 1],
      [["De zakelijke AI-tool van je werk gebruiken voor notulen", "Using your work’s business AI tool for minutes"], 0],
    ] },
    'pv-ai-werk-collega': { soort: 'sorteer', vraag: ["Sterke of zwakke kant?", "Strong or weak side?"], bakken: [["Sterke kant", "Strong side"], ["Let op", "Watch out"]], items: [
      [["Leest een lang rapport in een paar tellen", "Reads a long report in a few seconds"], 0],
      [["Kent de afspraken met jullie klanten niet", "Does not know the agreements with your customers"], 1],
      [["Schrijft in tientallen talen", "Writes in dozens of languages"], 0],
      [["Noemt een bron die niet bestaat", "Names a source that does not exist"], 1],
      [["Is om middernacht net zo snel", "Is just as fast at midnight"], 0],
      [["Twijfelt nooit hardop", "Never doubts out loud"], 1],
      [["Maakt snel een eerste versie van een verslag", "Quickly makes a first version of a report"], 0],
    ] },
    'pv-ai-werk-hoofdrol': { soort: 'sorteer', vraag: ["AI of mensenwerk?", "AI or people’s work?"], bakken: [["AI kan veel doen", "AI can do a lot"], ["Vooral mensenwerk", "Mainly people’s work"]], items: [
      [["Een eerste versie van de nieuwsbrief schrijven", "Writing a first version of the newsletter"], 0],
      [["Een boze klant aan de telefoon geruststellen", "Reassuring an angry customer on the phone"], 1],
      [["Notulen uitwerken van een vergadering", "Writing up minutes of a meeting"], 0],
      [["Beslissen wie de promotie krijgt", "Deciding who gets the promotion"], 1],
      [["Een handleiding vertalen naar het Duits", "Translating a manual into German"], 0],
      [["Een collega steunen na een fout", "Supporting a colleague after a mistake"], 1],
      [["Honderd klantvragen op onderwerp sorteren", "Sorting a hundred customer questions by topic"], 0],
    ] },
  },
  lessons: VERHAAL_WERK.map(naarKijkles),
};
