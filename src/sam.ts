import { course } from './content/course';
/** Sam: dezelfde schuine kuif, turquoise werkjas en gele schoudertas in les, portret en chat. */
import { t } from './i18n';
import './sam.css';

const palette = {
  hair:'#372b43', skin:'#e8a681', shadow:'#b86e59', shirt:'#2b8a83',
  trim:'#93d6c6', pocket:'#ffc76e', denim:'#40496b', shoe:'#f2e9d8', edge:'#193348',
};

function face(profile: boolean): string {
  const {hair,skin,shadow,pocket}=palette;
  return '<path fill="'+skin+'" d="M-7 5h14l2 9H-10z"/>'+
    '<path fill="'+skin+'" d="'+(profile?'M-12-5Q-13-17-1-18q14 0 15 11l2 4-2 2q-1 13-14 12-11 0-12-16Z':'M-14-6Q-14-19 0-19q14 0 14 13l-1 8Q10 11 0 11T-13 2Z')+'"/>'+
    '<path fill="'+hair+'" d="M-14 1q-5-7-2-15 3-10 15-10 5 0 9 2l6-3q3 10-1 14-9-3-13-6-4 6-13 8l2 10Z"/>'+
    '<path d="M-12-14q7-8 17-5" fill="none" stroke="#67516c" stroke-width="1.5" stroke-linecap="round"/>'+
    '<circle cx="-11" cy="0" r="3.1" fill="'+skin+'"/><path d="M-12 0q1-2 2 0" fill="none" stroke="'+shadow+'" stroke-width=".8"/>'+
    '<path d="M-11 3h1" fill="none" stroke="'+pocket+'" stroke-width="2.2" stroke-linecap="round"/>'+
    (profile?'<circle cx="7" cy="-4" r="1.6" fill="'+hair+'"/>':'<circle cx="-5" cy="-4" r="1.35" fill="'+hair+'"/><circle cx="7" cy="-4" r="1.35" fill="'+hair+'"/>')+
    '<path d="'+(profile?'M7 3q2 2 4 0':'M-3 2q4 5 9 0')+'" stroke="#8f4d43" fill="none" stroke-width="1.2" stroke-linecap="round"/>'+
    '<path d="M3 0h1m1-1h1" stroke="'+shadow+'" stroke-width=".8" opacity=".8"/>';
}

function jacket(): string {
  const c=palette;
  return '<path d="M-9-25-3-29h10l10 5-2 26h-28l1-23z" fill="'+c.shirt+'" stroke="'+c.edge+'" stroke-width="1.4" stroke-linejoin="round"/>'+
    '<path d="M-3-28 2-23l5-6 4 2-6 9h-5l-7-8z" fill="'+c.trim+'"/><path d="M3-18v19" stroke="'+c.edge+'" stroke-width="1"/>'+
    '<path d="M12-24-9-4" stroke="'+c.pocket+'" stroke-width="2.2" stroke-linecap="round"/>'+
    '<rect x="-12" y="-10" width="10" height="9" rx="2" fill="'+c.pocket+'" stroke="#9e684e" stroke-width=".8"/>'+
    '<path d="M-10-7h6" stroke="#fff0b3" stroke-width="1"/><path d="M8-11h4m-3 3h3" stroke="'+c.trim+'" stroke-width="1"/>';
}

function strideLeg(name: string, dx: number, back: boolean): string {
  const c=palette;
  return '<g transform="translate('+dx+' -21)"><g class="sam-limb sam-leg '+name+'">'+
    '<path d="M0 0l1 10-1 11" fill="none" stroke="'+(back?'#66748f':c.denim)+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<path d="M-4 18h6l6 3q2 3-2 4H-4z" fill="'+c.shoe+'" stroke="'+c.edge+'" stroke-width=".9"/><path d="M0 21h3" stroke="#d27762" stroke-width="1.2"/>'+
    '</g></g>';
}
function strideArm(name: string, x: number, y: number, back: boolean): string {
  return '<g transform="translate('+x+' '+y+')"><g class="sam-limb sam-arm '+name+'"><path d="M0 0l-2 7 3 6" fill="none" stroke="'+(back?'#236d73':palette.shirt)+'" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>'+
    '<circle cx="1" cy="14" r="2.7" fill="'+palette.skin+'"/></g></g>';
}

export function samWalker(down: boolean, gesture: false | 'reach' | 'clicked' = false): string {
  const arm = gesture ? '<g transform="translate(-9 -43)"><g class="sam-reach '+gesture+'"><path d="M0 0L14 '+(down?'-9':'3')+
    'L33 '+(down?'-7':'14')+'" fill="none" stroke="'+palette.shirt+'" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<circle cx="33" cy="'+(down?-7:14)+'" r="3" fill="'+palette.skin+'"/></g></g>' : strideArm('sam-front',-9,-43,false);
  return '<g data-sam-walker-art transform="scale('+(down?-1:1)+' 1)"><g class="sam-walk-art" transform="scale(.86)">'+
    strideLeg('sam-back',3,true)+strideArm('sam-back',8,-43,true)+strideLeg('sam-front',-3,false)+
    '<g transform="translate(0 -20)">'+jacket()+'</g>'+arm+
    '<g transform="translate(1 -57) scale(.71)">'+face(true)+'</g></g></g>';
}

export function samPortrait(): string {
  return '<svg class="sam-portrait" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><circle cx="36" cy="36" r="34" fill="#e1f4ee"/>'+
    '<path d="M12 52h48m-8-35h8m-4-4v8" stroke="#83b9aa" stroke-width="1.5" stroke-linecap="round"/>'+
    '<g transform="translate(34 63) scale(1.09)">'+jacket()+'</g><g transform="translate(35 34) scale(.97)">'+face(false)+'</g></svg>';
}

/** De les waar de theorie van een hoofdstuk uit de leerlijn in staat. */
const chapterLesson = (key: string): string => '#les-' + (course.find(ch => ch.key === key)?.practice.lesson ?? '');

/** Alleen vooraf geschreven leshulp. Geen netwerk of leerlinggegevens nodig. */
export function samTip(hash: string): { text: string; links: readonly [string,string][] } {
  const page=hash.replace(/^#/,'').split('?')[0];
  const basics: readonly [string,string][]=[[chapterLesson('schakelaar'),t('Begin bij het eerste lampje')],['#leren',t('Bekijk de lessen')]];
  if (page==='les-9'||page==='theorie-meer-poorten') return {
    text:t('Verander maar één schakelaar en kijk naar de lamp. Probeer daarna beide schakelaars op 1 te zetten. Zijn de standen gelijk of verschillend?'),
    links:[['#les-9',t('Speel met de traplamp')],[chapterLesson('poorten'),t('Bekijk de les over poorten')]],
  };
  if (['les-13','les-15','les-16'].includes(page)) return {
    text:t('Bewaar eerst een 1. Verander alleen de invoer. Kijk of de bewaarde waarde verandert zonder opnieuw op Bewaar te drukken.'),
    links:[[chapterLesson('geheugen'),t('Bekijk de les over geheugen')]],
  };
  if (['les-14','les-22'].includes(page)) return {
    text:t('Let op het moment van de tik. Verandert de teller bij elke tik, of ook tussen twee tikken?'),
    links:[[chapterLesson('klok'),t('Bekijk de les over de klok')]],
  };
  if (page==='les-10') return {
    text:t('Maak eerst 7 met de lampjes voor 4, 2 en 1. Maak daarna 8 met één lampje. Hoeveel lampjes moet je omzetten?'),
    links:[[chapterLesson('getallen'),t('Bekijk de les over getallen')]],
  };
  if (page==='les-20'||page==='les-23') return {
    text:t('Volg het werkgetal en het scherm apart. Voorspel wat je ziet als TONEN vóór ERBIJ komt.'),
    links:[[chapterLesson('programma'),t('Bekijk de les over programma’s')]],
  };
  if (page.startsWith('theorie')) return {
    text:t('Lees eerst de vraag en doe dan het proefje. Verander steeds één ding; zo kun je zien waardoor de uitkomst verandert.'),
    links:[['#leren',t('Naar de lessen')]],
  };
  return {
    text:/^les-\d+$/.test(page) ? t('Probeer de schakeling eerst op je scherm. Ga daarna naar de bouwstap en vergelijk je eigen bord met het plaatje.') : t('Begin zonder spullen: kies het eerste lampje. Als je weet waarom het brandt, kun je het zelf gaan bouwen.'),
    links:basics,
  };
}
