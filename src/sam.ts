import { course } from './content/course.ts';
/** Sam: een portret dat je zelf kiest in chat en knop, en een lopende maker in hoodie in de traplampscène. */
import { t } from './i18n.ts';
import './sam.css';
import { getDisplay } from './display-settings.ts';
import { samAvatar } from './sam-avatars.ts';

/* De lopende Sam is een gewone, moderne maker in een hoodie, net als het portret Hoodie. Geen bril, geen stripfiguur. */
const palette = {
  hair:'#1d1716', skin:'#c98e6b', shadow:'#b07656', jacket:'#ff7a59', jacketBack:'#e85f3e',
  shirt:'#ffffff', accent:'#ffffff', trousers:'#3b414d', trousersBack:'#4d5462', shoe:'#24272d', edge:'#16242f',
};

/** Het hoofd van opzij, met de neus naar rechts. */
function face(): string {
  const {hair,skin,shadow}=palette;
  return '<path fill="'+skin+'" d="M-4 8h8l1 8H-5z"/>'+
    '<path fill="'+skin+'" d="M-10-4Q-10-17 1-17q11 0 11 11l2 5-2 1q0 8-3 11-3 3-7 3-12-1-12-18Z"/>'+
    '<path fill="'+hair+'" d="M-11 3q-3-8-1-14 3-9 14-9 9 0 11 6-9-2-15 1-4 5-6 15z"/>'+
    '<circle cx="7.5" cy="-2" r="1.2" fill="'+hair+'"/><path d="M5-6q2.5-1 4.5 0" stroke="'+hair+'" stroke-width="1.2" fill="none" stroke-linecap="round"/>'+
    '<path d="M5.5 7q2.5 1.4 5-.3" stroke="'+shadow+'" fill="none" stroke-width="1.2" stroke-linecap="round"/>';
}

/** Het lijf van de lopende Sam, met de voeten op hoogte 0. */
function torso(): string {
  const c=palette;
  return '<path d="M-8-58q8-3 16 0l2 27q-10 2-20 0z" fill="'+c.jacket+'" stroke="'+c.edge+'" stroke-width="1.2" stroke-linejoin="round"/>'+
    '<path d="M-7-46h14" stroke="'+c.jacketBack+'" stroke-width="1"/>'+
    '<path d="M-2-56v7M2-56v7" stroke="'+c.accent+'" stroke-width="1" stroke-linecap="round"/>';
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
    '<g transform="translate(1 -68) scale(.52)">'+face()+'</g></g></g>';
}

/** Het portret dat iemand gekozen heeft (Meer > Sam en voorlezen, of in de chat). */
export function samPortrait(): string { return samAvatar(getDisplay().sam); }

/** Na een andere keuze krijgt elk portret op het scherm meteen het nieuwe uiterlijk; de keuzeknopjes zelf blijven staan. */
export function refreshSam(): void {
  document.querySelectorAll('.sam-portrait').forEach(svg => { if (!svg.closest('[data-sam-look]')) svg.outerHTML = samPortrait(); });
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
