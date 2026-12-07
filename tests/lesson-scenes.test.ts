import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { lessonScene, sceneKeys, sceneReading } from '../src/lesson-scenes';
import { stepPicture } from '../src/course-pictures';
import { course } from '../src/content/course';
import { t } from '../src/i18n';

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
  it('laat de traplamp door beide schakelaars veranderen zonder dat wandelen de lamp bedient',()=>{
    const l=get('de-traplamp');
    for (const A of [false,true]) for(const B of [false,true]){
      const out=l.logic({A,B});
      expect(lessonScene(l,{A,B},out)).toContain(A!==B?'stairs active':'stairs"');
      const walk=lessonScene(l,{A,B},out,'up',true);
      expect(walk).toContain('scene-walker up walking');
      expect(walk).toContain('stair-wall-glow');
      expect(walk).toContain('data-in="A"><span>'+t('Schakelaar beneden')+'</span><b class="stair-state">'+(A?t('1 = aan'):t('0 = uit')));
      expect(lessonScene(l,{A,B},out,'up',false,false)).not.toContain('data-in=');
    }
  });
  it('toont het werkelijke geheugen en resultaat en geen opnieuw berekende gok',()=>{
    expect(sceneReading('het-getal-dat-blijft-staan',{A1:true,A4:true},{Q1:1,Q3:1})).toMatchObject({input:9,output:5});
    expect(sceneReading('de-teller',{tick:true},{Q4:1,Q1:1})).toMatchObject({output:9});
    expect(sceneReading('de-rekenmachine',{A4:true,B4:true},{C4:1})).toMatchObject({output:16});
    expect(sceneReading('eerste-programma',{},{A0:1,A1:1,D1:1})).toMatchObject({input:3,output:2});
  });
  it('geeft alle acht hoofdstukken elk drie beelden met een tekstalternatief',()=>{
    for(const ch of course) for(let i=0;i<3;i++) expect(stepPicture(ch.key,i)).toContain('<figcaption>');
  });
});
