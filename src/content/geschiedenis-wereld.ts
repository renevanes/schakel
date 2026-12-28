import type { Words } from './pc-lessen.ts';
import { ZONDER_DIENSTEN } from '../pakket.ts';
export const WERELD_TIJD: Record<string,{jaar:number;label:Words}> = {
  'geschiedenis-magnetische-trommel': {jaar:1932,label:['magnetische trommel','magnetic drum']},
  'geschiedenis-computer-speelt-muziek': {jaar:1951,label:['computermuziek','computer music']},
  'geschiedenis-rekenen-met-golven': {jaar:1954,label:['parametron','parametron']},
  'geschiedenis-flash-opslag': {jaar:1987,label:['flashopslag','flash storage']},
};
/** Links naar musea en makers. Een pakket (src/pakket.ts) linkt niet naar andere sites. */
export const WERELD_BRONNEN: Record<string,{href:string;title:string}[]> = ZONDER_DIENSTEN ? {} : {
  'geschiedenis-magnetische-trommel': [{href:'https://www.computerhistory.org/storageengine/tauschek-patents-magnetic-drum-storage/',title:'Computer History Museum'}],
  'geschiedenis-computer-speelt-muziek': [{href:'https://cis.unimelb.edu.au/about/history/csirac/music',title:'University of Melbourne'},{href:'https://collections.museumsvictoria.com.au/articles/1337',title:'Museums Victoria'}],
  'geschiedenis-rekenen-met-golven': [{href:'https://museum.ipsj.or.jp/en/heritage/parametron.html',title:'Information Processing Society of Japan'},{href:'https://museum.ipsj.or.jp/en/computer/dawn/0016.html',title:'Information Processing Society of Japan · PC-1'}],
  'geschiedenis-flash-opslag': [{href:'https://europe.kioxia.com/content/dam/kioxia/shared/business/memory/mlc-nand/asset/productbrief/KIOXIA_Understanding_ECC_Tech_Brief.pdf',title:'Kioxia · NAND flash'},{href:'https://www.kioxia.com/en-jp/about/about-us.html',title:'Kioxia · History'}],
};
