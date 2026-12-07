/** Compacte, inhoudelijke illustraties bij uitleg die tot nu toe alleen tekst was. */
import { courseSymbol } from './course-demo';
import { t } from './i18n';

type Picture = readonly [description: string, ...cells: string[]];
const circuits = (closed: boolean) => '<svg viewBox="0 0 94 49" aria-hidden="true"><path d="M7 25V9h27m20 0h32v9m0 14v10H7V33M2 25h10M4 33h6"/><path d="M34 9l20 '+(closed?'0':'-6')+'"/><circle cx="86" cy="25" r="7" class="'+(closed?'drawing-on':'')+'"/></svg>';
const picture = ([description,...cells]: Picture) =>
  '<figure class="lesson-drawing"><div aria-hidden="true">'+cells.map(cell=>cell==='|'?'<i>→</i>':cell==='plus'?'<i>+</i>':
    cell==='close'||cell==='open'?'<span class="draw-loop">'+circuits(cell==='close')+'</span>':
    cell.startsWith('#')?'<span class="draw-icon">'+courseSymbol(cell.slice(1))+'</span>':
    '<span class="'+(cell.startsWith('*')?'draw-on':'')+'">'+cell.replace(/^\*/,'')+'</span>').join('')+
  '</div><figcaption>'+description+'</figcaption></figure>';

export function stepPicture(key: string, index: number): string {
  const paths: Record<string, readonly Picture[]> = {
    schakelaar: [
      [t('Een gesloten kring: van batterij naar lampje en terug.'),'close'],
      [t('Open: licht uit. Dicht: licht aan.'),'open','|','close'],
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
      [t('Twee plus één: drie gaat terug in het werkbakje.'),'2','plus','1','|','*3','#geheugen'],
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
    'stroom-en-spanning:2':[t('Stroom: hoeveel lading er per seconde langs een punt komt.'),'● ● ●','|','│ A'],
    'n-en-p:1':[t('In N-silicium zijn extra vrije elektronen.'),'N','e⁻','e⁻','e⁻'],
    'n-en-p:2':[t('In P-silicium kunnen gaten zich verplaatsen.'),'P','○','|','○'],
    'diode-en-led:1':[t('Een diode laat in dit model stroom door in één richting.'),'⊕','|','▷│','|','⊖'],
    'niet:1':[t('Het kleine rondje betekent: keer de uitkomst om.'),'1','|','▷○','|','0'],
    'binair-tellen:1':[t('Tel alleen de lampjes die aanstaan: 8 + 2 = 10.'),'*8','4','*2','1','|','10'],
    'binair-optellen:1':[t('Schrijf 0 en schuif de 1 door naar links.'),'1','plus','1','|','*10'],
    'aftrekken:2':[t('Na 1111 begint een teller met vier bits weer bij 0000.'),'1110','|','1111','|','*0000'],
    'flipflop:1':[t('Zetten en wissen veranderen wat het lampje bewaart.'),'S','|','*1','R','|','0'],
    'register-en-teller:1':[t('Vier vakjes bewaren samen vier bits.'),'0','*1','0','*1'],
    'rekenblok:1':[t('Bij EN vergelijk je de bits per kolom.'),'1100','EN','1010','|','*1000'],
    'de-processor:1':[t('Tellen, rekenen en onthouden werken hier samen.'),'#klok','|','#opteller','|','#geheugen'],
  };
  const entry=cases[slug+':'+index]; return entry?picture(entry):'';
}
