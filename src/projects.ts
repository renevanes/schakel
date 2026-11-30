import { tasks } from './field-tasks';
import { projects } from './project-routes';
import { t } from './i18n';
import { C, lessonGuide, partRow, save, store, view } from './shared';
import { conceptFigure, conceptImage, enableConceptZoom } from './concepts';
import './landing.css';

export function renderProjects(): void {
  const project = projects.find(p => location.hash === '#project-' + p.key);
  if (!project) {
    view.innerHTML = '<section class="stack"><a href="#start">' + t('Naar de startpagina') + '</a><h1>' + t('Kies je bouwproject') + '</h1><p>' + t('Kies wat je wilt maken. Bekijk eerst de lessen, de bouwtijd en de spullen voor je werktafel.') + '</p><ul class="concept-grid">' +
      projects.map(p => '<li><a href="#project-' + p.key + '"><span class="project-picture">' + conceptImage(p.key) + '</span><span><b>' + p.title + '</b><small>' + p.goal + '</small></span></a></li>').join('') + '</ul></section>';
    return;
  }
  const lessons = project.lessons.map(slug => C.lessons.find(l => l.slug === slug)!);
  const next = lessons.find(l => !store.done[l.slug]) ?? lessons[0];
  const parts = new Map<string,number>();
  for (const lesson of lessons) for (const [id,n] of lesson.parts) parts.set(id,Math.max(n,parts.get(id) ?? 0));
  const minutes = [0,1].map(i => lessons.reduce((sum,l) => sum + l.estimate[i],0));
  view.innerHTML = '<section class="stack"><a href="#projecten">' + t('Alle bouwprojecten') + '</a><h1>' + project.title + '</h1><p class="lead">' + project.goal + '</p><p>' + project.before + '</p><p class="note">' + lessons.length + t(' lessen') + ' · ' + minutes.join('–') + t(' min') + ' · ' + t('Verdeeld over meerdere bouwmomenten') + '</p><div><a class="btn primary" href="#les-' + next.id + '">' + next.title + ' →</a></div></section>' +
    '<nav class="row"><a class="btn" href="#werktafel-' + project.key + '-1">' + t('Mijn bord is klaar: start de proeven') + '</a></nav>' + conceptFigure(project.key) + '<section class="stack"><h2>' + t('Jouw bouwroute') + '</h2><ol class="path">' + lessons.map((l,i) => '<li><a href="#les-' + l.id + '"><span class="n">' + (store.done[l.slug] ? '✓' : i+1) + '</span><span><b>' + l.title + '</b><small>' + lessonGuide(l) + ' · ' + (l.steps.length && !l.tour ? t('Bouwen') : t('Op je scherm')) + '</small></span></a></li>').join('') + '</ol></section>' +
    '<details class="card"><summary>' + t('Spullen voor dit project') + '</summary><p>' + t('Je gebruikt de onderdelen opnieuw van les tot les. Hier staat hoeveel je tegelijk nodig hebt.') + '</p><ul class="need">' + [...parts].map(([id,n]) => partRow(id,n)).join('') + '</ul><button class="btn" id="project-order">' + t('Voeg project toe aan mijn bestellijst') + '</button></details>' +
    '<section class="card stack"><h2>' + t('Proeven op je eigen bord') + '</h2><p>' + t('Begin bij de eerste proef als je net klaar bent met bouwen. Kies een proef hieronder om iets opnieuw te onderzoeken.') + '</p><ol class="path">' + tasks[project.key].map((task,i) => '<li><a href="#werktafel-'+project.key+'-'+(i+1)+'"><span class="n">'+(i+1)+'</span><b>'+task.title+'</b></a></li>').join('') + '</ol></section>' +
    '<section class="card stack"><h2>' + t('Ontdek het zelf') + '</h2><p>' + project.challenge + '</p></section>';
  enableConceptZoom(view);
  document.getElementById('project-order')!.onclick = () => {
    store.order = [...new Set([...store.order,...lessons.filter(l => l.parts.length).map(l => l.slug)])];
    save();
    location.hash = 'bestellen';
  };
}
