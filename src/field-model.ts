import type { Lesson } from './content/types';
import type { Leds, State } from './core';

export function expectedLights(project:string, index:number, lesson:Lesson): Leds {
  let inputs:State = {};
  if (project === 'computer') {
    let output:Leds = {};
    for(let press=0;press<(index === 3 ? 5 : index+1);press++) {
      output = lesson.logic({K:true},output,{K:false});
      output = lesson.logic({K:false},output,{K:true});
    }
    return output;
  }
  if(project === 'seinlamp') inputs = {S:[true,false,true,false][index]};
  if(project === 'nachtlampje') inputs = {N:[false,true,true,false][index]};
  if(project === 'alarm') inputs = {A:index===1 || index===3,B:index>=2};
  if(project === 'deurbel') inputs = {A:index===1 || index===3,B:index>=2};
  if(project === 'slot') inputs = {A:index===1 || index===3,B:index>=2};
  if(project === 'traplamp') inputs = {A:index===1 || index===3,B:index>=2};
  if(project === 'rekenen') {
    const [a,b] = [[1,0],[1,1],[5,6],[15,1]][index];
    for(let bit=0;bit<4;bit++) {
      inputs['A'+(bit+1)] = Boolean(a & (1<<bit));
      inputs['B'+(bit+1)] = Boolean(b & (1<<bit));
    }
  }
  return lesson.logic(inputs,{},{});
}
