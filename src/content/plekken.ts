/**
 * Om je heen (pagina Ontdekken, plan Vinden en ontdekken, 24 dec 2026): vier plekken met dingen die je kent.
 * Elk ding wijst naar één les. vak is het gebied in de tekening waar je op tikt (x, y, breedte, hoogte in 400 × 300);
 * de tekening zelf staat in src/plek-art.ts, onder dezelfde sleutel. tests/ontdekken.test.ts kijkt alles na.
 */
import type { Words } from './pc-lessen.ts';

export type PlekKey = 'thuis' | 'straat' | 'werk' | 'ruimte';
export interface Ding { key: string; naam: Words; vraag: Words; les: string; vak: readonly [number, number, number, number] }
export interface Plek { key: PlekKey; titel: Words; sub: Words; dingen: Ding[] }

export const PLEKKEN: Plek[] = [
  {
    key: 'thuis', titel: ['Thuis', 'At home'], sub: ['Wat er in huis zoemt, koelt, spoelt en licht geeft', 'What hums, cools, rinses and lights up around the house'],
    dingen: [
      { key: 'koelkast', naam: ['De koelkast', 'The fridge'], vraag: ['Waarom wordt een koelkast aan de achterkant warm?', 'Why does a fridge get warm at the back?'], les: 'app-koelkast-en-warmtepomp', vak: [6, 84, 54, 132] },
      { key: 'magnetron', naam: ['De magnetron', 'The microwave'], vraag: ['Hoe wordt je eten warm zonder vlam of gloeidraad?', 'How does your food get warm without a flame or a heating wire?'], les: 'app-de-magnetron', vak: [68, 40, 70, 50] },
      { key: 'kookplaat', naam: ['De kookplaat', 'The hob'], vraag: ['Waarom wordt bij inductie de pan heet en de plaat bijna niet?', 'Why does the pan get hot with induction, and the hob hardly?'], les: 'app-inductiekoken', vak: [64, 100, 58, 56] },
      { key: 'kraan', naam: ['De kraan', 'The tap'], vraag: ['Waarom spuit er water uit zodra je de kraan opendraait?', 'Why does water shoot out as soon as you open the tap?'], les: 'energie-water-onder-druk', vak: [124, 96, 56, 56] },
      { key: 'wasmachine', naam: ['De wasmachine', 'The washing machine'], vraag: ['Hoe weet een wasmachine wat hij na het spoelen moet doen?', 'How does a washing machine know what to do after rinsing?'], les: 'app-de-wasmachine', vak: [122, 156, 58, 60] },
      { key: 'lamp', naam: ['De slimme lamp', 'The smart lamp'], vraag: ['Hoe luistert een lamp naar je telefoon?', 'How does a lamp listen to your phone?'], les: 'net-lamp-eigen-netwerk', vak: [184, 0, 56, 74] },
      { key: 'stopcontact', naam: ['Het stopcontact', 'The socket'], vraag: ['Wat komt er eigenlijk uit het stopcontact?', 'What actually comes out of the socket?'], les: 'app-stroom-uit-het-stopcontact', vak: [184, 150, 52, 54] },
      { key: 'tv', naam: ['De televisie', 'The television'], vraag: ['Hoe maken miljoenen lampjes samen één beeld?', 'How do millions of tiny lights make one picture together?'], les: 'app-oled-en-led', vak: [246, 48, 128, 78] },
      { key: 'router', naam: ['De router', 'The router'], vraag: ['Wat doet dat kastje met die knipperende lampjes?', 'What does that little box with the blinking lights do?'], les: 'net-wat-je-router-doet', vak: [322, 128, 62, 52] },
      { key: 'afstandsbediening', naam: ['De afstandsbediening', 'The remote control'], vraag: ['Hoe zet je de tv aan met licht dat je niet ziet?', 'How do you switch on the TV with light you cannot see?'], les: 'app-de-afstandsbediening', vak: [226, 220, 92, 56] },
    ],
  },
  {
    key: 'straat', titel: ['Op straat', 'In the street'], sub: ['Wat er rijdt, vliegt, draait en van kleur verandert', 'What drives, flies, turns and changes colour'],
    dingen: [
      { key: 'windmolen', naam: ['De windmolen', 'The wind turbine'], vraag: ['Hoe maakt een draaiende wiek stroom?', 'How does a turning blade make electricity?'], les: 'app-de-windmolen', vak: [6, 34, 74, 170] },
      { key: 'vliegtuig', naam: ['Het vliegtuig', 'The aeroplane'], vraag: ['Hoe blijft iets van honderden tonnen in de lucht?', 'How does something of hundreds of tonnes stay in the air?'], les: 'app-waarom-een-vliegtuig-vliegt', vak: [146, 12, 100, 54] },
      { key: 'zonnepaneel', naam: ['Het zonnepaneel', 'The solar panel'], vraag: ['Hoe wordt licht op een dak stroom in je huis?', 'How does light on a roof become electricity in your home?'], les: 'app-het-zonnepaneel', vak: [84, 88, 94, 58] },
      { key: 'pinnen', naam: ['Pinnen in de winkel', 'Paying in the shop'], vraag: ['Hoe betaal je met een pas zonder batterij?', 'How do you pay with a card that has no battery?'], les: 'app-betalen-met-pas-en-telefoon', vak: [184, 108, 90, 97] },
      { key: 'stoplicht', naam: ['Het stoplicht', 'The traffic light'], vraag: ['Hoe weet een stoplicht wanneer het groen mag worden?', 'How does a traffic light know when it may turn green?'], les: 'stoplicht-pico', vak: [280, 122, 48, 90] },
      { key: 'zendmast', naam: ['De zendmast', 'The mobile mast'], vraag: ['Hoe vindt een telefoontje jou, ook als je rijdt?', 'How does a phone call find you, even while you are driving?'], les: 'net-zendmasten-en-cellen', vak: [332, 30, 62, 180] },
      { key: 'auto', naam: ['De auto', 'The car'], vraag: ['Hoe weet een airbag binnen een oogwenk dat het misgaat?', 'How does an airbag know within the blink of an eye that things go wrong?'], les: 'app-gordel-en-airbag', vak: [150, 202, 104, 50] },
      { key: 'fiets', naam: ['De elektrische fiets', 'The electric bike'], vraag: ['Hoe voelt een fiets dat jij trapt, en helpt hij dan mee?', 'How does a bike feel you pedalling, and then help along?'], les: 'app-de-elektrische-fiets-en-auto', vak: [282, 210, 90, 50] },
      { key: 'trein', naam: ['De trein', 'The train'], vraag: ['Hoe komt een trein aan stroom terwijl hij rijdt?', 'How does a train get its power while it is moving?'], les: 'app-stroom-van-de-bovenleiding', vak: [6, 248, 190, 52] },
    ],
  },
  {
    key: 'werk', titel: ['Op het werk', 'At work'], sub: ['Wat er op je bureau staat, en wat er achter de deur draait', 'What is on your desk, and what runs behind the door'],
    dingen: [
      { key: 'deur', naam: ['De deur met pasje', 'The door with a badge'], vraag: ['Hoe weet een systeem wie je bent, en wat je mag?', 'How does a system know who you are, and what you may do?'], les: 'bev-wie-ben-je-wat-mag-je', vak: [6, 60, 76, 152] },
      { key: 'grafiek', naam: ['De grafiek', 'The graph'], vraag: ['Hoe zie je dat een grafiek je op het verkeerde been zet?', 'How do you spot a graph that is misleading you?'], les: 'wis-misleidende-grafieken', vak: [88, 30, 98, 70] },
      { key: 'vergadering', naam: ['De vergadering', 'The meeting'], vraag: ['Mag een AI meeluisteren en het verslag maken?', 'May an AI listen in and write the minutes?'], les: 'ai-werk-vergaderen-met-ai', vak: [198, 30, 104, 68] },
      { key: 'laptop', naam: ['Het inlogscherm', 'The login screen'], vraag: ['Hoe log je één keer in en kom je toch overal bij?', 'How can you log in once and still get in everywhere?'], les: 'bev-een-keer-inloggen-voor-alles', vak: [88, 116, 78, 60] },
      { key: 'bericht', naam: ['Het vreemde bericht', 'The odd message'], vraag: ['Waaraan herken je een bericht van een oplichter?', 'How do you recognise a message from a scammer?'], les: 'verhaal-beveiliging-drie-vragen', vak: [170, 116, 50, 60] },
      { key: 'chatbot', naam: ['De chatbot', 'The chatbot'], vraag: ['Welke taken geef je wel aan AI, en welke niet?', 'Which tasks do you give to AI, and which not?'], les: 'ai-werk-taken-kiezen', vak: [224, 104, 84, 72] },
      { key: 'server', naam: ['De serverkast', 'The server rack'], vraag: ['Wat staat er in zo’n kast vol lampjes?', 'What is inside a rack full of lights?'], les: 'net-wat-er-in-een-datacenter-staat', vak: [320, 60, 72, 152] },
      { key: 'printer', naam: ['De printer', 'The printer'], vraag: ['Hoe zet een laserprinter poeder precies op de letters?', 'How does a laser printer put powder exactly on the letters?'], les: 'app-de-laserprinter', vak: [20, 222, 98, 70] },
      { key: 'robotarm', naam: ['De robotarm', 'The robot arm'], vraag: ['Wanneer is een machine een robot?', 'When is a machine a robot?'], les: 'verhaal-robots-wat-is-een-robot', vak: [284, 214, 104, 80] },
    ],
  },
  {
    key: 'ruimte', titel: ['In de ruimte', 'In space'], sub: ['Van een raket op de grond tot een ster ver weg', 'From a rocket on the ground to a star far away'],
    dingen: [
      { key: 'zon', naam: ['De zon', 'The Sun'], vraag: ['Wat merkt de aarde van een storm op de zon?', 'What does the Earth notice of a storm on the Sun?'], les: 'ruimte-zonnestormen', vak: [0, 0, 84, 80] },
      { key: 'ster', naam: ['Een ster ver weg', 'A distant star'], vraag: ['Hoe weet je waar een ster van gemaakt is, zonder erheen te gaan?', 'How do you know what a star is made of without going there?'], les: 'ruimte-wat-sterlicht-vertelt', vak: [214, 6, 56, 54] },
      { key: 'satelliet', naam: ['De satelliet', 'The satellite'], vraag: ['Wat doen al die satellieten boven je hoofd?', 'What do all those satellites above your head do?'], les: 'ruimte-wat-satellieten-doen', vak: [96, 34, 100, 54] },
      { key: 'maan', naam: ['De Maan', 'The Moon'], vraag: ['Waarom willen mensen terug naar juist de koudste plek van de Maan?', 'Why do people want to go back to the very coldest place on the Moon?'], les: 'ruimte-ijs-op-de-maan', vak: [306, 26, 82, 82] },
      { key: 'telescoop', naam: ['De ruimtetelescoop', 'The space telescope'], vraag: ['Waarom hang je een telescoop boven de lucht?', 'Why put a telescope above the air?'], les: 'ruimte-telescopen-boven-de-lucht', vak: [92, 106, 92, 56] },
      { key: 'station', naam: ['Het ruimtestation', 'The space station'], vraag: ['Hoe adem, drink en slaap je waar geen lucht is?', 'How do you breathe, drink and sleep where there is no air?'], les: 'ruimte-leven-in-het-ruimtestation', vak: [198, 86, 104, 60] },
      { key: 'mars', naam: ['Mars', 'Mars'], vraag: ['Hoe land je op een planeet met bijna geen lucht?', 'How do you land on a planet with almost no air?'], les: 'ruimte-landen-op-mars', vak: [328, 142, 64, 64] },
      { key: 'puin', naam: ['Ruimtepuin', 'Space debris'], vraag: ['Hoe gevaarlijk is een losse schroef in de ruimte?', 'How dangerous is a loose screw in space?'], les: 'ruimte-ruimtepuin', vak: [216, 160, 96, 52] },
      { key: 'raket', naam: ['De raket', 'The rocket'], vraag: ['Waar zet een raket zich tegen af als er niets is?', 'What does a rocket push against when there is nothing there?'], les: 'ruimte-hoe-een-raket-omhoog-komt', vak: [14, 100, 60, 150] },
      { key: 'poollicht', naam: ['Het poollicht', 'The northern lights'], vraag: ['Waarom kleurt de lucht soms groen boven de pool?', 'Why does the sky sometimes turn green above the pole?'], les: 'ruimte-poollicht', vak: [118, 200, 94, 54] },
    ],
  },
];
