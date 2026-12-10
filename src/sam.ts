import { course } from './content/course';
/** Sam: dezelfde volwassen maker met bril en werkjas in les, portret en chat. */
import { t } from './i18n';
import './sam.css';

/* Sam is een volwassen maker: rustige kleuren, gewone verhoudingen, een bril en een werkjas. Geen stripfiguur. */
const palette = {
  hair:'#2e2a30', skin:'#d8a07f', shadow:'#a8705a', jacket:'#4d7f91', jacketBack:'#3d6676',
  shirt:'#e9eef2', accent:'#c99a3d', trousers:'#3b414d', trousersBack:'#4d5462', shoe:'#24272d', edge:'#16242f', lens:'#5f6b75',
};

function face(profile: boolean): string {
  const {hair,skin,shadow,lens}=palette;
  if (profile) return '<path fill="'+skin+'" d="M-4 8h8l1 8H-5z"/>'+
    '<path fill="'+skin+'" d="M-10-4Q-10-17 1-17q11 0 11 11l2 5-2 1q0 8-3 11-3 3-7 3-12-1-12-18Z"/>'+
    '<path fill="'+hair+'" d="M-11 2q-3-6-1-12 3-9 13-9 10 0 12 7-8-1-15 3-3 4-5 12z"/>'+
    '<path d="M3-3h8m-8 0q0 4 4 4t4-4" fill="none" stroke="'+lens+'" stroke-width="1.1"/>'+
    '<circle cx="7.5" cy="-2" r="1" fill="'+hair+'"/><path d="M6 7q2 1 4 0" stroke="'+shadow+'" fill="none" stroke-width="1" stroke-linecap="round"/>';
  return '<path fill="'+skin+'" d="M-5 9h10l1 9H-6z"/>'+
    '<ellipse cx="-11.5" cy="-1" rx="2.2" ry="3.2" fill="'+skin+'"/><ellipse cx="11.5" cy="-1" rx="2.2" ry="3.2" fill="'+skin+'"/>'+
    '<path fill="'+skin+'" d="M-11-6Q-11-18 0-18q11 0 11 12v4q-1 9-5 13-3 3-6 3t-6-3q-4-4-5-13Z"/>'+
    '<path fill="'+hair+'" d="M-11.6-3q-1.5-16 11.6-16 13 0 11.6 15-2-7-8-9-7 3-15 3z"/>'+
    '<g fill="none" stroke="'+lens+'" stroke-width="1"><rect x="-9" y="-5" width="7.4" height="5.2" rx="1.8"/><rect x="1.6" y="-5" width="7.4" height="5.2" rx="1.8"/><path d="M-1.6-3.2h3.2"/></g>'+
    '<circle cx="-5.3" cy="-2.4" r="1" fill="'+hair+'"/><circle cx="5.3" cy="-2.4" r="1" fill="'+hair+'"/>'+
    '<path d="M-6.5-7.5h4m5 0h4" stroke="'+hair+'" stroke-width="1" stroke-linecap="round"/>'+
    '<path d="M-3 6.5q3 1.3 6 0" stroke="'+shadow+'" fill="none" stroke-width="1.1" stroke-linecap="round"/>';
}

/** Schouders en borst voor het portret: werkjas over een licht overhemd, een pen in het borstzakje. */
function shoulders(): string {
  const c=palette;
  return '<path d="M-21 6q0-14 11-17l6-2h8l6 2q11 3 11 17z" fill="'+c.jacket+'" stroke="'+c.edge+'" stroke-width="1.2" stroke-linejoin="round"/>'+
    '<path d="M-5-13 0-4l5-9z" fill="'+c.shirt+'"/><path d="M-5-13-2-3M5-13 2-3" stroke="'+c.edge+'" stroke-width=".9"/>'+
    '<rect x="6" y="-5" width="7" height="6" rx="1" fill="none" stroke="'+c.edge+'" stroke-width=".8"/><path d="M8-8v5" stroke="'+c.accent+'" stroke-width="1.6" stroke-linecap="round"/>';
}

/** Het lijf van de lopende Sam, met de voeten op hoogte 0. */
function torso(): string {
  const c=palette;
  return '<path d="M-8-58q8-3 16 0l2 27q-10 2-20 0z" fill="'+c.jacket+'" stroke="'+c.edge+'" stroke-width="1.2" stroke-linejoin="round"/>'+
    '<path d="M-3-58 0-53l3-5z" fill="'+c.shirt+'"/><path d="M0-53v20" stroke="'+c.edge+'" stroke-width=".8"/>'+
    '<path d="M3-50v4" stroke="'+c.accent+'" stroke-width="1.4" stroke-linecap="round"/>';
}

function strideLeg(name: string, dx: number, back: boolean): string {
  const c=palette;
  return '<g transform="translate('+dx+' -31)"><g class="sam-limb sam-leg '+name+'">'+
    '<path d="M0 0l1 15-1 13" fill="none" stroke="'+(back?c.trousersBack:c.trousers)+'" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<path d="M-3 26h6l5 2q1 3-2 3H-3z" fill="'+c.shoe+'"/>'+
    '</g></g>';
}
function strideArm(name: string, x: number, y: number, back: boolean): string {
  return '<g transform="translate('+x+' '+y+')"><g class="sam-limb sam-arm '+name+'"><path d="M0 0l-1 12 2 9" fill="none" stroke="'+(back?palette.jacketBack:palette.jacket)+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'+
    '<circle cx="1" cy="22.5" r="2.4" fill="'+palette.skin+'"/></g></g>';
}

export function samWalker(down: boolean, gesture: false | 'reach' | 'clicked' = false): string {
  /* De hand komt op dezelfde plek uit als eerst, zodat de scènes niet verschuiven. */
  const arm = gesture ? '<g transform="translate(-5 -55)"><g class="sam-reach '+gesture+'"><path d="M0 0L14 '+(down?'2':'12')+
    'L29 '+(down?'5':'26')+'" fill="none" stroke="'+palette.jacket+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<circle cx="29" cy="'+(down?5:26)+'" r="2.6" fill="'+palette.skin+'"/></g></g>' : strideArm('sam-front',-5,-55,false);
  return '<g data-sam-walker-art transform="scale('+(down?-1:1)+' 1)"><g class="sam-walk-art" transform="scale(.86)">'+
    strideLeg('sam-back',3,true)+strideArm('sam-back',5,-55,true)+strideLeg('sam-front',-3,false)+
    torso()+arm+
    '<g transform="translate(1 -68) scale(.52)">'+face(true)+'</g></g></g>';
}

export function samPortrait(): string {
  return '<svg class="sam-portrait" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><clipPath id="sam-rond"><circle cx="36" cy="36" r="34"/></clipPath></defs>'+
    '<g clip-path="url(#sam-rond)"><circle cx="36" cy="36" r="34" fill="#e3e9ee"/>'+
    '<g transform="translate(36 62)">'+shoulders()+'</g><g transform="translate(36 33)">'+face(false)+'</g></g></svg>';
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
