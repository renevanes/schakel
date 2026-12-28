import { describe,it,expect } from 'vitest';
import { emptyLog,mergeLog,rewardStats,streaks } from '../src/reward-core.ts';
import { encode,decode } from '../src/transfer.ts';
import { nl } from '../src/content/nl.ts';
describe('bouwpas',()=>{
  it('houdt de reeks tot de volgende avond vast en bewaart het record na een pauze',()=>{
    expect(streaks([8,7,9,9],10)).toEqual({current:3,best:3});
    expect(streaks([7,8,9,12],12)).toEqual({current:1,best:3});
  });
  it('neemt bestaande lessen mee en telt dezelfde bouwproef of oefendag één keer',()=>{
    const log={days:[10],rounds:[10],builds:['je-eerste-lampje'],recovered:true};
    const merged=mergeLog(log,log);
    expect(rewardStats(2,merged,10).points).toBe(40);
    expect(decode(encode({done:[],order:[],have:[],builder:log}),nl)?.builder).toEqual(log);
    expect(rewardStats(2,emptyLog(),10).progress.bench).toBe(0);
  });
});
