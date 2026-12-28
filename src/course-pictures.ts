/** Compacte, inhoudelijke illustraties bij uitleg die tot nu toe alleen tekst was. */
import { courseSymbol } from './course-demo.ts';
import { t } from './i18n.ts';
import { icon } from './icons.ts';

type Picture = readonly [description: string, ...cells: string[]];
const circuits = (closed: boolean) => '<svg viewBox="0 0 94 49" aria-hidden="true"><path d="M7 25V9h27m20 0h32v9m0 14v10H7V33M2 25h10M4 33h6"/><path d="M34 9l20 '+(closed?'0':'-6')+'"/><circle cx="86" cy="25" r="7" class="'+(closed?'drawing-on':'')+'"/></svg>';
const picture = ([description,...cells]: Picture) =>
  '<figure class="lesson-drawing"><div aria-hidden="true">'+cells.map(cell=>cell==='|'?'<i>→</i>':cell==='plus'?'<i>+</i>':
    cell==='close'||cell==='open'?'<span class="draw-loop">'+circuits(cell==='close')+'</span>':
    cell.startsWith('@')?'<span class="draw-icon">'+icon(cell.slice(1))+'</span>':
    cell.startsWith('#')?'<span class="draw-icon">'+courseSymbol(cell.slice(1))+'</span>':
    '<span class="'+(cell.startsWith('*')?'draw-on':'')+'">'+cell.replace(/^\*/,'')+'</span>').join('')+
  '</div><figcaption>'+description+'</figcaption></figure>';

export function stepPicture(key: string, index: number): string {
  const paths: Record<string, readonly Picture[]> = {
    schakelaar: [
      [t('Een gesloten kring: van batterij naar lampje en terug.'),'close'],
      [t('Is de schakelaar open, dan is het licht uit. Is hij dicht, dan is het licht aan.'),'open','|','close'],
      [t('Uit krijgt het cijfer 0, aan krijgt het cijfer 1.'),'0','*1'],
    ],
    poorten: [
      [t('De kring is open zolang één schakelaar openstaat.'),'*A = 1','B = 0','|','0'],
      [t('Bij EN geven twee enen samen een één.'),'*A = 1','*B = 1','|','*1'],
      [t('Het ene signaal kan een volgende schakelaar bedienen.'),'*1','|','#schakelaar','|','*1'],
    ],
    getallen: [
      [t('In 21 staat de 2 op de plek van de tientallen.'),'*20','plus','1','|','21'],
      [t('Van links naar rechts: acht, vier, twee en één.'),'8','4','2','1'],
      [t('Bij 1011 tellen 8, 2 en 1 mee.'),'*8','4','*2','*1','|','11'],
    ],
    opteller: [
      [t('Na negen komt er een nieuwe kolom bij.'),'9','plus','1','|','10'],
      [t('Binair is 10: één tweetal en nul losse enen.'),'1','plus','1','|','*10'],
      [t('De overdracht gaat naar de kolom links.'),'*← 1','0','|','#opteller'],
    ],
    geheugen: [
      [t('Invoer en geheugen zijn twee verschillende plekken.'),'1','|','#geheugen'],
      [t('Bewaar kopieert de 1 van de invoer naar het geheugen.'),'*1','|','#geheugen','*1'],
      [t('Vier vakjes bewaren samen vier bits.'),'0','*1','0','*1'],
    ],
    klok: [
      [t('De klok levert de tikken.'),'#klok','|','▁▔▁▔▁▔'],
      [t('Bij elke tik gaat het getal één omhoog.'),'0','|','1','|','2','|','3'],
      [t('Het getal wijst aan welke opdracht volgt.'),'*2','|','①','*②','③'],
    ],
    processor: [
      [t('Tellen, rekenen en onthouden werken hier samen.'),'#klok','|','#opteller','|','#geheugen'],
      [t('Twee plus één is drie, en die drie gaat terug in het werkbakje.'),'2','plus','1','|','*3','#geheugen'],
      [t('TONEN brengt het werkgetal naar het scherm.'),'#geheugen','*3','|','▣ 3'],
    ],
    programma: [
      [t('Een programma zet losse opdrachten in een volgorde.'),'①','|','②','|','③','|','④'],
      [t('Eerst erbij en dan tonen: het scherm toont drie.'),'2','|','+1','|','*▣ 3'],
      [t('Eerst tonen en dan erbij: het scherm houdt twee vast.'),'2','|','*▣ 2','|','+1'],
    ],
  };
  const entry=paths[key]?.[index]; return entry?picture(entry):'';
}

export function theoryPicture(slug: string, index: number): string {
  const cases: Record<string, Picture> = {
    'stroom-en-spanning:1':[t('Spanning meet je tussen twee punten.'),'⊕','↔','⊖','V'],
    'stroom-en-spanning:2':[t('Stroom is hoeveel lading er per seconde langs een punt komt.'),'● ● ●','|','│ A'],
    'n-en-p:1':[t('In N-silicium zijn extra vrije elektronen.'),'N','e⁻','e⁻','e⁻'],
    'n-en-p:2':[t('In P-silicium kunnen gaten zich verplaatsen.'),'P','○','|','○'],
    'diode-en-led:1':[t('Een diode laat in dit model stroom door in één richting.'),'⊕','|','▷│','|','⊖'],
    'niet:1':[t('Het kleine rondje betekent: keer de uitkomst om.'),'1','|','▷○','|','0'],
    'binair-tellen:1':[t('Tel alleen de lampjes die aanstaan: 8 + 2 = 10.'),'*8','4','*2','1','|','10'],
    'binair-optellen:1':[t('Schrijf 0 en schuif de 1 door naar links.'),'1','plus','1','|','*10'],
    'aftrekken:2':[t('Eén draadje kiest tussen plus en min.'),'+','−','|','#opteller'],
    'flipflop:1':[t('Zetten en wissen veranderen wat het lampje bewaart.'),'S','|','*1','R','|','0'],
    'register-en-teller:1':[t('Vier vakjes bewaren samen vier bits.'),'0','*1','0','*1'],
    'rekenblok:1':[t('Bij EN vergelijk je de bits per kolom.'),'1100','EN','1010','|','*1000'],
    'de-processor:1':[t('Tellen, rekenen en onthouden werken hier samen.'),'#klok','|','#opteller','|','#geheugen'],
    'de-lichtsensor:0':[t('In het licht remt de sensor weinig. In het donker remt hij veel.'),'@sun','|','*'+t('weinig'),'@moon','|','*'+t('veel')],
    'de-lichtsensor:1':[t('De meeste stroom kiest de makkelijkste weg.'),'⊕','|','#schakelaar','|','⊖'],
    'de-lichtsensor:2':[t('Wordt het donker, dan gaat het deurtje open en brandt het lampje.'),'@moon','|','close'],
    'anders:0':[t('Verschillend geeft 1, hetzelfde geeft 0.'),'0 1','|','*1','1 1','|','0'],
    'anders:1':[t('Zet je één schakelaar om, dan wisselt de lamp altijd.'),'open','|','close'],
    'anders:2':[t('ANDERS geeft het cijfer van de kolom in een opteller.'),'#poorten','|','#opteller'],
    'halve-opteller:1':[t('Schrijf 0 en schuif de 1 door naar links.'),'1','plus','1','|','*10'],
    'halve-opteller:2':[t('Twee poortwachters samen vormen een halve opteller.'),'#poorten','plus','#poorten','|','#opteller'],
    'hele-opteller:0':[t('Drie enen in één kolom: 1 + 1 + 1 = 11.'),'1','plus','1','plus','1','|','*11'],
    'hele-opteller:2':[t('Vier optellers naast elkaar tellen tot 15.'),'#opteller','#opteller','#opteller','#opteller','|','*15'],
    'cijferschermpje:0':[t('Het cijferscherm heeft zeven streepjes in de vorm van een 8.'),'*8'],
    'cijferschermpje:1':[t('De vertaler maakt van lampjestaal een cijfer.'),'0011','|','*3'],
    'cijferschermpje:2':[t('Wekkers en weegschalen gebruiken dezelfde streepjes.'),'*12:30'],
    'tot-255:1':[t('De 1 die over is, is in de tweede opteller zestien waard.'),'15','plus','1','|','*16'],
    'tot-255:2':[t('Wordt de uitkomst te groot, dan begint hij weer bij 0.'),'255','plus','1','|','*0'],
    'kijken-op-de-tik:1':[t('Zonder tik blijft Q hetzelfde.'),'D = 1','|','Q = 0','|','#klok','|','*Q = 1'],
    'kijken-op-de-tik:2':[t('Acht vakjes met dezelfde tik vormen samen een register.'),'#geheugen','× 8','|','*255'],
    'de-accumulator:0':[t('Het geheugen verzamelt en telt er steeds 5 bij.'),'0','|','*5','|','*10','|','*15'],
    'de-accumulator:1':[t('Geheugen plus B gaat terug in het geheugen.'),'#geheugen','plus','B','|','#opteller','|','#geheugen'],
    'de-accumulator:2':[t('Eén druk op = is één keer optellen.'),'=','|','*+B'],
    'keer-is-vaak-optellen:0':[t('Vier keer drie betekent vier keer een 3 erbij tellen.'),'3','plus','3','plus','3','plus','3','|','*12'],
    'keer-is-vaak-optellen:1':[t('De teller telt af, het geheugen telt op.'),'4','|','3','|','2','|','1','|','*0'],
    'keer-is-vaak-optellen:2':[t('Op 0 gaat BEZIG uit: de machine stopt.'),'0','|','#klok','|','*'+t('stop')],
    'delen-is-vaak-aftrekken:0':[t('13 : 4 = 3, rest 1.'),'13','|','9','|','5','|','*1'],
    'delen-is-vaak-aftrekken:1':[t('De teller is het antwoord, het geheugen de rest.'),'*3',t('rest'),'*1'],
    'delen-is-vaak-aftrekken:2':[t('Past B er niet meer in, dan stopt de machine.'),'1 − 4','|','*'+t('stop')],
    'van-bits-naar-cijfers:0':[t('Lampjestaal is lastig te lezen.'),'11001000','|','*200'],
    'van-bits-naar-cijfers:1':[t('Na 9 krijgt de buurman een tik.'),'0 9','|','*1 0'],
    'van-bits-naar-cijfers:2':[t('De vasthouder laat pas het eindgetal zien.'),'#geheugen','|','*200'],
    'een-opdracht-onthouden:0':[t('Met twee bits kun je vier opdrachten maken.'),'00 +','10 −','01 ×','*11 ÷'],
    'een-opdracht-onthouden:1':[t('Het vakje onthoudt welke knop je indrukte.'),'÷','|','#geheugen','|','*11'],
    'laatjes-met-nummers:0':[t('Elk laatje heeft een nummer: het adres.'),'0','1','2','*3','|','*5'],
    'laatjes-met-nummers:1':[t('Schrijven vervangt het oude getal.'),'3: 5','|',t('Schrijf')+' 9','|','*3: 9'],
    'laatjes-met-nummers:2':[t('Er mag maar één blokje tegelijk op de bus praten.'),'#geheugen','|','*bus','|','#poorten'],
    'de-vinger-die-aanwijst:0':[t('De teller wijst de plek aan die aan de beurt is.'),'#klok','|','*3','|','#geheugen'],
    'de-vinger-die-aanwijst:1':[t('Na 15 begint de teller weer bij 0.'),'14','|','15','|','*0'],
    'de-vinger-die-aanwijst:2':[t('De kiezer laat jou of de teller door.'),t('jij'),t('teller'),'|','*'+t('teller'),'|','#geheugen'],
    'opdracht-voor-opdracht:0':[t('Bij Halen gaat de opdracht van het geheugen naar het opdrachtregister.'),'#geheugen','|','*17','|','#processor'],
    'opdracht-voor-opdracht:1':[t('De grote helft zegt wat de computer moet doen, de kleine helft met welke plek.'),'0001','0001','|','*1 · 1'],
    'opdracht-voor-opdracht:2':[t('De computer haalt een opdracht en doet hem, steeds opnieuw.'),'#klok','|',t('halen'),'|',t('doen'),'|','*'+t('halen')],
    'een-getal-als-opdracht:0':[t('20 is opdracht 1 met plek 4.'),'0001','0100','|','*1 · 4'],
    'een-getal-als-opdracht:1':[t('De vertaler maakt één draadje laag.'),'1','|','#poorten','|','*'+t('Laad')],
    'een-getal-als-opdracht:2':[t('Het programma doet eerst Laad en daarna Toon.'),'#geheugen','|','*42','|','▣ 42'],
    'het-rekenhart-van-de-computer:0':[t('Plus telt het getal van een plek op bij het werkgetal.'),'30','plus','12','|','*42'],
    'het-rekenhart-van-de-computer:1':[t('Voor Min draai je de bits om en tel je er 1 bij.'),'#poorten','|','#opteller','|','*18'],
    'het-rekenhart-van-de-computer:2':[t('De kiezer laat de bus of de som door.'),'bus',t('som'),'|','#opteller','|','#geheugen'],
    'herhalen-en-beslissen:0':[t('Spring je terug, dan maak je een lus.'),'1','|','2','|','3','|','*1'],
    'herhalen-en-beslissen:1':[t('Het vlaggetje beslist.'),'2 − 1','|','*'+t('spring'),'0 − 1','|','*'+t('stop')],
    'herhalen-en-beslissen:2':[t('Bewaar zet het werkgetal terug.'),'#geheugen','|','*6','|','#geheugen'],
    'keer-zonder-keer:0':[t('De tikker geeft de maat.'),'#klok','|',t('halen'),'|',t('doen')],
    'keer-zonder-keer:1':[t('De computer telt zeven keer 6 erbij.'),'6','|','12','|','18','|','*42'],
    'keer-zonder-keer:2':[t('Met acht opdrachten kun je eindeloos veel programma’s maken.'),'#processor','|','*'+t('software')],
    'een-opdracht-onthouden:2':[t('Een klok, een rekenhart en een geheugen vormen samen een computer in het klein.'),'#klok','|','#opteller','|','#geheugen','|','#processor'],
  };
  const entry=cases[slug+':'+index]; return entry?picture(entry):'';
}
