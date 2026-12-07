/** Het chatmaatje zonder scherm: het gesprek bijhouden en een antwoord veilig opmaken. buddy.ts tekent het. */

export interface Turn { rol: 'kind' | 'maatje'; tekst: string; id?: string; oordeel?: boolean }

/** Zoveel beurten gaan hooguit mee naar de server: genoeg voor een vervolgvraag, en de server weigert meer. */
export const MAX_TURNS = 9;

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Maakt van een antwoord veilige HTML. Alles wordt eerst onschadelijk gemaakt. Daarna worden alleen links
 * binnen de site ([tekst](#les-3)), vet (**woord**) en regels met een streepje opgemaakt. Links naar buiten worden gewone tekst.
 */
export function answerHtml(text: string): string {
  const lines = escape(text.trim()).split(/\n+/).map((line) => line
    .replace(/\[([^\]]+)\]\((#[a-z0-9-]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'));
  let html = '', list = false;
  for (const line of lines) {
    const item = /^\s*(?:[-•*]|\d+[.)])\s+(.*)$/.exec(line);
    if (item && !list) { html += '<ul>'; list = true; }
    if (!item && list) { html += '</ul>'; list = false; }
    html += item ? '<li>' + item[1] + '</li>' : '<p>' + line + '</p>';
  }
  return html + (list ? '</ul>' : '');
}

/** De beurten die naar de server gaan: de laatste paar, beginnend en eindigend met een vraag van het kind. */
export function forServer(turns: Turn[]): { rol: Turn['rol']; tekst: string }[] {
  const recent = turns.slice(-MAX_TURNS);
  while (recent.length && recent[0].rol !== 'kind') recent.shift();
  const out: { rol: Turn['rol']; tekst: string }[] = [];
  for (const t of recent) {
    if (out.length && out[out.length - 1].rol === t.rol) out[out.length - 1] = { rol: t.rol, tekst: t.tekst };
    else out.push({ rol: t.rol, tekst: t.tekst });
  }
  return out;
}

/** Een willekeurige code voor één gesprek. Hij zegt niets over wie je bent. */
export function newSession(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** De tekst van de pagina waar je op zit, kort, zodat het maatje weet waar je vraag over gaat. */
export function pageSummary(text: string, max = 3000): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max) + '…' : clean;
}
