import { kindTag } from './lesson-kind';
import { earn } from './rewards';
import { C, save, store, view } from './shared';
import { t } from './i18n';
import { answerButton } from './icons';
import { thumb } from './art';
import { dailyCards, dailyWins, lessonCards, localDay, practiceRetry, recordAnswer, type Card } from './practice-core';
import type { Lesson } from './content/types';

export function dailyGoal(): string {
  const count=Math.min(3,dailyWins(store.practice??{},localDay()));
  return t('Dagdoel')+' · '+count+'/3 '+t('vragen goed');
}

export function renderPractice(target?:Lesson): void {
  const log = store.practice ??= {};
  const learned = C.lessons.filter(l=>store.done[l.slug] || Object.keys(log).some(key=>key.startsWith(l.slug+'/')));
  const pool = learned.length ? learned : [C.lessons[0]];
  const cards = target ? lessonCards(C,target) : dailyCards(pool.flatMap(l=>lessonCards(C,l)),log,localDay());
  const queue = [...cards];
  const missed = new Set<string>();
  let award = "", recovered = false;
  let firstWins=0, index=0, choice:number|null=null;
  const back=target??cards[0].lesson;

  function draw() {
    const card:Card|undefined=queue[index];
    const heading=target?target.title:t('Dagelijkse oefenronde');
    view.innerHTML='<section class="stack"><a href="#leren">'+t('← Alle lessen')+'</a><h1>'+heading+'</h1><div id="exercise" class="card stack practice"></div></section>';
    const el=view.querySelector<HTMLElement>('#exercise')!;
    if (!card) {
      el.innerHTML='<h2 tabindex="-1">'+t('Ronde klaar')+'</h2>'+award+'<p>'+firstWins+' / '+cards.length+' '+t('in één keer goed')+'</p><p>'+dailyGoal()+'</p><p>'+back.goal+'</p><div class="row"><a class="btn primary" href="#les-'+back.id+'">'+t('Naar de les')+'</a><a class="btn" href="#leren">'+t('Lessen')+'</a></div>';
      el.querySelector('h2')?.focus();return;
    }
    const retry=index>=cards.length;
    const prompt=card.kind==='part'?t('Welk onderdeel zie je?'):card.kind==='word'?t('Welk woord past hierbij?'):card.question;
    const right=choice===card.answer;
    el.innerHTML=kindTag('vraag')+'<p class="note">'+(retry?t('Nog eens oefenen'):t('Oefenvraag')+' '+(index+1)+' / '+cards.length)+' · '+card.lesson.title+'</p>'+
      '<h2 tabindex="-1">'+prompt+'</h2>'+
      (card.image?'<div class="practice-art">'+thumb(card.image)+'</div>':'')+
      (card.kind==='word'?'<p>'+card.question+'</p>':'')+
      '<div class="opts">'+card.options.map((o,i)=>answerButton(i,o,'data-choice="'+i+'"',choice===null?'':i===card.answer?'right':i===choice?'wrong':'',choice!==null)).join('')+'</div>'+
      (choice===null?'':'<div role="status"><b>'+ (right?t('Goed gezien!'):t('Het juiste antwoord is')+' '+card.options[card.answer])+ '</b><p>'+card.why+'</p></div><button type="button" class="btn primary" data-next>'+t('Verder')+'</button>');
    if (target) el.insertAdjacentHTML('beforeend', '<details><summary>' + t('Bekijk ook de bouwles') + '</summary><div class="row">' +
      '<a class="btn" href="#les-' + target.id + '?werk=real">' + t('Met echte onderdelen') + '</a>' +
      '<a class="btn" href="#les-' + target.id + '?werk=digital">' + t('Op het scherm') + '</a></div></details>');
    el.querySelector<HTMLElement>(choice===null?'h2':'[data-next]')?.focus();
  }
  view.onclick=e=>{
    const button=(e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!button || index>=queue.length) return;
    if(button.dataset.choice!==undefined && choice===null) {
      const card=queue[index];
      choice=Number(button.dataset.choice);
      const right=choice===card.answer;
      if(index>=cards.length && right) recovered=true;
      if(index<cards.length && right) firstWins++;
      if(!right && !missed.has(card.id)){missed.add(card.id);queue.push(practiceRetry(card));}
      log[card.id]=recordAnswer(log[card.id],localDay(),right);
      save();draw();
    } else if ('next' in button.dataset && choice!==null) {
      index++;choice=null;
      if(index===queue.length) award=earn('round',back.slug,recovered);
      draw();
    }
  };
  draw();
}
