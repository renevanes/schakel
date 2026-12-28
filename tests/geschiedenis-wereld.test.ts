import { describe, expect, it } from 'vitest';
import { draaiTrommel, flashBegin, flashGelukt, flashStap, golfSom, pulsenPerSeconde, trommelVak } from '../src/geschiedenis-wereld.ts';
import { WERELD_BRONNEN } from '../src/content/geschiedenis-wereld.ts';

describe('internationale geschiedenisproefjes', () => {
  it('leest vakken cyclisch langs de vaste kop', () => {
    let pos = 0;
    expect(trommelVak[pos]).toBe(3);
    for(let i=0;i<3;i++) pos=draaiTrommel(pos);
    expect(trommelVak[pos]).toBe(0);
    for(let i=0;i<3;i++) pos=draaiTrommel(pos);
    expect(trommelVak[pos]).toBe(3);
  });
  it('rekent timing om naar frequentie en telt drie golfbijdragen', () => {
    expect([1,2,4,5].map(pulsenPerSeconde)).toEqual([1000,500,250,200]);
    for(let i=0;i<8;i++){
      const bits=[1,2,4].map(b=>Boolean(i&b));
      expect(golfSom(bits)>0).toBe(bits.filter(Boolean).length>=2);
    }
    for (const a of [false,true]) for (const b of [false,true]) {
      expect(golfSom([a,b,false])>0).toBe(a&&b);
      expect(golfSom([a,b,true])>0).toBe(a||b);
    }
  });
  it('verliest niet vooraf gekopieerde data bij wissen en kan opnieuw beginnen', () => {
    const fout=flashStap(flashStap(flashBegin(),'wis'),'b');
    expect(fout).toEqual({oud:false,a2:false,b:false});
    expect(flashGelukt(fout)).toBe(false);
    expect(flashStap(fout,'reset')).toEqual(flashBegin());
    expect(flashGelukt(flashStap(flashStap(flashStap(flashBegin(),'a'),'b'),'wis'))).toBe(true);
  });
  it('verwijst vanuit elke les naar minstens één instelling', () => {
    for(const slug of ['geschiedenis-magnetische-trommel', 'geschiedenis-computer-speelt-muziek', 'geschiedenis-rekenen-met-golven', 'geschiedenis-flash-opslag']) expect(WERELD_BRONNEN[slug].every(a=>a.href.startsWith('https://')) && WERELD_BRONNEN[slug].length>0).toBe(true);
  });
});
