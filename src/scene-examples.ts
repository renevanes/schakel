import type { State } from './core.ts';

const bits = (prefix: string, n: number, width = 8): State =>
  Object.fromEntries(Array.from({ length: width }, (_, i) => [prefix + (i + 1), !!(n & (1 << i))]));
const op = (a: number, b: number, width = 4, M?: boolean): State => ({...bits('A',a,width), ...bits('B',b,width), ...(M === undefined ? {} : {M})});
const press = (s: State, key: string): State[] => [{...s,[key]:true},{...s}];

/** Elke stap gebruikt de echte lesingangen; er is geen apart berekend of nagemaakt resultaat. */
export const sceneExamples: Readonly<Record<string, readonly State[]>> = {
  'de-seinlamp': [{}, {S:true}, {}, {S:true}, {}],
  'de-onzichtbare-vinger': [{}, {S:true}, {}],
  'het-nachtlampje': [{}, {N:true}, {}],
  'het-alarm': [{A:true,B:true}, {A:true}, {A:true,B:true}, {B:true}],
  'het-geheime-slot': [{}, {A:true}, {A:true,B:true}, {}],
  'het-slot-zonder-chip': [{}, {B:true}, {A:true,B:true}, {}],
  'de-omkeerder': [{}, {S:true}, {}],
  'het-rustlampje': [{}, {A:true}, {B:true}, {A:true,B:true}, {}],
  'de-bel-voor-en-achter': [{}, {A:true}, {B:true}, {A:true,B:true}, {}],
  'de-traplamp-zonder-chip': [{}, {A:true}, {A:true,B:true}, {B:true}, {}],
  'de-traplamp-uit-vier-nen-poorten': [{}, {A:true}, {A:true,B:true}, {B:true}, {}],
  'optellen-zonder-chip': [{}, {A:true}, {A:true,B:true}],
  'het-geheugenvakje-zonder-chip': [{}, {D:true}, ...press({D:true},'S'), {}, ...press({},'S')],
  'een-geheugen-met-twee-plekken': [{}, {D:true}, ...press({D:true},'S'), {A:true}, ...press({A:true},'S'), {}],
  'de-teller': [{}, ...press({},'tick'), ...press({},'tick'), ...press({},'tick')],
  'de-teller-zonder-chip': [{}, ...press({},'S'), ...press({},'S'), ...press({},'S')],
  'op-en-af-tellen-zonder-chip': [{}, ...press({},'S'), ...press({},'S'), {R:true}, ...press({R:true},'S')],
  'de-stappenteller-zonder-chip': [{}, ...press({},'S'), ...press({},'S'), ...press({},'S')],
  'de-kiezer-zonder-chip': [{A:true}, {A:true,S:true}, {B:true,S:true}, {B:true}],
  'de-vertaler-zonder-chip': [{}, {A:true}, {B:true}, {A:true,B:true}],
  'de-toetsenchip-zonder-chip': [{A:true}, {B:true}, {A:true,B:true}, {C:true}],
  'het-cijferblokje-zonder-chip': [{}, {A:true}, {B:true}, {A:true,B:true}],
  'het-poortje-zonder-chip': [{}, {A:true,E:true}, {B:true,F:true}, {A:true}],
  'de-volle-opteller-zonder-chip': [{A:true}, {A:true,B:true}, {A:true,B:true,C:true}, {C:true}],
  'de-tikker-zonder-555': [{}, {tick:true}, {}, {tick:true}],
  'onthouden-zonder-chip': [{}, {A:true}, {}, {B:true}, {}],
  'optellen-met-lampjes': [{}, {A:true}, {A:true,B:true}],
  'drie-ingangen': [{}, {A:true}, {A:true,B:true}, {A:true,B:true,C:true}],
  'twee-kolommen': [{}, {A1:true,A2:true}, {A1:true,A2:true,B1:true}],
  'de-rekenmachine': [{}, op(6,0), op(6,3), op(9,8)],
  'cijfers-op-een-schermpje': [{}, bits('A',1,4), bits('A',7,4), bits('A',12,4)],
  'het-lampje-dat-onthoudt': [{}, ...press({},'A'), ...press({},'B')],
  'het-geheugenvakje': [{}, {D:true}, ...press({D:true},'S'), {}, ...press({},'S')],
  'het-getal-dat-blijft-staan': [{}, bits('A',5,4), ...press(bits('A',5,4),'S'), bits('A',3,4), ...press(bits('A',3,4),'S')],
  'plus-en-min': [{}, op(7,5,4,false), op(7,5,4,true)],
  'rekenen-tot-255': [{}, op(100,0,8,false), op(100,55,8,false), op(100,55,8,true)],
  'de-telmachine': [{W:true}, {}, bits('B',5), ...press(bits('B',5),'E'), ...press(bits('B',5),'E'), {...bits('B',5),M:true}, ...press({...bits('B',5),M:true},'E')],
  'eerste-programma': [{R:true}, {}, ...Array.from({length:4},()=>press({},'K')).flat()],
};
