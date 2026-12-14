/**
 * Het accountknopje: rechtsboven in de kop en, sinds 14 dec 2026, ook in de vaste lesbalk.
 * headAccount (auth.ts) zet hier wat het knopje toont; lessonTop leest het, en bestaande lesknopjes worden meteen bijgewerkt.
 */
export interface AccountLink { href: string; label: string; inner: string }

let current: AccountLink = { href: '#account', label: '', inner: '' };

export const accountLink = (): AccountLink => current;

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** Het knopje in de lesbalk: alleen het icoon of de eerste letter; de naam staat ernaast in het Meer-menu op een telefoon. */
export function accountTool(): string {
  const a = current;
  return '<a class="les-tool les-me" href="' + a.href + '" aria-label="' + attr(a.label) + '" title="' + attr(a.label) + '">' + a.inner +
    '<span class="les-more-label">' + a.label + '</span></a>';
}

export function setAccountLink(a: AccountLink): void {
  current = a;
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.les-me').forEach((el) => { el.outerHTML = accountTool(); });
}
