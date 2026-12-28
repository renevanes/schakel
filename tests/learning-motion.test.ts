import { describe, expect, it, vi } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { type State, type Leds } from '../src/core.ts';
import { highlightMotion, motionSnapshot } from '../src/learning-motion.ts';
import { lessonScene, sceneKind, sceneReading } from '../src/lesson-scenes.ts';
import { sceneExamples } from '../src/scene-examples.ts';

const lesson = (slug: string) => nl.lessons.find(l => l.slug === slug)!;
const run = (slug: string) => {
  const l = lesson(slug);
  let prev: State = {}, leds: Leds = l.logic({});
  return sceneExamples[slug].map(state => {
    leds = l.logic(state,leds,prev); prev = state;
    return leds;
  });
};

describe('bewegende lesvoorbeelden', () => {
  it('gebruikt voor elk script uitsluitend echte ingangen en een bestaand lesbeeld', () => {
    for (const [slug, frames] of Object.entries(sceneExamples)) {
      expect(sceneKind(slug),slug).toBeTruthy();
      const names = new Set(lesson(slug).inputs.map(i => i.id));
      for (const st of frames) for (const key of Object.keys(st)) expect(names.has(key),slug+':'+key).toBe(true);
      expect(run(slug),slug).toHaveLength(frames.length);
    }
  });
  it('maakt het eerst donker, waarbij de sensor de lamp laat branden zonder knop', () => {
    const slug = 'het-nachtlampje', l = lesson(slug), out = run(slug);
    expect(out.map(s => Number(!!s.D1))).toEqual([0,1,0]);
    const image = lessonScene(l, {N:true}, out[1]);
    expect(image).toContain('data-motion="weather" data-motion-value="1"');
    expect(image).toContain('night-sun');
    expect(image).toContain('night-sensor');
    expect(image).toContain('night-beam');
  });
  it('toont het echte geheugenresultaat tijdens het tellen, niet een animatiegetal', () => {
    const slug = 'de-telmachine', out = run(slug);
    expect(out.map(s => sceneReading(slug,{},s)?.output)).toEqual([0,0,0,5,5,10,10,10,5,5]);
  });
  it('laat een schermpje met een ongeldige invoer echt leeg', () => {
    const slug='cijfers-op-een-schermpje', l=lesson(slug), out=run(slug);
    expect(Object.values(out.at(-1)!)).toEqual(Array(7).fill(0));
    expect(lessonScene(l,{A4:true,A3:true},out.at(-1)!)).not.toContain('display-segment lit');
  });
  it('markeert alleen bestaande elementen met een gewijzigde waarde', () => {
    const node=(key: string,value: string)=>({dataset:{motion:key,motionValue:value},setAttribute:vi.fn()});
    const old=[node('a','1'),node('b','1')];
    const current=[node('a','0'),node('b','1'),node('c','1')];
    const root = (nodes: ReturnType<typeof node>[]) => ({querySelectorAll:() => nodes} as unknown as ParentNode);
    highlightMotion(root(current),motionSnapshot(root(old)));
    expect(current.map(el => el.setAttribute.mock.calls.length)).toEqual([1,0,0]);
  });
});

it('gebruikt bij de straatlamp ook in de bediening, voorspelling en uitslag de situatie buiten', () => {
  const nlLesson = lesson('het-nachtlampje');
  expect(nlLesson.inputs.find(i => i.id === 'N')?.label).toBe('Buiten is het');
  expect(nlLesson.tryText).toMatch(/zon.+straatlamp.+prikbord.+sensor/);
  expect(nlLesson.predict.q).toMatch(/zon.+sensor.+straatlamp/);
  expect(nlLesson.say({N:true}, {D1:1})).toMatch(/donker buiten.+straatlamp.+aan/);
  const english = en.lessons.find(l => l.slug === nlLesson.slug)!;
  expect(english.inputs.find(i => i.id === 'N')?.label).toBe('Outside it is');
  expect(english.tryText).toMatch(/sun.+street lamp.+breadboard.+sensor/);
  expect(nlLesson.steps.at(-1)?.text).toContain('je hand boven de sensor');
});
