import { allowed, readReview, writeReview, type ReviewState } from './admin-data.ts';
import { configured, currentUser } from './google-account.ts';
import { C, view, lessonGuide, VERSION } from './shared.ts';
import { t } from './i18n.ts';
import { buddyCard } from './admin-buddy.ts';
import { visitsCard } from './admin-bezoek.ts';

export function renderAdmin(): void {
  const root = document.createElement('section');
  root.className = 'stack';
  view.replaceChildren(root);
  function add<K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  }
  function link(parent: HTMLElement, label: string, href: string) {
    const anchor = add(parent,'a',label);
    anchor.href = href;
    return anchor;
  }
  function card(title: string) {
    const section = add(root,'section');
    section.className = 'card stack';
    add(section,'h2',title);
    return section;
  }
  add(root,'h1',t('Beheer'));
  const site = card(t('Site en publicaties'));
  add(site,'p',t('Gepubliceerde versie') + ' ' + VERSION + ' · ' + C.lessons.length + ' ' + t('lessen'));
  const repo = 'https://github.com/renevanes/schakel';
  add(site,'p',t('Open het project op GitHub om lessen te bewerken of een publicatie te beheren. Wijzigingen publiceren vereist schrijfrechten in het project.'));
  link(site,t('Lesbestanden op GitHub'),repo + '/tree/main/src/content');
  link(site,t('Publicaties op GitHub'),repo + '/actions/workflows/publiceren.yml');
  visitsCard(add, card);
  buddyCard(add, card);
  const panel = card(t('Lescontrole'));
  const msg = add(panel,'p');
  msg.setAttribute('role','status');
  if (!configured) {
    msg.textContent = t('De besloten lescontrole wordt beschikbaar zodra Google-login voor Schakel is ingesteld.');
    return;
  }
  if (!currentUser()) {
    msg.textContent = t('Meld je aan met het Google-account dat voor beheer is aangewezen.');
    link(panel,t('Naar mijn bouwprofiel'),'#account');
    return;
  }
  msg.textContent = t('Beheerrechten controleren…');
  const fail = (error: unknown) => {
    const reason = error instanceof Error ? error.message : '';
    msg.textContent = reason === 'denied' ? t('Dit account heeft geen toegang tot lescontrole.') :
      reason === 'conflict' ? t('Een andere beheerder heeft deze les gewijzigd. Kopieer je notitie en open de opgeslagen versie opnieuw.') :
      t('Laden of opslaan is mislukt. Controleer je verbinding en probeer het opnieuw.');
  };
  async function editor() {
    if (!await allowed()) throw Error('denied');
    if (!root.isConnected) return;
    const label = add(panel,'label',t('Kies een les'));
    const lessons = add(label,'select');
    for (const lesson of C.lessons) lessons.add(new Option(lesson.title,lesson.slug));
    const details = add(panel,'div');
    details.className = 'stack';
    async function openLesson() {
      const lesson = C.lessons.find(item => item.slug === lessons.value)!;
      const body = document.createElement('div');
      body.className = 'stack';
      details.replaceChildren(body);
      msg.textContent = t('Lescontrole laden…');
      try {
        const review = await readReview(lesson.slug);
        if (!body.isConnected) return;
        msg.textContent = '';
        link(body,lesson.title + ' · ' + lessonGuide(lesson),'#les-' + lesson.id);
        const state = add(add(body,'label',t('Stand van de controle')),'select');
        state.add(new Option(t('Nog te controleren'),'open'));
        state.add(new Option(t('Aanpassing nodig'),'review'));
        state.add(new Option(t('Controle afgerond'),'ready'));
        state.value = review.state;
        const note = add(add(body,'label',t('Notitie voor beheerders')),'textarea');
        note.rows = 4;
        note.maxLength = 2000;
        note.value = review.note;
        const button = add(body,'button',t('Lescontrole opslaan'));
        button.className = 'btn primary';
        button.onclick = async () => {
          button.disabled = true;
          lessons.disabled = true;
          state.disabled = note.disabled = true;
          try {
            await writeReview(lesson.slug,{state:state.value as ReviewState,note:note.value,revision:review.revision});
          } catch (error) {
            fail(error);
            state.disabled = note.disabled = button.disabled = lessons.disabled = false;
            return;
          }
          lessons.disabled = false;
          if (!body.isConnected) return;
          if (await openLesson()) msg.textContent = t('Lescontrole opgeslagen.');
        };
        return true;
      } catch (error) { if (body.isConnected) fail(error); }
      return false;
    }
    const reload = add(panel,'button',t('Opgeslagen versie opnieuw openen'));
    reload.className = 'btn';
    reload.onclick = () => { if (!lessons.disabled) void openLesson(); };
    lessons.onchange = () => { void openLesson(); };
    await openLesson();
  }
  void editor().catch(fail);
}
