import { t } from './i18n';
import { currentUser, configured, login, logout, prepareGoogle, readBackup, saveBackup } from './google-account';
import { profiles, createLocal, selectLocal, localProfile } from './profiles';
import { view, doneCount, nextLesson, exportCode, importCode } from './shared';

export function renderAccount(): void {
  const box = document.createElement('section');
  box.className = 'stack';
  view.replaceChildren(box);
  const el = (parent: HTMLElement, tag: string, label: string) => {
    const node = document.createElement(tag);
    node.textContent = label;
    parent.append(node);
    return node;
  };
  const card = (title: string) => {
    const section = el(box, 'section', '');
    section.className = 'card stack';
    el(section, 'h2', title);
    return section;
  };
  const action = (parent: HTMLElement, label: string, fn: () => void | Promise<void>) => {
    const button = document.createElement('button');
    button.className = 'btn';
    button.type = 'button';
    button.textContent = label;
    parent.append(button);
    button.onclick = async () => {
      button.disabled = true;
      try { await fn(); } catch {
        status.textContent = t('Dit is niet gelukt. Controleer je verbinding en probeer het opnieuw.');
      } finally { button.disabled = false; }
    };
    return button;
  };
  const user = currentUser();
  el(box,'h1',t('Mijn bouwprofiel'));
  const dashboard = card(user ? user.displayName || t('Google-account') : localProfile()?.name || t('Gast'));
  el(dashboard,'p',doneCount() + t(' lessen klaar'));
  const lesson = el(dashboard,'a',t('Ga naar je les') + ' · ' + nextLesson().title) as HTMLAnchorElement;
  lesson.href = '#les-' + nextLesson().id;
  (el(dashboard,'a',t('Mijn voortgang')) as HTMLAnchorElement).href = '#voortgang';
  const status = el(box,'p','');
  status.setAttribute('role','status');
  if (user) {
    const cloud = card(t('Mijn reservekopie'));
    el(cloud,'p',t('Bewaar lessen, badges, spullen en je bestellijst bij je Google-account. Oefenantwoorden, proefborden en testnotities blijven op dit toestel.'));
    action(cloud,t('Bekijk mijn reservekopie'),async () => {
      const previous = await readBackup(user);
      if (!box.isConnected) return;
      const panel = document.createElement('div');
      panel.className = 'stack';
      cloud.querySelector('[data-backup]')?.remove();
      panel.dataset.backup = '';
      cloud.append(panel);
      el(panel,'p',previous ? t('Bewaard op') + ' ' + new Date(previous.revision).toLocaleString() : t('Je hebt nog geen reservekopie.'));
      if (previous) action(panel,t('Voeg deze kopie toe aan mijn voortgang'),() => {
        if (!importCode(previous.code)) throw Error('format');
        renderAccount();
      });
      action(panel,previous ? t('Vervang deze kopie met mijn huidige voortgang') : t('Bewaar mijn voortgang'),async () => {
        await saveBackup(user,exportCode(),previous);
        panel.remove();
        status.textContent = t('Je reservekopie is bewaard.');
      });
    });
    action(dashboard,t('Uitloggen'),logout);
    return;
  }
  const local = card(t('Samen op één toestel'));
  el(local,'p',t('Kies voor iedere bouwer een eigen naam. Iedereen op dit toestel kan deze profielen openen. Je eerdere werk staat bij Gast.'));
  const select = document.createElement('select');
  const label = el(local,'label',t('Kies een bouwer'));
  label.append(select);
  select.add(new Option(t('Gast'),''));
  for (const profile of profiles()) select.add(new Option(profile.name, profile.id));
  select.value = localProfile()?.id || '';
  action(local,t('Open dit profiel'),() => { selectLocal(select.value); location.reload(); });
  const name = document.createElement('input');
  name.maxLength = 40;
  el(local,'label',t('Naam voor een nieuw profiel')).append(name);
  action(local,t('Maak mijn profiel'),() => {
    if (!name.value.trim()) { name.focus(); status.textContent = t('Vul eerst een naam in.'); return; }
    createLocal(name.value); location.reload();
  });
  const google = card(t('Google-account'));
  el(google,'p',configured ? t('Met Google krijg je een eigen bouwprofiel. Je kiest zelf wanneer je een reservekopie bewaart of ophaalt.') : t('Google-login is hier nog niet geactiveerd. Je kunt al wel een eigen profiel op dit toestel maken.'));
  if (configured) action(google,t('Google-login openen'),async () => {
    await prepareGoogle();
    if (!box.isConnected) return;
    google.querySelector('button')?.remove();
    action(google,t('Doorgaan met Google'),async () => { await login(); if (location.hash === '#account') renderAccount(); else location.reload(); }).focus();
  });
}
