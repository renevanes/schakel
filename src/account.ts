import { focusTextField } from './text-focus.ts';
import { canResetLocalProgress, progressReset } from './progress-reset.ts';
import { t } from './i18n.ts';
import { currentUser, configured, login as googleLogin, logout as googleLogout, prepareGoogle, readBackup, saveBackup } from './google-account.ts';
import { profiles, createLocal, selectLocal, localProfile, accountState } from './profiles.ts';
import { view, doneCount, nextLesson, exportCode, importCode } from './shared.ts';
import {
  AccountError, accountsOn, addBuilder, changePassword, deleteAccount, download, logout, me, newCode,
  removeBuilder, syncState, sync, useBuilder, type Builder,
} from './schakel-account.ts';
import { rememberReturn } from './auth.ts';
import { galleryAccount } from './galerij.ts';
import { ZONDER_DIENSTEN } from './pakket.ts';

/** Foutcodes van de server in gewone woorden. */
function problem(e: unknown): string {
  const code = e instanceof AccountError ? e.code : 'offline';
  const words: Record<string, string> = {
    wachtwoord: t('Kies een wachtwoord van minstens 8 tekens.'),
    onjuist: t('Je huidige wachtwoord klopt niet.'),
    'te-snel': t('Te veel pogingen achter elkaar. Wacht een minuut en probeer het opnieuw.'),
    bijnaam: t('Vul eerst een naam in.'),
    vol: t('Er kunnen hooguit 20 leden onder één account.'),
    eigen: t('Je eigen plek kun je niet verwijderen. Verwijder dan het hele account.'),
  };
  return words[code] ?? t('Er ging iets mis. Controleer je internetverbinding en probeer het opnieuw.');
}

/** note: een melding die na het opnieuw tekenen bovenaan blijft staan, zoals een nieuwe kindcode. */
export function renderAccount(note = ''): void {
  const box = document.createElement('section');
  box.className = 'stack account';
  view.replaceChildren(box);
  const el = <K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, label = ''): HTMLElementTagNameMap[K] => {
    const node = document.createElement(tag);
    node.textContent = label;
    parent.append(node);
    return node;
  };
  const card = (title: string, parent: HTMLElement = box) => {
    const section = el(parent, 'section');
    section.className = 'card stack';
    el(section, 'h2', title);
    return section;
  };
  const action = (parent: HTMLElement, label: string, fn: () => void | Promise<void>, primary = false) => {
    const button = el(parent, 'button', label);
    button.className = primary ? 'btn primary' : 'btn';
    button.type = 'button';
    button.onclick = async () => {
      button.disabled = true;
      status.textContent = '';
      try { await fn(); } catch (e) { status.textContent = problem(e); } finally { button.disabled = false; }
    };
    return button;
  };
  const field = (parent: HTMLElement, label: string, type: string, complete: string, max = 200) => {
    const input = document.createElement('input');
    input.type = type;
    input.autocomplete = complete as AutoFill;
    input.maxLength = max;
    if (type === 'text') { input.autocapitalize = 'none'; input.spellcheck = false; }
    el(parent, 'label', label).append(input);
    return input;
  };
  /** Een uitklapblok met een formulier, zodat de pagina rustig blijft. */
  const fold = (parent: HTMLElement, title: string, open = false) => {
    const d = el(parent, 'details');
    d.className = 'stack';
    d.open = open;
    el(d, 'summary', title);
    return d;
  };
  const user = ZONDER_DIENSTEN ? null : currentUser();
  const acc = accountsOn ? accountState() : null;
  el(box, 'h1', acc ? t('Mijn account') : t('Mijn bouwprofiel'));
  const dashboard = card(acc ? t('Je voortgang') : user ? user.displayName || t('Google-account') : localProfile()?.name || t('Gast'));
  el(dashboard, 'p', doneCount() + t(' lessen klaar'));
  const lesson = el(dashboard, 'a', t('Ga naar je les') + ' · ' + nextLesson().title);
  lesson.href = '#les-' + nextLesson().id;
  el(dashboard, 'a', t('Mijn voortgang')).href = '#voortgang';
  const status = el(box, 'p', typeof note === 'string' ? note : '');
  status.setAttribute('role', 'status');

  if (note === t('De gekozen gegevens zijn gewist.')) {
    status.dataset.progressResetResult = '';
    status.tabIndex = -1;
  }
  if (canResetLocalProgress()) dashboard.append(progressReset(() => renderAccount(t('De gekozen gegevens zijn gewist.'))));

  if (accountsOn) schakelAccount();
  /* Ingelogd: eerst wie je bent, dan je voortgang. */
  if (acc) { box.querySelector('[data-who]')?.after(dashboard); return; }

  if (user) {
    const cloud = card(t('Mijn reservekopie'));
    el(cloud, 'p', t('Bewaar lessen, badges, spullen en je bestellijst bij je Google-account. Oefenantwoorden, proefborden en testnotities blijven op dit toestel.'));
    action(cloud, t('Bekijk mijn reservekopie'), async () => {
      const previous = await readBackup(user);
      if (!box.isConnected) return;
      const panel = document.createElement('div');
      panel.className = 'stack';
      cloud.querySelector('[data-backup]')?.remove();
      panel.dataset.backup = '';
      cloud.append(panel);
      el(panel, 'p', previous ? t('Bewaard op') + ' ' + new Date(previous.revision).toLocaleString() : t('Je hebt nog geen reservekopie.'));
      if (previous) action(panel, t('Voeg deze kopie toe aan mijn voortgang'), () => {
        if (!importCode(previous.code)) throw Error('format');
        renderAccount();
      });
      action(panel, previous ? t('Vervang deze kopie met mijn huidige voortgang') : t('Bewaar mijn voortgang'), async () => {
        await saveBackup(user, exportCode(), previous);
        panel.remove();
        status.textContent = t('Je reservekopie is bewaard.');
      });
    });
    action(dashboard, t('Uitloggen'), googleLogout);
    return;
  }
  const local = card(t('Samen op één toestel'));
  el(local, 'p', t('Kies voor iedere bouwer een eigen naam. Iedereen op dit toestel kan deze profielen openen. Je eerdere werk staat bij Gast.'));
  const select = document.createElement('select');
  el(local, 'label', t('Kies een bouwer')).append(select);
  select.add(new Option(t('Gast'), ''));
  for (const profile of profiles()) select.add(new Option(profile.name, profile.id));
  select.value = localProfile()?.id || '';
  action(local, t('Open dit profiel'), () => { selectLocal(select.value); location.reload(); });
  const name = field(local, t('Naam voor een nieuw profiel'), 'text', 'off', 40);
  name.autocapitalize = 'words';
  action(local, t('Maak mijn profiel'), () => {
    if (!name.value.trim()) { focusTextField(name); status.textContent = t('Vul eerst een naam in.'); return; }
    createLocal(name.value); location.reload();
  });
  if (ZONDER_DIENSTEN) return;
  const google = card(t('Google-account'));
  el(google, 'p', configured ? t('Met Google krijg je een eigen bouwprofiel. Je kiest zelf wanneer je een reservekopie bewaart of ophaalt.') : t('Google-login is hier nog niet geactiveerd. Je kunt al wel een eigen profiel op dit toestel maken.'));
  if (configured) action(google, t('Google-login openen'), async () => {
    await prepareGoogle();
    if (!box.isConnected) return;
    google.querySelector('button')?.remove();
    action(google, t('Doorgaan met Google'), async () => { await googleLogin(); if (location.hash === '#account') renderAccount(); else location.reload(); });
  });

  /* ---------- Schakel-account ---------- */
  function schakelAccount(): void {
    if (!acc) return loggedOut();
    if (acc.rol === 'bouwer') return member();
    owner();
  }

  function syncLine(parent: HTMLElement): void {
    const line = el(parent, 'p');
    line.className = 'muted sync-line';
    const show = () => {
      line.textContent = syncState.error
        ? (syncState.error === 'offline' ? t('Nog niet bijgewerkt: er is geen internet. Dat gebeurt vanzelf zodra er weer verbinding is.') : t('Bijwerken lukte niet. Probeer het later opnieuw.'))
        : syncState.last ? t('Je voortgang is bijgewerkt om') + ' ' + new Date(syncState.last).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '.' : t('Je voortgang wordt na elke wijziging bijgewerkt, ook op je andere apparaten.');
    };
    show();
    const row = el(parent, 'div');
    row.className = 'row';
    action(row, t('Nu bijwerken'), async () => { if (await sync()) renderAccount(); else show(); });
    action(row, t('Uitloggen'), async () => { await logout(); renderAccount(t('Je bent uitgelogd.')); });
  }

  /** Bovenaan: wie er is ingelogd. */
  function who(title: string, sub: string): HTMLElement {
    const c = el(box, 'section');
    c.className = 'card stack';
    c.dataset.who = '';
    const head = el(c, 'div');
    head.className = 'who';
    const avatar = el(head, 'span', (title || '?').slice(0, 1).toUpperCase());
    avatar.className = 'avatar big';
    avatar.setAttribute('aria-hidden', 'true');
    const text = el(head, 'div');
    el(text, 'h2', title);
    el(text, 'p', sub).className = 'muted';
    return c;
  }

  function loggedOut(): void {
    const c = card(t('Schakel-account'));
    el(c, 'p', t('Met een account heb je je voortgang op al je apparaten. Je hebt het niet nodig: zonder account blijft alles op dit toestel.'));
    const row = el(c, 'div');
    row.className = 'row';
    const a = el(row, 'a', t('Inloggen'));
    a.className = 'btn primary';
    a.href = '#inloggen';
    const b = el(row, 'a', t('Account maken'));
    b.className = 'btn';
    b.href = '#registreren';
    for (const link of [a, b]) link.onclick = () => rememberReturn();
  }

  function member(): void {
    const c = who(acc!.bouwer?.name ?? '', t('Ingelogd met een inlogcode. De eigenaar van het account beheert deze plek.'));
    syncLine(c);
    galleryAccount(box, false);
  }

  function owner(): void {
    const c = who(acc!.bouwer?.name ?? acc!.naam ?? '', t('Gebruikersnaam') + ': ' + (acc!.naam ?? ''));
    if (acc!.bouwer) syncLine(c);
    else {
      el(c, 'p', t('Kies hieronder voor wie de voortgang op dit apparaat telt.')).className = 'muted';
      action(c, t('Uitloggen'), async () => { await logout(); renderAccount(t('Je bent uitgelogd.')); });
    }

    /* Leden: anderen die onder dit account bouwen, zoals een gezin of een groep. */
    const team = card(t('Gezin of groep'));
    el(team, 'p', t('Bouw je samen met anderen? Geef ieder een eigen plek met een eigen inlogcode. Zij loggen daarmee in op hun eigen apparaat, en jij houdt overzicht.')).className = 'muted';
    const list = el(team, 'div');
    list.className = 'stack';
    el(list, 'p', t('Even laden…')).className = 'muted';
    void me().then(({ bouwers, eigen }) => {
      if (!list.isConnected) return;
      list.replaceChildren();
      const others = bouwers.filter((b) => b.id !== eigen);
      if (!others.length) el(list, 'p', t('Nog geen leden.')).className = 'muted';
      /* Een oud account zonder eigen plek kiest zelf voor wie dit apparaat telt. */
      for (const b of eigen ? others : bouwers) memberRow(list, b, acc!.bouwer?.id === b.id, !eigen);
      if (eigen && acc!.bouwer && acc!.bouwer.id !== eigen) {
        const mine = bouwers.find((b) => b.id === eigen);
        if (mine) action(list, t('Terug naar mijn eigen voortgang'), async () => { await useBuilder({ id: mine.id, name: mine.bijnaam }); renderAccount(); });
      }
    }).catch((e) => { if (list.isConnected) list.replaceChildren(Object.assign(document.createElement('p'), { textContent: problem(e) })); if (!accountState()) renderAccount(); });
    const add = form(team, t('Lid toevoegen'), [[t('Naam'), 'text', 'off', 'nick']], t('Toevoegen'), async (v) => {
      if (!v.nick.trim()) throw new AccountError('bijnaam', 400);
      const b = await addBuilder(v.nick);
      renderAccount(t('Inlogcode voor') + ' ' + b.bijnaam + ': ' + b.code + '. ' + t('Hiermee logt dit lid in op een eigen apparaat, via Inloggen met een inlogcode.'));
    });
    add.querySelector('input')!.autocapitalize = 'words';

    const sec = card(t('Beveiliging'));
    form(sec, t('Wachtwoord wijzigen'), [[t('Huidig wachtwoord'), 'password', 'current-password', 'old'], [t('Nieuw wachtwoord'), 'password', 'new-password', 'fresh']], t('Wachtwoord wijzigen'), async (v, f) => {
      if (v.fresh.length < 8) throw new AccountError('wachtwoord', 400);
      await changePassword(v.old, v.fresh);
      f.reset();
      status.textContent = t('Je wachtwoord is gewijzigd.');
    });

    const data = card(t('Privacy en gegevens'));
    el(data, 'p', t('Schakel bewaart je gebruikersnaam, de namen van de leden en de voortgang. Geen e-mailadres. Een account dat twee jaar niet gebruikt is, wordt vanzelf verwijderd.')).className = 'muted';
    const row = el(data, 'div');
    row.className = 'row';
    action(row, t('Download mijn gegevens'), async () => {
      const blob = new Blob([JSON.stringify(await download(), null, 2)], { type: 'application/json' });
      const a = el(data, 'a');
      a.href = URL.createObjectURL(blob);
      a.download = 'schakel-account.json';
      a.click();
      a.remove();
    });
    action(row, t('Account verwijderen'), () => {
      data.querySelector('.danger-zone')?.remove();
      const sure = el(data, 'div');
      sure.className = 'stack danger-zone';
      el(sure, 'p', t('Weet je het zeker? Je account, alle leden en hun voortgang op de server worden verwijderd. Wat op dit apparaat staat, blijft hier.'));
      action(sure, t('Ja, verwijder mijn account'), async () => { await deleteAccount(); renderAccount(t('Je account is verwijderd.')); });
    });
    galleryAccount(box, true);
  }

  /** Een klein formulier in een uitklapblok, met Enter om te versturen. */
  function form(parent: HTMLElement, title: string, fields: [string, string, string, string][], button: string, fn: (v: Record<string, string>, f: HTMLFormElement) => Promise<void>): HTMLFormElement {
    const d = fold(parent, title);
    const f = el(d, 'form');
    f.className = 'stack';
    for (const [label, type, auto, name] of fields) field(f, label, type, auto).name = name;
    const go = el(f, 'button', button);
    go.className = 'btn';
    go.type = 'submit';
    f.onsubmit = async (e) => {
      e.preventDefault();
      go.disabled = true;
      status.textContent = '';
      const v = Object.fromEntries(fields.map(([, , , n]) => [n, (f.elements.namedItem(n) as HTMLInputElement).value]));
      try { await fn(v, f); } catch (err) { status.textContent = problem(err); } finally { go.disabled = false; }
    };
    return f;
  }

  function memberRow(list: HTMLElement, b: Builder, here: boolean, choose: boolean): void {
    const row = el(list, 'div');
    row.className = 'member';
    const name = el(row, 'b', b.bijnaam);
    if (here) { const tag = el(name, 'span', t('op dit apparaat')); tag.className = 'pill ok'; }
    const actions = el(row, 'div');
    actions.className = 'row';
    if (!here) action(actions, (choose ? t('Bouw hier als') : t('Bekijk als')) + ' ' + b.bijnaam, async () => { await useBuilder({ id: b.id, name: b.bijnaam }); renderAccount(); });
    action(actions, t('Nieuwe inlogcode'), async () => {
      const { code } = await newCode(b.id);
      status.textContent = t('Nieuwe inlogcode voor') + ' ' + b.bijnaam + ': ' + code + '. ' + t('De oude code werkt niet meer.');
    });
    action(actions, t('Verwijder lid'), () => {
      row.querySelector('.danger-zone')?.remove();
      const sure = el(row, 'div');
      sure.className = 'stack danger-zone';
      el(sure, 'p', t('Weet je het zeker? De voortgang van dit lid op de server wordt verwijderd.'));
      action(sure, t('Ja, verwijder') + ' ' + b.bijnaam, async () => { await removeBuilder(b.id); if (here) await useBuilder(undefined); renderAccount(); });
    });
  }
}
