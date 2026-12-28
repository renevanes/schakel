import { kindTag, workModes } from './lesson-kind.ts';
import { settle, type State, type Mem, type Leds } from './core.ts';
import { t } from './i18n.ts';
import { projects } from './project-routes.ts';
import { tasks } from './field-tasks.ts';
import { expectedLights } from './field-model.ts';
import { C, view } from './shared.ts';

export function renderField(): void {
  const [,gevraagd,number] = location.hash.slice(1).split('-');
  const project = projects.find(p => p.key === gevraagd);
  if (!project || !tasks[project.key]) { location.replace('#pad-computer'); return; }
  const key = project.key; // de sleutel uit onze eigen lijst, niet de tekst uit het adres
  const route = tasks[key];
  const index = Math.max(0, Math.min(route.length-1,Number(number || 1)-1));
  if (!Number.isInteger(index)) { location.replace('#project-'+key); return; }
  const task = route[index];
  const lesson = C.lessons.find(l => l.slug === project.lessons.at(-1))!;
  const lights = expectedLights(key,index,lesson);
  function row(name:string, ids:string[], labels:string[], shown: Leds = lights) {
    return '<div class="field-output"><b>'+name+'</b><div>'+ids.map((id,i) => '<span class="field-bulb" data-lit="'+Boolean(shown[id])+'"><i aria-hidden="true"></i>'+labels[i]+'<small>'+(shown[id]?t('Aan'):t('Uit'))+'</small></span>').join('')+'</div></div>';
  }
  const diagramOf = (shown: Leds) => key === 'rekenen' ?
    row(t('Waarde van elk lampje'),['C4','S4','S3','S2','S1'],['16','8','4','2','1'],shown) : key === 'computer' ?
    row(t('Opdracht'),['P1','P2','P3','P4'],['1','2','3','4'],shown) + row(t('Werkgetal'),['A1','A0'],['2','1'],shown) +
    row(t('Toonrij'),['D1','D0'],['2','1'],shown) : row(t('Controlelampje'),['D1'],[t('Lampje')],shown);
  let state: State = {}, memory: Mem = {}, digital = false;
  const inputs = lesson.inputs.filter(i => i.kind === 'press' || i.kind === 'bit');
  const renderBoard = () => {
    const {leds, mem} = settle(lesson, state, memory);
    memory = mem;
    const displayed = view.querySelector<HTMLElement>('[data-field-lights]')!;
    displayed.innerHTML = diagramOf(leds);
    view.querySelectorAll<HTMLButtonElement>('[data-field-input]').forEach(button => {
      const active = !!state[button.dataset.fieldInput!];
      button.setAttribute('aria-pressed',String(active));
      button.querySelector('small')!.textContent = active ? '1 · ' + t('Aan') : '0 · ' + t('Uit');
    });
  };
  // Laat de leerling een voorspelling vastleggen voordat de lampen zichtbaar worden.
  const target = key === 'computer' ? 'D0' : key === 'rekenen' ? 'S1' : 'D1';
  const question = key === 'computer' ? t('Brandt het lampje van één in de toonrij aan het einde?') :
    key === 'rekenen' ? t('Brandt het lampje met waarde één bij deze som?') : t('Brandt het lampje aan het einde van deze proef?');
  view.innerHTML = '<section class="stack"><a href="#project-'+key+'">← '+project.title+'</a>'+kindTag('test')+'<p class="eyebrow">'+t('Werktafelproef')+' '+(index+1)+t(' van ')+route.length+'</p><h1>'+task.title+'</h1><p class="lead">'+task.action+'</p>' +
    workModes(digital) + '<div data-field-real><details class="card"><summary>'+t('Welke bouw ik eerst?')+'</summary><p>'+t('Gebruik het afgemonteerde prikbord uit deze les.')+' <a href="#les-'+lesson.id+'?werk=real">'+lesson.title+'</a></p></details></div>' +
    '<div class="card stack field-digital" data-field-digital hidden><h2>'+t('Bedien het voorbeeldbord')+'</h2><p>'+t('De schakeling uit de bouwles staat klaar. Tik op een ingang om te wisselen tussen aan en uit.')+'</p>' +
    (key === 'computer' && index > 0 ? '<p class="note">'+t('Begin na een herstart ook op het scherm bij de eerste opdracht. Geef eerst de eerdere drukken voordat je deze proef uitvoert.')+'</p>' : '') +
    '<div class="row">'+inputs.map(i=>'<button class="tog press" type="button" data-field-input="'+i.id+'" aria-pressed="false">'+i.label+'<small></small></button>').join('')+
    ' <button class="btn" type="button" data-field-reset>'+t('Herstart')+'</button></div><div class="stack" data-field-lights role="status"></div><a class="btn" href="#les-'+lesson.id+'?werk=digital">'+t('Bouw en bewerk deze schakeling')+'</a></div></section>'+
    '<section class="card stack">'+kindTag('vraag')+'<h2>'+t('Voorspel wat je ziet')+'</h2><fieldset class="field-guess"><legend>'+question+'</legend><button type="button" class="chip" data-guess="1" aria-pressed="false">'+t('Aan')+'</button> <button type="button" class="chip" data-guess="0" aria-pressed="false">'+t('Uit')+'</button></fieldset><details class="field-check"><summary>'+t('Vergelijk met het voorbeeld')+'</summary><p class="field-feedback" role="status"></p>'+diagramOf(lights)+'<details><summary>'+t('Waarom gebeurt dit?')+'</summary><p>'+task.why+'</p></details><details><summary>'+t('Mijn bord doet iets anders')+'</summary><p>'+t('Controleer eerst de stand van je knoppen of ingangsdraadjes. Haal de voeding los voordat je de bedrading aanpast. Gebruik daarna de teststap van de bouwles.')+' <a href="#les-'+lesson.id+'">'+lesson.title+'</a></p></details></details></section>'+
    '<nav class="row">'+(index?'<a class="btn" href="#werktafel-'+key+'-'+index+'">'+t('Vorige proef')+'</a>':'')+'<a class="btn primary" href="'+(index+1<route.length?'#werktafel-'+key+'-'+(index+2):'#project-'+key)+'">'+(index+1<route.length?t('Volgende proef'):t('Terug naar het project'))+'</a></nav>';
  view.querySelectorAll<HTMLButtonElement>('[data-work]').forEach(button => button.onclick = () => {
    digital = button.dataset.work === 'digital';
    view.querySelector<HTMLElement>('[data-field-real]')!.hidden = digital;
    view.querySelector<HTMLElement>('[data-field-digital]')!.hidden = !digital;
    view.querySelectorAll('[data-work]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  });
  view.querySelectorAll<HTMLButtonElement>('[data-field-input]').forEach(button => button.onclick = () => {
    const id = button.dataset.fieldInput!;
    state = {...state, [id]: !state[id]};
    renderBoard();
  });
  view.querySelector<HTMLButtonElement>('[data-field-reset]')!.onclick = () => { state = {}; memory = {}; renderBoard(); };
  renderBoard();
  const choices = view.querySelectorAll<HTMLButtonElement>('[data-guess]');
  const check = view.querySelector<HTMLDetailsElement>('.field-check')!;
  const feedback = view.querySelector<HTMLElement>('.field-feedback')!;
  for (const button of choices) button.onclick = () => {
    for (const choice of choices) choice.setAttribute('aria-pressed',String(choice === button));
    feedback.textContent = Boolean(lights[target]) === (button.dataset.guess === '1') ?
      t('Je voorspelling klopt. Vergelijk nu met wat je zelf zag.') : t('Kijk nog eens naar de lamp uit de vraag. Open de uitleg om het verschil te ontdekken.');
    check.open = true;
  };
}
