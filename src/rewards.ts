import { C, save, store } from './shared';
import { localDay } from './practice-core';
import { emptyLog, rewardStats } from './reward-core';
import { lang, t } from './i18n';
import { earnedIds, lessonBadges, pathStamps, STAMP_ICONS, STAMP_NAMES, type Badge } from './stempels';
import { PATHS, pathProgress } from './paths';

const badges = [
  {id:'start',icon:'🌱',title:t('Eerste stap'),goal:t('Rond je eerste les af.'),target:1},
  {id:'round',icon:'🎯',title:t('Scherp gezien'),goal:t('Maak een oefenronde af.'),target:1},
  {id:'bench',icon:'💡',title:t('Het werkt!'),goal:t('Bouw een schakeling en bevestig bij de test dat ze werkt.'),target:1},
  {id:'recover',icon:'🔎',title:t('Doorzetter'),goal:t('Beantwoord een gemiste vraag goed bij de herkansing.'),target:1},
  {id:'rhythm',icon:'🔥',title:t('Drie op rij'),goal:t('Leer op drie opeenvolgende dagen.'),target:3},
  {id:'workshop',icon:'🛠️',title:t('Werkbankbouwer'),goal:t('Test drie verschillende werkende schakelingen op je prikbord.'),target:3},
] as const;

function snapshot(){
  return rewardStats(C.lessons.filter(l=>store.done[l.slug]).length,store.builder??emptyLog(),localDay());
}

export function earn(event:'lesson'|'build'|'round', slug:string, recovered=false):string {
  const before=snapshot(), had=earnedIds(lessonBadges(C,store)), log=store.builder??=emptyLog(), day=localDay();
  if (!log.days.includes(day)) log.days.push(day);
  if(event==='lesson') store.done[slug]=true;
  if(event==='build'&&!log.builds.includes(slug)) log.builds.push(slug);
  if(event==='round'){
    if(!log.rounds.includes(day))log.rounds.push(day);
    if(recovered)log.recovered=true;
  }
  save();
  const after=snapshot(), points=after.points-before.points;
  const earned:{icon:string;title:string}[]=[...badges.filter(b=>before.progress[b.id]<b.target && after.progress[b.id]>=b.target),...lessonBadges(C,store).filter(b=>b.n>=b.target&&!had.has(b.id))];
  if(!points&&!earned.length)return '';
  return '<aside class="award-note" role="status">'+
    (points?'<strong>+'+points+' '+t('bouwpunten')+'</strong>':'')+
    earned.map(b=>'<span><span aria-hidden="true">'+b.icon+'</span> '+t('Badge verdiend')+' · <b>'+b.title+'</b></span>').join('')+'</aside>';
}

export function rewardPanel(collection=false):string {
  const stats=snapshot(), log=store.builder??emptyLog(), today=localDay();
  const extra=lessonBadges(C,store), extraEarned=extra.filter(b=>b.n>=b.target).length;
  const earned=badges.filter(b=>stats.progress[b.id]>=b.target), total=badges.length+extra.length, have=earned.length+extraEarned;
  const next=badges.find(b=>stats.progress[b.id]<b.target);
  const fmt=new Intl.DateTimeFormat(lang,{weekday:'short',timeZone:'UTC'});
  const dates=Array.from({length:7},(_,i)=>{
    const day=today-6+i,active=log.days.includes(day);
    return '<li'+(i===6?' aria-current="date"':'')+'><span>'+fmt.format(new Date(day*86400000))+'</span><b aria-label="'+(active?t('Geleerd'):t('Geen activiteit'))+'">'+(active?'✓':'·')+'</b></li>';
  }).join('');
  return '<section class="card stack builder"><h2>'+t('Mijn bouwpas')+'</h2><p class="builder-stats"><strong>'+stats.points+' '+t('bouwpunten')+'</strong><span>🔥 '+stats.streak.current+' '+(stats.streak.current===1?t('dag op rij'):t('dagen op rij'))+'</span></p><ol class="builder-week">'+dates+'</ol>'+
    '<p class="note">'+t('Een les afronden, een werkend bord testen of een oefenronde afmaken telt als leerdag.')+'</p>'+
    (collection?stampsTable()+'<h3>'+t('Mijn badges')+' · '+have+'/'+total+'</h3><ul class="badge-grid">'+badges.map(b=>{
      const n=Math.min(stats.progress[b.id],b.target);
      return '<li class="'+(n===b.target?'earned':'')+'"><span class="medal" aria-hidden="true">'+b.icon+'</span><div><b>'+b.title+'</b><small>'+b.goal+'</small><small>'+(n===b.target?t('Verdiend'):n+' / '+b.target)+'</small></div></li>';
    }).join('')+extra.filter(b=>b.group!=='stempel').map(badgeItem).join('')+'</ul><p class="note">'+t('Een nieuwe les geeft 10 punten, een nieuw werkend bord 15 en de eerste oefenronde van de dag 5.')+' '+t('Langste reeks')+' · '+stats.streak.best+'</p>':
    (next?'<p>'+t('Volgende badge')+' · <b>'+next.title+'</b><br>'+next.goal+'</p>':'')+'<a href="#voortgang">'+t('Mijn badges')+' ('+have+'/'+total+')</a>')+'</section>';
}

/** Een badge uit de lessen. Een geheime badge laat pas zien wat hij is als je hem hebt. */
function badgeItem(b:Badge):string{
  const ok=b.n>=b.target, secret=b.hidden&&!ok;
  return '<li class="'+(ok?'earned':'')+'"><span class="medal" aria-hidden="true">'+(secret?'❔':b.icon)+'</span><div><b>'+(secret?t('Geheime badge'):b.title)+'</b><small>'+(secret?t('Ontdek zelf hoe je deze verdient.'):b.goal)+'</small><small>'+(ok?t('Verdiend'):secret?'':Math.min(b.n,b.target)+' / '+b.target)+'</small></div></li>';
}

/** Je stempels per pad, met wat je nog moet doen voor de volgende. */
export function stampsTable():string{
  return '<h3>'+t('Mijn stempels')+'</h3><ul class="stamp-list">'+PATHS.filter(p=>pathProgress(C,store,p).total).map(p=>{
    const r=pathStamps(C,store,p);
    return '<li class="pad-'+p.key+'"><span class="stamp-row" aria-hidden="true">'+[1,2,3].map(k=>'<i class="'+(r.stamps>=k?'on':'')+'">'+STAMP_ICONS[k]+'</i>').join('')+'</span><span><b>'+p.title+'</b> · '+STAMP_NAMES()[r.stamps]+(r.todo?'<small>'+r.todo+'</small>':'<small>'+t('Alle drie de stempels gehaald.')+'</small>')+'</span></li>';
  }).join('')+'</ul><p class="note">'+t('Op weg: een derde van de lessen klaar. Alle lessen klaar: elke les van het pad af. Echt gebouwd: alles af en de helft met echte onderdelen gebouwd.')+'</p>';
}
