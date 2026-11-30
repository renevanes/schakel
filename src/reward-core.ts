export interface BuilderLog {
  days: number[];
  rounds: number[];
  builds: string[];
  recovered: boolean;
}

export const emptyLog = (): BuilderLog => ({ days: [], rounds: [], builds: [], recovered: false });

export function mergeLog(a: BuilderLog, b: BuilderLog): BuilderLog {
  return {
    days: [...new Set([...a.days, ...b.days])].sort((x,y)=>x-y),
    rounds: [...new Set([...a.rounds, ...b.rounds])].sort((x,y)=>x-y),
    builds: [...new Set([...a.builds, ...b.builds])],
    recovered: a.recovered || b.recovered,
  };
}

export function streaks(days: number[], today: number) {
  const sorted = [...new Set(days.filter(d=>d<=today))].sort((a,b)=>a-b);
  let length=0, best=0, previous=-Infinity;
  for (const day of sorted) {
    length = previous+1===day ? length+1 : 1;
    best=Math.max(best,length);
    previous=day;
  }
  return {current:previous>=today-1 ? length : 0,best};
}

export function rewardStats(done: number, log: BuilderLog, today: number) {
  const streak=streaks(log.days,today);
  return {streak, points:done*10+log.builds.length*15+log.rounds.length*5,
    progress: {start:done, round:log.rounds.length, bench:log.builds.length,
      recover:Number(log.recovered), rhythm:streak.best, workshop:log.builds.length}};
}
