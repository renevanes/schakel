import { t } from './i18n';
import { projects } from './project-routes';
import { tasks } from './field-tasks';
import { expectedLights } from './field-model';
import { C, view } from './shared';

export function renderField(): void {
  const [,key,number] = location.hash.slice(1).split('-');
  const project = projects.find(p => p.key === key);
  if (!project || !tasks[key]) { location.replace('#projecten'); return; }
  const route = tasks[key];
  const index = Math.max(0, Math.min(route.length-1,Number(number || 1)-1));
  if (!Number.isInteger(index)) { location.replace('#project-'+key); return; }
  const task = route[index];
  const lesson = C.lessons.find(l => l.slug === project.lessons.at(-1))!;
  const lights = expectedLights(key,index,lesson);
  function row(name:string, ids:string[], labels:string[]) {
    return '<div class="field-output"><b>'+name+'</b><div>'+ids.map((id,i) => '<span class="field-bulb" data-lit="'+Boolean(lights[id])+'"><i aria-hidden="true"></i>'+labels[i]+'<small>'+(lights[id]?t('Aan'):t('Uit'))+'</small></span>').join('')+'</div></div>';
  }
  let diagram = row(t('Controlelampje'),['D1'],[t('Lampje')]);
  if(key === 'rekenen') diagram = row(t('Waarde van elk lampje'),['C4','S4','S3','S2','S1'],['16','8','4','2','1']);
  if(key === 'computer') diagram = row(t('Opdracht'),['P1','P2','P3','P4'],['1','2','3','4']) + row(t('Werkgetal'),['A1','A0'],['2','1']) + row(t('Toonrij'),['D1','D0'],['2','1']);
  // Laat de leerling een voorspelling vastleggen voordat de lampen zichtbaar worden.
  const target = key === 'computer' ? 'D0' : key === 'rekenen' ? 'S1' : 'D1';
  const question = key === 'computer' ? t('Brandt het lampje van één in de toonrij aan het einde?') :
    key === 'rekenen' ? t('Brandt het lampje met waarde één bij deze som?') : t('Brandt het lampje aan het einde van deze proef?');
  view.innerHTML = '<section class="stack"><a href="#project-'+key+'">← '+project.title+'</a><p class="eyebrow">'+t('Werktafelproef')+' '+(index+1)+t(' van ')+route.length+'</p><h1>'+task.title+'</h1><p class="lead">'+task.action+'</p><details class="card"><summary>'+t('Welke bouw ik eerst?')+'</summary><p>'+t('Gebruik het afgemonteerde prikbord uit deze les.')+' <a href="#les-'+lesson.id+'">'+lesson.title+'</a></p></details></section>'+
    '<section class="card stack"><h2>'+t('Wat zie je op jouw bord?')+'</h2><p>'+t('Voorspel eerst de stand van de lampjes. Doe de proef op je bord en vergelijk daarna.')+'</p><fieldset class="field-guess"><legend>'+question+'</legend><button type="button" class="chip" data-guess="1" aria-pressed="false">'+t('Aan')+'</button> <button type="button" class="chip" data-guess="0" aria-pressed="false">'+t('Uit')+'</button></fieldset><details class="field-check"><summary>'+t('Vergelijk met het voorbeeld')+'</summary><p class="field-feedback" role="status"></p>'+diagram+'<details><summary>'+t('Waarom gebeurt dit?')+'</summary><p>'+task.why+'</p></details><details><summary>'+t('Mijn bord doet iets anders')+'</summary><p>'+t('Controleer eerst de stand van je knoppen of ingangsdraadjes. Haal de voeding los voordat je de bedrading aanpast. Gebruik daarna de teststap van de bouwles.')+' <a href="#les-'+lesson.id+'">'+lesson.title+'</a></p></details></details></section>'+
    '<nav class="row">'+(index?'<a class="btn" href="#werktafel-'+key+'-'+index+'">'+t('Vorige proef')+'</a>':'')+'<a class="btn primary" href="'+(index+1<route.length?'#werktafel-'+key+'-'+(index+2):'#project-'+key)+'">'+(index+1<route.length?t('Volgende proef'):t('Terug naar het project'))+'</a></nav>';
  const choices = view.querySelectorAll<HTMLButtonElement>('[data-guess]');
  const check = view.querySelector<HTMLDetailsElement>('.field-check')!;
  const feedback = view.querySelector<HTMLElement>('.field-feedback')!;
  for (const button of choices) button.onclick = () => {
    for (const choice of choices) choice.setAttribute('aria-pressed',String(choice === button));
    feedback.textContent = Boolean(lights[target]) === (button.dataset.guess === '1') ?
      t('Je voorspelling klopt. Vergelijk ook met je eigen bord.') : t('Kijk nog eens naar de lamp uit de vraag. Open de uitleg om het verschil te ontdekken.');
    check.open = true;
  };
}
