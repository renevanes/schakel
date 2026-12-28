import { describe, expect, it, vi } from 'vitest';
import { samTip } from '../src/sam.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { lessonScene, SAM_WALK_MS, samStairAction, samWalkElapsed, sceneKeys, sceneReading } from '../src/lesson-scenes.ts';
import { stepPicture } from '../src/course-pictures.ts';
import { course } from '../src/content/course.ts';
import { t } from '../src/i18n.ts';
import { sceneExamples } from '../src/scene-examples.ts';

const get=(slug:string)=>nl.lessons.find(l=>l.slug===slug)!;
describe('visuele lessen',()=>{
  it('koppelt iedere scène aan een bestaande Nederlandstalige en Engelstalige bouwles',()=>{
    for(const slug of Object.keys(sceneKeys)){
      const l=get(slug);
      expect(l?.steps.length,slug).toBeGreaterThan(0);
      expect(en.lessons.some(e=>e.slug===slug),slug).toBe(true);
      expect(lessonScene(l,{},l.logic({}, {}, {}))).toContain('<svg');
    }
  });
  it('toont beide schakelaarstanden en volgt de werkelijke lampuitgang tijdens het lopen',()=>{
    const l=get('de-traplamp');
    for (const A of [false,true]) for(const B of [false,true]){
      const out=l.logic({A,B});
      expect(lessonScene(l,{A,B},out)).toContain(A!==B?'stairs active':'stairs"');
      const walk=lessonScene(l,{A,B},out,'up',0);
      expect(walk).toContain('scene-walker up walking');
      expect(walk).toContain('stair-wall-glow');
      expect(walk.match(/<button /g)).toHaveLength(2);
      expect(walk.match(/aria-disabled="true"/g)).toHaveLength(2);
      expect(walk).toContain('data-in="A"><span>'+t('Schakelaar beneden')+'</span><b class="stair-state">'+(A?t('1 = aan'):t('0 = uit')));
      expect(lessonScene(l,{A,B},out,'up',false,false)).not.toContain('data-in=');
    }
  });
  it('toont het werkelijke geheugen en resultaat en geen opnieuw berekende gok',()=>{
    expect(sceneReading('het-getal-dat-blijft-staan',{A1:true,A4:true},{Q1:1,Q3:1})).toMatchObject({input:9,output:5});
    expect(sceneReading('de-teller',{tick:true},{Q4:1,Q1:1})).toMatchObject({output:9});
    expect(sceneReading('de-rekenmachine',{A4:true,B4:true},{C4:1})).toMatchObject({output:16});
    expect(sceneReading('eerste-programma',{},{A0:1,A1:1,D1:1})).toMatchObject({input:3,output:2});
    expect(sceneReading('de-teller-zonder-chip',{S:true},{D1:1,D2:1})).toMatchObject({input:1,output:3});
    expect(sceneReading('de-volle-opteller-zonder-chip',{A:true,B:true,C:true},{D1:1,D2:1})).toMatchObject({output:3});
    expect(sceneReading('een-geheugen-met-twee-plekken',{A:true},{D1:1,D2:0,D3:0})).toMatchObject({output:0});
  });
  it('geeft alle acht hoofdstukken elk drie beelden met een tekstalternatief',()=>{
    for(const ch of course) for(let i=0;i<3;i++) expect(stepPicture(ch.key,i)).toContain('<figcaption>');
  });
});

describe('Sam op de trap en in de leshulp',()=>{
  it('gebruikt passende tips bij de les, ook met een teruglink',()=>{
    expect(samTip('#les-9?terug=cursus-poorten-begrijpen-opdracht').links[0][0]).toBe('#les-9');
    const lesson = (key: string) => '#les-' + course.find(ch => ch.key === key)!.practice.lesson;
    expect(samTip('#les-20').links[0][0]).toBe(lesson('programma'));
    expect(samTip('#les-'+get('de-tikker').id).links[0][0]).toBe(lesson('klok'));
    expect(samTip('#les-'+get('het-geheugenvakje').id).links[0][0]).toBe(lesson('geheugen'));
    expect(JSON.stringify(samTip('#start').links)).not.toContain('cursus-');
  });
  it('geeft de trapanimatie een nieuwe offset zonder van bestemming te wisselen',()=>{
    const l=get('de-traplamp'), ms=samWalkElapsed(100,480);
    expect(ms).toBe(380);
    expect(samWalkElapsed(100,100)).toBe(0);
    expect(samWalkElapsed(100,100+SAM_WALK_MS)).toBe(false);
    expect(samWalkElapsed(undefined,100)).toBe(false);
    expect(lessonScene(l,{A:true},{D1:1},'up',ms)).toContain('--sam-delay:-380ms');
    expect(lessonScene(l,{},{} ,'down',ms)).toContain('data-sam-walker-art transform="scale(-1 1)"');
  });
});

it('laat Sam pas bij zijn handbeweging schakelen en niet tweemaal bij snel tikken', () => {
  vi.useFakeTimers();
  vi.stubGlobal('document', { activeElement: null });
  const switchButton = { getClientRects: () => [1] };
  const host = { isConnected: true, querySelector: () => switchButton } as unknown as HTMLElement;
  const flip = vi.fn<(key: 'A' | 'B') => void>();
  const draw = vi.fn();
  const sam = samStairAction(host, draw, flip);
  try {
    sam.start('B');
    sam.start('A');
    vi.advanceTimersByTime(SAM_WALK_MS);
    expect(sam.gesture).toBe('reach');
    expect(flip).not.toHaveBeenCalled();
    vi.advanceTimersByTime(330);
    expect(sam.gesture).toBe('clicked');
    expect(flip.mock.calls).toEqual([['B']]);
    vi.advanceTimersByTime(360);
    expect(sam.arrived).toBe(true);
    sam.start('B');
    expect(sam.walk).toBe(false);
    expect(sam.gesture).toBe('reach');
    vi.runAllTimers();
    expect(flip.mock.calls).toEqual([['B'], ['B']]);
    sam.start('A');
    vi.runAllTimers();
    expect(flip.mock.calls).toEqual([['B'], ['B'], ['A']]);
    sam.start('B');
    sam.cancel();
    vi.runAllTimers();
    expect(sam.floor).toBe('down');
    expect(flip).toHaveBeenCalledTimes(3);
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});

describe('plaatje past bij de les', () => {
  it('laat elke knop of schakelaar van de les iets veranderen in het plaatje', () => {
    const fout: string[] = [];
    // Deze rekenmachines tellen met wat er al in het geheugen stond; één stand los zegt daar niets over.
    const METGEHEUGEN = ['de-telmachine', 'keer-met-de-tikker'];
    for (const slug of Object.keys(sceneKeys).filter((x) => !METGEHEUGEN.includes(x))) {
      const l = get(slug);
      const teken = (s: Record<string, boolean>) => lessonScene(l, s, l.logic(s, {}, {}), 'down', false, false).replace(/ data-motion="[^"]*"/g, '');
      // Een knop telt als hij in minstens één stand uit de voorbeelden iets verandert.
      const standen = [{}, ...(sceneExamples[slug] ?? [])] as Record<string, boolean>[];
      for (const inp of l.inputs ?? []) if (!standen.some((st) => teken({ ...st, [inp.id]: !st[inp.id] }) !== teken(st))) fout.push(slug + ': ' + inp.id);
    }
    expect(fout).toEqual([]);
  });
});
