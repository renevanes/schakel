/**
 * Chatanalyse in Beheer: wat vragen kinderen aan het maatje, en waar schiet de site tekort?
 * De beheersleutel van de chatserver blijft alleen in dit tabblad. Alles uit de chats wordt als tekst getoond, nooit als HTML.
 */
import { buddyUrl } from './buddy.ts';
import { C } from './shared.ts';
import { t } from './i18n.ts';

const KEY = 'schakel.maatje.beheer';

interface Row { id: string; tijd: number; taal: string; pagina: string; vraag: string; antwoord: string; dekking: string; onderwerp: string; ontbreekt: string; oordeel: number | null }
interface Topic { onderwerp: string; aantal: number; nietOpSite: number; deels: number; duimOmlaag: number; duimOmhoog: number }
interface Overview { dagen: number; totaal: number; perDekking: Record<string, number>; duimOmhoog: number; duimOmlaag: number; onderwerpen: Topic[]; zorgen: Row[] }
interface Proposal { onderwerp: string; probleem: string; voorbeeldvragen: string[]; voorstel: string; prioriteit: string; aantal: number }
interface Analysis { tijd: number; dagen: number; aantal: number; rapport: { samenvatting: string; voorstellen: Proposal[] } }

const COVER = (): Record<string, string> => ({ op_site: t('Op de site'), deels: t('Deels op de site'), niet_op_site: t('Niet op de site'), buiten_onderwerp: t('Buiten het onderwerp') });

/** Een les-slug of theorie:module wordt een link naar die plek; de rest blijft tekst. */
export function topicLink(topic: string): { label: string; href?: string } {
  const lesson = C.lessons.find((l) => l.slug === topic);
  if (lesson) return { label: lesson.title, href: '#les-' + lesson.id };
  const m = /^theorie:([a-z0-9-]+)$/.exec(topic);
  if (m) return { label: t('Theorie') + ': ' + m[1], href: '#theorie-' + m[1] };
  return { label: topic };
}

export function buddyCard(add: <K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, text?: string) => HTMLElementTagNameMap[K], card: (title: string) => HTMLElement): void {
  const box = card(t('Chatmaatje en chatanalyse'));
  if (!buddyUrl) {
    add(box, 'p', t('Het chatmaatje staat nog uit. Volg de stappen in buddy/LEESMIJ.md en zet het adres van de chatserver in src/buddy-config.json.'));
    return;
  }
  add(box, 'p', t('Zie welke vragen het maatje krijgt en waar de site geen of maar half antwoord heeft. Claude kan daar verbeteringen voor voorstellen.'));
  const keyLabel = add(box, 'label', t('Beheersleutel van de chatserver'));
  keyLabel.className = 'field';
  const key = add(keyLabel, 'input');
  key.className = 'search';
  key.type = 'password';
  key.autocomplete = 'off';
  try { key.value = sessionStorage.getItem(KEY) ?? ''; } catch { /* leeg */ }
  const dayLabel = add(box, 'label', t('Periode'));
  dayLabel.className = 'field';
  const days = add(dayLabel, 'select');
  days.className = 'search';
  for (const d of [7, 30, 90]) days.add(new Option(d + ' ' + t('dagen'), String(d)));
  days.value = '30';
  const row = add(box, 'div');
  row.className = 'row';
  const load = add(row, 'button', t('Chats bekijken'));
  load.className = 'btn primary';
  load.type = 'button';
  const msg = add(box, 'p');
  msg.setAttribute('role', 'status');
  const out = add(box, 'div');
  out.className = 'stack';

  async function call<T>(path: string, method = 'GET'): Promise<T> {
    const res = await fetch(buddyUrl + path, { method, headers: { Authorization: 'Bearer ' + key.value.trim() }, cache: 'no-store' });
    const data = await res.json().catch(() => ({})) as T & { fout?: string };
    if (!res.ok) throw Error(data.fout ?? String(res.status));
    return data;
  }
  const fail = (error: unknown) => {
    const code = error instanceof Error ? error.message : '';
    msg.textContent = code === 'geen-toegang' ? t('Deze beheersleutel klopt niet.') :
      code === 'niets-te-analyseren' ? t('Er zijn in deze periode geen chats met ontbrekende of onduidelijke inhoud.') :
      t('Laden is mislukt. Controleer je verbinding en probeer het opnieuw.');
  };

  function stat(parent: HTMLElement, value: string | number, label: string) {
    const d = add(parent, 'div');
    add(d, 'b', String(value));
    add(d, 'span', label);
  }
  function place(parent: HTMLElement, topic: string) {
    const link = topicLink(topic);
    if (!link.href) { parent.append(link.label); return; }
    const a = add(parent, 'a', link.label);
    a.href = link.href;
  }

  function report(parent: HTMLElement, a: Analysis) {
    const section = add(parent, 'section');
    section.className = 'stack';
    add(section, 'h3', t('Verbetervoorstellen') + ' · ' + new Date(a.tijd).toLocaleDateString() + ' · ' + a.aantal + ' ' + t('chats'));
    add(section, 'p', a.rapport.samenvatting);
    for (const p of a.rapport.voorstellen) {
      const item = add(section, 'div');
      item.className = 'proposal stack ' + p.prioriteit;
      const head = add(item, 'p');
      add(head, 'b', ({ hoog: t('Hoog'), middel: t('Middel'), laag: t('Laag') } as Record<string, string>)[p.prioriteit] ?? p.prioriteit);
      head.append(' · ');
      place(head, p.onderwerp);
      head.append(' · ' + p.aantal + ' ' + t('chats'));
      add(item, 'p', t('Wat schort er: ') + p.probleem);
      add(item, 'p', t('Voorstel: ') + p.voorstel);
      if (p.voorbeeldvragen.length) {
        const ul = add(item, 'ul');
        for (const v of p.voorbeeldvragen) add(ul, 'li', '“' + v + '”');
      }
      /* Een voorstel wordt met één tik een taak op GitHub, zodat het niet vergeten wordt. */
      const issue = add(item, 'a', t('Maak hier een taak van op GitHub'));
      const body = 'Uit de chatanalyse van het chatmaatje.\n\n**Onderwerp:** ' + p.onderwerp + '\n**Wat schort er:** ' + p.probleem + '\n**Voorstel:** ' + p.voorstel + '\n\n**Voorbeeldvragen:**\n' + p.voorbeeldvragen.map((v) => '- ' + v).join('\n');
      issue.href = 'https://github.com/renevanes/schakel/issues/new?title=' + encodeURIComponent('Inhoud: ' + p.onderwerp + ' – ' + p.probleem.slice(0, 80)) + '&body=' + encodeURIComponent(body);
      issue.rel = 'noopener';
    }
  }

  async function open() {
    try { sessionStorage.setItem(KEY, key.value.trim()); } catch { /* alleen nu */ }
    msg.textContent = t('Chats laden…');
    load.disabled = true;
    try {
      const [o, saved] = await Promise.all([call<Overview>('/beheer/overzicht?dagen=' + days.value), call<{ analyses: Analysis[] }>('/beheer/analyses')]);
      if (!box.isConnected) return;
      msg.textContent = '';
      out.replaceChildren();
      const stats = add(out, 'div');
      stats.className = 'stats';
      stat(stats, o.totaal, t('vragen'));
      for (const [k, label] of Object.entries(COVER())) stat(stats, o.totaal ? Math.round((o.perDekking[k] ?? 0) / o.totaal * 100) + '%' : '0%', label);
      stat(stats, o.duimOmhoog + ' / ' + o.duimOmlaag, t('geholpen / niet geholpen'));

      if (o.onderwerpen.length) {
        add(out, 'h3', t('Per onderwerp'));
        const table = add(out, 'table');
        table.className = 'chat-table';
        const head = add(add(table, 'thead'), 'tr');
        for (const h of [t('Onderwerp'), t('Vragen'), t('Niet op de site'), t('Deels'), t('Niet geholpen')]) add(head, 'th', h);
        const body = add(table, 'tbody');
        for (const s of o.onderwerpen.slice(0, 25)) {
          const tr = add(body, 'tr');
          place(add(tr, 'td'), s.onderwerp);
          for (const n of [s.aantal, s.nietOpSite, s.deels, s.duimOmlaag]) add(tr, 'td', String(n));
        }
      }

      const actions = add(out, 'div');
      actions.className = 'row';
      const analyse = add(actions, 'button', t('Laat Claude verbeteringen voorstellen'));
      analyse.className = 'btn primary';
      analyse.type = 'button';
      const exportButton = add(actions, 'button', t('Download alle chats'));
      exportButton.className = 'btn';
      exportButton.type = 'button';
      const reports = add(out, 'div');
      reports.className = 'stack';
      if (saved.analyses[0]) report(reports, saved.analyses[0]);
      analyse.onclick = async () => {
        analyse.disabled = true;
        msg.textContent = t('Claude leest de chats. Dit kan een minuut duren…');
        try {
          const a = await call<Analysis>('/beheer/analyse?dagen=' + days.value, 'POST');
          msg.textContent = '';
          reports.replaceChildren();
          report(reports, a);
        } catch (error) { fail(error); } finally { analyse.disabled = false; }
      };
      exportButton.onclick = async () => {
        try {
          const data = await call<unknown>('/beheer/export?dagen=' + days.value);
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
          a.download = 'chats-' + new Date().toISOString().slice(0, 10) + '.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
        } catch (error) { fail(error); }
      };

      if (o.zorgen.length) {
        add(out, 'h3', t('Vragen waar de site tekortschoot'));
        for (const r of o.zorgen.slice(0, 100)) {
          const d = add(out, 'details');
          d.className = 'card fold';
          add(d, 'summary', r.vraag.slice(0, 120));
          const inner = add(d, 'div');
          inner.className = 'stack';
          const meta = add(inner, 'p');
          meta.className = 'note';
          meta.append(new Date(r.tijd).toLocaleString() + ' · ' + (COVER()[r.dekking] ?? r.dekking) + ' · #' + r.pagina + ' · ');
          place(meta, r.onderwerp);
          if (r.oordeel === 0) meta.append(' · ' + t('niet geholpen'));
          add(inner, 'p', t('Vraag: ') + r.vraag);
          add(inner, 'p', t('Antwoord: ') + r.antwoord);
          if (r.ontbreekt) add(inner, 'p', t('Wat ontbreekt: ') + r.ontbreekt);
        }
      }
    } catch (error) { fail(error); } finally { load.disabled = false; }
  }
  load.onclick = () => { void open(); };
}
