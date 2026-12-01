import { describe, expect, it, vi } from 'vitest';
import { expectedLights } from '../src/field-model';
import { tasks } from '../src/field-tasks';
import { projects } from '../src/project-routes';
import { nl } from '../src/content/nl';
vi.mock('../src/i18n',()=>({t:(v:string)=>v}));
describe('werktafelproeven',()=>{
  for(const project of projects) {
    const lesson = nl.lessons.find(l => l.slug === project.lessons.at(-1))!;
    it.each([0,1,2,3])(project.key+' proef %i',i=>{
      const task = tasks[project.key][i];
      expect(task.action.length).toBeGreaterThan(30);
      const lights = expectedLights(project.key,i,lesson);
      if(project.key==='seinlamp') expect(lights.D1).toBe([1,0,1,0][i]);
      if(project.key==='nachtlampje') expect(lights.D1).toBe([0,1,1,0][i]);
      if(project.key==='alarm') expect(lights.D1).toBe([1,1,1,0][i]);
      if(project.key==='deurbel') expect(lights.D1).toBe([0,1,1,1][i]);
      if(project.key==='slot') expect(lights.D1).toBe([0,0,0,1][i]);
      if(project.key==='traplamp') expect(lights.D1).toBe([0,1,1,0][i]);
      if(project.key==='rekenen') expect(lights.S1+2*lights.S2+4*lights.S3+8*lights.S4+16*lights.C4).toBe([1,2,11,16][i]);
      if(project.key==='computer') {
        expect(lights['P'+(i+1)]).toBe(1);
        expect(lights.A0+2*lights.A1).toBe([2,3,3,3][i]);
        expect(lights.D0+2*lights.D1).toBe([0,0,3,3][i]);
      }
    });
  }
});
